import { esc } from '../utils/dom.js';
import { icon } from '../assets/art.js';
import { SEASON_YEARS, racesOf, seasonRounds, seasonStatus, currentSeason } from '../data/races.js';
import { shortDate } from '../utils/time.js';

/** Year button for the page header. Opens the sheet from `seasonSheet`. */
export function seasonChip(year) {
  return `<button type="button" class="season-chip" data-season-open aria-haspopup="dialog" aria-label="Season ${esc(year)}, change season">${esc(year)}${icon('chevronDown', 'ico')}</button>`;
}

function seasonNote(year, now) {
  const status = seasonStatus(year, now);
  if (status === 'upcoming') {
    const first = racesOf(year)[0];
    return `Starts ${shortDate(first.race)} · ${first.name.replace(' Grand Prix', '')}`;
  }
  if (status === 'complete') return `Final · ${seasonRounds(year)} races`;
  return `In progress · ${seasonRounds(year)} races`;
}

/** Bottom sheet listing every season. A native <dialog>, so focus, Escape and the backdrop come from the browser. */
export function seasonSheet(selected, now = Date.now()) {
  const current = currentSeason(now);
  const rows = SEASON_YEARS.map((year) => `<button type="button" class="sheet__row" data-pick="${year}" aria-pressed="${year === selected}">
      <span class="sheet__text"><b>${year}</b><span class="muted small">${esc(seasonNote(year, now))}</span></span>
      ${year === current ? '<span class="chip chip--accent">Current</span>' : ''}
      ${year === selected ? icon('check', 'ico sheet__check') : ''}
    </button>`).join('');
  return `<dialog class="sheet" data-season-sheet aria-labelledby="season-h">
    <div class="sheet__body">
      <div class="sheet__grab" aria-hidden="true"></div>
      <h2 id="season-h">Season</h2>
      ${rows}
      <p class="muted small sheet__foot">Older seasons appear here as the app grows.</p>
    </div>
  </dialog>`;
}

/** Wire the chip and the sheet rendered inside `root`. `onPick(year)` runs after the sheet closes. */
export function wireSeasonPicker(root, onPick) {
  const dialog = root.querySelector('[data-season-sheet]');
  root.querySelector('[data-season-open]')?.addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('click', (event) => {
    const pick = event.target.closest('[data-pick]');
    if (pick) {
      dialog.close();
      onPick(pick.dataset.pick);
    } else if (event.target === dialog) {
      dialog.close();
    }
  });
}
