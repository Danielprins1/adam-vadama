import { LOGO_PATHS } from '../assets/logo';
import { PHOTOS } from '../data/photos';
import { t } from '../i18n';

const LEAVES = ['drop', 'leafUL', 'leafUR', 'leafLL', 'leafLR'] as const;

/**
 * Welcome: the logo's leaf and drop shapes, enlarged, become photographic
 * windows onto one landscape (placeholder; later possibly a photo of the
 * madrichiem). The star between them is the one you just travelled through.
 */
export function Welcome({ entered, onStart }: { entered: boolean; onStart: () => void }) {
  const p = PHOTOS.arava;
  return (
    <section className={`welcome ${entered ? 'is-in' : ''}`} aria-labelledby="welcome-title">
      <div className="welcome__art">
        <svg viewBox="136 112 228 340" preserveAspectRatio="xMidYMin slice" role="img" aria-label={p.alt}>
          <defs>
            <clipPath id="leafclip">
              {LEAVES.map((k) => <path key={k} d={LOGO_PATHS[k]} />)}
            </clipPath>
          </defs>
          <g clipPath="url(#leafclip)">
            <rect x="100" y="100" width="300" height="400" fill={p.tone} />
            <image className="welcome__img" href={p.l} x="60" y="110" width="380" height="380" preserveAspectRatio="xMidYMid slice" />
          </g>
          {LEAVES.map((k, i) => (
            <path key={k} d={LOGO_PATHS[k]} className="welcome__edge" style={{ '--d': `${i * 70}ms` } as React.CSSProperties} />
          ))}
        </svg>
      </div>
      <div className="welcome__copy">
        <p className="eyebrow">27 december 2026 – 3 januari 2027</p>
        <h1 id="welcome-title" className="display">{t('welcome.title')}</h1>
        <button className="btn btn--primary btn--xl" onClick={onStart}>{t('welcome.cta')}</button>
      </div>
    </section>
  );
}
