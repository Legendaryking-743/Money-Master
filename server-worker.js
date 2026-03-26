const CACHE_NAME = 'moneymaster-v1';

// Tous les fichiers à mettre en cache pour le mode hors-ligne
const FILES_TO_CACHE = [
  '/',
  '/index.html',
  '/login.html',
  '/register.html',
  '/home.html',
  '/graphes.html',
  '/dashboard.html',
  '/Depenses.html',
  '/setting2.html',
  '/style.css',
  '/home.css',
  '/Depenses.css',
  '/data.js',
  '/p.JS',
  '/script.js',
  '/manifest.json',
  '/ispm.png',
  '/img/img/Icone.png'
];

// Installation : mise en cache des fichiers
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Mise en cache des fichiers...');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// Activation : suppression des anciens caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch : répondre depuis le cache si disponible, sinon réseau
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).catch(() => {
        // Si hors-ligne et ressource non cachée, renvoyer index.html
        return caches.match('/index.html');
      });
    })
  );
});