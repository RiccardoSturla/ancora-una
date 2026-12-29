import type { Rng } from './random';

export interface Problem {
  text: string;
  answer: number;
}

const between = (min: number, max: number, rng: Rng): number => min + Math.floor(rng() * (max - min + 1));

/** Same default ranges as Zetamac, a common benchmark for mental arithmetic. */
export function createProblem(rng: Rng = Math.random): Problem {
  const a = between(2, 100, rng);
  const b = between(2, 100, rng);
  const factor = between(2, 12, rng);
  switch (between(0, 3, rng)) {
    case 0:
      return { text: `${a} + ${b}`, answer: a + b };
    case 1:
      return { text: `${a + b} − ${a}`, answer: b };
    case 2:
      return { text: `${factor} × ${b}`, answer: factor * b };
    default:
      return { text: `${factor * b} ÷ ${factor}`, answer: b };
  }
}
