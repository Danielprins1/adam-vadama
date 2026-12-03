import { nl, type MsgKey } from './nl';
import { en } from './en';
import { he } from './he';

export type Locale = 'nl' | 'en' | 'he';
const DICTS: Record<Locale, Partial<Record<MsgKey, string>>> = { nl, en, he };
let locale: Locale = 'nl';

export function setLocale(l: Locale) {
  locale = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'he' ? 'rtl' : 'ltr';
}
export const t = (k: MsgKey) => DICTS[locale][k] ?? nl[k];
export const intlLocale = () => ({ nl: 'nl-NL', en: 'en-GB', he: 'he-IL' })[locale];
