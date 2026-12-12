/* Kensei Adventure service worker: keeps the game playable offline after the first visit. */
const CACHE = 'kensei-v0.7.2';
const FILES = ['./', './index.html', './game.js', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './pk/latih.js', './pk/content.js', './pk/games.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  // network first (so new PintarKu questions and updates arrive), cache as fallback for offline play
  e.respondWith(fetch(e.request).then((r) => { if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request)));
});
