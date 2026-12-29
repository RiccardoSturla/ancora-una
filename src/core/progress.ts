import { DAY, dayKey, daysBefore, endOfDay } from './dates';
import { type MemoryCard, reviewCard } from './memory';

export interface ConceptProgress {
  /** When the lesson was read, or the first exercise answered. */
  introducedAt?: number;
  /** When it was last scrolled past without being read or answered. */
  skippedAt?: number;
  /** Missing until the first answer. */
  card?: MemoryCard;
  /** Right answers in a row. */
  streak: number;
  savedAt?: number;
}

export interface DayStats {
  correct: number;
  answered: number;
  points: number;
  seconds: number;
  /** Kept once earned, even if the daily goal is raised later. */
  goalMet: boolean;
}

export interface TopicSettings {
  off?: boolean;
  weight?: number;
  /** Path topics: index of the unit to start from. */
  startUnit?: number;
}

export interface SprintRun {
  at: number;
  solved: number;
}

export interface Settings {
  dailyGoal: number;
  sessionMinutes: number;
  sound: boolean;
}

export interface Progress {
  version: 1;
  concepts: Record<string, ConceptProgress>;
  days: Record<string, DayStats>;
  topics: Record<string, TopicSettings>;
  bestCombo: number;
  /** Fastest five calculations, in seconds. */
  fastestSprint?: number;
  /** Results of the 120 second challenge, oldest first. */
  sprintRuns: readonly SprintRun[];
  settings: Settings;
}

export const EMPTY_DAY: DayStats = { correct: 0, answered: 0, points: 0, seconds: 0, goalMet: false };
const MAX_SPRINT_RUNS = 60;

export function emptyProgress(): Progress {
  return {
    version: 1,
    concepts: {},
    days: {},
    topics: {},
    bestCombo: 0,
    sprintRuns: [],
    settings: { dailyGoal: 15, sessionMinutes: 5, sound: true },
  };
}

export const conceptProgress = (progress: Progress, id: string): ConceptProgress =>
  progress.concepts[id] ?? { streak: 0 };

export function updateConcept(progress: Progress, id: string, change: Partial<ConceptProgress>): Progress {
  const concept = { ...conceptProgress(progress, id), ...change };
  return { ...progress, concepts: { ...progress.concepts, [id]: concept } };
}

export function updateTopic(progress: Progress, id: string, change: TopicSettings): Progress {
  return { ...progress, topics: { ...progress.topics, [id]: { ...progress.topics[id], ...change } } };
}

export const today = (progress: Progress, now: number): DayStats => progress.days[dayKey(now)] ?? EMPTY_DAY;

function updateDay(progress: Progress, now: number, change: Partial<DayStats>): Progress {
  const day = { ...today(progress, now), ...change };
  if (day.correct >= progress.settings.dailyGoal) day.goalMet = true;
  return { ...progress, days: { ...progress.days, [dayKey(now)]: day } };
}

export function addSeconds(progress: Progress, now: number, seconds: number): Progress {
  return updateDay(progress, now, { seconds: today(progress, now).seconds + seconds });
}

export function addCorrectAnswer(progress: Progress, now: number, points: number): Progress {
  const day = today(progress, now);
  return updateDay(progress, now, {
    correct: day.correct + 1,
    answered: day.answered + 1,
    points: day.points + points,
  });
}

/** Records an answer: reschedules the concept and updates the day. */
export function recordAnswer(
  progress: Progress,
  conceptId: string,
  answer: { correct: boolean; points: number },
  now: number,
): Progress {
  const concept = conceptProgress(progress, conceptId);
  const next = updateConcept(progress, conceptId, {
    introducedAt: concept.introducedAt ?? now,
    card: reviewCard(concept.card, answer.correct ? 'right' : 'wrong', now),
    streak: answer.correct ? concept.streak + 1 : 0,
  });
  return answer.correct
    ? addCorrectAnswer(next, now, answer.points)
    : updateDay(next, now, { answered: today(next, now).answered + 1 });
}

export function recordSprintRun(progress: Progress, run: SprintRun): Progress {
  return { ...progress, sprintRuns: [...progress.sprintRuns, run].slice(-MAX_SPRINT_RUNS) };
}

/** Consecutive days with the goal met. Today counts only once it is met, but does not break the streak. */
export function dayStreak(progress: Progress, now: number): number {
  const met = (daysAgo: number) => progress.days[dayKey(daysBefore(now, daysAgo))]?.goalMet ?? false;
  let streak = met(0) ? 1 : 0;
  for (let daysAgo = 1; met(daysAgo); daysAgo++) streak++;
  return streak;
}

/** How many concepts will be waiting tomorrow. */
export function dueTomorrow(progress: Progress, now: number): number {
  const limit = endOfDay(now) + DAY;
  return Object.values(progress.concepts).filter(({ card }) => card && card.dueAt <= limit).length;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Reads saved or imported progress. Returns undefined when it was not written by this app. */
export function parseProgress(json: string): Progress | undefined {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch {
    return undefined;
  }
  if (!isRecord(data) || data.version !== 1) return undefined;
  const { concepts, days, topics, settings, sprintRuns } = data;
  if (![concepts, days, topics, settings].every(isRecord) || !Array.isArray(sprintRuns)) return undefined;
  if (
    !Object.values(concepts as object).every(
      (concept) => isRecord(concept) && Number.isInteger(concept.streak),
    )
  )
    return undefined;
  const empty = emptyProgress();
  const saved = data as unknown as Progress;
  return { ...empty, ...saved, settings: { ...empty.settings, ...saved.settings } };
}
