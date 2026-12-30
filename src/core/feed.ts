import type { Concept, NewsTopic, Topic } from '../content/types';
import { DAY, endOfDay, HOUR, MINUTE } from './dates';
import { lastOpenUnit } from './path';
import { type ConceptProgress, conceptProgress, type Progress } from './progress';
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
/** New cards between two questions, as long as there is something new. */
const QUESTION_GAP = 2;
/** Outside the paths, a question waits until the lesson or the last answer is no longer fresh in mind. */
const RECALL_REST = 12 * HOUR;
/** Outside the paths, a concept is done after this many right answers in a row. */
const DONE_STREAK = { mix: 2, news: 1 } as const;
/**
 * The more questions wait in a path, the more it asks in a row before something new. New words
 * that nobody reviews would be forgotten.
 */
const questionsInARow = (waiting: number): number => (waiting < 10 ? 0 : waiting < 40 ? 2 : 4);
/** How often a question comes from a path when other topics have one too. */
const PATH_SHARE = 0.7;
const SPRINT_GAP = 12;
const SPRINT_CHANCE = 0.5;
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

const isQuestion = ({ kind }: FeedCard): boolean => kind === 'exercise' || kind === 'sprint';

/** When the next question about a concept is due. Undefined when it is still new, or done. */
function questionTime(topic: Topic, { introducedAt, card, streak }: ConceptProgress): number | undefined {
  if (introducedAt === undefined) return undefined;
  if (topic.mode === 'path') return card?.dueAt ?? introducedAt;
  if (streak >= DONE_STREAK[topic.mode]) return undefined;
  return Math.max(card?.dueAt ?? 0, (card?.lastReviewAt ?? introducedAt) + RECALL_REST);
}

/** How many questions will be waiting tomorrow. */
export function dueTomorrow(topics: readonly Topic[], progress: Progress, now: number): number {
  const limit = endOfDay(now) + DAY;
  return activeTopics(topics, progress)
    .flatMap((topic) =>
      availableConcepts(topic, progress, now).map(({ id }) =>
        questionTime(topic, conceptProgress(progress, id)),
      ),
    )
    .filter((askAt) => askAt !== undefined && askAt <= limit).length;
}

/** Decides the next card. It never comes up empty: when all is learned, it brings forward the next review. */
export function nextCard({ topics, progress, history, now, rng }: FeedContext): FeedCard {
  const recent = new Set(history.slice(-SPACING).map((card) => ('conceptId' in card ? card.conceptId : '')));
  const lastTopic = history.findLast((card) => 'topicId' in card)?.topicId;
  const active = activeTopics(topics, progress);

  const pool = active.flatMap((topic) =>
    availableConcepts(topic, progress, now).map((concept) => {
      const state = conceptProgress(progress, concept.id);
      return { topic, concept, state, askAt: questionTime(topic, state) };
    }),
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

  const scheduled = rested
    .filter(({ askAt }) => askAt !== undefined)
    .sort((a, b) => (a.askAt ?? 0) - (b.askAt ?? 0));
  const due = scheduled.filter(({ askAt }) => (askAt ?? 0) <= now);
  const isUnchecked = ({ state }: Entry) => !state.card;
  const isInPath = ({ topic }: Entry) => topic.mode === 'path';
  /** Never checked, or answered wrong the last time: these keep the next unit closed. */
  const isPending = ({ state }: Entry) => state.streak === 0;
  const ask = (entry: Entry) => exercise(entry, isUnchecked(entry) ? 'check' : 'review');

  const sprintTopic = active.find(({ sprint }) => sprint);
  const sprintIsRested = !history.slice(-SPRINT_GAP).some(({ kind }) => kind === 'sprint');

  const dueInPath = due.filter(isInPath);
  const nextInPath = dueInPath.find(isPending) ?? dueInPath[0];

  // 1. A question, if the last cards were all new.
  if (!history.slice(-QUESTION_GAP).some(isQuestion)) {
    const elsewhere = due.find((entry) => !isInPath(entry));
    const question = nextInPath && (!elsewhere || rng() < PATH_SHARE) ? nextInPath : elsewhere;
    if (sprintTopic && sprintIsRested && history.length >= QUESTION_GAP && rng() < SPRINT_CHANCE)
      return { kind: 'sprint', topicId: sprintTopic.id };
    if (question) return ask(question);
  }

  // 2. Something new, from a topic other than the last one when possible.
  const isNew = ({ state }: Entry) => state.introducedAt === undefined;
  const lastContent = history.findLastIndex((card) => !isQuestion(card));
  const askedInARow = history.length - 1 - lastContent;
  const isCaughtUp = (topic: Topic) =>
    topic.mode !== 'path' ||
    askedInARow >= questionsInARow(due.filter((entry) => entry.topic === topic).length);
  const fresh = rested.filter(isNew);
  const candidates = active.filter(
    (topic) => fresh.some((entry) => entry.topic === topic) && isCaughtUp(topic),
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
    if (entry) return introduce(entry);
  }

  // 3. Nothing new: the questions left, calculations, reviews ahead of time, and whatever was skipped.
  const overdue = nextInPath ?? due[0];
  if (overdue) return ask(overdue);
  if (sprintTopic && lastTopic !== sprintTopic.id) return { kind: 'sprint', topicId: sprintTopic.id };
  if (scheduled[0]) return exercise(scheduled[0], 'practice');
  if (sprintTopic) return { kind: 'sprint', topicId: sprintTopic.id };
  const rest = pool.find(({ concept }) => !recent.has(concept.id)) ?? pool[0];
  if (!rest) return { kind: 'checkpoint' };
  return isNew(rest) ? introduce(rest) : exercise(rest, 'practice');
}
