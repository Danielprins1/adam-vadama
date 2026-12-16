import { nl, type MsgKey } from './nl';
import { en } from './en';
import { he } from './he';
import { EN } from './dict';

export type Locale = 'nl' | 'en' | 'he';
const DICTS: Record<Locale, Partial<Record<MsgKey, string>>> = { nl, en, he };
const KEY = 'adama.taal.v1';
let locale: Locale = 'nl';

export function setLocale(l: Locale) {
  locale = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'he' ? 'rtl' : 'ltr';
  try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
}
export const getLocale = () => locale;

/** Startwaarde: eerder gekozen taal, anders de taal van de telefoon (Engels of Nederlands). */
export function initialLocale(): Locale {
  try {
    const s = localStorage.getItem(KEY);
    if (s === 'nl' || s === 'en') return s;
  } catch { /* ignore */ }
  return navigator.language?.toLowerCase().startsWith('nl') ? 'nl' : 'en';
}

export const t = (k: MsgKey) => DICTS[locale][k] ?? nl[k];
export const intlLocale = () => ({ nl: 'nl-NL', en: 'en-GB', he: 'he-IL' })[locale];

/** Vertaal een Nederlandse tekst. `vars` vult {plekken} in. */
export function tr(text: string, vars?: Record<string, string | number>): string {
  let s = locale === 'en' ? (EN[text] ?? text) : text;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(String(v));
  return s;
}
