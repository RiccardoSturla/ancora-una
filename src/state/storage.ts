import type { Concept } from '../content/types';
import { emptyProgress, type Progress, parseProgress } from '../core/progress';
import { parseLessons, parseNews, type RemoteLesson } from '../core/remote';

export const STORAGE_KEY = 'ancora-una.progress';
const NEWS_KEY = 'ancora-una.news';
const LESSONS_KEY = 'ancora-una.lessons';

/**
 * localStorage rather than IndexedDB: progress is a small document, and a synchronous write
 * is not lost when Android kills the app right after an answer.
 */
export function loadProgress(storage: Storage = localStorage): Progress {
  const json = storage.getItem(STORAGE_KEY);
  if (json === null) return emptyProgress();
  const progress = parseProgress(json);
  if (progress) return progress;
  // Keep what could not be read, so that it is not overwritten by the next save.
  storage.setItem(`${STORAGE_KEY}.unreadable`, json);
  return emptyProgress();
}

/** Returns false when the browser refuses to store the progress. */
export function saveProgress(progress: Progress, storage: Storage = localStorage): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

/** The cards of the last visit, so that they are there offline and from the start. */
export const loadNews = (storage: Storage = localStorage): readonly Concept[] =>
  parseNews(storage.getItem(NEWS_KEY) ?? '') ?? [];

export const loadLessons = (storage: Storage = localStorage): readonly RemoteLesson[] =>
  parseLessons(storage.getItem(LESSONS_KEY) ?? '') ?? [];

function saveCards(key: string, json: string, storage: Storage): void {
  try {
    storage.setItem(key, json);
  } catch {
    // No room left: the cards stay available until the app is closed.
  }
}

export const saveNews = (json: string, storage: Storage = localStorage): void =>
  saveCards(NEWS_KEY, json, storage);

export const saveLessons = (json: string, storage: Storage = localStorage): void =>
  saveCards(LESSONS_KEY, json, storage);
