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

/** The prefix keeps an item from taking the saved progress of another concept. */
const isNewsItem = (value: unknown): value is Concept =>
  isRecord(value) &&
  isText(value.id) &&
  value.id.startsWith('news-') &&
  isText(value.date) &&
  !Number.isNaN(Date.parse(value.date)) &&
  isRecord(value.lesson) &&
  isText(value.lesson.title) &&
  isText(value.lesson.body) &&
  isText(value.lesson.source) &&
  value.lesson.source.startsWith('https://') &&
  Array.isArray(value.exercises) &&
  value.exercises.length > 0 &&
  value.exercises.every(isChoice);

/**
 * Reads the news file. Items this version cannot show are left out, so that an app not updated
 * yet still gets the others. Returns undefined when the text is not a news file at all.
 */
export function parseNews(json: string): readonly Concept[] | undefined {
  const data = parseJson(json);
  return Array.isArray(data) ? data.filter(isNewsItem) : undefined;
}

/** Adds the items not known yet. The known ones stay as they are, because a card may be showing them. */
export function mergeNews(known: readonly Concept[], loaded: readonly Concept[]): readonly Concept[] {
  const ids = new Set(known.map(({ id }) => id));
  const added = loaded.filter(({ id }) => !ids.has(id));
  return added.length ? [...known, ...added] : known;
}
