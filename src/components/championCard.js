import { esc } from '../utils/dom.js';

/** Champions of a finished season: the top of the drivers and the teams table. */
export function championCard(driver, team) {
  if (!driver || !team) return '';
  const wins = driver.wins > 0 ? ` · ${driver.wins} ${driver.wins === 1 ? 'win' : 'wins'}` : '';
  return `<section class="champ" aria-label="Season champions">
    <div class="champ__row">
      <span class="champ__eyebrow">Drivers' champion</span>
      <b class="champ__driver">${esc(`${driver.given} ${driver.family}`)}</b>
      <span class="champ__sub">${esc(driver.cname)}${wins}</span>
    </div>
    <div class="champ__row champ__row--team">
      <span class="champ__eyebrow">Constructors' champion</span>
      <b class="champ__team">${esc(team.name)}</b>
    </div>
  </section>`;
}
