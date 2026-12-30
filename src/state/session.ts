import { signal } from '@preact/signals';
import { type FeedCard, nextCard } from '../core/feed';
import { pointsFor } from '../core/grading';
import { lastOpenUnit, markKnown } from '../core/path';
import {
  addCorrectAnswer,
  addSeconds,
  conceptProgress,
  type Progress,
  recordAnswer,
  recordSprintRun,
  today,
  updateConcept,
} from '../core/progress';
import { getConcept, getTopic, topics } from './catalog';
import { playAnswerSound, showBurst, showToast, vibrate } from './feedback';
import { commit, progress } from './progress';
import { refillCards } from './remote';

/** A card in the feed. The key is stable, so that answered cards keep their state. */
export type FeedItem = FeedCard & { key: number };

/** Cards kept ready after the one on screen. */
const LOOKAHEAD = 1;
const SAVE_SECONDS_EVERY = 15;

export const items = signal<readonly FeedItem[]>([]);
export const activeIndex = signal(0);
export const combo = signal(0);
/** Titles of the lessons read since the app was opened. */
export const learned = signal<readonly string[]>([]);
export const activeSeconds = signal(0);

const settled = new Set<number>();
const interludes: FeedCard[] = [];
let nextKey = 0;
let nextCheckpoint = progress.value.settings.sessionMinutes * 60;
let unsavedSeconds = 0;

function fill(): void {
  const next = [...items.value];
  while (next.length <= activeIndex.value + LOOKAHEAD) {
    const card =
      interludes.shift() ??
      nextCard({
        topics: topics.value,
        progress: progress.value,
        history: next,
        now: Date.now(),
        rng: Math.random,
      });
    next.push({ ...card, key: nextKey++ });
  }
  items.value = next;
}

/** Drops the cards not reached yet, after a change in what the feed should show. */
export function refreshUpcoming(): void {
  items.value = items.value.slice(0, activeIndex.value + 1);
  fill();
}

export function activate(index: number): void {
  const previous = items.value[activeIndex.value];
  if (index === activeIndex.value) return;
  if (index > activeIndex.value && previous && 'conceptId' in previous && !settled.has(previous.key)) {
    commit(updateConcept(progress.value, previous.conceptId, { skippedAt: Date.now() }));
  }
  activeIndex.value = index;
  fill();
  refillCards();
}

export function markRead(item: FeedItem & { kind: 'lesson' }): void {
  settled.add(item.key);
  const { introducedAt } = conceptProgress(progress.value, item.conceptId);
  commit(updateConcept(progress.value, item.conceptId, { introducedAt: introducedAt ?? Date.now() }));
  learned.value = [...learned.value, getConcept(item.conceptId).lesson?.title ?? ''];
}

/** Moves on from a lesson the user already knows. */
export function skipKnown(item: FeedItem & { kind: 'lesson' }): void {
  settled.add(item.key);
  commitInPath(item.topicId, markKnown(progress.value, item.conceptId, Date.now()));
  refreshUpcoming();
}

/** Saves the progress and announces the unit it opens, if any. */
function commitInPath(topicId: string, next: Progress): void {
  const topic = getTopic(topicId);
  const openBefore = topic.mode === 'path' ? lastOpenUnit(progress.value, topic) : 0;
  commit(next);
  const open = topic.mode === 'path' ? lastOpenUnit(next, topic) : 0;
  if (open > openBefore) interludes.push({ kind: 'unit-opened', topicId, unitIndex: open });
}

function celebrate(correct: boolean, points: number, goalWasMet: boolean): void {
  playAnswerSound(correct, combo.value);
  vibrate(correct);
  if (!correct) return;
  showBurst(`+${points}`, Math.min(60, 14 + combo.value * 3));
  if (!goalWasMet && today(progress.value, Date.now()).goalMet) showToast('Obiettivo di oggi raggiunto');
}

function raiseCombo(): void {
  combo.value += 1;
  if (combo.value > progress.value.bestCombo) commit({ ...progress.value, bestCombo: combo.value });
}

export function answer(item: FeedItem & { kind: 'exercise' }, correct: boolean, exact = false): void {
  settled.add(item.key);
  const now = Date.now();
  const goalWasMet = today(progress.value, now).goalMet;

  if (correct) raiseCombo();
  else combo.value = 0;
  const points = correct ? pointsFor(combo.value, { golden: item.golden, exact }) : 0;
  commitInPath(item.topicId, recordAnswer(progress.value, item.conceptId, { correct, points }, now));
  celebrate(correct, points, goalWasMet);
}

/** Returns true when it is a new record. */
export function finishSprint(seconds: number): boolean {
  const { fastestSprint } = progress.value;
  const isRecord = fastestSprint === undefined || seconds < fastestSprint;
  const goalWasMet = today(progress.value, Date.now()).goalMet;
  raiseCombo();
  const points = pointsFor(combo.value, { exact: isRecord });
  const next = addCorrectAnswer(progress.value, Date.now(), points);
  commit(isRecord ? { ...next, fastestSprint: seconds } : next);
  celebrate(true, points, goalWasMet);
  return isRecord;
}

export function finishChallenge(solved: number): void {
  if (solved === 0) return;
  const now = Date.now();
  const best = Math.max(0, ...progress.value.sprintRuns.map((run) => run.solved));
  commit(recordSprintRun(addCorrectAnswer(progress.value, now, solved * 2), { at: now, solved }));
  if (solved > best) showBurst('Record', 60);
}

export function toggleSaved(conceptId: string): void {
  const { savedAt, ...rest } = conceptProgress(progress.value, conceptId);
  const concept = savedAt === undefined ? { ...rest, savedAt: Date.now() } : rest;
  commit({ ...progress.value, concepts: { ...progress.value.concepts, [conceptId]: concept } });
}

export function flushSeconds(): void {
  if (unsavedSeconds === 0) return;
  commit(addSeconds(progress.value, Date.now(), unsavedSeconds));
  unsavedSeconds = 0;
}

function tick(): void {
  if (document.hidden) return;
  activeSeconds.value += 1;
  unsavedSeconds += 1;
  if (unsavedSeconds >= SAVE_SECONDS_EVERY) flushSeconds();
  if (activeSeconds.value >= nextCheckpoint) {
    nextCheckpoint = activeSeconds.value + progress.value.settings.sessionMinutes * 60;
    interludes.push({ kind: 'checkpoint' });
  }
}

export function startSession(): void {
  fill();
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) flushSeconds();
  });
}
