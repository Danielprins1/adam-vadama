import type { AgendaItem, DayPart } from '../data/agenda';

export const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const PART_KEY: Record<DayPart, number> = { ntb: -1, ochtend: 9 * 60, middag: 14 * 60, avond: 19 * 60 };

export type Block =
  | { type: 'moment'; item: Extract<AgendaItem, { kind: 'moment' }>; h: number }
  | { type: 'span'; item: Extract<AgendaItem, { kind: 'span' }>; h: number; minutes: number }
  | { type: 'part'; item: Extract<AgendaItem, { kind: 'part' }>; h: number }
  | { type: 'gap'; h: number; minutes: number };

/** px per minute for duration capsules, and minimums for legibility. */
export const SCALE = { pxPerMin: 0.62, minSpan: 84, moment: 60, part: 64 };

/**
 * Turns a day's items into vertical blocks. Spans get a height proportional to
 * their duration (with a minimum). Items without a clock time stay in their
 * day-part section and never get a duration.
 */
export function layoutDay(items: AgendaItem[]): Block[] {
  const key = (i: AgendaItem) => (i.kind === 'part' ? PART_KEY[i.part] : toMin(i.kind === 'moment' ? i.time : i.start));
  const sorted = [...items].sort((a, b) => key(a) - key(b));
  const out: Block[] = [];
  let prevEnd: number | null = null;
  for (const it of sorted) {
    if (it.kind === 'part') { out.push({ type: 'part', item: it, h: SCALE.part }); prevEnd = null; continue; }
    const start = toMin(it.kind === 'moment' ? it.time : it.start);
    if (prevEnd != null && start > prevEnd) {
      const g = start - prevEnd;
      out.push({ type: 'gap', minutes: g, h: Math.round(Math.min(40, Math.max(10, g * 0.1))) });
    }
    if (it.kind === 'moment') { out.push({ type: 'moment', item: it, h: SCALE.moment }); prevEnd = start; }
    else {
      const m = toMin(it.end) - start;
      out.push({ type: 'span', item: it, minutes: m, h: Math.max(SCALE.minSpan, Math.round(m * SCALE.pxPerMin)) });
      prevEnd = toMin(it.end);
    }
  }
  return out;
}

export function fmtDuration(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} uur` : '', m ? `${m} min` : ''].filter(Boolean).join(' ');
}
