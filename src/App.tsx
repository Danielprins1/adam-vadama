import { useEffect, useRef, useState } from 'react';
import { NavBar } from './components/NavBar';
import { ToastProvider } from './components/Toast';
import { PlayerProvider, MiniPlayer } from './components/Player';
import { Splash } from './screens/Splash';
import { Welcome } from './screens/Welcome';
import { Home } from './screens/Home';
import { Forms, Flights, Packing, Stays, Install } from './screens/Prep';
import { Agenda } from './screens/Agenda';
import { Blog } from './screens/Blog';
import { Dictionary, Flashcards } from './screens/Dictionary';
import { Shiron, NowPlaying, Vinyl } from './screens/Shiron';
import { SongReader } from './screens/Songbook';
import { useRoute, tabOf, go, type Route } from './lib/router';
import { store } from './lib/storage';

const ONBOARD_KEY = 'adama.onboarded.v1';

function Screen({ route }: { route: Route }) {
  if (route.startsWith('lied-')) return <SongReader id={route.slice(5)} />;
  if (route.startsWith('woorden-')) return <Flashcards cat={route.slice(8)} />;
  switch (route) {
    case 'formulieren': return <Forms />;
    case 'vluchten': return <Flights />;
    case 'paklijst': return <Packing />;
    case 'slaapplekken': return <Stays />;
    case 'installeren': return <Install />;
    case 'agenda': return <Agenda />;
    case 'blog': return <Blog />;
    case 'woordenboek': return <Dictionary />;
    case 'shiron': return <Shiron />;
    case 'nu-speelt': return <NowPlaying />;
    case 'vinyl': return <Vinyl />;
    default: return <Home />;
  }
}

function Shell() {
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (first.current) { first.current = false; return; }
    // move focus to the new page's heading for screen-reader and keyboard users
    const h = main.current?.querySelector<HTMLElement>('h1');
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }, [route]);
  const dark = route === 'vinyl';
  useEffect(() => {
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#0f1110' : '#ffffff');
  }, [dark]);

  return (
    <div className={`shell ${dark ? 'shell--dark' : ''}`}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>Naar inhoud</a>
      <NavBar active={tabOf(route)} />
      <main id="main" ref={main} tabIndex={-1} className="main" key={route}>
        <Screen route={route} />
      </main>
      {route !== 'nu-speelt' && route !== 'vinyl' && <MiniPlayer />}
    </div>
  );
}

export default function App() {
  const [onboarded, setOnboarded] = useState(() => store.get(ONBOARD_KEY, false));
  const [splash, setSplash] = useState(!onboarded);

  const start = () => {
    store.set(ONBOARD_KEY, true);
    setOnboarded(true);
    if (location.hash && location.hash !== '#home') return;
    go('home');
  };

  return (
    <ToastProvider>
      <PlayerProvider>
        {onboarded ? <Shell /> : (
          <>
            <Welcome entered={!splash} onStart={start} />
            {splash && <Splash onDone={() => setSplash(false)} />}
          </>
        )}
      </PlayerProvider>
    </ToastProvider>
  );
}
