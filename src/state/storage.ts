import { emptyProgress, type Progress, parseProgress } from '../core/progress';

export const STORAGE_KEY = 'ancora-una.progress';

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
