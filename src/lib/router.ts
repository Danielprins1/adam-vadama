import { useEffect, useState } from 'react';

/**
 * Minimal hash router. Routes are plain `#name` slugs (no slashes or query
 * strings) so the app also works inside sandboxed previews. Browser back works
 * because every navigation is a real history entry.
 */
export type Route =
  | 'home' | 'formulieren' | 'vluchten' | 'paklijst' | 'slaapplekken' | 'installeren'
  | 'agenda' | 'blog' | 'woordenboek' | 'shiron' | 'vinyl' | 'nu-speelt'
  | `woorden-${string}` | `lied-${string}`;

export const TABS = ['home', 'agenda', 'blog', 'woordenboek', 'shiron'] as const;
export type Tab = (typeof TABS)[number];

const PARENT: Record<string, Tab> = {
  formulieren: 'home', vluchten: 'home', paklijst: 'home', slaapplekken: 'home', installeren: 'home',
  vinyl: 'shiron', 'nu-speelt': 'shiron',
};

export function tabOf(route: string): Tab {
  if ((TABS as readonly string[]).includes(route)) return route as Tab;
  if (route.startsWith('woorden-')) return 'woordenboek';
  if (route.startsWith('lied-')) return 'shiron';
  return PARENT[route] ?? 'home';
}

function read(): Route {
  const h = decodeURIComponent(location.hash.replace(/^#/, ''));
  return (h || 'home') as Route;
}

export function useRoute(): Route {
  const [r, setR] = useState<Route>(read);
  useEffect(() => {
    const on = () => setR(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

export function go(route: Route) {
  if (read() === route) return;
  location.hash = route;
}

/** Back: use history when we navigated inside the app, otherwise the parent tab. */
export function back(fallback: Route) {
  if (history.length > 1 && sessionStorage.getItem('adama.navd') === '1') history.back();
  else location.replace('#' + fallback);
}

try {
  window.addEventListener('hashchange', () => sessionStorage.setItem('adama.navd', '1'));
} catch { /* storage may be unavailable */ }
