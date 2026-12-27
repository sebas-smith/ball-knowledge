// The parts with no page in them: reading an answer, deciding which card comes next, scheduling, and merging a
// backup. tools/test.mjs runs these in Node. The shape of a record and of the store is the same as in the flags
// repo, so the two can be joined later.
import data from "./data/data.js";
import { norm, edits } from "./text.js";
import { fsrs, generatorParameters, createEmptyCard, Rating } from "./vendor/ts-fsrs.js";

export { norm };
export const cards = data.cards;
export const decks = data.decks;
export const parts = data.parts;
export const pics = data.pics;
export const byId = new Map(cards.map((c) => [c.id, c]));

// ---- Reading a typed answer ----
// Every spelling of every typed answer, so a slip is never read as the right answer when it is nearer another.
const known = new Map();   // spelling -> the answer it stands for
for (const c of cards) if (!c.tap) for (const s of c.alt) if (!known.has(s)) known.set(s, c.a);
const HALF = { manchester: "Which Manchester club: United or City?", madrid: "Which Madrid club: Real or Atlético?", korea: "North or South?" };

// { ok: true, spelt }   right; spelt when it was only close
// { ok: false, other }  wrong; other is the answer that was named, if it is one we know
// { ask }               can't tell: nothing is marked, the page asks for more
export function judge(typed, card) {
  const q = norm(typed);
  if (!q) return { ask: "Type an answer, or press Don't know." };
  if (card.alt.includes(q)) return { ok: true };
  if (HALF[q]) return { ask: HALF[q] };
  if (known.has(q)) return { ok: false, other: known.get(q) };
  const grace = /\d/.test(q) || q.length <= 4 ? 0 : q.length <= 8 ? 1 : 2;
  if (!grace) return { ok: false };
  const mine = Math.min(...card.alt.map((s) => edits(q, s, grace)));
  let near = grace + 1, other;
  for (const [s, a] of known) { if (a === card.a || card.alt.includes(s)) continue; const d = edits(q, s, grace); if (d < near) { near = d; other = a; } }
  if (mine <= grace && mine < near) return { ok: true, spelt: true };
  if (mine <= grace && mine === near) return { ask: "That is close to two answers. Check the spelling." };
  return { ok: false, other };
}

// ---- Days ----
// A day runs from 4 in the morning, so a session past midnight still counts as the evening's.
const SHIFT = 4 * 3600e3;
export function dayKey(ms) {
  const d = new Date(ms - SHIFT);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function dayEnd(ms) {
  const d = new Date(ms - SHIFT);
  d.setHours(24, 0, 0, 0);
  return d.getTime() + SHIFT;
}
// The same time of day, n days away (a day is not always 24 hours: the clocks change).
export function daysFrom(ms, n) { const d = new Date(ms); d.setDate(d.getDate() + n); return d.getTime(); }

// ---- Cards ----
// A card that hasn't been met has no record. A record:
//   s state (1 learning, 2 review, 3 relearning)   d due (ms)   st stability (days)   df difficulty
//   r times answered   l times forgotten   ls learning step   sd days scheduled   lr last answered (ms)
//   a last asked (ms), if that was later than lr and moved nothing
//   f first met (ms)   t last changed (ms): the newer record wins when two copies disagree
//
// FSRS-6 with its default weights: it aims for 90% of reviews to be remembered. A card that is new or was
// forgotten comes back once the same day (10 minutes on) before it goes out to days.
const scheduler = fsrs(generatorParameters({ request_retention: 0.9, enable_fuzz: true, enable_short_term: true, learning_steps: ["10m"], relearning_steps: ["10m"] }));
const toFsrs = (r) => ({ due: new Date(r.d), stability: r.st, difficulty: r.df, elapsed_days: 0, scheduled_days: r.sd, reps: r.r, lapses: r.l, learning_steps: r.ls, state: r.s, last_review: new Date(r.lr) });

const PACE = 10;   // newPerDay is from when there was a daily number: nothing reads it, but older copies of the page do
export function emptyStore() {
  return { cards: {}, days: {}, meta: { newPerDay: PACE, off: [], how: "mix", t: 0 }, dirty: {}, code: "" };
}

// Mark one answer. Returns what to put back if it is undone.
export function answer(store, id, good, now) {
  const k = dayKey(now), old = store.cards[id], before = { card: old, day: store.days[k], k };
  // Right well ahead of time says little about how long it will last, so before half the wait is over (or on the same day)
  // it moves nothing: many easy repeats must not add up to a long gap. After that FSRS counts it for what it is worth.
  // A miss always counts.
  if (good && old?.s === 2 && (dayKey(old.lr) === k || now - old.lr < (old.d - old.lr) / 2)) store.cards[id] = { ...old, r: old.r + 1, a: now, t: now };
  else store.cards[id] = grade(old, good, now);
  const day = store.days[k] || { n: 0, c: 0, x: 0 };
  store.days[k] = { n: day.n + 1, c: day.c + (good ? 1 : 0), x: day.x || 0, t: now };
  Object.assign((store.dirty ||= {}), { [`cards/${id}`]: 1, [`days/${k}`]: 1 });
  return before;
}
function grade(old, good, now) {
  const next = scheduler.next(old ? toFsrs(old) : createEmptyCard(new Date(now)), new Date(now), good ? Rating.Good : Rating.Again).card;
  return {
    s: next.state, d: Math.max(next.due.getTime(), good && old?.s === 2 ? old.d : 0), st: next.stability, df: next.difficulty, r: next.reps, l: next.lapses,
    ls: next.learning_steps, sd: next.scheduled_days, lr: now, f: old ? old.f : now, t: now,
  };
}
export function undo(store, id, before) {
  if (before.card) store.cards[id] = before.card; else delete store.cards[id];
  if (before.day) store.days[before.k] = before.day; else delete store.days[before.k];
}

// How likely the card is to be remembered right now (0 to 1).
export const recall = (r, now) => scheduler.get_retrievability(toFsrs(r), new Date(now), false);

// How a card is answered this time:
//   tf, multi, order, match, num   the card's own kind (c.k), always
//   pick    choose from four        out    the same four, but knock out the three wrong ones
//   tiles   build it from letters   type   write it
// Picking comes first. Once a card has come back right it is built from letters or typed: recalling teaches more than
// recognising, but only once there is something to recall. From a week's gap on, letters and typing take turns.
const mixed = (s) => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
export function format(store, card) {
  if (card.k) return card.k;
  const r = store.cards[card.id], how = store.meta.how, known = !!r && r.s === 2;
  if (!card.tap && how === "type") return "type";
  if (!card.tap && how !== "tap" && known) {
    if (r.sd >= 7) return card.tl && r.r % 2 ? "tiles" : "type";
    if (r.sd >= 2 && card.tl) return "tiles";
  }
  return !card.face && mixed(card.id + (r?.r || 0)) % 4 === 0 ? "out" : "pick";
}

// ---- Marking the other kinds ----
// Each takes what was entered and says whether it is all right.
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
export const right = {
  multi: (card, chosen) => same([...chosen].sort(), [...card.r].sort()),
  order: (card, placed) => same(placed, card.r),
  match: (card, pairs) => card.m.every(([l, r]) => pairs[l] === r),
  num: (card, v) => Math.abs(v - card.v) <= (card.n.tol || 0) + 1e-9,
  tiles: (card, letters) => letters === card.tl.replace(/ /g, ""),
};
// The letters to build an answer from: its own and a few that don't belong, in no order.
export function letters(card) {
  const own = [...card.tl.replace(/ /g, "")], spare = shuffle([..."aeiorstnlmd"].filter((x) => !own.includes(x)));
  return shuffle([...own, ...spare.slice(0, own.length < 8 ? 3 : 2)]);
}
// Where a slider starts: the middle, or beside it if the middle is the answer.
export function start(card) {
  const { lo, hi, st, tol = 0 } = card.n, mid = lo + Math.round((hi - lo) / 2 / st) * st;
  return Math.abs(mid - card.v) <= tol ? Math.min(hi, mid + Math.ceil((tol + st) / st) * st * 2) : mid;
}
// The pictures to show with a piece of text: everyone and everything named in it, longest names first, at most two.
// A card can say that a name isn't who you think (np).
const NAMES = Object.keys(data.pics).sort((a, b) => b.length - a.length);
const edge = (ch) => !ch || !/[\p{L}\p{N}]/u.test(ch);
export function named(text, card) {
  const out = []; let left = text;
  for (const n of NAMES) {
    const i = left.indexOf(n);
    if (i < 0 || !edge(left[i - 1]) || !edge(left[i + n.length]) || card.np?.includes(n)) continue;
    out.push([text.indexOf(n), n]); left = left.replaceAll(n, " ".repeat(n.length));
  }
  return out.sort((a, b) => a[0] - b[0]).map((x) => x[1]).slice(0, 2);
}

// ---- What to ask next ----
// Play never ends, and nothing is counted down: this picks each question by how memory works, and never says so.
//   1  missed a while ago and due another try        2  due today: about to be forgotten, the shakiest first
//   3  new, in the order of data.js, taking turns with earlier ones: the more new ones today, the fewer there are
//      among the rest, and none while LOAD of them haven't stuck
//   4  an earlier one ahead of its time, the shakiest first; it is not asked twice in ten minutes
// When none of those is left the rules give way, in that order of harm: so there is an answer as long as a topic is on.
// Cards in one group (the winner and the loser of one final, a word and its meaning) keep off each other's days, because
// one gives the other away. A question made from several others (put these four winners in order) is in all their groups.
//   part     one half only        recent   what this session has asked, oldest first        since   how many since a new one
export const LOAD = 8;
const REST = 10 * 60e3, partOf = new Map(decks.map((d) => [d.id, d.p])), groupsOf = (c) => (c.gs ? [c.g, ...c.gs] : [c.g]);
const asked = (r) => (r ? Math.max(r.lr, r.a || 0) : 0);
const every = (n) => (n < 10 ? 1 : n < 25 ? 2 : n < 50 ? 3 : 4);   // earlier ones between two new ones, after n new ones today
export function next(store, now, { part = "", recent = [], since = 99 } = {}) {
  const key = dayKey(now), end = dayEnd(now), off = new Set(store.meta.off || []), mine = cards.filter((c) => !off.has(c.d) && (!part || partOf.get(c.d) === part));
  if (!mine.length) return null;
  const last = recent.at(-1), just = new Set(recent.slice(-4)), lately = new Set(recent.slice(-30)), seen = new Map(), met = {};
  for (const [id, r] of Object.entries(store.cards)) {
    const c = byId.get(id);
    if (!c) continue;
    if (dayKey(asked(r)) === key) for (const g of groupsOf(c)) seen.set(g, seen.has(g) && seen.get(g) !== id ? "both" : id);
    if (dayKey(r.f) === key) met[partOf.get(c.d)] = (met[partOf.get(c.d)] || 0) + 1;
  }
  const free = (c) => groupsOf(c).every((g) => !seen.has(g) || seen.get(g) === c.id), rec = (c) => store.cards[c.id];
  const some = (list) => { const other = list.filter((c) => c.d !== byId.get(last)?.d), from = other.length ? other : list; return from[Math.floor(Math.random() * from.length)]?.id; };
  const shaky = (list, n) => some(list.map((c) => [recall(rec(c), now), c]).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]));
  const loose = mine.filter((c) => rec(c) && rec(c).s !== 2).sort((a, b) => rec(a).d - rec(b).d), known = mine.filter((c) => rec(c)?.s === 2), today = (c) => dayKey(asked(rec(c))) === key;
  const again = loose.find((c) => rec(c).d <= now && !just.has(c.id));
  if (again) return again.id;
  const due = known.filter((c) => rec(c).d < end && !today(c) && free(c));
  if (due.length) return shaky(due, 8);
  // The half with fewer new ones today goes first.
  const count = (c) => met[partOf.get(c.d)] || 0, ready = mine.filter((c) => !rec(c) && free(c) && (!c.after || rec(byId.get(c.after))?.s === 2)), fresh = ready.reduce((a, c) => (!a || count(c) < count(a) ? c : a), null);
  const room = fresh && loose.length < LOAD, n = part ? met[part] || 0 : Object.values(met).reduce((a, b) => a + b, 0);
  if (room && since >= every(n)) return fresh.id;
  const early = known.filter((c) => free(c) && !lately.has(c.id) && now - asked(rec(c)) >= REST), unseen = early.filter((c) => !today(c));
  if (early.length) return shaky(unseen.length ? unseen : early, 12);
  if (room) return fresh.id;
  const wait = loose.find((c) => !just.has(c.id));
  if (wait) return wait.id;
  if (fresh) return fresh.id;
  // Everything has been asked just now: whatever was asked longest ago.
  const old = (list) => list.reduce((a, c) => (!a || asked(rec(c)) < asked(rec(a)) ? c : a), null)?.id;
  return old(mine.filter((c) => c.id !== last)) ?? mine[0].id;
}

// The four answers offered: the right one and three wrong ones, in no order. Whole numbers go in order.
export function choices(card) {
  const wrong = card.w.length > 6 && !card.tap ? [...shuffle(card.w.slice(0, 5)).slice(0, 2), ...shuffle(card.w.slice(5)).slice(0, 1)] : shuffle(card.w).slice(0, 3);
  const out = [card.a, ...wrong];
  return out.every((x) => /^\d+( |$)/.test(x)) ? out.sort((a, b) => parseFloat(a) - parseFloat(b)) : shuffle(out);
}
export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---- Two copies ----
// Take in another copy of the progress (the database's, or a saved file): for each record the newer one stays, and
// whatever is newer here, or missing there, is marked in `dirty` to be sent. Returns how many records were taken.
const okRecord = (r) => r && typeof r === "object" && Number.isFinite(r.t);
const okCard = (r) => okRecord(r) && [1, 2, 3].includes(r.s) && ["d", "st", "df", "r", "l", "ls", "sd", "lr", "f"].every((k) => Number.isFinite(r[k]));
const okDay = (r) => okRecord(r) && Number.isFinite(r.n) && Number.isFinite(r.c);
export function cleanMeta(m) {
  const base = emptyStore().meta;
  return { newPerDay: Math.min(50, Math.max(1, m?.newPerDay | 0 || PACE)), off: Array.isArray(m?.off) ? m.off.filter((d) => decks.some((x) => x.id === d)) : base.off,
    how: ["mix", "tap", "type"].includes(m?.how) ? m.how : base.how, t: Number.isFinite(m?.t) ? m.t : 0 };
}
export function merge(store, other) {
  if (!other || typeof other !== "object" || !other.cards || typeof other.cards !== "object") throw new Error("not a backup");
  let took = 0;
  const dirty = (store.dirty ||= {});
  for (const [kind, ok] of [["cards", (id, r) => byId.has(id) && okCard(r)], ["days", (k, r) => /^\d{4}-\d\d-\d\d$/.test(k) && okDay(r)]]) {
    const theirs = other[kind] || {};
    for (const [k, r] of Object.entries(theirs)) if (ok(k, r) && !(store[kind][k]?.t >= r.t)) { store[kind][k] = r; delete dirty[`${kind}/${k}`]; took++; }
    for (const [k, r] of Object.entries(store[kind])) if (!(theirs[k]?.t >= r.t)) dirty[`${kind}/${k}`] = 1;
  }
  if (okRecord(other.meta) && other.meta.t > store.meta.t) { store.meta = cleanMeta(other.meta); delete dirty.meta; took++; }
  else if (store.meta.t && !(other.meta?.t >= store.meta.t)) dirty.meta = 1;
  return took;
}
// The value at a path such as "cards/wc_2014_w".
export const at = (store, p) => { const [kind, k] = p.split("/"); return k ? store[kind][k] : store[kind]; };
// Go back to an earlier copy: its records are stamped as new, so they win here and on every other device. A question
// first met since then keeps the record it has.
export function restore(store, old, now) {
  const stamp = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, r]) => [k, { ...r, t: now }]));
  return merge(store, { cards: stamp(old.cards), days: stamp(old.days) });
}

// The sync code: 32 random letters and digits (none that look alike). Whoever has it can read and change the progress.
const LETTERS = "abcdefghjkmnpqrstuvwxyz23456789";
export const newCode = () => { let s = ""; while (s.length < 32) for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < 248 && s.length < 32) s += LETTERS[b % 31]; return s; };
export const okCode = (s) => /^[a-z2-9]{32}$/.test(s);
export const readCode = (text) => /(?:^|=)([a-z2-9]{32})$/.exec(text.trim())?.[1] || null;

// Where the lasting copy of the first version's progress is: under a code of its own, worked out from the sync code, so
// whoever has the sync link can find it and nobody else. No weekday backup reaches it. It is a sync code like any other.
export const SAVED = "first-version-2026-12-27";
export async function savedCode(code) {
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${SAVED}:${code}`)));
  return [...b].map((x) => LETTERS[x % 31]).join("");
}

// ---- Counting ----
// none: not met; learning: met or missed lately; young: learnt; solid: three weeks or more between reviews.
export const standing = (r) => (!r ? "none" : r.s !== 2 ? "learning" : r.sd >= 21 ? "solid" : "young");
// One topic, one half (pass its topics) or everything.
export function summary(store, now, deck) {
  const out = { none: 0, learning: 0, young: 0, solid: 0, total: 0, met: 0, recall: null };
  let sum = 0, count = 0;
  for (const c of cards) {
    if (deck && !deck.includes(c.d)) continue;
    const r = store.cards[c.id];
    out.total++; out[standing(r)]++;
    if (r) out.met++;
    if (r?.s === 2) { sum += recall(r, now); count++; }
  }
  if (count) out.recall = sum / count;
  return out;
}
// Days in a row with at least one answer, ending today (or yesterday, if today hasn't started).
export function streak(store, now) {
  let n = 0, back = store.days[dayKey(now)]?.n ? 0 : 1;
  while (store.days[dayKey(daysFrom(now, -back))]?.n) { n++; back++; }
  return n;
}
