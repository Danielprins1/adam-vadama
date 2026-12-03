/** content/voorbeelden.md — spelling en uitspraak controleren vóór publicatie. Geen verzonnen etymologie. */
export type Word = { id: string; he: string; ph: string; nl: string; note?: string; cat: string };
export type WordCategory = { id: string; title: string; he: string };

export const CATEGORIES: WordCategory[] = [
  { id: 'begroetingen', title: 'Begroetingen', he: 'ברכות' },
  { id: 'dagelijks', title: 'Dagelijks leven', he: 'יום יום' },
  { id: 'eten', title: 'Eten en drinken', he: 'אוכל' },
  { id: 'kibboets', title: 'Kibboets', he: 'קיבוץ' },
  { id: 'slang', title: 'Slang', he: 'סלנג' },
];

export const WORDS: Word[] = [
  { id: 'shalom', cat: 'begroetingen', he: 'שלום', ph: 'sjalom', nl: 'hallo / vrede' },
  { id: 'boker-tov', cat: 'begroetingen', he: 'בוקר טוב', ph: 'boker tov', nl: 'goedemorgen' },
  { id: 'toda', cat: 'dagelijks', he: 'תודה', ph: 'toda', nl: 'bedankt' },
  { id: 'bakbuk', cat: 'dagelijks', he: 'בקבוק', ph: 'bakboek', nl: 'fles', note: 'Herkomst nog te controleren.' },
  { id: 'mayim', cat: 'eten', he: 'מים', ph: 'majim', nl: 'water' },
  { id: 'kibbutz', cat: 'kibboets', he: 'קיבוץ', ph: 'kibboets', nl: 'collectieve gemeenschap' },
  { id: 'yalla', cat: 'slang', he: 'יאללה', ph: 'jalla', nl: 'kom op', note: 'Ontleend aan het Arabisch.' },
];

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-֑ͯ-ׇ]/g, '').trim();
export function searchWords(q: string): Word[] {
  const n = strip(q);
  if (!n) return [];
  return WORDS.filter((w) => [w.he, w.ph, w.nl].some((f) => strip(f).includes(n)));
}
