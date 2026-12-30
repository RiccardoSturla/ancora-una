import { computed, signal } from '@preact/signals';
import { topics as bundledTopics } from '../content';
import type { Concept, Topic } from '../content/types';
import { conceptsOf } from '../core/feed';
import { loadLessons, loadNews } from './storage';

export const newsItems = signal(loadNews());
export const lessons = signal(loadLessons());

/** The bundled topics, with the news and the lessons loaded so far. */
export const topics = computed<readonly Topic[]>(() =>
  bundledTopics.map((topic) => {
    if (topic.mode === 'news') return { ...topic, concepts: newsItems.value };
    if (topic.mode === 'path') return topic;
    const added = lessons.value.filter((lesson) => lesson.topic === topic.id);
    return added.length ? { ...topic, concepts: [...topic.concepts, ...added] } : topic;
  }),
);

const topicsById = computed(() => new Map(topics.value.map((topic) => [topic.id, topic])));

const bundledConcepts = new Map(bundledTopics.flatMap(conceptsOf).map((concept) => [concept.id, concept]));

export function getTopic(id: string): Topic {
  const topic = topicsById.value.get(id);
  if (!topic) throw new Error(`Unknown topic: ${id}`);
  return topic;
}

/** For saved progress, which may refer to concepts that were removed. */
export const findConcept = (id: string): Concept | undefined =>
  bundledConcepts.get(id) ?? [...newsItems.value, ...lessons.value].find((item) => item.id === id);

export function getConcept(id: string): Concept {
  const concept = findConcept(id);
  if (!concept) throw new Error(`Unknown concept: ${id}`);
  return concept;
}
