import type { PathTopic, Unit } from '../content/types';
import { reviewCard } from './memory';
import { conceptProgress, type Progress, updateConcept } from './progress';

/** Right answers in a row after which a concept counts as remembered. Reviews keep checking it. */
const REMEMBERED_STREAK = 1;
/** A concept known in advance starts from a harder exercise. */
const KNOWN_STREAK = 2;
/** Share of remembered concepts that opens the next unit. */
const PASS_SHARE = 0.8;

export const isRemembered = (progress: Progress, conceptId: string): boolean =>
  conceptProgress(progress, conceptId).streak >= REMEMBERED_STREAK;

/** Skips the lesson of a concept the user already knows. A review checks it after some days. */
export function markKnown(progress: Progress, conceptId: string, now: number): Progress {
  return updateConcept(progress, conceptId, {
    introducedAt: now,
    card: reviewCard(undefined, 'known', now),
    streak: KNOWN_STREAK,
  });
}

export function rememberedCount(progress: Progress, unit: Unit): number {
  return unit.concepts.filter(({ id }) => isRemembered(progress, id)).length;
}

export const isPassed = (progress: Progress, unit: Unit): boolean =>
  rememberedCount(progress, unit) >= unit.concepts.length * PASS_SHARE;

const isStarted = (progress: Progress, unit: Unit): boolean =>
  unit.concepts.some(({ id }) => conceptProgress(progress, id).introducedAt !== undefined);

/**
 * Index of the last open unit. A started unit stays open even if the previous one is later
 * forgotten: the reviews take care of that.
 */
export function lastOpenUnit(progress: Progress, topic: PathTopic): number {
  let open = progress.topics[topic.id]?.startUnit ?? 0;
  for (let index = open + 1; index < topic.units.length; index++) {
    const previous = topic.units[index - 1];
    const unit = topic.units[index];
    if (!previous || !unit || !(isPassed(progress, previous) || isStarted(progress, unit))) break;
    open = index;
  }
  return Math.min(open, topic.units.length - 1);
}
