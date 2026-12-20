/* Pass-through service worker: enables app install without caching anything,
   so every deploy shows up immediately. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* default network handling */ });
