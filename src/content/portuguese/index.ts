import type { PathTopic } from '../types';
import { firstContact } from './1-first-contact';
import { sounds } from './2-sounds';
import { youAndMe } from './3-you-and-me';
import { eatingOut } from './4-eating-out';
import { numbersAndTime } from './5-numbers-and-time';
import { gettingAround } from './6-getting-around';
import { everydayVerbs } from './7-everyday-verbs';
import { pastAndTraps } from './8-past-and-traps';
import { atHome } from './9-at-home';
import { dailyRoutine } from './10-daily-routine';
import { atTheMarket } from './11-at-the-market';
import { clothes } from './12-clothes';
import { weatherAndNature } from './13-weather-and-nature';
import { describingPeople } from './14-describing-people';
import { work } from './15-work';
import { schoolAndLanguages } from './16-school-and-languages';
import { health } from './17-health';
import { freeTime } from './18-free-time';
import { travel } from './19-travel';
import { aroundTown } from './20-around-town';
import { phoneAndOnline } from './21-phone-and-online';
import { tellingStories } from './22-telling-stories';
import { backThen } from './23-back-then';
import { cooking } from './24-cooking';
import { parties } from './25-parties';
import { renting } from './26-renting';
import { opinions } from './27-opinions';
import { feelings } from './28-feelings';
import { money } from './29-money';
import { culture } from './30-culture';
import { society } from './31-society';
import { plans } from './32-plans';

/** European Portuguese for Italian speakers, from zero to A2. The syllabus is in docs/portuguese.md. */
export const portuguese: PathTopic = {
  id: 'portuguese',
  name: 'Portoghese',
  color: '#1b4fc4',
  ink: '#ffffff',
  art: 'tiles',
  speech: 'pt-PT',
  weight: 2,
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
    atHome,
    dailyRoutine,
    atTheMarket,
    clothes,
    weatherAndNature,
    describingPeople,
    work,
    schoolAndLanguages,
    health,
    freeTime,
    travel,
    aroundTown,
    phoneAndOnline,
    tellingStories,
    backThen,
    cooking,
    parties,
    renting,
    opinions,
    feelings,
    money,
    culture,
    society,
    plans,
  ],
};
