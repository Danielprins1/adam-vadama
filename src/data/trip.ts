import { zoned } from '../lib/time';

/**
 * Trip configuration. The exact departure time is not known yet: until it is,
 * we count down to the start of 27 December in Europe/Amsterdam.
 * Set DEPARTURE_TIME to e.g. { h: 6, min: 15 } once confirmed.
 */
const DEPARTURE_TIME = { h: 11, min: 15 } as { h: number; min: number } | null; // LY338

export const TRIP = {
  name: 'Adam v’Adama',
  firstDay: '2026-12-27',
  lastDay: '2027-01-03',
  homeZone: 'Europe/Amsterdam',
  destZone: 'Asia/Jerusalem',
  departureKnown: DEPARTURE_TIME !== null,
  departure: () => zoned(2026, 12, 27, DEPARTURE_TIME?.h ?? 0, DEPARTURE_TIME?.min ?? 0, 'Europe/Amsterdam'),
  /** End of the last trip day (midnight after 3 Jan, Amsterdam). */
  end: () => zoned(2027, 1, 4, 0, 0, 'Europe/Amsterdam'),
};

/** All trip days as ISO dates. */
export const TRIP_DAYS: string[] = (() => {
  const out: string[] = [];
  const d = new Date(Date.UTC(2026, 11, 27));
  while (d <= new Date(Date.UTC(2027, 0, 3))) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return out;
})();
