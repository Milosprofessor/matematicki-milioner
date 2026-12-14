/* ============================================================
   Service Worker za 100% offline rad u učionici i kod kuće
   ============================================================ */
const CACHE_NAME = 'matematicki-milioner-v2-20261214c';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/css/style.css?v=20261214c',
  './assets/js/icons.js?v=20261214c',
  './assets/js/math-format.js?v=20261214c',
  './assets/js/diagrams.js?v=20261214c',
  './assets/js/questions-static.js?v=20261214c',
  './assets/js/questions-dynamic.js?v=20261214c',
  './assets/js/questions-dynamic-extra.js?v=20261214c',
  './assets/js/sound.js?v=20261214c',
  './assets/js/scratchpad.js?v=20261214c',
  './assets/js/game.js?v=20261214c'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
