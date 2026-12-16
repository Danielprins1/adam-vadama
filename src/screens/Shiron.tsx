import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, Play, SkipBack, SkipForward, Shuffle, Disc3, ListMusic } from 'lucide-react';
import { music, type Track } from '../data/music';
import { Cover, usePlayer } from '../components/Player';
import { PageHeader } from '../components/PageHeader';
import { go } from '../lib/router';
import { useReducedMotion } from '../lib/motion';

export function Shiron() {
  const { tracks, current, setCurrent } = usePlayer();
  const [q, setQ] = useState('');
  const [res, setRes] = useState<Track[]>([]);
  useEffect(() => { music.search(q).then(setRes); }, [q, tracks]);
  const rec = tracks.filter((t) => t.recommended);
  const open = (id: string) => { setCurrent(id); go('nu-speelt'); };

  return (
    <div className="page page--shiron">
      <header className="pagehead pagehead--row">
        <div>
          <p className="eyebrow"><span lang="he" dir="rtl">שירון</span> · liedjesboek</p>
          <h1 className="h1">Shiron</h1>
        </div>
        {tracks.length > 0 && <button className="btn btn--ghost" onClick={() => go('vinyl')}><Disc3 size={18} strokeWidth={1.75} aria-hidden /> Vinyl-modus</button>}
      </header>
      {tracks.length === 0 ? (
        <div className="soon">
          <Disc3 size={40} strokeWidth={1.5} aria-hidden />
          <h2 className="h2">De liedjes komen eraan</h2>
          <p className="muted">Hier vind je straks de liedjes van de reis, met teksten in het Hebreeuws, fonetisch en in het Nederlands.</p>
        </div>
      ) : (<>
      <label className="search glass">
        <Search size={18} strokeWidth={1.75} aria-hidden />
        <span className="sr-only">Zoek een lied</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Zoek een lied" autoComplete="off" />
      </label>

      {!q.trim() && (
        <section className="sec" aria-labelledby="rec-t">
          <h2 id="rec-t" className="h2">Aanbevolen reisliedjes</h2>
          <ul className="covers">
            {rec.map((t) => (
              <li key={t.id}>
                <button className="covercard" onClick={() => open(t.id)}>
                  <Cover t={t} />
                  <strong>{t.title}</strong>
                  <span className="muted small">{t.artist ?? 'Artiest volgt'}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="sec" aria-labelledby="tl-t">
        <h2 id="tl-t" className="h2">{q.trim() ? 'Resultaten' : 'Alle liedjes'}</h2>
        {res.length ? (
          <ol className="tracks">
            {res.map((t, i) => (
              <li key={t.id}>
                <button className={`track ${current?.id === t.id ? 'is-on' : ''}`} onClick={() => open(t.id)} aria-current={current?.id === t.id ? 'true' : undefined}>
                  <span className="track__n num muted">{i + 1}</span>
                  <Cover t={t} size={44} />
                  <span className="track__txt"><strong>{t.title}</strong><span className="muted small">{t.artist ?? 'Artiest volgt'}</span></span>
                  <span className="muted small num">-:--</span>
                </button>
              </li>
            ))}
          </ol>
        ) : <p className="empty">Geen liedjes gevonden.</p>}
      </section>
      </>)}
    </div>
  );
}

type LyricMode = 'he' | 'ph' | 'nl';
export function NowPlaying() {
  const { tracks, current, setCurrent, play, shuffle } = usePlayer();
  const [mode, setMode] = useState<LyricMode>('he');
  const t = current ?? tracks[0];
  useEffect(() => { if (!current && tracks[0]) setCurrent(tracks[0].id); }, [current, tracks, setCurrent]);
  if (!t) return (
    <div className="page page--sub">
      <PageHeader title="Shiron" parent="shiron" />
      <p className="empty">De liedjes komen eraan.</p>
    </div>
  );
  const idx = tracks.findIndex((x) => x.id === t.id);
  const step = (d: number) => setCurrent(tracks[(idx + d + tracks.length) % tracks.length].id);
  const modes: { k: LyricMode; l: string }[] = [{ k: 'he', l: 'Hebreeuws' }, { k: 'ph', l: 'Fonetisch' }, { k: 'nl', l: 'Nederlands' }];

  return (
    <div className="page page--sub page--np" style={{ '--np': t.cover.bg } as React.CSSProperties}>
      <PageHeader title="Nu geselecteerd" parent="shiron" eyebrow="Shiron" />
      <div className="np">
        <div className="np__art"><Cover t={t} /></div>
        <div className="np__side">
          <div className="np__meta">
            <h2 className="h1">{t.title}</h2>
            <p className="muted">{t.artist ?? 'Artiest volgt'}</p>
          </div>
          <div className="np__bar" aria-disabled="true" aria-label="Voortgang niet beschikbaar zonder afspeelbron">
            <span className="np__track"><span /></span>
            <span className="np__times num muted small"><span>-:--</span><span>Nog niet beschikbaar</span><span>-:--</span></span>
          </div>
          <div className="np__ctrl glass">
            <button className="icon-btn icon-btn--lg" onClick={() => shuffle()} aria-label="Shuffle: kies een willekeurig aanbevolen lied"><Shuffle size={20} strokeWidth={1.75} /></button>
            <button className="icon-btn icon-btn--lg" onClick={() => step(-1)} aria-label="Vorige"><SkipBack size={22} strokeWidth={1.75} /></button>
            <button className="play" onClick={play} aria-label="Afspelen"><Play size={28} strokeWidth={2} /></button>
            <button className="icon-btn icon-btn--lg" onClick={() => step(1)} aria-label="Volgende"><SkipForward size={22} strokeWidth={1.75} /></button>
            <button className="icon-btn icon-btn--lg" onClick={() => go('vinyl')} aria-label="Vinyl-modus"><Disc3 size={20} strokeWidth={1.75} /></button>
          </div>
          {t.spotifyUrl && <a className="btn btn--ghost" href={t.spotifyUrl} target="_blank" rel="noopener noreferrer">Open in Spotify</a>}

          <section className="lyrics" aria-labelledby="ly-t">
            <div className="lyrics__head">
              <h3 id="ly-t" className="h3"><ListMusic size={18} strokeWidth={1.75} aria-hidden /> Songtekst</h3>
              <div className="seg" role="tablist" aria-label="Weergave songtekst">
                {modes.map((m) => (
                  <button key={m.k} role="tab" aria-selected={mode === m.k} className={mode === m.k ? 'is-on' : ''} onClick={() => setMode(m.k)}>{m.l}</button>
                ))}
              </div>
            </div>
            {t.lyrics ? (
              <div className={`lyrics__body ${mode === 'he' ? 'he' : ''}`} lang={mode === 'he' ? 'he' : 'nl'} dir={mode === 'he' ? 'rtl' : 'ltr'}>
                {(mode === 'he' ? t.lyrics.he : mode === 'ph' ? t.lyrics.ph : t.lyrics.nl ?? []).map((l, i) => <p key={i}>{l}</p>)}
              </div>
            ) : (
              <p className="empty">Songtekst volgt zodra de rechten geregeld zijn. Alleen gelicentieerde teksten worden toegevoegd{mode === 'nl' ? '; een Nederlandse vertaling is optioneel' : ''}.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Vinyl mode ---------------- */
type Stage = 'idle' | 'front' | 'out' | 'platter';

export function Vinyl() {
  const { tracks, current, setCurrent, play } = usePlayer();
  const reduced = useReducedMotion();
  const scroller = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>('idle');
  const [instant, setInstant] = useState(false);
  const [sel, setSel] = useState<Track | null>(null);
  const timers = useRef<number[]>([]);
  const list = useMemo(() => [...tracks, ...tracks.map((t) => ({ ...t, id: t.id + '~b' })), ...tracks.map((t) => ({ ...t, id: t.id + '~c' }))], [tracks]);
  // ^ repeat the three placeholders so the stack has depth; real catalogue replaces this.

  // 3D stack: transform each sleeve by its distance from the centre of the scroller.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const upd = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2;
      el.querySelectorAll<HTMLElement>('.vs__item').forEach((it) => {
        const b = it.getBoundingClientRect();
        const d = (b.top + b.height / 2 - mid) / b.height; // in item units
        const a = Math.max(-3.2, Math.min(3.2, d));
        const s = it.firstElementChild as HTMLElement;
        const g = Math.exp(-a * a * 1.6);           // 1 at the centre, → 0 in the stack
        const tilt = 66 - 58 * g;                    // centre ≈8° (upright), stack ≈66° (lying back)
        const push = Math.sign(a) * (1 - g) * 64;    // make room around the centre sleeve
        s.style.transform = `translateY(${push - a * 30}px) translateZ(${-Math.abs(a) * 30 + g * 40}px) rotateX(${tilt}deg) scale(${0.9 + g * 0.12})`;
        s.style.filter = `brightness(${(1 - Math.min(3, Math.abs(a)) * 0.14).toFixed(2)})`;
        s.style.opacity = Math.abs(a) > 3.4 ? '0' : '1';
        it.style.zIndex = String(100 - Math.round(Math.abs(a) * 10));
        it.classList.toggle('is-center', Math.abs(d) < 0.5);
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(upd); };
    // start in the middle of the stack so there are sleeves on both sides
    const mid = el.querySelectorAll<HTMLElement>('.vs__item')[Math.floor(list.length / 2)];
    if (mid) el.scrollTop = mid.offsetTop - el.clientHeight / 2 + mid.offsetHeight / 2;
    upd();
    el.addEventListener('scroll', req, { passive: true });
    addEventListener('resize', req);
    return () => { el.removeEventListener('scroll', req); removeEventListener('resize', req); };
  }, [list]);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const choose = (t: Track) => {
    clear();
    const base = tracks.find((x) => t.id.startsWith(x.id))!;
    setSel(base); setCurrent(base.id);
    if (reduced) { setInstant(true); setStage('platter'); return; }
    setInstant(false); setStage('front');
    timers.current.push(window.setTimeout(() => setStage('out'), 650), window.setTimeout(() => setStage('platter'), 1500));
  };
  const skip = () => { clear(); setInstant(true); setStage('platter'); };
  const backToStack = () => { clear(); setInstant(reduced); setStage('idle'); };
  const doShuffle = () => {
    const pool = tracks.filter((t) => t.recommended && t.id !== current?.id);
    const t = pool[Math.floor(Math.random() * pool.length)] ?? tracks[0];
    if (t) choose(t);
  };
  useEffect(() => clear, []);

  return (
    <div className="page page--vinyl">
      <PageHeader title="Vinyl-modus" parent="shiron" eyebrow="Shiron" tone="dark">
        <button className="glass-btn glass-btn--text" onClick={doShuffle}><Shuffle size={18} strokeWidth={1.75} aria-hidden /> Shuffle</button>
      </PageHeader>

      <div className={`vinyl ${stage !== 'idle' ? 'has-stage' : ''}`}>
        <div className="vs" ref={scroller} aria-label="Hoezen: scroll en kies een plaat" role="list" tabIndex={0}>
          <div className="vs__pad" aria-hidden />
          {list.map((t) => (
            <div className="vs__item" role="listitem" key={t.id}>
              <button className="vs__sleeve" onClick={() => choose(t)} aria-label={`Kies ${t.title}`} tabIndex={t.id.includes('~') ? -1 : 0}>
                <Cover t={t} />
              </button>
            </div>
          ))}
          <div className="vs__pad" aria-hidden />
        </div>
        <p className="vinyl__hint">Scroll door de stapel en kies een plaat</p>

        {sel && stage !== 'idle' && (
          <div className={`stage stage--${stage} ${instant ? 'is-instant' : ''}`} role="region" aria-label={`${sel.title} op de draaitafel`}>
            <div className="tt" aria-hidden>
              <div className="tt__platter" />
              <div className="tt__arm"><span /></div>
            </div>
            <div className="rec" aria-hidden style={{ '--lab': sel.cover.bg } as React.CSSProperties}><span className="rec__label" /></div>
            <div className="stage__sleeve"><Cover t={sel} /></div>
            <div className="stage__info">
              <strong>{sel.title}</strong>
              <span className="small">{sel.artist ?? 'Artiest volgt'} · draait zodra afspelen gekoppeld is</span>
              <div className="stage__btns">
                {stage !== 'platter' && <button className="glass-btn glass-btn--text" onClick={skip}>Animatie overslaan</button>}
                <button className="glass-btn glass-btn--text" onClick={play}><Play size={16} strokeWidth={2} aria-hidden /> Afspelen</button>
                <button className="glass-btn glass-btn--text" onClick={backToStack}>Terug naar stapel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
