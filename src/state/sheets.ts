import { signal } from '@preact/signals';

export type Sheet =
  | { name: 'topics' }
  | { name: 'path'; topicId: string }
  | { name: 'saved' }
  | { name: 'settings' }
  | { name: 'progress' }
  | { name: 'challenge' };

export const sheet = signal<Sheet | undefined>(undefined);
