import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { conceptsOf } from '../core/feed';
import { isOrderCorrect } from '../core/grading';
import { parseLessons, parseNews } from '../core/remote';
import { topics as bundledTopics } from '.';
import type { Concept, Exercise } from './types';

const LIMITS = { title: 60, body: 340, prompt: 130, option: 60, why: 200, hint: 160, example: 60 };

const newsFile = readFileSync('public/news.json', 'utf8');
const news = parseNews(newsFile) ?? [];
const lessonsFile = readFileSync('public/lessons.json', 'utf8');
const lessons = parseLessons(lessonsFile) ?? [];
const topics = bundledTopics.map((topic) => {
  if (topic.mode === 'news') return { ...topic, concepts: news };
  if (topic.mode === 'path') return topic;
  return {
    ...topic,
    concepts: [...topic.concepts, ...lessons.filter((lesson) => lesson.topic === topic.id)],
  };
});

const concepts = topics.flatMap((topic) => conceptsOf(topic).map((concept) => ({ topic, concept })));

/** Words that point back to a lesson, which the reader may have seen days before. */
const DANGLING_REFERENCES = [
  /(?<!\p{L})(quest[oaie](?!\p{L})|quest’)/iu,
  /(?<!\p{L})(quel|quei|quegli|quell[oaie]|quell’\p{L}+)(?!\p{L})(?! (che|di|del|dello|della|dei|degli|delle)(?!\p{L}))/iu,
  /(?<!\p{L})(lo|dello|nello|allo) studio(?!\p{L})(?! (di|su|del|sul|sulla))/iu,
  /(?<!\p{L})così\?/iu,
  /^(e se|e quando|e perché)(?!\p{L})/iu,
];

/** Quotes are left out: they hold the sentence that the question is about. */
const standsAlone = (prompt: string) => {
  const question = prompt.replace(/«[^»]*»/g, '');
  return !DANGLING_REFERENCES.some((reference) => reference.test(question));
};

const duplicates = (values: readonly string[]) =>
  values.filter((value, index) => values.indexOf(value) !== index);

function exerciseProblems(exercise: Exercise): string[] {
  const problems: string[] = [];
  const expectThat = (condition: boolean, problem: string) => condition || problems.push(problem);

  expectThat(exercise.prompt.length <= LIMITS.prompt, `prompt too long: ${exercise.prompt}`);
  expectThat(exercise.why.length > 0 && exercise.why.length <= LIMITS.why, `bad why: ${exercise.why}`);
  if (exercise.type === 'gap' || exercise.type === 'write') {
    expectThat(exercise.text.split('___').length === 2, `needs one gap: ${exercise.text}`);
  }
  switch (exercise.type) {
    case 'gap':
    case 'choice':
      expectThat(exercise.options.length >= 3, `at least 3 options: ${exercise.prompt}`);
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

function lessonProblems({ lesson, hint = '' }: Concept): string[] {
  const problems: string[] = [];
  if (hint.length > LIMITS.hint) problems.push(`hint too long: ${hint}`);
  if (!lesson) return problems;
  if (lesson.title.length > LIMITS.title) problems.push(`title too long: ${lesson.title}`);
  if (lesson.body.length > LIMITS.body)
    problems.push(`body too long (${lesson.body.length}): ${lesson.title}`);
  if (lesson.example && lesson.example.text.length > LIMITS.example)
    problems.push(`example too long: ${lesson.example.text}`);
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

  it('asks questions that make sense without their lesson', () => {
    // Other types show a sentence to translate, and readings show their text.
    const unclear = concepts
      .flatMap(({ concept }) => concept.exercises)
      .filter(
        (exercise) =>
          exercise.type === 'estimate' || (exercise.type === 'choice' && exercise.passage === undefined),
      )
      .map(({ prompt }) => prompt)
      .filter((prompt) => !standsAlone(prompt));
    expect(unclear).toEqual([]);
  });

  it.each([
    'Quale problema resta in uno studio così?',
    'Secondo quella regola, quanti token?',
    'Che cosa distingue il metodo di questo studio?',
    'Dove erano più deboli i modelli dello studio?',
    'E se c’è scritto «EMPURRE»?',
  ])('recognises a question that needs its lesson: %s', (prompt) => {
    expect(standsAlone(prompt)).toBe(false);
  });

  it('has something to read before every question', () => {
    expect(concepts.filter(({ concept }) => !concept.lesson).map(({ concept }) => concept.id)).toEqual([]);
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

  it('has one meaning per word in a path, so that no wrong option is also right', () => {
    for (const topic of topics) {
      const meanings = conceptsOf(topic)
        .filter(({ id }) => id.startsWith('pt:'))
        .map(({ exercises }) => (exercises[0].type === 'choice' ? exercises[0].options[0] : ''));
      expect(duplicates(meanings)).toEqual([]);
    }
  });

  it('has a news file that the app reads in full', () => {
    const ids = (JSON.parse(newsFile) as { id: string }[]).map(({ id }) => id);
    expect(news.map(({ id }) => id)).toEqual(ids);
    expect(news.length).toBeGreaterThan(0);
  });

  it('has a lessons file that the app reads in full, for topics it can add to', () => {
    const ids = (JSON.parse(lessonsFile) as { id: string }[]).map(({ id }) => id);
    expect(lessons.map(({ id }) => id)).toEqual(ids);
    const mixed = topics.filter(({ mode }) => mode === 'mix').map(({ id }) => id);
    expect(lessons.filter(({ topic }) => !mixed.includes(topic)).map(({ id }) => id)).toEqual([]);
  });

  it('never tells the same lesson twice', () => {
    const titles = concepts.flatMap(({ concept }) => concept.lesson?.title.toLowerCase() ?? []);
    expect(duplicates(titles)).toEqual([]);
  });

  it('uses straight Italian typography', () => {
    // Typographic apostrophes only, so that cards look consistent.
    const straight = concepts
      .filter(({ concept }) => JSON.stringify(concept).includes("'"))
      .map((c) => c.concept.id);
    expect(straight).toEqual([]);
  });
});
