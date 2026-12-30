const CACHE_NAME = 'imago-shell-v16';
// Vendored pose model (vendor/, about 15 MB). Own cache so a CACHE_NAME bump does not force a re-download.
// Bump this name only when the vendored files change.
const VENDOR_CACHE = 'imago-vendor-v1';
// Only the launcher shell is precached. Every other page is cached the
// first time it's opened online (see the fetch handler's runtime cache),
// so an install stays small no matter how many prototypes pile up here.
const APP_SHELL = [
  './',
  // BEGIN GENERATED HTML PAGES
  './index.html',
  './archive.html',
  './seldom.html',
  // END GENERATED HTML PAGES
  './offline.html',
  './scripts/dexie.min.js',
  './scripts/finance-charts.js',
  './imago-export.js',
  './pwa-register.js',
  './manifest.webmanifest',
  './icons/imago-icon.svg',
  './icons/imago-icon-maskable.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME && key !== VENDOR_CACHE)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  const sameOrigin = url.origin === self.location.origin;

  if (request.method !== 'GET') {
    return;
  }

  if (!sameOrigin) {
    return;
  }

  // Vendored files are pinned and large: cache first, no background refresh (the page's other files refresh as usual).
  if (url.pathname.includes('/vendor/')) {
    event.respondWith((async () => {
      const cache = await caches.open(VENDOR_CACHE);
      const hit = await cache.match(request);
      if (hit) return hit;
      const response = await fetch(request);
      if (response && response.status === 200 && response.type === 'basic') cache.put(request, response.clone());
      return response;
    })());
    return;
  }

  // The exercise lists in data/ are only a build input: exercises-table.html embeds its own copy
  // (scripts/exercises-table.config.json), so the raw files are never cached here.
  if (url.pathname.includes('/data/exercises-')) {
    return;
  }

  // Cache first, refreshed in the background: pages and scripts open instantly from the
  // saved copy (all data is local anyway), and the newest version is fetched behind it for
  // the next open. A page not saved yet comes from the network and is saved for next time.
  // Offline works the same way.
  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: request.mode === 'navigate' });
    const refresh = fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(response => {
      if (response && response.status === 200 && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      }
      return response;
    });
    event.waitUntil(refresh.catch(() => {}));
    if (cached) return cached;
    try { return await refresh; } catch {
      if (request.mode === 'navigate') {
        return (await caches.match('./offline.html')) || (await caches.match('./index.html')) || Response.error();
      }
      return Response.error();
    }
  })());
});
