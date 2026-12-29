import type { EstimateExercise, OrderExercise } from '../content/types';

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
