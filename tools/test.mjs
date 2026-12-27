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
  assert.ok(byId.get("ru_wall-dist").a.includes("m)"));
}
// Ways of answering: chosen first, then letters and typing once it is known
{
  const s = core.emptyStore(), c = byId.get("wc_2014_w"), id = c.id, rec = (sd, r) => ({ s: 2, sd, r });
  assert.ok(["pick", "out"].includes(core.format(s, c))); s.cards[id] = rec(3, 2); assert.equal(core.format(s, c), "tiles");
  s.cards[id] = rec(9, 3); assert.equal(core.format(s, c), "tiles"); s.cards[id] = rec(9, 4); assert.equal(core.format(s, c), "type");
  s.meta.how = "tap"; assert.ok(["pick", "out"].includes(core.format(s, c))); s.meta.how = "type"; assert.equal(core.format(core.emptyStore(), byId.get("ru_boot")), "tf");
}
// Play in one half stays there; with one topic on it is all there is; with none there is nothing
{
  const s = core.emptyStore(), half = (id) => core.decks.find((d) => d.id === byId.get(id).d).p; let t = T0;
  for (const p of core.parts) for (let i = 0; i < 150; i++, t += 15e3) { const id = core.next(s, t, { part: p.id }); assert.equal(half(id), p.id); core.answer(s, id, Math.random() < 0.8, t); }
  s.meta.off = core.decks.map((d) => d.id).filter((d) => d !== "craft"); for (let i = 0; i < 200; i++, t += 15e3) { const id = core.next(s, t); assert.equal(byId.get(id).d, "craft"); core.answer(s, id, true, t); }
  s.meta.off = core.decks.map((d) => d.id); assert.equal(core.next(s, t), null);
}
// Pictures: named people and teams are found, and never the wrong one
assert.deepEqual(core.named("Who beat Manchester United and Real Madrid?", {}), ["Manchester United", "Real Madrid"]); assert.deepEqual(core.named("Cristiano Ronaldo", {}), ["Cristiano Ronaldo"]);
assert.deepEqual(core.named("Luis Suárez", byId.get("bd_1960")), []); assert.deepEqual(core.named("Milan", byId.get("cl_m-derbies")), []);
// Progress from the first version (27 December 2026) is still there: these ids were published, only the records went
{
  const { execFileSync } = await import("node:child_process");
  // The women left the photo questions with Players.
  const WOMEN = new Set(["alexia-putellas", "aitana-bonmati", "ada-hegerberg", "megan-rapinoe", "marta", "sam-kerr"].map((n) => "who_" + n));
  let old = []; try { old = [...execFileSync("git", ["show", "6cc35ba:data/data.js"], { maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] }).toString().matchAll(/\{"id":"([^"]+)"/g)].map((m) => m[1]); } catch {}
  const gone = old.filter((id) => !byId.has(id) && core.decks.every((d) => d.id !== id)); assert.ok(gone.every((id) => id.startsWith("re_") || id === "records" || WOMEN.has(id)), gone.join());
  if (old.length) console.log(`${old.length - gone.length} published ids kept, ${gone.length} dropped.`);
}
// Test me: every kind comes up, for every group, and each has one right answer that the profiles bear out
{
  const { default: P } = await import("../data/players.js"), { question } = await import("../quiz.js"), of = new Map(P.list.map((p) => [p.n, p])), has = (p) => !!core.pics[p.n];
  const told = (p) => p.job.map((j) => j[1] + " " + j[2]).join("; ");
  for (const g of ["all", ...P.groups.map((x) => x[0])]) {
    const seen = [], kinds = {};
    for (let i = 0; i < 1500; i++) {
      const c = question(P.list, g, seen, has), p = P.list.find((x) => x.id === c.who), say = `${c.q} ${c.a} / ${c.w}`; kinds[c.kind] = (kinds[c.kind] || 0) + 1;
      assert.ok(g === "all" || p.g === g, say); assert.ok(!c.w.includes(c.a) && !/undefined|null|NaN/.test(JSON.stringify(c)), say);
      if (!c.k) assert.equal(new Set(core.choices(c)).size, c.kind === "goals" ? 2 : 4, say);
      if (c.face) assert.ok(core.pics[c.face], say);
      if (c.kind === "club") { assert.ok(told(p).includes(c.a), say); assert.ok(!c.w.some((w) => told(p).includes(w)), say); }
      if (c.kind === "odd") { const club = /for (.+)\?/.exec(c.q)[1]; assert.ok(!told(of.get(c.a)).includes(club), say); assert.ok(c.w.every((w) => of.get(w).job.some((j) => j[1] === club)), say); }
      if (c.kind === "clubs") for (const [n, club] of c.m) for (const [m] of c.m) assert.equal(told(of.get(m)).includes(club), n === m, say + JSON.stringify(c.m));
      if (c.kind === "ages") assert.deepEqual(c.r, [...c.r].sort((a, b) => of.get(a).b.localeCompare(of.get(b).b)));
      if (c.kind === "clues") assert.ok(!c.clues.join(" ").includes(c.a), say + c.clues);
      if (c.kind === "goals") assert.ok(of.get(c.a).caps[0][4] > of.get(c.w[0]).caps[0][4], say);
    }
    assert.ok(Object.keys(kinds).length >= (g === "kid" ? 7 : 10), g + JSON.stringify(kinds));
    if (g === "all") console.log("Test me:", Object.entries(kinds).map((x) => x.join(" ")).join(", "));
  }
}
// Typing
ok("bd_1957", "di stefano"); ok("bd_1957", "Alfredo di Stéfano"); ok("bd_1988", "van basten"); ok("bd_2008", "ronaldo"); ok("bd_2002", "Ronaldo");
no("bd_2002", "Cristiano Ronaldo"); ok("bd_1980", "rummenige"); ok("cl_2025", "psg"); ok("cl_1991", "red star"); ok("wc_1974_w", "Germany"); no("wc_2014_w", "Argentina");
ok("mo_solskjaer", "solskjaer"); ok("mo_solskjaer", "Solskjær"); ok("t_regista_w", "regista"); ok("t_number-10_w", "ten");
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
  assert.ok(new Set(got.map((id) => byId.get(id).d)).size >= 7, "a mixed start"); assert.equal(got.filter((id) => core.parts[0].id === core.decks.find((d) => d.id === byId.get(id).d).p).length, 5, "half and half");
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
// A store from when there was a daily number goes on as it was
{
  const s = core.emptyStore(); for (let d = 0; d < 6; d++) for (const c of cards.slice(d * 10, d * 10 + 10)) core.answer(s, c.id, true, core.daysFrom(T0, d));
  s.meta = core.cleanMeta({ newPerDay: 15, off: [], how: "mix", t: 5 }); const t = core.daysFrom(T0, 6), due = Object.keys(s.cards).filter((id) => s.cards[id].d < core.dayEnd(t)); assert.ok(due.length);
  assert.ok(due.includes(core.next(s, t))); assert.equal(s.meta.newPerDay, 15);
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
// The lasting copy of the first version: always the same place for one code, a different one for another
{ const a = core.newCode(), x = await core.savedCode(a); assert.ok(core.okCode(x) && x !== a); assert.equal(x, await core.savedCode(a)); assert.notEqual(x, await core.savedCode(core.newCode())); }
console.log("All good.");
