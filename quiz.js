// The questions about the people in Players. tools/build.mjs takes the two that are timed and recorded from here
// (his club, his career); "Test me" in Players makes the rest as it goes, without end, from data/players.js.
// A player's job is [years, club, note]. Nothing here touches progress.
export const mix = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const one = (list) => list[Math.floor(Math.random() * list.length)];
const real = (j) => !/^(Many|Short|Clubs) |elsewhere/.test(j[1]), open = (j) => j[0].endsWith("–");
const thisYear = new Date().getFullYear();
const span = (y) => { const [a, b] = y.split("–"); return a ? (b ? +b : b === "" ? thisYear : +a) - +a : 5; };
// Where he plays; for a legend, or someone without a club, where he played longest (the later of two the same).
export function home(p) {
  const jobs = p.job.filter(real), now = p.g !== "legend" && jobs.filter(open).at(-1);
  return now || [...jobs].reverse().filter((j) => !j[2]).sort((a, b) => span(b[0]) - span(a[0]))[0] || jobs.at(-1);
}
// Every club he is known to have played for, loans too, as one text. Someone with loans we don't name can't be asked
// about by what he did not do.
const story = (p) => p.job.map((j) => `${j[1]} ${j[2]}`).join(" | ");
const been = (p, club) => story(p).includes(club) || (!/^(Manchester|Real) /.test(club) && story(p).includes(club.replace(/ (Hotspur|United|City|Wanderers)$|^Bayer /, "")));
const murky = (p) => p.job.some((j) => !real(j) || /loans|out on loan|on loan$|early loan/.test(j[2]));
// "Whose career is this?": the clubs with their years, the seven longest if there are more.
export function path(p) {
  const jobs = p.job.filter(real), short = (y) => { const [a, b] = y.split("–"); return b === "" ? `${a} to now` : !a ? `to ${b}` : !b ? a : `${a}–${a.slice(0, 2) === b.slice(0, 2) ? b.slice(2) : b}`; };
  const keep = jobs.length > 7 ? new Set([...jobs].sort((a, b) => span(b[0]) - span(a[0])).slice(0, 6)) : new Set(jobs), out = jobs.filter((j) => keep.has(j)).map((j) => [short(j[0]), j[1]]);
  return keep.size < jobs.length ? [...out, ["", `and ${jobs.length - keep.size} more`]] : out;
}
// Out on loan today: "which club is he at?" would have two answers.
const away = (p) => open(home(p)) && /^on loan at/.test(home(p)[2]) && !/, .*\d{4}$/.test(home(p)[2]) || /since/.test(home(p)[2]);
const year = (p) => +p.b.slice(0, 4);
// Others he could be taken for: the same group and position, born closest.
const alike = (p, list) => list.filter((x) => x.n !== p.n && x.g === p.g).sort((a, b) => (a.pos !== p.pos) - (b.pos !== p.pos) || Math.abs(year(a) - year(p)) - Math.abs(year(b) - year(p)));

export function clubCard(p, list) {
  const [years, club] = home(p), now = p.g !== "legend" && open(home(p));
  if (now ? away(p) : murky(p)) return null;
  const w = [...new Set(alike(p, list).map((x) => home(x)[1]))].filter((c) => !been(p, c) && !c.includes(club) && !club.includes(c));
  return { q: now ? "Which club does he play for?" : "Which of these clubs did he play for?", a: club, w: w.slice(0, 10), face: p.n, tap: 1,
    x: `${p.n}: ${years.endsWith("–") ? `there since ${years.slice(0, 4)}` : years.startsWith("–") ? `until ${years.slice(1)}` : years}. ${p.why}` };
}
export function careerCard(p, list) {
  const way = path(p); if (way.length < 2) return null;
  return { q: `Whose career is this: ${way.map((r) => r[1]).join(", ")}?`, a: p.n, w: alike(p, list).slice(0, 8).map((x) => x.n), path: way, x: p.why };
}

// ---- Test me ----
// Each makes a card about one player, or gives null when it can't for that one. `has` says who has a photo.
const games = (p) => p.caps[0][3], goals = (p) => p.caps[0][4], simple = (p) => p.caps.length === 1 && goals(p) > 4 && p.pos !== "G";
const twin = (a, b) => [a, b].sort().join() === "Germany,West Germany";
const once = (l) => l.filter((x, i) => x !== l[i - 1]);
const listed = (l) => l.length < 2 ? l.join("") : `${l.slice(0, -1).join(", ")} and ${l.at(-1)}`;
const KINDS = {
  face: (p, list, has) => has(p) && { q: "Who is this?", a: p.n, w: alike(p, list).filter(has).slice(0, 9).map((x) => x.n), face: p.n, x: p.why, name: 1 },
  close: (p, list, has) => has(p) && { q: "Who is this, close up?", a: p.n, w: alike(p, list).filter(has).slice(0, 9).map((x) => x.n), face: p.n, close: 1, x: p.why },
  club: (p, list, has) => has(p) && clubCard(p, list),
  career: careerCard,
  country: (p, list, has) => has(p) && { q: `Which country ${p.g === "legend" ? "did" : "does"} he play for?`, a: p.c, w: [...new Set(mix(list.filter((x) => Math.abs(year(x) - year(p)) < 15)).map((x) => x.c))].filter((c) => c !== p.c && !twin(c, p.c) && !p.caps.some((r) => r[0] === c)).slice(0, 6), face: p.n, show: 1, x: `${p.n}. ${p.why}` },
  clues: (p, list) => ({ k: "clues", q: "Who am I?", a: p.n, w: alike(p, list).slice(0, 8).map((x) => x.n), x: p.why,
    clues: [`${p.p}, born in ${year(p)}.`, `Best at: ${listed(p.good.map((t) => t[0].toLowerCase() + t.slice(1)))}.`, p.won.length ? `Won: ${p.won.slice(0, 3).join("; ")}.` : "", `Played for ${listed(once(p.job.filter(real).map((j) => j[1])).slice(-5))}.`, `Country: ${p.c}.`].filter(Boolean) }),
  goals: (p, list) => {
    const o = simple(p) && one(alike(p, list).filter((x) => simple(x) && x.pos === p.pos && Math.abs(goals(x) - goals(p)) >= 6 && Math.abs(goals(x) - goals(p)) < 30).slice(0, 15));
    if (!o) return null;
    const [a, b] = goals(p) > goals(o) ? [p, o] : [o, p];
    return { q: "Who has more goals for his country?", a: a.n, w: [b.n], how: "pick", x: `${a.n} ${goals(a)} in ${games(a)}, ${b.n} ${goals(b)} in ${games(b)}.` };
  },
  clubs: (p, list) => {
    const got = [];
    for (const x of [p, ...mix(alike(p, list).slice(0, 25))]) if (got.length < 4 && !murky(x) && !away(x) && got.every((y) => !been(x, home(y)[1]) && !been(y, home(x)[1]))) got.push(x);
    return got.length === 4 && got[0] === p && { k: "match", q: p.g !== "legend" && got.every((x) => open(home(x))) ? "Match each player to his club" : "Match each player to a club he played for", m: got.map((x) => [x.n, home(x)[1]]), x: "" };
  },
  odd: (p, list, has) => {
    const club = home(p)[1], did = (x) => x.job.some((j) => j[1] === club && !j[2]);
    if (!did(p)) return null;
    const with3 = [p, ...mix(alike(p, list).filter((x) => did(x) && has(x))).slice(0, 2)], not = one(alike(p, list).filter((x) => !murky(x) && !been(x, club) && has(x)).slice(0, 12));
    return with3.length === 3 && not && has(p) && { q: `Who has never played for ${club}?`, a: not.n, w: with3.map((x) => x.n), x: `${not.n} has played for ${listed(once(not.job.filter(real).map((j) => j[1])).slice(-6))}.` };
  },
  ages: (p, list) => {
    const got = [];
    for (const x of [p, ...mix(alike(p, list))]) if (got.length < 4 && got.every((y) => Math.abs(year(x) - year(y)) >= (p.g === "kid" ? 1 : 3))) got.push(x);
    got.sort((a, b) => a.b.localeCompare(b.b));
    return got.length === 4 && { k: "order", q: "Put them in order of age, the oldest first", r: got.map((x) => x.n), x: `Born in ${listed(got.map((x) => String(year(x))))}.` };
  },
};
// How often each comes up: naming a face is what this is for.
const TURNS = ["face", "face", "face", "face", "close", "club", "club", "career", "career", "country", "clues", "clues", "goals", "clubs", "odd", "ages"];
let bag = [], n = 0;
// The next question about someone in `list` who hasn't had a turn lately (`seen`, a list of names). The best known come up most.
export function question(all, group, seen, has) {
  const list = group === "all" ? all : all.filter((p) => p.g === group);
  for (let tries = 0; tries < 200; tries++) {
    bag = bag.length ? bag : mix(TURNS);
    const p = one(list), kind = bag[bag.length - 1];
    if (seen.slice(-Math.floor(list.length / 2)).includes(p.n) || Math.random() > 1 / Math.max(1, (p.lv || 3) - (group === "all" ? 0 : 1))) continue;
    const c = KINDS[kind](p, all, has);
    if (!c || (!c.k && kind !== "goals" && c.w.length < 3)) { if (tries % 10 === 9) bag.pop(); continue; }
    bag.pop(); seen.push(p.n);
    return { id: `test-${++n}`, d: "players", g: "", w: [], tap: 1, a: c.a || (c.r || c.m.map((m) => m.join(": "))).join(", "), who: p.id, kind, ...c };
  }
  return null;
}
