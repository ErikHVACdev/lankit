// Generado al compilar (vite.config.ts). No se edita a mano.
const CACHE = 'lankit-9d3eb5645884';
const FILES = [
  "./",
  "./apple-touch-icon.png",
  "./assets/convert-FKxt61x_.js",
  "./assets/convert-HUMVN6_k.js",
  "./assets/gaugeScale-BYQyhlDs.js",
  "./assets/home-C5MqQw-g.css",
  "./assets/home-X5XxuTA0.js",
  "./assets/leak-TNz2YWdT.js",
  "./assets/leakTest-BJ51L6rz.js",
  "./assets/pt-ctugZ8Jy.js",
  "./assets/shell-CRbEWau9.css",
  "./assets/shell-CtY3W5Uv.js",
  "./assets/superheat-BAwziNSE.js",
  "./assets/superheat-Br8FqUPO.js",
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
