// Builds what the site loads. Run from the project folder:  node tools/build.mjs
// What Train asks:
//   tools/content/session.mjs   the questions written for it      scenes.mjs    the match situations
//   tools/content/tables.mjs    year-by-year winners, turned into questions here; also the tables in Learn
//   tools/content/players.mjs, pictures.mjs    faces, clubs and careers (people.mjs), and who and what has a picture
//   tools/content/formations.mjs    the boards and pages in Tactics, and the questions about shapes and coaches
// What Learn shows, and what an explanation in session.mjs can borrow ("=ru_boot"):
//   tools/content/laws.mjs, playing.mjs, facts.mjs, terms.mjs, formations.mjs
// Writes data/data.js (the questions, in the order they are met), data/learn.js, data/players.js, data/tactics.js,
// data/credits.js and sw-assets.js (the files kept for offline use, with a version that changes whenever any of them
// does), and stamps that version into sw.js.
//
// A question's id is what a learner's progress is filed under: never change or reuse one that has been published.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import * as T from "./content/tables.mjs";
import * as W from "./content/terms.mjs";
import * as F from "./content/facts.mjs";
import * as L from "./content/laws.mjs";
import * as P from "./content/playing.mjs";
import * as I from "./content/pictures.mjs";
import * as K from "./content/kits.mjs";
import { events } from "./content/events.mjs";
import * as S from "./content/players.mjs";
import * as B from "./content/formations.mjs";
import * as N from "./content/session.mjs";
import { scenes, positions } from "./content/scenes.mjs";
import { norm } from "../text.js";
import { clubCard, careerCard } from "./people.mjs";

const root = path.resolve(import.meta.dirname, "..");
// Two halves, asked by turns: what makes you a better player, and knowing the game.
const decks = [
  { id: "laws", p: "pitch", n: "Laws" },
  { id: "tactics", p: "pitch", n: "Tactics" },
  { id: "formations", p: "pitch", n: "Formations" },
  { id: "setpieces", p: "pitch", n: "Set pieces" },
  { id: "craft", p: "pitch", n: "On the ball and off it" },
  { id: "words", p: "pitch", n: "Football words" },
  { id: "players", p: "game", n: "Players" },
  { id: "winners", p: "game", n: "Winners and finals" },
  { id: "history", p: "game", n: "Football history" },
];
const fail = (m) => { throw new Error(m); };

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

// ---- The library: what was written and checked first. Learn shows it, and session.mjs borrows its explanations ----
const KINDS = {
  pick: ([q, a, w, x, o = {}]) => ({ q, a, w, x, ...(!o.type && { tap: 1 }), alt: o.alt, o }),
  tf: ([q, yes, x, o]) => ({ k: "tf", q, a: yes ? "True" : "False", w: [yes ? "False" : "True"], x, o }),
  multi: ([q, r, w, x, o]) => ({ k: "multi", q, a: r.join(", "), r, w, x, o }),
  order: ([q, r, x, o]) => ({ k: "order", q, a: r.join(", then "), r, w: [], x, o }),
  match: ([q, m, x, o]) => ({ k: "match", q, a: m.map((p) => p.join(": ")).join("; "), m, w: [], x, o }),
  num: ([q, v, n, x, o]) => ({ k: "num", q, a: n.say, v, n: { lo: n.lo, hi: n.hi, st: n.st, ...(n.unit && { u: n.unit }), ...(n.tol && { tol: n.tol }) }, w: [], x, o }),
};
const library = new Map(), keep = (id, c) => { if (library.has(id)) fail(`the library has two of ${id}`); library.set(id, c); };
for (const [d, set] of [["ru", L], ["ta", P.tactics], ["sp", P.setpieces], ["cr", P.craft], ["fo", B.questions]])
  for (const kind of Object.keys(KINDS)) for (const [id, lv, ...rest] of set[kind] || []) keep(`${d}_${id}`, { lv, ...KINDS[kind](rest) });
for (const [d, list] of [["mo", F.moments], ["pe", F.people], ["cl", F.clubs], ["na", F.nations], ["ru", F.rules], ["ru", F.history]])
  for (const [id, lv, q, a, , x] of list) keep(`${d}_${id}`, { lv, q, a, x });
for (const list of [W.positions, W.words, W.skills, W.tactics]) for (const [id, lv, word, def, note] of list) keep(`t_${id}_d`, { lv, q: word, a: def, x: note });

// ---- The questions ----
const cards = [];
const add = (c) => cards.push(c);
const join = (...bits) => bits.filter(Boolean).join(" ");
// Written by hand. One that borrows an explanation shares a group with every other that borrows the same.
const borrow = (id, x) => { if (!x.startsWith("=")) return { g: id, x }; const from = library.get(x.slice(1)); if (!from?.x) fail(`${id}: nothing to borrow at ${x}`); return { g: x.slice(1), x: from.x }; };
for (const d of ["laws", "tactics", "setpieces", "craft", "formations", "history"]) for (const [kind, rows] of Object.entries(N[d])) for (const row of rows) {
  const about = d === "formations" ? row.at(-1) : "", [id, lv, ...rest] = about ? row.slice(0, -1) : row, { o, ...c } = KINDS[kind](rest), { g, x } = borrow(id, c.x);
  if (about && !B.formations.some((f) => f.id === about)) fail(`${id}: no formation ${about}`);
const person = d === "history" && !c.k && /^(Who|Which (coach|player|midfielder|left winger|number 10)|With which teammate)/.test(c.q) && !/ and /.test(c.q);   // these can be typed later on
  add({ id, d, lv, g, ...(about && { gs: ["f_" + about] }), ...c, x, tap: person ? 0 : 1, ...(person && { p: 1 }) });
}
// Match situations: `s` is the name of the board. They are asked on their own, or one every few questions.
for (const [s, c] of Object.entries(scenes)) add({ id: `sc_${s}`, d: c.d, lv: c.lv, g: `sc_${s}`, q: c.q, a: c.a, w: c.w, x: c.x, tap: 1, s, pos: c.pos, role: c.role });
// Football words: what happens, and the word for it.
for (const [kind, list] of Object.entries(N.terms)) for (const [id, q] of Object.entries(list)) {
  const row = W[kind].find((r) => r[0] === id) || fail(`no term ${id}`), [, lv, word, def, note, o = {}] = row;
  add({ id: `wo_${id}`, d: "words", lv, g: `t_${id}_d`, q, a: word, w: W[kind].filter((r) => r[0] !== id && !(o.not || []).includes(r[0]) && !(r[5]?.not || []).includes(id)).map((r) => r[2]), alt: o.alt, x: `${def}. ${note}` });
}

// ---- From the tables: finals told from the other side, since the winners of the best-known ones are no question ----
// The wrong answers for a row of a table: the answers of the rows nearest to it in time.
function near(rows, i, get, also = []) {
  const right = get(rows[i]), out = [...also], twin = (x, y) => SAME.some((s) => s.includes(x) && s.includes(y)), bad = (x) => x === right || twin(x, right);
  const order = rows.map((r, j) => [Math.abs(j - i), j]).sort((a, b) => a[0] - b[0]);
  for (const [, j] of order) if (out.length < 7 && !out.includes(get(rows[j])) && !out.some((x) => twin(x, get(rows[j])))) out.push(get(rows[j]));
  return out.filter((x) => !bad(x));
}
const the = (n, start) => (/^(Netherlands|United States|Soviet Union|Czech Republic)$/.test(n) ? (start ? "The " : "the ") + n : n);
const over = (score) => (/penalties/.test(score) ? "on penalties" : score.replace(" after extra time", "") + (/extra/.test(score) ? " after extra time" : ""));
const lv = (y, from, to) => (y >= from && y <= to ? 1 : y > to || y >= from - 24 ? 2 : 3);
T.worldCups.forEach((r, i) => {
  const [y, w, l, score, host, note] = r; if (y === 1950) return;
  if (y < 2018) add({ id: `wc_${y}_w`, d: "winners", lv: lv(y, 1974, 2006), g: "wc" + y, q: `${the(l, 1)} lost the ${y} World Cup final. Who beat them?`, a: w, w: near(T.worldCups, i, (x) => x[1]).filter((x) => x !== l), x: join(`${the(w, 1)} won it ${over(score)}.`, note) });
  add({ id: `wc_${y}_l`, d: "winners", lv: lv(y, 1974, 2010), g: "wc" + y, q: `Who did ${the(w)} beat in the ${y} World Cup final?`, a: l, w: near(T.worldCups, i, (x) => x[2], [w]).filter((x) => x !== w), x: join(`It finished ${score}.`, note) });
});
T.goldenBoots.forEach((r, i) => {
  const [y, n, c, goals] = r; if (y >= 2022) return;
  add({ id: `gb_${y}`, d: "winners", lv: lv(y, 1982, 2014), g: "gb" + y, q: `Who was top scorer at the ${y} World Cup, with ${goals} goals for ${the(c)}?`, a: n, w: near(T.goldenBoots, i, (x) => x[1]), p: 1, x: y === 2010 ? "Villa, Sneijder and Forlán also scored five. He had more assists." : "" });
});
T.goldenBalls.forEach((r, i) => {
  const [y, n, c, note] = r; if (y >= 2014) return;
  add({ id: `gba_${y}`, d: "winners", lv: lv(y, 1990, 2010), g: "gb" + y, q: `Who was named best player of the ${y} World Cup?`, a: n, w: near(T.goldenBalls, i, (x) => x[1]), p: 1, x: join(`He played for ${the(c)}.`, note) });
});
T.ballonDor.forEach((r, i) => {
  const [y, n, club, c, note] = r; if (["Lionel Messi", "Cristiano Ronaldo"].includes(n) || y >= 2022) return;
  add({ id: `bd_${y}`, d: "winners", lv: lv(y, 1988, 2018), g: "bd" + y, q: `Who won the ${y} Ballon d'Or as ${/^[AEIO]/.test(club) ? "an" : "a"} ${club} player?`, a: n, w: near(T.ballonDor, i, (x) => x[1]), p: 1, x: join(`He played for ${the(c)}.`, note) });
});
T.ballonWomen.forEach((r, i) => {
  const [y, n, club, c, note] = r;
  add({ id: `bw_${y}`, d: "winners", lv: 3, g: "bw" + y, q: `Who won the women's Ballon d'Or in ${y}, playing for ${club}?`, a: n, w: near(T.ballonWomen, i, (x) => x[1], ["Sam Kerr", "Lucy Bronze"]), p: 1, x: join(`She plays for ${the(c)}.`, note) });
});
T.europeanCups.forEach((r, i) => {
  const [y, w, score, l, city, note] = r, cup = y >= 1993 ? "Champions League" : "European Cup", x = join(`${w} beat ${l} ${over(score)} in ${city}.`, note);
  if (y < 2022) add({ id: `cl_${y}`, d: "winners", lv: lv(y, 1988, 2013), g: "cl" + y, q: `${l} lost the ${y} ${cup} final in ${city}. Who beat them?`, a: w, w: near(T.europeanCups, i, (x) => x[1]).filter((x) => x !== l), x });
  add({ id: `cl_${y}_l`, d: "winners", lv: Math.min(3, lv(y, 1988, 2019) + (y < 1988 ? 1 : 0)), g: "cl" + y, q: `Who did ${w} beat in the ${y} ${cup} final?`, a: l, w: near(T.europeanCups, i, (x) => x[3], [w]).filter((x) => x !== w), x });
});
T.euros.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `eu_${y}`, d: "winners", lv: lv(y, 1984, 2024), g: "eu" + y, q: `Who did ${the(w)} beat in the Euro ${y} final?`, a: l, w: near(T.euros, i, (x) => x[3], [w]).filter((x) => x !== w), x: join(`They won ${over(score)}.`, note) });
});
T.womensWorldCups.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `ww_${y}`, d: "winners", lv: 3, g: "ww" + y, q: `Who did ${the(w)} beat in the ${y} Women's World Cup final?`, a: l, w: near(T.womensWorldCups, i, (x) => x[3], [w]).filter((x) => x !== w), x: join(`They won ${over(score)}.`, note) });
});
T.copas.forEach((r, i) => {
  const [y, w, score, l, note] = r;
  add({ id: `ca_${y}`, d: "winners", lv: 2, g: "ca" + y, q: `${l} lost the ${y} Copa América final. Who beat them?`, a: w, w: near(T.copas, i, (x) => x[1], ["Colombia", "Paraguay", "Ecuador"]).filter((x) => x !== l), x: join(`They won ${over(score)}.`, note) });
});
const season = (y) => `${y - 1}–${String(y).slice(2)}`.replace("1999–00", "1999–2000");
T.premierLeague.forEach((r, i) => {
  const [y, w, l, note] = r;
  add({ id: `pl_${y}`, d: "winners", lv: lv(y, 1995, 2016), g: "pl" + y, q: `${w} won the Premier League in ${season(y)}. Who finished second?`, a: l, w: near(T.premierLeague, i, (x) => x[2], [w]).filter((x) => x !== w), x: note || "" });
});
T.plBoots.forEach((r, i) => {
  const [y, n, club, goals] = r;
  add({ id: `pb_${y}`, d: "winners", lv: lv(y, 1997, 2015), g: "pb" + y, q: `Who was the Premier League's top scorer in ${season(y)}, with ${goals} goals for ${club}?`, a: n, w: near(T.plBoots, i, (x) => x[1]), p: 1, x: "" });
});

// ---- Shapes and coaches ----
for (const f of B.formations) {
  const about = { d: "formations", lv: Math.min(3, f.lv + (f.g === "old" ? 1 : 0)), tap: 1 }, others = (i) => [...new Set(B.formations.map((o) => o.becomes[i]))].filter((n) => n !== f.becomes[i] && n !== f.n), an = (n) => (/^[18]/.test(n) ? "an" : "a");
  if (f.g !== "old") for (const [i, phase, when] of [[0, "on", "with the ball"], [1, "off", "without the ball"]]) if (f.becomes[i] !== f.n)
    add({ id: `for_${f.id}_${phase}`, ...about, g: `f_${f.id}`, q: `This is ${an(f.n)} ${f.n} ${when}. What has it become?`, a: f.becomes[i], w: others(i), b: [f.id, phase, []], x: phase === "on" ? f.about : f.more });
  f.used.forEach(([team, boss, when], i) => {
    const both = (o) => o.used.some((u) => u[0] === team && u[1] === boss), w = B.formations.filter((o) => o !== f && !f.not.includes(o.id) && !both(o)).map((o) => o.n);
    if (f.g !== "old" && !B.formations.some((o) => o !== f && both(o))) add({ id: `coach_${f.id}_${i}`, ...about, lv: 2, g: `f_${f.id}`, q: `${team} under ${boss}, ${when[0].toLowerCase() + when.slice(1)}. Which shape are they known for?`, a: f.n, w, x: f.used[i][3] });
  });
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

// "Who is this?" for everyone well known enough to be worth recognising, the ones everybody knows last of all. The wrong
// answers are of the same sort. Then the clubs of the less obvious, and careers.
for (const [n, known, sort] of I.people) {
  if (!known || !pics[n]) continue;
  const rest = I.people.filter((p) => p[0] !== n && p[2] === sort), w = [...rest.filter((p) => p[1] === known), ...rest.filter((p) => p[1] !== known)].map((p) => p[0]), p = profiles.find((x) => x.n === n);
  if (!p) continue;
  const id = slug(n), more = { d: "players", g: `who_${id}` }, club = clubCard(p, profiles), career = careerCard(p, profiles);
  add({ id: `who_${id}`, ...more, lv: [3, 1, 2][known - 1], q: "Who is this?", a: n, w: w.slice(0, 12), p: 1, face: n, x: I.about[n] || p.why });
  if (club && club.w.length > 2 && (known < 3 || p.g === "kid")) add({ id: `pc_${id}`, ...more, lv: p.g === "legend" ? 1 : 2, after: `who_${id}`, ...club });
  if (career && known < 3) add({ id: `pj_${id}`, ...more, lv: known, ...career, p: 1 });
}

// ---- What can be typed ----
// A person can be answered by surname, unless the surname alone is another answer's too.
const people = new Map();
for (const c of cards) if (c.p) people.set(c.a, c);
const PARTICLES = new Set(["van", "de", "di", "der", "del", "la", "von"]);
function surname(n) {
  const w = n.split(" ");
  if (w.length < 2) return null;
  let i = w.length - 1;
  while (i > 1 && PARTICLES.has(w[i - 1].toLowerCase())) i--;
  return w.slice(i).join(" ");
}
const isPerson = (c) => c.p;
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
  for (const t of [c.q, c.a, c.x, ...c.w, ...(c.r || []), ...(c.m || []).flat()]) if (((t || "").replace(/six-yard/g, "").match(/\byards?\b/g) || []).length > ((t || "").match(/\d m\b|metre/g) || []).length) fail(`${c.id}: yards without metres: ${t}`);
  if (c.w.includes(c.a)) fail(`${c.id} offers its own answer as a wrong one`);
}
for (const c of cards) if (c.after && !ids.has(c.after)) fail(`${c.id} comes after ${c.after}, which doesn't exist`);

// ---- The order they are met in ----
// Two from the pitch for each one about the game, for as long as both last. On the pitch it goes level by level, with the
// topics mixed and each spread evenly over the level; about the game, the topics take turns, because one is far larger.
const lines = ["pitch", "game"].map((part) => {
  const order = [], own = decks.filter((d) => d.p === part);
  for (const level of [1, 2, 3]) {
    const slots = [];
    own.forEach((d, k) => {
      const sets = {};
      for (const c of cards) if (c.d === d.id && c.lv === level && !c.s) (sets[c.d === "players" || c.d === "winners" ? c.id.split("_")[0] + (/_l$/.test(c.id) ? "l" : "") : c.k || c.id.split("_")[0].slice(0, 3)] ||= []).push(c);
      const mine = Object.values(sets).map((l) => l.map((c) => [crypto.createHash("sha256").update(c.id).digest("hex"), c]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map((x) => x[1])).flatMap((l) => l.map((c, i) => [(i + 0.5) / l.length, c])).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      mine.forEach((c, i) => slots.push([part === "game" ? i + (k + 1) / (own.length + 1) : (i + (k + 1) / (own.length + 1)) / mine.length, c]));
    });
    order.push(...slots.sort((a, b) => a[0] - b[0]).map((x) => x[1]));
  }
  return order;
});
const order = [], [pitch, game] = lines;
while (pitch.length || game.length) order.push(...pitch.splice(0, 2), ...game.splice(0, 1));
const mixed = (c) => crypto.createHash("sha256").update(c.id).digest("hex");   // so the positions take turns
order.push(...cards.filter((c) => c.s).sort((a, b) => a.lv - b.lv || (mixed(a) < mixed(b) ? -1 : 1)));
if (order.length !== cards.length) fail("some questions have no place in the order");

const write = (file, from, value, split = /\},\{"id"/g, by = '},\n{"id"') => fs.writeFileSync(path.join(root, "data", file), `// Written by tools/build.mjs${from && " from tools/content/" + from}: don't edit by hand.\nexport default ${JSON.stringify(value).replace(split, by)};\n`);
fs.mkdirSync(path.join(root, "data"), { recursive: true });
const faces = Object.fromEntries(Object.entries(pics).filter(([, p]) => p.k === "face"));   // the page shows only these
write("kits.js", "kits.mjs and pictures.mjs", { ...I.clubs, ...K.clubs, ...K.nations, ...K.also }, /\],"/g, '],\n"');
write("data.js", "", { decks, pics: faces, cards: order });
write("players.js", "players.mjs", { asOf: S.asOf, groups: S.groups, pos: POS, list: profiles });

// ---- Tactics ----
const spots = (t, f) => { const l = t.split(" ").map((p) => p.split(",").map(Number)); if (l.length !== 11 || l.some(([x, y]) => !(x >= 5 && x <= 95 && y >= 5 && y <= 97))) fail(`formations.mjs, ${f.n}: eleven players, all on the pitch`); return l; };
const shapes = B.formations.map(({ lv, not, ...f }) => {
  const bad = (m) => fail(`formations.mjs, ${f.n}: ${m}`), adds = (n) => n.split("–").reduce((a, b) => a + +b, 0) === 10;
  f.who = f.who.split(" "); for (const k of ["paper", "on", "off"]) f[k] = spots(f[k], f);
  if (f.who.length !== 11) bad("eleven labels"); if (!f.becomes.every(adds) || (/^[\d–]+$/.test(f.n) && !adds(f.n))) bad("the numbers don't add up to ten");
  if (!B.groups.some(([g]) => g === f.g)) bad("group"); for (const x of not) if (!B.formations.some((y) => y.id === x)) bad(`no formation ${x}`);
  if (f.jobs.some((j) => j[1].some((i) => !f.who[i]))) bad("a job for nobody"); for (const id of f.also) if (!library.has(id)) bad(`no question ${id}`);
  for (const t of JSON.stringify(f).match(/[^"]*\b(?:yards|metres)\b[^"]*/g) || []) if (!/yards/.test(t) || !/metres/.test(t)) bad(`metres and yards together: ${t}`);
  return f;
});
for (const c of cards) if (c.b && (!shapes.some((f) => f.id === c.b[0]) || !["paper", "on", "off"].includes(c.b[1]) || c.b[2].some((i) => !(i >= 0 && i < 11)))) fail(`${c.id}: no such board`);
write("tactics.js", "formations.mjs, scenes.mjs", { groups: B.groups, list: shapes, scenes: Object.fromEntries(Object.entries(scenes).map(([k, { view, alt, p, from, zone, play }]) => [k, { view, alt, p, from, ...(zone && { zone }), play }])), positions });

// ---- Match situations ----
// Which team is meant must always be clear, so none of these words. "Who can't" or a noun says it better.
const VAGUE = /\b(they|their|theirs|(?<!\b(?:one|both|two|every one|each|front|all) of )(?<!in front of )them)\b/i;
for (const [n, s] of Object.entries(scenes)) {
  if (!positions[s.pos] || !s.role) fail(`scene ${n}: whose decision is it?`);
  for (const t of [s.q, s.a, ...s.w, s.x]) if (VAGUE.test(t)) fail(`scene ${n}: who is "${VAGUE.exec(t)[0]}"? ${t}`);
  for (const [k, v] of Object.entries(s.p)) if (k !== "ball" && !v[3]) fail(`scene ${n}: ${k} has no label`);
  for (const k of Object.keys(s.from)) if (!s.p[k]) fail(`scene ${n}: nobody called ${k}`);
  const at = Object.fromEntries(Object.entries(s.p).map(([k, v]) => [k, [v[1], v[2]]])), [x, y, w, h] = s.view, inside = ([a, b]) => a >= x && a <= x + w && b >= y && b <= y + h;
  if (!s.p.ball || Object.values(s.p).filter((v) => v[0] === "you").length !== 1) fail(`scene ${n}: one ball and one of you`);
  for (const [who, points] of s.play) { if (!at[who] || at[who].join() !== points[0].join()) fail(`scene ${n}: ${who} doesn't start where it stands`); at[who] = points.at(-1); if (points.length > 3) fail(`scene ${n}: at most three points`); }
  for (const p of [...Object.values(s.p).map((v) => [v[1], v[2]]), ...Object.values(at)]) if (!inside(p)) fail(`scene ${n}: ${p} is outside what is shown`);
}

// ---- Learn ----
// The laws by subject, tactics by subject, the words, and the winners. `lv` 3 in the laws is what everyone knows: left out.
const LAWS = [
  ["Offside", /^off-(?!pitch)|arm|goal-kick-off|step-off/], ["Handball", /hand|own-hand/], ["Penalties", /^pen-|double-touch|backheel|shoot-|dogso-box|hold-into/], ["Fouls and cards", /dogso|foul|swear|hit-|shield|adv|shirt|boot|captain|mouth|sin-bin|stay-on|var/],
  ["Goalkeepers", /gk-|backpass|trick|eight/], ["Free kicks and dropped balls", /fk|idfk|wall|drop|ref-hit|goal-line/], ["Corners, throw-ins and goal kicks", /corner|throw|goal-kick|restarts/], ["Players, time and the ball", /./],
];
const plain = (c) => [c.q, c.a, c.x || ""], laws = LAWS.map(([n]) => [n, []]);
for (const [id, c] of library) if (id.startsWith("ru_") && c.lv < 3 && !F.history.some((r) => "ru_" + r[0] === id)) laws[LAWS.findIndex((g) => g[1].test(id.slice(3)))][1].push(plain(c));
const moves = [["Team tactics", "ta_"], ["Set pieces", "sp_"], ["On the ball and off it", "cr_"]].map(([n, p]) => [n, [...library].filter(([id, c]) => id.startsWith(p) && !["order", "match"].includes(c.k)).map(([, c]) => plain(c))]);
const words = [["How teams play", W.tactics], ["Positions and roles", W.positions], ["Words everyone uses", W.words], ["Skills and moves", W.skills]].map(([n, l]) => [n, l.map(([, , w, def, note]) => [w, def + ".", note]).sort((a, b) => a[0].localeCompare(b[0]))]);
const last = (l) => [...l].reverse(), score = (s) => s.replace(" after extra time", " (extra time)").replace(/^(\S+), then (\S+) on penalties$/, "$1 ($2 on penalties)");
// A row: [when, who won, about it, the other side, the event, what to remember]. The other side and the event are there for their pictures.
const winners = [
  { n: "World Cup", k: "nation", l: last(T.worldCups).map(([y, w, l, s, , note]) => [y, w, y === 1950 ? "Won the final group, ahead of Brazil" : `v ${l}, ${score(s)}`, l, `world-cup-${y}`, note]) },
  { n: "Champions League and European Cup", k: "club", l: last(T.europeanCups).map(([y, w, s, l]) => [y, w, `v ${l}, ${score(s)}`, l]) },
  { n: "Ballon d'Or", k: "person", l: last([...T.ballonDor, [2020, "Not given", ""]].sort((a, b) => a[0] - b[0])).map(([y, n, c, from]) => [y, n, c, from]) },
  { n: "Premier League", k: "club", l: last(T.premierLeague).map(([y, w, l]) => [season(y), w, `Ahead of ${l}`, l]) },
  { n: "Euros", k: "nation", l: last(T.euros).map(([y, w, s, l, note]) => [y, w, `v ${l}, ${score(s)}`, l, `euro-${y}`, note]) },
  { n: "Copa América, since 2011", k: "nation", l: last(T.copas).map(([y, w, s, l, note]) => [y, w, `v ${l}, ${score(s)}`, l, `copa-america-${y}`, note]) },
  { n: "Women's World Cup", k: "nation", l: last(T.womensWorldCups).map(([y, w, s, l, note]) => [y, w, `v ${l}, ${score(s)}`, l, `womens-world-cup-${y}`, note]) },
  { n: "Women's Ballon d'Or", k: "person", l: last(T.ballonWomen).map(([y, n, c, from]) => [y, n, c, from]) },
];
// The pictures beside them. Faces are in data.js already. An event has one only where its logo or poster is free to use.
const shown = {}, whole = (what) => /^(The logo|The official poster|A poster)/.test(what);
for (const { n, k, l } of winners) for (const [y, w, , other, event] of l) {
  for (const x of k === "person" ? [other] : [w, other]) if (x) shown[x] = pics[x] || fail(`${n} ${y}: no picture for ${x}`);
  if (k === "person" && w !== "Not given" && !pics[w]?.f) fail(`${n} ${y}: no photo of ${w}`);
  const e = event && events[event], f = e && credits[event + "-event"] && shot(`events/${event}.webp`);
  if (event && !f) fail(`${n} ${y}: no picture, or nobody credited for it`);
  if (f) shown[event] = { f, k: whole(e[1]) ? "logo" : "scene", t: e[1] };
}
write("learn.js", "", { laws, moves, words, winners, pics: shown }, /\],\[/g, "],\n[");

// ---- Offline list ----
// Who took each photo that is used, for Settings.
fs.writeFileSync(path.join(root, "data/credits.js"), "// Written by tools/build.mjs from tools/picture-credits.json.\nexport default " + JSON.stringify(Object.entries(credits)
  .filter(([k]) => fs.existsSync(path.join(root, k.endsWith("-crest") ? `images/crests/${k.slice(0, -6)}.webp` : k.endsWith("-event") ? `images/events/${k.slice(0, -6)}.webp` : `images/people/${k}.webp`))).map(([, c]) => c)).replace(/\},\{/g, "},\n{") + ";\n");
const files = ["index.html", "style.css", "app.js", "core.js", "text.js", "config.js", "boards.js", "kits.js", "haptics.js", "old.js", "data/data.js", "data/kits.js", "data/learn.js", "data/players.js", "data/tactics.js", "data/credits.js", "vendor/ts-fsrs.js", "manifest.webmanifest",
  "fonts/sofia.woff2", "fonts/sofia-ext.woff2", "fonts/sofia-tight.woff2", "fonts/sofia-tight-ext.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const pictures = [...new Set([...Object.values(faces), ...Object.values(shown)].map((p) => p.f).filter(Boolean))];
const swPath = path.join(root, "sw.js"), sw = fs.readFileSync(swPath, "utf8");
const hash = crypto.createHash("sha256");
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(root, f)));
hash.update(pictures.join());
hash.update(sw.replace(/\/\/ version: .*/, ""));
const version = hash.digest("hex").slice(0, 12);
fs.writeFileSync(path.join(root, "sw-assets.js"), `// Written by tools/build.mjs: don't edit by hand.\nself.VERSION = "${version}";\nself.ASSETS = ${JSON.stringify(["./", ...files])};\n// Kept apart from the rest, so a new version fetches only the ones that changed.\nself.PICTURES = ${JSON.stringify(pictures)};\n`);
fs.writeFileSync(swPath, sw.replace(/\/\/ version: .*/, `// version: ${version}`));
console.log(`${order.length} questions (${[1, 2, 3].map((l) => order.filter((c) => c.lv === l).length).join(", ")} by level), version ${version}`);
for (const d of decks) console.log(`  ${d.p} ${d.n}: ${order.filter((c) => c.d === d.id).length}`);
console.log("Players:", S.groups.map(([g, n]) => `${n} ${S[g].length}`).join(", "), "| no photo:", profiles.filter((p) => !pics[p.n]).map((p) => p.n).join(", ") || "none");
console.log(Object.entries(Object.groupBy(order, (c) => c.face ? "face" : c.k || "pick")).map(([k, l]) => `${k} ${l.length}`).join(", "), "|", pictures.length, "pictures");
