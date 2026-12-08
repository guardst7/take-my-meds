const RELEASE = __RELEASE__;
const ASSETS = __ASSETS__;
const scope = self.registration.scope;
const prefix = 'take-my-meds-shell:' + scope + ':';
const cacheName = prefix + RELEASE;
const shell = new URL('./index.html', scope);
const urls = new Set(ASSETS.map((asset) => new URL(asset, scope).href));
self.addEventListener('install', (event) => event.waitUntil((async () => {
  const cache = await caches.open(cacheName);
  try {
    await cache.addAll([...urls].map((url) => new Request(url, { cache: 'reload', redirect: 'error' })));
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  }
})()));
self.addEventListener('message', (event) => { if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting(); });
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== new URL(scope).origin) return;
  if (req.mode === 'navigate' && (url.pathname === new URL(scope).pathname || url.pathname === shell.pathname)) {
    event.respondWith((async () => {
      try { const response = await fetch(req, { cache: 'no-cache' }); if (response.ok && !response.redirected) return response; } catch {}
      return (await caches.match(shell.href, { cacheName })) || Response.error();
    })());
    return;
  }
  if (urls.has(url.href)) event.respondWith(caches.match(url.href, { cacheName }).then((cached) => cached || fetch(req)));
});
