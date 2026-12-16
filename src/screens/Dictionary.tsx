import { useMemo, useRef, useState } from 'react';
import { Search, Heart, ChevronLeft, ChevronRight, RotateCw, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, WORDS, searchWords, type Word } from '../data/words';
import { PageHeader } from '../components/PageHeader';
import { go } from '../lib/router';
import { useStored } from '../lib/storage';
import { tr, getLocale } from '../i18n';

function useFavs() {
  const [favs, setFavs] = useStored<string[]>('adama.favorieten.v1', []);
  const toggle = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  return { favs, toggle };
}

const meaning = (w: Word) => (getLocale() === 'en' ? w.en : w.nl);

function WordRow({ w, fav, onFav }: { w: Word; fav: boolean; onFav: () => void }) {
  return (
    <li className="wrow">
      <span className="wrow__he he" lang="he" dir="rtl">{w.he}</span>
      <span className="wrow__main"><strong>{w.ph}</strong><span className="muted">{meaning(w)}</span></span>
      <button className={`icon-btn fav ${fav ? 'is-on' : ''}`} onClick={onFav} aria-pressed={fav} aria-label={`${w.ph}: ${tr('Favoriet')}`}>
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
      <header className="pagehead">
        <p className="eyebrow he-eyebrow"><span lang="he" dir="rtl">מילון</span> · {tr('Hebreeuws')}</p>
        <h1 className="h1">{tr('Woordenboek')}</h1>
      </header>
      <label className="search glass">
        <Search size={18} strokeWidth={1.75} aria-hidden />
        <span className="sr-only">{tr('Zoek op Hebreeuws, Nederlands of uitspraak')}</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr('Zoek: shalom, water, תודה…')} autoComplete="off" />
      </label>

      {q.trim() ? (
        <section aria-live="polite" aria-label="Zoekresultaten">
          {hits.length ? <ul className="wlist">{hits.map((w) => <WordRow key={w.id} w={w} fav={favs.includes(w.id)} onFav={() => toggle(w.id)} />)}</ul>
            : <p className="empty">{tr('Geen woorden gevonden voor “{q}”.', { q })}</p>}
        </section>
      ) : (
        <>
          <ul className="cats">
            {CATEGORIES.map((c, i) => {
              const n = WORDS.filter((w) => w.cat === c.id).length;
              return (
                <li key={c.id} className={`cat cat--${i}`}>
                  <a href={`#woorden-${c.id}`} onClick={(e) => { e.preventDefault(); go(`woorden-${c.id}`); }}>
                    <span className="cat__he he" lang="he" dir="rtl" aria-hidden>{c.he}</span>
                    <span className="cat__title">{tr(c.title)}</span>
                    <span className="cat__n muted small">{n} {n === 1 ? tr('kaart') : tr('kaarten')}</span>
                    <ArrowUpRight className="cat__go" size={18} strokeWidth={1.75} aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="challenge"><strong>{tr('Hebrew challenge')}</strong> {tr('Gebruik elke dag minstens één nieuw woord tegen iemand in Israël.')}</p>
          <section className="sec" aria-labelledby="fav-t">
            <h2 id="fav-t" className="h3">{tr('Favorieten')}</h2>
            {favWords.length ? <ul className="wlist">{favWords.map((w) => <WordRow key={w.id} w={w} fav onFav={() => toggle(w.id)} />)}</ul>
              : <p className="empty">{tr('Tik op het hartje bij een woord om het hier te bewaren (alleen op dit apparaat).')}</p>}
          </section>
        </>
      )}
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
      <PageHeader title={tr(c.title)} parent="woordenboek" eyebrow={tr('Flashcards')} />
      <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={words.length} aria-valuenow={i + 1} aria-label={tr('Voortgang')}>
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
        <button className={`fc ${flip ? 'is-flipped' : ''}`} onClick={() => setFlip((f) => !f)} aria-label={flip ? `${tr('Betekenis')}: ${meaning(w)}. ${tr('Tik om te draaien')}.` : `${w.he}, ${tr('uitspraak')} ${w.ph}. ${tr('Tik om te draaien')}.`}>
          <span className="fc__face fc__front" aria-hidden={flip}>
            <span className={`fc__he he ${w.he.length > 9 ? "fc__he--long" : w.he.length > 5 ? "fc__he--mid" : ""}`} lang="he" dir="rtl">{w.he}</span>
            <span className="fc__ph">{w.ph}</span>
            <span className="fc__hint muted small"><RotateCw size={14} strokeWidth={1.75} aria-hidden /> {tr('Tik om te draaien')}</span>
          </span>
          <span className="fc__face fc__back" aria-hidden={!flip}>
            <span className="eyebrow">{tr('Betekenis')}</span>
            <span className="fc__nl">{meaning(w)}</span>
            {w.note && <span className="fc__note">{tr(w.note)}</span>}
            <span className="fc__mini he" lang="he" dir="rtl">{w.he} · <span dir="ltr">{w.ph}</span></span>
          </span>
        </button>
      </div>

      <div className="fc-ctrl glass">
        <button className="icon-btn icon-btn--lg" onClick={() => to(i - 1)} disabled={i === 0} aria-label={tr('Vorige kaart')}><ChevronLeft size={22} strokeWidth={1.75} /></button>
        <button className="btn btn--ghost" onClick={() => setFlip((f) => !f)}><RotateCw size={18} strokeWidth={1.75} aria-hidden /> {tr('Draai')}</button>
        <button className={`icon-btn icon-btn--lg fav ${favs.includes(w.id) ? 'is-on' : ''}`} onClick={() => toggle(w.id)} aria-pressed={favs.includes(w.id)} aria-label={tr('Favoriet')}><Heart size={20} strokeWidth={1.75} /></button>
        <button className="icon-btn icon-btn--lg" onClick={() => to(i + 1)} disabled={i === words.length - 1} aria-label={tr('Volgende kaart')}><ChevronRight size={22} strokeWidth={1.75} /></button>
      </div>
    </div>
  );
}
