const CACHE_NAME = 'country-burger-v1';
const APP_SHELL = [
    './',
    './index.html',
    './style.css',
    './script.js',
    './manifest.json',
    './logo.png',
    './LogoCountryBurger.svg',
    './img/banner1.jpg',
    './img/banner2.jpg',
    './img/banner3.jpg',
    './img/COUNTRY.jpg',
    './img/FLORIDA.jpg',
    './img/HAWÁI.jpg',
    './img/MINNESOTA.jpg',
    './img/MONTANA.jpg',
    './img/NEOYORQUINA.jpg',
    './img/NUGGETS.jpg',
    './img/OKLAHOMA.jpg',
    './img/PATACON.jpg',
    './img/SALCHIKIDS.jpg',
    './img/SALCHIPAPA.jpg',
    './img/SUPERCHEESE.jpg',
    './img/TENNESSEE.jpg',
    './img/TEXANA.jpg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) =>
                Promise.all(
                    APP_SHELL.map((asset) =>
                        cache.add(asset).catch(() => null)
                    )
                )
            )
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const { request } = event;

    if (request.method !== 'GET') return;

    const url = new URL(request.url);

    if (url.origin !== self.location.origin) return;

    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then((response) => {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                    return response;
                })
                .catch(() => caches.match(request).then((cached) => cached || caches.match('./index.html')))
        );
        return;
    }

    event.respondWith(
        caches.match(request).then((cached) => {
            if (cached) return cached;

            return fetch(request).then((response) => {
                if (response && response.status === 200 && response.type === 'basic') {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
                }
                return response;
            });
        })
    );
});
