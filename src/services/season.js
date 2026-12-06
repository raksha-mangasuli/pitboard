import { currentSeason } from '../data/races.js';

/**
 * Which season the Standings and Calendar screens show. Held in memory only, so a fresh visit
 * always opens on the current season and the choice is shared by both screens.
 */
let selected = null;

export const getSeason = () => selected ?? currentSeason();

export function setSeason(year) {
  selected = year;
}
