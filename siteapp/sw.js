const NOME_CACHE = 'meu-app-v10';
const ARQUIVOS_PARA_SALVAR = [
  'app.html',
  'manifest.json',
  'im827.png',
  'logo8274.png',
  'impres-docx.html',
  'icone-512.png'
];

// 1. Instala o Service Worker e salva os arquivos no celular
self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches.open(NOME_CACHE).then((cache) => {
      return cache.addAll(ARQUIVOS_PARA_SALVAR);
    })
  );
});

// 2. Intercepta os acessos: se estiver sem internet, entrega o que está salvo
self.addEventListener('fetch', (evento) => {
  evento.respondWith(
    caches.match(evento.request).then((respostaSalva) => {
      return respostaSalva || fetch(evento.request);
    })
  );
});

// Limpa o cache antigo quando a versão muda
self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches.keys().then((nomes) => {
      return Promise.all(
        nomes.map((nome) => {
          if (nome !== NOME_CACHE) {
            return caches.delete(nome);
          }
        })
      );
    })
  );
});
