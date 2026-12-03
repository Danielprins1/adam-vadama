import { ChevronLeft } from 'lucide-react';
import { back, type Route } from '../lib/router';
import { t } from '../i18n';

type Props = { title: string; parent: Route; eyebrow?: string; children?: React.ReactNode; tone?: 'light' | 'dark' };

/** Sub-page header with a glass back button. Browser back works too (hash routing). */
export function PageHeader({ title, parent, eyebrow, children, tone = 'light' }: Props) {
  return (
    <header className={`subhead subhead--${tone}`}>
      <button className="glass-btn" onClick={() => back(parent)} aria-label={t('common.back')}>
        <ChevronLeft size={22} strokeWidth={1.75} aria-hidden />
      </button>
      <div className="subhead__text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h1">{title}</h1>
      </div>
      {children}
    </header>
  );
}
