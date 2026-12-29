import { describe, expect, it } from 'vitest';
import { conceptsOf } from '../core/feed';
import { isOrderCorrect } from '../core/grading';
import { topics } from '.';
import type { Concept, Exercise } from './types';

const LIMITS = { title: 60, body: 340, prompt: 130, option: 60, why: 200, hint: 160 };

const concepts = topics.flatMap((topic) => conceptsOf(topic).map((concept) => ({ topic, concept })));

const duplicates = (values: readonly string[]) =>
  values.filter((value, index) => values.indexOf(value) !== index);

function exerciseProblems(exercise: Exercise): string[] {
  const problems: string[] = [];
  const expectThat = (condition: boolean, problem: string) => condition || problems.push(problem);

  expectThat(exercise.prompt.length <= LIMITS.prompt, `prompt too long: ${exercise.prompt}`);
  expectThat(exercise.why.length > 0 && exercise.why.length <= LIMITS.why, `bad why: ${exercise.why}`);
  if (exercise.type === 'gap') {
    expectThat(exercise.text.split('___').length === 2, `needs one gap: ${exercise.text}`);
  }
  switch (exercise.type) {
    case 'gap':
    case 'choice':
      expectThat(
        exercise.options.length >= 3 && exercise.options.length <= 4,
        `3 or 4 options: ${exercise.prompt}`,
      );
      expectThat(duplicates(exercise.options).length === 0, `repeated option: ${exercise.prompt}`);
      expectThat(
        exercise.options.every((option) => option.length <= LIMITS.option),
        `option too long: ${exercise.prompt}`,
      );
      break;
    case 'order': {
      const words = exercise.answer.split(' ');
      const tiles = [...words, ...(exercise.extra ?? [])].map((word) => word.toLowerCase()).sort();
      expectThat(words.length >= 3, `too short to order: ${exercise.answer}`);
      expectThat(!/[.,!?]/.test(exercise.answer), `punctuation in answer: ${exercise.answer}`);
      expectThat(isOrderCorrect(exercise, words), `own answer refused: ${exercise.answer}`);
      for (const accepted of exercise.accept ?? []) {
        const rest = [...tiles];
        const buildable = accepted.split(' ').every((word) => {
          const index = rest.indexOf(word.toLowerCase());
          if (index >= 0) rest.splice(index, 1);
          return index >= 0;
        });
        expectThat(buildable, `cannot be built with the tiles: ${accepted}`);
      }
      break;
    }
    case 'mistake': {
      const words = exercise.sentence.split(' ');
      expectThat(
        words.filter((word) => word === exercise.wrong).length === 1,
        `bad mistake: ${exercise.sentence}`,
      );
      expectThat(duplicates(words).length === 0, `repeated word: ${exercise.sentence}`);
      break;
    }
    case 'estimate':
      expectThat(
        exercise.min <= exercise.answer && exercise.answer <= exercise.max && exercise.step > 0,
        `answer out of range: ${exercise.prompt}`,
      );
  }
  return problems;
}

function lessonProblems({ lesson }: Concept): string[] {
  if (!lesson) return [];
  const problems: string[] = [];
  if (lesson.title.length > LIMITS.title) problems.push(`title too long: ${lesson.title}`);
  if (lesson.body.length > LIMITS.body)
    problems.push(`body too long (${lesson.body.length}): ${lesson.title}`);
  if (lesson.source && !lesson.source.startsWith('https://')) problems.push(`source: ${lesson.source}`);
  return problems;
}

describe('content', () => {
  it('has unique ids', () => {
    expect(duplicates(topics.map(({ id }) => id))).toEqual([]);
    expect(duplicates(concepts.map(({ concept }) => concept.id))).toEqual([]);
  });

  it('has well formed lessons and exercises', () => {
    const problems = concepts.flatMap(({ concept }) => [
      ...lessonProblems(concept),
      ...concept.exercises.flatMap(exerciseProblems),
    ]);
    expect(problems).toEqual([]);
  });

  it('teaches every path concept in two ways and practises it more than once', () => {
    const incomplete = concepts
      .filter(
        ({ topic, concept }) =>
          topic.mode === 'path' && !(concept.lesson && concept.hint && concept.exercises[1]),
      )
      .map(({ concept }) => concept.id);
    expect(incomplete).toEqual([]);
  });

  it('dates and sources every news item', () => {
    const incomplete = concepts
      .filter(({ topic }) => topic.mode === 'news')
      .filter(({ concept }) => Number.isNaN(Date.parse(concept.date ?? '')) || !concept.lesson?.source)
      .map(({ concept }) => concept.id);
    expect(incomplete).toEqual([]);
  });

  it('uses straight Italian typography', () => {
    // Typographic apostrophes only, so that cards look consistent.
    const straight = concepts
      .filter(({ concept }) => JSON.stringify(concept).includes("'"))
      .map((c) => c.concept.id);
    expect(straight).toEqual([]);
  });
});
