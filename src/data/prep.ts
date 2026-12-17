import type { PhotoKey } from './photos';

export type PackItem = { id: string; label: string; note?: string };
export type PackCategory = { id: string; title: string; items: PackItem[] };

export const LUGGAGE = { kg: 23, text: 'Je mag één grote koffer van 23 kg meenemen.' };

export const PACKING: PackCategory[] = [
  { id: 'tassen', title: 'Koffer en rugzak', items: [
    { id: 'koffer', label: 'Grote koffer (max. 23 kg)' },
    { id: 'rugzak', label: 'Rugzak voor ontbijt en benodigdheden' },
    { id: 'bidon', label: 'Bidon / waterfles' },
  ] },
  { id: 'kleding', title: 'Kleding', items: [
    { id: 'shirts', label: 'T-shirts' },
    { id: 'truien', label: 'Truien en hoodies' },
    { id: 'vest', label: 'Vest of jas', note: 'Het verschil tussen dag en nacht is groot in de Arava' },
    { id: 'broeken', label: 'Lange broeken, liefst geen jeans' },
    { id: 'vies', label: 'Kleding die vies mag worden' },
    { id: 'ondergoed', label: 'Ondergoed en sokken' },
    { id: 'sportkleding', label: 'Sportkleding' },
    { id: 'zwem', label: 'Zwemkleding' },
    { id: 'shabbat', label: 'Shabbat-kleding (net)' },
    { id: 'kippah', label: 'Kippah (voor de jongens)' },
  ] },
  { id: 'schoenen', title: 'Schoenen', items: [
    { id: 'sport', label: 'Sportschoenen' },
    { id: 'werk', label: 'Stevige, gesloten werkschoenen' },
  ] },
  { id: 'verzorging', title: 'Verzorging', items: [
    { id: 'toilet', label: 'Toiletartikelen' },
    { id: 'douche', label: 'Douchegel en shampoo', note: 'Niet aanwezig op de moshav' },
    { id: 'zonnebrand', label: 'Zonnebrand' },
    { id: 'zonnebril', label: 'Zonnebril' },
    { id: 'lenzen', label: 'Lenzen of bril' },
    { id: 'medicijnen', label: 'Medicijnen' },
  ] },
  { id: 'overig', title: 'Overig', items: [
    { id: 'oplader', label: 'Oplader' },
    { id: 'snack', label: 'Favoriete Nederlandse snack' },
  ] },
];

export const PRACTICAL = [
  'Je mag één grote koffer van 23 kg meenemen',
  'Wassen is mogelijk',
  'Werkmateriaal wordt verstrekt',
  'Laat dure kleding thuis',
];

export const FORMS = [
  { id: 'registratie', title: 'Registratie', body: 'Aanmelding voor de reis.' },
  { id: 'beeld', title: 'Foto- en videotoestemming', body: 'Toestemming voor het gebruik van foto’s en video.' },
];

export const FLIGHTS = {
  gather: { time: '08:30', where: 'Bij de check-in van El Al', date: '2026-12-27' },
  out: { no: 'LY338', from: 'AMS', to: 'TLV', date: '2026-12-27', dep: '11:15', arr: '17:00' as string | null },
  back: { no: 'LY337', from: 'TLV', to: 'AMS', date: '2027-01-03', dep: null as string | null, arr: '10:15' },
};

export const PREP_CARDS: { route: 'vluchten' | 'paklijst' | 'slaapplekken'; title: string; sub: string; photo: PhotoKey }[] = [
  { route: 'paklijst', title: 'Paklijst', sub: 'Max. 23 kg · vink af wat je hebt', photo: 'verrekijkers' },
  { route: 'vluchten', title: 'Vluchtgegevens', sub: 'LY338 · 27 dec · 11:15', photo: 'oase' },
  { route: 'slaapplekken', title: 'Slaapplekken', sub: 'Arava en Jeruzalem', photo: 'krater' },
];

export const STAYS = [
  { id: 'arava', name: 'Desert Trails', place: 'Hazeva, Arava', from: '2026-12-27', to: '2027-01-01', address: 'Meshek 85, Hazeva', phone: '+972 3-500-4266', web: 'https://shvilimbamidbar.co.il', maps: 'https://maps.app.goo.gl/861JHyoXTCmrWUYCA?g_st=iwb' },
  { id: 'jeruzalem', name: 'Prima Royale Hotel', place: 'Jeruzalem', from: '2027-01-01', to: '2027-01-03', address: 'Mendele Mokher Sfarim St 3, Jeruzalem', phone: '+972 2-560-7111', web: 'https://prima.co.il', maps: 'https://maps.app.goo.gl/gJmMM4gk2sp2zJTb9?g_st=iwb' },
];
