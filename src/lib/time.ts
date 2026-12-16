import { TRIP } from '../data/trip';
import { intlLocale } from '../i18n';

/** Current time. For testing date boundaries set localStorage 'adama.debugNow' to an ISO string. */
export function now(): number {
  try {
    const d = localStorage.getItem('adama.debugNow');
    if (d) return Date.parse(JSON.parse(d));
  } catch { /* ignore */ }
  return Date.now();
}

/** Offset in minutes of a timezone at a given instant (e.g. +60 for Amsterdam in winter). */
export function tzOffset(timeZone: string, at: number): number {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(at));
  const g = (t: string) => Number(p.find((x) => x.type === t)!.value);
  const asUTC = Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second'));
  return Math.round((asUTC - at) / 60000);
}

/** Instant for a wall-clock time in a given timezone. */
export function zoned(y: number, m: number, d: number, h: number, min: number, timeZone: string): number {
  const guess = Date.UTC(y, m - 1, d, h, min);
  const off = tzOffset(timeZone, guess);
  return guess - off * 60000;
}

/** YYYY-MM-DD of an instant in a timezone. */
export function dayKey(at: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(at));
}

export type TripPhase = 'before' | 'during' | 'after';
export function tripPhase(at = now()): TripPhase {
  if (at < TRIP.departure()) return 'before';
  if (at < TRIP.end()) return 'during';
  return 'after';
}

export function fmtDate(iso: string, opts: Intl.DateTimeFormatOptions, locale = intlLocale()) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...opts }).format(new Date(Date.UTC(y, m - 1, d)));
}
