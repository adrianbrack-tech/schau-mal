/* Service Worker: App läuft auch bei schlechter Verbindung sofort an.
   YouTube selbst wird nie zwischengespeichert, nur Vorschaubilder. */
const VERSION = 'schau-mal-v7';
const SHELL = [
  './',
  'index.html',
  'css/app.css',
  'js/app.js',
  'js/art.js',
  'js/data.js',
  'js/emoji-de.js',
  'js/hold.js',
  'js/icons.js',
  'js/store.js',
  'js/youtube.js',
  'fonts/fredoka-latin.woff2',
  'icons/icon.svg',
  'icons/icon-192.png',
  'manifest.webmanifest',
];
const THUMBS = `${VERSION}-thumbs`;
const MAX_THUMBS = 120;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== THUMBS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;

  // Vorschaubilder: aus dem Cache, sonst laden und merken.
  if (url.hostname === 'i.ytimg.com') {
    e.respondWith(
      caches.open(THUMBS).then(async (cache) => {
        const hit = await cache.match(e.request);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res.ok || res.type === 'opaque') {
          await cache.put(e.request, res.clone());
          const keys = await cache.keys();
          if (keys.length > MAX_THUMBS) await cache.delete(keys[0]);
        }
        return res;
      }),
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // Eigene Dateien: sofort aus dem Cache, im Hintergrund aktualisieren.
  e.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const hit = await cache.match(e.request, { ignoreSearch: true });
      const update = fetch(e.request)
        .then((res) => {
          if (res.ok) cache.put(e.request, res.clone());
          return res;
        })
        .catch(() => hit);
      return hit ?? update;
    }),
  );
});
