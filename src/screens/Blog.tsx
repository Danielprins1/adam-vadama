import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, House, Plane, Images, ChevronUp } from 'lucide-react';
import { blogSource, dayStop, type BlogPost, type BlogStop } from '../data/blog';
import { TRIP_DAYS } from '../data/trip';
import { PHOTOS, type PhotoKey } from '../data/photos';
import { Photo } from '../components/Photo';
import terrain from '../assets/terrain.webp';
import { fmtDate } from '../lib/time';
import { ease, prefersReducedMotion, useReducedMotion } from '../lib/motion';

/* ------------------------------------------------------------------
   Reisblog in travel-journal style: a full-screen schematic map with
   photo pins and a dashed route, day cards to swipe through, and a
   story view per day (photo stories → drag up to read the report).
   Stops are fictional and the map is not real geography.
   ------------------------------------------------------------------ */

type VB = { x: number; y: number; w: number; h: number };
const WORLD = 1000;
const LAND = 'M60 300 C100 100 340 60 520 120 C700 180 920 80 960 280 C990 440 880 520 920 680 C960 860 780 960 580 920 C400 880 300 980 160 880 C20 780 100 620 60 500 Z';

function useSize(ref: React.RefObject<HTMLElement | null>) {
  const [s, setS] = useState({ w: 390, h: 844 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setS({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return s;
}

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smooth(pts: { x: number; y: number }[]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    d += ` C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return d;
}

/** Animated viewBox. */
function useViewBox(target: VB) {
  const [vb, setVb] = useState(target);
  const cur = useRef(target);
  useEffect(() => {
    const from = { ...cur.current };
    if (prefersReducedMotion() || [from.x, from.y, from.w, from.h].some((v) => !Number.isFinite(v))) { cur.current = target; setVb(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 750);
      const e = ease.inOutCubic(p);
      const v = { x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e, w: from.w + (target.w - from.w) * e, h: from.h + (target.h - from.h) * e };
      cur.current = v; setVb(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target.x, target.y, target.w, target.h]); // eslint-disable-line react-hooks/exhaustive-deps
  return vb;
}

type MapProps = {
  stops: BlogStop[]; activeStop: string | null; size: { w: number; h: number };
  mode: 'overview' | 'browse' | 'story'; photoFor: (id: string) => PhotoKey | null; onPick: (id: string) => void;
};

function JourneyMap({ stops, activeStop, size, mode, photoFor, onPick }: MapProps) {
  const pts = stops.map((s) => ({ x: s.x * 10, y: s.y * 10 }));
  const target = useMemo<VB>(() => {
    const aspect = size.w / Math.max(1, size.h);
    // overview: fit all stops
    if (!pts.length) return { x: 0, y: 0, w: WORLD, h: WORLD / aspect };
    const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
    let w = Math.max(...xs) - Math.min(...xs) + 360, h = Math.max(...ys) - Math.min(...ys) + 520;
    if (w / h > aspect) h = w / aspect; else w = h * aspect;
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2 + h * 0.12;
    const a = stops.find((s) => s.id === activeStop);
    if (!a || mode === 'overview' || !pts.length) return { x: cx - w / 2, y: cy - h / 2, w, h };
    const zw = mode === 'story' ? w / 2.6 : w / 1.5, zh = zw / aspect;
    const sx = a.x * 10, sy = a.y * 10;
    // keep the stop inside the visible part: top band in story mode, above the cards in browse mode
    const yFrac = mode === 'story' ? 0.08 : 0.36;
    return { x: sx - zw / 2, y: sy - zh * yFrac, w: zw, h: zh };
  }, [size.w, size.h, activeStop, mode, stops]); // eslint-disable-line react-hooks/exhaustive-deps
  const vb = useViewBox(target);
  const k = vb.w / Math.max(1, size.w); // world units per screen px
  const route = smooth(pts);
  const ai = stops.findIndex((s) => s.id === activeStop);
  const planeAt = ai >= 0 && ai < pts.length - 1
    ? { x: (pts[ai].x + pts[ai + 1].x) / 2, y: (pts[ai].y + pts[ai + 1].y) / 2, a: Math.atan2(pts[ai + 1].y - pts[ai].y, pts[ai + 1].x - pts[ai].x) * 180 / Math.PI }
    : null;

  return (
    <svg className="jmap" viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Schematische kaart met fictieve stops">
      <defs>
        <radialGradient id="sea" cx="50%" cy="40%" r="75%">
          <stop offset="0" stopColor="#14304a" /><stop offset=".6" stopColor="#0a1a2c" /><stop offset="1" stopColor="#050c16" />
        </radialGradient>
        <pattern id="landtex" patternUnits="userSpaceOnUse" x="0" y="0" width={WORLD} height={WORLD}>
          <image href={terrain} width={WORLD} height={WORLD} preserveAspectRatio="none" />
        </pattern>
        <linearGradient id="landshade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".04" /><stop offset="1" stopColor="#000000" stopOpacity=".28" />
        </linearGradient>
        {stops.map((s) => {
          const p = photoFor(s.id);
          return p ? (
            <pattern key={s.id} id={`pin-${s.id}`} patternContentUnits="objectBoundingBox" width="1" height="1">
              <image href={PHOTOS[p].s} width="1" height="1" preserveAspectRatio="xMidYMid slice" />
            </pattern>
          ) : null;
        })}
      </defs>
      <rect x={-2000} y={-2000} width={5000} height={5000} fill="url(#sea)" />
      <path d={LAND} fill="url(#landtex)" />
      <path d={LAND} fill="url(#landshade)" />
      <path d={LAND} fill="none" stroke="rgba(255,255,255,.12)" strokeWidth={1.2 * k} />
      <path d={route} fill="none" stroke="#fff" strokeWidth={2.4 * k} strokeDasharray={`${7 * k} ${7 * k}`} strokeLinecap="round" opacity=".9" />
      {planeAt && (
        <g transform={`translate(${planeAt.x} ${planeAt.y}) rotate(${planeAt.a + 45})`}>
          <Plane x={-11 * k} y={-11 * k} width={22 * k} height={22 * k} color="#fff" strokeWidth={2} />
        </g>
      )}
      {stops.map((s, i) => {
        const on = s.id === activeStop;
        const p = photoFor(s.id);
        const r = (on ? 30 : p ? 23 : 9) * k;
        return (
          <g key={s.id} className="jmap__pin" transform={`translate(${pts[i].x} ${pts[i].y})`} onClick={() => onPick(s.id)}
            role="button" tabIndex={0} aria-label={`Stop ${i + 1}: ${s.label}`} aria-pressed={on}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(s.id); } }}>
            {on && <circle r={r + 9 * k} fill="#2f8fd8" opacity=".35" className="jmap__halo" />}
            <circle r={r + (p ? 3.5 : 3) * k} fill="#fff" />
            <circle r={r} fill={p ? `url(#pin-${s.id})` : on ? 'var(--brand)' : '#cfd6d2'} />
            <circle r={Math.max(r, 22 * k)} fill="transparent" />
            {(on || !p) && (
              <text y={r + 20 * k} textAnchor="middle" fontSize={12 * k} fontWeight={650} fill="#fff" className="jmap__label">{s.label}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ---------------- Story view ---------------- */
const STORY_MS = 5000;

function Story({ post, day, date, onClose, onPrevDay, onNextDay }: {
  post: BlogPost; day: number; date: string; onClose: () => void; onPrevDay?: () => void; onNextDay?: () => void;
}) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [reading, setReading] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dy, setDy] = useState(0);
  const g = useRef<{ x: number; y: number; t: number; moved: boolean } | null>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const n = post.photos.length;

  const next = useCallback(() => setI((v) => (v < n - 1 ? v + 1 : v)), [n]);
  const prev = useCallback(() => setI((v) => (v > 0 ? v - 1 : v)), []);

  // auto-advance photos (off in reading mode, when paused, or with reduced motion)
  useEffect(() => {
    if (reading || paused || reduced || i >= n - 1) return;
    const id = window.setTimeout(next, STORY_MS);
    return () => clearTimeout(id);
  }, [i, reading, paused, reduced, n, next]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { if (reading) setReading(false); else onClose(); }
      if (!reading && e.key === 'ArrowRight') next();
      if (!reading && e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowUp') setReading(true);
      if (e.key === 'ArrowDown') setReading(false);
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [reading, next, prev, onClose]);

  const down = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (reading && (textRef.current?.scrollTop ?? 0) > 2) return; // let the text scroll
    g.current = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
    setPaused(true);
  };
  const move = (e: React.PointerEvent) => {
    if (!g.current) return;
    const d = e.clientY - g.current.y;
    if (Math.abs(d) > 6 || Math.abs(e.clientX - g.current.x) > 6) g.current.moved = true;
    if (Math.abs(d) > 6) setDy(reading ? Math.max(0, d) : d);
  };
  const up = (e: React.PointerEvent) => {
    const s = g.current; g.current = null; setPaused(false); setDy(0);
    if (!s) return;
    const d = e.clientY - s.y, dx = e.clientX - s.x;
    if (!s.moved) {
      if (reading) return;
      const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
      if (e.clientX - r.left < r.width * 0.3) { if (i > 0) prev(); else onPrevDay?.(); } else { if (i < n - 1) next(); else onNextDay?.(); }
      return;
    }
    if (!reading && d < -60) setReading(true);
    else if (reading && d > 70) setReading(false);
    else if (!reading && d > 90) onClose();
    else if (!reading && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(d)) { if (dx < 0) next(); else prev(); }
  };

  const paragraphs = post.body.split(/\n{2,}/);
  return (
    <section className={`story ${reading ? 'is-reading' : ''} ${dy ? 'is-drag' : ''}`} aria-labelledby="story-title"
      style={dy ? { transform: `translateY(${reading ? dy : Math.max(dy * 0.35, dy)}px)` } : undefined}>
      <div className="story__media" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {post.photos.map((p, k) => (
          <Photo key={k} k={p} sizes="(min-width: 960px) 520px, 100vw" className={`story__img ${k === i ? 'is-on' : ''}`} eager={k <= 1} alt={k === i ? PHOTOS[p].alt : ''} />
        ))}
        <div className="story__bars" aria-hidden>
          {post.photos.map((_, k) => (
            <span key={k} className="story__bar">
              <span className={k < i ? 'is-done' : k === i && !reading && !paused && !reduced ? 'is-run' : k === i ? 'is-done' : ''}
                style={{ animationDuration: `${STORY_MS}ms` }} />
            </span>
          ))}
        </div>
        <span className="story__grab" aria-hidden />
        <div className="story__veil" aria-hidden />
        <div className="story__text" ref={textRef}>
          <h2 id="story-title" className="story__title">Dag {day}: {post.title}</h2>
          <p className="story__meta">{fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · {post.author}{post.demo ? ' · demo' : ''}</p>
          <div className="story__body">
            {paragraphs.map((t, k) => <p key={k}>{t}</p>)}
          </div>
          {!reading && (
            <button className="story__more glass glass--dark" onClick={() => setReading(true)}>
              <ChevronUp size={18} strokeWidth={2} aria-hidden /> Lees verslag
            </button>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">Foto {i + 1} van {n}</p>
    </section>
  );
}

/* ---------------- Page ---------------- */
export function Blog() {
  const [stops, setStops] = useState<BlogStop[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [active, setActive] = useState(-1); // -1 = "reis begint" card
  const [story, setStory] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const size = useSize(wrap);

  useEffect(() => { blogSource.listStops().then(setStops); blogSource.listPosts().then(setPosts); }, []);
  const byDate = useMemo(() => new Map(posts.map((p) => [p.date, p])), [posts]);
  const photoFor = useCallback((stopId: string) => {
    const d = TRIP_DAYS.findIndex((date, i) => dayStop(i) === stopId && byDate.get(date)?.photos.length);
    return d >= 0 ? byDate.get(TRIP_DAYS[d])!.photos[0] : null;
  }, [byDate]);

  // hide the tab bar while a story is open
  useEffect(() => {
    document.documentElement.classList.toggle('story-open', story !== null);
    return () => document.documentElement.classList.remove('story-open');
  }, [story]);

  // which card is centred → active day
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const mid = el.scrollLeft + el.clientWidth * 0.35;
        let best = -1, bd = Infinity;
        el.querySelectorAll<HTMLElement>('[data-card]').forEach((c) => {
          const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
          if (d < bd) { bd = d; best = Number(c.dataset.card); }
        });
        setActive(best);
      });
    };
    el.addEventListener('scroll', on, { passive: true });
    return () => el.removeEventListener('scroll', on);
  }, [posts]);

  const scrollToCard = (idx: number) => {
    const c = rail.current?.querySelector<HTMLElement>(`[data-card="${idx}"]`);
    if (c && rail.current) rail.current.scrollTo({ left: c.offsetLeft - 16, behavior: reduced ? 'auto' : 'smooth' });
    setActive(idx);
  };
  const pickStop = (id: string) => {
    const d = TRIP_DAYS.findIndex((_, i) => dayStop(i) === id);
    if (d < 0) return;
    if (story !== null) { const p = byDate.get(TRIP_DAYS[d]); if (p) setStory(d); return; }
    scrollToCard(d);
  };
  const openDay = (d: number) => { if (byDate.get(TRIP_DAYS[d])) { setActive(d); setStory(d); } };
  const daysWithPost = TRIP_DAYS.map((d, i) => (byDate.get(d) ? i : -1)).filter((i) => i >= 0);

  const activeStop = story !== null ? dayStop(story) : active >= 0 ? dayStop(active) : null;
  const mode = story !== null ? 'story' : active >= 0 ? 'browse' : 'overview';
  const sp = story !== null ? byDate.get(TRIP_DAYS[story]) : undefined;
  const pos = story !== null ? daysWithPost.indexOf(story) : -1;

  return (
    <div className="journey" ref={wrap}>
      <JourneyMap stops={stops} activeStop={activeStop} size={size} mode={mode} photoFor={photoFor} onPick={pickStop} />

      <header className={`journey__top ${story !== null ? 'is-story' : ''}`}>
        {story !== null ? (
          <button className="glass-btn glass-btn--dark" onClick={() => setStory(null)} aria-label="Terug naar de kaart"><ChevronLeft size={22} strokeWidth={2} /></button>
        ) : (
          <div className="journey__title">
            <h1>Reisblog</h1>
            <p>Adam v’Adama · 27 dec – 3 jan · demo</p>
          </div>
        )}
      </header>

      <div className={`journey__cards ${story !== null ? 'is-hidden' : ''}`} ref={rail} aria-label="Reisdagen" role="list">
        <article className="jcard jcard--start glass glass--dark" data-card={-1} role="listitem">
          <span className="jcard__home"><House size={22} strokeWidth={2} aria-hidden /></span>
          <strong>Reis begint</strong>
          <span className="jcard__date">{fmtDate(TRIP_DAYS[0], { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()}</span>
        </article>
        {TRIP_DAYS.map((date, i) => {
          const p = byDate.get(date);
          return p ? (
            <button key={date} className={`jcard jcard--post ${active === i ? 'is-on' : ''}`} data-card={i} role="listitem" onClick={() => openDay(i)}>
              <Photo k={p.photos[0]} sizes="70vw" className="jcard__img" alt="" />
              <span className="jcard__shade" aria-hidden />
              <span className="jcard__txt">
                <strong>Dag {i + 1}: {p.title}</strong>
                <span><Images size={15} strokeWidth={2} aria-hidden /> {p.photos.length} foto’s · {fmtDate(date, { day: 'numeric', month: 'short' })}</span>
              </span>
            </button>
          ) : (
            <article key={date} className={`jcard jcard--soon glass glass--dark ${active === i ? 'is-on' : ''}`} data-card={i} role="listitem">
              <span className="jcard__n num">Dag {i + 1}</span>
              <span className="jcard__date">{fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase()}</span>
              <strong>Verslag volgt</strong>
            </article>
          );
        })}
      </div>

      {sp && story !== null && (
        <Story key={story} post={sp} day={story + 1} date={TRIP_DAYS[story]} onClose={() => setStory(null)}
          onPrevDay={pos > 0 ? () => setStory(daysWithPost[pos - 1]) : undefined}
          onNextDay={pos >= 0 && pos < daysWithPost.length - 1 ? () => setStory(daysWithPost[pos + 1]) : undefined} />
      )}
    </div>
  );
}
