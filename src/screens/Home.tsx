import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Smartphone, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Countdown } from '../components/Countdown';
import { Photo } from '../components/Photo';
import { Logo } from '../components/Logo';
import { PREP_CARDS, PRACTICAL } from '../data/prep';
import { go } from '../lib/router';
import { useReducedMotion } from '../lib/motion';
import { tr, type Locale } from '../i18n';
import { LangToggle } from '../components/LangToggle';

/** Parallax: the photo drifts against the overlay as the carousel scrolls. */
function usePrepParallax(reduced: boolean) {
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rail.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = r.left + r.width / 2;
      const vy = r.top / innerHeight - 0.5;
      el.querySelectorAll<HTMLElement>('.prep').forEach((card) => {
        const c = card.getBoundingClientRect();
        const off = (c.left + c.width / 2 - mid) / r.width; // -1..1
        card.style.setProperty('--px', `${(-off * 64).toFixed(2)}px`);
        card.style.setProperty('--py', `${(vy * -56).toFixed(2)}px`);
        card.style.setProperty('--ps', (1.06 + Math.min(0.08, Math.abs(off) * 0.08)).toFixed(3));
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', req, { passive: true });
    addEventListener('scroll', req, { passive: true, capture: true });
    addEventListener('resize', req);
    return () => { el.removeEventListener('scroll', req); removeEventListener('scroll', req, true); removeEventListener('resize', req); };
  }, [reduced]);
  return rail;
}

/** Optional tilt (device orientation) - only after explicit permission; never essential. */
function useTilt(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const on = (e: DeviceOrientationEvent) => {
      const x = Math.max(-1, Math.min(1, (e.gamma ?? 0) / 30));
      document.documentElement.style.setProperty('--tilt', `${(x * 10).toFixed(1)}px`);
    };
    addEventListener('deviceorientation', on);
    return () => { removeEventListener('deviceorientation', on); document.documentElement.style.removeProperty('--tilt'); };
  }, [enabled]);
}

export function Home({ onLang }: { onLang: (l: Locale) => void }) {
  const reduced = useReducedMotion();
  const rail = usePrepParallax(reduced);
  const [tilt, setTilt] = useState(false);
  useTilt(tilt && !reduced);
  const tiltSupported = typeof window !== 'undefined' && 'DeviceOrientationEvent' in window && matchMedia('(pointer: coarse)').matches;

  const askTilt = async () => {
    if (tilt) { setTilt(false); return; }
    const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    try {
      if (D.requestPermission) { if ((await D.requestPermission()) !== 'granted') return; }
      setTilt(true);
    } catch { /* refused or unavailable: the static layout is the fallback */ }
  };

  const scrollBy = (dir: number) => {
    const el = rail.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="page page--home">
      <header className="home__top">
        <Logo size={44} markOnly title="JNF" />
        <LangToggle onChange={onLang} />
      </header>

      <div className="home__hero">
        <Countdown />
        <Photo k="ruines" className="home__photo" sizes="50vw" eager />
      </div>

      <section className="sec" aria-labelledby="prep-t">
        <div className="sec__head">
          <h2 id="prep-t" className="h2">{tr('Voorbereiding')}</h2>
          <div className="sec__ctrl">
            <button className="icon-btn" onClick={() => scrollBy(-1)} aria-label={tr('Vorige kaart')}><ChevronLeft size={20} strokeWidth={1.75} aria-hidden /></button>
            <button className="icon-btn" onClick={() => scrollBy(1)} aria-label={tr('Volgende kaart')}><ChevronRight size={20} strokeWidth={1.75} aria-hidden /></button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={-1}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') scrollBy(1); if (e.key === 'ArrowLeft') scrollBy(-1); }}>
          {PREP_CARDS.map((c) => (
            <a key={c.route} href={'#' + c.route} className="prep" onClick={(e) => { e.preventDefault(); go(c.route); }}>
              <Photo k={c.photo} sizes="(min-width: 900px) 320px, 72vw" className="prep__img" alt="" />
              <span className="prep__shade" aria-hidden />
              <span className="prep__text">
                <span className="prep__title">{tr(c.title)}</span>
                <span className="prep__sub">{tr(c.sub)}</span>
              </span>
              <span className="prep__go" aria-hidden><ArrowUpRight size={18} strokeWidth={1.75} /></span>
            </a>
          ))}
        </div>
        {tiltSupported && (
          <button className="link-btn" onClick={askTilt} aria-pressed={tilt}>
            {tilt ? tr('Kantel-effect uit') : tr('Kantel-effect aan (optioneel)')}
          </button>
        )}
      </section>

      <section className="sec sec--split" aria-labelledby="know-t">
        <div>
          <h2 id="know-t" className="h2">{tr('Goed om te weten')}</h2>
          <ul className="ticks">
            {PRACTICAL.map((p) => <li key={p}><Check size={18} strokeWidth={2} aria-hidden />{tr(p)}</li>)}
          </ul>
        </div>
        <a href="#installeren" className="install" onClick={(e) => { e.preventDefault(); go('installeren'); }}>
          <Smartphone size={22} strokeWidth={1.75} aria-hidden />
          <span>
            <strong>{tr('Zet op je beginscherm')}</strong>
            <span className="muted">{tr('Open als app op iPhone of Android')}</span>
          </span>
          <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden />
        </a>
      </section>
    </div>
  );
}
