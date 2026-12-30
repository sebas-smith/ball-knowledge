// Every question in the app, by topic. The Quiz draws from it, from every topic or those chosen in its filter, and an answer is
// remembered against the question's id (see progress.js), so a question answered in one place counts in the other.
// Never change or reuse an id: that would lose the answers already given to it.
import { QUESTIONS } from "./questions.js";
import { WORLD_CUPS, HOSTS } from "./worldcups.js";
import { FINALS } from "./finals.js";
import { legendQuestions } from "./legendsquiz.js";
import { lawQuestions } from "./lawsquiz.js";
import { leagueQuestions } from "./leaguequiz.js";
import { formationQuestions } from "./formationsquiz.js";
import { situationGroups } from "./situations.js";
import { answers, comingBack } from "./progress.js";

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const any = (list) => list[Math.floor(Math.random() * list.length)];
const words = (list) => list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " and " + list.at(-1);

const CUPS = WORLD_CUPS.map(([year, winner, flag, hosts, ball]) => ({ year, winner, flag, hosts: hosts.split(" "), ball })).sort((a, b) => a.year - b.year);
const YEARS = CUPS.map((c) => c.year), cup = (y) => CUPS.find((c) => c.year === y);
const country = (flag, year) => flag === "de" && year < 1991 ? "West Germany" : HOSTS[flag];
const hostNames = (c) => words(c.hosts.map((h) => country(h, c.year)));

// Typed answers: what else counts, besides the name itself and small slips of spelling
const ALSO = { "West Germany": ["Germany"], "United States": ["USA", "US", "America", "United States of America", "The States"], "South Korea": ["Korea", "Korea Republic"], "Netherlands": ["Holland"] };
const BALLS = { 1966: ["Challenge", "Slazenger Challenge", "Challenge Four Star"], 1970: ["Telstar Durlast"], 1974: ["Telstar"], 1978: ["Tango River Plate", "Tango Durlast", "Tango Argentina"], 1982: ["Tango"], 1990: ["Etrusco"], 2006: ["Teamgeist Berlin"], 2018: ["Telstar"], 2022: ["Rihla"] };
const named = (name) => [name, ...(ALSO[name] || [])];

const flagOption = (label, ...flags) => ({ label, flags });
const four = (right, wrong) => shuffle([{ ...right, right: true }, ...shuffle(wrong).slice(0, 3)]);

// Each of these gives a question afresh every time it is asked, so the options and the way of answering vary.
// before and after are the background photos. blur hides one that would give the answer away.
const typed = () => Math.random() < .4;

function won({ year, winner, flag }) {
  const teams = new Map(CUPS.map((c) => [c.flag, flagOption(c.flag === "de" ? country("de", year) : c.winner, c.flag)]));
  const [other, otherFlag] = FINALS[year];
  teams.set(otherFlag, flagOption(other, otherFlag)); teams.delete(flag);
  const beaten = teams.get(otherFlag); teams.delete(otherFlag); // the beaten finalist is always one of the wrong answers
  return { text: `Who won the ${year} World Cup?`, before: `${year}-place`, after: `${year}-won`, answer: winner, flags: [flag],
    ...(typed() ? { accept: named(winner), hint: "Type a country" } : { options: shuffle([{ ...flagOption(winner, flag), right: true }, beaten, ...shuffle([...teams.values()]).slice(0, 2)]) }) };
}

const SHARED = { 2002: ["kr", "jp", "us"], 2026: ["us", "us mx", "ca us"] };
function host(c) {
  const { year, hosts } = c, right = flagOption(hostNames(c), ...hosts);
  const wrong = SHARED[year]?.map((f) => flagOption(words(f.split(" ").map((h) => HOSTS[h])), ...f.split(" ")))
    || [...new Set(CUPS.filter((x) => x.hosts.length === 1).flatMap((x) => x.hosts))].filter((h) => h !== hosts[0]).map((h) => flagOption(country(h, year), h));
  return { text: `Who hosted the ${year} World Cup?`, before: `${year}-won`, after: `${year}-place`, blur: year === 1994, answer: right.label, flags: hosts,
    ...(typed() ? { accept: hosts.flatMap((h) => named(country(h, year))), several: true, hint: hosts.length > 1 ? "Name one of the hosts" : "Type a country" } : { options: four(right, wrong) }) };
}

const first = (name) => name.split(" ")[0]; // Telstar and Telstar 18 look too alike to be offered together
function ball(c) {
  const { year } = c, seen = new Set([first(c.ball)]);
  const wrong = shuffle(CUPS).filter((x) => !seen.has(first(x.ball)) && seen.add(first(x.ball))).map((x) => ({ label: x.ball }));
  return { text: "What is this World Cup ball called?", ball: year, before: `${year}-won`, after: `${year}-won`, blur: true, answer: c.ball, more: `The ball of the ${year} World Cup`,
    ...(typed() ? { accept: [c.ball, ...(BALLS[year] || [])], hint: "Type the ball’s name" } : { options: four({ label: c.ball }, wrong) }) };
}

const yearOptions = (right, not) => shuffle([right, ...shuffle(YEARS.filter((y) => !not.includes(y))).slice(0, 3)]).map((y) => ({ label: String(y), right: y === right }));
function ballYear(c) {
  return { text: "Which World Cup used this ball?", ball: c.year, before: `${c.year}-won`, after: `${c.year}-won`, blur: true, answer: String(c.year), more: `The ball is the ${c.ball}`,
    ...(typed() ? { accept: [String(c.year)], year: true, hint: "Type a year" } : { options: yearOptions(c.year, [c.year]) }) };
}

function when(flag) {
  const years = CUPS.filter((c) => c.flag === flag).map((c) => c.year), name = HOSTS[flag], right = any(years), many = years.length > 1;
  const base = { flagInText: flag, before: `${right}-won`, after: `${right}-won`, blur: true, flags: [] };
  if (typed()) return { ...base, text: many ? `Name a year since 1962 when ${name} won the World Cup` : `When did ${name} win the World Cup?`, accept: years.map(String), year: true, hint: "Type a year",
    many, answer: words(years.map(String)), more: flag === "de" ? "1974 and 1990 were won as West Germany" : "" };
  return { ...base, text: `In which of these years did ${flag === "de" && right < 1991 ? "West Germany" : name} win the World Cup?`, options: yearOptions(right, years), answer: String(right), more: many ? `Since 1962, ${name} won in ${words(years.map(String))}` : "" };
}

function match(kind, years) {
  const cups = years.map(cup), c = any(cups);
  const side = { won: (x) => flagOption(x.winner, x.flag), host: (x) => flagOption(hostNames(x), ...x.hosts), ball: (x) => ({ label: x.ball }), year: (x) => ({ label: String(x.year) }) }[kind];
  return { text: { won: "Match each World Cup to its winner", host: "Match each World Cup to its host", ball: "Match each ball to its name", year: "Match each ball to its World Cup" }[kind],
    pairs: cups.map((x) => [kind === "won" || kind === "host" ? { label: String(x.year) } : { ball: x.year }, side(x)]),
    before: `${c.year}-${kind === "won" ? "place" : "won"}`, after: `${c.year}-${kind === "host" ? "place" : "won"}`, blur: kind !== "won" };
}
const SETS = {
  won: [[1962, 1966, 1974, 1978], [1970, 1982, 1998, 2010], [1986, 1990, 2002, 2006], [2014, 2018, 2022, 2026]],
  host: [[1962, 1966, 1970, 1974], [1978, 1982, 1990, 1994], [1986, 1998, 2002, 2006], [2010, 2014, 2018, 2022]],
  ball: [[1962, 1978, 1998, 2010], [1966, 1986, 2006, 2018], [1970, 1990, 2002, 2022], [1982, 1994, 2014, 2026]],
  year: [[1962, 1974, 1990, 2010], [1966, 1982, 1998, 2014], [1970, 1986, 2002, 2018], [1978, 1994, 2006, 2022]],
};

const CUP_QUESTIONS = [
  ...CUPS.flatMap((c) => [["won", won], ["host", host], ["ball", ball], ["ballyear", ballYear]].map(([kind, make]) => ({ id: `cups:${kind}:${c.year}`, kind, make: () => make(c) }))),
  ...[...new Set(CUPS.map((c) => c.flag))].map((f) => ({ id: `cups:when:${f}`, kind: "when", make: () => when(f) })),
  ...Object.entries(SETS).flatMap(([kind, sets]) => sets.map((years) => ({ id: `cups:match-${kind}:${years[0]}`, kind: "match", make: () => match(kind, years) }))),
];

// The topics. A new one added here also joins the Quiz, its filter and the progress list in settings.
// Questions with a set are always asked together, in the set's order.
export const CATEGORIES = [
  { id: "cups", name: "World Cup", icon: "trophy", questions: CUP_QUESTIONS },
  { id: "legends", name: "Players", icon: "shirt-10", questions: legendQuestions({ four, typed, words }) },
  { id: "laws", name: "Laws", icon: "cards", questions: lawQuestions({ four }) },
  { id: "league", name: "Premier League", icon: "league-trophy", questions: leagueQuestions({ four, typed, words, any, shuffle }) },
  { id: "formations", name: "Formations", icon: "tactics", questions: formationQuestions({ four, typed }) },
];

// Match Situations has its own button on the home screen, so it isn't in the Quiz. Its groups work like topics.
export const SITUATION_GROUPS = situationGroups({ shuffle });
export const ALL_SITUATIONS = { name: "Match Situations", questions: SITUATION_GROUPS.flatMap((g) => g.questions) };

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const GENERAL = QUESTIONS.map(([text, right, a, b, c, { photo, blur }]) => ({ id: "general:" + slug(text), kind: "general", make: () => ({ text, answer: right, before: photo, after: photo, blur, options: four({ label: right }, [a, b, c].map((label) => ({ label }))) }) }));
const ALL = [...GENERAL, ...CATEGORIES.flatMap((c) => c.questions)];

// Questions about the same thing as one just asked, such as one season, are kept apart, and so are sets.
function apart(pool, avoid) {
  const about = pool.filter((q) => q.about && avoid.includes(q.id)).map((q) => q.about);
  return pool.filter((q) => !about.includes(q.about) && !(q.set || [q]).some((x) => avoid.includes(x.id)));
}

/** A missed question whose time has come (see progress.js), as a list: from a set, only the ones missed. Just missed and coming back
 *  after days have the same chance. The latest missed goes first, so that it isn't stuck behind a long list of old ones. */
function missed(pool, avoid) {
  const done = answers(), { due } = comingBack(), left = apart(pool, avoid).filter((q) => due.has(q.id));
  if (!left.length) return null;
  const wrong = left.filter((q) => !done[q.id][0]).sort((a, b) => done[b.id][1] - done[a.id][1]), later = left.filter((q) => done[q.id][0]);
  const q = any([wrong[0], any(later)].filter(Boolean));
  return q.set ? q.set.filter((x) => due.has(x.id) || done[x.id]?.[0] === 0) : [q];
}

/** A question never answered if any is left, else one of those answered longest ago, leaving missed ones to their own time. Kinds take turns by chance.
 *  Gives a list: the question, or its whole set. */
function pick(pool, avoid = []) {
  const done = answers(), left = apart(pool, avoid), fresh = left.filter((q) => !done[q.id]);
  if (!left.length) return pick(pool, avoid.slice(1)); // a small group: allow the one asked longest ago
  if (!fresh.length) {
    const { waiting } = comingBack(), ready = left.filter((q) => !waiting.has(q.id)), from = ready.length ? ready : left;
    const q = any(from.sort((a, b) => done[a.id][1] - done[b.id][1]).slice(0, Math.ceil(from.length / 3)));
    return q.set?.filter((x) => from.includes(x)) || [q];
  }
  const kind = any([...new Set(fresh.map((q) => q.kind))]);
  const q = any(fresh.filter((q) => q.kind === kind));
  return q.set || [q];
}

const NEW_BETWEEN = 2; // other questions between two missed ones, while there are new ones left

/** The next question from these topics, or from everything if there are none, as a list: more than one if they belong together.
 *  Missed questions come back among the new ones, at most one in three. Several topics share the questions evenly: the one asked
 *  least so far is next, passing over any with nothing new while another still has some. asked counts them, and starts as {}. */
export function nextFrom(topics, asked, avoid) {
  const pool = topics.length ? topics.flatMap((c) => c.questions) : ALL, done = answers();
  if ((asked.sinceMissed || 0) >= NEW_BETWEEN || pool.every((q) => done[q.id])) {
    const back = missed(pool, avoid);
    if (back) {
      asked.sinceMissed = 0;
      const topic = topics.find((c) => c.questions.includes(back[0]));
      if (topic) asked[topic.id] = (asked[topic.id] || 0) + back.length;
      return back;
    }
  }
  const next = pickFrom(topics, asked, avoid);
  asked.sinceMissed = (asked.sinceMissed || 0) + next.length;
  return next;
}
function pickFrom(topics, asked, avoid) {
  if (!topics.length) return pick(ALL, avoid);
  const fresh = topics.filter((c) => { const p = progress(c); return p.answered < p.total; }), from = fresh.length ? fresh : topics;
  const count = (c) => asked[c.id] || 0, least = Math.min(...from.map(count)), topic = any(from.filter((c) => count(c) === least));
  const q = pick(topic.questions, avoid);
  asked[topic.id] = count(topic) + q.length;
  return q;
}

/** How far through a topic: questions answered at least once, and how many were right the last time. */
export function progress({ questions }) {
  const done = answers(), mine = questions.filter((q) => done[q.id]);
  return { total: questions.length, answered: mine.length, right: mine.filter((q) => done[q.id][0]).length };
}

// Checking a typed answer
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/^\s*the\s+/, "").replace(/[^a-z0-9]/g, "");
function slips(a, b) { // letters missed, added, changed or swapped
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[a.length][b.length];
}
export function accepted(text, { accept, year, several }) {
  const ok = (t) => accept.some((a) => { const x = plain(t), y = plain(a); return x === y || (!year && /[a-z]/.test(x) && y.length > 4 && slips(x, y) <= (y.length > 8 ? 2 : 1)); });
  if (ok(text)) return true;
  const parts = several ? text.split(/,|&|\+|\/|\band\b/i).filter((p) => plain(p)) : [];
  return parts.length > 1 && parts.every(ok);
}
