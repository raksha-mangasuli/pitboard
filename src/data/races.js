/**
 * Race schedules (UTC instants) for every season the app shows, plus one record per circuit.
 *
 * A circuit holds what never changes between seasons: name, place, time zone, colours, art and facts.
 * Its key is also the key of the circuit art (assets/art.js), outline (data/tracks.js) and map (data/maps.js).
 * A season lists round, name, qualifying and race start, and whether it is a sprint weekend.
 *
 * `c` and `c2` are CSS custom properties from styles/tokens.css.
 * `facts` (lap length, laps, turns) were entered by hand: verify before relying on them.
 * Seasons flagged `estimated` use session times guessed from typical local start times
 * (race Sunday 14:00 to 15:00, qualifying Saturday 15:00 to 16:00, local) until the organiser publishes them.
 */
const CIRCUITS = {
  bh: { circuit: 'Bahrain International Circuit', place: 'Sakhir', tz: 'Asia/Bahrain', c: '--c-teal', c2: '--c-yellow',
    theme: { bg: '#8A5A3C', tone: '#8A5A3C', on: '#FBF1E4', pin: '#F6D58A' }, // Dune
    facts: { km: '5.4 km', laps: 57, turns: 15 } },
  sa: { circuit: 'Jeddah Corniche Circuit', place: 'Jeddah', tz: 'Asia/Riyadh', c: '--c-green', c2: '--c-yellow',
    theme: { bg: '#E3B873', tone: '#8A5A12', on: '#2B2012', pin: '#7A2E14' }, // Sand
    facts: { km: '6.2 km', laps: 50, turns: 27 } },
  au: { circuit: 'Albert Park Circuit', place: 'Melbourne', tz: 'Australia/Melbourne', c: '--c-orange', c2: '--c-yellow',
    theme: { bg: '#2F5D50', tone: '#2F5D50', on: '#EEF4EE', pin: '#F2C14E' }, // Eucalyptus
    facts: { km: '5.3 km', laps: 58, turns: 14 } },
  jp: { circuit: 'Suzuka International Racing Course', place: 'Suzuka', tz: 'Asia/Tokyo', c: '--c-slate', c2: '--c-red',
    theme: { bg: '#2A2F5C', tone: '#2A2F5C', on: '#F6EDF2', pin: '#F4A6B8' }, // Indigo
    facts: { km: '5.8 km', laps: 53, turns: 18 } },
  cn: { circuit: 'Shanghai International Circuit', place: 'Shanghai', tz: 'Asia/Shanghai', c: '--c-red', c2: '--c-yellow',
    theme: { bg: '#9E2B25', tone: '#9E2B25', on: '#FFF1E0', pin: '#F6C945' }, // Lacquer
    facts: { km: '5.5 km', laps: 56, turns: 16 } },
  mi: { circuit: 'Miami International Autodrome', place: 'Miami Gardens, USA', tz: 'America/New_York', c: '--c-pink', c2: '--c-blue',
    theme: { bg: '#F08FA8', tone: '#A8365A', on: '#2B1420', pin: '#FFF3C4' }, // Flamingo
    facts: { km: '5.4 km', laps: 57, turns: 19 } },
  ca: { circuit: 'Circuit Gilles Villeneuve', place: 'Montréal, Canada', tz: 'America/Toronto', c: '--c-red', c2: '--c-yellow',
    theme: { bg: '#3C5A7A', tone: '#3C5A7A', on: '#EEF3F8', pin: '#F26B4E' }, // Lake
    facts: { km: '4.4 km', laps: 70, turns: 14 } },
  mc: { circuit: 'Circuit de Monaco', place: 'Monte Carlo', tz: 'Europe/Monaco', c: '--c-yellow', c2: '--c-red',
    theme: { bg: '#D9C7A0', tone: '#7A6330', on: '#2B2416', pin: '#8E2F2F' }, // Champagne
    facts: { km: '3.3 km', laps: 78, turns: 19 } },
  pt: { circuit: 'Autódromo Internacional do Algarve', place: 'Portimão', tz: 'Europe/Lisbon', c: '--c-blue', c2: '--c-yellow',
    theme: { bg: '#2B5FA8', tone: '#2B5FA8', on: '#F0F4FB', pin: '#F6C945' }, // Azulejo
    facts: { km: '4.7 km', laps: 66, turns: 15 } },
  gb: { circuit: 'Silverstone Circuit', place: 'Silverstone, UK', tz: 'Europe/London', c: '--c-lilac', c2: '--c-pink',
    theme: { bg: '#4C5563', tone: '#4C5563', on: '#F1F3F6', pin: '#9ED0B0' }, // Slate rain
    facts: { km: '5.9 km', laps: 52, turns: 18 } },
  at: { circuit: 'Red Bull Ring', place: 'Spielberg, Austria', tz: 'Europe/Vienna', c: '--c-green', c2: '--c-yellow',
    theme: { bg: '#5E8C4A', tone: '#4A7338', on: '#F2F6F2', pin: '#F6C945' }, // Meadow
    facts: { km: '4.3 km', laps: 71, turns: 10 } },
  be: { circuit: 'Circuit de Spa-Francorchamps', place: 'Spa-Francorchamps', tz: 'Europe/Brussels', c: '--c-teal', c2: '--c-yellow',
    theme: { bg: '#4B5A2B', tone: '#4B5A2B', on: '#F2F0DC', pin: '#F2C14E' }, // Moss
    facts: { km: '7.0 km', laps: 44, turns: 19 } },
  hu: { circuit: 'Hungaroring', place: 'Budapest', tz: 'Europe/Budapest', c: '--c-orange', c2: '--c-yellow',
    theme: { bg: '#D9742C', tone: '#A9501A', on: '#FFF4E6', pin: '#5E1B34' }, // Goulash
    facts: { km: '4.4 km', laps: 70, turns: 14 } },
  it: { circuit: 'Autodromo Nazionale Monza', place: 'Monza', tz: 'Europe/Rome', c: '--c-yellow', c2: '--c-red',
    theme: { bg: '#2E6B3E', tone: '#2E6B3E', on: '#F3F0E2', pin: '#F26B4E' }, // Basil
    facts: { km: '5.8 km', laps: 53, turns: 11 } },
  es: { circuit: 'Madring', place: 'Madrid', tz: 'Europe/Madrid', c: '--c-orange', c2: '--c-yellow',
    theme: { bg: '#D8A32B', tone: '#8A6410', on: '#2B2012', pin: '#A3262F' }, // Saffron
    facts: { km: '5.5 km', laps: 56, turns: 22 } }, // new circuit: laps are an estimate from race distance
  az: { circuit: 'Baku City Circuit', place: 'Baku', tz: 'Asia/Baku', c: '--c-red', c2: '--c-yellow',
    theme: { bg: '#1E7A74', tone: '#1E7A74', on: '#EAF5F3', pin: '#F6C945' }, // Caspian
    facts: { km: '6.0 km', laps: 51, turns: 20 } },
  tr: { circuit: 'Istanbul Park', place: 'Istanbul', tz: 'Europe/Istanbul', c: '--c-pink', c2: '--c-green',
    theme: { bg: '#D95B7A', tone: '#A8365A', on: '#FFF0F3', pin: '#FFE08A' }, // Tulip
    facts: { km: '5.3 km', laps: 58, turns: 14 } },
  sg: { circuit: 'Marina Bay Street Circuit', place: 'Singapore', tz: 'Asia/Singapore', c: '--c-blue', c2: '--c-yellow',
    theme: { bg: '#14233F', tone: '#14233F', on: '#F4EFE6', pin: '#FFB454' }, // Midnight
    facts: { km: '4.9 km', laps: 62, turns: 19 } },
  us: { circuit: 'Circuit of the Americas', place: 'Austin, USA', tz: 'America/Chicago', c: '--c-red', c2: '--c-yellow',
    theme: { bg: '#B8573A', tone: '#A94B2F', on: '#FFF4E6', pin: '#FFE08A' }, // Clay
    facts: { km: '5.5 km', laps: 56, turns: 20 } },
  mx: { circuit: 'Autódromo Hermanos Rodríguez', place: 'Mexico City', tz: 'America/Mexico_City', c: '--c-mint', c2: '--c-yellow',
    theme: { bg: '#123D33', tone: '#123D33', on: '#F3EEDF', pin: '#F2C14E' }, // Forest
    facts: { km: '4.3 km', laps: 71, turns: 17 } },
  br: { circuit: 'Autódromo José Carlos Pace', place: 'São Paulo', tz: 'America/Sao_Paulo', c: '--c-orange', c2: '--c-yellow',
    theme: { bg: '#F2C14E', tone: '#8A5A00', on: '#1F1A12', pin: '#8A2B14' }, // Sun
    facts: { km: '4.3 km', laps: 71, turns: 15 } },
  lv: { circuit: 'Las Vegas Strip Street Circuit', place: 'Las Vegas, USA', tz: 'America/Los_Angeles', c: '--c-pink', c2: '--c-yellow',
    theme: { bg: '#3B2147', tone: '#3B2147', on: '#F6EDF2', pin: '#F7A8B8' }, // Plum
    facts: { km: '6.2 km', laps: 50, turns: 17 } },
  qa: { circuit: 'Lusail International Circuit', place: 'Lusail', tz: 'Asia/Qatar', c: '--c-lilac', c2: '--c-yellow',
    theme: { bg: '#5E1B34', tone: '#5E1B34', on: '#F8ECEC', pin: '#F5B7A0' }, // Berry
    facts: { km: '5.4 km', laps: 57, turns: 16 } },
  ad: { circuit: 'Yas Marina Circuit', place: 'Abu Dhabi, UAE', tz: 'Asia/Dubai', c: '--c-yellow', c2: '--c-blue',
    theme: { bg: '#0E4650', tone: '#0E4650', on: '#EDF5F2', pin: '#F2D28B' }, // Ocean
    facts: { km: '5.3 km', laps: 58, turns: 16 } },
};

/**
 * Seasons, oldest first. `rounds` is the length of the whole season, because 2026 keeps its first rounds
 * as slim rows in earlier.js (no art or detail page) and only lists the late rounds here.
 * 2027 source: formula1.com/en/racing/2027 (dates, 24 rounds) and its announcement article (10 sprint weekends;
 * the tenth, Abu Dhabi, is inferred from the venue list).
 */
const SEASONS = {
  '2026': {
    rounds: 23,
    estimated: false,
    schedule: [
      { round: 17, key: 'sg', name: 'Singapore Grand Prix', sprint: true, quali: '2026-10-10T13:00:00Z', race: '2026-10-11T12:00:00Z' },
      { round: 18, key: 'us', name: 'United States Grand Prix', quali: '2026-10-24T21:00:00Z', race: '2026-10-25T20:00:00Z' },
      { round: 19, key: 'mx', name: 'Mexico City Grand Prix', quali: '2026-10-31T21:00:00Z', race: '2026-11-01T20:00:00Z' },
      { round: 20, key: 'br', name: 'Brazilian Grand Prix', quali: '2026-11-07T18:00:00Z', race: '2026-11-08T17:00:00Z' },
      { round: 21, key: 'lv', name: 'Las Vegas Grand Prix', quali: '2026-11-21T04:00:00Z', race: '2026-11-22T04:00:00Z' },
      { round: 22, key: 'qa', name: 'Qatar Grand Prix', quali: '2026-11-28T18:00:00Z', race: '2026-11-29T16:00:00Z' },
      { round: 23, key: 'ad', name: 'Abu Dhabi Grand Prix', quali: '2026-12-05T14:00:00Z', race: '2026-12-06T13:00:00Z' },
    ],
  },
  '2027': {
    rounds: 24,
    estimated: true,
    schedule: [
      { round: 1, key: 'bh', name: 'Bahrain Grand Prix', sprint: true, quali: '2027-03-13T13:00:00Z', race: '2027-03-14T12:00:00Z' },
      { round: 2, key: 'sa', name: 'Saudi Arabian Grand Prix', quali: '2027-03-20T17:00:00Z', race: '2027-03-21T17:00:00Z' },
      { round: 3, key: 'au', name: 'Australian Grand Prix', sprint: true, quali: '2027-04-03T05:00:00Z', race: '2027-04-04T05:00:00Z' },
      { round: 4, key: 'jp', name: 'Japanese Grand Prix', sprint: true, quali: '2027-04-10T06:00:00Z', race: '2027-04-11T05:00:00Z' },
      { round: 5, key: 'cn', name: 'Chinese Grand Prix', quali: '2027-04-17T07:00:00Z', race: '2027-04-18T07:00:00Z' },
      { round: 6, key: 'mi', name: 'Miami Grand Prix', quali: '2027-05-01T20:00:00Z', race: '2027-05-02T20:00:00Z' },
      { round: 7, key: 'ca', name: 'Canadian Grand Prix', sprint: true, quali: '2027-05-22T20:00:00Z', race: '2027-05-23T18:00:00Z' },
      { round: 8, key: 'mc', name: 'Monaco Grand Prix', sprint: true, quali: '2027-06-05T14:00:00Z', race: '2027-06-06T13:00:00Z' },
      { round: 9, key: 'pt', name: 'Portuguese Grand Prix', quali: '2027-06-19T15:00:00Z', race: '2027-06-20T14:00:00Z' },
      { round: 10, key: 'gb', name: 'British Grand Prix', sprint: true, quali: '2027-07-03T15:00:00Z', race: '2027-07-04T14:00:00Z' },
      { round: 11, key: 'at', name: 'Austrian Grand Prix', quali: '2027-07-10T14:00:00Z', race: '2027-07-11T13:00:00Z' },
      { round: 12, key: 'be', name: 'Belgian Grand Prix', quali: '2027-07-24T14:00:00Z', race: '2027-07-25T13:00:00Z' },
      { round: 13, key: 'hu', name: 'Hungarian Grand Prix', quali: '2027-07-31T14:00:00Z', race: '2027-08-01T13:00:00Z' },
      { round: 14, key: 'it', name: 'Italian Grand Prix', sprint: true, quali: '2027-09-04T14:00:00Z', race: '2027-09-05T13:00:00Z' },
      { round: 15, key: 'es', name: 'Spanish Grand Prix', quali: '2027-09-11T14:00:00Z', race: '2027-09-12T13:00:00Z' },
      { round: 16, key: 'az', name: 'Azerbaijan Grand Prix', quali: '2027-09-25T12:00:00Z', race: '2027-09-26T11:00:00Z' },
      { round: 17, key: 'tr', name: 'Turkish Grand Prix', quali: '2027-10-02T13:00:00Z', race: '2027-10-03T12:00:00Z' },
      { round: 18, key: 'sg', name: 'Singapore Grand Prix', quali: '2027-10-09T13:00:00Z', race: '2027-10-10T12:00:00Z' },
      { round: 19, key: 'us', name: 'United States Grand Prix', quali: '2027-10-23T21:00:00Z', race: '2027-10-24T20:00:00Z' },
      { round: 20, key: 'mx', name: 'Mexico City Grand Prix', quali: '2027-10-30T21:00:00Z', race: '2027-10-31T20:00:00Z' },
      { round: 21, key: 'br', name: 'Brazilian Grand Prix', sprint: true, quali: '2027-11-06T18:00:00Z', race: '2027-11-07T17:00:00Z' },
      { round: 22, key: 'lv', name: 'Las Vegas Grand Prix', quali: '2027-11-20T04:00:00Z', race: '2027-11-21T04:00:00Z' },
      { round: 23, key: 'qa', name: 'Qatar Grand Prix', sprint: true, quali: '2027-12-04T18:00:00Z', race: '2027-12-05T16:00:00Z' },
      { round: 24, key: 'ad', name: 'Abu Dhabi Grand Prix', sprint: true, quali: '2027-12-11T14:00:00Z', race: '2027-12-12T13:00:00Z' },
    ],
  },
};

/** Seasons newest first, the order the season picker lists them. */
export const SEASON_YEARS = Object.keys(SEASONS).sort().reverse();

const build = (year, r) => {
  const { key, ...own } = r;
  const circuit = CIRCUITS[key];
  return { year, sprint: false, ...circuit, ...own, art: key, estimated: SEASONS[year].estimated };
};

const BY_YEAR = Object.fromEntries(Object.entries(SEASONS).map(([year, s]) => [year, s.schedule.map((r) => build(year, r))]));

/** Rich races of a season (all rounds for 2027, the late rounds for 2026), in round order. */
export const racesOf = (year) => BY_YEAR[year] || [];

/** Every race of every season in date order. */
export const ALL_RACES = Object.values(BY_YEAR).flat().sort((a, b) => Date.parse(a.race) - Date.parse(b.race));

export const findRace = (year, round) => racesOf(year).find((r) => r.round === Number(round)) || null;

export const RACE_DURATION_MS = 2 * 3_600_000;

const hasFinished = (race, now) => Date.parse(race.race) + RACE_DURATION_MS <= now;

/** Index of the first race in `list` that has not finished yet, or -1 when all are done. */
export function nextRaceIndex(list, now = Date.now()) {
  return list.findIndex((r) => !hasFinished(r, now));
}

/** The race that finished most recently across all seasons, or null before the first one. */
export function lastFinishedRace(now = Date.now()) {
  return ALL_RACES.filter((r) => hasFinished(r, now)).pop() || null;
}

export const seasonRounds = (year) => SEASONS[year]?.rounds ?? 0;

/** 'upcoming' until the first race has finished (there is nothing to rank before), 'live' until the last one ends, then 'complete'. */
export function seasonStatus(year, now = Date.now()) {
  const list = racesOf(year);
  const first = list[0];
  const last = list[list.length - 1];
  if (!first || !last) return 'upcoming';
  if (hasFinished(last, now)) return 'complete';
  // 2026 starts with slim rows kept apart from the schedule, so only 2027 can be 'upcoming' here.
  return !hasFinished(first, now) && SEASONS[year].schedule.length === SEASONS[year].rounds ? 'upcoming' : 'live';
}

/** The season the app opens on: the oldest one that is not finished yet, or the newest when all are. */
export function currentSeason(now = Date.now()) {
  const years = Object.keys(SEASONS).sort();
  return years.find((y) => seasonStatus(y, now) !== 'complete') || years[years.length - 1];
}
