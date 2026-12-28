// Checks the rules in core.js and the questions themselves. Run:  node tools/test.mjs
import assert from "node:assert/strict";
import * as core from "../core.js";
const { cards, byId, judge } = core, DAY = 86400e3, T0 = new Date(2026, 11, 27, 10).getTime();
const ok = (id, t) => assert.equal(judge(t, byId.get(id)).ok, true, `${id}: "${t}" should be right`);
const no = (id, t) => assert.equal(judge(t, byId.get(id)).ok, false, `${id}: "${t}" should be wrong`);

// Questions
for (const c of cards) {
  assert.ok(c.q && c.a && c.g, c.id); assert.ok(core.decks.some((d) => d.id === c.d), c.id);
  if (!c.tap) assert.equal(judge(c.a, c).ok, true, `${c.id}: its own answer is not accepted`);
  if (!c.tap) for (const w of c.w) assert.notEqual(judge(w, c).ok, true, `${c.id}: the wrong answer "${w}" is accepted`);
  if (!c.k) for (let i = 0; i < 5; i++) { const o = core.choices(c); assert.equal(new Set(o).size, 4, c.id); assert.ok(o.includes(c.a), c.id); }
  if (c.tl) { const l = core.letters(c); for (const ch of c.tl.replace(/ /g, "")) { const i = l.indexOf(ch); assert.ok(i >= 0, c.id); l.splice(i, 1); } assert.ok(core.right.tiles(c, c.tl.replace(/ /g, ""))); }
  if (c.k === "num") assert.equal(core.right.num(c, core.start(c)), false, `${c.id}: the slider starts on the answer`);
}
// The other kinds of question
{
  const k = (kind) => cards.find((c) => c.k === kind), m = k("multi"), o = k("order"), t = k("match"), n = k("num");
  assert.ok(core.right.multi(m, [...m.r].reverse())); assert.ok(!core.right.multi(m, m.r.slice(1))); assert.ok(!core.right.multi(m, [...m.r, m.w[0]]));
  assert.ok(core.right.order(o, [...o.r])); assert.ok(!core.right.order(o, [...o.r].reverse()));
  assert.ok(core.right.match(t, Object.fromEntries(t.m))); assert.ok(!core.right.match(t, { ...Object.fromEntries(t.m), [t.m[0][0]]: t.m[1][1] }));
  assert.ok(core.right.num(n, n.v)); assert.ok(!core.right.num(n, n.v + (n.n.tol || 0) + n.n.st));
}
// Ways of answering: chosen first, then letters and typing once it is known
{
  const s = core.emptyStore(), c = byId.get("wc_1994_w"), id = c.id, rec = (sd, r) => ({ s: 2, sd, r });
  assert.equal(core.format(s, c), "pick"); s.cards[id] = rec(3, 2); assert.equal(core.format(s, c), "tiles");
  s.cards[id] = rec(9, 3); assert.equal(core.format(s, c), "tiles"); s.cards[id] = rec(9, 4); assert.equal(core.format(s, c), "type");
  s.meta.how = "tap"; assert.equal(core.format(s, c), "pick");
}
// The match situations are only asked for on their own, and never run out
{
  const s = core.emptyStore(); let t = T0; const recent = [];
  assert.ok(cards.filter((c) => c.s).length >= 30);
  for (let i = 0; i < 200; i++, t += 15e3) { const id = core.next(s, t, { scene: true, recent }); assert.ok(byId.get(id).s); assert.ok(!recent.slice(-3).includes(id)); recent.push(id); core.answer(s, id, Math.random() < 0.7, t); }
  for (let i = 0; i < 60; i++, t += 15e3) { const id = core.next(s, t); assert.ok(!byId.get(id).s); core.answer(s, id, true, t); }
  // One topic or one position only, for longer than it has questions: never anything else, and never the same one twice running.
  for (const [scene, only] of [[true, (c) => c.pos === "gk"], [true, (c) => c.pos === "wing"], [false, (c) => c.d === "words"], [false, (c) => c.d === "winners"]]) {
    const one = core.emptyStore(), list = []; let u = t;
    for (let i = 0; i < 120; i++, u += 15e3) { const id = core.next(one, u, { scene, only, recent: list }); assert.ok(only(byId.get(id)) && !!byId.get(id).s === scene); assert.notEqual(id, list.at(-1)); list.push(id); core.answer(one, id, Math.random() < 0.7, u); }
    if (scene) assert.equal(new Set(list).size, cards.filter(only).length);
  }
}
// A question never holds its own answer, nor offers a team it has just named as the loser
for (const c of cards) if (!c.k && !c.s && c.d === "winners") { assert.ok(!c.q.includes(c.a), c.q + c.a); for (const w of c.w) assert.ok(!new RegExp(`(^|beat |Did |did |The |the )${w}( |$)`).test(c.q) || /World Cup, with|for /.test(c.q), `${c.q} offers ${w}`); }
// Typing
ok("bd_1957", "di stefano"); ok("bd_1957", "Alfredo di Stéfano"); ok("bd_1988", "van basten"); ok("bd_2002", "Ronaldo");
no("bd_2002", "Cristiano Ronaldo"); ok("bd_1980", "rummenige"); ok("cl_2020_l", "psg"); ok("cl_1991", "red star"); ok("wc_1974_w", "Germany"); no("wc_1978_w", "Netherlands");
ok("his-carragher", "maldini"); ok("wo_regista", "regista");
assert.ok(judge("manchester", byId.get("pl_1994")).ask || byId.get("pl_1994").a === "Blackburn Rovers"); assert.ok(judge(" ", byId.get("pl_2013")).ask); assert.equal(judge("milan", byId.get("cl_2010")).other, "Milan");
// Scheduling: gaps grow when right, and a miss comes back in ten minutes
{
  const s = core.emptyStore(), id = cards[0].id; let t = T0, last = 0;
  core.answer(s, id, false, t); assert.equal(s.cards[id].d, t + 600e3);
  t += 600e3; core.answer(s, id, true, t);
  for (let i = 0; i < 5; i++) { const gap = s.cards[id].d - t; assert.ok(gap > last, "gaps grow"); last = gap; t = s.cards[id].d; core.answer(s, id, true, t); }
  assert.ok(last > 30 * DAY);
  core.answer(s, id, false, t += last); assert.equal(s.cards[id].s, 3); assert.equal(s.cards[id].d, t + 600e3);
}
// Undo puts everything back
{ const s = core.emptyStore(), before = JSON.stringify(s), u = core.answer(s, cards[0].id, true, T0); core.undo(s, cards[0].id, u); s.dirty = {}; assert.equal(JSON.stringify(s), before); }
// Extra goes at a question: right again the same day moves nothing; right every day, long before it is due, adds up
// to no more than being right on time, and never brings it earlier; a miss counts whenever it comes
{
  const id = cards[0].id, s = core.emptyStore(); let t = T0; core.answer(s, id, true, t);
  while (s.cards[id].sd < 20) core.answer(s, id, true, t = s.cards[id].d);
  const { d, st, lr } = s.cards[id]; for (let i = 0; i < 20; i++) core.answer(s, id, true, t += 20 * 60e3);
  assert.deepEqual([s.cards[id].d, s.cards[id].st, s.cards[id].lr], [d, st, lr]);
  const once = structuredClone(s); core.answer(once, id, true, d); let due = d;
  for (t = lr + DAY; t < d; t += DAY) { core.answer(s, id, true, t); assert.ok(s.cards[id].d >= due); due = s.cards[id].d; }
  assert.ok(s.cards[id].st <= once.cards[id].st, `daily ${s.cards[id].st}, once ${once.cards[id].st}`);
  core.answer(s, id, false, t); assert.equal(s.cards[id].d, t + 600e3);
}
// The first minutes: topics mixed, half and half, and what is missed comes back before long, but not at once
{
  const s = core.emptyStore(), got = []; let t = T0;
  for (let i = 0; i < 10; i++, t += 15e3) { const id = core.next(s, t, { recent: got }); assert.ok(!s.cards[id]); got.push(id); core.answer(s, id, true, t); }
  assert.ok(new Set(got.map((id) => byId.get(id).d)).size >= 7, "a mixed start"); assert.ok(got.filter((id) => core.decks.find((d) => d.id === byId.get(id).d).p === "pitch").length >= 6, "two about playing for each one about the game");
  const all = core.emptyStore(), miss = []; for (let i = 0; i < 60; i++, t += 15e3) { const id = core.next(all, t, { recent: miss }); assert.ok(!miss.slice(-4).includes(id)); miss.push(id); core.answer(all, id, false, t); }
  assert.equal(new Set(miss).size, core.LOAD, "no more new ones while so many haven't stuck");
}
// Months of play by someone who forgets as FSRS expects: a little every day, a lot every day, and once in a while
for (const [who, perDay, gap, days] of [["20 a day", 20, 1, 120], ["150 a day", 150, 1, 60], ["400 a day", 400, 1, 15], ["40 every fifth day", 40, 5, 200]]) {
  const s = core.emptyStore(), dueSeen = [0, 0], news = []; let t, since = 99, late = 0;
  for (let day = 0; day < days; day += gap) {
    t = core.daysFrom(T0, day); const recent = [], groups = new Map(); let fresh = 0;
    for (let i = 0; i < perDay; i++, t += 15e3) {
      const id = core.next(s, t, { recent, since }), c = byId.get(id), r = s.cards[id]; assert.ok(id && id !== recent.at(-1)); assert.ok(!recent.slice(-2).includes(id));
      if (perDay < 400) for (const g of [c.g, ...(c.gs || [])]) { const o = groups.get(g); assert.ok(!o || o === id, `${id} and ${o} on one day`); groups.set(g, id); }
      if (!r) { fresh++; since = 0; if (c.after) assert.equal(s.cards[c.after].s, 2); } else since++;
      const good = Math.random() < (!r ? 0.5 : r.s !== 2 ? 0.8 : core.recall(r, t));
      if (r?.s === 2 && r.d < core.dayEnd(t)) { dueSeen[0]++; if (good) dueSeen[1]++; }
      core.answer(s, id, good, t); recent.push(id); if (recent.length > 60) recent.shift();
    }
    news.push(fresh); late = Object.values(s.cards).filter((r) => r.s === 2 && r.d < core.dayEnd(t) && r.lr < t - DAY).length;
  }
  const n = core.summary(s, t); console.log(`${who}, ${days} days: ${n.met} met, ${n.young + n.solid} known, ${Math.round(n.recall * 100)}% remembered, ${Math.round(100 * dueSeen[1] / dueSeen[0])}% right when due, new a day ${news[0]} at first and ${Math.max(...news)} at most, ${late} waiting at the end.`);
  assert.ok(n.recall > 0.8, "it sticks"); if (gap === 1) assert.equal(core.streak(s, t), days);
}
// Backups
{
  const a = core.emptyStore(), b = core.emptyStore(); core.answer(b, cards[0].id, true, T0);
  assert.equal(core.merge(a, JSON.parse(JSON.stringify(b))), 2); assert.equal(core.merge(a, b), 0);
  assert.throws(() => core.merge(a, {})); assert.equal(core.merge(a, { cards: { [cards[1].id]: { t: 1 }, nope: {} } }), 0);
}
// Syncing: the newer record wins on both sides, what the other lacks is sent, and an earlier copy can be put back
{
  const a = core.emptyStore(), b = core.emptyStore(), [x, y] = cards.map((c) => c.id), copy = (s) => JSON.parse(JSON.stringify(s));
  core.answer(a, x, true, T0); core.answer(b, x, false, T0 + 1000); core.answer(b, y, true, T0 + 2000); a.dirty = {}; b.dirty = {};
  const old = copy(a), a2 = copy(a);
  core.merge(a, copy(b)); assert.equal(a.cards[x].t, T0 + 1000); assert.ok(a.cards[y]); assert.deepEqual(a.dirty, {});
  core.merge(b, a2); assert.equal(b.cards[x].t, T0 + 1000); assert.ok(b.dirty["cards/" + x] && b.dirty["cards/" + y]);
  core.restore(a, old, T0 + 9000); assert.equal(a.cards[x].d, old.cards[x].d); assert.equal(a.cards[x].t, T0 + 9000); assert.ok(a.cards[y]);
  const c = core.newCode(); assert.ok(core.okCode(c)); assert.equal(core.readCode("https://x.io/b/#sync=" + c), c); assert.equal(core.readCode(c.slice(1)), null); assert.equal(core.readCode("abc" + c), null);
}
// The first version: its two places are always the same for one code, and never the code's own
{ const a = core.newCode(), x = await core.savedCode(a), y = await core.homeOf(a); assert.ok(core.okCode(x) && core.okCode(y) && new Set([a, x, y]).size === 3); assert.equal(x, await core.savedCode(a)); assert.notEqual(x, await core.savedCode(core.newCode())); }
// and two copies of its progress are joined whole, with questions this version doesn't have
{
  const r = (t) => ({ s: 2, d: t, st: 5, df: 5, r: 1, l: 0, ls: 0, sd: 5, lr: t, f: t, t }), day = (t) => ({ t, n: 3, c: 2 });
  const { all, unsent } = core.joinOld({ cards: { gone_a: r(5), gone_b: r(1) }, days: { "2026-12-26": day(2) }, meta: { t: 3 } }, { cards: { gone_b: r(4), gone_c: r(2) }, days: { "2026-12-25": day(1) } });
  assert.deepEqual([all.cards.gone_a.t, all.cards.gone_b.t, all.cards.gone_c.t, Object.keys(all.days).length, all.meta.t], [5, 4, 2, 2, 3]); assert.deepEqual(Object.keys(unsent), ["cards/gone_a", "days/2026-12-26"]);
  assert.deepEqual(core.joinOld(null, { cards: null, days: null, meta: null }), { all: { cards: {}, days: {} }, unsent: {} });
}
console.log("All good.");
