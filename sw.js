const CACHE_NAME = 'faunarara-v1';

// Lista de arquivos locais que queremos cachear obrigatoriamente
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './images/lobo.jpg',
  './images/cucaburra.jpg',
  './images/jubarte.jpg',
  './images/axolote.jpg',
  './sounds/lobo.mp3',
  './sounds/cucaburra.mp3',
  './sounds/jubarte.mp3',
  './sounds/axolote.mp3',
  './cadastro.html',
  './cadastro.js'
];

// Instala e armazena os recursos no cache
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

// Intercepta requisições e prioriza o Cache (Offline First)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});