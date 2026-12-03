/**
 * Conceptrooster (Adam_vAdama.pdf, p. 9–11). Teksten letterlijk overgenomen.
 * `label` is de tijdsaanduiding zoals in het rooster; `start`/`end` alleen
 * waar een exacte kloktijd bekend is (alleen dan tekenen we een duur).
 */
export type IconKey =
  | 'sunrise' | 'work' | 'meal' | 'group' | 'trip' | 'plane' | 'party' | 'sparkles' | 'free' | 'walk' | 'flag' | 'star'
  | 'bus' | 'sleep' | 'waves' | 'palette' | 'landmark' | 'mountain' | 'sunset' | 'flame' | 'bed' | 'compass';

export type AgendaItem = { label: string; title: string; icon: IconKey; start?: string; end?: string };
export type AgendaDay = { date: string; title: string; items: AgendaItem[]; note?: string; festive?: 'oud' | 'nieuw' };

export const AGENDA_STATUS = 'Conceptrooster';

export const AGENDA: AgendaDay[] = [
  { date: '2026-12-27', title: 'Heenreis', items: [
    { label: 'NTB', title: 'Vertrek Nederland', icon: 'plane' },
    { label: '~21:00', title: 'Aankomst Israël', icon: 'plane' },
    { label: 'Aansluitend', title: 'Transfer naar de kibboets in de Arava; kamers verdelen en zo snel mogelijk slapen', icon: 'bus' },
  ] },
  { date: '2026-12-28', title: 'Oriëntatie', items: [
    { label: 'Ochtend', title: 'Uitslapen en ontbijt', icon: 'meal' },
    { label: 'Ochtend', title: 'Oriëntatieprogramma: locatie, weekplanning en omgeving ontdekken', icon: 'compass' },
    { label: 'Voor lunch', title: 'Programmablok / peula', icon: 'group' },
    { label: '13:00', start: '13:00', title: 'Lunch', icon: 'meal' },
    { label: 'Middag', title: 'Korte hike en vrije tijd', icon: 'walk' },
    { label: '19:00', start: '19:00', title: 'Avondeten', icon: 'meal' },
    { label: 'Avond', title: 'Programmablok introductie met de Israelische chanichiem (eventueel kampvuur)', icon: 'flame' },
    { label: 'NTB', title: 'Naar de kamers en slapen', icon: 'sleep' },
  ], note: 'Maaltijden op het grasveld voor de eetzaal. Idee voor peula: De Slimste Mens over Israël, taal en geografie.' },
  { date: '2026-12-29', title: 'Jeeptour', items: [
    { label: '05:00', start: '05:00', title: 'Opstaan; ontbijt en voorbereiding', icon: 'sunrise' },
    { label: 'Ochtend – 12:00', title: 'Werken op de kibboets (groep 1 en 2; o.a. paprika’s plukken)', icon: 'work' },
    { label: '12:00', start: '12:00', title: 'Lunch', icon: 'meal' },
    { label: '15:00-17:00', start: '15:00', end: '17:00', title: 'Jeeptour (duur circa 2 uur; vertrektijd NTB)', icon: 'trip' },
    { label: 'Na jeeptour', title: 'Vrije tijd / rustmoment; electives met Israëlische chanichiem', icon: 'free' },
    { label: '18:30', start: '18:30', title: 'Avondeten', icon: 'meal' },
    { label: 'Na eten', title: 'Vrije tijd en kort programmablok', icon: 'group' },
    { label: '20:00', start: '20:00', title: 'Naar de kamers; zo snel mogelijk slapen', icon: 'sleep' },
  ] },
  { date: '2026-12-30', title: 'Dode Zee', items: [
    { label: '05:00', start: '05:00', title: 'Opstaan; ontbijt en voorbereiding', icon: 'sunrise' },
    { label: 'Ochtend – 12:00', title: 'Werken op de kibboets', icon: 'work' },
    { label: '12:00', start: '12:00', title: 'Lunch', icon: 'meal' },
    { label: 'Middag', title: 'Bezoek Dode Zee; transfer en duur NTB', icon: 'waves' },
    { label: 'Na terugkomst', title: 'Vrije tijd / gezamenlijk programmablok indien haalbaar', icon: 'free' },
    { label: '18:30', start: '18:30', title: 'Avondeten (afhankelijk van terugkomst)', icon: 'meal' },
    { label: 'Na eten', title: 'Vrije tijd en kort programmablok', icon: 'group' },
    { label: '20:00', start: '20:00', title: 'Naar de kamers; slapen (streeftijd)', icon: 'sleep' },
  ] },
  { date: '2026-12-31', title: 'Oud en nieuw', festive: 'oud', items: [
    { label: '05:00', start: '05:00', title: 'Opstaan; ontbijt en voorbereiding', icon: 'sunrise' },
    { label: 'Ochtend – 12:00', title: 'Werken op de kibboets', icon: 'work' },
    { label: '12:00', start: '12:00', title: 'Lunch', icon: 'meal' },
    { label: 'Middag', title: 'Arts & crafts-workshop; gezamenlijk programmablok', icon: 'palette' },
    { label: '18:30', start: '18:30', title: 'Avondeten', icon: 'meal' },
    { label: 'Avond', title: 'Nederlandse chanichiem organiseren een nieuwjaarsactiviteit voor de Israëlische groep', icon: 'party' },
    { label: 'Avond', title: 'Stargazing en goede voornemens', icon: 'star' },
    { label: 'Avond', title: 'Gezamenlijke sikkum (inhoud NTB)', icon: 'group' },
    { label: 'NTB', title: 'Slapen; rekening houden met vroeg vertrek', icon: 'sleep' },
  ], note: 'Lampionnen waren een idee; kies bij voorkeur LED-lampionnen op de grond vanwege brandgevaar en afval in de woestijn.' },
  { date: '2027-01-01', title: 'Masada en Jeruzalem', festive: 'nieuw', items: [
    { label: 'Zeer vroeg / NTB', title: 'Vertrek kibboets met bagage richting Masada', icon: 'bus' },
    { label: 'Voor zonsopkomst', title: 'Beklimming Masada; op de top bij zonsopkomst', icon: 'mountain' },
    { label: 'Na afloop', title: 'Ontbijt en transfer naar Jeruzalem', icon: 'meal' },
    { label: '11:00', start: '11:00', title: 'Aankomst Israel Museum: model van Jeruzalem van 2000 jaar geleden; afdeling Jewish Life met synagogen uit Suriname, India en Italië. Snacks verzorgen.', icon: 'landmark' },
    { label: '12:30', start: '12:30', title: 'Vertrek Israel Museum', icon: 'bus' },
    { label: 'Middag', title: 'Lunch op Machane Yehuda Market; shoppen en vrije tijd', icon: 'meal' },
    { label: '15:15', start: '15:15', title: 'Inchecken en opfrissen in hotel', icon: 'bed' },
    { label: '16:15', start: '16:15', title: 'Vertrek naar de Oude Stad voor Kabalat Shabbat', icon: 'walk' },
    { label: 'Avond', title: 'Kabalat Shabbat bij de Kotel', icon: 'flame' },
    { label: 'Avond', title: 'Avondeten in hotel', icon: 'meal' },
  ], note: 'Nog vastleggen: toegangstijden, busparkeerplaats, zonsopkomst en haalbaarheid vanaf de kibboets. Shuk op vrijdag vóór sluiting voor sjabbat plannen. Haalbaarheid aankomst museum om 11:00 controleren; beide museumonderdelen vóór 12:30 plannen.' },
  { date: '2027-01-02', title: 'Jeruzalem', items: [
    { label: '11:00 (aankijken met de tijd)', start: '11:00', title: 'Start programma: wandeling door de Oude Stad en Joodse wijk; Cardo, plein met menora, Hurva en Tiferet Yisrael (buitenkant).', icon: 'walk' },
    { label: 'Middag', title: 'Lunch: lunchboxen of lunch in de christelijke wijk, afhankelijk van koosjere mogelijkheden.', icon: 'meal' },
    { label: 'Middag', title: 'Tower of David beklimmen voor uitzicht over de Oude Stad.', icon: 'landmark' },
    { label: '15:30', start: '15:30', title: 'Gastfamilie uitnodigen / ontmoeten', icon: 'group' },
    { label: '16:15', start: '16:15', title: 'Zonsondergang bekijken bij Haas Promenade (Tayelet Talpiot) met de gastfamilie; daarna Havdalah, eventueel Q&A (bevestigen).', icon: 'sunset' },
    { label: 'Avond', title: 'Avondeten; exact moment NTB', icon: 'meal' },
    { label: 'Avond', title: 'Afsluitend programma, bagage inpakken en vroeg slapen', icon: 'flag' },
  ] },
  { date: '2027-01-03', title: 'Terugreis', items: [
    { label: '02:00', start: '02:00', title: 'Beoogd vertrek naar het vliegveld (bevestigen)', icon: 'bus' },
    { label: '~05:00–06:00', title: 'Vlucht naar Nederland (exacte tijd NTB)', icon: 'plane' },
    { label: 'NTB', title: 'Aankomst Nederland', icon: 'plane' },
  ] },
];
