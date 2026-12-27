// Builds what the site loads. Run from the project folder:  node tools/build.mjs
//   tools/content/tables.mjs   year-by-year winners, turned into question cards here
//   tools/content/terms.mjs    football words: each makes a word card and a meaning card
//   tools/content/facts.mjs    single questions
// Writes data/data.js (the cards, in the order they are taught) and sw-assets.js (the files kept for offline use,
// with a version that changes whenever any of them does), and stamps that version into sw.js.
//
// A card's id is what a learner's progress is filed under: never change or reuse one that has been published.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import * as T from "./content/tables.mjs";
import * as W from "./content/terms.mjs";
import * as F from "./content/facts.mjs";
import { norm } from "../text.js";

const root = path.resolve(import.meta.dirname, "..");
const decks = [
  { id: "worldcup", n: "World Cup", about: "Winners, finals, hosts and top scorers" },
  { id: "ballondor", n: "Ballon d'Or", about: "Every winner since 1956" },
  { id: "words", n: "Football words", about: "Remontada, regista, rabona and the rest" },
  { id: "europe", n: "Champions League", about: "Every European Cup winner" },
  { id: "moments", n: "Famous moments", about: "Goals, shocks and scandals" },
  { id: "records", n: "Records", about: "Who has the most of what" },
  { id: "people", n: "Players and managers", about: "Nicknames, legends and coaches" },
  { id: "clubs", n: "Clubs", about: "Derbies, grounds and nicknames" },
  { id: "nations", n: "National teams", about: "Euros, Copa América and nicknames" },
  { id: "premier", n: "Premier League", about: "Champions and top scorers" },
  { id: "rules", n: "Laws of the game", about: "Offside, distances and formats" },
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
for (const [kind, list] of Object.entries({ positions: W.positions, words: W.words, skills: W.skills, tactics: W.tactics })) {
  for (const [id, lv, word, def, note, o = {}] of list) {
    const clash = new Set([id, ...(o.not || [])]);
    const pool = list.filter((x) => !clash.has(x[0]) && !(x[5]?.not || []).includes(id));
    add({ id: `t_${id}_d`, d: "words", lv, g: "t" + id, q: kind === "positions" ? `What is this role: ${word}?` : `What does this mean: ${word}?`, a: def, w: pool.map((x) => x[3]), tap: 1, x: note, big: word });
    add({ id: `t_${id}_w`, d: "words", lv, g: "t" + id, after: `t_${id}_d`, q: `Which word is this? ${def}.`, a: word, w: pool.map((x) => x[2]), alt: o.alt, x: note });
  }
}

// ---- Single questions ----
for (const [deck, list] of [["moments", F.moments], ["records", F.records], ["people", F.people], ["clubs", F.clubs], ["nations", F.nations], ["rules", F.rules]]) {
  const short = deck.slice(0, 2);
  for (const [id, lv, q, a, w, x, o = {}] of list) add({ id: `${short}_${id}`, d: deck, lv, g: o.g || `${short}_${id}`, q, a, w, x, ...(o.tap && { tap: 1 }), alt: o.alt });
}

// ---- What can be typed ----
// A person can be answered by surname, unless the surname alone is another answer's too.
const people = new Map();
for (const c of cards) if (c.p || ["moments", "records", "people"].includes(c.d)) people.set(c.a, c);
const PARTICLES = new Set(["van", "de", "di", "der", "del", "la", "von"]);
function surname(n) {
  const w = n.split(" ");
  if (w.length < 2) return null;
  let i = w.length - 1;
  while (i > 1 && PARTICLES.has(w[i - 1].toLowerCase())) i--;
  return w.slice(i).join(" ");
}
const isPerson = (c) => c.p || (["moments", "records", "people"].includes(c.d) && /^(Who|Whose|Which (player|goalkeeper|manager|coach|defender|dribbler|German|Colombian|Manchester United player|West Germany goalkeeper|Italian forward|Brazil captain|Northern Irish|Milan manager|Dynamo))/.test(c.q));
for (const c of cards) {
  if (c.tap) { delete c.alt; continue; }
  const s = new Set([c.a, ...(c.alt || []), ...(ALIASES[c.a] || [])].map(norm));
  if (isPerson(c)) { const sn = surname(c.a); if (sn) { s.add(norm(sn)); const last = norm(c.a.split(" ").at(-1)); if (last.length > 3) s.add(last); } }
  c.alt = [...s].filter(Boolean);
  delete c.p;
}
for (const c of cards) { delete c.p; if (!c.x) delete c.x; }

// ---- Checks ----
const ids = new Set(), fail = (m) => { throw new Error(m); };
for (const c of cards) {
  if (ids.has(c.id)) fail(`Two cards are called ${c.id}`);
  ids.add(c.id);
  if (!/^[a-z0-9_-]+$/.test(c.id)) fail(`${c.id}: only a-z, 0-9, _ and - in an id`);
  c.w = [...new Set(c.w)].slice(0, 30);
  if (c.w.length < 3) fail(`${c.id} has fewer than three wrong answers`);
  if (c.w.includes(c.a)) fail(`${c.id} offers its own answer as a wrong one`);
}
for (const c of cards) if (c.after && !ids.has(c.after)) fail(`${c.id} comes after ${c.after}, which doesn't exist`);

// ---- The order they are taught in ----
// Level by level. Inside a level the decks are mixed, each spread evenly over the whole of it, so every day has
// some of everything; within a deck the newest years come first.
const order = [];
for (const lv of [1, 2, 3]) {
  const slots = [];
  decks.forEach((d, k) => {
    let mine = cards.filter((c) => c.d === d.id && c.lv === lv);
    const year = (c) => +(/_(\d{4})/.exec(c.id)?.[1] || 0);
    const tables = {}, rest = [];
    for (const c of mine) if (year(c)) (tables[c.id.replace(/\d{4}/, "")] ||= []).push(c); else rest.push(c);
    const lists = [...Object.values(tables).map((l) => l.sort((a, b) => year(b) - year(a))), rest].filter((l) => l.length);
    mine = lists.flatMap((l) => l.map((c, i) => [(i + 0.5) / l.length, c])).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    mine.forEach((c, i) => slots.push([(i + (k + 1) / (decks.length + 1)) / mine.length, c]));
  });
  order.push(...slots.sort((a, b) => a[0] - b[0]).map((x) => x[1]));
}

fs.mkdirSync(path.join(root, "data"), { recursive: true });
fs.writeFileSync(path.join(root, "data/data.js"), "// Written by tools/build.mjs: don't edit by hand.\nexport default " + JSON.stringify({ decks, cards: order }).replace(/\},\{"id"/g, '},\n{"id"') + ";\n");

// ---- Offline list ----
const files = ["index.html", "style.css", "app.js", "core.js", "text.js", "config.js", "data/data.js", "vendor/ts-fsrs.js", "manifest.webmanifest",
  "fonts/bricolage-grotesque.woff2", "fonts/instrument-sans.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const swPath = path.join(root, "sw.js"), sw = fs.readFileSync(swPath, "utf8");
const hash = crypto.createHash("sha256");
for (const f of files) hash.update(f).update(fs.readFileSync(path.join(root, f)));
hash.update(sw.replace(/\/\/ version: .*/, ""));
const version = hash.digest("hex").slice(0, 12);
fs.writeFileSync(path.join(root, "sw-assets.js"), `// Written by tools/build.mjs: don't edit by hand.\nself.VERSION = "${version}";\nself.ASSETS = ${JSON.stringify(["./", ...files])};\n`);
fs.writeFileSync(swPath, sw.replace(/\/\/ version: .*/, `// version: ${version}`));
console.log(`${order.length} cards (${[1, 2, 3].map((l) => order.filter((c) => c.lv === l).length).join(", ")} by level), version ${version}`);
for (const d of decks) console.log(`  ${d.n}: ${order.filter((c) => c.d === d.id).length}`);
