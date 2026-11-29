self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  self.clients.claim();
});

// Sem fetch = deixa o site funcionar normal
// Não coloca fetch vazio, senão o Chrome trava a instalação
