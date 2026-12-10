# Torre de Control CEDIS · Comercializadora Almanza

App instalable (PWA) de la Torre de Control. Funciona en iPhone, Android y computadora,
abre sin internet con los últimos datos y sube sola lo capturado cuando regresa la señal.

- Los datos viven en la hoja de Google de la Torre (Apps Script). Aquí solo está la app.
- El enlace del servidor (`/exec`) no está en este código: se pega una vez en cada equipo.
- Para publicar una versión nueva: cambiar `VER` en `index.html`, `version.json` y `CACHE` en `sw.js`.
