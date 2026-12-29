import { DefaultScheduler, Rating } from 'ts-fsrs';

/**
 * FSRS schedules each review for the moment the concept is about to be forgotten.
 * With `allowModelOverride` off, a new concept always comes back after a few minutes
 * before moving on to intervals of days.
 */
const scheduler = await DefaultScheduler({ allowModelOverride: false, maximumInterval: 365 });

type SchedulerCard = ReturnType<typeof scheduler.newCard>;

/** FSRS card with dates as timestamps, so that it survives JSON. */
export type MemoryCard = Omit<SchedulerCard, 'dueAt' | 'lastReviewAt'> & {
  dueAt: number;
  lastReviewAt: number | null;
};

export function reviewCard(card: MemoryCard | undefined, correct: boolean, now: number): MemoryCard {
  const date = new Date(now);
  const current: SchedulerCard = card
    ? {
        ...card,
        dueAt: new Date(card.dueAt),
        lastReviewAt: card.lastReviewAt === null ? null : new Date(card.lastReviewAt),
      }
    : scheduler.newCard({ now: date });
  const { card: next } = scheduler.review({
    card: current,
    grade: correct ? Rating.Good : Rating.Again,
    now: date,
  });
  return { ...next, dueAt: next.dueAt.getTime(), lastReviewAt: next.lastReviewAt?.getTime() ?? null };
}
