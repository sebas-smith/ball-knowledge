// Fetches the pictures named in tools/content/pictures.mjs that aren't here yet, from Wikipedia and Wikimedia Commons.
//   people   the lead picture of their English Wikipedia article (or a file named in OWN below)
//   events   the logos, posters and photos named in tools/content/events.mjs
//   crests   the club's crest, only where Commons holds it, which means it is free to copy
// Only files on Commons under a free licence are taken. Who made each one, and the licence, goes into
// tools/picture-credits.json, which Settings shows: the licences ask for it. The files land in raw/ (not published);
// python3 tools/crop.py then cuts them to size into images/. Run:  node tools/pictures.mjs && python3 tools/crop.py
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import * as I from "./content/pictures.mjs";
import { events } from "./content/events.mjs";
import { norm } from "../text.js";
const root = path.resolve(import.meta.dirname, ".."), raw = path.join(root, "raw");
const slug = (n) => norm(n).replace(/ /g, "-"), creditsFile = path.join(root, "tools/picture-credits.json");
const credits = JSON.parse(fs.readFileSync(creditsFile, "utf8"));
const wait = (ms) => new Promise((r) => setTimeout(r, ms)), chunks = (a, n) => (a.length ? [a.slice(0, n), ...chunks(a.slice(n), n)] : []);
// curl, because it follows the machine's proxy settings. Wikimedia limits how fast it can be asked, for everyone at one
// address together: go slowly, and when it says how long to wait, wait that long.
async function get(url, file) {
  const out = file || path.join(raw, "answer"), head = path.join(raw, "head");
  for (let n = 0; n < 60; n++) {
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
const query = (o) => new URLSearchParams({ format: "json", formatversion: "2", action: "query", ...o });
// Looks titles up, 40 at a time. Answers are kept in raw/, title by title, so a run that was cut short can carry on.
const keepFile = path.join(raw, "answers.json"), kept = fs.existsSync(keepFile) ? JSON.parse(fs.readFileSync(keepFile, "utf8")) : {};
async function lookUp(host, titles, p) {
  for (const part of chunks(titles.filter((t) => !(host + t in kept)), 40)) {
    const q = JSON.parse(String(await get(`https://${host}/w/api.php?` + query({ titles: part.join("|"), ...p })))).query, pages = new Map(q.pages.map((x) => [x.title, x]));
    for (const t of part) kept[host + t] = pages.get(follow(q, t)) || null;
    fs.writeFileSync(keepFile, JSON.stringify(kept));
  }
  return (t) => kept[host + t];
}
const text = (h) => (h || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/&#160;|&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const follow = (q, t) => { const to = new Map([...(q.normalized || []), ...(q.redirects || [])].map((r) => [r.from, r.to])); for (let i = 0; i < 3 && to.has(t); i++) t = to.get(t); return t; };

// A smaller copy, in one of the widths Wikimedia keeps ready: full-size files are limited to a few an hour.
const small = ({ url, width }) => {
  const u = url.split("?")[0], svg = u.endsWith(".svg"), w = svg ? 500 : [960, 500, 330, 250, 120].find((x) => x < width);
  return w ? `${u.replace("//upload.wikimedia.org/wikipedia/commons/", "//thumb.wikimedia.org/wikipedia/commons/thumb/")}/${w}px-${u.split("/").pop()}${svg ? ".png" : /\.tiff?$/i.test(u) ? ".jpg" : ""}` : u;
};

const has = (kind, n) => fs.existsSync(path.join(raw, kind, slug(n) + ".img")) || fs.existsSync(path.join(root, `images/${kind}/${slug(n)}.webp`));
const jobs = [];
for (const [n, , , wiki] of I.people) if (!has("people", n)) jobs.push({ kind: "people", n, wiki: wiki || n, file: I.files[n] });
for (const [n, , wiki] of I.crestPages) if (!has("crests", n)) jobs.push({ kind: "crests", n, wiki: wiki || n, file: I.files[n + " crest"] });
for (const [n, [file]] of Object.entries(events)) if (!has("events", n)) jobs.push({ kind: "events", n, file });
console.log(jobs.length, "to fetch");

const named = jobs.filter((j) => !j.file), article = await lookUp("en.wikipedia.org", named.map((j) => j.wiki), { redirects: "1", prop: "pageimages|description", piprop: "name", pilimit: "50", pilicense: "any" });
for (const j of named) {
  const p = article(j.wiki); j.file = p?.pageimage;
  if (!p || p.missing || !/football|soccer|club|coach|manager/i.test(p.description || "")) console.log(`check ${j.n}: "${p && !p.missing ? p.description : "no such article"}"`);
}
const found = jobs.filter((j) => j.file), onCommons = await lookUp("commons.wikimedia.org", found.map((j) => "File:" + j.file), { prop: "imageinfo", iiprop: "url|extmetadata|size" });
for (const j of found) j.info = onCommons("File:" + j.file)?.imageinfo?.[0];
for (const j of jobs) {
  const m = j.info?.extmetadata, licence = text(m?.LicenseShortName?.value);
  if (!j.info || !/^(CC BY|CC0|Public domain|PD|GODL|No restrictions|OGL|Attribution)/i.test(licence)) { console.log(`none for ${j.n} (${j.kind}): ${!j.file ? "no picture" : !j.info ? j.file + " isn't on Commons" : licence}`); continue; }
  fs.mkdirSync(path.join(raw, j.kind), { recursive: true });
  const f = path.join(raw, j.kind, slug(j.n) + ".img");
  try { await get(small(j.info), f + ".part"); fs.renameSync(f + ".part", f); } catch { console.log("couldn't fetch", j.n); continue; }
  const [end, name] = { crests: ["-crest", j.n + " (crest)"], events: ["-event", j.file.replace(/\.\w+$/, "")] }[j.kind] || ["", j.n];
  credits[slug(j.n) + end] = { n: name, by: text(m.Artist?.value).slice(0, 80) || "Unknown", licence, page: j.info.descriptionurl.replace(/^\/\//, "https://") };
  fs.writeFileSync(creditsFile, JSON.stringify(Object.fromEntries(Object.entries(credits).sort()), null, 1) + "\n");
}
