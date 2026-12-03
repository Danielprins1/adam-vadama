import { ChevronLeft } from 'lucide-react';
import { back, type Route } from '../lib/router';
import { t } from '../i18n';
import { Leaf } from './Expressive';

type Tone = 'light' | 'dark' | 'green' | 'ink' | 'sand' | 'sun';
type Props = { title: string; parent: Route; eyebrow?: string; children?: React.ReactNode; tone?: Tone };

/** Sub-page header. Coloured tones become a compact hero band; browser back works too. */
export function PageHeader({ title, parent, eyebrow, children, tone = 'light' }: Props) {
  const band = tone !== 'light' && tone !== 'dark';
  return (
    <header className={`subhead subhead--${tone} ${band ? 'subhead--band' : ''}`}>
      {band && <Leaf k="leafUR" className="subhead__leaf" />}
      <div className="subhead__bar">
        <button className="glass-btn" onClick={() => back(parent)} aria-label={t('common.back')}>
          <ChevronLeft size={22} strokeWidth={2} aria-hidden />
        </button>
        {children}
      </div>
      <div className="subhead__text">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h1">{title}</h1>
      </div>
    </header>
  );
}
