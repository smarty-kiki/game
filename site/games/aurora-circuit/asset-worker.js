// Static archive: service worker kept as a no-op so registration succeeds
// without proxying requests to the original assets host.
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
