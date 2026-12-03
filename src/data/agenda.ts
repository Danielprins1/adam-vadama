/**
 * FICTIEVE demonstratieplanning (content/agenda.md). Dit is niet de echte
 * logistieke planning. Vervang pas door het echte rooster ná fase 2 (auth +
 * server-side autorisatie); houd het echte rooster buiten de publieke repo.
 */
export type DayPart = 'ochtend' | 'middag' | 'avond' | 'ntb';
export type IconKey = 'sunrise' | 'work' | 'meal' | 'group' | 'trip' | 'plane' | 'party' | 'sparkles' | 'free' | 'walk' | 'flag' | 'star';

export type AgendaItem =
  | { kind: 'moment'; time: string; title: string; icon: IconKey }
  | { kind: 'span'; start: string; end: string; title: string; icon: IconKey }
  | { kind: 'part'; part: DayPart; title: string; icon: IconKey; note?: string };

export type AgendaDay = { date: string; items: AgendaItem[]; festive?: 'oud' | 'nieuw' };

export const AGENDA_STATUS = 'Concept · fictieve demoplanning';

export const AGENDA: AgendaDay[] = [
  { date: '2026-12-27', items: [{ kind: 'part', part: 'ntb', title: 'Heenreis', icon: 'plane', note: 'Tijd volgt' }] },
  { date: '2026-12-28', items: [
    { kind: 'part', part: 'ochtend', title: 'Kennismaking', icon: 'group' },
    { kind: 'moment', time: '13:00', title: 'Lunch', icon: 'meal' },
    { kind: 'part', part: 'middag', title: 'Groepsactiviteit', icon: 'group' },
  ] },
  { date: '2026-12-29', items: [
    { kind: 'moment', time: '05:00', title: 'Boker Tov!', icon: 'sunrise' },
    { kind: 'span', start: '06:00', end: '11:00', title: 'Voorbeeld werkblok', icon: 'work' },
    { kind: 'moment', time: '12:00', title: 'Lunch', icon: 'meal' },
    { kind: 'span', start: '15:00', end: '17:00', title: 'Voorbeeldactiviteit', icon: 'star' },
    { kind: 'moment', time: '18:30', title: 'Avondeten', icon: 'meal' },
  ] },
  { date: '2026-12-30', items: [
    { kind: 'part', part: 'ochtend', title: 'Groepsprogramma', icon: 'group' },
    { kind: 'part', part: 'middag', title: 'Uitstapje', icon: 'trip' },
  ] },
  { date: '2026-12-31', festive: 'oud', items: [
    { kind: 'part', part: 'ochtend', title: 'Activiteit', icon: 'star' },
    { kind: 'part', part: 'avond', title: 'Oud en nieuw', icon: 'party' },
  ] },
  { date: '2027-01-01', festive: 'nieuw', items: [
    { kind: 'part', part: 'ochtend', title: 'Nieuwjaarsprogramma', icon: 'sparkles' },
    { kind: 'part', part: 'middag', title: 'Vrije tijd', icon: 'free' },
  ] },
  { date: '2027-01-02', items: [
    { kind: 'part', part: 'ochtend', title: 'Wandeling', icon: 'walk' },
    { kind: 'part', part: 'avond', title: 'Afsluiting', icon: 'flag' },
  ] },
  { date: '2027-01-03', items: [{ kind: 'part', part: 'ntb', title: 'Terugreis', icon: 'plane', note: 'Tijd volgt' }] },
];

export const PART_LABEL: Record<DayPart, string> = { ochtend: 'Ochtend', middag: 'Middag', avond: 'Avond', ntb: 'NTB' };
