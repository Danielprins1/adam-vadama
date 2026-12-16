/**
 * Conceptrooster (Adam_vAdama.pdf, p. 9-11). Teksten letterlijk overgenomen.
 * `label` is de tijdsaanduiding zoals in het rooster; `start`/`end` alleen
 * waar een exacte kloktijd bekend is (alleen dan tekenen we een duur).
 */
export type IconKey =
  | 'sunrise' | 'work' | 'meal' | 'group' | 'trip' | 'plane' | 'party' | 'sparkles' | 'free' | 'walk' | 'flag' | 'star'
  | 'bus' | 'sleep' | 'waves' | 'palette' | 'landmark' | 'mountain' | 'sunset' | 'flame' | 'bed' | 'compass';

export type AgendaItem = { label: string; title: string; icon: IconKey; start?: string; end?: string };
export type AgendaDay = { date: string; title: string; items: AgendaItem[]; note?: string; festive?: 'oud' | 'nieuw' };


export const AGENDA: AgendaDay[] = [
  { date: '2026-12-27', title: 'Aankomst', items: [
    { label: '08:30', start: '08:30', title: 'Verzamelen bij de check-in van El Al', icon: 'group' },
    { label: '11:15', start: '11:15', title: 'Vertrek naar Israël (LY338)', icon: 'plane' },
    { label: '17:00', start: '17:00', title: 'Landing op Ben Gurion', icon: 'plane' },
    { label: '18:00', start: '18:00', title: 'Bus naar Chatzeva, avondeten in de bus', icon: 'bus' },
    { label: '21:30', start: '21:30', title: 'Aankomst in Chatzeva', icon: 'bed' },
  ] },
  { date: '2026-12-28', title: 'Kennismaking met de Arava', items: [
    { label: '09:00-10:00', start: '09:00', end: '10:00', title: 'Ontbijt', icon: 'meal' },
    { label: '10:00-11:00', start: '10:00', end: '11:00', title: 'Vredesroute en uitkijkpunt', icon: 'walk' },
    { label: '11:00-11:30', start: '11:00', end: '11:30', title: 'Rondleiding door de kassen', icon: 'work' },
    { label: '11:45-13:00', start: '11:45', end: '13:00', title: 'Onderzoekscentrum Arava', icon: 'landmark' },
    { label: '13:00-13:30', start: '13:00', end: '13:30', title: 'Woestijntuin', icon: 'compass' },
    { label: '13:30-14:30', start: '13:30', end: '14:30', title: 'Bezoekerscentrum en lunch', icon: 'meal' },
    { label: '15:00-15:30', start: '15:00', end: '15:30', title: 'Rondleiding in Sapir', icon: 'landmark' },
    { label: '16:00-18:00', start: '16:00', end: '18:00', title: 'Vrije tijd', icon: 'free' },
    { label: '18:00-19:00', start: '18:00', end: '19:00', title: 'Kennismaking met de leerlingen', icon: 'group' },
    { label: '19:00', start: '19:00', title: 'Avondeten', icon: 'meal' },
    { label: '20:00', start: '20:00', title: 'Peula', icon: 'flame' },
  ] },
  { date: '2026-12-29', title: 'Dode Zee', items: [
    { label: '05:00-11:30', start: '05:00', end: '11:30', title: 'Landbouwwerk', icon: 'work' },
    { label: '11:30-12:30', start: '11:30', end: '12:30', title: 'Lunch', icon: 'meal' },
    { label: '13:00-17:30', start: '13:00', end: '17:30', title: 'Dode Zee', icon: 'waves' },
    { label: '18:00', start: '18:00', title: 'Sport', icon: 'walk' },
    { label: '19:00', start: '19:00', title: 'Avondeten', icon: 'meal' },
    { label: '20:00', start: '20:00', title: 'Israëlische volksdansen', icon: 'party' },
  ] },
  { date: '2026-12-30', title: 'Woestijntour', items: [
    { label: '05:00-11:30', start: '05:00', end: '11:30', title: 'Landbouwwerk', icon: 'work' },
    { label: '11:30-12:30', start: '11:30', end: '12:30', title: 'Lunch', icon: 'meal' },
    { label: '14:00', start: '14:00', title: 'Vertrek naar Tzofar', icon: 'bus' },
    { label: '14:30', start: '14:30', title: 'EZRaider-tour door de woestijn en zonsondergang', icon: 'sunset' },
    { label: '18:00', start: '18:00', title: 'Fitnesstraining', icon: 'walk' },
    { label: '19:00', start: '19:00', title: 'Avondeten', icon: 'meal' },
    { label: '20:00', start: '20:00', title: 'Peula', icon: 'flame' },
  ] },
  { date: '2026-12-31', title: 'Oud en nieuw', festive: 'oud', items: [
    { label: '05:00-11:30', start: '05:00', end: '11:30', title: 'Landbouwwerk', icon: 'work' },
    { label: '11:30-12:30', start: '11:30', end: '12:30', title: 'Lunch en rust', icon: 'meal' },
    { label: '14:00', start: '14:00', title: 'Vuur maken en pitabroodjes bakken', icon: 'flame' },
    { label: '19:00', start: '19:00', title: 'Avondeten', icon: 'meal' },
    { label: '20:00', start: '20:00', title: 'Poike maken boven open vuur', icon: 'flame' },
    { label: '21:00', start: '21:00', title: 'Sterrenkijken', icon: 'star' },
    { label: '22:30', start: '22:30', title: 'Samen poike eten', icon: 'meal' },
    { label: '00:00', start: '00:00', title: 'Nieuwjaar!', icon: 'party' },
  ] },
  { date: '2027-01-01', title: 'Masada en Jeruzalem', festive: 'nieuw', items: [
    { label: 'Zeer vroeg', title: 'Vertrek naar Masada', icon: 'bus' },
    { label: 'Zonsopkomst', title: 'Beklimming van Masada', icon: 'mountain' },
    { label: 'Daarna', title: 'Ontbijt en naar Jeruzalem', icon: 'meal' },
    { label: '11:00', start: '11:00', title: 'Israel Museum', icon: 'landmark' },
    { label: 'Middag', title: 'Lunch en vrije tijd op de Machane Yehuda-markt', icon: 'meal' },
    { label: '15:15', start: '15:15', title: 'Inchecken in het hotel', icon: 'bed' },
    { label: '16:15', start: '16:15', title: 'Naar de Oude Stad', icon: 'walk' },
    { label: 'Avond', title: 'Kabalat Shabbat bij de Kotel', icon: 'flame' },
    { label: 'Avond', title: 'Avondeten in het hotel', icon: 'meal' },
  ] },
  { date: '2027-01-02', title: 'Jeruzalem', items: [
    { label: '11:00', start: '11:00', title: 'Wandeling door de Oude Stad', icon: 'walk' },
    { label: 'Middag', title: 'Lunch', icon: 'meal' },
    { label: 'Middag', title: 'Tower of David', icon: 'landmark' },
    { label: '15:30', start: '15:30', title: 'Ontmoeting met de gastfamilie', icon: 'group' },
    { label: '16:15', start: '16:15', title: 'Zonsondergang en Havdalah', icon: 'sunset' },
    { label: 'Avond', title: 'Avondeten', icon: 'meal' },
    { label: 'Avond', title: 'Afsluiting en inpakken', icon: 'flag' },
  ] },
  { date: '2027-01-03', title: 'Terugreis', items: [
    { label: '02:00', start: '02:00', title: 'Vertrek naar het vliegveld', icon: 'bus' },
    { label: 'Vroeg', title: 'Vlucht naar Amsterdam (LY337)', icon: 'plane' },
    { label: '10:15', start: '10:15', title: 'Landing in Amsterdam', icon: 'plane' },
  ] },
];
