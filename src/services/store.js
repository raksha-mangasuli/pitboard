import { CACHE_TTL_MS } from '../config.js';
import { SNAPSHOT } from '../data/snapshot.js';
import { lastFinishedRace, seasonStatus } from '../data/races.js';
import { cacheGet, cacheSet } from './cache.js';
import { fetchJsonWithRetry, parseDrivers, parseTeams, parseLastRace } from './api.js';
import { fetchActiveDrivers, fetchOpenF1Standings } from './openf1.js';
import { getSeason } from './season.js';

/**
 * Standings and last race, one state object per season.
 * Order of trust for each dataset: fresh cache, Jolpica, OpenF1 (standings only), stale cache, built-in snapshot.
 * The snapshot only covers the season it was saved from; other seasons start empty until the network answers.
 */
const SNAPSHOT_SEASON = '2026';

const states = new Map();
const started = new Set();
const backups = new Map();
const listeners = new Set();

function stateFor(year) {
  if (!states.has(year)) {
    const saved = year === SNAPSHOT_SEASON ? SNAPSHOT : {};
    states.set(year, {
      year,
      drivers: saved.drivers ?? null,
      teams: saved.teams ?? null,
      last: saved.last ?? null,
      /** 'loading' | 'live' | 'cache' | 'stale' | 'snapshot' */
      status: 'loading',
      updatedAt: null,
      /** Set of three-letter codes of the drivers racing now, or null when unknown. */
      roster: null,
    });
  }
  return states.get(year);
}

export const getState = (year = getSeason()) => stateFor(year);

/** Season of the most recent finished race, or the current season before any race. This is what Home shows as "last race". */
export const lastRaceSeason = () => lastFinishedRace()?.year ?? getSeason();

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const notify = () => listeners.forEach((fn) => fn());

/** One OpenF1 request set per season, shared by the drivers and teams jobs. */
const loadBackup = (year) => {
  if (!backups.has(year)) backups.set(year, fetchOpenF1Standings(year));
  return backups.get(year);
};

async function loadOne(year, key, path, parse, fromBackup) {
  const cacheKey = `${key}-${year}`;
  const cached = cacheGet(cacheKey);
  if (cached && Date.now() - cached.t < CACHE_TTL_MS) return { value: cached.v, source: 'cache', at: cached.t };
  try {
    const value = parse(await fetchJsonWithRetry(path));
    cacheSet(cacheKey, value);
    return { value, source: 'live', at: Date.now() };
  } catch {
    if (fromBackup) {
      try {
        const value = fromBackup(await loadBackup(year));
        cacheSet(cacheKey, value);
        return { value, source: 'live', at: Date.now() };
      } catch { /* backup failed too: fall through to saved data */ }
    }
    if (cached) return { value: cached.v, source: 'stale', at: cached.t };
    return { value: null, source: 'snapshot', at: null };
  }
}

/** Codes of the drivers racing now, or null when unknown (then the standings show one list). Only for a season in progress. */
async function loadRoster(year) {
  if (seasonStatus(year) !== 'live') return null;
  const cacheKey = `roster-${year}`;
  const cached = cacheGet(cacheKey);
  if (cached && Date.now() - cached.t < CACHE_TTL_MS) return cached.v;
  try {
    const codes = await fetchActiveDrivers(year);
    cacheSet(cacheKey, codes);
    return codes;
  } catch {
    return cached ? cached.v : null;
  }
}

/** Try the network again after a failure (the "Try again" button). */
export function retry(year = getSeason()) {
  started.delete(year);
  backups.delete(year);
  stateFor(year).status = 'loading';
  notify();
  ensureLoaded(year);
}

/** Load all datasets of a season once per page load. Safe to call from every page. */
export function ensureLoaded(year = getSeason()) {
  if (started.has(year)) return;
  const state = stateFor(year);
  // Nothing to fetch before the first race: the screens show an empty state instead of an error.
  // The season is not marked as started, so a later visit after round 1 loads it.
  if (seasonStatus(year) === 'upcoming') {
    state.status = 'snapshot';
    return;
  }
  started.add(year);
  loadRoster(year).then((codes) => {
    state.roster = codes ? new Set(codes) : null;
    notify();
  });
  const jobs = [
    ['drivers', `${year}/driverStandings.json`, parseDrivers, (b) => b.drivers],
    ['teams', `${year}/constructorStandings.json`, parseTeams, (b) => b.teams],
    ['last', `${year}/last/results.json`, parseLastRace, null],
  ];
  jobs.forEach(async ([key, path, parse, fromBackup]) => {
    const { value, source, at } = await loadOne(year, key, path, parse, fromBackup);
    if (value) state[key] = value;
    if (key === 'drivers') {
      state.status = source;
      state.updatedAt = at;
    }
    notify();
  });
}
