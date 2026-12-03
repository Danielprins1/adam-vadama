import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/noto-sans-hebrew';
import './styles/tokens.css';
import './styles/app.css';
import App from './App';
import { setLocale } from './i18n';

setLocale('nl');
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);

// PWA: register the service worker only on a real HTTPS origin, top-level window.
// Sandboxed previews (iframes) don't support it — the app still works as a website.
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self && import.meta.env.PROD) {
  addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
}
