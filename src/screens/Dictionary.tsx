import { useMemo, useRef, useState } from 'react';
import { Search, Heart, ChevronLeft, ChevronRight, RotateCw, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, WORDS, searchWords, type Word } from '../data/words';
import { PageHeader } from '../components/PageHeader';
import { go } from '../lib/router';
import { useStored } from '../lib/storage';
import { Hero } from '../components/Expressive';

function useFavs() {
  const [favs, setFavs] = useStored<string[]>('adama.favorieten.v1', []);
  const toggle = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  return { favs, toggle };
}

function WordRow({ w, fav, onFav }: { w: Word; fav: boolean; onFav: () => void }) {
  return (
    <li className="wrow">
      <span className="wrow__he he" lang="he" dir="rtl">{w.he}</span>
      <span className="wrow__main"><strong>{w.ph}</strong><span className="muted">{w.nl}</span></span>
      <button className={`icon-btn fav ${fav ? 'is-on' : ''}`} onClick={onFav} aria-pressed={fav} aria-label={`${w.ph} als favoriet`}>
        <Heart size={18} strokeWidth={1.75} aria-hidden />
      </button>
    </li>
  );
}

export function Dictionary() {
  const [q, setQ] = useState('');
  const { favs, toggle } = useFavs();
  const hits = useMemo(() => searchWords(q), [q]);
  const favWords = WORDS.filter((w) => favs.includes(w.id));

  return (
    <div className="page page--dict">
      <Hero tone="green" he="מילון" eyebrow={<><span lang="he" dir="rtl" className="he">עברית</span> · Hebreeuws</>} title="Woordenboek">
      <label className="search search--hero">
        <Search size={18} strokeWidth={1.75} aria-hidden />
        <span className="sr-only">Zoek op Hebreeuws, Nederlands of uitspraak</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Zoek: shalom, water, תודה…" autoComplete="off" />
      </label>
      </Hero>
      <div className="overlap">

      {q.trim() ? (
        <section aria-live="polite" aria-label="Zoekresultaten">
          {hits.length ? <ul className="wlist">{hits.map((w) => <WordRow key={w.id} w={w} fav={favs.includes(w.id)} onFav={() => toggle(w.id)} />)}</ul>
            : <p className="empty">Geen woorden gevonden voor “{q}”.</p>}
        </section>
      ) : (
        <>
          <ul className="cats">
            {CATEGORIES.map((c, i) => {
              const n = WORDS.filter((w) => w.cat === c.id).length;
              return (
                <li key={c.id} className={`cat cat--${i} rv`} style={{ '--rd': `${i * 70}ms` } as React.CSSProperties}>
                  <a href={`#woorden-${c.id}`} onClick={(e) => { e.preventDefault(); go(`woorden-${c.id}`); }}>
                    <span className="cat__he he" lang="he" dir="rtl" aria-hidden>{c.he}</span>
                    <span className="cat__title">{c.title}</span>
                    <span className="cat__n muted small">{n} {n === 1 ? 'kaart' : 'kaarten'}</span>
                    <ArrowUpRight className="cat__go" size={18} strokeWidth={1.75} aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
          <section className="sec" aria-labelledby="fav-t">
            <h2 id="fav-t" className="h3">Favorieten</h2>
            {favWords.length ? <ul className="wlist">{favWords.map((w) => <WordRow key={w.id} w={w} fav onFav={() => toggle(w.id)} />)}</ul>
              : <p className="empty">Tik op het hartje bij een woord om het hier te bewaren (alleen op dit apparaat).</p>}
          </section>
          <p className="muted small">Spelling en uitspraak worden nog gecontroleerd vóór publicatie.</p>
        </>
      )}
      </div>
    </div>
  );
}

export function Flashcards({ cat }: { cat: string }) {
  const c = CATEGORIES.find((x) => x.id === cat) ?? CATEGORIES[0];
  const words = WORDS.filter((w) => w.cat === c.id);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const { favs, toggle } = useFavs();
  const touch = useRef<{ x: number; y: number } | null>(null);
  const w = words[i];
  const to = (n: number) => { if (n < 0 || n >= words.length) return; setI(n); setFlip(false); };

  return (
    <div className="page page--sub page--cards">
      <PageHeader title={c.title} parent="woordenboek" eyebrow="Flashcards" />
      <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={words.length} aria-valuenow={i + 1} aria-label="Voortgang">
        <span style={{ width: `${((i + 1) / words.length) * 100}%` }} />
      </div>
      <p className="muted small num center">{i + 1} / {words.length}</p>

      <div className="fc-wrap"
        onTouchStart={(e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x, dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) to(i + (dx < 0 ? 1 : -1));
        }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') to(i + 1); if (e.key === 'ArrowLeft') to(i - 1); }}>
        <button className={`fc ${flip ? 'is-flipped' : ''}`} onClick={() => setFlip((f) => !f)} aria-label={flip ? `Betekenis: ${w.nl}. Tik om terug te draaien.` : `${w.he}, uitspraak ${w.ph}. Tik om te draaien.`}>
          <span className="fc__face fc__front" aria-hidden={flip}>
            <span className="fc__he he" lang="he" dir="rtl">{w.he}</span>
            <span className="fc__ph">{w.ph}</span>
            <span className="fc__hint muted small"><RotateCw size={14} strokeWidth={1.75} aria-hidden /> Tik om te draaien</span>
          </span>
          <span className="fc__face fc__back" aria-hidden={!flip}>
            <span className="eyebrow">Betekenis</span>
            <span className="fc__nl">{w.nl}</span>
            {w.note && <span className="fc__note">{w.note}</span>}
            <span className="fc__mini he" lang="he" dir="rtl">{w.he} · <span dir="ltr">{w.ph}</span></span>
          </span>
        </button>
      </div>

      <div className="fc-ctrl">
        <button className="icon-btn icon-btn--lg" onClick={() => to(i - 1)} disabled={i === 0} aria-label="Vorige kaart"><ChevronLeft size={22} strokeWidth={1.75} /></button>
        <button className="btn btn--ghost" onClick={() => setFlip((f) => !f)}><RotateCw size={18} strokeWidth={1.75} aria-hidden /> Draai</button>
        <button className={`icon-btn icon-btn--lg fav ${favs.includes(w.id) ? 'is-on' : ''}`} onClick={() => toggle(w.id)} aria-pressed={favs.includes(w.id)} aria-label="Favoriet"><Heart size={20} strokeWidth={1.75} /></button>
        <button className="icon-btn icon-btn--lg" onClick={() => to(i + 1)} disabled={i === words.length - 1} aria-label="Volgende kaart"><ChevronRight size={22} strokeWidth={1.75} /></button>
      </div>
    </div>
  );
}
