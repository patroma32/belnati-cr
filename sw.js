/* Service worker de fin de vie — le site a déménagé sur https://belnati-cr.vercel.app/
   Ce worker vide les caches de l'ancienne version, se désinscrit,
   puis recharge la page pour que la redirection s'applique. */

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil(
    (async () => {
      const cles = await caches.keys();
      await Promise.all(cles.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach((c) => c.navigate(c.url));
    })()
  );
});
