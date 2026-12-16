/**
 * Placeholder imagery. These are self-rendered landscape illustrations made for
 * the demo (no rights issues, no people). Replace with licensed photography by
 * swapping the files in src/assets/photos - keep the same keys.
 */
import aravaS from '../assets/photos/arava-dawn-800.webp';
import aravaL from '../assets/photos/arava-dawn-1600.webp';
import nachtS from '../assets/photos/nacht-800.webp';
import nachtL from '../assets/photos/nacht-1600.webp';
import veldenS from '../assets/photos/velden-800.webp';
import veldenL from '../assets/photos/velden-1600.webp';
import ruinesF from '../assets/photos/ruines.webp';
import oaseF from '../assets/photos/oase.webp';
import verrekijkersF from '../assets/photos/verrekijkers.webp';

export type Photo = { s: string; l: string; alt: string; tone: string };

export const PHOTOS = {
  arava: { s: aravaS, l: aravaL, alt: 'Woestijnbergen bij zonsopgang', tone: '#c98a6c' },
  oase: { s: oaseF, l: oaseF, alt: 'Oude, kronkelende boom in de oase', tone: '#8a8a52' },
  nacht: { s: nachtS, l: nachtL, alt: 'Sterrenhemel boven de bergen', tone: '#1d2440' },
  velden: { s: veldenS, l: veldenL, alt: 'Groene akkers met bergen aan de horizon', tone: '#4f7a36' },
  verrekijkers: { s: verrekijkersF, l: verrekijkersF, alt: 'Kinderen met verrekijkers in een woestijndal', tone: '#c9a27c' },
  ruines: { s: ruinesF, l: ruinesF, alt: 'Oude stenen ruïnes in de woestijn', tone: '#b98f66' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;
export const srcSet = (p: Photo) => `${p.s} 800w, ${p.l} 1600w`;
