import type { NewsTopic } from './types';

/** The items are in `public/news.json`: the app loads them while it runs. See `state/remote.ts`. */
export const news: NewsTopic = {
  id: 'news',
  name: 'Novità',
  color: '#c62828',
  ink: '#ffffff',
  art: 'waves',
  mode: 'news',
  concepts: [],
};
