// Torre de Control CEDIS — guarda solo la app (página e íconos) para abrir sin internet.
// Los datos viven en la hoja de Google; lo capturado sin señal lo guarda la app y lo sube sola.
var CACHE = "torre-3.5.1";
var ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "chart.umd.min.js"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return; // Google va directo
  if (/version\.json$/.test(u.pathname)) return;                                // siempre de la red
  // primero la red (para recibir la versión nueva); si no hay señal o tarda más de 4 s, lo guardado
  e.respondWith(new Promise(function (ok) {
    var listo = false;
    var guardado = function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match("index.html"); }); };
    var t = setTimeout(function () { guardado().then(function (r) { if (r && !listo) { listo = true; ok(r); } }); }, 4000);
    fetch(new Request(e.request.url, { cache: "no-cache" })).then(function (r) {
      if (r && r.ok) { var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copia); }); }
      clearTimeout(t); if (!listo) { listo = true; ok(r); }
    }).catch(function () { clearTimeout(t); guardado().then(function (r) { if (!listo) { listo = true; ok(r || Response.error()); } }); });
  }));
});
