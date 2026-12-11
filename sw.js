// Generado al compilar (vite.config.ts). No se edita a mano.
const CACHE = 'lankit-b5e9fa87c344';
const FILES = [
  "./",
  "./apple-touch-icon.png",
  "./assets/convert-HUMVN6_k.js",
  "./assets/convert-RA3jZV35.js",
  "./assets/gaugeScale-BYQyhlDs.js",
  "./assets/home-C5MqQw-g.css",
  "./assets/home-C7-4rv-7.js",
  "./assets/leak-BSYyXXUS.js",
  "./assets/leakTest-BJ51L6rz.js",
  "./assets/pt-iLilE2dA.js",
  "./assets/shell-BFYUr6dg.css",
  "./assets/shell-CjXfjgbA.js",
  "./assets/superheat-BHBW8oiJ.js",
  "./assets/superheat-Bys-EXZi.js",
  "./convert.html",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./icon.svg",
  "./index.html",
  "./leak.html",
  "./manifest.webmanifest",
  "./pt.html",
  "./superheat.html"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('lankit-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Primero la copia guardada; si no está, la red.
// ignoreVary: los scripts de módulo llevan Origin y el servidor responde con Vary.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((hit) => hit || fetch(req)),
  );
});
