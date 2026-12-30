import { describe, expect, it } from 'vitest';
import { DAY, dayKey, daysBefore, MINUTE } from './dates';
import type { MemoryCard } from './memory';
import {
  addCorrectAnswer,
  conceptProgress,
  dayStreak,
  emptyProgress,
  type Progress,
  parseProgress,
  recordAnswer,
  today,
} from './progress';

const NOW = new Date(2026, 11, 29, 10).getTime();
const right = { correct: true, points: 10 };
const wrong = { correct: false, points: 0 };

const meetGoal = (progress: Progress, time: number): Progress =>
  Array.from({ length: progress.settings.dailyGoal }).reduce<Progress>(
    (state) => addCorrectAnswer(state, time, 10),
    progress,
  );

describe('recordAnswer', () => {
  it('waits longer after every right answer', () => {
    let progress = emptyProgress();
    let now = NOW;
    const waits: number[] = [];
    for (let review = 0; review < 5; review++) {
      progress = recordAnswer(progress, 'a', right, now);
      const dueAt = conceptProgress(progress, 'a').card?.dueAt ?? 0;
      waits.push(dueAt - now);
      now = dueAt;
    }
    expect(waits).toEqual(waits.toSorted((a, b) => a - b));
    expect(waits[0]).toBeGreaterThan(DAY);
    expect(waits[4]).toBeLessThanOrEqual(366 * DAY);
  });

  it('restarts the streak and comes back within minutes after a wrong answer', () => {
    const progress = [right, right, wrong].reduce(
      (state, answer, index) => recordAnswer(state, 'a', answer, NOW + index * DAY),
      emptyProgress(),
    );
    const { streak, card } = conceptProgress(progress, 'a');
    expect(streak).toBe(0);
    expect((card?.dueAt ?? 0) - (NOW + 2 * DAY)).toBeLessThanOrEqual(10 * MINUTE);
  });

  it('counts answers and points of the day', () => {
    const progress = [right, wrong, right].reduce(
      (state, answer) => recordAnswer(state, 'a', answer, NOW),
      emptyProgress(),
    );
    expect(today(progress, NOW)).toMatchObject({ correct: 2, answered: 3, points: 20, goalMet: false });
  });

  it('goes on from a review saved when new concepts still had two short steps', () => {
    const { card } = conceptProgress(recordAnswer(emptyProgress(), 'a', right, NOW), 'a');
    if (!card) throw new Error('no card');
    const saved = { ...card, state: 1, scheduleStatus: 'learning', learningStep: 1, scheduledDays: 0 };
    const concepts = { a: { streak: 1, card: { ...saved, dueAt: NOW + 10 * MINUTE } as MemoryCard } };
    const progress = recordAnswer({ ...emptyProgress(), concepts }, 'a', right, NOW + DAY);
    expect(conceptProgress(progress, 'a').card?.dueAt).toBeGreaterThan(NOW + 2 * DAY);
  });
});

describe('dayStreak', () => {
  const yesterday = daysBefore(NOW, 1);

  it('counts consecutive days, and today only once the goal is met', () => {
    const progress = meetGoal(meetGoal(emptyProgress(), daysBefore(NOW, 2)), yesterday);
    expect(dayStreak(progress, NOW)).toBe(2);
    expect(dayStreak(meetGoal(progress, NOW), NOW)).toBe(3);
  });

  it('stops at a missed day', () => {
    const progress = meetGoal(meetGoal(emptyProgress(), daysBefore(NOW, 3)), yesterday);
    expect(dayStreak(progress, NOW)).toBe(1);
  });

  it('survives a higher daily goal', () => {
    const progress = meetGoal(emptyProgress(), yesterday);
    const raised = { ...progress, settings: { ...progress.settings, dailyGoal: 50 } };
    expect(dayStreak(raised, NOW)).toBe(1);
  });

  it('works across daylight saving changes', () => {
    const afterChange = new Date(2026, 9, 26, 0, 30).getTime();
    expect([0, 1, 2].map((days) => dayKey(daysBefore(afterChange, days)))).toEqual([
      '2026-10-26',
      '2026-10-25',
      '2026-10-24',
    ]);
  });
});

describe('parseProgress', () => {
  it('restores what was saved, ready for the next review', () => {
    const progress = recordAnswer(emptyProgress(), 'a', right, NOW);
    const restored = parseProgress(JSON.stringify(progress));
    expect(restored).toEqual(progress);
    expect(recordAnswer(restored as Progress, 'a', right, NOW + DAY)).toEqual(
      recordAnswer(progress, 'a', right, NOW + DAY),
    );
  });

  it('fills in settings added later', () => {
    const { sound, ...settings } = emptyProgress().settings;
    expect(parseProgress(JSON.stringify({ ...emptyProgress(), settings }))?.settings.sound).toBe(sound);
  });

  it.each(['', 'null', '[]', '{}', '{"version":2}', '{"version":1,"concepts":[]}'])('refuses %j', (json) => {
    expect(parseProgress(json)).toBeUndefined();
  });
});
