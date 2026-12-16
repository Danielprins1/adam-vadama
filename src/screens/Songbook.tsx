import { useState } from 'react';
import { ChevronRight, Minus, Plus } from 'lucide-react';
import { SONGS, OTHER } from '../data/songs';
import { PageHeader } from '../components/PageHeader';
import { go } from '../lib/router';
import { useStored } from '../lib/storage';
import { tr } from '../i18n';

export function SongList() {
  return (
    <section className="sec" aria-labelledby="zb-t">
      <h2 id="zb-t" className="h2">{tr('Zangboek')}</h2>
      <ul className="wlist">
        {SONGS.map((s) => (
          <li key={s.id}>
            <a className="songrow" href={`#lied-${s.id}`} onClick={(e) => { e.preventDefault(); go(`lied-${s.id}`); }}>
              <span className="songrow__t"><strong>{s.title}</strong>{s.note && <span className="muted small">{tr(s.note)}</span>}</span>
              <span className="songrow__tags muted small">{[s.ph && tr('uitspraak'), s.nl && (s.nlLabel ? tr(s.nlLabel) : tr('Nederlands')), s.he && 'עברית'].filter(Boolean).join(' · ')}</span>
              <ChevronRight size={18} strokeWidth={1.75} aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <h3 className="h3 other-t">{tr('Ook in het zangboekje')}</h3>
      <p className="muted small">{tr('De tekst van deze liedjes staat in het papieren boekje. Hier kun je ze opzoeken en beluisteren.')}</p>
      <ul className="other">
        {OTHER.map((o) => (
          <li key={o.t}>
            <strong>{o.t}</strong>
            <span className="other__links">
              <a href={`https://www.google.com/search?q=${encodeURIComponent(o.q + ' lyrics')}`} target="_blank" rel="noopener noreferrer">{tr('Tekst')}</a>
              <a href={`https://open.spotify.com/search/${encodeURIComponent(o.q)}`} target="_blank" rel="noopener noreferrer">Spotify</a>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

type Tab = 'ph' | 'nl' | 'he';

export function SongReader({ id }: { id: string }) {
  const song = SONGS.find((s) => s.id === id);
  const tabs: { k: Tab; label: string }[] = song ? [
    ...(song.ph ? [{ k: 'ph' as Tab, label: tr('Uitspraak') }] : []),
    ...(song.nl ? [{ k: 'nl' as Tab, label: tr(song.nlLabel ?? 'Nederlands') }] : []),
    ...(song.he ? [{ k: 'he' as Tab, label: 'עברית' }] : []),
  ] : [];
  const [tab, setTab] = useState<Tab | null>(null);
  const [size, setSize] = useStored<number>('adama.liedgrootte.v1', 1);
  if (!song) return <div className="page page--sub"><PageHeader title={tr('Zangboek')} parent="shiron" eyebrow={tr('Zangboek')} /><p className="empty">{tr('Dit lied bestaat niet.')}</p></div>;
  const active = tab && tabs.some((t) => t.k === tab) ? tab : tabs[0].k;
  const text = song[active] ?? '';
  return (
    <div className="page page--sub page--song">
      <PageHeader title={song.title} parent="shiron" eyebrow={tr('Zangboek')} />
      <div className="songbar">
        {tabs.length > 1 ? (
          <div className="seg" role="tablist" aria-label={tr('Weergave')}>
            {tabs.map((t) => (
              <button key={t.k} role="tab" aria-selected={active === t.k} className={`seg__b ${active === t.k ? 'is-on' : ''}`} onClick={() => setTab(t.k)}>{t.label}</button>
            ))}
          </div>
        ) : <span />}
        <div className="sizer" aria-label={tr('Lettergrootte')}>
          <button className="icon-btn" onClick={() => setSize((s) => Math.max(0, s - 1))} disabled={size === 0} aria-label={tr('Kleiner')}><Minus size={18} strokeWidth={1.75} /></button>
          <button className="icon-btn" onClick={() => setSize((s) => Math.min(3, s + 1))} disabled={size === 3} aria-label={tr('Groter')}><Plus size={18} strokeWidth={1.75} /></button>
        </div>
      </div>
      <div className={`lyrics lyrics--${size} ${active === 'he' ? 'he' : ''}`} lang={active === 'he' ? 'he' : undefined} dir={active === 'he' ? 'rtl' : undefined}>
        {text.split('\n\n').map((v, i) => <p key={i}>{v.split('\n').map((l, j) => <span key={j}>{l}</span>)}</p>)}
      </div>
    </div>
  );
}
