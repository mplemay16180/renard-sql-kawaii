// Renard SQL Kawaii : fonctionne hors ligne. Change VERSION à chaque mise à jour des fichiers.
const VERSION = 'renard-sql-kawaii-v15';
const FILES = ['./', 'index.html', 'sql-wasm.js', 'sql-wasm.wasm', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'img/roux-rocher.webp', 'img/village.webp', 'img/plume-biblio.webp', 'img/carte.webp', 'img/porte-trame.webp', 'img/lune-mamie.webp', 'img/roux-idee.webp', 'img/cite-datalune.webp', 'img/plume-mage.webp', 'img/sommet.webp', 'img/tresor.webp', 'img/couchant-mamie.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // réseau d'abord (pour recevoir les mises à jour), sinon la copie hors ligne
    e.respondWith(fetch(req, {cache: 'no-cache'}).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r; }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match('index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })));
  }
});
