/** Nederlands is de standaardtaal. Hebreeuwse culturele termen blijven behouden. */
export const nl = {
  'nav.label': 'Hoofdnavigatie',
  'nav.home': 'Home',
  'nav.agenda': 'Agenda',
  'nav.blog': 'Reisblog',
  'nav.woordenboek': 'Woordenboek',
  'nav.shiron': 'Shiron',
  'common.back': 'Terug',
  'common.close': 'Sluiten',
  'common.demo': 'Demo',
  'common.tbc': 'Nog te bevestigen',
  'common.linkSoon': 'Link volgt',
  'common.notConnected': 'Nog niet gekoppeld in deze demo',
  'splash.skip': 'Overslaan',
  'welcome.title': 'Welkom bij Adam v’Adama',
  'welcome.cta': 'Let’s start',
} as const;
export type MsgKey = keyof typeof nl;
