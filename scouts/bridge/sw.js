// Bridge Lab offline helper: network first, so updates and the shared board always come fresh.
const CACHE = 'bridge-lab-v2';
const SHELL = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
const THREE = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('bridge-lab-v') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // The 3D library never changes at this address, so keep a copy for offline use.
  if (req.url === THREE) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    })));
    return;
  }
  // Everything else off this site (leaderboard, analytics, fonts) goes straight to the network.
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.status === 200 && url.pathname.startsWith('/scouts/bridge/')) {
      const copy = res.clone();
      const key = url.pathname === '/scouts/bridge/' || url.pathname === '/scouts/bridge/index.html' ? './' : req;
      caches.open(CACHE).then(c => c.put(key, copy));
    }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true })
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : undefined))
    .then(hit => hit || Response.error())));
});
