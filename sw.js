// Cache name is derived from the ?v= the page registers us with, so bumping
// window.APP_VERSION in index.html is the only edit a deploy needs.
const VERSION = new URL(self.location).searchParams.get('v') || 'dev';
const CACHE   = 'harmonic-atlas-' + VERSION;        // app shell, replaced every deploy
const RUNTIME = 'harmonic-atlas-runtime';           // audio samples (CDN and own), survives deploys

const ASSETS = ['./manifest.json',
  './icons/icon-192.png','./icons/icon-512.png',
  './icons/icon-maskable-192.png','./icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png','./icons/favicon-32.png'];

// Cross-origin hosts worth keeping offline: Tone.js itself, the Salamander piano
// and the acoustic guitar samples. Without these an installed app is silent.
const RUNTIME_HOSTS = [
  'cdn.jsdelivr.net',
  'tonejs.github.io',
  'nbrosowsky.github.io',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', e => {
  // The page itself is required: without it this worker would replace one that can
  // open the app offline, so the install fails and is retried on the next visit.
  // The rest one at a time: a single 404 must not cost the whole batch.
  // cache: 'reload' skips the browser's HTTP cache, which would otherwise hand
  // the new version a stale copy (an old icon) to serve cache-first.
  e.waitUntil(caches.open(CACHE).then(c =>
    Promise.all([
      c.add(new Request('./index.html', { cache: 'reload' })),
      ...ASSETS.map(u =>
        c.add(new Request(u, { cache: 'reload' })).catch(err => console.warn('[sw] precache skipped', u, err && err.message)))
    ])
  ));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  // Drop old app-shell caches but keep RUNTIME, so a deploy does not force a
  // re-download of every piano sample.
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys
      .filter(k => k !== CACHE && k !== RUNTIME && k.startsWith('harmonic-atlas-'))
      .map(k => caches.delete(k)))
  ));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  // HTML: network-first so a deploy is picked up immediately, but on a weak
  // connection (a rehearsal room) the cached app answers after 3 s instead of
  // the launch hanging until the network gives up. The fetch keeps going and
  // refreshes the cache for next time.
  if (req.mode === 'navigate') {
    const network = fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    });
    const cached = () => caches.match(req).then(r => r || caches.match('./index.html'));
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if (!done && r) { done = true; resolve(r); } };
      const timer = setTimeout(() => cached().then(finish), 3000);
      // An error page (server down, captive portal) is no reason to lose the app.
      network.then(r => { clearTimeout(timer); r.ok ? finish(r) : cached().then(c => finish(c || r)); })
             .catch(() => { clearTimeout(timer); cached().then(r => r ? finish(r) : finish(Response.error())); });
    }));
    e.waitUntil(network.catch(() => {}));
    return;
  }

  // Third-party audio and fonts: stale-while-revalidate into RUNTIME, so the app
  // has sound offline after one online visit.
  let host = '';
  try { host = new URL(req.url).hostname; } catch (err) { host = ''; }
  if (RUNTIME_HOSTS.indexOf(host) !== -1) {
    e.respondWith(caches.open(RUNTIME).then(cache =>
      cache.match(req).then(hit => {
        const network = fetch(req).then(res => {
          // Opaque (no-cors) responses have status 0 but are still cacheable.
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
          return res;
        }).catch(() => hit);
        return hit || network;
      })
    ));
    return;
  }

  // Mandolin and banjo samples: cache-first into RUNTIME, which deploys keep, so
  // each file downloads once. Rebuilt samples therefore need a new folder name.
  if (host === self.location.hostname && new URL(req.url).pathname.indexOf('/samples/') !== -1) {
    e.respondWith(caches.open(RUNTIME).then(cache =>
      cache.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      }))
    ));
    return;
  }

  // Own static assets: cache-first.
  e.respondWith(caches.match(req).then(c => c || fetch(req)));
});
