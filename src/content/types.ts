/** The learning material. See docs/writing-content.md for the authoring rules. */

interface ExerciseBase {
  /** Shown after the answer, right or wrong. */
  why: string;
  /** Optional sentence to listen to. An exercise must never depend on it. */
  say?: string;
}

/**
 * Pick one option. The first option is the correct one: the UI shuffles them, and draws three
 * wrong ones when there are more.
 */
export interface ChoiceExercise extends ExerciseBase {
  type: 'choice';
  /** A text to read before answering. */
  passage?: string;
  prompt: string;
  options: readonly [correct: string, ...wrong: string[]];
}

/** Fill the `___` in a sentence. The first option is the correct one. */
export interface GapExercise extends ExerciseBase {
  type: 'gap';
  /** What the sentence means, or any other hint needed to solve it. */
  prompt: string;
  text: string;
  options: readonly [correct: string, ...wrong: string[]];
}

/** Rebuild a sentence from shuffled words. */
export interface OrderExercise extends ExerciseBase {
  type: 'order';
  prompt: string;
  answer: string;
  /** Distractor words. */
  extra?: readonly string[];
  /** Other valid sentences that use the same tiles. */
  accept?: readonly string[];
}

/** Tap the wrong word in a sentence. */
export interface MistakeExercise extends ExerciseBase {
  type: 'mistake';
  prompt: string;
  sentence: string;
  /** Must appear exactly once in `sentence`. */
  wrong: string;
  fix: string;
}

/** Guess a number on a slider. */
export interface EstimateExercise extends ExerciseBase {
  type: 'estimate';
  prompt: string;
  answer: number;
  min: number;
  max: number;
  step: number;
  unit: string;
}

/** Type the word missing from a sentence. Accents are forgiven, but shown in the solution. */
export interface WriteExercise extends ExerciseBase {
  type: 'write';
  /** What the sentence means, or any other hint needed to solve it. */
  prompt: string;
  text: string;
  answer: string;
}

export type Exercise =
  ChoiceExercise | GapExercise | OrderExercise | MistakeExercise | EstimateExercise | WriteExercise;

export interface Lesson {
  title: string;
  body: string;
  /** A sentence that shows the word in use. */
  example?: { text: string; meaning: string };
  /** Rows of a small table, such as the forms of a verb. */
  table?: readonly (readonly [label: string, value: string])[];
  say?: string;
  source?: string;
}

/** The unit of memory: reviews are scheduled per concept, not per card. */
export interface Concept {
  /** Stable and globally unique. Saved progress refers to it, so never change or reuse one. */
  id: string;
  /** Without a lesson, the concept is introduced by its first exercise. */
  lesson?: Lesson;
  /** From the easiest to the hardest. */
  exercises: readonly [Exercise, ...Exercise[]];
  /** How many of the hardest exercises take turns once all have been solved. Two by default. */
  rotation?: number;
  /** A different explanation, shown after a wrong answer. */
  hint?: string;
  /** ISO date of the event. Only for news, which expire. */
  date?: string;
}

export interface Unit {
  id: string;
  title: string;
  /** What you can do once you finish the unit. */
  goal: string;
  /** Heading shown above the first unit of each level. */
  level?: string;
  concepts: readonly Concept[];
}

export type ArtName = 'tiles' | 'network' | 'bars' | 'digits' | 'curves' | 'pulse' | 'waves';

interface TopicBase {
  id: string;
  name: string;
  color: string;
  /** Text colour on top of `color`. */
  ink: string;
  art: ArtName;
  /** BCP 47 language of the `say` sentences. */
  speech?: string;
  /** Share of the new cards, relative to the other topics, until the user changes it. */
  weight?: number;
  /** Mixes timed mental arithmetic with the concepts. */
  sprint?: boolean;
}

/** Units in order: the next one opens when the previous one is remembered. */
export interface PathTopic extends TopicBase {
  mode: 'path';
  units: readonly [Unit, ...Unit[]];
}

/** Independent concepts, in any order. */
export interface MixTopic extends TopicBase {
  mode: 'mix';
  concepts: readonly Concept[];
}

/** Dated concepts, newest first. They expire. */
export interface NewsTopic extends TopicBase {
  mode: 'news';
  concepts: readonly Concept[];
}

export type Topic = PathTopic | MixTopic | NewsTopic;
