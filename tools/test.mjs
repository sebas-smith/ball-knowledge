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
// One half at a time: each has its own share, and finishing one leaves the other's alone
{
  const s = core.emptyStore(), [a, b] = core.parts.map((p) => p.id), half = (id) => core.decks.find((d) => d.id === byId.get(id).d).p;
  assert.equal(core.today(s, T0, a).left, 5); assert.equal(core.today(s, T0, b).left, 5);
  let n = 0; for (let id; (id = core.pick(s, T0 + n * 1000, true, null, a)); n++) { assert.equal(half(id), a); core.answer(s, id, true, T0 + n * 1000); if (n > 40) assert.fail("no end"); }
  assert.equal(Object.keys(s.cards).length, 5); assert.equal(core.today(s, T0 + 60e3, b).fresh.length, 5); assert.equal(core.today(s, T0 + 60e3).fresh.length, 5);
  // Odd numbers, more asked for, and a half that is switched off
  s.meta.newPerDay = 5; const e = core.emptyStore(); e.meta.newPerDay = 5; assert.equal(core.today(e, T0, a).left, 3); assert.equal(core.today(e, T0).left, 5);
  e.meta.off = core.decks.filter((d) => d.p === a).map((d) => d.id); assert.equal(core.today(e, T0, b).left, 5);
}
// Extra time: never ends, records nothing, stays in its half, and keeps off what is coming up
{
  const s = core.emptyStore(); let t = T0;
  for (let d = 0; d < 20; d++, t += 864e5) for (let id, i = 0; (id = core.pick(s, t + i * 1000, true)); i++) core.answer(s, id, Math.random() < 0.85, t + i * 1000);
  t -= 864e5 - 36e5; const before = JSON.stringify(s), seen = new Set(), half = (id) => core.decks.find((d) => d.id === byId.get(id).d).p, tomorrow = new Set([...core.today(s, t + 864e5).reviews, ...core.today(s, t + 864e5).fresh]), groups = (id) => [byId.get(id).g, ...(byId.get(id).gs || [])];
  const near = new Set([...tomorrow].flatMap(groups)), got = [];
  for (let i = 0; i < 300; i++) { const id = core.practice(s, t, "", seen); assert.ok(id && !seen.has(id)); seen.add(id); got.push(id); assert.ok(!groups(id).some((g) => near.has(g)), `${id} gives away tomorrow`); }
  assert.ok(got.some((id) => s.cards[id]) && got.some((id) => !s.cards[id])); assert.equal(JSON.stringify(s), before);
  const only = new Set(); for (let i = 0; i < 900; i++) { const id = core.practice(s, t, core.parts[0].id, only); assert.ok(id); assert.equal(half(id), core.parts[0].id); only.add(id); }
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
// The first day mixes topics; no two cards of a group; a second card waits for its first
{
  const q = core.today(core.emptyStore(), T0); assert.equal(q.left, 10);
  assert.ok(new Set(q.fresh.map((id) => byId.get(id).d)).size >= 7, "a mixed first day");
  assert.equal(q.fresh.filter((id) => core.parts[0].id === core.decks.find((d) => d.id === byId.get(id).d).p).length, 5, "half and half");
}
// Months of play, 85% right: nothing breaks, the limits hold, every card is met in the end
{
  const s = core.emptyStore(); let peak = 0, days = 0;
  for (; days < 260; days++) {
    let t = core.daysFrom(T0, days), last = null, n = 0; const groups = new Map(), of = (c) => [c.g, ...(c.gs || [])], first = new Set();
    for (let id; (id = core.pick(s, t, true, last)); last = id) {
      assert.ok(++n < 500, "a day ends");
      const c = byId.get(id);
      for (const g of of(c)) { const other = groups.get(g); assert.ok(!other || other === id, `${id} and ${other} on one day`); groups.set(g, id); }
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
{ const s = core.emptyStore(); s.meta.off = core.decks.map((d) => d.id).filter((d) => d !== "worldcup"); assert.ok(core.today(s, T0).fresh.every((id) => byId.get(id).d === "worldcup")); }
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
