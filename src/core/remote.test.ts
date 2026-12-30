import { describe, expect, it } from 'vitest';
import { mergeCards, parseLessons, parseNews } from './remote';

const item = (id: string, change: object = {}) => ({
  id,
  date: '2026-12-01',
  lesson: { title: 'Titolo', body: 'Testo', source: 'https://example.com' },
  exercises: [{ type: 'choice', prompt: 'Domanda?', options: ['a', 'b', 'c'], why: 'Perché.' }],
  ...change,
});
const read = (...items: unknown[]) => parseNews(JSON.stringify(items))?.map(({ id }) => id);

describe('parseNews', () => {
  it('refuses what is not a news file', () => {
    expect(parseNews('<!doctype html>')).toBeUndefined();
    expect(parseNews('{"items": []}')).toBeUndefined();
  });

  it('leaves out the items it cannot show and keeps the others', () => {
    const lesson = item('x').lesson;
    expect(
      read(
        item('news-good'),
        null,
        item('pt-greetings'),
        item('news-no-date', { date: 'soon' }),
        item('news-no-source', { lesson: { ...lesson, source: undefined } }),
        item('news-unsafe-source', { lesson: { ...lesson, source: 'javascript:alert(1)' } }),
        item('news-no-exercise', { exercises: [] }),
        item('news-future-exercise', { exercises: [{ type: 'hologram' }] }),
        item('news-also-good'),
      ),
    ).toEqual(['news-good', 'news-also-good']);
  });
});

describe('parseLessons', () => {
  it('asks for a topic and an id of its own', () => {
    const items = [
      item('lesson-good', { topic: 'ai', date: undefined }),
      item('lesson-no-topic'),
      item('ai-tokens', { topic: 'ai' }),
    ];
    expect(parseLessons(JSON.stringify(items))?.map(({ id }) => id)).toEqual(['lesson-good']);
  });
});

describe('mergeCards', () => {
  const parse = (...items: unknown[]) => parseNews(JSON.stringify(items)) ?? [];

  it('adds what is new without touching or losing what is known', () => {
    const known = parse(item('news-a'), item('news-b'));
    const merged = mergeCards(known, parse(item('news-b', { date: '2026-12-09' }), item('news-c')));
    expect(merged.map(({ id }) => id)).toEqual(['news-a', 'news-b', 'news-c']);
    expect(merged[1]).toBe(known[1]);
  });

  it('returns the same list when nothing is new', () => {
    const known = parse(item('news-a'));
    expect(mergeCards(known, parse(item('news-a')))).toBe(known);
  });
});
