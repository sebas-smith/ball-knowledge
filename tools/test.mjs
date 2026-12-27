// Checks the rules in core.js and the questions themselves. Run:  node tools/test.mjs
import assert from "node:assert/strict";
import * as core from "../core.js";
const { cards, byId, judge } = core, DAY = 86400e3, T0 = new Date(2026, 11, 27, 10).getTime();
const ok = (id, t) => assert.equal(judge(t, byId.get(id)).ok, true, `${id}: "${t}" should be right`);
const no = (id, t) => assert.equal(judge(t, byId.get(id)).ok, false, `${id}: "${t}" should be wrong`);

// Questions
for (const c of cards) {
  assert.ok(c.q && c.a && c.g && c.w.length >= 3, c.id);
  if (!c.tap) assert.equal(judge(c.a, c).ok, true, `${c.id}: its own answer is not accepted`);
  if (!c.tap) for (const w of c.w) assert.notEqual(judge(w, c).ok, true, `${c.id}: the wrong answer "${w}" is accepted`);
  for (let i = 0; i < 5; i++) { const o = core.choices(c); assert.equal(new Set(o).size, 4, c.id); assert.ok(o.includes(c.a), c.id); }
}
// Typing
ok("bd_1957", "di stefano"); ok("bd_1957", "Alfredo di Stéfano"); ok("bd_1988", "van basten"); ok("bd_2008", "ronaldo"); ok("bd_2002", "Ronaldo");
no("bd_2002", "Cristiano Ronaldo"); ok("bd_1980", "rummenige"); ok("cl_2025", "psg"); ok("cl_1991", "red star"); ok("wc_1974_w", "Germany"); no("wc_2014_w", "Argentina");
ok("mo_solskjaer", "solskjaer"); ok("mo_solskjaer", "Solskjær"); ok("t_regista_w", "regista"); ok("re_brazil-5", "five"); no("re_brazil-5", "4"); ok("t_number-10_w", "ten");
assert.ok(judge("manchester", byId.get("pl_2013")).ask); assert.ok(judge(" ", byId.get("pl_2013")).ask); assert.equal(judge("milan", byId.get("cl_2010")).other, "Milan");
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
// The first day mixes topics; no two cards of a group; a second card waits for its first
{
  const q = core.today(core.emptyStore(), T0); assert.equal(q.left, 10);
  assert.ok(new Set(q.fresh.map((id) => byId.get(id).d)).size >= 8, "a mixed first day");
}
// Months of play, 85% right: nothing breaks, the limits hold, every card is met in the end
{
  const s = core.emptyStore(); let peak = 0, days = 0;
  for (; days < 200; days++) {
    let t = core.daysFrom(T0, days), last = null, n = 0; const groups = new Map(), first = new Set();
    for (let id; (id = core.pick(s, t, true, last)); last = id) {
      assert.ok(++n < 500, "a day ends");
      const c = byId.get(id), other = groups.get(c.g);
      assert.ok(!other || other === id, `${id} and ${other} on one day`); groups.set(c.g, id);
      if (!s.cards[id]) { first.add(id); if (c.after) assert.equal(s.cards[c.after].s, 2); }
      core.answer(s, id, Math.random() < 0.85, t); t += 15e3;
    }
    assert.ok(first.size <= 10); peak = Math.max(peak, n);
    if (Object.keys(s.cards).length === cards.length) break;
  }
  assert.equal(Object.keys(s.cards).length, cards.length, "all met");
  assert.equal(core.streak(s, core.daysFrom(T0, days)), days + 1);
  console.log(`At ten a day all ${cards.length} are met in ${days + 1} days; the busiest day had ${peak} answers.`);
}
// Topics off
{ const s = core.emptyStore(); s.meta.off = core.decks.slice(1).map((d) => d.id); assert.ok(core.today(s, T0).fresh.every((id) => byId.get(id).d === "worldcup")); }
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
console.log("All good.");
