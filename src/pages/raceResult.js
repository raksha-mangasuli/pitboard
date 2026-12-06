import { esc } from '../utils/dom.js';
import { findRace } from '../data/races.js';
import { backLink } from '../components/pageHeader.js';
import { raceIcon, raceVars } from '../components/raceIcon.js';
import { teamTag, teamColourVar } from '../components/teamTag.js';
import { getState } from '../services/store.js';
import { loadResult } from '../services/results.js';
import { setSeason } from '../services/season.js';

const CLASSIFICATION_LIMIT = 10;
/** Podium columns left to right: P2, P1, P3 with step heights in px. */
const PODIUM = [{ index: 1, height: 64 }, { index: 0, height: 92 }, { index: 2, height: 48 }];

function podiumMarkup(list) {
  return PODIUM.map(({ index, height }) => {
    const r = list[index];
    if (!r) return '<div></div>';
    return `<div class="pcol" style="${teamColourVar(r.cid, r.cname)}">
      ${teamTag(r.cid, r.code, r.cname)}
      <span class="pcol__name">${esc(r.family)}</span>
      <span class="muted small">${esc(r.cname)}</span>
      <div class="pcol__step${index === 0 ? ' pcol__step--win' : ''}" style="height:${height}px">${r.pos}</div>
    </div>`;
  }).join('');
}

function rowMarkup(r) {
  const result = r.status === 'Finished' ? (r.time || 'Finished') : r.status;
  return `<div class="rrow" style="${teamColourVar(r.cid, r.cname)}">
    <span class="srow__pos">${r.pos}</span>
    ${teamTag(r.cid, r.code, r.cname)}
    <div class="rrow__who"><span>${esc(r.given)} <b>${esc(r.family)}</b></span><span class="muted small">${esc(r.cname)}</span></div>
    <div class="rrow__res">${esc(result)}<span class="muted small">${r.pts > 0 ? `${r.pts} pts` : ''}</span></div>
  </div>`;
}

export function raceResultPage({ year = '2026', round }) {
  const el = document.createElement('div');
  el.className = 'page';
  let showAll = false;
  let destroyed = false;
  /** undefined while loading, null when not available */
  let result;
  const seeded = getState(year).last;
  if (seeded && String(seeded.round) === String(round)) result = seeded;
  setSeason(year);
  const race = findRace(year, round);

  function render() {
    const back = backLink('#/calendar', 'Calendar');
    if (result === undefined) {
      el.innerHTML = `${back}<p class="muted">Loading the result...</p>`;
      return;
    }
    if (result === null || !result.list.length) {
      el.innerHTML = `${back}<p class="muted">The result for round ${esc(round)} is not available right now. Try again later.</p>`;
      return;
    }
    const shown = showAll ? result.list : result.list.slice(0, CLASSIFICATION_LIMIT);
    el.style.cssText = race ? raceVars(race) : '';
    el.innerHTML = `${back}
      <div class="title-row">
        <div class="title-row__text">
          <span class="eyebrow">Round ${esc(result.round)} · ${esc(year)} · Result</span>
          <h1>${esc(result.name)}</h1>
          ${race ? `<p class="muted">${esc(race.circuit)}, ${esc(race.place)}</p>` : ''}
        </div>
        ${race ? raceIcon(race, 'lg') : ''}
      </div>
      <div class="podium">${podiumMarkup(result.list)}</div>
      <section class="section"><div class="section__head"><h2>Classification</h2><span class="muted small">${result.list.length} drivers</span></div>
        <div class="card list">${shown.map(rowMarkup).join('')}</div></section>
      ${result.list.length > CLASSIFICATION_LIMIT ? `<button type="button" class="btn btn--ghost" data-more>${showAll ? `Show top ${CLASSIFICATION_LIMIT}` : `Show full classification (${result.list.length})`}</button>` : ''}`;
    el.querySelector('[data-more]')?.addEventListener('click', () => { showAll = !showAll; render(); });
  }

  render();
  if (result === undefined) {
    loadResult(year, round).then((value) => {
      if (destroyed) return;
      result = value;
      render();
    });
  }
  return { el, destroy: () => { destroyed = true; } };
}
