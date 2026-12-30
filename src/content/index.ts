import { ai } from './ai';
import { algorithms } from './algorithms';
import { finance } from './finance';
import { health } from './health';
import { mentalMath } from './mental-math';
import { mind } from './mind';
import { news } from './news';
import { portuguese } from './portuguese';
import { science } from './science';
import type { Topic } from './types';

/** Everything that ships with the app. The news topic is empty here: `state/catalog.ts` fills it. */
export const topics: readonly Topic[] = [
  portuguese,
  news,
  ai,
  science,
  mind,
  finance,
  health,
  algorithms,
  mentalMath,
];
