import type { Concept, NewsTopic, Topic } from '../content/types';
import { DAY, MINUTE } from './dates';
import { lastOpenUnit } from './path';
import { conceptProgress, type Progress } from './progress';
import { pick, pickWeighted, type Rng } from './random';

/** Why an exercise is in the feed. */
export type Reason = 'new' | 'check' | 'review' | 'practice';

export type FeedCard =
  | { kind: 'lesson'; topicId: string; conceptId: string }
  | {
      kind: 'exercise';
      topicId: string;
      conceptId: string;
      exercise: number;
      reason: Reason;
      /** Worth triple points. */
      golden: boolean;
    }
  | { kind: 'sprint'; topicId: string }
  | { kind: 'unit-opened'; topicId: string; unitIndex: number }
  | { kind: 'checkpoint' };

export interface FeedContext {
  topics: readonly Topic[];
  progress: Progress;
  /** Cards already in the feed, oldest first, including those not reached yet. */
  history: readonly FeedCard[];
  now: number;
  rng: Rng;
}

/** Cards that must separate two appearances of the same concept. */
const SPACING = 2;
const SKIP_REST = 30 * MINUTE;
const NEWS_LIFETIME = 120 * DAY;
const GOLDEN_CHANCE = 0.1;
const SPRINT_CHANCE = 0.6;
/** How many upcoming concepts of a mixed topic to draw from. */
const MIX_WINDOW = 6;

export const conceptsOf = (topic: Topic): readonly Concept[] =>
  topic.mode === 'path' ? topic.units.flatMap(({ concepts }) => concepts) : topic.concepts;

export const activeTopics = (topics: readonly Topic[], progress: Progress): readonly Topic[] => {
  const active = topics.filter(({ id }) => !progress.topics[id]?.off);
  return active.length ? active : topics;
};

const isFresh = (concept: Concept, now: number): boolean =>
  concept.date === undefined || now - Date.parse(concept.date) < NEWS_LIFETIME;

/** Concepts the topic can currently show, new or not. */
export function availableConcepts(topic: Topic, progress: Progress, now: number): readonly Concept[] {
  switch (topic.mode) {
    case 'path': {
      const start = progress.topics[topic.id]?.startUnit ?? 0;
      const open = topic.units
        .slice(start, lastOpenUnit(progress, topic) + 1)
        .flatMap((unit) => unit.concepts);
      const earlier = topic.units.slice(0, start).flatMap((unit) => unit.concepts);
      return [
        ...earlier.filter(({ id }) => conceptProgress(progress, id).introducedAt !== undefined),
        ...open,
      ];
    }
    case 'news':
      return newestFirst(topic).filter((concept) => isFresh(concept, now));
    case 'mix':
      return topic.concepts;
  }
}

/** Concepts that could still be introduced. */
export const countUnread = (topic: Topic, progress: Progress, now: number): number =>
  availableConcepts(topic, progress, now).filter(
    ({ id }) => conceptProgress(progress, id).introducedAt === undefined,
  ).length;

const newestFirst = (topic: NewsTopic): readonly Concept[] =>
  topic.concepts.toSorted((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));

/** Starts easy, gets harder with every right answer in a row, then rotates among the hardest. */
export function exerciseIndex({ exercises, rotation = 2 }: Concept, streak: number): number {
  const hardest = exercises.length - 1;
  return streak <= hardest ? streak : Math.max(0, hardest - ((streak - hardest) % rotation));
}

export const topicWeight = (topic: Topic, progress: Progress): number =>
  progress.topics[topic.id]?.weight ?? topic.weight ?? 1;

/** Decides the next card. It never comes up empty: when all is learned, it brings forward the next review. */
export function nextCard({ topics, progress, history, now, rng }: FeedContext): FeedCard {
  const recent = new Set(history.slice(-SPACING).map((card) => ('conceptId' in card ? card.conceptId : '')));
  const lastTopic = history.findLast((card) => 'topicId' in card)?.topicId;

  const pool = activeTopics(topics, progress).flatMap((topic) =>
    availableConcepts(topic, progress, now).map((concept) => ({
      topic,
      concept,
      state: conceptProgress(progress, concept.id),
    })),
  );
  type Entry = (typeof pool)[number];

  const rested = pool.filter(
    ({ concept, state }) => !recent.has(concept.id) && now - (state.skippedAt ?? 0) >= SKIP_REST,
  );

  const exercise = ({ topic, concept, state }: Entry, reason: Reason): FeedCard => ({
    kind: 'exercise',
    topicId: topic.id,
    conceptId: concept.id,
    exercise: exerciseIndex(concept, state.streak),
    reason,
    golden: reason !== 'practice' && rng() < GOLDEN_CHANCE,
  });
  const introduce = (entry: Entry): FeedCard =>
    entry.concept.lesson
      ? { kind: 'lesson', topicId: entry.topic.id, conceptId: entry.concept.id }
      : exercise(entry, 'new');

  // 1. A lesson that was read but never checked.
  const unchecked = rested.find(({ state }) => state.introducedAt !== undefined && !state.card);
  if (unchecked) return exercise(unchecked, 'check');

  // 2. Due reviews, more often the more there are.
  const scheduled = rested
    .filter(({ state }) => state.card)
    .sort((a, b) => (a.state.card?.dueAt ?? 0) - (b.state.card?.dueAt ?? 0));
  const due = scheduled.filter(({ state }) => (state.card?.dueAt ?? 0) <= now);
  if (due[0] && rng() < Math.min(0.8, 0.4 + due.length * 0.05)) return exercise(due[0], 'review');

  // 3. Something new, from a topic other than the last one when possible.
  const isNew = ({ state }: Entry) => state.introducedAt === undefined;
  const fresh = rested.filter(isNew);
  const candidates = activeTopics(topics, progress).filter(
    (topic) => topic.sprint || fresh.some((entry) => entry.topic === topic),
  );
  const others = candidates.filter(({ id }) => id !== lastTopic);
  const topic = pickWeighted(
    others.length ? others : candidates,
    (candidate) => topicWeight(candidate, progress),
    rng,
  );
  if (topic) {
    const entries = fresh.filter((entry) => entry.topic === topic);
    const entry = topic.mode === 'mix' ? pick(entries.slice(0, MIX_WINDOW), rng) : entries[0];
    const isRepeat = topic.id === lastTopic && !entry;
    if (topic.sprint && !isRepeat && (!entry || rng() < SPRINT_CHANCE)) {
      return { kind: 'sprint', topicId: topic.id };
    }
    if (entry) return introduce(entry);
  }

  // 4. Nothing new: bring reviews forward, then fall back to whatever was skipped.
  const fallback = due[0] ?? scheduled[0];
  if (fallback) return exercise(fallback, due[0] ? 'review' : 'practice');
  const skipped = pool.find(({ concept }) => !recent.has(concept.id)) ?? pool[0];
  if (!skipped) return { kind: 'checkpoint' };
  return isNew(skipped) ? introduce(skipped) : exercise(skipped, 'practice');
}
