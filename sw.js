// Serves the locally decrypted files (stored in Cache Storage by index.html) under ./v/.
const CACHE = "preview-v1";
const SCOPE = new URL("./", self.location.href);
const VDIR = new URL("v/", SCOPE).href;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (!url.href.startsWith(VDIR)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(url.origin + url.pathname, { ignoreSearch: true });
    if (hit) return hit;
    return e.request.mode === "navigate" ? Response.redirect(SCOPE.href, 302) : new Response("", { status: 404 });
  })());
});
