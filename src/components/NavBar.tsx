import { useEffect, useRef, useState } from 'react';
import { House, CalendarDays, BookOpen, Languages, Music2 } from 'lucide-react';
import { go, TABS, type Tab } from '../lib/router';
import { t } from '../i18n';
import { Logo } from './Logo';

const ICONS = { home: House, agenda: CalendarDays, blog: BookOpen, woordenboek: Languages, shiron: Music2 } as const;
const LABEL = { home: 'nav.home', agenda: 'nav.agenda', blog: 'nav.blog', woordenboek: 'nav.woordenboek', shiron: 'nav.shiron' } as const;

/**
 * Floating Liquid Glass pill (mobile/tablet) — becomes a glass side rail with
 * labels on desktop. Icons only visually on mobile; names are always exposed
 * to assistive tech. The active circle slides with a spring curve.
 */
export function NavBar({ active }: { active: Tab }) {
  const i = TABS.indexOf(active);
  // 'jelly' lens: stretch the active indicator while it travels
  const prev = useRef(i);
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    if (prev.current === i) return;
    prev.current = i;
    setMoving(true);
    const t = window.setTimeout(() => setMoving(false), 520);
    return () => clearTimeout(t);
  }, [i]);
  return (
    <nav className={`nav glass ${moving ? 'is-moving' : ''}`} aria-label={t('nav.label')} style={{ '--i': i } as React.CSSProperties}>
      <div className="nav__brand" aria-hidden><Logo size={34} markOnly /><span>Adam v’Adama</span></div>
      <div className="nav__track">
      <span className="nav__dot" aria-hidden />
      <ul className="nav__list">
        {TABS.map((tab) => {
          const Icon = ICONS[tab];
          const on = tab === active;
          return (
            <li key={tab}>
              <a
                href={'#' + tab}
                className={`nav__btn ${on ? 'is-on' : ''}`}
                aria-current={on ? 'page' : undefined}
                aria-label={t(LABEL[tab])}
                onClick={(e) => { e.preventDefault(); go(tab); }}
              >
                <Icon size={22} strokeWidth={1.75} aria-hidden />
                <span className="nav__label">{t(LABEL[tab])}</span>
              </a>
            </li>
          );
        })}
      </ul>
      </div>
    </nav>
  );
}
