/* Adam v'Adama --- service worker (fase 1).
 * Cachet ALLEEN de publieke demo-shell en statische assets (same-origin GET).
 * Geen API-responses, geen gevoelige content. In fase 2 (met auth) moeten
 * beveiligde routes/foto's hier expliciet worden uitgesloten. */
const CACHE = 'adama-v2';
self.addEventListener('install', (e) => {
  // nothing pre-cached: the site is behind a login
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.includes('/api/')) return; // nooit API cachen
  // Pages: always ask the server first, so the password check is never skipped.
  // Only when offline do we fall back to the last copy seen while logged in.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req)));
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res.ok && res.type === 'basic') caches.open(CACHE).then((c) => c.put(req, res.clone()));
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
