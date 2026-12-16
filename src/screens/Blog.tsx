import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronUp, Images, ArrowUpRight } from 'lucide-react';
import { blogSource, type BlogPost } from '../data/blog';
import { AGENDA } from '../data/agenda';
import { TRIP, TRIP_DAYS } from '../data/trip';
import { PHOTOS } from '../data/photos';
import { Photo } from '../components/Photo';
import { dayKey, fmtDate, now } from '../lib/time';
import { useReducedMotion } from '../lib/motion';
import { tr } from '../i18n';

/* ------------------------------------------------------------------
   Reisblog: full focus on the days. One card per day; a day with a
   report opens as a story (photos with progress bars, drag up or tap
   "Lees verslag" for the full text).
   ------------------------------------------------------------------ */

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
          <h2 id="story-title" className="story__title">{tr('Dag {n}: {t}', { n: day, t: post.title })}</h2>
          <p className="story__meta">{fmtDate(date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · {post.author}</p>
          <div className="story__body">
            {paragraphs.map((t, k) => <p key={k}>{t}</p>)}
          </div>
          {!reading && (
            <button className="story__more glass glass--dark" onClick={() => setReading(true)}>
              <ChevronUp size={18} strokeWidth={2} aria-hidden /> {tr('Lees verslag')}
            </button>
          )}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{tr('Foto {i} van {n}', { i: i + 1, n })}</p>
    </section>
  );
}

/* ---------------- Page ---------------- */
export function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [story, setStory] = useState<number | null>(null);
  useEffect(() => { blogSource.listPosts().then(setPosts); }, []);
  const byDate = useMemo(() => new Map(posts.map((p) => [p.date, p])), [posts]);
  const today = dayKey(now(), TRIP.destZone);
  const daysWithPost = TRIP_DAYS.map((d, i) => (byDate.get(d) ? i : -1)).filter((i) => i >= 0);

  useEffect(() => {
    document.documentElement.classList.toggle('story-open', story !== null);
    return () => document.documentElement.classList.remove('story-open');
  }, [story]);

  const sp = story !== null ? byDate.get(TRIP_DAYS[story]) : undefined;
  const pos = story !== null ? daysWithPost.indexOf(story) : -1;

  return (
    <div className="page page--blog">
      <header className="pagehead">
        <p className="eyebrow">Adam v’Adama · {tr('27 dec - 3 jan')}</p>
        <h1 className="h1">{tr('Reisblog')}</h1>
      </header>

      <ol className="days" aria-label={tr('Reisdagen')}>
        {TRIP_DAYS.map((date, i) => {
          const p = byDate.get(date);
          const title = AGENDA.find((a) => a.date === date)?.title ?? '';
          const isToday = date === today;
          const inner = (
            <>
              {p ? <><Photo k={p.photos[0]} sizes="(min-width: 900px) 520px, 100vw" className="dcard__img" alt="" /><span className="dcard__shade" aria-hidden /></> : null}
              <span className="dcard__n num" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <span className="dcard__txt">
                <span className="dcard__date">{fmtDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}{isToday ? tr(' · vandaag') : ''}</span>
                <strong className="dcard__title">{tr('Dag {n}: {t}', { n: i + 1, t: p ? p.title : tr(title) })}</strong>
                {p
                  ? <span className="dcard__meta"><Images size={15} strokeWidth={2} aria-hidden /> {tr('{n} foto’s', { n: p.photos.length })}</span>
                  : <span className="dcard__meta">{tr('Verslag volgt')}</span>}
              </span>
              {p && <span className="dcard__go" aria-hidden><ArrowUpRight size={20} strokeWidth={2} /></span>}
            </>
          );
          return (
            <li key={date} className={`dcard ${p ? 'dcard--post' : 'dcard--soon'} ${isToday ? 'is-today' : ''}`}>
              {p ? <button className="dcard__btn" onClick={() => setStory(i)}>{inner}</button> : <div className="dcard__btn">{inner}</div>}
            </li>
          );
        })}
      </ol>

      {sp && story !== null && (
        <div className="storywrap">
          <button className="glass-btn glass-btn--dark storywrap__back" onClick={() => setStory(null)} aria-label={tr('Terug naar de dagen')}><ChevronLeft size={22} strokeWidth={2} /></button>
          <Story key={story} post={sp} day={story + 1} date={TRIP_DAYS[story]} onClose={() => setStory(null)}
            onPrevDay={pos > 0 ? () => setStory(daysWithPost[pos - 1]) : undefined}
            onNextDay={pos >= 0 && pos < daysWithPost.length - 1 ? () => setStory(daysWithPost[pos + 1]) : undefined} />
        </div>
      )}
    </div>
  );
}
