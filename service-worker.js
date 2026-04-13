
const CACHE = "descubriendo-gaudi-v2";
const ASSETS = ["./","./index.html","./styles.css","./app.js","./manifest.webmanifest","./assets/portada_san_ignacio.png","./assets/palacio.jpg","./assets/disenos.jpg","./assets/plomadas.jpg","./assets/naturaleza.jpeg","./assets/trencadis.jpg"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", event => { event.respondWith(caches.match(event.request).then(response => response || fetch(event.request))); });
