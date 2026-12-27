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
//   f first met (ms)   t last changed (ms): the newer record wins when two copies disagree
//
// FSRS-6 with its default weights: it aims for 90% of reviews to be remembered. A card that is new or was
// forgotten comes back once the same day (10 minutes on) before it goes out to days.
const scheduler = fsrs(generatorParameters({ request_retention: 0.9, enable_fuzz: true, enable_short_term: true, learning_steps: ["10m"], relearning_steps: ["10m"] }));
const toFsrs = (r) => ({ due: new Date(r.d), stability: r.st, difficulty: r.df, elapsed_days: 0, scheduled_days: r.sd, reps: r.r, lapses: r.l, learning_steps: r.ls, state: r.s, last_review: new Date(r.lr) });

export const PACE = 10;
export function emptyStore() {
  return { cards: {}, days: {}, meta: { newPerDay: PACE, off: [], how: "mix", t: 0 }, dirty: {}, code: "" };
}

// Mark one answer. Returns what to put back if it is undone.
export function answer(store, id, good, now) {
  const k = dayKey(now), old = store.cards[id], before = { card: old, day: store.days[k], k };
  const next = scheduler.next(old ? toFsrs(old) : createEmptyCard(new Date(now)), new Date(now), good ? Rating.Good : Rating.Again).card;
  store.cards[id] = {
    s: next.state, d: next.due.getTime(), st: next.stability, df: next.difficulty, r: next.reps, l: next.lapses,
    ls: next.learning_steps, sd: next.scheduled_days, lr: now, f: old ? old.f : now, t: now,
  };
  const day = store.days[k] || { n: 0, c: 0, x: 0 };
  store.days[k] = { n: day.n + 1, c: day.c + (good ? 1 : 0), x: day.x || 0, t: now };
  Object.assign((store.dirty ||= {}), { [`cards/${id}`]: 1, [`days/${k}`]: 1 });
  return before;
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

// Where today stands: what is waiting, and the card to show next.
//   learning   forgotten or new today, and due back now
//   reviews    due today
//   fresh      not met yet, within today's allowance
//   later      learning cards due back later today: [id, due]
// Cards in one group (the winner and the loser of one final, a word and its meaning) never come up on the same
// day, because one gives the other away. A deck that is switched off brings no new cards and no reviews.
// Each half has its own share of the day's new cards, so one half can be finished without eating into the other's;
// a half that has run out leaves its share to the other. `part` narrows the answer to one half: the same day, filtered.
const partOf = new Map(decks.map((d) => [d.id, d.p])), groupsOf = (c) => (c.gs ? [c.g, ...c.gs] : [c.g]);
export function today(store, now, part) {
  const key = dayKey(now), end = dayEnd(now), off = new Set(store.meta.off || []);
  // A question made from several others (put these four winners in order) belongs to all their groups.
  const free = (c) => !groupsOf(c).some((g) => busy.has(g)), take = (c) => { for (const g of groupsOf(c)) busy.add(g); };
  const learning = [], reviews = [], later = [], busy = new Set();
  const met = Object.fromEntries(parts.map((p) => [p.id, 0]));
  for (const [id, r] of Object.entries(store.cards)) {
    const c = byId.get(id);
    if (!c) continue;
    if (dayKey(r.f) === key) met[partOf.get(c.d)]++;
    if (dayKey(r.lr) === key) take(c);
  }
  const due = [];
  for (const [id, r] of Object.entries(store.cards)) {
    const c = byId.get(id);
    if (!c || off.has(c.d)) continue;
    if (r.s === 2) { if (r.d < end && dayKey(r.lr) !== key && free(c)) due.push([id, r.d]); }
    else if (r.d <= now) learning.push(id);
    else if (r.d < end) later.push([id, r.d]);
  }
  for (const [id] of due.sort((a, b) => a[1] - b[1])) { const c = byId.get(id); if (free(c)) { take(c); reviews.push(id); } }
  learning.sort((a, b) => store.cards[a].d - store.cards[b].d);
  later.sort((a, b) => a[1] - b[1]);
  const allowed = (store.meta.newPerDay || PACE) + (store.days[key]?.x || 0), fresh = new Set();
  let room = allowed - Object.values(met).reduce((a, b) => a + b, 0);
  const share = Object.fromEntries(parts.map((p, i) => [p.id, Math.floor((allowed + parts.length - 1 - i) / parts.length) - met[p.id]]));
  for (const shared of [true, false]) for (const c of cards) {
    if (room <= 0) break;
    const p = partOf.get(c.d);
    if (fresh.has(c.id) || (shared && share[p] <= 0) || store.cards[c.id] || off.has(c.d) || !free(c)) continue;
    if (c.after && store.cards[c.after]?.s !== 2) continue;
    take(c); fresh.add(c.id); share[p]--; room--;
  }
  const mine = (id) => !part || partOf.get(byId.get(id).d) === part, out = { learning: learning.filter(mine), reviews: reviews.filter(mine), fresh: [...fresh].filter(mine), later: later.filter((x) => mine(x[0])) };
  return { ...out, left: out.learning.length + out.reviews.length + out.fresh.length };
}

// Extra time: a card for play without end once the day is done. It is practice: nothing is recorded, so nothing moves
// in the schedule. For the same reason it keeps away from what is coming up (due by the end of tomorrow, or among the
// next days' new cards, and their groups): seeing those now would make the real answer look better than it is.
// It takes turns between cards already met, the shakiest first, and ones still to come. `seen` holds what has been asked.
export function practice(store, now, part, seen) {
  const off = new Set(store.meta.off || []), end = dayEnd(now) + 864e5, key = dayKey(now), near = new Set(), unmet = cards.filter((c) => !store.cards[c.id] && !off.has(c.d));
  for (const [id, r] of Object.entries(store.cards)) if (byId.has(id) && (r.d < end || dayKey(r.lr) === key)) for (const g of groupsOf(byId.get(id))) near.add(g);
  for (const c of unmet.slice(0, (store.meta.newPerDay || PACE) * 3)) for (const g of groupsOf(c)) near.add(g);
  const mine = cards.filter((c) => !off.has(c.d) && (!part || partOf.get(c.d) === part));
  if (!mine.length) return null;
  let pool = mine.filter((c) => !seen.has(c.id) && !groupsOf(c).some((g) => near.has(g)));
  if (!pool.length) pool = mine.filter((c) => !seen.has(c.id));
  if (!pool.length) { const last = [...seen].at(-1); seen.clear(); pool = mine.filter((c) => c.id !== last); if (!pool.length) pool = mine; }
  const known = pool.filter((c) => store.cards[c.id]).sort((a, b) => recall(store.cards[a.id], now) - recall(store.cards[b.id], now)).slice(0, 12), fresh = pool.filter((c) => !store.cards[c.id]).slice(0, 40);
  const from = !fresh.length || (known.length && Math.random() < 0.5) ? known : fresh;
  return from[Math.floor(Math.random() * from.length)].id;
}

// The next card: what was forgotten first, then today's reviews in no order, then new ones. `ahead` also takes
// learning cards before their ten minutes are up, for when nothing else is left. Never the card just answered,
// unless it is the only one.
export function pick(store, now, ahead, last, part) {
  const q = today(store, now, part), first = (list) => list.find((id) => id !== last) ?? list[0];
  if (q.learning.length) return first(q.learning);
  if (q.reviews.length) return q.reviews[Math.floor(Math.random() * q.reviews.length)];
  if (q.fresh.length) return q.fresh[0];
  if (ahead && q.later.length) return first(q.later.map((x) => x[0]));
  return null;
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
