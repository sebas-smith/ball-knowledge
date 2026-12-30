// Keeps the app on the device so it opens with no connection. Change VERSION whenever any file changes.
const VERSION = "2026-12-30-14-missed-questions";
const CACHE = "ball-" + VERSION;
const FILES = ["./", "index.html", "style.css", "app.js", "progress.js", "sync.js", "bank.js", "legendsquiz.js", "photos.js", "game.js", "haptics.js", "questions.js", "worldcups.js", "finals.js", "champions.js", "seasons.js", "managers.js", "laws.js", "lawsquiz.js", "lawphotos.js", "leaguequiz.js", "leaguephotos.js", "extraphotos.js", "players.js", "daily.js", "dailyquiz.js", "badges.js", "formations.js", "formationsquiz.js", "situations.js", "tacticsboard.js", "playermedia.js", "manifest.webmanifest",
  "fonts/saira-normal.woff2", "fonts/saira-italic.woff2", "fonts/saira-normal-ext.woff2", "fonts/saira-italic-ext.woff2",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/trophy.svg", "icons/shirt-10.svg", "icons/cards.svg", "icons/league-trophy.svg", "icons/tactics.svg", "icons/learn.webp",
  ...["ar", "au", "be", "br", "ca", "ci", "cl", "cm", "cz", "de", "dk", "eg", "es", "fr", "gb-eng", "gb-nir", "gb-wls", "gh", "gr", "hr", "it", "jp", "kr", "lr", "mx", "ng", "nl", "pl", "pt", "qa", "ru", "se", "sn", "us", "uy", "za"].map((f) => `flags/${f}.svg`),
  ...[1962, 1966, 1970, 1974, 1978, 1982, 1986, 1990, 1994, 1998, 2002, 2006, 2010, 2014, 2018, 2022, 2026].flatMap((y) => [`balls/${y}.webp`, `balls/hidden/${y}.webp`])];
// The quiz, player and manager photos are kept apart, so a new version doesn't download them all again. Give a changed photo a new file name.
const PHOTOS = "photos-ball-1";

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
  if (/\/(photos|players|managers)\/[^/]+\.webp$/.test(new URL(e.request.url).pathname)) return e.respondWith((async () => {
    const cache = await caches.open(PHOTOS), kept = await cache.match(e.request);
    if (kept) return kept;
    const got = await fetch(e.request);
    if (got.ok) await cache.put(e.request, got.clone()).catch(() => {});
    return got;
  })());
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && await cache.match("./")) || fetch(e.request);
  })());
});

// Once the app is open and idle it sends the list of photos, to fetch any that this device doesn't have yet for playing offline, and to delete any the app no longer uses.
self.addEventListener("message", (e) => { if (e.data?.photos) e.waitUntil((async () => {
  const cache = await caches.open(PHOTOS);
  const wanted = new Set(e.data.photos.map((p) => new URL(p, self.location).href));
  for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
  for (const p of e.data.photos) if (!(await cache.match(p))) await cache.add(p).catch(() => {});
})()); });
