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

// Liedjes worden hier toegevoegd zodra titels, artiesten en rechten bekend zijn.
const TRACKS: Track[] = [];

export class DemoMusicProvider implements MusicProvider {
  readonly id = 'demo';
  readonly canPlay = false;
  readonly label = 'Afspelen nog niet gekoppeld';
  async list() { return TRACKS; }
  async search(q: string) {
    const n = q.trim().toLowerCase();
    return n ? TRACKS.filter((t) => t.title.toLowerCase().includes(n) || (t.artist ?? '').toLowerCase().includes(n)) : TRACKS;
  }
  async play() { throw new Error('not-connected'); }
  async pause() { /* no-op */ }
}

export const music: MusicProvider = new DemoMusicProvider();
