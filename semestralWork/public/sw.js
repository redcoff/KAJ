const CACHE = 'snake-v2';
const FILES = [
  './',
  'index.html',
  'styles.css',
  'eatApple.mp3',
  'soundtrackGame.mp3',
  'gameOver.mp3',
  'images/background.jpg',
  'js/main.js',
  'js/Sound.js',
  'js/Snake.js',
  'js/Apple.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', function (event) {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
  ));
});

// Serve the game files from the cache. Everything else (Firebase) goes to the network.
self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) return;
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
