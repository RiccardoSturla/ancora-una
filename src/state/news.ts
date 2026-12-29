import { MINUTE } from '../core/dates';
import { activeTopics, countUnread } from '../core/feed';
import { mergeNews, parseNews } from '../core/news';
import { newsItems, topics } from './catalog';
import { showToast } from './feedback';
import { progress } from './progress';
import { saveNews } from './storage';

/** GitHub Pages caches files for ten minutes, so asking more often finds nothing. */
const CHECK_EVERY = 10 * MINUTE;
const RETRY_AFTER = MINUTE;
const TIMEOUT = 15_000;

let nextCheck = 0;

const unread = (): number =>
  activeTopics(topics.value, progress.value)
    .filter(({ mode }) => mode === 'news')
    .reduce((sum, topic) => sum + countUnread(topic, progress.value, Date.now()), 0);

/** Looks for new items. Without a connection the app goes on with those it has. */
async function checkNews(): Promise<void> {
  if (Date.now() < nextCheck) return;
  nextCheck = Date.now() + CHECK_EVERY;
  try {
    const response = await fetch(`${import.meta.env.BASE_URL}news.json`, {
      cache: 'no-cache',
      signal: AbortSignal.timeout(TIMEOUT),
    });
    if (!response.ok) return;
    const json = await response.text();
    const loaded = parseNews(json);
    if (!loaded) return;
    saveNews(json);

    const isFirstLoad = newsItems.value.length === 0;
    const before = unread();
    newsItems.value = mergeNews(newsItems.value, loaded);
    const added = unread() - before;
    if (added > 0 && !isFirstLoad) showToast(added === 1 ? 'Una notizia nuova' : `${added} notizie nuove`);
  } catch {
    // Offline, or the request took too long.
    nextCheck = Date.now() + RETRY_AFTER;
  }
}

/** Called while scrolling: when the news run out, it looks for more. */
export function refillNews(): void {
  if (unread() === 0) void checkNews();
}

/** Checks when the app opens and every time it comes back to the foreground. */
export function startNews(): void {
  void checkNews();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) void checkNews();
  });
}
