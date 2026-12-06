import { racesOf, nextRaceIndex, seasonRounds, seasonStatus } from '../data/races.js';
import { pageHeader } from '../components/pageHeader.js';
import { segmented, onSegment } from '../components/segmented.js';
import { raceCard, compactRow } from '../components/raceRow.js';
import { seasonChip, seasonSheet, wireSeasonPicker } from '../components/seasonPicker.js';
import { earlierOf } from '../data/earlier.js';
import { icon } from '../assets/art.js';
import { getSeason, setSeason } from '../services/season.js';
import { loadWinners } from '../services/results.js';

/** iOS menu names in the visitor's language, so the steps match what their phone shows. */
const MENU = (navigator.language || '').toLowerCase().startsWith('de')
  ? { addAll: 'Alle hinzufügen', notifications: 'Mitteilungen', calendar: 'Kalender', settings: 'Einstellungen' }
  : { addAll: 'Add All', notifications: 'Notifications', calendar: 'Calendar', settings: 'Settings' };

const HIDDEN_KEY = 'pitboard.alertsHidden';

function alertsHidden() {
  try { return localStorage.getItem(HIDDEN_KEY) === '1'; } catch { return false; }
}

function setAlertsHidden(hidden) {
  try { hidden ? localStorage.setItem(HIDDEN_KEY, '1') : localStorage.removeItem(HIDDEN_KEY); } catch { /* storage unavailable */ }
}

/** One-time setup card: a single .ics file adds every remaining qualifying and race. Can be dismissed. */
function alertsCard(count) {
  return `<section class="card alerts">
    <button type="button" class="alerts__close" data-dismiss aria-label="Hide calendar alerts">${icon('close', 'ico')}</button>
    <div class="alerts__head">
      <span class="alerts__icon">${icon('calendarAlert', 'ico')}</span>
      <div class="alerts__text">
        <h2>Get alerts for every race</h2>
        <p class="muted small">One file adds all ${count} remaining qualifying sessions and races to your calendar, with a reminder 1 hour and 10 minutes before each. You only need to do this once.</p>
      </div>
    </div>
    <a class="btn btn--primary" href="${import.meta.env.BASE_URL}pitboard.ics" download>Add alerts to Calendar</a>
    <details class="alerts__help">
      <summary>How it works</summary>
      <ol class="steps">
        <li>Tap the button above on your iPhone.</li>
        <li>Tap ${MENU.addAll}, then pick a calendar.</li>
        <li>Check that ${MENU.notifications} are on for ${MENU.calendar} in ${MENU.settings}.</li>
      </ol>
    </details>
  </section>`;
}

/** Rounds without art, newest first, as slim rows in one card (Past tab). */
function earlierMarkup(rounds) {
  if (!rounds.length) return '';
  const rows = rounds.slice().reverse().map(compactRow).join('');
  return `<div class="sgroup"><b>Earlier this season</b><span>${rounds.length}</span></div>
    <div class="card list">${rows}</div>`;
}

export function calendarPage() {
  const el = document.createElement('div');
  el.className = 'page';
  let year = getSeason();
  let tab = null;
  let winners = null;
  let stale = false;

  function loadWinnersFor(forYear) {
    winners = null;
    if (seasonStatus(forYear) === 'upcoming') return;
    loadWinners(forYear).then((found) => {
      if (forYear !== year) return;
      winners = found;
      // A re-render would close an open season sheet, so wait until it closes.
      if (el.querySelector('dialog[open]')) stale = true;
      else render();
    });
  }

  function switchSeason(next) {
    year = next;
    setSeason(next);
    tab = null;
    loadWinnersFor(next);
    render();
  }

  function render() {
    stale = false;
    const now = Date.now();
    const races = racesOf(year);
    const next = nextRaceIndex(races, now);
    const upcoming = next >= 0 ? races.slice(next) : [];
    const past = (next >= 0 ? races.slice(0, next) : races).slice().reverse();
    const earlier = earlierOf(year);
    const finished = seasonStatus(year, now) === 'complete';
    tab ??= upcoming.length ? 'upcoming' : 'past';
    const cards = tab === 'upcoming'
      ? upcoming.map((r, i) => raceCard(r, { now, isNext: i === 0, href: `#/race/${year}/${r.round}` }))
      : past.map((r) => raceCard(r, { now, past: true, href: `#/result/${year}/${r.round}`, winner: winners?.[r.round] }));
    const subtitle = finished
      ? `${year} season  ·  ${seasonRounds(year)} races, finished`
      : `${year} season  ·  ${upcoming.length} ${upcoming.length === 1 ? 'race' : 'races'} left`;
    el.innerHTML = `${pageHeader('Calendar', subtitle, seasonChip(year))}
      ${segmented([{ id: 'upcoming', label: 'Upcoming' }, { id: 'past', label: 'Past' }], tab, 'Calendar filter')}
      <div class="stack">${cards.join('') || '<p class="muted">Nothing here yet.</p>'}</div>
      ${tab === 'past' ? earlierMarkup(earlier) : ''}
      ${tab === 'upcoming' && upcoming.length
        ? (alertsHidden() ? '<button type="button" class="link alerts__restore" data-restore>Show calendar alerts</button>' : alertsCard(upcoming.length))
        : ''}
      ${seasonSheet(year)}`;
    onSegment(el, (id) => { tab = id; render(); });
    wireSeasonPicker(el, switchSeason);
    el.querySelector('[data-season-sheet]').addEventListener('close', () => { if (stale) render(); });
    el.querySelector('[data-dismiss]')?.addEventListener('click', () => { setAlertsHidden(true); render(); });
    el.querySelector('[data-restore]')?.addEventListener('click', () => { setAlertsHidden(false); render(); });
  }

  loadWinnersFor(year);
  render();
  return { el };
}
