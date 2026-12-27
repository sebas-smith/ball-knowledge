// Keeps the whole site on the device so it opens and works with no connection.
// sw-assets.js (written by tools/build.mjs) lists the files and carries a version that changes whenever any
// of them does: a new version is fetched in full, takes over at once, and the old copy is thrown away.
// version: ea13edc1bf36
importScripts("sw-assets.js");
const CACHE = "ball-" + self.VERSION;
// The pictures have a store of their own that outlives a version: their addresses change when they do.
const PICS = "pics-ball";

self.addEventListener("install", (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // "reload" skips the browser's own cache, which can hold a file for ten minutes after a new one is published.
    await Promise.all(self.ASSETS.map(async (url) => {
      const r = await fetch(url, { cache: "reload" });
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      await cache.put(url, r);
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("ball-") && k !== CACHE) await caches.delete(k);
    const pics = await caches.open(PICS), wanted = new Set(self.PICTURES.map((p) => new URL(p, location.href).href));
    for (const r of await pics.keys()) if (!wanted.has(r.url)) await pics.delete(r);
    await self.clients.claim();
  })());
});

// The page asks for this once it is up. One that can't be fetched now is fetched when it is needed.
self.addEventListener("message", (e) => {
  if (e.data !== "pictures") return;
  e.waitUntil((async () => {
    const cache = await caches.open(PICS), left = [];
    for (const p of self.PICTURES) if (!(await cache.match(p))) left.push(p);
    const next = async () => { for (let p; (p = left.shift()); ) try { const r = await fetch(p); if (r.ok) await cache.put(p, r); } catch {} };
    await Promise.all([next(), next(), next(), next()]);
  })());
});

// The site's own files come from the kept copy; anything else goes to the network.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith((async () => {
    if (url.pathname.includes("/images/")) {
      const pics = await caches.open(PICS), kept = await pics.match(e.request);
      if (kept) return kept;
      const r = await fetch(e.request);
      if (r.ok) e.waitUntil(pics.put(e.request, r.clone()));
      return r;
    }
    const cache = await caches.open(CACHE);
    const hit = await cache.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await cache.match("./"));
    return hit || fetch(e.request);
  })());
});
