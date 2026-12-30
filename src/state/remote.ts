import type { Topic } from '../content/types';
import { MINUTE } from '../core/dates';
import { activeTopics, countUnread } from '../core/feed';
import { mergeCards, parseLessons, parseNews } from '../core/remote';
import { lessons, newsItems, topics } from './catalog';
import { showToast } from './feedback';
import { progress } from './progress';
import { saveLessons, saveNews } from './storage';

/** GitHub Pages caches files for ten minutes, so asking more often finds nothing. */
const CHECK_EVERY = 10 * MINUTE;
const RETRY_AFTER = MINUTE;
const TIMEOUT = 15_000;

let nextCheck = 0;

const unread = (mode: Topic['mode']): number =>
  activeTopics(topics.value, progress.value)
    .filter((topic) => topic.mode === mode)
    .reduce((sum, topic) => sum + countUnread(topic, progress.value, Date.now()), 0);

/** Undefined when the server has no such file. Fails without a connection. */
async function download(file: string): Promise<string | undefined> {
  const response = await fetch(`${import.meta.env.BASE_URL}${file}`, {
    cache: 'no-cache',
    signal: AbortSignal.timeout(TIMEOUT),
  });
  return response.ok ? response.text() : undefined;
}

async function loadLessons(): Promise<void> {
  const json = await download('lessons.json');
  const loaded = json && parseLessons(json);
  if (!loaded) return;
  saveLessons(json);
  lessons.value = mergeCards(lessons.value, loaded);
}

async function loadNews(): Promise<void> {
  const json = await download('news.json');
  const loaded = json && parseNews(json);
  if (!loaded) return;
  saveNews(json);

  const isFirstLoad = newsItems.value.length === 0;
  const before = unread('news');
  newsItems.value = mergeCards(newsItems.value, loaded);
  const added = unread('news') - before;
  if (added > 0 && !isFirstLoad) showToast(added === 1 ? 'Una notizia nuova' : `${added} notizie nuove`);
}

/** Looks for new cards. Without a connection the app goes on with those it has. */
async function checkCards(): Promise<void> {
  if (Date.now() < nextCheck) return;
  nextCheck = Date.now() + CHECK_EVERY;
  const results = await Promise.allSettled([loadNews(), loadLessons()]);
  // Offline, or a request took too long.
  if (results.some(({ status }) => status === 'rejected')) nextCheck = Date.now() + RETRY_AFTER;
}

/** Called while scrolling: when the news or the lessons run out, it looks for more. */
export function refillCards(): void {
  if (unread('news') === 0 || unread('mix') === 0) void checkCards();
}

/** Checks when the app opens and every time it comes back to the foreground. */
export function startRemoteCards(): void {
  void checkCards();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void checkCards();
  });
}
