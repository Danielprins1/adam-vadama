import type { PhotoKey } from './photos';

/**
 * Data-interface voor het reisblog. Fase 1 gebruikt DemoBlogSource (lokaal,
 * fictief). In fase 2 komt hier een ApiBlogSource die berichten en foto's van
 * de beheeromgeving ophaalt — met server-side autorisatie per foto en
 * ouderlijke toestemming voor herkenbare beelden.
 */
export type BlogStop = { id: string; label: string; x: number; y: number };
export type BlogPost = {
  day: number;
  date: string;
  stopId: string;
  title: string;
  author: string;
  body: string;
  photos: PhotoKey[];
  demo: boolean;
};

export interface BlogSource {
  listStops(): Promise<BlogStop[]>;
  listPosts(): Promise<BlogPost[]>;
}

// Fictieve, niet-herleidbare punten op een schematische kaart (0–100 coördinaten).
const STOPS: BlogStop[] = [
  { id: 's1', label: 'Aankomst', x: 18, y: 22 },
  { id: 's2', label: 'Het kamp', x: 40, y: 34 },
  { id: 's3', label: 'De velden', x: 30, y: 58 },
  { id: 's4', label: 'Uitzichtpunt', x: 62, y: 50 },
  { id: 's5', label: 'Het dal', x: 74, y: 74 },
  { id: 's6', label: 'Vertrek', x: 86, y: 30 },
];

const POSTS: BlogPost[] = [
  { day: 1, date: '2026-12-27', stopId: 's1', title: 'Kennismaken', author: 'Fictieve deelnemer',
    body: 'Vandaag leerden we elkaar beter kennen en deden we samen een groepsactiviteit. Dit is een fictief voorbeeldverslag.',
    photos: ['arava', 'velden', 'duinen', 'schemer'], demo: true },
];

const DAY_STOP = ['s1', 's2', 's3', 's3', 's4', 's4', 's5', 's6'];

export class DemoBlogSource implements BlogSource {
  async listStops() { return STOPS; }
  async listPosts() { return POSTS; }
}

export const blogSource: BlogSource = new DemoBlogSource();
export const dayStop = (dayIndex: number) => DAY_STOP[dayIndex] ?? 's1';
