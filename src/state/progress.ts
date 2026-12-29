import { signal } from '@preact/signals';
import { type Progress, parseProgress } from '../core/progress';
import { loadProgress, STORAGE_KEY, saveProgress } from './storage';

export const progress = signal<Progress>(loadProgress());
/** True when the last change could not be written to the device. */
export const saveFailed = signal(false);

export function commit(next: Progress): void {
  progress.value = next;
  saveFailed.value = !saveProgress(next);
}

/** Another tab saved: continue from its version instead of overwriting it. */
window.addEventListener('storage', ({ key, newValue }) => {
  if (key !== STORAGE_KEY || newValue === null) return;
  const saved = parseProgress(newValue);
  if (saved) progress.value = saved;
});

export function requestPersistentStorage(): void {
  void navigator.storage?.persist?.();
}
