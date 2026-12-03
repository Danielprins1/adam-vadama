import { useEffect, useRef } from 'react';
import { LOGO_PATHS } from '../assets/logo';

/* ---------- Rolling digits: each digit slides on a 0–9 strip ---------- */
export function Roll({ value, pad = 2, className }: { value: number; pad?: number; className?: string }) {
  const s = String(value).padStart(pad, '0');
  return (
    <span className={`roll ${className ?? ''}`} aria-label={String(value)}>
      {s.split('').map((d, i) => (
        <span className="roll__d" key={s.length - i} aria-hidden>
          <span className="roll__strip" style={{ transform: `translateY(${-Number(d) * 10}%)` }}>
            {'0123456789'.split('').map((n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Rotating circular sticker ---------- */
export function Sticker({ text, children, className }: { text: string; children?: React.ReactNode; className?: string }) {
  const id = useRef('st' + Math.random().toString(36).slice(2, 7)).current;
  return (
    <div className={`sticker ${className ?? ''}`} aria-hidden>
      <svg viewBox="0 0 120 120" className="sticker__ring">
        <defs><path id={id} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
        <text><textPath href={`#${id}`} startOffset="0">{text}</textPath></text>
      </svg>
      <div className="sticker__core">{children}</div>
    </div>
  );
}

/* ---------- Marquee ---------- */
export function Marquee({ items, tone = 'ink' }: { items: React.ReactNode[]; tone?: 'ink' | 'green' | 'sun' }) {
  const row = items.map((it, i) => <span className="marquee__item" key={i}>{it}<Leaf k="drop" className="marquee__sep" /></span>);
  return (
    <div className={`marquee marquee--${tone}`} aria-hidden>
      <div className="marquee__track">{row}{row}{row}{row}</div>
    </div>
  );
}

/* ---------- Single logo shape as a graphic ---------- */
const BOX: Record<string, [number, number, number, number]> = {
  drop: [206, 126, 87, 139], leafUL: [142, 236, 100, 121], leafUR: [257, 236, 100, 121],
  leafLL: [126, 376, 116, 106], leafLR: [258, 376, 116, 106],
};
export function Leaf({ k, className, style }: { k: keyof typeof BOX; className?: string; style?: React.CSSProperties }) {
  const [x, y, w, h] = BOX[k];
  return (
    <svg className={className} style={style} viewBox={`${x} ${y} ${w} ${h}`} aria-hidden>
      <path d={LOGO_PATHS[k as keyof typeof LOGO_PATHS]} fill="currentColor" />
    </svg>
  );
}

/* ---------- Coloured hero band with giant Hebrew word and floating leaves ---------- */
type Tone = 'green' | 'ink' | 'sand' | 'night' | 'sun';
export function Hero({ tone, eyebrow, title, he, children, compact }: {
  tone: Tone; eyebrow?: React.ReactNode; title: string; he?: string; children?: React.ReactNode; compact?: boolean;
}) {
  return (
    <header className={`hero hero--${tone} ${compact ? 'hero--compact' : ''}`}>
      <div className="hero__deco" aria-hidden>
        {he && <span className="hero__he he" lang="he" dir="rtl">{he}</span>}
        <Leaf k="drop" className="hero__leaf hero__leaf--1" />
        <Leaf k="leafUR" className="hero__leaf hero__leaf--2" />
        <Leaf k="leafLL" className="hero__leaf hero__leaf--3" />
      </div>
      <div className="hero__content">
        {eyebrow && <p className="hero__eyebrow">{eyebrow}</p>}
        <h1 className="hero__title" style={title.length > 8 ? { fontSize: 'clamp(44px, 12.6vw, 104px)' } : undefined}>{title}</h1>
        {children}
      </div>
    </header>
  );
}

/* ---------- Global scroll variable (--sy) for parallax, rAF throttled ---------- */
export function useScrollVar() {
  useEffect(() => {
    let raf = 0;
    const set = () => { raf = 0; document.documentElement.style.setProperty('--sy', String(Math.round(scrollY))); };
    const on = () => { if (!raf) raf = requestAnimationFrame(set); };
    set();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
}

/* ---------- Reveal-on-scroll for every .rv inside a root (also nodes added later) ---------- */
export function useReveal(root: React.RefObject<HTMLElement | null>, key: unknown) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver((ents) => {
      ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    const scan = () => el.querySelectorAll('.rv:not(.is-in)').forEach((n) => io.observe(n));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(el, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [root, key]);
}

/* ---------- Press feedback: tilt toward the finger ---------- */
export function usePressTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`);
    };
    const leave = () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('pointerup', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); el.removeEventListener('pointerup', leave); };
  }, []);
  return ref;
}
