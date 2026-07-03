/* Service worker — BèlNati CR (v1) */
const CACHE = "belnati-cr-v1";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);

  /* Les appels API (Anthropic, ElevenLabs) et tout ce qui n'est pas GET
     passent toujours par le réseau, jamais par le cache. */
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  /* App shell : cache d'abord, réseau en secours, mise à jour en arrière-plan. */
  e.respondWith(
    caches.match(e.request).then((enCache) => {
      const depuisReseau = fetch(e.request)
        .then((rep) => {
          if (rep && rep.ok) {
            const clone = rep.clone();
            caches.open(CACHE).then((c) => c.put(e.request, clone));
          }
          return rep;
        })
        .catch(() => enCache);
      return enCache || depuisReseau;
    })
  );
});
