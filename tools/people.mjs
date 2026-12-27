// The questions tools/build.mjs makes from the profiles in Players: his club and his career. The page doesn't load this.
// A player's job is [years, club, note].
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
