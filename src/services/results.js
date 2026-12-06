import { CACHE_TTL_MS } from '../config.js';
import { cacheGet, cacheSet } from './cache.js';
import { fetchJsonWithRetry, parseLastRace, parseWinners } from './api.js';

/** Fresh cache first, then the network, then an older cached copy. Resolves to null when nothing is available. */
async function cachedFetch(key, path, parse) {
  const cached = cacheGet(key);
  if (cached && Date.now() - cached.t < CACHE_TTL_MS) return cached.v;
  try {
    const value = parse(await fetchJsonWithRetry(path));
    cacheSet(key, value);
    return value;
  } catch {
    return cached ? cached.v : null;
  }
}

/** Full classification of one race: { name, round, date, list }. */
export const loadResult = (year, round) => cachedFetch(`result-${year}-${round}`, `${year}/${round}/results.json`, parseLastRace);

/** Winner of every race so far in a season. One request, used for the chips on the Calendar. */
export const loadWinners = (year) => cachedFetch(`winners-${year}`, `${year}/results/1.json?limit=100`, parseWinners);
