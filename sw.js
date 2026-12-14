// Centre Pass offline support.
// When you change any file, bump VERSION so phones pick up the new copy.
const VERSION = 'centre-pass-v1';
const APP = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // The page itself: try the network first so updates arrive, but use the saved copy
  // if you're offline or the signal is so slow it takes more than 3 seconds.
  if (req.mode === 'navigate') {
    const net = fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); }
      return res;
    });
    const slow = new Promise(r => setTimeout(() => r(caches.match('./index.html')), 3000));
    e.respondWith(
      Promise.race([net, slow]).then(res => res || net).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Icons, manifest and Google Fonts: use the saved copy, refresh it in the background.
  const sameSite = url.origin === location.origin;
  const fonts = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameSite && !fonts) return;
  e.respondWith(
    caches.open(VERSION).then(c => c.match(req).then(hit => {
      const fresh = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || fresh;
    }))
  );
});
