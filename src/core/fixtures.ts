import type { Concept, MixTopic, PathTopic, Unit } from '../content/types';

/** Small topics for tests, independent of the real content. */

export const concept = (id: string, change: Partial<Concept> = {}): Concept => ({
  id,
  lesson: { title: id, body: id },
  exercises: [1, 2, 3].map((level) => ({
    type: 'choice',
    prompt: `${id} ${level}`,
    options: ['right', 'wrong'],
    why: 'because',
  })) as unknown as Concept['exercises'],
  ...change,
});

const look = { name: 'Topic', color: '#000000', ink: '#ffffff', art: 'bars' } as const;

export const mixTopic = (id: string, size: number, change: Partial<MixTopic> = {}): MixTopic => ({
  ...look,
  id,
  mode: 'mix',
  concepts: Array.from({ length: size }, (_, index) => concept(`${id}-${index}`)),
  ...change,
});

export const pathTopic = (id: string, units: number, size: number): PathTopic => ({
  ...look,
  id,
  mode: 'path',
  units: Array.from({ length: units }, (_, unit) => ({
    id: `${id}-${unit}`,
    title: `Unit ${unit}`,
    goal: 'Goal',
    concepts: Array.from({ length: size }, (_, index) => concept(`${id}-${unit}-${index}`)),
  })) as unknown as readonly [Unit, ...Unit[]],
});
