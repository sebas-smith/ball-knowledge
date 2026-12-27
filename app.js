// The page: Today, the session, Progress, Tactics, Players and Settings. The rules live in core.js.
import * as core from "./core.js";
import { DB as REAL_DB } from "./config.js";
import { question } from "./quiz.js";
import tactics from "./data/tactics.js";
const { cards, decks, parts, pics, byId } = core;

// ---- Progress, kept on this device and in the database (see "The database" below) ----
// Test mode (?test on the address, or Settings) is a second, throwaway copy with no daily limit.
const TEST = new URLSearchParams(location.search).has("test");
const DB = TEST ? "" : REAL_DB;
const KEY = TEST ? "ball-test" : "ball-v1", HINT = "ball-install-hint";
const disk = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
  drop(k) { try { localStorage.removeItem(k); } catch {} },
};
let store = load(), warned = false;
function blank() { const s = core.emptyStore(); if (TEST) s.meta.newPerDay = 50; return s; }
function load() {
  try { const s = JSON.parse(disk.get(KEY)); if (s?.cards && s.days) return { cards: s.cards, days: s.days, meta: core.cleanMeta(s.meta), dirty: s.dirty || {}, code: core.okCode(s.code) ? s.code : "" }; } catch {}
  return blank();
}
function save() {
  if (disk.set(KEY, JSON.stringify(store)) || warned) return;
  warned = true;
  toast("This browser won't let the site save, so progress will be lost when you close it.");
}
function setMeta(change) { store.meta = { ...store.meta, ...change, t: Date.now() }; store.dirty.meta = 1; save(); pushSoon(); }

// ---- Small helpers ----
const $ = (id) => document.getElementById(id);
// A formation is never split over two lines: a joiner after each dash.
const whole = (t) => t.replace(/\d(?:–\d){2,}/g, (f) => f.replaceAll("–", "–\u2060"));
function el(tag, cls, ...kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const k of kids.flat(2)) if (k != null && k !== false && k !== "") e.append(typeof k === "string" ? whole(k) : k);
  return e;
}
function button(cls, text, press) { const b = el("button", cls, text); b.type = "button"; b.onclick = press; return b; }
function link(cls, text, href) { const a = el("a", cls, text); a.href = href; return a; }
function icon(path) { const t = document.createElement("template"); t.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`; return t.content.firstChild; }
const TICK = "M5 12.5l4.5 4.5L19 7.5", CROSS = "M6 6l12 12M18 6L6 18", LEFT = "M15 5l-7 7 7 7";
const plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const deckOf = (c) => decks.find((d) => d.id === c.d);
const inPart = (p) => decks.filter((d) => d.p === p.id);

// ---- Pictures: a photo, a flag, a crest, or a shield in the club's colours where the crest isn't free to use ----
let shields = 0;
function picture(name, size = "") {
  const p = pics[name], box = el("span", `pic ${p.k} ${size}`);
  if (p.f) {
    const i = el("img"); i.alt = ""; i.decoding = "async"; i.src = p.f;
    i.onerror = () => box.replaceChildren(el("em", null, "No picture without a connection"));
    box.append(i); return box;
  }
  const [pattern, a, b, ink] = p.c, id = "sh" + shields++, words = name.split(/[ -]/), t = document.createElement("template");
  const text = (words.length > 1 ? words.map((w) => w[0]).join("") : name.slice(0, 3)).toUpperCase().slice(0, 3);
  const bars = (vertical) => [0, 2, 4].map((n) => (vertical ? `<path d="M${n * 8} 0h8v48h-8z"/>` : `<path d="M0 ${n * 9.6}h40v9.6H0z"/>`)).join("");
  const over = { stripes: bars(true), hoops: bars(false), halves: '<path d="M0 0h20v48H0z"/>', band: '<path d="M0 14h40v18H0z"/>', pale: '<path d="M12 0h16v48H12z"/>', sash: '<path d="M0 0h13l27 34v14h-5L0 6z"/>', sleeves: '<path d="M0 0h8v48H0zM32 0h8v48h-8z"/>', plain: "" }[pattern];
  const [under, on] = ["stripes", "hoops", "halves"].includes(pattern) ? [b, a] : [a, b], busy = !["plain", "sleeves", "pale"].includes(pattern);
  t.innerHTML = `<svg viewBox="0 0 40 48" aria-hidden="true"><clipPath id="${id}"><path d="M3 3q17 5 34 0v22q0 14-17 20Q3 39 3 25z"/></clipPath><g clip-path="url(#${id})" stroke="none"><path fill="${under}" d="M0 0h40v48H0z"/><g fill="${on}">${over}</g>${busy ? `<path fill="${ink === "#ffffff" ? "#10231a" : "#ffffff"}" d="M0 15h40v15H0z"/>` : ""}<text x="20" y="27" fill="${ink}"${pattern === "sleeves" || pattern === "pale" ? ' class="slim"' : ""}>${text}</text></g><path class="rim" d="M3 3q17 5 34 0v22q0 14-17 20Q3 39 3 25z"/></svg>`;
  box.append(t.content.firstChild);
  return box;
}
// The names an answer is made of, if every part of it has a picture ("Celtic and Rangers" has two).
function pictured(text, card) {
  if (pics[text] && !card.np?.includes(text)) return [text];
  const names = core.named(text, card);
  return names.length === 2 && text === names.join(" and ") ? names : [];
}
let toastTimer;
function toast(text) {
  $("toast").textContent = text; $("toast").hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { $("toast").hidden = true; }, 5000);
}
function span(ms) {
  const m = Math.round(ms / 60e3);
  if (m < 60) return m < 2 ? "a minute" : `${m} minutes`;
  if (m < 36 * 60) return plural(Math.round(m / 60), "hour");
  const d = Math.round(m / 1440);
  if (d < 60) return plural(d, "day");
  return d < 700 ? `${Math.round(d / 30)} months` : `${(d / 365).toFixed(1)} years`;
}

// ---- Which view ----
let view = "today", arg = "", session = null, reloadWhenIdle = false;
const VIEWS = { today: viewToday, learn: viewLearn, extra: viewLearn, test: viewLearn, tactics: viewTactics, players: viewPlayers, progress: viewProgress, settings: viewSettings };
const playing = () => ["learn", "extra", "test"].includes(view), asked = new Set();
// Which half is being played: "" for both. Kept on this device; a half with every topic off can't be chosen.
const halves = () => parts.filter((p) => inPart(p).some((d) => !store.meta.off.includes(d.id)));
const part = () => { let p = ""; try { p = localStorage["ball-part"] || ""; } catch {} return halves().length > 1 && halves().some((x) => x.id === p) ? p : ""; };
function choosePart() {
  if (halves().length < 2) return null;
  const now = part(), row = el("div", "seg halves"); row.setAttribute("role", "group"); row.setAttribute("aria-label", "What to play");
  for (const [id, n] of [["", "All"], ...parts.map((p) => [p.id, p.n])]) {
    const b = button(id === now ? "on" : "", n, () => { try { localStorage["ball-part"] = id; } catch {} render(); });
    b.setAttribute("aria-pressed", String(id === now)); row.append(b);
  }
  return row;
}
function route() {
  // A sync link opened here: take the code from it, and the code out of the address.
  if (location.hash.startsWith("#sync=")) { const code = core.readCode(location.hash); history.replaceState(null, "", location.pathname + location.search + "#today"); if (code) useCode(code); }
  const [v, a = ""] = location.hash.slice(1).split("/");
  if (v !== "players") playersAt = 0; if (v !== "tactics" && v !== "extra") tacticsAt = 0;
  view = v === "library" ? "progress" : VIEWS[v] ? v : "today"; arg = a;
  // Test me (view "test"): a is whom about. In extra time a is one topic or formation (set).
  const test = view === "test" ? (["legend", "now", "kid"].includes(a) ? a : "all") : "";
  session = !playing() ? null : session && session.view === view && session.about === a ? session : { view, extra: view !== "learn", test, seen: [], about: a, set: view === "extra" && a ? quizOf(a) : null, part: part(), ahead: false, last: null, cur: null, done: 0, good: 0, again: [] };
  if (reloadWhenIdle && !playing() && !location.hash.startsWith("#players/")) { location.reload(); return; }
  if ($("detail").open) $("detail").close();
  render(); scrollTo(0, arg ? 0 : view === "players" ? playersAt : view === "tactics" ? tacticsAt : 0);
}
function render() {
  document.body.classList.toggle("learning", playing());
  for (const a of $("nav").children) { const on = a.hash === "#" + view; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  $("main").replaceChildren(...VIEWS[view]().filter(Boolean));
  const f = $("main").querySelector("[data-focus]");
  if (f && (f.tagName === "INPUT" || byKeys)) f.focus({ preventScroll: true });
}
let byKeys = false;
addEventListener("keydown", () => { byKeys = true; }, true);
addEventListener("pointerdown", () => { byKeys = false; }, true);

// ---- Today ----
const EXTRA = "Extra time is practice without end. It doesn't change when your questions come back.";
function viewToday() {
  const now = Date.now(), half = part(), q = core.today(store, now, half), all = half ? core.today(store, now) : q, day = store.days[core.dayKey(now)], started = Object.keys(store.cards).length > 0;
  const hero = el("section", "pitch hero"), more = link("btn" + (q.later.length ? "" : " go"), "Keep playing", "#extra");
  if (q.left) {
    const old = q.learning.length + q.reviews.length;
    hero.append(el("p", "eyebrow", day?.n ? "Still to play today" : "Today"), el("p", "count", String(q.left)),
      el("p", "lede", [old && plural(old, "review"), q.fresh.length && plural(q.fresh.length, "new question")].filter(Boolean).join(" and ")),
      link("btn go", day?.n ? "Carry on" : "Kick off", "#learn"));
  } else if (q.later.length) {
    hero.append(el("p", "eyebrow", "Today"), el("p", "count word", "Nearly there"),
      el("p", "lede", `${plural(q.later.length, "question")} from today ${q.later.length === 1 ? "comes" : "come"} back in ${span(q.later[0][1] - now)}.`), link("btn go", "Finish them now", "#learn"), more);
  } else {
    hero.append(el("p", "eyebrow", "Today"), el("p", "count word", half && all.left ? "Half done" : "Full time"),
      el("p", "lede", (half && all.left ? `${plural(all.left, "question")} left in ${parts.find((p) => p.id !== half).n}. ` : day?.n ? `${day.c} of ${day.n} right today. ` : "Nothing is due today. ") + EXTRA), more,
      !half && cards.some((c) => !store.cards[c.id] && !store.meta.off.includes(c.d)) && button("btn", "Learn 5 more new ones", () => {
        const k = core.dayKey(now), d = store.days[k] || { n: 0, c: 0, x: 0 };
        const met = Object.values(store.cards).filter((r) => core.dayKey(r.f) === k).length;
        // From where today stands, so five more really are five, even if the pace was lowered since.
        store.days[k] = { ...d, x: Math.max(d.x || 0, met - store.meta.newPerDay) + 5, t: now }; store.dirty[`days/${k}`] = 1; save(); pushSoon();
        if (core.today(store, now).left) location.hash = "#learn"; else toast("The rest open up tomorrow, once their partner questions have stuck.");
      }) || "");
  }
  const out = [choosePart(), hero, week(now)];
  if (started) out.push(installHint());
  if (DB) out.push(el("p", "quiet sync", syncText()));
  if (TEST) out.push(el("p", "quiet", "Test mode: nothing here counts. Leave it in Settings."));
  return out;
}
function week(now) {
  const n = core.streak(store, now), row = el("div", "week"), today = new Date(now - 4 * 3600e3), monday = -((today.getDay() + 6) % 7);
  for (let i = 0; i < 7; i++) {
    const t = core.daysFrom(now, monday + i), did = !!store.days[core.dayKey(t)]?.n;
    const name = new Date(t - 4 * 3600e3).toLocaleDateString("en-GB", { weekday: "long" });
    const d = el("div", (did ? "did " : "") + (monday + i === 0 ? "now" : ""), el("i", null, did && icon(TICK)), name.slice(0, 2));
    d.setAttribute("role", "img"); d.setAttribute("aria-label", `${name}: ${did ? "played" : "not played"}`);
    row.append(d);
  }
  return el("section", "stack", el("div", "between", el("h2", null, "This week"), el("span", null, n ? `${plural(n, "day")} in a row` : "Start a streak today")), row);
}
function bar(s, big) {
  const b = el("div", "bar" + (big ? " big" : ""));
  for (const k of ["solid", "young", "learning", ...(big ? ["none"] : [])]) if (s[k]) { const i = el("i", k); i.style.flex = `0 1 ${(s[k] / s.total) * 100}%`; b.append(i); }
  return b;
}
function partBox(p, now, list = inPart(p)) {
  if (!list.length) return null;
  const s = core.summary(store, now, list.map((d) => d.id));
  return el("section", "part " + p.id, el("div", "parthead", el("h2", null, p.n), el("p", null, p.about), el("div", "between", bar(s), el("span", null, `${s.young + s.solid} of ${s.total}`))), el("div", "decks", list.map((d) => deckRow(d, now))));
}
function deckRow(d, now) {
  const s = core.summary(store, now, [d.id]);
  return link("deck", [el("b", null, d.n), el("span", null, `${s.young + s.solid} of ${s.total} known`), bar(s)], "#progress/" + d.id);
}

// Putting it on the home screen: the browser's own prompt where there is one, or how to do it on an iPhone.
let installer = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installer = e; if (view === "today") render(); });
addEventListener("appinstalled", () => { installer = null; disk.set(HINT, "1"); if (view === "today") render(); });
function installHint() {
  const inApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent);
  if (inApp || disk.get(HINT) || !(installer || ios)) return null;
  const no = button("btn", "Not now", () => { disk.set(HINT, "1"); render(); });
  return el("section", "stack", el("h2", null, "Put it on your home screen"),
    el("p", "quiet", installer ? "It opens like an app and works with no signal." : "In Safari, tap Share, then Add to Home Screen. It opens like an app and works with no signal. The app starts with its own progress: to carry on from here, copy your sync link in Settings first and paste it into the app's Settings."),
    installer ? el("div", "pair", no, button("btn go", "Install", async () => { const p = installer; installer = null; await p.prompt(); render(); })) : no);
}

// ---- The session ----
// The pitch holds the question; after the answer the same space holds what to remember. The answers and the
// button under them keep their places, so nothing jumps.
function viewLearn() {
  const now = Date.now();
  if (!session.cur) {
    if (session.test && !players) { getPlayers(); return [extraBar(), el("p", "quiet", "Getting the players…")]; }
    const card = session.test ? nextTest() : byId.get(session.extra ? nextExtra(now) : core.pick(store, now, session.ahead, session.last, session.part));
    if (!card) return viewRest(now);
    const id = card.id;
    session.cur = { id, card, fresh: !session.test && !store.cards[id], how: card.how || core.format(store, card), phase: "ask", first: true };
    SETUP[session.cur.how]?.(session.cur, card);
  }
  const cur = session.cur, q = session.extra ? null : core.today(store, now, session.part), done = cur.phase === "done", first = cur.first;
  cur.first = false;
  return [q ? topBar(q.left + q.later.length) : extraBar(), el("div", `play ${cur.phase} by-${cur.how}${first ? " arrive" : ""}`, stage(cur, now), BODY[cur.how]?.(cur), done ? footDone(cur) : FOOT[cur.how]?.(cur) || footAsk(cur))];
}
// In extra time a miss comes round again a few questions later. Nothing here touches the store.
function nextExtra(now) {
  // The quiz about one formation, or all of them: each of its questions once, and the missed ones until they are right.
  if (session.set) { const i = session.again.findIndex((x) => x.at <= session.done || !session.set.length); return i >= 0 ? session.again.splice(i, 1)[0].id : session.set.shift(); }
  const i = session.again.findIndex((x) => x.at <= session.done), id = i >= 0 ? session.again.splice(i, 1)[0].id : core.practice(store, now, session.part, asked);
  if (id) asked.add(id);
  return id;
}
// Test me: made on the spot from the profiles (quiz.js), with the misses coming round again in the same way. A face is
// sometimes spelt or typed: for that it borrows the timed card about the same player.
function nextTest() {
  const i = session.repeat ? -1 : session.again.findIndex((x) => x.at <= session.done);
  session.repeat = i >= 0; if (i >= 0) return session.again.splice(i, 1)[0].card;   // never two old ones in a row
  const c = question(players.list, session.test, session.seen, (p) => !!pics[p.n]), full = c?.name && byId.get("who_" + c.who);
  if (full && store.meta.how !== "tap" && (store.meta.how === "type" || Math.random() < 0.3)) return { ...full, x: c.x, how: full.tl && Math.random() < 0.5 && store.meta.how !== "type" ? "tiles" : "type" };
  return c;
}
function extraBar() {
  const close = link("closex", icon(CROSS), session.test ? "#players" : session.set ? leaveQuiz() : "#today"); close.setAttribute("aria-label", "Stop playing");
  return el("div", "bartop", close, el("b", "extra", session.test ? "Test me" : session.set ? quizName() : "Extra time"), el("span", "leftn", session.done ? `${session.good} of ${session.done} right` : ""));
}
function topBar(left) {
  const close = link("closex", icon(CROSS), "#today"), fill = el("i"), all = session.done + left;
  close.setAttribute("aria-label", "Stop for now");
  fill.style.width = (all ? (session.done / all) * 100 : 100) + "%";
  const n = el("span", "leftn", left ? String(left) : ""); n.setAttribute("aria-label", `${left} left`);
  return el("div", "bartop", close, el("div", "meter", fill), n);
}
const ASK = { out: "Knock out the three wrong ones", tf: "True or false?", multi: "Pick every right one", order: "Tap them in order", match: "Tap two that go together", num: "Slide to your answer", tiles: "Spell it out" };
function stage(cur, now) {
  const c = cur.card, done = cur.phase === "done", mid = el("div", "mid");
  let head = el("p", "eyebrow", cur.fresh && !session.extra ? `New · ${deckOf(c).n}` : deckOf(c).n);
  if (done) {
    const r = store.cards[cur.id], back = session.extra ? (cur.ok ? "" : "back soon") : r.s === 2 ? `next in ${span(r.d - now)}` : "back in 10 minutes";
    head = el("p", "eyebrow verdict " + (cur.ok ? "good" : cur.fresh ? "new" : "bad"), cur.ok ? icon(TICK) : el("i", "rc"),
      cur.ok ? "Correct" : cur.fresh ? "One to learn" : "Not this time", el("small", null, back));
    head.setAttribute("role", "status");
  }
  // Before the answer, who or what the question names, but never the answer. After it, the answer.
  const asked = c.face ? [c.face] : c.path ? [] : core.named(c.q, c).filter((n) => !core.named(c.a, c).includes(n)), answer = done && !["multi", "order", "match"].includes(c.k) ? core.named(c.a, c) : [], show = c.face ? asked : answer.length ? answer : asked;
  if (c.b) mid.append(board(c.b[0], c.b[1], { lit: c.b[2] }));
  else if (show.length) mid.append(el("div", "pics" + (c.face ? " who" : "") + (c.close && !done ? " close" : ""), show.map((n) => picture(n, show.length > 1 ? "" : "one"))));
  if (c.big) mid.append(el("p", "ques", c.q.replace(/: .*/, "?")), el("h1", "bigword" + (done ? " word" : ""), c.big));
  else if (c.path) mid.append(el("h1", "ques", c.q.replace(/: .*/, "?")), !done && el("dl", "path", c.path.map(([y, n]) => el("div", null, el("dt", null, y), el("dd", null, n)))) || "");
  else if (c.clues) mid.append(el("h1", "ques", c.q), !done && el("ol", "clues", c.clues.slice(0, cur.shown).map((t) => el("li", null, t))) || "");
  else mid.append(el("h1", "ques" + (c.q.length > 75 ? " long" : ""), c.q));
  if (!done && ASK[cur.how]) mid.append(el("p", "howto", ASK[cur.how]));
  if (done && ["type", "tiles", "num", "tf"].includes(cur.how)) {
    if (cur.how !== "tf") mid.append(el("p", "bigword", c.a));
    const said = cur.how === "num" && !cur.ok && cur.text ? cur.text : !cur.ok && (cur.other || cur.text);
    if (said) mid.append(el("p", "said", `You said ${said}`));
    if (cur.ok && cur.spelt) mid.append(el("p", "said", "Close enough: check the spelling"));
    if (cur.how === "num" && cur.ok && cur.value !== c.v) mid.append(el("p", "said", `Close enough: you said ${cur.text}`));
  }
  if (done && c.x) mid.append(...explain(c.x));
  const box = el("div", "pitch stage", head, mid), below = () => box.classList.toggle("below", box.scrollHeight - box.clientHeight - box.scrollTop > 4);
  if (done) { box.onscroll = below; requestAnimationFrame(below); }   // a long explanation on a small phone: fade its foot to show there is more
  return box;
}

// What it means comes first. After a line break comes the extra: where the word is from, or who is known for it.
const explain = (x) => { const [why, more] = x.split("\n"); return [el("p", "fact" + (why.length > 110 ? " long" : ""), why), more && el("p", "fact more", more)].filter(Boolean); };

// ---- The ways to answer ----
// SETUP deals a question out once; BODY draws what is pressed, before and after; FOOT is for the ones that need a
// Check button. While a question is being answered only its body is redrawn (redo), so nothing else moves.
const SETUP = {
  pick(cur, c) { cur.opts = core.choices(c); },
  out(cur, c) { cur.opts = core.choices(c); cur.gone = []; },
  clues(cur, c) { cur.opts = core.choices(c); cur.shown = 1; },
  tf(cur) { cur.opts = ["True", "False"]; },
  multi(cur, c) { cur.opts = core.shuffle([...c.r, ...c.w]); cur.chosen = []; },
  order(cur, c) { do cur.opts = core.shuffle(c.r); while (core.right.order(c, cur.opts)); cur.placed = []; },
  match(cur, c) { cur.left = c.m.map((p) => p[0]); cur.opts = core.shuffle(c.m.map((p) => p[1])); cur.pairs = {}; cur.held = null; },
  num(cur, c) { cur.value = core.start(c); },
  tiles(cur, c) { cur.bank = core.letters(c); cur.used = []; },
};
const BODY = { pick: options, out: options, tf: options, clues: options, multi: multiBody, order: orderBody, match: matchBody, num: numBody, tiles: tilesBody };
const FOOT = { multi: footCheck, order: footCheck, match: footCheck, num: footCheck, clues: footClues };
function redo(cur) {
  const old = $("main").querySelector(".body"), at = [...old.querySelectorAll("button")].indexOf(document.activeElement), next = BODY[cur.how](cur), foot = $("main").querySelector(".foot");
  old.replaceWith(next); if (FOOT[cur.how]) foot.replaceWith(FOOT[cur.how](cur));
  if (at >= 0) next.querySelectorAll("button")[at]?.focus({ preventScroll: true });
}
function verdict(b, kind, text) { b.disabled = true; if (!kind) return; b.classList.add(kind); b.append(icon(kind === "wrong" ? CROSS : TICK)); b.setAttribute("aria-label", `${text}: ${{ right: "right", wrong: "wrong", missed: "right, but not picked" }[kind]}`); }

function options(cur) {
  const c = cur.card, done = cur.phase === "done", long = cur.opts.some((o) => o.length > 34);
  // Pictures beside the answers when all have one. Not for a face to name, nor for nicknames: colours give those away.
  const show = (!c.face || c.show) && !c.clues && !/^(cl|na)_(?!\d)/.test(c.id) && cur.how !== "tf" ? cur.opts.map((o) => pictured(o, c)) : [], all = show.length > 0 && show.every((x) => x.length > 0), faces = all && show.every((x) => x.length === 1 && pics[x[0]].k === "face");
  return el("div", `opts body${c.b && cur.how !== "tf" ? cur.opts.every((o) => o.length < 16) ? " short" : " beside" : ""}${faces ? " faces" : ""}${c.face || c.clues ? " who-is" : ""}${cur.how === "tf" ? " two" : ""}`, cur.opts.map((o, i) => {
    const right = o === c.a, b = button("opt" + (long ? " longer" : "") + (all ? " with" : ""), [all && el("span", "pics", show[i].map((n) => picture(n))), el("span", null, o)], () => {
      if (cur.how !== "out") return mark(cur, right, { chose: o });
      if (right) return mark(cur, false, { chose: null });
      cur.gone.push(o);
      if (cur.gone.length === cur.opts.length - 1) mark(cur, true, {}); else redo(cur);
    });
    if (cur.gone?.includes(o)) { b.classList.add("gone"); b.disabled = true; }
    if (done) verdict(b, right ? "right" : o === cur.chose && "wrong", o);
    return b;
  }));
}
function multiBody(cur) {
  const done = cur.phase === "done", c = cur.card;
  return el("div", "opts body many", cur.opts.map((o) => {
    const on = cur.chosen.includes(o), b = button("opt longer pickable" + (on ? " on" : ""), [el("i", "tickbox", on && !done && icon(TICK)), el("span", null, o)], () => { cur.chosen = on ? cur.chosen.filter((x) => x !== o) : [...cur.chosen, o]; redo(cur); });
    b.setAttribute("aria-pressed", on);
    if (done) verdict(b, c.r.includes(o) ? (on ? "right" : "missed") : on && "wrong", o);
    return b;
  }));
}
function orderBody(cur) {
  const done = cur.phase === "done", c = cur.card;
  return el("div", "opts body many", (done ? c.r : cur.opts).map((o, i) => {
    const at = cur.placed.indexOf(o), n = done ? i + 1 : at + 1 || "", b = button("opt longer pickable" + (at >= 0 ? " on" : ""), [el("i", "tickbox num", String(n)), pics[o] && !c.np?.includes(o) && picture(o), el("span", null, o)], () => {
      cur.placed = at >= 0 ? cur.placed.filter((x) => x !== o) : [...cur.placed, o];
      // The last one can only go in one place.
      if (at < 0 && cur.placed.length === c.r.length - 1) cur.placed.push(cur.opts.find((x) => !cur.placed.includes(x)));
      redo(cur);
    });
    b.setAttribute("aria-label", at >= 0 ? `${o}, number ${at + 1}` : o);
    if (done) verdict(b, at === i ? "right" : at >= 0 ? "wrong" : "missed", `${i + 1}, ${o}`);
    return b;
  }));
}
function matchBody(cur) {
  const done = cur.phase === "done", c = cur.card, owner = (r) => cur.left.find((l) => cur.pairs[l] === r);
  const tint = (l) => (l == null ? "" : " p" + cur.left.indexOf(l));
  const cell = (side, text, l) => {
    const held = cur.held && cur.held[0] === side && cur.held[1] === text, b = button(`opt longer half${done ? "" : tint(l)}${held ? " held" : ""}`, el("span", null, text), () => {
      if (l != null) { delete cur.pairs[l]; cur.held = null; }                      // joined already: take it apart
      else if (!cur.held || cur.held[0] === side) cur.held = held ? null : [side, text];
      else { const [a, z] = side === "r" ? [cur.held[1], text] : [text, cur.held[1]]; cur.pairs[a] = z; cur.held = null; }
      const freeL = cur.left.filter((x) => !cur.pairs[x]);
      if (freeL.length === 1) cur.pairs[freeL[0]] = cur.opts.find((r) => !owner(r));
      redo(cur);
    });
    b.setAttribute("aria-label", l != null ? `${text}, joined to ${side === "l" ? cur.pairs[l] : l}` : text); b.setAttribute("aria-pressed", !!held);
    return b;
  };
  return el("div", "body pairs", cur.left.map((l, i) => {
    if (!done) return [cell("l", l, cur.pairs[l] ? l : null), cell("r", cur.opts[i], owner(cur.opts[i]))];
    const r = c.m.find((p) => p[0] === l)[1], a = cell("l", l), z = cell("r", r), got = cur.pairs[l] === r;
    a.disabled = true; a.classList.add(got ? "right" : cur.pairs[l] ? "wrong" : "missed"); verdict(z, got ? "right" : cur.pairs[l] ? "wrong" : "missed", `${l}, ${r}`);
    return [a, z];
  }));
}
function numBody(cur) {
  const { lo, hi, st, u } = cur.card.n, done = cur.phase === "done", part = (v) => ((v - lo) / (hi - lo)) * 100;
  const out = el("output", "readout"), range = el("input"), paint = () => { out.replaceChildren(el("b", null, String(cur.value)), u ? el("span", null, u) : ""); range.style.setProperty("--at", part(cur.value) + "%"); };
  Object.assign(range, { type: "range", min: lo, max: hi, step: st, value: cur.value, disabled: done }); range.setAttribute("aria-label", "Your answer");
  range.oninput = () => { cur.value = +range.value; paint(); };
  const nudge = (d, text, name) => { const b = button("btn step", text, () => { cur.value = Math.min(hi, Math.max(lo, cur.value + d)); range.value = cur.value; paint(); }); b.disabled = done; b.setAttribute("aria-label", name); return b; };
  paint();
  const track = el("div", "track", range);
  if (done) { const pin = el("i", "pin"); pin.style.setProperty("--p", part(cur.card.v) / 100); track.append(pin); }
  return el("div", "body slide" + (done ? cur.ok ? " good" : " bad" : ""), !done && el("div", "between", nudge(-st, "–", "Less"), out, nudge(st, "+", "More")), track, el("div", "between ends", el("span", null, String(lo)), el("span", null, String(hi))));
}
function tilesBody(cur) {
  const c = cur.card, done = cur.phase === "done", words = c.tl.split(" "), size = words.join("").length, slots = el("div", "slots");
  const now = cur.used.map((i) => cur.bank[i]), target = words.join("");
  let k = 0;
  for (const w of words) slots.append(el("div", "word", [...w].map(() => {
    const i = k++, b = button("slot" + (i === now.length && !done ? " next" : ""), done ? target[i] : now[i] || "", () => { cur.used.splice(i, 1); redo(cur); });
    b.disabled = done || i >= now.length; b.setAttribute("aria-label", now[i] ? `Take back ${now[i]}` : "Empty");
    if (done) b.classList.add(now[i] === target[i] ? "right" : "wrong");
    return b;
  })));
  slots.style.setProperty("--n", Math.max(...words.map((w) => w.length)));
  return el("div", "body spell", slots, !done && el("div", "bank", cur.bank.map((l, i) => {
    const b = button("tilekey", l, () => {
      cur.used.push(i);
      if (cur.used.length < size) return redo(cur);
      const text = cur.used.map((j) => cur.bank[j]).join("");
      mark(cur, core.right.tiles(c, text), { text: text.toUpperCase() });
    });
    b.disabled = cur.used.includes(i); return b;
  })));
}
function footCheck(cur) {
  const c = cur.card, ready = { multi: () => cur.chosen.length > 0, order: () => cur.placed.length === c.r.length, match: () => Object.keys(cur.pairs).length === c.m.length, num: () => true }[cur.how]();
  const check = button("btn go", "Check", () => {
    const given = { multi: cur.chosen, order: cur.placed, match: cur.pairs, num: cur.value }[cur.how];
    mark(cur, core.right[cur.how](c, given), cur.how === "num" ? { text: `${cur.value}${c.n.u ? " " + c.n.u : ""}` } : {});
  });
  check.disabled = !ready;
  return el("div", "foot", el("div", "pair", button("btn", "Don't know", () => mark(cur, false, {})), check));
}
// Who am I: one clue to start with, and the next for the asking.
function footClues(cur) {
  const more = button("btn", "Another clue", () => { cur.shown++; render(); const s = $("main").querySelector(".stage"); s.scrollTop = s.scrollHeight; }); more.disabled = cur.shown >= cur.card.clues.length;
  return el("div", "foot", el("div", "pair", button("btn", "Don't know", () => mark(cur, false, {})), more));
}
function footAsk(cur) {
  if (cur.how !== "type") return el("div", "foot", button("btn", "Don't know", () => mark(cur, false, {})));
  const form = el("form", "foot"), input = el("input"), hint = el("p", "hint", cur.hint || "");
  Object.assign(input, { type: "text", id: "answer", autocomplete: "off", spellcheck: false, enterKeyHint: "done", placeholder: "Type your answer", value: cur.text || "" });
  input.setAttribute("autocorrect", "off"); input.setAttribute("aria-label", "Your answer"); input.dataset.focus = ""; hint.setAttribute("aria-live", "polite");
  if (/^\d+$/.test(cur.card.a)) input.inputMode = "numeric";
  form.onsubmit = (e) => {
    e.preventDefault();
    const v = core.judge(input.value, cur.card);
    if (v.ask) { hint.textContent = cur.hint = v.ask; cur.text = input.value; input.focus(); return; }
    mark(cur, v.ok, { text: input.value.trim(), other: v.other, spelt: v.spelt });
  };
  const check = el("button", "btn go", "Check");
  form.append(hint, input, el("div", "pair", button("btn", "Don't know", () => mark(cur, false, { text: "" })), check));
  return form;
}
function footDone(cur) {
  const next = button("btn go", "Next", () => { session.last = cur.id; session.cur = null; render(); });
  next.dataset.focus = "";
  if (session.extra) return el("div", "foot", next);
  // A right pick can be luck, and a typed miss can be a fair answer: one tap puts either straight.
  const fix = (label, ok) => el("div", "pair", button("btn", label, () => {
    core.undo(store, cur.id, cur.before);
    Object.assign(cur, { ok, other: undefined, spelt: false, text: ok ? "" : cur.text, before: core.answer(store, cur.id, ok, cur.at) });
    // Stamped now: the first marking may already be in the database, and only a later one replaces it.
    store.cards[cur.id].t = store.days[core.dayKey(cur.at)].t = Date.now();
    save(); pushSoon(); render();
  }), next);
  if (cur.ok && ["pick", "out", "tf"].includes(cur.how)) return el("div", "foot", fix("Lucky guess", false));
  if (!cur.ok && cur.how === "type" && cur.text) return el("div", "foot", fix("I was right", true));
  return el("div", "foot", next);
}
function mark(cur, ok, extra) {
  const now = Date.now();
  if (session.extra) {
    Object.assign(cur, extra, { ok, phase: "done" }); session.done++;
    if (ok) session.good++; else { session.again.push({ id: cur.id, card: cur.card, at: session.done + 5 }); navigator.vibrate?.(40); }
    render(); return;
  }
  Object.assign(cur, extra, { ok, phase: "done", at: now, before: core.answer(store, cur.id, ok, now) });
  session.done++;
  if (!ok) navigator.vibrate?.(40);
  save(); pushSoon(); render();
}
function viewRest(now) {
  const half = session.part, q = core.today(store, now, half), rest = half ? core.today(store, now).left : 0, day = store.days[core.dayKey(now)];
  const screen = (title, text, foot) => [topBar(q.later.length), el("div", "play ask", el("div", "pitch stage", el("div", "mid", el("h1", "bigword", title), el("p", "fact", text))), el("div", "foot", foot))];
  if (session.set) { const all = session.done === session.good; return screen(all ? "All right" : "That's the lot", session.done ? `${session.good} of ${session.done} right. These come up in Today as well, spread out so that they stick.` : "There are no questions here.", el("div", "pair", link("btn", "Back", leaveQuiz()), button("btn go", "Go again", () => { session = null; route(); }))); }
  if (session.extra) return screen("No questions", "Every topic is switched off in Settings.", link("btn go", "Back", "#today"));
  if (q.later.length) {
    const go = button("btn go", "Finish now", () => { session.ahead = true; render(); }); go.dataset.focus = "";
    return screen("Half-time", `${plural(q.later.length, "question")} you met or missed ${q.later.length === 1 ? "comes" : "come"} back in ${span(q.later[0][1] - now)}. A short gap helps them stick, but you can do them now.`,
      el("div", "pair", link("btn", "Later", "#today"), go));
  }
  const go = link("btn go", "Keep playing", "#extra"), n = core.streak(store, now); go.dataset.focus = "";
  return screen(rest ? "Half done" : "Full time", (day?.n ? `${day.c} of ${day.n} right today. ${n > 1 ? `That is ${n} days in a row. ` : ""}` : "Nothing is due today. ") + (rest ? `${plural(rest, "question")} left in ${parts.find((p) => p.id !== half).n}. ` : "The next ones are ready tomorrow. ") + EXTRA,
    el("div", "pair", link("btn", "Done", "#today"), go));
}
// On a keyboard, a number presses that answer.
addEventListener("keydown", (e) => {
  const cur = session?.cur;
  if (!cur || cur.phase !== "ask" || !cur.opts || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = $("main").querySelectorAll(".body .opt")[+e.key - 1];
  if (b) { e.preventDefault(); b.click(); }
});

// ---- Progress: how it is going, and every question by topic ----
let find = "";
const rowOf = (c) => { const b = button("rowb", [el("span", null, c.face && c.face !== c.a ? `${c.q} (${c.face})` : c.q), el("b", null, c.a), el("i", "dot " + core.standing(store.cards[c.id]))], () => showCard(c)); return b; };
function viewProgress() {
  const now = Date.now(), deck = decks.find((d) => d.id === arg);
  if (deck) {
    const list = cards.filter((c) => c.d === deck.id && !/^t_.*_w$/.test(c.id)).sort((a, b) => kind(a).localeCompare(kind(b)) || (yearOf(b) - yearOf(a)));
    return [link("back", [icon(LEFT), "All topics"], "#progress"), el("h2", null, deck.n), el("section", null, bar(core.summary(store, now, [deck.id]), true)), el("section", null, el("div", "rows", list.map(rowOf)))];
  }
  const input = el("input"), out = el("div", "found"), rest = standing(now);
  Object.assign(input, { type: "search", placeholder: "Search every question", value: find, autocomplete: "off" }); input.setAttribute("aria-label", "Search every question");
  const fill = () => {
    const q = core.norm(find).split(" ").filter(Boolean);
    if (!q.length) { out.replaceChildren(...parts.map((p) => partBox(p, now)), ...rest); return; }
    const hits = cards.filter((c) => !/^t_.*_w$/.test(c.id)).filter((c) => { const t = core.norm(`${c.q} ${c.a} ${c.x || ""}`); return q.every((w) => t.includes(w)); });
    out.replaceChildren(hits.length ? el("section", null, el("div", "rows", hits.slice(0, 60).map(rowOf))) : el("p", "quiet", "Nothing matches that."));
  };
  input.oninput = () => { find = input.value; fill(); };
  fill();
  const s = core.summary(store, now), n = core.streak(store, now), tile = (b, t) => el("div", "tile", el("b", null, b), el("span", null, t));
  return [el("section", "tiles", tile(String(n), n === 1 ? "day in a row" : "days in a row"), tile(String(s.young + s.solid), `of ${s.total} known`), tile(s.recall == null ? "–" : Math.round(s.recall * 100) + "%", "you'd get right now")), input, out];
}
function standing(now) {
  const s = core.summary(store, now), end = core.dayEnd(now), wk = Array(7).fill(0);
  for (const [id, r] of Object.entries(store.cards)) {
    if (!byId.has(id) || store.meta.off.includes(byId.get(id).d)) continue;
    const i = Math.max(0, Math.ceil((r.d - end) / 86400e3)); if (i < 7) wk[i]++;
  }
  const top = Math.max(1, ...wk), KINDS = [["solid", "Solid: three weeks or more between reviews"], ["young", "Known"], ["learning", "Learning"], ["none", "Not met yet"]];
  const hard = Object.entries(store.cards).filter(([id, r]) => byId.has(id) && r.l >= 2).sort((a, b) => b[1].l - a[1].l).slice(0, 10);
  return [
    el("section", "stack", el("h2", null, "Everything"), bar(s, true), el("div", "key", KINDS.flatMap(([k, t]) => [el("i", "dot " + k), el("span", null, t), el("b", null, String(s[k]))]))),
    el("section", "stack", el("h2", null, "Reviews coming up"), wk.map((v, i) => {
      const f = el("i"); f.style.width = (v / top) * 100 + "%"; if (!v) f.style.visibility = "hidden";
      return el("div", "dayrow", el("span", null, i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Date(core.daysFrom(now - 4 * 3600e3, i)).toLocaleDateString("en-GB", { weekday: "long" })), f, el("b", null, String(v)));
    }), el("p", "quiet", "New questions come on top.")),
    hard.length && el("section", null, el("h2", null, "The ones that keep slipping"), el("div", "rows", hard.map(([id]) => rowOf(byId.get(id))))),
  ].filter(Boolean);
}
const kind = (c) => (/_\d{4}/.test(c.id) ? c.id.replace(/\d{4}/, "") : "zz"), yearOf = (c) => +(/_(\d{4})/.exec(c.id)?.[1] || 0);
function showCard(c) {
  const d = $("detail"), r = store.cards[c.id], close = button("btn", "Close", () => d.close());
  const show = c.face ? [c.face] : [core.named(c.a, c), core.named(c.q, c)].find((l) => l.length) || [];
  d.replaceChildren(el("div", "sheet", show.length > 0 && !c.k && el("div", "pics", show.map((n) => picture(n, "one"))), el("p", "eyebrow", c.q), el("p", "a", c.a), c.b && board(c.b[0], c.b[1], { lit: c.b[2] }), c.x && explain(c.x),
    el("p", "quiet", !r ? "Not met yet." : r.s === 2 ? `Answered ${plural(r.r, "time")}. ${r.d <= Date.now() ? "Due now." : `Next in ${span(r.d - Date.now())}.`}` : "Learning now."), close));
  d.showModal();
}
$("detail").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// ---- Tactics: the formations ----
// A board is drawn from the places in data/tactics.js. Ours are counters and the other team are crosses, as on a real one.
//   lit    the players to pick out      names    write each one's position on the counter
//   vs     another formation, facing ours: with the ball if we are without it, and the other way round
const shapeOf = (id) => tactics.list.find((f) => f.id === id), DEEP = 1.12;
const place = ([x, y]) => `translate(${x}px, ${(y * DEEP).toFixed(1)}px)`, facing = ([x, y]) => [100 - x, 100 - y], other = { paper: "paper", on: "off", off: "on" };
const PHASES = [["paper", "On paper"], ["on", "With the ball"], ["off", "Without it"]];
function board(id, phase, { lit = [], vs = "", names = false } = {}) {
  const f = shapeOf(id), t = document.createElement("template"), h = 100 * DEEP;
  t.innerHTML = `<svg class="board" viewBox="-1 -1 102 ${h + 2}" role="img"><rect class="grass" width="100" height="${h}" rx="3"/><g class="chalk"><path d="M4 4h92v${h - 8}H4zM4 ${h / 2}h92M27 4v13h46V4M39 4v5h22V4M27 ${h - 4}v-13h46v13M39 ${h - 4}v-5h22v5"/><circle cx="50" cy="${h / 2}" r="11"/></g><g class="them"></g><g class="us"></g></svg>`;
  const svg = t.content.firstChild, ours = f[phase];
  // One of theirs standing where one of ours does is moved just far enough to be seen.
  const clear = ([x, y]) => { for (const [a, b] of ours) { const d = Math.hypot(x - a, y - b) || 0.1; if (d < 8) { x = a + ((x - a || 0.1) / d) * 8; y = b + ((y - b) / d) * 8; } } return [Math.min(94, Math.max(6, x)), y]; };
  svg.querySelector(".them").innerHTML = vs ? shapeOf(vs)[other[phase]].map((p) => `<g style="transform:${place(clear(facing(p)))}"><path d="M-2.6-2.6l5.2 5.2M2.6-2.6l-5.2 5.2"/></g>`).join("") : "";
  svg.querySelector(".us").innerHTML = f[phase].map((p, i) => `<g class="${i ? "" : "gk"}${lit.includes(i) ? " lit" : ""}" style="transform:${place(p)}"><circle r="${names ? 5 : 4.7}"/>${names ? `<text y="1.35">${f.who[i]}</text>` : ""}</g>`).join("");
  svg.setAttribute("aria-label", (names ? `${f.n}, ${PHASES.find((p) => p[0] === phase)[1].toLowerCase()}` : "A team on a tactics board") + `, keeper at the bottom. From the back: ${lines(f[phase])}.` + (lit.length ? ` Picked out: ${lit.map((i) => f.who[i]).join(", ")}.` : ""));
  return svg;
}
// How many stand in each line, for anyone who can't see the board: players within a short step of each other are one line.
function lines(spots) {
  const ys = spots.slice(1).map((p) => p[1]).sort((a, b) => b - a), out = [];
  let from = Infinity; for (const y of ys) { if (from - y > 9) { out.push(0); from = y; } out[out.length - 1]++; }
  return out.join(", ");
}
let tacticsAt = 0, look = { id: "", phase: "paper", job: -1, vs: "" };
const quizOf = (a) => core.shuffle(cards.filter((c) => (a === "formations" ? c.d === "formations" : (c.g === "f_" + a && !c.id.startsWith("fo_id-")) || shapeOf(a)?.also.includes(c.id))).map((c) => c.id));
const quizName = () => shapeOf(session.about)?.n || "Formations", leaveQuiz = () => "#tactics" + (shapeOf(session.about) ? "/" + session.about : "");
function viewTactics() {
  const f = shapeOf(arg);
  if (f) return formation(f);
  const s = core.summary(store, Date.now(), ["formations"]);
  const tile = (f) => { const a = link("tile-board", [board(f.id, "paper"), el("b", null, f.n), el("span", null, f.nick)], "#tactics/" + f.id); a.onclick = () => { tacticsAt = scrollY; }; return a; };
  return [
    el("section", "stack", el("h2", null, "Formations"), el("p", null, "Count from the back and leave out the keeper: a 4–3–3 is four defenders, three midfielders and three forwards. It is only the starting point, so on each board you can see where they go with the ball and without it."),
      el("div", "between", bar(s), el("span", null, `${s.young + s.solid} of ${s.total} known`)), link("btn go", "Quiz me on all of them", "#extra/formations"),
      el("p", "quiet", "The same questions come up in Today, a few at a time.")),
    ...tactics.groups.map(([g, n]) => el("section", null, el("h2", null, n), el("div", "boards", tactics.list.filter((f) => f.g === g).map(tile)))),
  ];
}
function formation(f) {
  if (look.id !== f.id) look = { id: f.id, phase: "paper", job: -1, vs: "" };
  const holder = el("div", "holder"), say = el("p", "lede shape"), seg = el("div", "seg"), jobs = el("div", "jobs"), vs = el("select"), lit = () => f.jobs[look.job]?.[1] || [];
  // The counters slide to their new places, so the board is kept and only its players are told where to stand.
  const move = () => {
    const now = board(f.id, look.phase, { lit: lit(), vs: look.vs, names: true }), was = holder.firstChild;
    if (!was) holder.append(now);
    else {
      for (const k of [".us", ".them"]) { const a = was.querySelector(k), b = now.querySelector(k); if (a.children.length !== b.children.length) a.replaceWith(b); else [...b.children].forEach((g, i) => { a.children[i].setAttribute("class", g.getAttribute("class") || ""); a.children[i].style.transform = g.style.transform; }); }
      was.setAttribute("aria-label", now.getAttribute("aria-label"));
    }
    const i = PHASES.findIndex((p) => p[0] === look.phase);
    say.textContent = i ? `${i === 1 ? "With the ball" : "Without the ball"}, usually ${/^[18]/.test(f.becomes[i - 1]) ? "an" : "a"} ${f.becomes[i - 1]}.` : f.nick + ".";
    [...seg.children].forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", String(j === i)); });
    [...jobs.children].forEach((b, j) => { b.classList.toggle("on", j === look.job); b.setAttribute("aria-pressed", String(j === look.job)); });
  };
  for (const [k, n] of PHASES) seg.append(button("", n, () => { look.phase = k; move(); }));
  seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "When");
  f.jobs.forEach(([who, , what], j) => jobs.append(button("job", [el("b", null, who), el("span", null, what)], () => { look.job = look.job === j ? -1 : j; move(); })));
  vs.id = "against"; for (const x of [{ id: "", n: "Nobody" }, ...tactics.list.filter((x) => x.g !== "old" || x.id === look.vs)]) { const o = el("option", null, x.n); o.value = x.id; o.selected = x.id === look.vs; vs.append(o); }
  vs.onchange = () => { look.vs = vs.value; move(); };
  const lab = el("label", null, "Play against"); lab.htmlFor = "against"; move();
  const list = (h, items, cls) => el("section", "stack", el("h2", null, h), el("ul", "points " + cls, items.map((t) => el("li", null, icon(cls === "plus" ? TICK : CROSS), el("span", null, t))))), next = tactics.list[(tactics.list.indexOf(f) + 1) % tactics.list.length], n = quizOf(f.id).length;
  const team = ([t, boss, when, note]) => el("li", null, el("span", "pics", pics[t] ? picture(t) : ""), el("div", null, el("b", null, t), el("small", null, `${boss}, ${when[0].toLowerCase() + when.slice(1)}`), el("p", null, note)), pics[boss]?.f && el("span", "pics", picture(boss)));
  return [
    link("back", [icon(LEFT), "All formations"], "#tactics"),
    el("section", "pitch hero tactic", el("h1", "bigword", f.n), say, holder, seg),
    el("section", "stack", el("p", "why", f.about), el("div", "field", lab, vs), el("p", "quiet", "The other team are the crosses. These are the usual places: every coach bends them.")),
    el("section", "stack", el("h2", null, "Who does what"), el("p", "quiet", "Tap one to find them on the board."), jobs),
    list("Strengths", f.good, "plus"), list("Weaknesses", f.bad, "minus"),
    el("section", "stack", el("h2", null, "How to beat it"), el("p", null, f.beat), el("h2", null, f.g === "old" ? "Today" : "Play it if"), el("p", null, f.fits)),
    el("section", "stack", el("h2", null, "Who used it"), el("ul", "teams", f.used.map(team))),
    el("section", "stack", el("h2", null, "Worth knowing"), el("p", null, f.more)),
    link("btn go", `Quiz me: ${plural(n, "question")}`, "#extra/" + f.id),
    link("btn", ["Next: ", next.n], "#tactics/" + next.id),
  ];
}

// ---- Players: who to know about ----
// Nothing here is marked or saved. A video plays in the page, so nothing may redraw the page behind it (see sync).
let players, playersAt = 0, group = "legend", who = "";
const SHIRT = "M8.5 4L3 7l2 4.5 2.5-1V20h9v-9.5l2.5 1L21 7l-5.5-3a3.5 3.5 0 0 1-7 0z", PLAY = "M8 5.5v13l11-6.5z";
const face = (p) => (pics[p.n] ? picture(p.n) : el("span", "pic face none", icon(SHIRT)));
const flagOf = (c) => { const i = el("img", "flaglet"); i.src = pics[c].f; i.alt = ""; return i; };
const longDate = (t) => new Date(t + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function age(from, to = core.dayKey(Date.now())) { const [a, b] = [from, to].map((t) => t.split("-").map(Number)); return b[0] - a[0] - (b[1] < a[1] || (b[1] === a[1] && b[2] < a[2]) ? 1 : 0); }
function feet(m) { const inches = Math.round(m / 0.0254); return `${Math.floor(inches / 12)} ft ${inches % 12}`; }
function getPlayers() { import("./data/players.js").then((m) => { players = m.default; if (["players", "test"].includes(view)) render(); }, () => toast("The players couldn't be loaded. Try again with a connection.")); }
function viewPlayers() {
  if (!players) {
    getPlayers();
    return [el("p", "quiet", "Getting the players…")];
  }
  const p = players.list.find((x) => x.id === arg);
  return p ? profile(p) : album();
}
function album() {
  const input = el("input"), out = el("div", "found"), tabs = el("div", "seg which"), quiz = el("section", "stack testme");
  Object.assign(input, { type: "search", placeholder: "Name, club or country", value: who, autocomplete: "off" }); input.setAttribute("aria-label", "Search players by name, club or country");
  tabs.setAttribute("role", "group"); tabs.setAttribute("aria-label", "Which players");
  const sticker = (p) => { const a = link("sticker", [face(p), el("span", null, flagOf(p.c), "\u00a0", p.n)], "#players/" + p.id); a.onclick = () => { playersAt = scrollY; }; return a; };
  const page = (name, list) => el("section", null, el("div", "between", el("h2", null, name), el("span", null, String(list.length))), el("div", "album", list.map(sticker)));
  const fill = () => {
    const q = core.norm(who).split(" ").filter(Boolean);
    tabs.hidden = quiz.hidden = !!q.length;
    quiz.replaceChildren(el("h2", null, "How well do you know them?"), el("p", "quiet", "Faces, clubs, careers, clues and more, for as long as you like. It never changes what comes back in Today."),
      el("div", "pair", link("btn", "Everyone", "#test"), link("btn go", players.groups.find((g) => g[0] === group)[1], "#test/" + group)));
    if (q.length) {
      const hits = players.list.filter((p) => { const t = core.norm([p.n, p.c, p.p, ...p.job.map((j) => j[1] + " " + j[2])].join(" ")); return q.every((w) => t.includes(w)); });
      out.replaceChildren(hits.length ? page("Found", hits) : el("p", "quiet", "Nobody here matches that."));
      return;
    }
    tabs.replaceChildren(...players.groups.map(([g, n]) => { const b = button(g === group ? "on" : "", n, () => { group = g; fill(); }); b.setAttribute("aria-pressed", String(g === group)); return b; }));
    out.replaceChildren(...Object.entries(players.pos).map(([k, n]) => [n, players.list.filter((p) => p.g === group && p.pos === k)]).filter(([, l]) => l.length).map(([n, l]) => page(n, l)));
  };
  input.oninput = () => { who = input.value; fill(); };
  fill();
  return [input, tabs, quiz, out];
}
function profile(p) {
  const fact = (k, v) => v && el("div", null, el("dt", null, k), el("dd", null, v));
  const club = p.job.filter(([y]) => y.endsWith("–")).map((j) => j[1]).at(-1), today = players.asOf.slice(0, 4), years = (y) => (y.endsWith("–") ? y + "now" : y.startsWith("–") ? "to " + y.slice(1) : y);
  const same = players.list.filter((x) => x.g === p.g), next = same[(same.indexOf(p) + 1) % same.length];
  return [
    link("back", [icon(LEFT), "All players"], "#players"),
    el("section", "pitch hero player", face(p), el("h1", "bigword", p.n), el("p", "from", flagOf(p.c), "\u00a0 ", p.c), el("p", "lede", p.p)),
    el("section", "stack", el("p", "why", p.why), el("dl", "facts",
      p.d ? fact("Lived", `${longDate(p.b)} to ${longDate(p.d)}, aged ${age(p.b, p.d)}`) : fact("Born", `${longDate(p.b)}, aged ${age(p.b)}`),
      fact("Height", `${p.h.toFixed(2)} m (${feet(p.h)})`), fact("Club", club), fact("Today", p.now))),
    el("section", "stack", el("h2", null, "Best at"), el("ul", "strengths", p.good.map((t) => el("li", null, t))), el("p", "quiet", "Our summary. There are no official ratings.")),
    film(p),
    el("section", "stack", el("h2", null, "Career"), el("ol", "career", p.job.map(([y, c, note]) => el("li", y.endsWith("–") ? "open" : "", el("span", null, years(y)), el("div", null, el("b", null, c), note && el("small", null, note[0].toUpperCase() + note.slice(1)))))),
      el("h3", null, "For their country"),
      p.caps.length ? el("ol", "career", p.caps.map(([t, a, b, n, goals]) => el("li", b ? "" : "open", el("span", null, `${a}–${b || "now"}`.replace(/^(\d+)–\1$/, "$1")), el("div", null, el("b", null, t), el("small", null, `${plural(n, "game")}, ${plural(goals, "goal")}`))))) : el("p", "quiet", `Youth teams only so far, for ${p.c}.`)),
    p.won.length > 0 && el("section", "stack", el("h2", null, "Won"), el("ul", "won", p.won.map((t) => el("li", null, t)))),
    el("p", "quiet", `Correct on ${longDate(players.asOf)}. Transfers, games and trophies since then aren't here.`),
    link("btn", ["Next: ", next.n], "#players/" + next.id),
  ];
}
// Nothing is asked of YouTube but the still picture until the button is pressed. Some owners allow playing only on YouTube.
function film(p) {
  const [id, length, by, how = ""] = p.v, away = how.includes("link"), url = "https://www.youtube.com/watch?v=" + id, box = el("div", "film"), still = el("img");
  Object.assign(still, { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", decoding: "async", loading: "lazy" }); still.onerror = () => still.remove();
  const out = (a) => { a.target = "_blank"; a.rel = "noopener"; return a; };
  const on = el("span", "playbtn", icon(PLAY)), start = away ? out(link("still", [still, on], url)) : button("still", [still, on], () => {
    const f = el("iframe"); Object.assign(f, { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`, title: `Highlights of ${p.n}`, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" });
    box.replaceChildren(f);
  });
  start.setAttribute("aria-label", `Play highlights of ${p.n}${away ? " on YouTube" : ""}`); box.append(start);
  return el("section", "stack", el("div", "between", el("h2", null, "Watch"), el("span", null, length)), box,
    el("p", "quiet", `From ${by} on YouTube.`, how.includes("fan") && " Made by a fan: we found no official one.", how.includes("uk") && " It plays only in the UK and Ireland.", away ? " It opens there, because its owner doesn't let it play here." : " ", !away && out(link("", "Open in YouTube", url))));
}

// ---- Settings ----
let sure = false, copies = null;   // copies: the database's backups, once asked for
function viewSettings() {
  const pace = el("select"); pace.id = "pace";
  for (const n of [...new Set([5, 10, 15, 20, 30, store.meta.newPerDay])].sort((a, b) => a - b)) { const o = el("option", null, `${n} a day`); o.value = n; o.selected = n === store.meta.newPerDay; pace.append(o); }
  pace.onchange = () => { setMeta({ newPerDay: +pace.value }); render(); };
  const lab = el("label", null, "New questions"); lab.htmlFor = "pace";
  const left = cards.filter((c) => !store.cards[c.id] && !store.meta.off.includes(c.d)).length;
  const how = el("div", "seg");
  for (const [v, t] of [["mix", "Mix it up"], ["tap", "Never type"], ["type", "Always type"]]) { const b = button(store.meta.how === v ? "on" : "", t, () => { setMeta({ how: v }); render(); }); b.setAttribute("aria-pressed", store.meta.how === v); how.append(b); }
  const topic = (d) => {
    const i = el("input"); i.type = "checkbox"; i.checked = !store.meta.off.includes(d.id);
    i.onchange = () => {
      const off = i.checked ? store.meta.off.filter((x) => x !== d.id) : [...store.meta.off, d.id];
      if (off.length === decks.length) { i.checked = true; toast("Keep at least one topic on."); return; }
      setMeta({ off });
    };
    return el("label", "switch", d.n, i);
  };
  const file = el("input"); Object.assign(file, { type: "file", accept: "application/json,.json", hidden: true });
  file.onchange = async () => {
    try { const n = core.merge(store, JSON.parse(await file.files[0].text())); save(); render(); sync(true); toast(n ? `Brought in ${plural(n, "newer record")}.` : "Nothing in that file was newer."); }
    catch { toast("That file isn't a Ball Knowledge backup."); }
  };
  return [
    el("section", "stack", el("div", "field", lab, pace), el("p", "quiet", left ? `At this pace you will have met all the remaining ${left} in about ${plural(Math.ceil(left / store.meta.newPerDay), "day")}. Every new question adds reviews later, so raise it only if the days feel short.` : "You have met every question.")),
    el("section", "stack", el("h2", null, "How you answer"), how, el("p", "quiet", "Mix it up starts you with choices and moves to spelling and typing once you know something, which teaches more. Ordering, matching and the like come up in all three.")),
    ...parts.map((p) => el("section", null, el("h2", null, p.n), inPart(p).map(topic))),
    DB && syncBox(),
    el("section", "stack", el("h2", null, "Backups"), DB && el("p", "quiet", "The database keeps a copy from each of the last seven days you played."), DB && backupBox(),
      el("p", "quiet", DB ? "You can also keep a file of your own." : "Progress here is only on this device. You can keep a copy as a file."),
      el("div", "pair", button("btn", "Save a file", exportFile), button("btn", "Load a file", () => file.click())), file),
    el("section", "stack", el("h2", null, TEST ? "You are in test mode" : "Test mode"), el("p", "quiet", "A separate, throwaway copy with 50 new questions a day, for trying things out."),
      button("btn", TEST ? "Leave test mode" : "Open test mode", () => { location.href = location.pathname + (TEST ? "" : "?test"); })),
    el("section", "stack", el("h2", null, "Start again"), sure && DB && el("p", "quiet", "This erases your progress here and in the database, backups too, and gives this device a new sync link."), sure
      ? el("div", "pair", button("btn", "Keep it", () => { sure = false; render(); }), button("btn danger", "Erase it all", eraseAll))
      : button("btn", TEST ? "Erase test progress" : "Erase my progress", () => { sure = true; render(); })),
    el("section", "stack", el("h2", null, "About"), el("p", "quiet", "Reviews are timed by FSRS-6, the same method Anki offers, aiming for 9 in 10 remembered. Results are up to date to 27 December 2026, and the laws are those of 2026/27."), creditsBox()),
  ];
}
// Who took the photos: their licences ask for it.
function creditsBox() {
  const d = el("details", "credits", el("summary", null, "Picture credits"));
  d.ontoggle = async () => {
    if (!d.open || d.children.length > 1) return;
    const { default: list } = await import("./data/credits.js");
    d.append(el("p", "quiet", "From Wikimedia Commons, cropped and made smaller. Shields in club colours are our own drawing, used where a crest isn't free to use."), el("ul", null, list.map((c) => { const a = link(null, c.n, c.page); a.target = "_blank"; a.rel = "noopener"; return el("li", null, a, `: ${c.by}, ${c.licence}`); })));
  };
  return d;
}
function exportFile() {
  const a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ cards: store.cards, days: store.days, meta: store.meta, saved: new Date().toISOString() })], { type: "application/json" }));
  a.download = `ball-knowledge-${core.dayKey(Date.now())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function syncBox() {
  const paste = el("input"), form = el("form", "stack", paste, el("button", "btn", "Use this link"));
  Object.assign(paste, { type: "text", id: "code", placeholder: "Paste a sync link", autocomplete: "off", spellcheck: false }); paste.setAttribute("aria-label", "Sync link from your other device"); paste.setAttribute("autocapitalize", "off");
  form.onsubmit = (e) => { e.preventDefault(); const code = core.readCode(paste.value); if (code) { useCode(code); render(); } else toast("That isn't a whole sync link. Copy it again from the other device."); };
  return el("section", "stack", el("h2", null, "Phone and computer"), el("p", "quiet sync", syncText()),
    el("p", "quiet", "Your progress is saved in a database under your sync link. Use the link on another device to share it. Keep a copy somewhere private: it is also how you get everything back on a new phone."),
    button("btn", "Copy my sync link", async () => {
      const url = location.origin + location.pathname + "#sync=" + store.code;
      try { await navigator.clipboard.writeText(url); toast("Sync link copied."); } catch { paste.value = url; paste.select(); toast("Couldn't copy by itself: the link is in the box below."); }
    }), form);
}
function backupBox() {
  if (!copies) return button("btn", "Go back to an earlier day", async (e) => {
    e.currentTarget.disabled = true;
    try { copies = (await Promise.all([0, 1, 2, 3, 4, 5, 6].map(async (n) => [n, await db(`backups/${n}/t`)]))).filter((x) => x[1]).sort((a, b) => b[1] - a[1]); if (!copies.length) { copies = null; toast("No backups yet. The first is made the day after you start."); } }
    catch { copies = null; toast("Couldn't reach the database. Try again with a connection."); }
    if (view === "settings") render();
  });
  return el("div", "stack", el("p", "quiet", "Pick a day. Every question goes back to how it stood that morning; ones you have met since stay."),
    copies.map(([n, t]) => button("btn", new Date(t).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), async () => {
      try { core.restore(store, JSON.parse(await db(`backups/${n}/data`)), Date.now()); copies = null; save(); render(); sync(true); toast("Your progress is back to that day."); }
      catch { toast("Couldn't load that backup. Nothing was changed."); }
    })), button("btn", "Cancel", () => { copies = null; render(); }));
}
async function eraseAll() {
  const old = store.code;
  clearTimeout(pushTimer);
  if (DB) try { await db("", { method: "DELETE" }, old); } catch { toast("Couldn't reach the database, so nothing was erased. Try again with a connection."); return; }
  store = { ...blank(), code: DB ? core.newCode() : "" }; sure = false; copies = null; save(); render(); toast("Progress erased.");
}

// ---- The database ----
// Progress lives at <DB>/v1/<sync code>/{cards, days, meta}, as in flags. The database lets anyone who has a code
// read and write under it and lists no codes, so the code is the key. Each record carries when it last changed and
// the newer one wins (core.merge), so answers given offline on two devices join up.
// The day's first sync also puts what the database held into backups/<weekday>, so there are seven days to go back to.
const state = { at: 0, failed: false, busy: false, again: false };
async function db(path, options = {}, code = store.code) {
  const r = await fetch(`${DB}/v1/${code}${path && "/" + path}.json`, { cache: "no-store", ...options });
  if (!r.ok) throw new Error(`database: ${r.status}`);
  return r.json();
}
function syncText() {
  if (state.failed || !navigator.onLine) return "Not synced: your answers are saved on this device and will go up when there is a connection.";
  return state.at ? `Saved to the database at ${new Date(state.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.` : "Syncing…";
}
function paintSync() { for (const e of document.querySelectorAll(".sync")) e.textContent = syncText(); }
async function sync(now) {
  if (!DB || (!now && Date.now() - state.at < 20e3)) return;
  if (state.busy) { state.again ||= now; return; }
  state.busy = true;
  const code = store.code;
  try {
    const [c, days, meta] = await Promise.all(["cards", "days", "meta"].map((k) => db(k, {}, code)));
    if (code !== store.code) throw new Error("the code changed");
    if (c) await backUp({ cards: c, days, meta }, code).catch(() => {});
    if (code !== store.code) throw new Error("the code changed");
    const took = core.merge(store, { cards: c || {}, days, meta });
    save(); await push();
    state.at = Date.now(); state.failed = false;
    if (took && view !== "learn" && view !== "players" && view !== "tactics" && !$("detail").open && document.activeElement?.tagName !== "INPUT") render();
  } catch { state.failed = code === store.code; }
  state.busy = false; paintSync();
  if (state.again) { state.again = false; sync(true); }
}
async function backUp(copy, code) {
  const t = Date.now(), n = new Date(t - 4 * 3600e3).getDay(), last = await db(`backups/${n}/t`, {}, code);
  if (!last || core.dayKey(last) !== core.dayKey(t)) await db(`backups/${n}`, { method: "PUT", body: JSON.stringify({ t, data: JSON.stringify(copy) }) }, code);
}
async function push(leaving) {
  const paths = Object.keys(store.dirty).filter((p) => core.at(store, p));
  if (!DB || !paths.length) return;
  const code = store.code, sent = Object.fromEntries(paths.map((p) => [p, core.at(store, p).t])), body = JSON.stringify(Object.fromEntries(paths.map((p) => [p, core.at(store, p)])));
  await db("", { method: "PATCH", body, keepalive: !!leaving && body.length < 60000 }, code);
  if (code !== store.code) return;
  for (const p of paths) if (core.at(store, p)?.t === sent[p]) delete store.dirty[p];
  save();
}
let pushTimer;
function pushSoon() {
  if (!DB) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => push().then(() => { state.at = Date.now(); state.failed = false; }, () => { state.failed = true; }).then(paintSync), 1500);
}
function useCode(code) {
  if (!DB) return;
  if (code === store.code) { toast("This device already uses that link."); return; }
  store.code = code; copies = null; state.at = 0; save(); sync(true);
  toast("This device now shares progress with the other one.");
}
if (DB && !store.code) { store.code = core.newCode(); save(); }

// ---- Fitting the screen ----
// On an iPhone the keyboard covers the page without resizing it, so the session is pinned to the part that can be seen.
const root = document.documentElement;
function fit() {
  const v = window.visualViewport;
  if (v && v.scale > 1.01) return;
  const h = v ? v.height : innerHeight;
  root.style.setProperty("--vvh", h + "px"); root.style.setProperty("--vvt", (v ? v.offsetTop : 0) + "px");
  root.classList.toggle("short", h < 480); root.classList.toggle("low", h < 700);
}
(window.visualViewport || window).addEventListener("resize", fit);
window.visualViewport?.addEventListener("scroll", fit);
fit();
navigator.storage?.persist?.().catch(() => {});
addEventListener("hashchange", route);
// Coming back to an app left open: a new day may have begun.
document.addEventListener("visibilitychange", () => { 
  if (document.visibilityState === "visible") { if (view === "today") render(); sync(); }
  else { clearTimeout(pushTimer); push(true).catch(() => {}); }
});
addEventListener("online", () => sync(true));
// Another tab changed the progress: take it, so this one doesn't write over it.
addEventListener("storage", (e) => { if (e.key === KEY) { store = load(); if (!playing() && view !== "players") render(); } });
route();
sync(true);

if ("serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    // The pictures are fetched in the background, for use with no signal.
    navigator.serviceWorker.ready.then((r) => r.active.postMessage("pictures"));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }, () => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!had) return; if (playing() || view === "players") reloadWhenIdle = true; else location.reload(); });
}
