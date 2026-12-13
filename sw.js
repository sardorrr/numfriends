const cacheName = 'numfriends-mobile-' + '7a9765e3d20215bb'
const assets = ["index.html","manifest.webmanifest","icon.svg","icon-180.png","icon-192.png","icon-512.png","mask-512.png"]
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) => c.addAll(assets))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith('numfriends-mobile-') && key !== cacheName) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (!url.href.startsWith(self.registration.scope) || e.request.method !== 'GET') return
  e.respondWith(
    caches
      .open(cacheName)
      .then(
        async (cache) =>
          (await cache.match(e.request.mode === 'navigate' ? new URL('index.html',self.registration.scope).href : url.pathname)) ||
          fetch(e.request),
      ),
  )
})
