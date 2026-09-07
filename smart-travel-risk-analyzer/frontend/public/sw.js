importScripts('https://storage.googleapis.com/workbox-cdn/releases/7.0.0/workbox-sw.js');

const CACHE_NAME = 'sentinel-risk-cache-v2';

if (workbox) {
  console.log('[Workbox] Service Worker loaded successfully.');

  // Precache Core Static Infrastructure Assets
  workbox.precaching.precacheAndRoute([
    { url: '/', revision: '2.0.0' },
    { url: '/index.html', revision: '2.0.0' },
    { url: '/manifest.json', revision: '2.0.0' }
  ]);

  // Cache JS/CSS Bundles with Stale-While-Revalidate Strategy
  workbox.routing.registerRoute(
    ({ request }) => request.destination === 'script' || request.destination === 'style',
    new workbox.strategies.StaleWhileRevalidate({
      cacheName: 'sentinel-static-resources',
    })
  );

  // Cache Images & Icons with CacheFirst Strategy
  workbox.routing.registerRoute(
    ({ request }) => request.destination === 'image',
    new workbox.strategies.CacheFirst({
      cacheName: 'sentinel-images',
      plugins: [
        new workbox.expiration.ExpirationPlugin({
          maxEntries: 60,
          maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Days
        }),
      ],
    })
  );

  // Cache REST API Endpoints with NetworkFirst Strategy & Offline Fallback
  workbox.routing.registerRoute(
    ({ url }) => url.pathname.startsWith('/api/'),
    new workbox.strategies.NetworkFirst({
      cacheName: 'sentinel-api-cache',
      plugins: [
        new workbox.expiration.ExpirationPlugin({
          maxEntries: 100,
          maxAgeSeconds: 24 * 60 * 60, // 24 Hours
        }),
      ],
    })
  );
} else {
  console.warn('[Workbox] Workbox CDN script failed to load. Falling back to basic cache.');
}

// Global Fetch Handler for Seamless Offline Mode
self.addEventListener('fetch', (event) => {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('/index.html'))
    );
  }
});
