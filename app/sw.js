// Área do cliente RB: deixa o app instalável e abre mesmo com internet fraca.
// Sempre busca a versão mais nova na rede; a cópia guardada só é usada se estiver sem conexão.
const CACHE = 'rb-app-v1';
const BASE = ['./', 'index.html', 'config.js', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest', '../logo-claro.svg', '../fontes/montserrat.woff2', '../fontes/inter.woff2', '../fontes/playfair-display-700.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rb-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return; // API e fontes: direto na rede
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    }).catch(() => caches.match(req).then(r => r || caches.match('./')))
  );
});
