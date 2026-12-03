import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Smartphone, ChevronLeft, ChevronRight, Shirt, HandHelping, Gem } from 'lucide-react';
import { Countdown } from '../components/Countdown';
import { Photo } from '../components/Photo';
import { Logo } from '../components/Logo';
import { Leaf, Marquee, Sticker, usePressTilt } from '../components/Expressive';
import { PREP_CARDS, PRACTICAL } from '../data/prep';
import { TRIP } from '../data/trip';
import { go } from '../lib/router';
import { now } from '../lib/time';
import { useReducedMotion } from '../lib/motion';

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
        const off = (c.left + c.width / 2 - mid) / r.width;
        card.style.setProperty('--px', `${(-off * 22).toFixed(2)}px`);
        card.style.setProperty('--py', `${(vy * -18).toFixed(2)}px`);
        card.style.setProperty('--sc', (1 - Math.min(0.06, Math.abs(off) * 0.06)).toFixed(3));
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', req, { passive: true });
    addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    return () => { el.removeEventListener('scroll', req); removeEventListener('scroll', req); removeEventListener('resize', req); };
  }, [reduced]);
  return rail;
}

/** Optional tilt (device orientation) — only after explicit permission; never essential. */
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

function PrepCard({ c, i }: { c: (typeof PREP_CARDS)[number]; i: number }) {
  const ref = usePressTilt<HTMLAnchorElement>();
  return (
    <a ref={ref} href={'#' + c.route} className="prep rv" style={{ '--rd': `${i * 90}ms` } as React.CSSProperties}
      onClick={(e) => { e.preventDefault(); go(c.route); }}>
      <Photo k={c.photo} sizes="(min-width: 900px) 340px, 76vw" className="prep__img" alt="" />
      <span className="prep__shade" aria-hidden />
      <span className="prep__no num" aria-hidden>0{i + 1}</span>
      <span className="prep__text">
        <span className="prep__title">{c.title}</span>
        <span className="prep__sub">{c.sub}</span>
      </span>
      <span className="prep__go" aria-hidden><ArrowUpRight size={20} strokeWidth={2} /></span>
    </a>
  );
}

const FACT_ICONS = [Shirt, HandHelping, Gem];

export function Home() {
  const reduced = useReducedMotion();
  const rail = usePrepParallax(reduced);
  const [tilt, setTilt] = useState(false);
  useTilt(tilt && !reduced);
  const tiltSupported = typeof window !== 'undefined' && 'DeviceOrientationEvent' in window && matchMedia('(pointer: coarse)').matches;
  const days = Math.max(0, Math.ceil((TRIP.departure() - now()) / 864e5));

  const askTilt = async () => {
    if (tilt) { setTilt(false); return; }
    const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    try {
      if (D.requestPermission) { if ((await D.requestPermission()) !== 'granted') return; }
      setTilt(true);
    } catch { /* refused: the static layout is the fallback */ }
  };
  const scrollBy = (dir: number) => {
    const el = rail.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div className="page page--home">
      <section className="homehero" aria-label="Aftellen tot vertrek">
        <div className="homehero__deco" aria-hidden>
          <span className="homehero__he he" lang="he" dir="rtl">אדם ואדמה</span>
          <Leaf k="drop" className="float float--1" />
          <Leaf k="leafUL" className="float float--2" />
          <Leaf k="leafLR" className="float float--3" />
        </div>
        <header className="homehero__top">
          <Logo size={40} markOnly color="#fff" title="JNF" />
          <span className="homehero__brand">Adam v’Adama</span>
          <span className="chip chip--glass">Demo</span>
        </header>
        <Countdown />
        {days > 0 && (
          <Sticker className="homehero__sticker" text={`NOG ${days} DAGEN · ADAM V’ADAMA · NOG ${days} DAGEN · `}>
            <Leaf k="drop" className="sticker__drop" />
          </Sticker>
        )}
      </section>

      <Marquee tone="ink" items={['Adam v’Adama', <span key="he" className="he" lang="he" dir="rtl">אדם ואדמה</span>, '27.12.2026 — 03.01.2027']} />

      <section className="sec" aria-labelledby="prep-t">
        <div className="sec__head rv">
          <h2 id="prep-t" className="h-xl">Voorbereiding</h2>
          <div className="sec__ctrl">
            <button className="icon-btn icon-btn--ring" onClick={() => scrollBy(-1)} aria-label="Vorige kaart"><ChevronLeft size={20} strokeWidth={2} aria-hidden /></button>
            <button className="icon-btn icon-btn--ring" onClick={() => scrollBy(1)} aria-label="Volgende kaart"><ChevronRight size={20} strokeWidth={2} aria-hidden /></button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={-1}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') scrollBy(1); if (e.key === 'ArrowLeft') scrollBy(-1); }}>
          {PREP_CARDS.map((c, i) => <PrepCard key={c.route} c={c} i={i} />)}
        </div>
        {tiltSupported && (
          <button className="link-btn" onClick={askTilt} aria-pressed={tilt}>
            {tilt ? 'Kantel-effect uit' : 'Kantel-effect aan (optioneel)'}
          </button>
        )}
      </section>

      <section className="sec" aria-labelledby="know-t">
        <h2 id="know-t" className="h-xl rv">Goed om te weten</h2>
        <ul className="facts">
          {PRACTICAL.map((p, i) => {
            const I = FACT_ICONS[i];
            return (
              <li key={p} className={`fact fact--${i} rv`} style={{ '--rd': `${i * 90}ms` } as React.CSSProperties}>
                <I size={26} strokeWidth={1.75} aria-hidden />
                <span>{p}</span>
              </li>
            );
          })}
        </ul>
        <a href="#installeren" className="install rv" onClick={(e) => { e.preventDefault(); go('installeren'); }}>
          <span className="install__icon"><Smartphone size={22} strokeWidth={1.75} aria-hidden /></span>
          <span className="install__txt">
            <strong>Zet op je beginscherm</strong>
            <span>Open als app op iPhone of Android</span>
          </span>
          <ArrowUpRight size={20} strokeWidth={2} aria-hidden />
        </a>
      </section>
    </div>
  );
}
