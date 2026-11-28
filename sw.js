
const CACHE_NAME = 'murder-party-v3';

// On ne met en cache que les fichiers hébergés sur GitHub Pages.
const urlsToCache = [
    './',
    './index.html'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;

    // Ne pas intercepter les requêtes Firebase ou les CDN externes.
    if (new URL(request.url).origin !== self.location.origin) {
        return;
    }

    if (request.method !== 'GET') {
        return;
    }

    event.respondWith(
        caches.match(request)
            .then(response => response || fetch(request))
    );
});
