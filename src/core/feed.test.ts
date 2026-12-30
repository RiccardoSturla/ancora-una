import { describe, expect, it } from 'vitest';
import { topics as realTopics } from '../content';
import type { NewsTopic, Topic } from '../content/types';
import { DAY, HOUR, MINUTE } from './dates';
import { conceptsOf, dueTomorrow, exerciseIndex, type FeedCard, nextCard } from './feed';
import { concept, mixTopic, pathTopic } from './fixtures';
import { isPassed, isRemembered, lastOpenUnit, markKnown } from './path';
import { emptyProgress, type Progress, recordAnswer, updateConcept, updateTopic } from './progress';
import { seededRng } from './random';

const NOW = new Date(2026, 11, 29, 10).getTime();
const CARD_MS = 15_000;

interface Simulation {
  topics: readonly Topic[];
  cards: number;
  progress?: Progress;
  start?: number;
  answers?: (card: FeedCard & { kind: 'exercise' }) => boolean;
  onCard?: (card: FeedCard, progress: Progress) => void;
}

/** Plays the feed like the app does, with one card always ready in advance. */
function simulate({
  topics,
  cards,
  progress = emptyProgress(),
  start = NOW,
  answers = () => true,
  onCard,
}: Simulation) {
  const rng = seededRng('simulation');
  const history: FeedCard[] = [];
  let now = start;
  const add = () => history.push(nextCard({ topics, progress, history, now, rng }));
  add();
  for (let index = 0; index < cards; index++) {
    add();
    const card = history[index] as FeedCard;
    onCard?.(card, progress);
    if (card.kind === 'lesson') progress = updateConcept(progress, card.conceptId, { introducedAt: now });
    if (card.kind === 'exercise') {
      progress = recordAnswer(progress, card.conceptId, { correct: answers(card), points: 10 }, now);
    }
    now += CARD_MS;
  }
  return { history: history.slice(0, cards), progress, now };
}

const isQuestion = (kind: FeedCard['kind']) => kind === 'exercise' || kind === 'sprint';

const next = (topics: readonly Topic[], progress: Progress, now = NOW, seed = 'seed') =>
  nextCard({ topics, progress, history: [], now, rng: seededRng(seed) });

describe('nextCard', () => {
  it('checks a lesson of a path shortly after it was read', () => {
    const { history } = simulate({ topics: [pathTopic('a', 1, 20)], cards: 12 });
    const lesson = history.findIndex((card) => card.kind === 'lesson');
    const id = (history[lesson] as { conceptId: string }).conceptId;
    const check = history.findIndex((card) => card.kind === 'exercise' && card.conceptId === id);
    expect(check - lesson).toBeGreaterThan(2);
    expect(check - lesson).toBeLessThan(8);
  });

  it('never shows the same concept twice within three cards', () => {
    const { history } = simulate({ topics: [mixTopic('a', 8), mixTopic('b', 8)], cards: 300 });
    const ids = history.map((card, index) => ('conceptId' in card ? card.conceptId : `none-${index}`));
    for (let index = 2; index < ids.length; index++) {
      expect(new Set(ids.slice(index - 2, index + 1)).size).toBe(3);
    }
  });

  it('offers a skipped lesson again, but not right away', () => {
    const topic = mixTopic('a', 1);
    const other = mixTopic('b', 1);
    const progress = updateConcept(emptyProgress(), 'a-0', { skippedAt: NOW });
    expect(next([topic, other], progress, NOW + MINUTE)).toMatchObject({ conceptId: 'b-0' });
    expect(next([topic], progress, NOW + 31 * MINUTE)).toMatchObject({ kind: 'lesson', conceptId: 'a-0' });
  });

  it('brings back a wrong answer within the same session', () => {
    const topics = [pathTopic('a', 1, 30)];
    let missed: { id: string; index: number } | undefined;
    const { history } = simulate({
      topics,
      cards: 60,
      answers: (card) => {
        if (missed) return true;
        missed = { id: card.conceptId, index: 0 };
        return false;
      },
    });
    const shown = history.filter((card) => card.kind === 'exercise' && card.conceptId === missed?.id);
    expect(shown.length).toBeGreaterThan(1);
  });

  it('shows two new cards for each question, as long as there is something new', () => {
    const topics = [pathTopic('p', 1, 60), mixTopic('a', 60), mixTopic('m', 60, { sprint: true })];
    const { history } = simulate({ topics, cards: 120 });
    const questions = history.flatMap(({ kind }, index) => (isQuestion(kind) ? [index] : []));
    expect(questions.length).toBeGreaterThan(20);
    questions.slice(1).forEach((index, previous) => {
      expect(index - (questions[previous] ?? 0)).toBeGreaterThan(2);
    });
  });

  it('asks at most two questions in a row while a path has something new, or four with many waiting', () => {
    const topic = pathTopic('p', 1, 200);
    const longestRun = (waiting: number) => {
      const progress = conceptsOf(topic)
        .slice(0, waiting)
        .reduce(
          (state, { id }) => recordAnswer(state, id, { correct: true, points: 0 }, NOW - 60 * DAY),
          emptyProgress(),
        );
      const { history } = simulate({ topics: [topic], cards: 30, progress });
      const kinds = history.map(({ kind }) => (isQuestion(kind) ? 'q' : '.')).join('');
      return Math.max(...kinds.split('.').map((run) => run.length));
    };
    expect(longestRun(30)).toBe(2);
    expect(longestRun(90)).toBe(4);
  });

  it('asks about a mixed topic only when the lesson is no longer fresh in mind', () => {
    const topic = mixTopic('a', 1);
    const progress = updateConcept(emptyProgress(), 'a-0', { introducedAt: NOW });
    const other = mixTopic('b', 5);
    expect(next([topic, other], progress, NOW + HOUR)).toMatchObject({ kind: 'lesson' });
    expect(next([topic, other], progress, NOW + DAY)).toMatchObject({ conceptId: 'a-0', reason: 'check' });
  });

  it('is done with a mixed concept after two right answers, and with a news item after one', () => {
    const answered = (id: string, times: number) =>
      Array.from({ length: times }).reduce<Progress>(
        (state) => recordAnswer(state, id, { correct: true, points: 0 }, NOW),
        emptyProgress(),
      );
    const mix = mixTopic('a', 1);
    const news: NewsTopic = { ...mix, id: 'n', mode: 'news', concepts: [concept('n-0')] };
    const later = NOW + 300 * DAY;
    expect(dueTomorrow([mix], answered('a-0', 1), later)).toBe(1);
    expect(dueTomorrow([mix], answered('a-0', 2), later)).toBe(0);
    expect(dueTomorrow([news], answered('n-0', 1), later)).toBe(0);
  });

  it('respects topics that are off and falls back to all when every topic is off', () => {
    const topics = [mixTopic('a', 30), mixTopic('b', 30)];
    const off = updateTopic(emptyProgress(), 'a', { off: true });
    const { history } = simulate({ topics, cards: 60, progress: off });
    expect(history.every((card) => 'topicId' in card && card.topicId === 'b')).toBe(true);
    expect(next(topics, updateTopic(off, 'b', { off: true })).kind).toBe('lesson');
  });

  it('shows a topic more often when its weight is higher', () => {
    const topics = ['a', 'b', 'c'].map((id) => mixTopic(id, 200));
    const progress = updateTopic(updateTopic(emptyProgress(), 'a', { weight: 2 }), 'b', { weight: 0.5 });
    const { history } = simulate({ topics, cards: 200, progress });
    const lessons = (id: string) =>
      history.filter((card) => card.kind === 'lesson' && card.topicId === id).length;
    expect(lessons('a')).toBeGreaterThan(lessons('b') * 1.3);
  });

  it('serves news newest first and drops the expired ones', () => {
    const topic: NewsTopic = {
      ...mixTopic('n', 0),
      mode: 'news',
      concepts: [
        concept('expired', { date: '2026-05-01' }),
        concept('older', { date: '2026-11-01' }),
        concept('newest', { date: '2026-12-20' }),
      ],
    };
    const { history } = simulate({ topics: [topic], cards: 30 });
    const ids = history.flatMap((card) => ('conceptId' in card ? [card.conceptId] : []));
    expect(ids[0]).toBe('newest');
    expect(ids).toContain('older');
    expect(ids).not.toContain('expired');
  });

  it('mixes sprints with the concepts of a sprint topic', () => {
    const { history } = simulate({
      topics: [mixTopic('a', 20), mixTopic('m', 4, { sprint: true })],
      cards: 80,
    });
    expect(history.some(({ kind }) => kind === 'sprint')).toBe(true);
    expect(history.some((card) => card.kind === 'lesson' && card.topicId === 'm')).toBe(true);
  });
});

describe('path topics', () => {
  it('opens a unit only when the previous one is remembered', () => {
    const topic = pathTopic('p', 3, 5);
    let deepest = 0;
    const { progress } = simulate({
      topics: [topic],
      cards: 300,
      onCard: (card, state) => {
        if (card.kind !== 'lesson') return;
        const unit = topic.units.findIndex(({ concepts }) =>
          concepts.some(({ id }) => id === card.conceptId),
        );
        deepest = Math.max(deepest, unit);
        for (const previous of topic.units.slice(0, unit)) expect(isPassed(state, previous)).toBe(true);
      },
    });
    expect(deepest).toBe(2);
    expect(lastOpenUnit(progress, topic)).toBe(2);
  });

  it('does not advance when every answer is wrong', () => {
    const topic = pathTopic('p', 3, 5);
    const { progress } = simulate({ topics: [topic], cards: 100, answers: () => false });
    expect(lastOpenUnit(progress, topic)).toBe(0);
  });

  it('starts from the chosen unit', () => {
    const topic = pathTopic('p', 3, 5);
    const progress = updateTopic(emptyProgress(), 'p', { startUnit: 2 });
    expect(next([topic], progress)).toMatchObject({ kind: 'lesson', conceptId: 'p-2-0' });
  });
});

describe('exerciseIndex', () => {
  it('climbs from easy to hard, then alternates the two hardest', () => {
    const levels = [0, 1, 2, 3, 4, 5].map((streak) => exerciseIndex(concept('a'), streak));
    expect(levels).toEqual([0, 1, 2, 1, 2, 1]);
  });

  it('rotates among as many exercises as the concept asks for', () => {
    const levels = [2, 3, 4, 5].map((streak) => exerciseIndex(concept('a', { rotation: 3 }), streak));
    expect(levels).toEqual([2, 1, 0, 2]);
  });

  it('copes with a single exercise', () => {
    const single = concept('a', { exercises: [concept('a').exercises[0]] });
    expect([0, 1, 2, 3].map((streak) => exerciseIndex(single, streak))).toEqual([0, 0, 0, 0]);
  });
});

describe('a concept known before studying it', () => {
  it('counts as remembered, skips the lesson and comes back after some days', () => {
    const topic = pathTopic('path', 1, 3);
    const progress = markKnown(emptyProgress(), 'path-0-0', NOW);
    expect(isRemembered(progress, 'path-0-0')).toBe(true);
    expect(next([topic], progress)).toMatchObject({ kind: 'lesson', conceptId: 'path-0-1' });
    const due = progress.concepts['path-0-0']?.card?.dueAt ?? 0;
    expect(due).toBeGreaterThan(NOW + 2 * DAY);
  });
});

describe('with the real content', () => {
  it('lasts a month of daily use, with some mistakes, without repeating itself too soon', () => {
    const rng = seededRng('answers');
    let progress = emptyProgress();
    const introduced: number[] = [];
    for (let day = 0; day < 30; day++) {
      const result = simulate({
        topics: realTopics,
        cards: 60,
        progress,
        start: NOW + day * DAY,
        answers: () => rng() < 0.85,
      });
      progress = result.progress;
      introduced.push(Object.values(progress.concepts).filter((state) => state.introducedAt).length);
      expect(result.history.every(({ kind }) => kind !== 'checkpoint')).toBe(true);
    }
    const total = realTopics.flatMap(conceptsOf).length;
    expect(introduced[0]).toBeGreaterThan(10);
    expect(introduced.at(-1)).toBeGreaterThan(150);
    expect(introduced.at(-1)).toBeLessThan(total);
  });
});
