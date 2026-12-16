import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/noto-sans-hebrew';
import './styles/tokens.css';
import './styles/app.css';
import App from './App';
import { setLocale, initialLocale } from './i18n';

setLocale(initialLocale());

// Liquid Glass: the specular highlight follows the pointer / finger on any glass surface.
addEventListener('pointermove', (e) => {
  const g = (e.target as Element | null)?.closest?.('.glass, .glass-btn, .glass-sheet') as HTMLElement | null;
  if (!g) return;
  const r = g.getBoundingClientRect();
  g.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
  g.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
}, { passive: true });
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

// PWA: register the service worker only on a real HTTPS origin, top-level window.
// Sandboxed previews (iframes) don't support it - the app still works as a website.
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self && import.meta.env.PROD) {
  addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
}
