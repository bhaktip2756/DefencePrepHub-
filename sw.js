// Service Worker for Offline PWA Support
const CACHE_NAME = 'defenceprephub-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './js/data/examsData.js',
  './js/data/questionsData.js',
  './js/data/flashcardsData.js',
  './js/data/currentAffairsData.js',
  './js/data/physicalStandardsData.js',
  './js/data/ssbData.js',
  './js/modules/dashboard.js',
  './js/modules/writtenPrep.js',
  './js/modules/mockTest.js',
  './js/modules/flashcards.js',
  './js/modules/physicalTracker.js',
  './js/modules/ssbPrep.js',
  './js/modules/cadetRoutine.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Network first with cache fallback
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
