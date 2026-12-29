import type { PathTopic } from '../types';
import { firstContact } from './1-first-contact';
import { sounds } from './2-sounds';
import { youAndMe } from './3-you-and-me';
import { eatingOut } from './4-eating-out';
import { numbersAndTime } from './5-numbers-and-time';
import { gettingAround } from './6-getting-around';
import { everydayVerbs } from './7-everyday-verbs';
import { pastAndTraps } from './8-past-and-traps';

/** European Portuguese for Italian speakers, from zero to A2. */
export const portuguese: PathTopic = {
  id: 'portuguese',
  name: 'Portoghese',
  color: '#1b4fc4',
  ink: '#ffffff',
  art: 'tiles',
  speech: 'pt-PT',
  mode: 'path',
  units: [
    firstContact,
    sounds,
    youAndMe,
    eatingOut,
    numbersAndTime,
    gettingAround,
    everydayVerbs,
    pastAndTraps,
  ],
};
