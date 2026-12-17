// Scouts offline helper: network first, so updates always come fresh. Copies are kept only for offline use.
const CACHE = 'mf-scouts-v1';
const SHELL = ["/scouts/", "/scouts/manifest.webmanifest", "/scouts/icon-192.png", "/scouts/icon-512.png", "/scouts/icon-maskable-512.png", "/scouts/apple-touch-icon.png"];
const PREFIX = '/scouts/';
const LIBS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE.split('-v')[0] + '-v') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  // Fixed-version libraries and font files never change at their address: keep a copy.
  if (LIBS.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    })));
    return;
  }
  // Everything else off this site (analytics and the rest) goes straight to the network.
  if (url.origin !== location.origin || !url.pathname.startsWith(PREFIX)) return;
  e.respondWith(fetch(req).then(res => {
    if (res.status === 200) {
      const copy = res.clone();
      const key = url.pathname.endsWith('/index.html') ? url.pathname.slice(0, -10) : url.pathname;
      caches.open(CACHE).then(c => c.put(key, copy));
    }
    return res;
  }).catch(() => {
    const key = url.pathname.endsWith('/index.html') ? url.pathname.slice(0, -10) : url.pathname;
    return caches.match(key).then(hit => hit || Response.error());
  }));
});
