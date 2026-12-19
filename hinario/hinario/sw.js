const CACHE = 'hinario-v1';
const ARQUIVOS = [
  './',
  './index.html',
  './manifest.json',
  './logo-iasd.jpg',
  './icon-192.png',
  './icon-512.png'
];

// Instala e já baixa tudo
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ARQUIVOS))
    .then(() => self.skipWaiting())
  );
});

// Limpa cache velho quando atualizar
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

// Se tiver internet, usa internet. Se não tiver, usa o que baixou
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).then((res) => {
      const copia = res.clone();
      caches.open(CACHE).then((cache) => cache.put(e.request, copia));
      return res;
    }).catch(() => caches.match(e.request))
  );
});