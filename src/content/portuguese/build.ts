import type { ChoiceExercise, Concept, Exercise, Unit } from '../types';

/**
 * Builds the units from compact sources. Vocabulary is one row per word, and the exercises are
 * derived from it, so that thousands of them need no writing. See docs/writing-content.md.
 */

interface UnitSource {
  id: string;
  title: string;
  goal: string;
  level?: string;
  /** Grammar, usage and verb tables, spread among the words. */
  lessons: readonly Concept[];
  /** One word per line: `word | meaning | sentence with the [word] | its meaning | optional note`. */
  words: string;
  /** Texts that use the words of the unit, so they come last. */
  readings?: readonly Concept[];
}

interface Word {
  text: string;
  meaning: string;
  /** The word as it appears in the sentence. */
  form: string;
  /** Sentence with `___` in place of the word. */
  gap: string;
  sentence: string;
  /** Same sentence in another valid order. */
  variants: readonly string[];
  sentenceMeaning: string;
  note: string | undefined;
  kind: string;
}

const MAX_DISTRACTORS = 6;
const ORDER_WORDS = { min: 3, max: 8 };
const MAX_WRITTEN = 18;

const capitalize = (text: string): string => text.charAt(0).toUpperCase() + text.slice(1);
const withoutPunctuation = (text: string): string => text.replace(/[.,!?:;…]/g, '').trim();

/** Words of the same kind make plausible wrong answers. */
function kindOf(text: string, meaning: string): string {
  // The article in the meaning tells «a casa» from «a seguir».
  const isNoun = /^(l’|(il|lo|la|i|gli|le) )/.test(meaning);
  if (isNoun && /^os? /.test(text)) return 'masculine';
  if (isNoun && /^as? /.test(text)) return 'feminine';
  if (/^\p{Lu}/u.test(text)) return 'name';
  if (/([aei]r|ôr)(-se)?$/.test(text) && /r(e|si)\b/.test(meaning)) return 'verb';
  return text.includes(' ') ? 'phrase' : 'other';
}

function parseWord(line: string): Word {
  const [text, meaning, source, sentenceMeaning, note] = line.split('|').map((field) => field.trim());
  const [marked = '', ...variants] = (source ?? '').split(' = ');
  const form = /\[(.+)\]/.exec(marked)?.[1];
  if (!text || !meaning || !sentenceMeaning || !form) throw new Error(`Malformed word: ${line}`);
  const startsSentence = marked.startsWith('[') && !/^\p{Lu}/u.test(text);
  return {
    text,
    meaning,
    form: startsSentence ? form.charAt(0).toLowerCase() + form.slice(1) : form,
    gap: marked.replace(/\[.+\]/, '___'),
    sentence: marked.replace(/[[\]]/g, ''),
    variants,
    sentenceMeaning,
    note,
    kind: kindOf(text, meaning),
  };
}

const parseWords = (source: string): Word[] => source.trim().split('\n').map(parseWord);

/** Values of other words, those of the same kind first, starting from the neighbours. */
function distractors(word: Word, words: readonly Word[], value: (word: Word) => string): string[] {
  const position = words.indexOf(word);
  const others = [...words.slice(position + 1), ...words.slice(0, position)];
  const alike = others.filter(({ kind }) => kind === word.kind);
  const pool = alike.length >= 3 ? alike : [...alike, ...others.filter(({ kind }) => kind !== word.kind)];
  const values = new Set(pool.map(value));
  values.delete(value(word));
  return [...values].slice(0, MAX_DISTRACTORS);
}

function wordConcept(word: Word, words: readonly Word[]): Concept {
  const { text, meaning, form, gap, sentence, variants, sentenceMeaning, note } = word;
  const why = `«${capitalize(text)}»: ${meaning}.${note ? ` ${note}` : ''}`;
  const inSentence = gap.startsWith('___') ? capitalize : (value: string) => value;
  const forms = distractors(word, words, (other) => other.form);
  const answer = withoutPunctuation(sentence);
  const length = answer.split(' ').length;

  const exercises: Exercise[] = [
    {
      type: 'gap',
      prompt: sentenceMeaning,
      text: gap,
      options: [inSentence(form), ...forms.map(inSentence)],
      why,
      say: sentence,
    },
  ];
  if (length >= ORDER_WORDS.min && length <= ORDER_WORDS.max) {
    exercises.push({
      type: 'order',
      prompt: sentenceMeaning,
      answer,
      accept: variants.map(withoutPunctuation),
      extra: forms.slice(0, 1).flatMap((other) => other.split(' ')),
      why,
      say: sentence,
    });
  }
  if (form.length <= MAX_WRITTEN) {
    exercises.push({ type: 'write', prompt: sentenceMeaning, text: gap, answer: form, why, say: sentence });
  }

  return {
    id: `pt:${text}`,
    lesson: {
      title: capitalize(text),
      body: `${capitalize(meaning)}.${note ? ` ${note}` : ''}`,
      example: { text: sentence, meaning: sentenceMeaning },
      say: `${text}. ${sentence}`,
    },
    hint: `«${sentence}» ${sentenceMeaning}`,
    exercises: [
      {
        type: 'choice',
        prompt: `Cosa vuol dire «${text}»?`,
        options: [meaning, ...distractors(word, words, (other) => other.meaning)],
        why,
        say: sentence,
      },
      {
        type: 'choice',
        prompt: `Come si dice «${meaning}»?`,
        options: [text, ...distractors(word, words, (other) => other.text)],
        why,
        say: sentence,
      },
      ...exercises,
    ],
  };
}

/** Shorthands for handwritten lessons. The sentence to listen to is the solved exercise. */

type Options = ChoiceExercise['options'];

export const choice = (prompt: string, options: Options, why: string, say?: string): Exercise => ({
  type: 'choice',
  prompt,
  options,
  why,
  ...(say && { say }),
});

export const gap = (prompt: string, text: string, options: Options, why: string): Exercise => ({
  type: 'gap',
  prompt,
  text,
  options,
  why,
  say: text.replace('___', options[0]),
});

export const order = (
  prompt: string,
  answer: string,
  extra: readonly string[],
  why: string,
  accept: readonly string[] = [],
): Exercise => ({ type: 'order', prompt, answer, extra, why, accept, say: `${answer}.` });

export const mistake = (
  prompt: string,
  sentence: string,
  wrong: string,
  fix: string,
  why: string,
): Exercise => ({ type: 'mistake', prompt, sentence, wrong, fix, why, say: sentence.replace(wrong, fix) });

export const lesson = (
  id: string,
  { hint, ...text }: { title: string; body: string; say: string; hint: string },
  exercises: Concept['exercises'],
): Concept => ({ id, lesson: text, hint, exercises });

const PERSONS = ['eu', 'tu', 'ele, você', 'nós', 'eles, vocês'] as const;
/** The most useful persons first. */
const DRILL_ORDER = [0, 2, 3, 4, 1] as const;

/** A tense of a verb: a table to read, then every person to choose and finally to write. */
export function verbTable(verb: string, meaning: string, tense: string, source: string, note = ''): Concept {
  const forms = source.split(' ');
  if (forms.length !== PERSONS.length) throw new Error(`Malformed verb: ${verb} ${tense}`);
  const table = PERSONS.map((person, index) => [person, forms[index] ?? ''] as const);
  const why = `${table.map((row) => row.join(' ')).join('; ')}.`;
  const question = (index: number) => ({
    prompt: `«${capitalize(verb)}», ${meaning}: ${tense}`,
    text: `${PERSONS[index]} ___`,
    why,
    say: source,
  });
  const drill = (toExercise: (index: number, form: string) => Exercise) =>
    DRILL_ORDER.map((index) => toExercise(index, forms[index] ?? ''));
  return {
    id: `pt-verb:${verb}:${tense}`,
    lesson: {
      title: `«${capitalize(verb)}»: ${tense}`,
      body: `${capitalize(meaning)}. ${note}`.trim(),
      table,
      say: source,
    },
    hint: note || 'Ripeti la tabella ad alta voce due volte: il ritmo aiuta più della regola.',
    rotation: PERSONS.length,
    exercises: [
      ...drill((index, form) => ({
        type: 'gap',
        ...question(index),
        options: [form, ...new Set(forms.filter((other) => other !== form))],
      })),
      ...drill((index, form) => ({ type: 'write', ...question(index), answer: form })),
    ] as unknown as Concept['exercises'],
  };
}

type Question = Pick<ChoiceExercise, 'prompt' | 'options' | 'why'>;

/** A short text in Portuguese, then questions about it. */
export function reading(
  id: string,
  title: string,
  passage: string,
  hint: string,
  questions: readonly [Question, Question, ...Question[]],
): Concept {
  const [first, ...others] = questions.map((question) => ({ type: 'choice' as const, passage, ...question }));
  if (!first) throw new Error(`No questions: ${id}`);
  return { id, lesson: { title, body: passage, say: passage }, hint, exercises: [first, ...others] };
}

/** Spreads the lessons evenly among the words, starting with a lesson. */
function interleave(lessons: readonly Concept[], words: readonly Concept[]): Concept[] {
  const wordsPerLesson = words.length / Math.max(1, lessons.length);
  return [
    ...lessons.flatMap((lesson, index) => [
      lesson,
      ...words.slice(Math.round(index * wordsPerLesson), Math.round((index + 1) * wordsPerLesson)),
    ]),
    ...(lessons.length ? [] : words),
  ];
}

export function buildUnit({ lessons, words, readings = [], ...unit }: UnitSource): Unit {
  const parsed = parseWords(words);
  const concepts = parsed.map((word) => wordConcept(word, parsed));
  return { ...unit, concepts: [...interleave(lessons, concepts), ...readings] };
}
