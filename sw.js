/* Shop: offline support.
   The app's files are saved on the phone the first time it opens.
   After that the saved page opens straight away, without waiting for the internet.
   A fresh copy is fetched in the background, so an update shows the next time it opens. */
const CACHE = 'shop-v3';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'fonts/archivo-latin.woff2',
  'fonts/archivo-latin-ext.woff2',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  if (req.mode === 'navigate') {
    // the page: open the saved copy at once and fetch a fresh one for next time
    const fresh = (async () => {
      const res = await fetch('./', { cache: 'no-cache' });
      if (res.ok) await (await caches.open(CACHE)).put('index.html', res.clone());
      return res;
    })();
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match('index.html')) || fresh.catch(() => Response.error());
    })());
    return;
  }

  // fonts, icons and the rest: saved copy first, refresh it in the background
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});
