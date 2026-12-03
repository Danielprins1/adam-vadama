import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, Images } from 'lucide-react';
import { blogSource, dayStop, type BlogPost, type BlogStop } from '../data/blog';
import { TRIP_DAYS } from '../data/trip';
import { PHOTOS, type PhotoKey } from '../data/photos';
import { Photo } from '../components/Photo';
import { fmtDate } from '../lib/time';
import { useReducedMotion } from '../lib/motion';
import { Hero } from '../components/Expressive';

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

function MapView({ stops, active, onPick }: { stops: BlogStop[]; active: string; onPick: (id: string) => void }) {
  const route = smooth(stops);
  return (
    <figure className="map" aria-label="Schematische kaart met fictieve stops">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="map__svg" aria-hidden>
        <path className="map__land" d="M6 30 C10 10 34 6 52 12 C70 18 92 8 96 28 C99 44 88 52 92 68 C96 86 78 96 58 92 C40 88 30 98 16 88 C2 78 10 62 6 50 Z" />
        <path className="map__land2" d="M22 40 C30 30 46 34 52 44 C58 54 46 66 34 64 C22 62 16 50 22 40 Z" />
        <path className="map__route" d={route} vectorEffect="non-scaling-stroke" />
      </svg>
      {stops.map((s, i) => (
        <button key={s.id} className={`map__stop ${active === s.id ? 'is-on' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}
          onClick={() => onPick(s.id)} aria-pressed={active === s.id} aria-label={`Stop ${i + 1}: ${s.label}`}>
          <span className="map__pin num">{i + 1}</span>
          <span className="map__label">{s.label}</span>
        </button>
      ))}
      <figcaption className="map__cap">Schematisch · fictieve stops · geen live locatie</figcaption>
    </figure>
  );
}

function Lightbox({ photos, start, onClose }: { photos: PhotoKey[]; start: number; onClose: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(start);
  const reduced = useReducedMotion();
  useEffect(() => { dlg.current?.showModal(); rail.current?.children[start]?.scrollIntoView({ inline: 'center', behavior: 'instant' as ScrollBehavior }); }, [start]);
  const to = (n: number) => { const k = Math.max(0, Math.min(photos.length - 1, n)); rail.current?.children[k]?.scrollIntoView({ inline: 'center', behavior: reduced ? 'auto' : 'smooth' }); };
  return (
    <dialog ref={dlg} className="lightbox" onClose={onClose} aria-label="Foto’s"
      onKeyDown={(e) => { if (e.key === 'ArrowRight') to(i + 1); if (e.key === 'ArrowLeft') to(i - 1); }}>
      <div className="lightbox__rail" ref={rail}
        onScroll={(e) => { const el = e.currentTarget; setI(Math.round(el.scrollLeft / el.clientWidth)); }}>
        {photos.map((p, n) => <div key={n} className="lightbox__slide"><Photo k={p} sizes="100vw" eager={n === start} /></div>)}
      </div>
      <div className="lightbox__bar glass">
        <button className="icon-btn" onClick={() => to(i - 1)} disabled={i === 0} aria-label="Vorige foto"><ChevronLeft size={20} strokeWidth={1.75} /></button>
        <span className="num small">{i + 1} / {photos.length}</span>
        <button className="icon-btn" onClick={() => to(i + 1)} disabled={i === photos.length - 1} aria-label="Volgende foto"><ChevronRight size={20} strokeWidth={1.75} /></button>
        <button className="icon-btn" onClick={() => dlg.current?.close()} aria-label="Sluiten"><X size={20} strokeWidth={1.75} /></button>
      </div>
    </dialog>
  );
}

function DayCard({ idx, date, post, onOpen }: { idx: number; date: string; post?: BlogPost; onOpen: (p: PhotoKey[], i: number) => void }) {
  return (
    <article className={`post rv ${post ? '' : 'post--empty'}`} id={`dag-${idx + 1}`} data-day={idx} aria-labelledby={`post-${idx}`}>
      <header className="post__head">
        <span className="post__n num">{String(idx + 1).padStart(2, '0')}</span>
        <div>
          <p className="eyebrow">{fmtDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h2 id={`post-${idx}`} className="h2">{post ? `Dag ${idx + 1} — ${post.title}` : `Dag ${idx + 1}`}</h2>
        </div>
      </header>
      {post ? (
        <>
          <div className="gallery" role="list" aria-label="Foto’s van deze dag">
            {post.photos.map((p, i) => (
              <button key={i} role="listitem" className="gallery__item" onClick={() => onOpen(post.photos, i)} aria-label={`Vergroot foto ${i + 1}: ${PHOTOS[p].alt}`}>
                <Photo k={p} sizes="(min-width: 960px) 360px, 78vw" alt="" />
              </button>
            ))}
          </div>
          <p className="post__body">{post.body}</p>
          <p className="post__by muted small"><Images size={14} strokeWidth={1.75} aria-hidden /> {post.author} · {post.demo ? 'demoverslag' : ''}</p>
        </>
      ) : (
        <p className="post__soon">Verslag volgt</p>
      )}
    </article>
  );
}

export function Blog() {
  const [stops, setStops] = useState<BlogStop[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [activeDay, setActiveDay] = useState(0);
  const [lb, setLb] = useState<{ photos: PhotoKey[]; i: number } | null>(null);
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLDivElement>(null);
  const lock = useRef(0);

  useEffect(() => { blogSource.listStops().then(setStops); blogSource.listPosts().then(setPosts); }, []);

  useEffect(() => {
    const els = listRef.current?.querySelectorAll<HTMLElement>('.post');
    if (!els?.length) return;
    const io = new IntersectionObserver((ents) => {
      if (Date.now() < lock.current) return;
      const vis = ents.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setActiveDay(Number((vis[0].target as HTMLElement).dataset.day));
    }, { rootMargin: '-35% 0px -55% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [posts]);

  const activeStop = dayStop(activeDay);
  const byDate = useMemo(() => new Map(posts.map((p) => [p.date, p])), [posts]);

  const pickStop = (id: string) => {
    const d = TRIP_DAYS.findIndex((_, i) => dayStop(i) === id);
    if (d < 0) return;
    setActiveDay(d);
    lock.current = Date.now() + 900;
    document.getElementById(`dag-${d + 1}`)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="page page--blog">
      <Hero tone="sand" he="יומן מסע" eyebrow="Demo · fictieve inhoud" title="Reisblog">
        <p className="hero__meta">8 dagen · 6 stops · <span className="hero__pill">1 verslag</span></p>
      </Hero>
      <div className="blog overlap">
        <div className="blog__map"><MapView stops={stops} active={activeStop} onPick={pickStop} /></div>
        <div className="blog__list" ref={listRef}>
          {TRIP_DAYS.map((d, i) => <DayCard key={d} idx={i} date={d} post={byDate.get(d)} onOpen={(p, n) => setLb({ photos: p, i: n })} />)}
          <p className="muted small blog__foot">Madrichiem publiceren hier later berichten en foto’s via een beheeromgeving. Reacties volgen in een latere fase.</p>
        </div>
      </div>
      {lb && <Lightbox photos={lb.photos} start={lb.i} onClose={() => setLb(null)} />}
    </div>
  );
}
