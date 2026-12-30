import type { ChoiceExercise, Concept } from '../content/types';
import { isRecord, parseJson } from './json';

const isText = (value: unknown): value is string => typeof value === 'string' && value !== '';

const isChoice = (value: unknown): value is ChoiceExercise =>
  isRecord(value) &&
  value.type === 'choice' &&
  isText(value.prompt) &&
  isText(value.why) &&
  Array.isArray(value.options) &&
  value.options.length >= 3 &&
  value.options.every(isText);

/** A lesson added after the app was built, and the topic it belongs to. */
export type RemoteLesson = Concept & { topic: string };

/** A concept with a source. The prefix keeps it from taking the saved progress of another concept. */
const isConcept = (value: unknown, prefix: string): value is Concept =>
  isRecord(value) &&
  isText(value.id) &&
  value.id.startsWith(prefix) &&
  isRecord(value.lesson) &&
  isText(value.lesson.title) &&
  isText(value.lesson.body) &&
  isText(value.lesson.source) &&
  value.lesson.source.startsWith('https://') &&
  Array.isArray(value.exercises) &&
  value.exercises.length > 0 &&
  value.exercises.every(isChoice);

const isNewsItem = (value: unknown): value is Concept =>
  isConcept(value, 'news-') && isText(value.date) && !Number.isNaN(Date.parse(value.date));

const isLesson = (value: unknown): value is RemoteLesson =>
  isConcept(value, 'lesson-') && 'topic' in value && isText(value.topic);

/**
 * Reads a file of cards. Those this version cannot show are left out, so that an app not updated
 * yet still gets the others. Returns undefined when the text is not such a file at all.
 */
function parseCards<T>(json: string, isCard: (value: unknown) => value is T): readonly T[] | undefined {
  const data = parseJson(json);
  return Array.isArray(data) ? data.filter(isCard) : undefined;
}

export const parseNews = (json: string) => parseCards(json, isNewsItem);
export const parseLessons = (json: string) => parseCards(json, isLesson);

/** Adds the cards not known yet. The known ones stay as they are, because the feed may be showing them. */
export function mergeCards<T extends Concept>(known: readonly T[], loaded: readonly T[]): readonly T[] {
  const ids = new Set(known.map(({ id }) => id));
  const added = loaded.filter(({ id }) => !ids.has(id));
  return added.length ? [...known, ...added] : known;
}
