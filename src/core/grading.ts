import type { EstimateExercise, OrderExercise, WriteExercise } from '../content/types';

const normalize = (sentence: string): string =>
  sentence
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\- ]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();

export function isOrderCorrect({ answer, accept = [] }: OrderExercise, words: readonly string[]): boolean {
  const sentence = normalize(words.join(' '));
  return [answer, ...accept].some((valid) => normalize(valid) === sentence);
}

export type WriteGrade = 'exact' | 'accents' | 'wrong';

/** Accents are hard to type on a foreign keyboard, so missing ones are not a mistake. */
export function gradeWriting({ answer }: WriteExercise, text: string): WriteGrade {
  const words = (value: string) => normalize(value.replace(/-/g, ' '));
  const bare = (value: string) => words(value).normalize('NFD').replace(/\p{M}/gu, '');
  if (words(text) === words(answer)) return 'exact';
  return bare(text) === bare(answer) ? 'accents' : 'wrong';
}

export type EstimateGrade = 'exact' | 'close' | 'far';

export function gradeEstimate({ answer, min, max, step }: EstimateExercise, value: number): EstimateGrade {
  const error = Math.abs(value - answer);
  if (error <= Math.max(Math.abs(answer) * 0.05, step)) return 'exact';
  if (error <= Math.max(Math.abs(answer) * 0.25, (max - min) * 0.04)) return 'close';
  return 'far';
}

/** Points for a right answer. Combos raise them up to three times. */
export function pointsFor(combo: number, { golden = false, exact = false } = {}): number {
  const comboBonus = 1 + Math.min(4, Math.floor(combo / 3)) * 0.5;
  return Math.round(10 * comboBonus * (golden ? 3 : 1) * (exact ? 2 : 1));
}
