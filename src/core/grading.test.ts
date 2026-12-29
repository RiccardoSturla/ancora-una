import { describe, expect, it } from 'vitest';
import type { EstimateExercise, OrderExercise, WriteExercise } from '../content/types';
import { createProblem } from './arithmetic';
import { gradeEstimate, gradeWriting, isOrderCorrect, pointsFor } from './grading';
import { seededRng } from './random';

describe('isOrderCorrect', () => {
  const exercise: OrderExercise = {
    type: 'order',
    prompt: '',
    answer: 'Ainda não comi',
    accept: ['Não comi ainda'],
    why: '',
  };

  it('accepts the answer and its variants, whatever the capitals', () => {
    expect(isOrderCorrect(exercise, ['Ainda', 'não', 'comi'])).toBe(true);
    expect(isOrderCorrect(exercise, ['não', 'comi', 'Ainda'])).toBe(true);
  });

  it('keeps accents significant', () => {
    expect(isOrderCorrect(exercise, ['Ainda', 'nao', 'comi'])).toBe(false);
  });
});

describe('gradeWriting', () => {
  const writing = (answer: string): WriteExercise => ({
    type: 'write',
    prompt: '',
    text: '___',
    answer,
    why: '',
  });

  it('ignores capitals, spaces and hyphens', () => {
    expect(gradeWriting(writing('guarda-chuva'), ' Guarda chuva ')).toBe('exact');
  });

  it('forgives missing accents, but tells them apart from the exact word', () => {
    expect(gradeWriting(writing('avó'), 'avó')).toBe('exact');
    expect(gradeWriting(writing('avó'), 'avo')).toBe('accents');
    expect(gradeWriting(writing('maçã'), 'maca')).toBe('accents');
  });

  it('refuses another word or an empty answer', () => {
    expect(gradeWriting(writing('casa'), 'caso')).toBe('wrong');
    expect(gradeWriting(writing('casa'), '')).toBe('wrong');
  });
});

describe('gradeEstimate', () => {
  const exercise: EstimateExercise = {
    type: 'estimate',
    prompt: '',
    answer: 1000,
    min: 0,
    max: 3000,
    step: 10,
    unit: '',
    why: '',
  };

  it.each([
    [1000, 'exact'],
    [1050, 'exact'],
    [1240, 'close'],
    [750, 'close'],
    [1300, 'far'],
  ])('grades %d as %s', (value, grade) => {
    expect(gradeEstimate(exercise, value)).toBe(grade);
  });
});

describe('pointsFor', () => {
  it('grows with the combo up to a limit, and with golden cards', () => {
    expect([1, 3, 12, 99].map((combo) => pointsFor(combo))).toEqual([10, 15, 30, 30]);
    expect(pointsFor(1, { golden: true, exact: true })).toBe(60);
  });
});

describe('createProblem', () => {
  it('gives whole, positive answers that match the text', () => {
    const rng = seededRng('problems');
    for (let index = 0; index < 500; index++) {
      const { text, answer } = createProblem(rng);
      const [a = 0, operator, b = 0] = text.split(' ').map((part) => (/\d/.test(part) ? Number(part) : part));
      const [left, right] = [Number(a), Number(b)];
      const results: Record<string, number> = {
        '+': left + right,
        '−': left - right,
        '×': left * right,
        '÷': left / right,
      };
      expect(answer).toBe(results[String(operator)]);
      expect(answer).toBeGreaterThan(0);
    }
  });
});
