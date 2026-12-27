// Builds what the site loads. Run from the project folder:  node tools/build.mjs
//   tools/content/tables.mjs   year-by-year winners, turned into question cards here
//   tools/content/terms.mjs    football words: each makes a word card and a meaning card
//   tools/content/facts.mjs    single questions
//   tools/content/laws.mjs, playing.mjs, quiz.mjs    the same and the other kinds: true or false, pick all, order, match, slide
//   tools/content/pictures.mjs    who and what has a picture; tools/pictures.mjs fetches them into images/
//   tools/content/players.mjs    the profiles in Players; quiz.js turns them into questions
//   tools/content/formations.mjs    the boards and pages in Tactics, and the questions about them
// Writes data/data.js (the cards, in the order they are taught), data/players.js, data/tactics.js and sw-assets.js (the files kept for offline use,
// with a version that changes whenever any of them does), and stamps that version into sw.js.
//
// A card's id is what a learner's progress is filed under: never change or reuse one that has been published.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import * as T from "./content/tables.mjs";
import * as W from "./content/terms.mjs";
import * as F from "./content/facts.mjs";
import * as L from "./content/laws.mjs";
import * as P from "./content/playing.mjs";
import * as Q from "./content/quiz.mjs";
import * as I from "./content/pictures.mjs";
import * as S from "./content/players.mjs";
import * as B from "./content/formations.mjs";
import { norm } from "../text.js";
import { clubCard, careerCard } from "../quiz.js";

const root = path.resolve(import.meta.dirname, "..");
// Two halves: what makes you a better player, and general knowledge.
const parts = [{ id: "pitch", n: "On the pitch", about: "Laws, tactics, set pieces and how to play" }, { id: "quiz", n: "General Knowledge", about: "Winners, players, clubs and moments" }];
const decks = [
  { id: "rules", p: "pitch", n: "Laws of the game" },
  { id: "tactics", p: "pitch", n: "Tactics" },
  { id: "formations", p: "pitch", n: "Formations" },
  { id: "setpieces", p: "pitch", n: "Set pieces" },
  { id: "craft", p: "pitch", n: "Playing the game" },
  { id: "roles", p: "pitch", n: "Positions and roles" },
  { id: "worldcup", p: "quiz", n: "World Cup" },
  { id: "ballondor", p: "quiz", n: "Ballon d'Or" },
  { id: "europe", p: "quiz", n: "Champions League" },
  { id: "premier", p: "quiz", n: "Premier League" },
  { id: "nations", p: "quiz", n: "National teams" },
  { id: "players", p: "quiz", n: "Know the players" },
  { id: "people", p: "quiz", n: "Nicknames and managers" },
  { id: "clubs", p: "quiz", n: "Clubs" },
  { id: "moments", p: "quiz", n: "Moments and history" },
  { id: "words", p: "quiz", n: "Football words" },
];

// Other ways to type an answer. Applied to every card with that answer.
const ALIASES = {
  "Manchester United": ["man united", "man utd", "man u", "manchester utd"], "Manchester City": ["man city"],
  "Inter Milan": ["inter", "internazionale"], "Milan": ["ac milan"], "Paris Saint-Germain": ["psg", "paris sg", "paris"],
  "Bayern Munich": ["bayern", "bayern munchen"], "Borussia Dortmund": ["dortmund", "bvb"], "Nottingham Forest": ["forest", "notts forest"],
  "Tottenham Hotspur": ["tottenham", "spurs"], "Newcastle United": ["newcastle"], "West Ham United": ["west ham"], "Leicester City": ["leicester"],
  "Blackburn Rovers": ["blackburn"], "Norwich City": ["norwich"], "Red Star Belgrade": ["red star", "crvena zvezda"], "Hamburger SV": ["hamburg", "hsv"],
  "Steaua București": ["steaua", "steaua bucharest"], "PSV Eindhoven": ["psv"], "Aston Villa": ["villa"], "Barcelona": ["barca", "fc barcelona"],
  "Atlético Madrid": ["atletico"], "Juventus": ["juve"], "Porto": ["fc porto"], "Real Madrid": ["real"],
  "Netherlands": ["holland"], "United States": ["usa", "us", "america"], "West Germany": ["germany"], "Soviet Union": ["ussr", "russia"], "South Korea": ["korea republic"],
  "Czech Republic": ["czechia"], "Ivory Coast": ["cote d ivoire"], "Cristiano Ronaldo": ["ronaldo", "cr7", "c ronaldo"],
  "Ronaldo": ["ronaldo nazario", "r9", "brazilian ronaldo"], "Kaká": ["kaka"], "Pelé": ["pele"], "Ole Gunnar Solskjær": ["solskjaer", "solskjar", "ole"],
  "Paul Gascoigne": ["gazza"], "James Rodríguez": ["james"], "South Korea and Japan": ["japan and south korea", "korea and japan", "japan and korea", "korea japan", "japan korea"],
};
// Never offered as wrong answers to each other: both could be argued for.
const SAME = [["Germany", "West Germany"]];

const cards = [];
const add = (c) => cards.push(c);
const level = (year, one, two) => (year >= one ? 1 : year >= two ? 2 : 3);
// The wrong answers for a row of a table: the answers of the rows nearest to it in time.
function near(rows, i, get, also = []) {
  const right = get(rows[i]), out = [...also], twin = (x, y) => SAME.some((s) => s.includes(x) && s.includes(y)), bad = (x) => x === right || twin(x, right);
  const order = rows.map((r, j) => [Math.abs(j - i), j]).sort((a, b) => a[0] - b[0]);
  for (const [, j] of order) if (out.length < 7 && !out.includes(get(rows[j])) && !out.some((x) => twin(x, get(rows[j])))) out.push(get(rows[j]));
  return out.filter((x) => !bad(x));
}
const won = (score) => (/penalties/.test(score) ? "drew " + score.replace(", then ", " and won ") : "won " + score);
const join = (...bits) => bits.filter(Boolean).join(" ");

// ---- Tables ----
T.worldCups.forEach((r, i) => {
  const [y, w, l, score, host, note] = r, g = "wc" + y, lv = level(y, 1994, 1966);
  const line = y === 1950 ? "They beat Brazil 2–1 in the deciding match." : `They ${won(score)} against ${l}.`;
  add({ id: `wc_${y}_w`, d: "worldcup", lv, g, q: `Who won the ${y} World Cup?`, a: w, w: near(T.worldCups, i, (x) => x[1], [l]), x: join(line, note) });
  if (y !== 1950) add({ id: `wc_${y}_l`, d: "worldcup", lv: Math.min(3, lv + 1), g, after: `wc_${y}_w`, q: `Who lost the ${y} World Cup final?`, a: l, w: near(T.worldCups, i, (x) => x[2], [w]), x: `${w} ${won(score)}.` });
  const plain = host.includes(" and ");
  add({ id: `wc_${y}_h`, d: "worldcup", lv: Math.min(3, lv + (y >= 1998 ? 0 : 1)), g, q: plain ? `Which countries hosted the ${y} World Cup?` : `Which country hosted the ${y} World Cup?`, a: host,
    w: plain ? (y === 2026 ? ["United States and Mexico", "Spain, Portugal and Morocco", "Canada and Mexico"] : ["Japan and China", "South Korea and China", "Australia and Japan"]) : near(T.worldCups.filter((x) => !x[4].includes(" and ")), T.worldCups.filter((x) => !x[4].includes(" and ")).indexOf(r), (x) => x[4]),
    x: `${w} won it.`, ...(plain && { tap: 1 }) });
});
T.goldenBoots.forEach((r, i) => {
  const [y, n, c, goals] = r;
  add({ id: `gb_${y}`, d: "worldcup", lv: level(y, 2014, 1982), g: "gb" + y, q: y < 1982 ? `Who was the top scorer at the ${y} World Cup?` : `Who won the Golden Boot at the ${y} World Cup?`, a: n, w: near(T.goldenBoots, i, (x) => x[1]), p: 1,
    x: `${goals} goals for ${c}.` + (y === 2010 ? " Villa, Sneijder and Forlán also scored five; he had more assists." : "") + (y === 2026 ? " He was the first man to win it twice." : "") });
});
T.goldenBalls.forEach((r, i) => {
  const [y, n, c, note] = r;
  add({ id: `gba_${y}`, d: "worldcup", lv: level(y, 2006, 1982), g: "gb" + y, q: `Who won the Golden Ball, for best player, at the ${y} World Cup?`, a: n, w: near(T.goldenBalls, i, (x) => x[1]), p: 1, x: join(`He played for ${c}.`, note) });
});
T.ballonDor.forEach((r, i) => {
  const [y, n, club, c, note] = r;
  add({ id: `bd_${y}`, d: "ballondor", lv: level(y, 2005, 1987), g: "bd" + y, q: `Who won the Ballon d'Or in ${y}?`, a: n, w: near(T.ballonDor, i, (x) => x[1]), p: 1, x: join(`${club} and ${c}.`, note) });
});
add({ id: "bd_2020", d: "ballondor", lv: 1, g: "bd2020", q: "Who won the Ballon d'Or in 2020?", a: "Nobody: it was cancelled", w: ["Robert Lewandowski", "Lionel Messi", "Neymar"], tap: 1, x: "France Football called it off because of the pandemic. Robert Lewandowski was the favourite." });
T.ballonWomen.forEach((r, i) => {
  const [y, n, club, c, note] = r;
  add({ id: `bw_${y}`, d: "ballondor", lv: level(y, 2025, 2018), g: "bw" + y, q: `Who won the women's Ballon d'Or in ${y}?`, a: n, w: near(T.ballonWomen, i, (x) => x[1], ["Sam Kerr"]), p: 1, x: join(`${club} and ${c}.`, note) });
});
T.europeanCups.forEach((r, i) => {
  const [y, w, score, l, city, note] = r, cup = y >= 1993 ? "Champions League" : "European Cup";
  add({ id: `cl_${y}`, d: "europe", lv: level(y, 2008, 1992), g: "cl" + y, q: `Who won the ${cup} in ${y}?`, a: w, w: near(T.europeanCups, i, (x) => x[1], [l]), x: join(`They ${won(score)} against ${l} in ${city}.`, note) });
});
T.euros.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `eu_${y}`, d: "nations", lv: level(y, 2004, 1984), g: "eu" + y, q: `Who won Euro ${y}?`, a: w, w: near(T.euros, i, (x) => x[1], [l]), x: join(`They ${won(score)} against ${l}.`, note) });
});
T.womensWorldCups.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `ww_${y}`, d: "worldcup", lv: level(y, 2019, 1999), g: "ww" + y, q: `Who won the ${y} Women's World Cup?`, a: w, w: near(T.womensWorldCups, i, (x) => x[1], [l]), x: join(`They ${won(score)} against ${l}.`, note) });
});
T.copas.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `ca_${y}`, d: "nations", lv: level(y, 2021, 2011), g: "ca" + y, q: `Who won the ${y} Copa América?`, a: w, w: near(T.copas, i, (x) => x[1], [l]), x: join(`They ${won(score)} against ${l}.`, note) });
});
const season = (y) => `${y - 1}–${String(y).slice(2)}`.replace("1999–00", "1999–2000");
T.premierLeague.forEach((r, i) => {
  const [y, w, l, note] = r;
  add({ id: `pl_${y}`, d: "premier", lv: level(y, 2012, 2000), g: "pl" + y, q: `Who won the Premier League in ${season(y)}?`, a: w, w: near(T.premierLeague, i, (x) => x[1], [l]), x: join(`${l} came second.`, note) });
});
T.plBoots.forEach((r, i) => {
  const [y, n, club, goals] = r;
  add({ id: `pb_${y}`, d: "premier", lv: level(y, 2018, 2004), g: "pb" + y, q: `Who was the Premier League's top scorer in ${season(y)}?`, a: n, w: near(T.plBoots, i, (x) => x[1]), p: 1, x: `${goals} goals for ${club}.` });
});

// ---- Words ----
const HOME = { positions: "roles", tactics: "tactics", words: "words", skills: "words" };
for (const [kind, list] of Object.entries({ positions: W.positions, words: W.words, skills: W.skills, tactics: W.tactics })) {
  for (const [id, lv, word, def, note, o = {}] of list) {
    const clash = new Set([id, ...(o.not || [])]);
    const pool = list.filter((x) => !clash.has(x[0]) && !(x[5]?.not || []).includes(id));
    add({ id: `t_${id}_d`, d: HOME[kind], lv, g: "t" + id, q: kind === "positions" ? `What is this role: ${word}?` : `What does this mean: ${word}?`, a: def, w: pool.map((x) => x[3]), tap: 1, x: note, big: word });
    add({ id: `t_${id}_w`, d: HOME[kind], lv, g: "t" + id, after: `t_${id}_d`, q: `Which word is this? ${def}.`, a: word, w: pool.map((x) => x[2]), alt: o.alt, x: note });
  }
}

// ---- Single questions ----
for (const [deck, list] of [["moments", F.moments], ["people", F.people], ["clubs", F.clubs], ["nations", F.nations], ["rules", F.rules]]) {
  const short = deck.slice(0, 2);
  for (const [id, lv, q, a, w, x, o = {}] of list) add({ id: `${short}_${id}`, d: deck, lv, g: o.g || `${short}_${id}`, q, a, w, x, ...(o.tap && { tap: 1 }), alt: o.alt });
}
for (const [id, lv, q, a, w, x, o = {}] of F.history) add({ id: `ru_${id}`, d: "moments", lv, g: o.g || `ru_${id}`, q, a, w, x, ...(o.tap && { tap: 1 }), alt: o.alt });

// ---- The other kinds ----
// k says which: tf, multi, order, match or num. None of them is ever typed. `a` is the answer in words, for Progress.
const KINDS = {
  pick: ([q, a, w, x, o = {}]) => ({ q, a, w, x, ...(!o.type && { tap: 1 }), alt: o.alt, o }),
  tf: ([q, yes, x, o]) => ({ k: "tf", q, a: yes ? "True" : "False", w: [yes ? "False" : "True"], x, o }),
  multi: ([q, r, w, x, o]) => ({ k: "multi", q, a: r.join(", "), r, w, x, o }),
  order: ([q, r, x, o]) => ({ k: "order", q, a: r.join(", then "), r, w: [], x, o }),
  match: ([q, m, x, o]) => ({ k: "match", q, a: m.map((p) => p.join(": ")).join("; "), m, w: [], x, o }),
  num: ([q, v, n, x, o]) => ({ k: "num", q, a: n.say, v, n: { lo: n.lo, hi: n.hi, st: n.st, ...(n.unit && { u: n.unit }), ...(n.tol && { tol: n.tol }) }, w: [], x, o }),
};
const SHORT = { rules: "ru", tactics: "ta", setpieces: "sp", craft: "cr", formations: "fo" };
function put(d, kind, [id, lv, ...rest]) {
  const { o = {}, ...c } = KINDS[kind](rest), full = `${SHORT[d] || d.slice(0, 2)}_${id}`;
  add({ id: full, d, lv, g: o.g || full, ...c, ...(c.k && { tap: 1 }), ...(o.gs && { gs: o.gs }), ...(o.b && { b: o.b }) });
}
for (const [d, set] of [["rules", L], ["tactics", P.tactics], ["setpieces", P.setpieces], ["craft", P.craft]])
  for (const kind of Object.keys(KINDS)) for (const row of set[kind] || []) put(d, kind, row);
for (const kind of ["tf", "multi", "order", "match", "num"]) for (const [d, ...row] of Q[kind]) put(d, kind, row);
// Formations. Questions about one share a group, and one that lists several shapes belongs to all of theirs.
for (const f of B.formations) add({ id: `fo_id-${f.id}`, d: "formations", lv: f.lv, g: "f_" + f.id, q: "Which formation is this?", a: f.n, w: B.formations.filter((x) => x !== f && !f.not.includes(x.id)).map((x) => x.n), tap: 1, b: [f.id, "paper", []],
  x: (/^\d[–\d]+$/.test(f.n) ? `Count from the back: ${f.n.split("–").join(", ").replace(/, (\d)$/, " and $1")}. ` : "") + f.about });
for (const kind of Object.keys(KINDS)) for (const row of B.questions[kind]) {
  const o = row.at(-1), said = kind === "pick" || kind === "tf" ? [] : [...row[3], ...(kind === "multi" ? row[4] : [])].flat();
  const gs = B.formations.filter((f) => f.id !== o.f && said.some((t) => t === f.n || t === f.n.split(" ").at(-1) || (f.id === "diamond" && t === "Diamond"))).map((f) => "f_" + f.id);
  put("formations", kind, [...row.slice(0, -1), { ...o, g: "f_" + o.f, ...(gs.length && { gs }) }]);
}
// From the tables: these share a day with none of the rows they give away (gs).
const ROW = { worldCups: "wc", goldenBoots: "gb", ballonDor: "bd", europeanCups: "cl", euros: "eu", premierLeague: "pl", plBoots: "pb" };
for (const [d, id, lv, kind, q, table, col, list, x] of Q.years) {
  const got = list.map((y) => { const r = T[table].find((r) => r[0] === y); if (!r) throw new Error(`${id}: no ${y} in ${table}`); return [String(y), r[col]]; });
  if (new Set(got.map((r) => r[1])).size < got.length) throw new Error(`${id}: the same answer twice`);
  const o = { gs: list.map((y) => ROW[table] + y) };
  put(d, kind, kind === "match" ? [id, lv, q, got, x, o] : [id, lv, q, got.map((r) => r[1]), join(list.slice(0, -1).join(", ") + " and " + list.at(-1) + ".", x), o]);
}

// ---- Pictures ----
// pics: a name used in a question or an answer -> its picture. A file for a player, a manager or a flag; for a club
// without a crest we may use, its colours, which the page draws as a shield.
const pics = {};
const shot = (f) => { const file = path.join(root, "images", f); return fs.existsSync(file) ? `images/${f}?${crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 6)}` : null; };
const slug = (n) => norm(n).replace(/ /g, "-");
for (const [n, code] of Object.entries(I.nations)) { const f = shot(`flags/${code}.webp`); if (f) pics[n] = { f, k: "flag" }; else console.log("no flag:", n); }
for (const [n, c] of Object.entries(I.clubs)) { const f = shot(`crests/${slug(n)}.webp`); pics[n] = f ? { f, k: "crest" } : { k: "club", c }; }
const credits = JSON.parse(fs.readFileSync(path.join(root, "tools/picture-credits.json"), "utf8"));
for (const [n] of I.people) { const f = shot(`people/${slug(n)}.webp`); if (f && credits[slug(n)]) pics[n] = { f, k: "face" }; }
// ---- The profiles in Players ----
const fail = (m) => { throw new Error(m); };
const videos = new Map(S.videos.trim().split("\n").map((l) => { const [id, ...rest] = l.split("|"); return [id, rest]; }));
const POS = { G: "Goalkeepers", D: "Defenders", M: "Midfielders", F: "Forwards" }, thisYear = +S.asOf.slice(0, 4), born = new Set(), LEVEL = new Map(I.people.map((p) => [p[0], p[1]]));
const profiles = S.groups.flatMap(([g]) => S[g].map(({ p, job, caps, v, see, ...r }) => {
  const bad = (m) => fail(`players.mjs, ${r.n}: ${m}`), day = (t) => /^\d{4}-\d\d-\d\d$/.test(t) && new Date(t).toISOString().startsWith(t);
  if (born.has(slug(r.n))) bad("is there twice"); born.add(slug(r.n));
  if (!day(r.b) || (r.d && !day(r.d))) bad("a date is wrong");
  if (g === "kid" && new Date(S.asOf) - new Date(r.b) >= 22 * 365.25 * 86400e3) bad("is over 21, so no wonderkid");
  if (!(r.h > 1.5 && r.h < 2.1)) bad("height");
  if (!pics[r.c]?.f) bad(`no flag for ${r.c}`);
  if (!POS[p[0]] || p[1] !== " ") bad("position");
  if (r.good.length < 3) bad("fewer than three strengths");
  const jobs = job.map((t) => /^(\d{4}|\d{4}–(?:\d{4})?|–\d{4}) ([^()]+?)(?: \((.+)\))?$/.exec(t)?.slice(1).map((x) => x || "") || bad(`can't read "${t}"`));
  for (const [y] of jobs) if (y.match(/\d{4}/g).some((x, i, l) => +x > thisYear || x < l[0])) bad(`years ${y}`);
  const teams = caps.map((t) => /^(?:(\D+) )?(\d{4}) (?:(\d{4}) )?(\d+) (\d+)$/.exec(t)?.slice(1).map((x, i) => (i === 0 ? x || r.c : +x || 0)) || bad(`can't read "${t}"`));
  if (LEVEL.get(r.n) == null) bad("not in pictures.mjs");
  const film = (id) => { const row = videos.get(id); if (!row) bad(`no video ${id} in the list`); videos.delete(id); return [id, ...row]; };
  if (!pics[r.n] === !see) bad(see ? "has a photo now, so take `see` out" : "has no photo, so needs a video in `see` that shows the face");
  return { id: slug(r.n), g, lv: LEVEL.get(r.n), ...r, p: p.slice(2), pos: p[0], job: jobs, caps: teams, v: film(v), ...(see && { see: film(see) }) };
}));
if (videos.size) fail(`players.mjs: nobody uses these videos: ${[...videos.keys()]}`);

// "Who is this?" for everyone well known enough to be worth recognising. The wrong answers are of the same sort.
for (const [n, lv, sort] of I.people) {
  if (!lv || !pics[n]) continue;
  const rest = I.people.filter((p) => p[0] !== n && p[2] === sort), w = [...rest.filter((p) => p[1] === lv), ...rest.filter((p) => p[1] !== lv)].map((p) => p[0]);
  const p = profiles.find((x) => x.n === n);
  add({ id: `who_${slug(n)}`, d: p ? "players" : "people", lv, g: `who_${slug(n)}`, q: "Who is this?", a: n, w: w.slice(0, 12), p: 1, face: n, x: I.about[n] || p?.why || "" });
}
// Then his club, for the better known and the wonderkids, and his career, for the best known. Never on the same day (g).
for (const p of profiles) {
  const id = slug(p.n), more = { d: "players", lv: Math.min(3, p.lv + 1), g: `who_${id}`, after: `who_${id}` }, club = clubCard(p, profiles), career = careerCard(p, profiles);
  if (!p.lv || !pics[p.n]) continue;
  if (club && club.w.length > 2 && (p.lv < 3 || p.g === "kid")) add({ id: `pc_${id}`, ...more, ...club });
  if (career && p.lv === 1) add({ id: `pj_${id}`, ...more, ...career, p: 1 });
}

// ---- What can be typed ----
// A person can be answered by surname, unless the surname alone is another answer's too.
const people = new Map();
for (const c of cards) if (c.p || ["moments", "people"].includes(c.d)) people.set(c.a, c);
const PARTICLES = new Set(["van", "de", "di", "der", "del", "la", "von"]);
function surname(n) {
  const w = n.split(" ");
  if (w.length < 2) return null;
  let i = w.length - 1;
  while (i > 1 && PARTICLES.has(w[i - 1].toLowerCase())) i--;
  return w.slice(i).join(" ");
}
const isPerson = (c) => c.p || (["moments", "people"].includes(c.d) && /^(Who|Whose|Which (player|goalkeeper|manager|coach|defender|dribbler|German|Colombian|Manchester United player|West Germany goalkeeper|Italian forward|Brazil captain|Northern Irish|Milan manager|Dynamo))/.test(c.q));
for (const c of cards) {
  if (c.tap) { delete c.alt; continue; }
  const s = new Set([c.a, ...(c.alt || []), ...(ALIASES[c.a] || [])].map(norm));
  if (isPerson(c)) { const sn = surname(c.a); if (sn) { s.add(norm(sn)); const last = norm(c.a.split(" ").at(-1)); if (last.length > 3) s.add(last); } }
  c.alt = [...s].filter(Boolean);
  // Short enough to build from letter tiles: the whole answer, or a person's surname.
  const tile = [norm(c.a), isPerson(c) && surname(c.a) && norm(surname(c.a))].find((t) => t && /^[a-z ]+$/.test(t) && t.replace(/ /g, "").length >= 4 && t.replace(/ /g, "").length <= 11);
  if (tile) c.tl = tile;
  delete c.p;
}
for (const c of cards) {
  delete c.p; if (!c.x) delete c.x;
  const np = Object.entries(I.not).filter(([id]) => c.id.startsWith(id)).flatMap((x) => x[1]).filter((n) => JSON.stringify(c).includes(n));
  if (np.length) c.np = np;
}

// ---- Checks ----
const ids = new Set();
for (const c of cards) {
  if (ids.has(c.id)) fail(`Two cards are called ${c.id}`);
  ids.add(c.id);
  if (!/^[a-z0-9_-]+$/.test(c.id)) fail(`${c.id}: only a-z, 0-9, _ and - in an id`);
  c.w = [...new Set(c.w)].slice(0, 30);
  if (!c.k && c.w.length < 3) fail(`${c.id} has fewer than three wrong answers`);
  if (c.k === "multi" && (c.r.length < 2 || c.w.length < 2 || c.r.some((r) => c.w.includes(r)))) fail(`${c.id}: at least two right and two wrong`);
  if (c.k === "match" && (new Set(c.m.map((p) => p[0])).size < c.m.length || new Set(c.m.map((p) => p[1])).size < c.m.length)) fail(`${c.id} has the same thing twice`);
  if (c.k === "num" && (c.v < c.n.lo || c.v > c.n.hi || (c.v - c.n.lo) % c.n.st)) fail(`${c.id}: the slider can't reach the answer`);
  // Yards always come with metres, in the same piece of text.
  for (const t of [c.q, c.a, c.x, ...c.w, ...(c.r || []), ...(c.m || []).flat()]) if (((t || "").match(/\byards?\b/g) || []).length > ((t || "").match(/\d m\b|metre/g) || []).length) fail(`${c.id}: yards without metres: ${t}`);
  if (c.w.includes(c.a)) fail(`${c.id} offers its own answer as a wrong one`);
}
for (const c of cards) if (c.after && !ids.has(c.after)) fail(`${c.id} comes after ${c.after}, which doesn't exist`);

// ---- The order they are taught in ----
// Half and half: one from On the pitch, one from General Knowledge, for as long as both last. Inside a half it goes level
// by level, with the topics mixed and each spread evenly over the level. Within a topic the newest years come first.
const lines = parts.map((part) => {
  const order = [], own = decks.filter((d) => d.p === part.id);
  for (const lv of [1, 2, 3]) {
    const slots = [];
    own.forEach((d, k) => {
      let mine = cards.filter((c) => c.d === d.id && c.lv === lv);
      const year = (c) => +(/_(\d{4})/.exec(c.id)?.[1] || 0);
      const sets = {};
      // Every kind of question is spread over the topic too, so no day is all of one sort.
      for (const c of mine) (sets[c.d === "players" ? c.id.slice(0, 3) : c.face ? "face" : c.k || (year(c) ? c.id.replace(/\d{4}/, "") : "rest")] ||= []).push(c);
      mine = Object.values(sets).map((l) => l.sort((a, b) => year(b) - year(a))).flatMap((l) => l.map((c, i) => [(i + 0.5) / l.length, c])).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      mine.forEach((c, i) => slots.push([(i + (k + 1) / (own.length + 1)) / mine.length, c]));
    });
    order.push(...slots.sort((a, b) => a[0] - b[0]).map((x) => x[1]));
  }
  // Two in every five are something other than picking from four, for as long as they last (after that, enough questions
  // have stuck to be spelt or typed). The ones made from several years come after those that stand alone.
  const other = order.filter((c) => c.k).sort((a, b) => a.lv - b.lv || !!a.gs - !!b.gs), rest = order.filter((c) => !c.k), out = [];
  while (other.length || rest.length) { const from = [1, 4].includes(out.length % 5) && other.length || !rest.length ? other : rest; out.push(from.shift()); }
  return out;
});
const order = [];
for (let i = 0; i < Math.max(...lines.map((l) => l.length)); i++) for (const l of lines) if (l[i]) order.push(l[i]);
if (order.length !== cards.length) fail("some cards have no place in the order");

fs.mkdirSync(path.join(root, "data"), { recursive: true });
fs.writeFileSync(path.join(root, "data/data.js"), "// Written by tools/build.mjs: don't edit by hand.\nexport default " + JSON.stringify({ parts, decks, pics, cards: order }).replace(/\},\{"id"/g, '},\n{"id"') + ";\n");

// ---- Players ----
fs.writeFileSync(path.join(root, "data/players.js"), "// Written by tools/build.mjs from tools/content/players.mjs: don't edit by hand.\nexport default " + JSON.stringify({ asOf: S.asOf, groups: S.groups, pos: POS, list: profiles }).replace(/\},\{"id"/g, '},\n{"id"') + ";\n");

// ---- Tactics ----
const spots = (t, f) => { const l = t.split(" ").map((p) => p.split(",").map(Number)); if (l.length !== 11 || l.some(([x, y]) => !(x >= 5 && x <= 95 && y >= 5 && y <= 97))) fail(`formations.mjs, ${f.n}: eleven players, all on the pitch`); return l; };
const shapes = B.formations.map(({ lv, not, ...f }) => {
  const bad = (m) => fail(`formations.mjs, ${f.n}: ${m}`), adds = (n) => n.split("–").reduce((a, b) => a + +b, 0) === 10;
  f.who = f.who.split(" "); for (const k of ["paper", "on", "off"]) f[k] = spots(f[k], f);
  if (f.who.length !== 11) bad("eleven labels"); if (!f.becomes.every(adds) || (/^[\d–]+$/.test(f.n) && !adds(f.n))) bad("the numbers don't add up to ten");
  if (!B.groups.some(([g]) => g === f.g)) bad("group"); for (const x of not) if (!B.formations.some((y) => y.id === x)) bad(`no formation ${x}`);
  if (f.jobs.some((j) => j[1].some((i) => !f.who[i]))) bad("a job for nobody"); for (const id of f.also) if (!ids.has(id)) bad(`no question ${id}`);
  for (const t of JSON.stringify(f).match(/[^"]*\b(?:yards|metres)\b[^"]*/g) || []) if (!/yards/.test(t) || !/metres/.test(t)) bad(`metres and yards together: ${t}`);
  return f;
});
for (const c of cards) if (c.b && (!shapes.some((f) => f.id === c.b[0]) || !["paper", "on", "off"].includes(c.b[1]) || c.b[2].some((i) => !(i >= 0 && i < 11)))) fail(`${c.id}: no such board`);
fs.writeFileSync(path.join(root, "data/tactics.js"), "// Written by tools/build.mjs from tools/content/formations.mjs: don't edit by hand.\nexport default " + JSON.stringify({ groups: B.groups, list: shapes }).replace(/\},\{"id"/g, '},\n{"id"') + ";\n");

// ---- Offline list ----
// Who took each photo that is used, for Settings.
fs.writeFileSync(path.join(root, "data/credits.js"), "// Written by tools/build.mjs from tools/picture-credits.json.\nexport default " + JSON.stringify(Object.entries(credits)
  .filter(([k]) => fs.existsSync(path.join(root, k.endsWith("-crest") ? `images/crests/${k.slice(0, -6)}.webp` : `images/people/${k}.webp`))).map(([, c]) => c)).replace(/\},\{/g, "},\n{") + ";\n");
const files = ["index.html", "style.css", "app.js", "core.js", "text.js", "quiz.js", "config.js", "data/data.js", "data/players.js", "data/tactics.js", "data/credits.js", "vendor/ts-fsrs.js", "manifest.webmanifest",
  "fonts/bricolage-grotesque.woff2", "fonts/instrument-sans.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const pictures = Object.values(pics).map((p) => p.f).filter(Boolean);
const swPath = path.join(root, "sw.js"), sw = fs.readFileSync(swPath, "utf8");
const hash = crypto.createHash("sha256");
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(root, f)));
hash.update(pictures.join());
hash.update(sw.replace(/\/\/ version: .*/, ""));
const version = hash.digest("hex").slice(0, 12);
fs.writeFileSync(path.join(root, "sw-assets.js"), `// Written by tools/build.mjs: don't edit by hand.\nself.VERSION = "${version}";\nself.ASSETS = ${JSON.stringify(["./", ...files])};\n// Kept apart from the rest, so a new version fetches only the ones that changed.\nself.PICTURES = ${JSON.stringify(pictures)};\n`);
fs.writeFileSync(swPath, sw.replace(/\/\/ version: .*/, `// version: ${version}`));
console.log(`${order.length} cards (${[1, 2, 3].map((l) => order.filter((c) => c.lv === l).length).join(", ")} by level), version ${version}`);
for (const d of decks) console.log(`  ${d.p} ${d.n}: ${order.filter((c) => c.d === d.id).length}`);
console.log("Players:", S.groups.map(([g, n]) => `${n} ${S[g].length}`).join(", "), "| no photo:", profiles.filter((p) => !pics[p.n]).map((p) => p.n).join(", ") || "none");
console.log(Object.entries(Object.groupBy(order, (c) => c.face ? "face" : c.k || "pick")).map(([k, l]) => `${k} ${l.length}`).join(", "), "|", pictures.length, "pictures");
