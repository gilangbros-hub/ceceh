import { getAge } from '../../core/age';

/** The day Sheilla opens the game: her 28th birthday. Age everywhere comes from getAge. */
export const GAME_DAY = '2027-01-05';
export const AGE_NOW = getAge(GAME_DAY);
