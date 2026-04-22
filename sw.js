/* CareMeasure — SW Terminator
   This file IS the service worker. It immediately kills itself and wipes all caches.
   Register this at /sw.js to displace any previously-registered SW. */
self.addEventListener('install',  () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
  self.clients.claim();
});
