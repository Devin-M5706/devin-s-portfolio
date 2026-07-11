// Kill-switch service worker. This origin previously hosted NomaAlert, whose
// offline-first worker keeps serving that app from cache to anyone who
// visited it. Browsers holding that worker update to this one, which deletes
// the stale caches, unregisters itself, and reloads open tabs from the
// network. Keep this file deployed until all affected visitors have returned;
// removing it strands them on the cached NomaAlert app.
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
