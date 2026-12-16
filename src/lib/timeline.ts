import type { AgendaItem } from '../data/agenda';
import { tr } from '../i18n';

export const toMin = (hhmm: string) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };

export type Block = { item: AgendaItem; type: 'moment' | 'span' | 'open'; h: number; minutes?: number };

/** px per minute for duration capsules, and minimums for legibility. */
export const SCALE = { pxPerMin: 0.62, minSpan: 76, row: 60 };

/**
 * Keeps the rooster's own order. Only items with both a start and end time get
 * a duration capsule; exact clock times become a moment; everything else
 * (dagdeel, "Na eten", "NTB", ranges with an unknown start) is an open item
 * that never suggests a duration.
 */
export function layoutDay(items: AgendaItem[]): Block[] {
  return items.map((item) => {
    if (item.start && item.end) {
      const m = toMin(item.end) - toMin(item.start);
      return { item, type: 'span', minutes: m, h: Math.max(SCALE.minSpan, Math.round(m * SCALE.pxPerMin)) };
    }
    return { item, type: item.start ? 'moment' : 'open', h: SCALE.row };
  });
}

export function fmtDuration(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return [h ? `${h} ${tr('uur')}` : '', m ? `${m} ${tr('min')}` : ''].filter(Boolean).join(' ');
}
