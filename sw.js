// Korepetycje – Copyright (C) 2026 bzenglish – https://github.com/bzenglish/korepetycje
// SPDX-License-Identifier: AGPL-3.0-only (z dodatkowymi warunkami – patrz plik LICENSE)
// Korepetycje – praca bez internetu: najpierw sieć, a gdy jej nie ma – ostatnia zapisana wersja aplikacji.
// (Dane uczniów NIE są tu przechowywane – tylko pliki samej aplikacji.)
const CACHE = 'korepetycje-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './ikona.png', './konfiguracja.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
