import { ai } from './ai';
import { algorithms } from './algorithms';
import { finance } from './finance';
import { health } from './health';
import { mentalMath } from './mental-math';
import { news } from './news';
import { portuguese } from './portuguese';
import type { Concept, Topic } from './types';

export const topics: readonly Topic[] = [portuguese, news, ai, finance, health, algorithms, mentalMath];

const topicsById = new Map(topics.map((topic) => [topic.id, topic]));

const conceptsById = new Map<string, Concept>(
  topics
    .flatMap((topic) =>
      topic.mode === 'path' ? topic.units.flatMap((unit) => unit.concepts) : topic.concepts,
    )
    .map((concept) => [concept.id, concept]),
);

export function getTopic(id: string): Topic {
  const topic = topicsById.get(id);
  if (!topic) throw new Error(`Unknown topic: ${id}`);
  return topic;
}

export function getConcept(id: string): Concept {
  const concept = conceptsById.get(id);
  if (!concept) throw new Error(`Unknown concept: ${id}`);
  return concept;
}

/** For saved progress, which may refer to concepts that were removed. */
export const findConcept = (id: string): Concept | undefined => conceptsById.get(id);
