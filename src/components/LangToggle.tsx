import { getLocale, setLocale, tr, type Locale } from '../i18n';

/** NL / EN schakelaar. De hele app wordt opnieuw opgebouwd in de gekozen taal. */
export function LangToggle({ onChange, className = '' }: { onChange: (l: Locale) => void; className?: string }) {
  const cur = getLocale();
  const pick = (l: Locale) => { if (l !== cur) { setLocale(l); onChange(l); } };
  return (
    <div className={`lang glass ${className}`} role="group" aria-label={tr('Taal')}>
      <button className={cur === 'nl' ? 'is-on' : ''} aria-pressed={cur === 'nl'} onClick={() => pick('nl')} lang="nl">NL</button>
      <button className={cur === 'en' ? 'is-on' : ''} aria-pressed={cur === 'en'} onClick={() => pick('en')} lang="en">EN</button>
    </div>
  );
}
