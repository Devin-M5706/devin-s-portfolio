// Kill-switch for the vite-plugin-pwa DEV worker NomaAlert registered as
// /dev-sw.js?dev-sw while running on localhost:5173. Same tactic as sw.js:
// browsers holding that worker update to this one, which deletes the stale
// caches, unregisters itself, and reloads open tabs from the network.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => {
        clients.forEach((client) => client.navigate(client.url));
      })
  );
});
