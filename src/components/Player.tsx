import { createContext, useContext, useEffect, useState } from 'react';
import { Play, Disc3 } from 'lucide-react';
import { music, type Track } from '../data/music';
import { go } from '../lib/router';
import { LOGO_PATHS } from '../assets/logo';
import { useToast } from './Toast';

type Ctx = { tracks: Track[]; current: Track | null; setCurrent: (id: string) => void; play: () => void; shuffle: () => string | null };
const PlayerCtx = createContext<Ctx>({ tracks: [], current: null, setCurrent: () => {}, play: () => {}, shuffle: () => null });
export const usePlayer = () => useContext(PlayerCtx);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [cur, setCur] = useState<string | null>(null);
  const toast = useToast();
  useEffect(() => { music.list().then(setTracks); }, []);
  const current = tracks.find((t) => t.id === cur) ?? null;
  const play = async () => {
    if (!music.canPlay) { toast('Afspelen is nog niet gekoppeld — dit is een demo'); return; }
    if (current) await music.play(current.id);
  };
  const shuffle = () => {
    const pool = tracks.filter((t) => t.recommended && t.id !== cur);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? tracks[0];
    if (pick) setCur(pick.id);
    return pick?.id ?? null;
  };
  return <PlayerCtx.Provider value={{ tracks, current, setCurrent: setCur, play, shuffle }}>{children}</PlayerCtx.Provider>;
}

/** Placeholder cover art built from the logo's own leaf shapes. */
export function Cover({ t, size }: { t: Track; size?: number }) {
  const { bg, fg, shape } = t.cover;
  return (
    <svg className="cover" viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`Hoes van ${t.title} (placeholder)`}>
      <rect width="100" height="100" fill={bg} />
      {shape === 'drop' && <path d={LOGO_PATHS.drop} fill={fg} transform="translate(-89.7 -80.1) scale(0.62)" opacity="0.95" />}
      {shape === 'leaf' && <path d={LOGO_PATHS.leafUL} fill={fg} transform="translate(-115.8 -226.4) scale(0.9)" opacity="0.9" />}
      {shape === 'pair' && (<g fill={fg} transform="translate(-75 -170) scale(0.5)"><path d={LOGO_PATHS.leafLL} /><path d={LOGO_PATHS.leafLR} /></g>)}
      <text x="8" y="92" fill={fg} fontSize="11" fontWeight="650" letterSpacing="-0.3">{t.title}</text>
    </svg>
  );
}

export function MiniPlayer() {
  const { current, play } = usePlayer();
  if (!current) return null;
  return (
    <div className="mini glass" role="region" aria-label="Mini-speler">
      <button className="mini__open" onClick={() => go('nu-speelt')} aria-label={`Open ${current.title}`}>
        <Cover t={current} size={40} />
        <span className="mini__txt"><strong>{current.title}</strong><span className="muted small">{current.artist ?? 'Artiest volgt'} · demo</span></span>
      </button>
      <button className="icon-btn" onClick={() => go('vinyl')} aria-label="Vinyl-modus"><Disc3 size={20} strokeWidth={1.75} /></button>
      <button className="icon-btn mini__play" onClick={play} aria-label="Afspelen (nog niet gekoppeld)"><Play size={18} strokeWidth={2} /></button>
    </div>
  );
}
