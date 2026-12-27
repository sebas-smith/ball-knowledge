// Fetches the pictures named in tools/content/pictures.mjs that aren't here yet, from Wikipedia and Wikimedia Commons.
//   people   the lead picture of their English Wikipedia article (or a file named in OWN below)
//   crests   the club's crest, only where Commons holds it, which means it is free to copy
// Only files on Commons under a free licence are taken. Who made each one, and the licence, goes into
// tools/picture-credits.json, which Settings shows: the licences ask for it. The files land in raw/ (not published);
// python3 tools/crop.py then cuts them to size into images/. Run:  node tools/pictures.mjs && python3 tools/crop.py
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import * as I from "./content/pictures.mjs";
import { norm } from "../text.js";
const root = path.resolve(import.meta.dirname, ".."), raw = path.join(root, "raw");
const slug = (n) => norm(n).replace(/ /g, "-"), creditsFile = path.join(root, "tools/picture-credits.json");
const credits = JSON.parse(fs.readFileSync(creditsFile, "utf8"));
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), chunks = (a, n) => (a.length ? [a.slice(0, n), ...chunks(a.slice(n), n)] : []);
// curl, because it follows the machine's proxy settings. Wikimedia limits how fast it can be asked, for everyone at one
// address together: go slowly, and when it says how long to wait, wait that long.
async function get(url, file) {
  const out = file || path.join(raw, "answer"), head = path.join(raw, "head");
  for (let n = 0; n < 25; n++) {
    await wait(1100);
    const code = String(execFileSync("curl", ["-sSL", "-m", "150", "-A", "ball-knowledge-build/1.0 (static site build script)", "-D", head, "-o", out, "-w", "%{http_code}", url]));
    if (code === "200") return file ? null : fs.readFileSync(out);
    if (code !== "429" && code < "500") break;
    // Asking again at once only keeps the limit on: wait longer each time.
    await wait(1000 * (Math.min(90, 5 * (n + 1)) + +(/^retry-after: (\d+)/im.exec(fs.readFileSync(head, "utf8"))?.[1] || 0)));
  }
  throw new Error("couldn't fetch " + url.slice(0, 100));
}
fs.mkdirSync(raw, { recursive: true });
// Answers are kept in raw/, so that a run that was cut short can carry on.
const api = async (host, p) => {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ format: "json", formatversion: "2", ...p }), keep = path.join(raw, "api-" + createHash("sha1").update(url).digest("hex").slice(0, 12) + ".json");
  if (!fs.existsSync(keep)) fs.writeFileSync(keep, await get(url));
  return JSON.parse(fs.readFileSync(keep, "utf8"));
};
const text = (h) => (h || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&#160;|&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const follow = (q, t) => { const to = new Map([...(q.normalized || []), ...(q.redirects || [])].map((r) => [r.from, r.to])); for (let i = 0; i < 3 && to.has(t); i++) t = to.get(t); return t; };

const has = (kind, n) => fs.existsSync(path.join(raw, kind, slug(n) + ".img")) || fs.existsSync(path.join(root, `images/${kind}/${slug(n)}.webp`));
const jobs = [];
for (const [n, , , wiki] of I.people) if (!has("people", n)) jobs.push({ kind: "people", n, wiki: wiki || n, file: I.files[n] });
for (const [n, , wiki] of I.crestPages) if (!has("crests", n)) jobs.push({ kind: "crests", n, wiki: wiki || n, file: I.files[n + " crest"] });
console.log(jobs.length, "to fetch");

for (const part of chunks(jobs.filter((j) => !j.file), 40)) {
  const q = (await api("en.wikipedia.org", { action: "query", redirects: "1", titles: part.map((j) => j.wiki).join("|"), prop: "pageimages|description", piprop: "name", pilimit: "50", pilicense: "any" })).query;
  const pages = new Map(q.pages.map((p) => [p.title, p]));
  for (const j of part) {
    const p = pages.get(follow(q, j.wiki)); j.file = p?.pageimage;
    if (!p || p.missing || !/football|soccer|club|coach|manager/i.test(p.description || "")) console.log(`check ${j.n}: "${p?.missing ? "no such article" : p?.description}"`);
  }
}
for (const part of chunks(jobs.filter((j) => j.file), 40)) {
  const q = (await api("commons.wikimedia.org", { action: "query", titles: part.map((j) => "File:" + j.file).join("|"), prop: "imageinfo", iiprop: "url|extmetadata|size" })).query;
  const pages = new Map(q.pages.map((p) => [p.title, p]));
  for (const j of part) j.info = pages.get(follow(q, "File:" + j.file))?.imageinfo?.[0];
}
for (const j of jobs) {
  const m = j.info?.extmetadata, licence = text(m?.LicenseShortName?.value);
  if (!j.info || !/^(CC BY|CC0|Public domain|PD|GODL|No restrictions|Attribution)/i.test(licence)) { console.log(`none for ${j.n} (${j.kind}): ${!j.file ? "no picture" : !j.info ? j.file + " isn't on Commons" : licence}`); continue; }
  fs.mkdirSync(path.join(raw, j.kind), { recursive: true });
  const f = path.join(raw, j.kind, slug(j.n) + ".img");
  try { await get(j.info.url, f + ".part"); fs.renameSync(f + ".part", f); } catch { console.log("couldn't fetch", j.n); continue; }
  credits[slug(j.n) + (j.kind === "crests" ? "-crest" : "")] = { n: j.n + (j.kind === "crests" ? " (crest)" : ""), by: text(m.Artist?.value).slice(0, 80) || "Unknown", licence, page: j.info.descriptionurl };
  fs.writeFileSync(creditsFile, JSON.stringify(Object.fromEntries(Object.entries(credits).sort()), null, 1) + "\n");
}
