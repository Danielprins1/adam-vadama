import type { PhotoKey } from './photos';

/** Content from content/voorbereiding.md. Item texts are kept verbatim. */
export type PackItem = { id: string; label: string };
export type PackCategory = { id: string; title: string; items: PackItem[] };

export const PACKING: PackCategory[] = [
  { id: 'kleding', title: 'Kleding', items: [
    { id: 'lagen', label: 'Kleding in meerdere lagen (temperaturen in de Arava wisselen sterk)' },
    { id: 'hoodies', label: 'Hoodies en vesten met capuchon' },
    { id: 'broeken', label: 'Lange broeken, liefst geen jeans' },
    { id: 'vies', label: 'Comfortabele kleding die vies mag worden' },
  ] },
  { id: 'schoenen', title: 'Schoenen', items: [
    { id: 'sport', label: 'Sportschoenen' },
    { id: 'werk', label: 'Stevige, gesloten werkschoenen' },
  ] },
  { id: 'onderweg', title: 'Tas en fles', items: [
    { id: 'rugzak', label: 'Eenvoudige rugzak voor ontbijt en benodigdheden' },
    { id: 'fles', label: 'Herbruikbare waterfles' },
  ] },
  { id: 'verzorging', title: 'Verzorging', items: [
    { id: 'douche', label: 'Douchegel en shampoo (niet aanwezig)' },
    { id: 'zon', label: 'Zonnebrand' },
  ] },
];

export const PRACTICAL = [
  'Wassen is mogelijk',
  'Werkmateriaal wordt verstrekt',
  'Laat dure kleding en rugzakken thuis',
];

export const FORMS = [
  { id: 'registratie', title: 'Registratie', body: 'Aanmelding voor de reis. De link naar het formulier volgt.' },
  { id: 'beeld', title: 'Foto- en videotoestemming', body: 'Toestemming voor het gebruik van foto’s en video. De link naar het formulier volgt.' },
];

export const PREP_CARDS: { route: 'formulieren' | 'vluchten' | 'paklijst'; title: string; sub: string; photo: PhotoKey }[] = [
  { route: 'formulieren', title: 'Formulieren', sub: 'Links volgen', photo: 'velden' },
  { route: 'vluchten', title: 'Vluchtgegevens', sub: 'Nog te bevestigen', photo: 'schemer' },
  { route: 'paklijst', title: 'Paklijst', sub: 'Vink af wat je hebt', photo: 'duinen' },
];
