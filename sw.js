// Keeps the app on the device so it opens with no connection. Change VERSION whenever any file changes.
const VERSION = "2026-12-29-10";
const CACHE = "ball-" + VERSION;
const FILES = ["./", "index.html", "style.css", "app.js", "progress.js", "questions.js", "worldcups.js", "finals.js", "manifest.webmanifest",
  "fonts/saira-normal.woff2", "fonts/saira-italic.woff2", "fonts/saira-normal-ext.woff2", "fonts/saira-italic-ext.woff2",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
  ...["ar", "br", "ca", "ch", "cl", "cz", "de", "es", "fr", "gb-eng", "hr", "hu", "it", "jp", "kr", "mx", "nl", "qa", "ru", "se", "us", "uy", "za"].map((f) => `flags/${f}.svg`),
  ...[1930, 1934, 1938, 1950, 1954, 1958, 1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026].map((y) => `balls/${y}.webp`)];

self.addEventListener("install", (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES.map((f) => new Request(f, { cache: "reload" })));
  await self.skipWaiting();
})()));

// Clears earlier versions, and the first app's stores ("ball-…", "pics-ball"). Other apps share this address, so touch only those.
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if ((k.startsWith("ball-") && k !== CACHE) || k === "pics-ball") await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await cache.match("./")) || fetch(e.request);
  })());
});
