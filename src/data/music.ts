/**
 * Muziek-provider-interface. Fase 1: DemoMusicProvider zonder echte playback,
 * zonder auth en zonder songteksten. Later: SpotifyProvider via OAuth PKCE en
 * Web Playback SDK (alleen Premium; check actuele app-toegang en
 * platformvoorwaarden). Nooit API-secrets in de frontend, geen scraping, geen
 * ongeautoriseerde audio, alleen gelicentieerde songteksten.
 */
export type Lyrics = { he: string[]; ph: string[]; nl?: string[]; synced: false };
export type Track = {
  id: string;
  title: string;
  artist: string | null;
  cover: { bg: string; fg: string; shape: 'drop' | 'leaf' | 'pair' };
  spotifyUrl: string | null;
  lyrics: Lyrics | null;
  recommended: boolean;
};

export interface MusicProvider {
  readonly id: string;
  readonly canPlay: boolean;
  readonly label: string;
  list(): Promise<Track[]>;
  search(q: string): Promise<Track[]>;
  play(trackId: string): Promise<void>;
  pause(): Promise<void>;
}

const TRACKS: Track[] = [
  { id: 'lied-01', title: 'Lied 01', artist: null, cover: { bg: '#02AE6E', fg: '#F2EFE6', shape: 'drop' }, spotifyUrl: null, lyrics: null, recommended: true },
  { id: 'lied-02', title: 'Lied 02', artist: null, cover: { bg: '#C98A6C', fg: '#1B1B19', shape: 'leaf' }, spotifyUrl: null, lyrics: null, recommended: true },
  { id: 'lied-03', title: 'Lied 03', artist: null, cover: { bg: '#1D2440', fg: '#E9C46A', shape: 'pair' }, spotifyUrl: null, lyrics: null, recommended: true },
];

export class DemoMusicProvider implements MusicProvider {
  readonly id = 'demo';
  readonly canPlay = false;
  readonly label = 'Demo — afspelen nog niet gekoppeld';
  async list() { return TRACKS; }
  async search(q: string) {
    const n = q.trim().toLowerCase();
    return n ? TRACKS.filter((t) => t.title.toLowerCase().includes(n) || (t.artist ?? '').toLowerCase().includes(n)) : TRACKS;
  }
  async play() { throw new Error('not-connected'); }
  async pause() { /* no-op */ }
}

export const music: MusicProvider = new DemoMusicProvider();
