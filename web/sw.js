// Browser version only: keeps what has been played available offline. Code is refreshed whenever the network is there.
const NAME = 'kkmcs-v1', CORE = ['./', 'index.html', 'css/app.css', 'manifest.webmanifest', 'fonts/baloo.woff2', 'fonts/tammudu.woff2', 'fonts/andika.woff2', ...['app', 'art', 'audio', 'curriculum', 'data-en', 'data-gk', 'data-hi', 'data-te', 'fx', 'games', 'gen', 'phrases', 'play', 'store', 'util'].map((f) => `js/${f}.js`)];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('kkmcs-') && k !== NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const put = (r) => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(NAME).then((k) => k.put(e.request, c)); } return r; };
  if (/\/(audio|img|fonts)\//.test(u.pathname)) e.respondWith(caches.match(e.request).then((h) => h || fetch(e.request).then(put)));
  else e.respondWith(fetch(e.request).then(put).catch(() => caches.match(e.request, { ignoreSearch: true }).then((h) => h || caches.match('index.html'))));
});
