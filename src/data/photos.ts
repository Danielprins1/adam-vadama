/**
 * Placeholder imagery. These are self-rendered landscape illustrations made for
 * the demo (no rights issues, no people). Replace with licensed photography by
 * swapping the files in src/assets/photos — keep the same keys.
 */
import aravaS from '../assets/photos/arava-dawn-800.webp';
import aravaL from '../assets/photos/arava-dawn-1600.webp';
import schemerS from '../assets/photos/woestijn-schemer-800.webp';
import schemerL from '../assets/photos/woestijn-schemer-1600.webp';
import nachtS from '../assets/photos/nacht-800.webp';
import nachtL from '../assets/photos/nacht-1600.webp';
import veldenS from '../assets/photos/velden-800.webp';
import veldenL from '../assets/photos/velden-1600.webp';
import duinenS from '../assets/photos/duinen-800.webp';
import duinenL from '../assets/photos/duinen-1600.webp';
import wadiS from '../assets/photos/wadi-800.webp';
import wadiL from '../assets/photos/wadi-1600.webp';

export type Photo = { s: string; l: string; alt: string; tone: string };

export const PHOTOS = {
  arava: { s: aravaS, l: aravaL, alt: 'Woestijnbergen bij zonsopgang (placeholderbeeld)', tone: '#c98a6c' },
  schemer: { s: schemerS, l: schemerL, alt: 'Bergruggen in de schemering (placeholderbeeld)', tone: '#7a6a8c' },
  nacht: { s: nachtS, l: nachtL, alt: 'Sterrenhemel boven de bergen (placeholderbeeld)', tone: '#1d2440' },
  velden: { s: veldenS, l: veldenL, alt: 'Groene akkers met bergen aan de horizon (placeholderbeeld)', tone: '#4f7a36' },
  duinen: { s: duinenS, l: duinenL, alt: 'Zandduinen in zacht licht (placeholderbeeld)', tone: '#d29f70' },
  wadi: { s: wadiS, l: wadiL, alt: 'Rotsachtig dal in de ochtend (placeholderbeeld)', tone: '#a07a58' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;
export const srcSet = (p: Photo) => `${p.s} 800w, ${p.l} 1600w`;
