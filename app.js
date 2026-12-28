// The page. Three tabs: Train (the daily session and match situations), Learn (to read and look things up) and You.
// The rules live in core.js, the boards in boards.js, the first version's progress in old.js.
import * as core from "./core.js";
import { DB as REAL_DB } from "./config.js";
import { sceneBoard, leadIn, playScene, positions, shapeBoard, moveShape, pickOut, shapeOf } from "./boards.js";
import { dress, picture, oneShirt, kitOf, colours, shirt, GREY } from "./kits.js";
import { feel, buzz, canFeel, isOn, setFeel } from "./haptics.js";
import { readOld, settled, settle, saveOld } from "./old.js";
import tactics from "./data/tactics.js";
const { pics, byId } = core;

// ---- Progress, kept on this device and in the database (see "The database" below) ----
// ?test on the address is a second, throwaway copy that is never sent anywhere.
const TEST = new URLSearchParams(location.search).has("test");
const DB = TEST ? "" : REAL_DB, KEY = TEST ? "ball-test-2" : "ball-v2";
const disk = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } },
};
const old = TEST ? null : readOld(disk);
let store = load(), warned = false;
function load() {
  try { const s = JSON.parse(disk.get(KEY)); if (s?.cards && s.days) return { cards: s.cards, days: s.days, meta: core.cleanMeta(s.meta), dirty: s.dirty || {}, code: core.okCode(s.code) ? s.code : "" }; } catch {}
  // The first time: the same sync code as the first version, and its days, so the streak goes on.
  const s = core.emptyStore();
  if (old) { s.code = old.code; takeDays(s, old.days); }
  return s;
}
function takeDays(s, days) { for (const [k, d] of Object.entries(days || {})) if (d?.n && Number.isFinite(d.t) && !s.days[k]) { s.days[k] = d; s.dirty[`days/${k}`] = 1; } }
function save() {
  if (disk.set(KEY, JSON.stringify(store)) || warned) return;
  warned = true;
  toast("This browser won't let the site save, so progress will be lost when you close it.");
}

// ---- Small helpers ----
const $ = (id) => document.getElementById(id), main = $("main"), app = $("app");
// A formation is never split over two lines: a joiner after each dash.
const whole = (t) => t.replace(/\d(?:–\d){2,}/g, (f) => f.replaceAll("–", "–\u2060"));
function el(tag, cls, ...kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const k of kids.flat(3)) if (k != null && k !== false && k !== "") e.append(typeof k === "string" ? whole(k) : k);
  return e;
}
function button(cls, text, press) { const b = el("button", cls, text); b.type = "button"; b.onclick = press; return b; }
function link(cls, kids, href) { const a = el("a", cls, kids); a.href = href; return a; }
const away = (a) => { a.target = "_blank"; a.rel = "noopener"; return a; };
const draw = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstChild; };
const icon = (path, cls = "") => draw(`<svg viewBox="0 0 24 24" aria-hidden="true" class="ico ${cls}"><path d="${path}"/></svg>`);
const TICK = "M5 12.5l4.5 4.5L19 7.5", CROSS = "M6.5 6.5l11 11M17.5 6.5l-11 11", LEFT = "M14.5 5l-7 7 7 7", RIGHT = "M9.5 5l7 7-7 7", SHIRT = "M8.5 4L3 7l2 4.5 2.5-1V20h9v-9.500l2.500 1L21 7l-5.500-3a3.500 3.500 0 0 1-7 0z";
const logo = () => draw('<svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#0b5236" d="M0 0h40v40H0z"/><path fill="#0e5d3e" d="M0 0h8v40H0zM16 0h8v40h-8zM32 0h8v40h-8z"/><g fill="none" stroke="#f4f9f4" stroke-width="1.7"><path d="M0 20h40"/><circle cx="20" cy="20" r="10.7"/></g><circle cx="20" cy="20" r="2.1" fill="#f4f9f4"/></svg>');
// The app's own shirt, claret with sky sleeves, and the ones that hang on the first page, which change every day.
const HOME = ["sleeves", "#8a1f4b", "#8ecdf2", "#ffffff"], RAIL = [["stripes", "#2b6cb0", "#f2efe6", "#0f2747"], ["sash", "#f2efe6", "#c22a2e", "#1b1b1f"], ["hoops", "#157a55", "#f2efe6", "#0d3b2a"], ["halves", "#e8b51e", "#20407f", "#ffffff"], ["chevron", "#e9e4d4", "#27408b", "#27408b"], ["pins", "#e2553c", "#ffffff", "#ffffff"], ["checks", "#e6e2d6", "#2f7f8c", "#12343b"]];
const rail = (kits) => draw(`<svg class="rail" viewBox="${-20 - 95 * (kits.length - 1)} -52 ${240 + 190 * (kits.length - 1)} 268" preserveAspectRatio="xMidYMin meet" aria-hidden="true"><path d="M-3000 -44H3000" stroke="#fff" stroke-opacity="0.3" stroke-width="5"/>${kits.map((k, i) => `<g transform="translate(${190 * i - 95 * (kits.length - 1)} 0)"><g class="hang"><path d="M100 -34q9-7 5-14t-11-2M100 -34v12L62 8M100 -22L138 8" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${shirt(k)}</g></g>`).join("")}</svg>`);
const brand = () => el("div", "brand", logo(), el("span", null, "Ball Knowledge"));
const back = (to, name) => link("back", [icon(LEFT), name], "#" + to);
const plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const photo = (name, cls = "", alt = "") => { if (!pics[name]?.f) return el("span", "noface " + cls, icon(SHIRT)); const i = el("img", cls); i.alt = alt; i.decoding = "async"; i.loading = "lazy"; i.src = pics[name].f; return i; };
const page = (...kids) => [el("div", "page", ...kids)];
const lazy = {};   // what Learn needs and Train doesn't: fetched when first opened
function need(name) {
  if (lazy[name]) return lazy[name];
  import(`./data/${name}.js`).then((m) => { lazy[name] = m.default; if (!session) render(); }, () => toast("That couldn't be loaded. Try again with a connection."));
  return null;
}
let toastTimer;
function toast(text) { $("toast").textContent = text; $("toast").hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $("toast").hidden = true; }, 5000); }

// ---- Which screen ----
const VIEWS = { train: viewTrain, play: viewPlay, situations: viewSituations, learn: viewLearn, players: viewPlayers, player: viewPlayer, tactics: viewTactics, shape: viewShape, moves: viewMoves, laws: viewLaws, words: viewWords, winners: viewWinners, you: viewYou, settings: viewSettings };
const TAB = { train: "train", situations: "train", you: "you", settings: "you" }, places = new Map();   // places: how far down each page was
let view = "train", arg = "", session = null, reloadWhenIdle = false, here = "";
function route() {
  // A sync link opened here: take the code from it, and the code out of the address.
  if (location.hash.startsWith("#sync=")) { const code = core.readCode(location.hash); history.replaceState(null, "", location.pathname + location.search + "#train"); if (code) useCode(code); }
  places.set(here, main.scrollTop); here = location.hash;
  const [v, a = ""] = location.hash.slice(1).split("/");
  view = VIEWS[v] ? v : "train"; arg = decodeURIComponent(a);
  const what = playable(), playing = !!what, name = `${view}/${arg}`;
  if (!playing) session = null; else if (session?.name !== name) session = { name, ...what, n: 0, asked: 0, right: 0, missed: new Set(), again: [], since: 99, cur: null, over: false };
  if (reloadWhenIdle && !playing) { location.reload(); return; }
  render(); main.scrollTop = playing ? 0 : places.get(here) || 0;
}
function render() {
  if (starting) { app.classList.add("playing"); main.replaceChildren(...viewStart()); main.dataset.view = "end"; crown(); return; }
  app.classList.toggle("playing", !!session);
  const tab = TAB[view] || "learn";
  for (const a of $("nav").children) if (a.hash === "#" + tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  main.replaceChildren(...(session ? viewPlay : VIEWS[view])().flat().filter(Boolean)); main.dataset.view = session ? (session.over ? "end" : "play") : view; crown();
  if (session?.cur?.card.s && !session.over) leadIn(main.querySelector(".board svg"), session.cur.card.s);
}

// The strip behind the clock takes the colour of what is under it.
function crown() {
  const top = session?.cur && !session.over ? session.cur.look.field : ["end", "train", "you"].includes(main.dataset.view) ? "#5b1230" : "";
  app.style.setProperty("--top", top || "var(--bg)"); app.style.setProperty("--field", top || "#5b1230");
  $("theme").content = top || getComputedStyle(document.body).backgroundColor;
}
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", crown);

// ---- The first time after the first version: its progress is saved before anything new is asked ----
let starting = old && Object.keys(old.cards).length && !disk.get(KEY) ? { step: "saving" } : null;
function viewStart() {
  const n = starting.cards || Object.keys(old.cards).length, days = core.streak(store, Date.now()), begin = (text) => button("go", text, () => { save(); starting = null; route(); sync(true); });
  const say = {
    saving: ["Saving your old progress", "The new version starts fresh, so everything you did in the first one is being saved first."],
    saved: ["A fresh start", `Your old progress is saved: ${plural(n, "question")}.${days ? ` Your streak of ${plural(days, "day")} carries on.` : ""} The questions are new, and harder.`],
    failed: ["No connection", "Your old progress couldn't be copied to the database yet. It is still safe on this device, and nothing will delete it. The copy will be made as soon as there is a connection."],
  }[starting.step];
  return [el("div", "end", oneShirt(HOME, {}, "big"), el("h1", null, say[0]), el("p", null, say[1])),
    el("div", "foot", starting.step === "saved" ? begin("Start") : starting.step === "failed" ? [button("go", "Try again", firstSave), Object.assign(begin("Start anyway"), { className: "plain" })] : Object.assign(button("go", "Saving"), { disabled: true }))];
}
async function firstSave() {
  starting = { step: "saving" }; render();
  try { starting = { step: "saved", cards: await carryOver() }; } catch { starting = { step: "failed" }; }
  render();
}

// ---- Train ----
// What can be played: everything, one topic, or match situations for one position or all of them.
const topicOf = (...ds) => (c) => ds.includes(c.d) && !c.s;
const TOPICS = [["players", "Players", topicOf("players")], ["tactics", "Tactics", topicOf("tactics", "formations", "setpieces", "craft")], ["laws", "Laws", topicOf("laws")], ["words", "Football words", topicOf("words")], ["winners", "Winners and history", topicOf("winners", "history")]];
function playable() {
  if (view === "play") { const t = TOPICS.find((x) => x[0] === arg); return t ? { title: t[1], only: t[2], home: "train" } : { title: "All topics", mix: true, home: "train" }; }
  if (view !== "situations") return null;
  const p = positions.find((x) => x[0] === arg);
  return p ? { title: p[1], scene: true, only: (c) => c.pos === arg, home: "situations" } : arg === "all" ? { title: "Match situations", scene: true, home: "situations" } : null;
}
function viewTrain() {
  const pic = { players: () => photo("Lionel Messi"), tactics: () => shapeBoard(shapeOf("433"), "paper", { r: 8, view: "-3 8 106 106" }), laws: () => draw(CARDS), words: () => draw(MOVE), winners: () => draw(CUP) };
  const tile = (href, art, name) => link("", [el("span", "pic", art), el("b", null, name)], href);
  const day = Math.floor((Date.now() - 4 * 3600e3) / 864e5);
  return [el("div", "whole", brand(), rail([0, 1, 2].map((i) => RAIL[(day * 3 + i) % RAIL.length])), el("div", "lead", el("h1", null, "All topics"), el("p", null, "A mix of everything, for as long as you like.")), feel(button("go", "Play", () => { location.hash = "#play"; }))),
    el("div", "topics", el("h2", null, "Or choose one"), el("div", null, TOPICS.map(([id, name]) => tile(`#play/${id}`, pic[id](), name)), tile("#situations", sceneBoard("cutback", "slice"), "Match situations")))];
}
const SHOW = "cutback";   // plays by itself above the list
function viewSituations() {
  const board = sceneBoard(SHOW, "slice"), many = (id) => core.cards.filter((c) => c.s && (!id || c.pos === id)).length;
  setTimeout(() => { if (board.isConnected) playScene(board, SHOW); }, 500);
  return [page(back("train", "Train"), el("h1", null, "Match situations"), el("div", "full demo", board), el("p", "soft", "The play stops at a decision. You decide, then watch how it goes."),
    link("go", "Play all positions", "#situations/all"),
    part("Or decide as one position", el("div", "rows", positions.map(([id, name]) => link("go-to", [el("div", null, el("b", null, name), el("span", null, plural(many(id), "situation"))), icon(RIGHT)], `#situations/${id}`)))))];
}
// Putting it on the home screen: the browser's own prompt where there is one, or how to do it on an iPhone.
let installer = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installer = e; if (view === "you") render(); });
addEventListener("appinstalled", () => { installer = null; if (view === "you") render(); });
function installBox() {
  const inApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone, ios = /iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (inApp || !(installer || ios)) return null;
  return el("div", "part", el("h2", null, "Put it on your home screen"), el("p", "soft", installer ? "It opens like an app and works with no signal." : "In Safari, tap Share, then Add to Home Screen. The app starts with its own progress: copy your sync link below first, and paste it into the app's settings."),
    installer && button("line", "Install", async () => { const p = installer; installer = null; await p.prompt(); render(); }));
}

// ---- Playing ----
// Nothing here ends. In All topics every fourth question is a match situation. One that was missed is back four
// questions later, and after that it comes round when the memory timing in core.js says so. Nothing on screen says so.
const recent = { true: [], false: [] };   // what has been asked since the page opened: situations, and the rest
function nextCard() {
  const s = session, now = Date.now(), due = s.again.findIndex((m) => m.at <= s.n);
  if (due >= 0) return byId.get(s.again.splice(due, 1)[0].id);
  const { only } = s, scene = s.scene || !!s.mix && s.n % 4 === 2, list = recent[scene], waiting = new Set(s.again.map((m) => m.id));
  let id = core.next(store, now, { scene, only, recent: list, since: s.since });
  if (waiting.has(id)) id = core.next(store, now, { scene, only, recent: [...list, ...waiting], since: 99 });
  return byId.get(id);
}
const BACK = { laws: "LAWS", tactics: "TACTICS", formations: "SHAPE", setpieces: "SET PIECES", craft: "CRAFT", words: "WORDS", players: "PLAYERS", winners: "WINNERS", history: "HISTORY" };   // the name over the number
function viewPlay() {
  if (session.over) return viewEnd();
  if (!session.cur) {
    const card = nextCard(), list = recent[!!card.s], how = core.format(store, card);
    list.push(card.id); if (list.length > 60) list.shift();
    session.cur = { card, how, fresh: !store.cards[card.id], look: card.s || card.b ? { field: "#07382a", kit: HOME } : dress(card) }; SETUP[how](session.cur, card);
  }
  const { cur } = session, c = cur.card, q = el("h1", "q" + (c.q.length > 60 ? " long" : ""), c.path ? "Whose career is this?" : c.q.replace(/(?<=[\p{L}\d])[-–](?=[\p{L}\d])/gu, "$&\u2060"));
  const bar = el("div", "bar", button("fin", "Finish", () => { if (session.n) { session.over = true; render(); } else location.hash = session.home; }), el("span", null, `${session.title}: `, el("b", null, String(session.n)), " answered"));
  const top = c.s ? [el("div", "board", sceneBoard(c.s, "meet", { start: "from" })), el("p", "sides", el("span", "ours", "Your team"), el("span", "others", "Opponents"), el("span", null, "↑ You attack")), el("p", "role", `You are the ${c.role}`), q] : c.b ? [el("div", "board", shapeBoard(shapeOf(c.b[0]), c.b[1], { label: "A team on a board" })), q] : c.face ? [q, photo(c.face, "face", "The player in question")]
    : [q, c.path ? el("dl", "path", c.path.map(([y, n]) => el("div", null, el("dt", null, y), el("dd", null, oneShirt(kitOf(n) || GREY), n)))) : picture(cur.look, session.n + 1, BACK[c.d])];
  return [bar, el("div", "ask " + (c.s || c.b ? "on-board" : c.face ? "with-face" : c.path ? "career" : "worn"), top), BODY[cur.how](cur)];
}
// SETUP deals a question out once; BODY draws what is pressed. While it is being answered only its body is redrawn.
const SETUP = {
  pick(cur, c) { cur.opts = core.choices(c); },
  tf(cur) { cur.opts = ["True", "False"]; },
  multi(cur, c) { cur.opts = core.shuffle([...c.r, ...c.w]); cur.chosen = []; },
  order(cur, c) { do cur.opts = core.shuffle(c.r); while (core.right.order(c, cur.opts)); cur.placed = []; },
  match(cur, c) { cur.left = core.shuffle(c.m.map((p) => p[0])); cur.opts = core.shuffle(c.m.map((p) => p[1])); cur.found = []; cur.slips = 0; },
  num(cur, c) { cur.value = core.start(c); },
  tiles(cur, c) { cur.bank = core.letters(c); cur.used = []; },
  type() {},
};
const BODY = { pick: options, tf: options, multi: multiBody, order: orderBody, match: matchBody, num: numBody, tiles: tilesBody, type: typeBody };
function redo(cur) {
  const was = main.querySelector(".opts"), at = [...was.querySelectorAll("button")].indexOf(document.activeElement), now = BODY[cur.how](cur);
  was.replaceWith(now); if (at >= 0) now.querySelectorAll("button")[at]?.focus({ preventScroll: true });
}
const grade = (b, ok) => { b.classList.add(ok ? "ok" : "no"); b.append(icon(ok ? TICK : CROSS, "verdict")); };
const skip = (cur) => button("plain", "Show me", () => mark(cur, false));
const check = (ready, press) => Object.assign(feel(button("go", "Check", press)), { disabled: !ready });
function options(cur) {
  const c = cur.card, two = cur.how === "tf" || cur.opts.every((o) => o.length < 15);
  const box = el("div", "opts" + (two ? " two" : ""), cur.opts.map((o) => {
    const b = feel(button("", el("span", null, o), (e) => {
      const ok = o === c.a, at = b.getBoundingClientRect(), x = e.clientX ? e.clientX - at.left : at.width / 2, y = e.clientX ? e.clientY - at.top : at.height / 2;
      b.style.setProperty("--x", x + "px"); b.style.setProperty("--y", y + "px"); b.classList.add("hit");   // the colour spreads from the finger
      [...box.children].forEach((other, i) => { other.disabled = true; if (cur.opts[i] === c.a) grade(other, true); else if (other === b) grade(b, false); else other.classList.add("rest"); });
      mark(cur, ok);
    })); return b;
  }));
  return box;
}
function multiBody(cur) {
  const { r } = cur.card;
  return el("div", "opts", el("p", "how", "Pick every right one"), cur.opts.map((o) => {
    const on = cur.chosen.includes(o), b = feel(button("tickable" + (on ? " sel" : ""), [el("i", null, on && icon(TICK)), el("span", null, o)], () => { cur.chosen = on ? cur.chosen.filter((x) => x !== o) : [...cur.chosen, o]; redo(cur); }));
    b.setAttribute("aria-pressed", on); return b;
  }), check(cur.chosen.length, () => mark(cur, core.right.multi({ r }, cur.chosen))));
}
function orderBody(cur) {
  const c = cur.card;
  return el("div", "opts", el("p", "how", "Tap them in order"), cur.opts.map((o) => {
    const at = cur.placed.indexOf(o), b = feel(button("tickable" + (at >= 0 ? " sel" : ""), [el("i", null, at >= 0 ? String(at + 1) : ""), el("span", null, o)], () => {
      cur.placed = at >= 0 ? cur.placed.filter((x) => x !== o) : [...cur.placed, o];
      if (at < 0 && cur.placed.length === c.r.length - 1) cur.placed.push(cur.opts.find((x) => !cur.placed.includes(x)));   // the last can only go in one place
      redo(cur);
    }));
    b.setAttribute("aria-label", at >= 0 ? `${o}, number ${at + 1}` : o); return b;
  }), check(cur.placed.length === c.r.length, () => mark(cur, core.right.order(c, cur.placed))));
}
// Two that go together stay marked as soon as they are found. One slip and the question counts as missed.
function matchBody(cur) {
  const c = cur.card, held = [null, null], box = el("div", "opts two");
  const cell = (side, text) => { const b = feel(button("", el("span", null, text), () => {
    held[side]?.classList.remove("sel"); b.classList.add("sel"); held[side] = b;
    if (!held[0] || !held[1]) return;
    const pair = [...held], ok = c.m.some(([l, r]) => l === pair[0].textContent.replaceAll("\u2060", "") && r === pair[1].textContent.replaceAll("\u2060", "")); held[0] = held[1] = null;
    for (const x of pair) { x.classList.remove("sel"); x.classList.add(ok ? "ok" : "no"); if (ok) x.disabled = true; else setTimeout(() => x.classList.remove("no"), 500); }
    if (!ok) buzz(false);
    if (ok) cur.found.push(1); else cur.slips++;
    if (cur.found.length === c.m.length) mark(cur, !cur.slips);
  })); return b; };
  box.append(...cur.left.flatMap((l, i) => [cell(0, l), cell(1, cur.opts[i])])); return box;
}
function numBody(cur) {
  const { lo, hi, st, u } = cur.card.n, out = el("output", "readout"), range = el("input"), paint = () => { out.replaceChildren(String(cur.value), u ? el("small", null, " " + u) : ""); range.style.setProperty("--at", ((cur.value - lo) / (hi - lo)) * 100 + "%"); };
  Object.assign(range, { type: "range", min: lo, max: hi, step: st, value: cur.value }); range.setAttribute("aria-label", "Your answer");
  range.oninput = () => { cur.value = +range.value; paint(); };
  const nudge = (d, sign, name) => { const b = feel(button("step", sign, () => { cur.value = Math.min(hi, Math.max(lo, cur.value + d)); range.value = cur.value; paint(); })); b.setAttribute("aria-label", name); return b; };
  paint();
  return el("div", "opts", el("div", "dial", nudge(-st, "–", "Less"), out, nudge(st, "+", "More")), range, check(true, () => { cur.said = `${cur.value}${u ? " " + u : ""}`; mark(cur, core.right.num(cur.card, cur.value)); }));
}
function tilesBody(cur) {
  const c = cur.card, words = c.tl.split(" "), size = words.join("").length, now = cur.used.map((i) => cur.bank[i]); let k = 0;
  const slots = el("div", "slots", words.map((w) => el("div", null, [...w].map(() => { const i = k++, b = button(i === now.length ? "here" : "", now[i] || "", () => { cur.used.splice(i, 1); redo(cur); }); b.disabled = i >= now.length; b.setAttribute("aria-label", now[i] ? `Take back ${now[i]}` : "Empty"); return b; }))));
  slots.style.setProperty("--n", Math.max(...words.map((w) => w.length)));
  return el("div", "opts spell", slots, el("div", "bank", cur.bank.map((l, i) => {
    const b = feel(button("", l, () => {
      cur.used.push(i); if (cur.used.length < size) return redo(cur);
      const text = cur.used.map((j) => cur.bank[j]).join(""), ok = core.right.tiles(c, text); redo(cur); cur.said = text.toUpperCase(); mark(cur, ok);
    }));
    b.disabled = cur.used.includes(i); return b;
  })), skip(cur));
}
function typeBody(cur) {
  const form = el("form", "opts"), input = el("input"), hint = el("p", "how", "Type your answer"); hint.setAttribute("aria-live", "polite");
  Object.assign(input, { type: "text", autocomplete: "off", spellcheck: false, enterKeyHint: "done" }); input.setAttribute("autocorrect", "off"); input.setAttribute("aria-label", "Your answer");
  form.onsubmit = (e) => {
    e.preventDefault(); if (session?.cur !== cur || cur.done) return;
    const v = core.judge(input.value, cur.card);
    if (v.ask) { hint.textContent = v.ask; input.focus(); return; }
    input.blur(); cur.said = v.other || input.value.trim(); cur.spelt = v.spelt; mark(cur, v.ok);
  };
  form.append(hint, input, el("button", "go", "Check"), skip(cur)); return form;
}
// Marks an answer, then shows what to remember: over the answers, so the question and the board keep their places.
function mark(cur, ok) {
  if (cur.done) return;
  const s = session, c = cur.card, now = Date.now(); cur.done = true;
  cur.before = core.answer(store, c.id, ok, now); cur.at = now; save(); pushSoon();
  s.n++; s.since = cur.fresh ? 0 : s.since + 1;
  if (!s.missed.has(c.id)) { s.asked++; if (ok) s.right++; }
  s.run = ok ? (s.run || 0) + 1 : 0; cur.run = s.run;
  if (!ok) { cur.first = !s.missed.has(c.id); s.missed.add(c.id); s.again.push({ id: c.id, at: s.n + 4 }); }
  const count = main.querySelector(".bar b"); count.textContent = s.n; count.classList.add("up"); react(cur, ok); buzz(ok);
  for (const b of main.querySelectorAll(".opts button, .opts input")) b.disabled = true;
  const long = c.s && playScene(main.querySelector(".board svg"), c.s);
  setTimeout(() => { if (session === s && s.cur === cur) tell(cur, ok); }, c.s ? Math.min(long + 200, 2100) : 700);
}
// How the question takes it. Right: the shirt jumps and paper in its colours comes down. Wrong: it swings on its peg.
function react(cur, ok) {
  const c = cur.card, ask = main.querySelector(".ask"), box = main.querySelector(".opts"); ask.classList.add(ok ? "yes" : "nope");
  if (cur.how === "multi" || cur.how === "order") [...box.querySelectorAll(".tickable")].forEach((b, i) => { const o = cur.opts[i]; if (cur.how === "multi" ? c.r.includes(o) : c.r[cur.placed.indexOf(o)] === o) b.classList.add("ok"); else if (cur.how === "order" || cur.chosen.includes(o)) b.classList.add("no"); });
  else if (!["pick", "tf", "match"].includes(cur.how)) box.classList.add(ok ? "got" : "lost");
  if (!ok || c.s || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const paint = colours(cur.look.kit), any = (a, b) => a + Math.random() * (b - a), tape = el("div", "tape", Array.from({ length: 34 }, (_, i) => {
    const p = el("i"); p.style.cssText = `left:${any(-2, 100)}%;width:${any(5, 11)}px;height:${any(12, 30)}px;background:${paint[i % paint.length]};--d:${any(0, 240)}ms;--t:${any(900, 1500)}ms;--s:${any(-60, 60)}px;--r:${any(-540, 540)}deg`; return p;
  })); tape.setAttribute("aria-hidden", "true"); tape.style.setProperty("--h", ask.clientHeight + 70 + "px"); ask.append(tape); setTimeout(() => tape.remove(), 1900);
}
function tell(cur, ok) {
  const c = cur.card, [why, more] = (c.x || "").split("\n"), known = pics[c.a]?.k === "face" && !c.face;
  const answer = c.k === "order" ? el("ol", "a", c.r.map((x) => el("li", null, x))) : c.k === "multi" ? el("ul", "a", c.r.map((x) => el("li", null, x))) : c.k === "match" ? !ok && el("dl", "a", c.m.map(([l, r]) => el("div", null, el("dt", null, l), el("dd", null, r)))) : el("p", "a", c.a);
  const next = feel(button("go", "Continue", () => { session.cur = null; render(); main.scrollTop = 0; }));
  const box = el("div", "told" + (ok ? "" : " miss"), el("div", "why", el("div", null, el("h2", null, icon(ok ? TICK : CROSS, "verdict"), ok ? "Correct" : "Not quite", cur.run > 2 && el("span", "run", `${cur.run} in a row`)), answer, cur.said && !ok && el("p", "said", `You said ${cur.said}.`), cur.spelt && el("p", "said", "Right, but check the spelling.")), known && photo(c.a), el("div", "x", why && el("p", null, why), more && el("small", null, more))),
    c.s && el("div", "agains", button("again", "Watch again", () => playScene(main.querySelector(".board svg"), c.s)), button("again", "In slow motion", () => playScene(main.querySelector(".board svg"), c.s, 2.5))),
    !ok && cur.how === "type" && cur.said && button("again", "I was right", () => {
      core.undo(store, c.id, cur.before); core.answer(store, c.id, true, cur.at);
      // Stamped now: the first marking may already be in the database, and only a later one replaces it.
      store.cards[c.id].t = store.days[core.dayKey(cur.at)].t = Date.now(); save(); pushSoon();
      session.again = session.again.filter((m) => m.id !== c.id); if (cur.first) { session.right++; session.missed.delete(c.id); } session.cur = null; render();
    }), next);
  box.setAttribute("role", "status");
  // The sheet covers whole things only: all the answers, or everything under the board.
  const board = main.querySelector(".board"), opts = main.querySelector(".opts");
  const edge = app.getBoundingClientRect(), beside = opts.getBoundingClientRect().left - edge.left;
  if (beside > 200) { box.classList.add("beside"); box.style.left = beside + "px"; box.style.top = opts.getBoundingClientRect().top - edge.top + "px"; }   // a wide screen: the answers are next to the question
  else if (board) box.style.top = board.getBoundingClientRect().bottom - app.getBoundingClientRect().top + "px"; else box.style.minHeight = opts.offsetHeight + "px";
  main.append(box);
  if (beside > 200) { /* it has the whole side to itself, and scrolls if it must */ }
  else if (c.s) box.classList.add("under");   // the board stays in view, so a long explanation scrolls
  else if (box.scrollHeight > box.clientHeight + 1) { box.style.top = "auto"; box.style.maxHeight = "100%"; }
  next.focus({ preventScroll: true });
}
function viewEnd() {
  const s = session, n = core.streak(store, Date.now());
  return [el("div", "end", oneShirt(HOME, { number: s.n, name: "ANSWERED" }, "big"), el("h1", null, "Good session"), el("p", null, `${plural(s.asked, "question")}, ${s.right} right first time.`), el("p", null, n > 1 ? `That makes ${n} days in a row.` : "Day one of a new streak.")),
    el("div", "foot", feel(button("go", "Done", () => { location.hash = "#" + s.home; })), button("plain", "Keep going", () => { s.over = false; s.cur = null; render(); }))];
}
// On a keyboard, a number presses that answer.
addEventListener("keydown", (e) => {
  if (!session?.cur || session.cur.done || !session.cur.opts || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = main.querySelectorAll(".opts button")[+e.key - 1]; if (b) { e.preventDefault(); b.click(); }
});

// ---- Learn ----
const shelf = (rows) => el("div", "shelf", rows.map(([href, pic, name, about]) => link("", [el("div", "pic", pic), el("div", null, el("h2", null, name), about && el("p", null, about))], href)));
const rows = (list) => el("div", "rows", list.map(([q, a, x]) => { const [why, more] = (x || "").split("\n"); return el("details", "", el("summary", null, q), el("div", null, el("p", "a", a), why && el("p", null, why), more && el("p", null, more))); }));
const part = (name, ...kids) => el("div", "part", el("h2", null, name), ...kids);
const points = (list) => el("ul", null, list.map((t) => el("li", null, t)));
const CARDS = '<svg viewBox="0 0 104 104" aria-hidden="true"><rect x="42" y="22" width="38" height="54" rx="4" fill="#d8392c" transform="rotate(14 61 49)"/><rect x="27" y="28" width="38" height="54" rx="4" fill="#ffd23f" transform="rotate(-8 46 55)"/></svg>';
const MOVE = '<svg viewBox="0 0 104 104" aria-hidden="true"><g fill="none" stroke="#f4f9f4" stroke-width="3"><circle cx="24" cy="78" r="8"/><circle cx="52" cy="28" r="8"/><circle cx="82" cy="62" r="8" fill="#ff7a3d"/><path d="M28 71l20-36M59 33l17 22" stroke-dasharray="6 5"/></g></svg>';
const CUP = '<svg viewBox="0 0 104 104" aria-hidden="true"><g fill="none" stroke="#f4f9f4" stroke-width="3.500"><path d="M36 26h32v18c0 12-7 19-16 19s-16-7-16-19zM36 32H24c0 12 5 18 14 19M68 32h12c0 12-5 18-14 19M52 63v12M38 80h28"/></g><circle cx="52" cy="42" r="5" fill="#ff7a3d"/></svg>';
function viewLearn() {
  return [brand(), page(el("h1", null, "Learn"), shelf([
    ["#players", photo("Lionel Messi"), "Players", "Legends, current greats and wonderkids: what makes each one special"],
    ["#tactics", shapeBoard(shapeOf("433"), "paper", { r: 6, view: "-3 8 106 106" }), "Tactics", "Formations on a board, pressing, set pieces and what to do on the ball"],
    ["#laws", draw(CARDS), "Laws", "The grey areas most players get wrong"],
    ["#words", draw(MOVE), "Football words", "From rest defence to remontada, in plain English"],
    ["#winners", draw(CUP), "Winners", "Every World Cup, European Cup, Ballon d'Or and more"]]))];
}
const waiting = (to, name) => page(back(to, name), el("p", "soft", "One moment…"));
let group = "now", who = "";
const search = (label, value, input) => { const i = el("input"); Object.assign(i, { type: "search", placeholder: label, value, autocomplete: "off" }); i.setAttribute("aria-label", label); i.oninput = () => input(i.value); return i; };
const tabs = (list, now, press, label) => { const t = el("div", "tabs", list.map(([k, n]) => { const b = button("", n, () => { for (const x of t.children) x.setAttribute("aria-pressed", x === b); press(k); }); b.setAttribute("aria-pressed", k === now); return b; })); t.setAttribute("role", "group"); t.setAttribute("aria-label", label); return t; };
function viewPlayers() {
  const P = need("players"); if (!P) return waiting("learn", "Learn");
  const out = el("div", "found"), person = (p) => link("person", [photo(p.n), el("div", null, el("b", null, p.n), el("span", null, `${p.p}, ${p.c}`))], "#player/" + p.id), which = tabs(P.groups.map(([g, n]) => [g, n]).sort((a, b) => (b[0] === "now") - (a[0] === "now")), group, (g) => { group = g; fill(); }, "Which players");
  const fill = () => {
    const q = core.norm(who).split(" ").filter(Boolean); which.hidden = q.length > 0;
    const hits = q.length ? P.list.filter((p) => { const t = core.norm([p.n, p.c, p.p, ...p.job.map((j) => j[1] + " " + j[2])].join(" ")); return q.every((w) => t.includes(w)); }) : null;
    out.replaceChildren(...(hits ? [hits.length ? el("div", "rows", hits.map(person)) : el("p", "soft", "Nobody here matches that.")] : Object.entries(P.pos).map(([k, n]) => [n, P.list.filter((p) => p.g === group && p.pos === k)]).filter(([, l]) => l.length).map(([n, l]) => part(n, el("div", "rows", l.map(person))))));
  };
  fill();
  return page(back("learn", "Learn"), el("h1", null, "Players"), search("Name, club or country", who, (v) => { who = v; fill(); }), which, out);
}
const longDate = (t) => new Date(t + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function age(from, to = core.dayKey(Date.now())) { const [a, b] = [from, to].map((t) => t.split("-").map(Number)); return b[0] - a[0] - (b[1] < a[1] || (b[1] === a[1] && b[2] < a[2]) ? 1 : 0); }
function feet(m) { const inches = Math.round(m / 0.0254); return `${Math.floor(inches / 12)} ft ${inches % 12}`; }
const facts = (list) => el("dl", "facts", list.filter(Boolean).map(([k, v, note]) => el("div", null, el("dt", null, k), el("dd", null, v, note && el("small", null, note)))));
function viewPlayer() {
  const P = need("players"); if (!P) return waiting("players", "Players");
  const p = P.list.find((x) => x.id === arg); if (!p) return viewPlayers();
  const years = (y) => (y.endsWith("–") ? y + "now" : y.startsWith("–") ? "to " + y.slice(1) : y), upper = (t) => t && t[0].toUpperCase() + t.slice(1);
  return [page(back("players", "Players"), pics[p.n]?.f && el("div", "portrait", photo(p.n, "", p.n)),
    el("div", null, el("h1", null, p.n), el("p", "soft", `${p.p}, ${p.c}`)), el("p", null, p.why), p.see && film(p, p.see, true),
    part("What to copy", points(p.good)), film(p, p.v),
    part("Career", facts([...p.job.map(([y, c, note]) => [years(y), c, upper(note)]), ...p.caps.map(([t, a, b, n, goals]) => [`${a}–${b || "now"}`.replace(/^(\d+)–\1$/, "$1"), t, `${plural(n, "game")}, ${plural(goals, "goal")}`])])),
    p.won.length > 0 && part("Won", points(p.won)),
    part("About", facts([p.d ? ["Lived", `${longDate(p.b)} to ${longDate(p.d)}, aged ${age(p.b, p.d)}`] : ["Born", `${longDate(p.b)}, aged ${age(p.b)}`], ["Height", `${p.h.toFixed(2)} m (${feet(p.h)})`], p.now && ["Today", p.now]]), el("p", "soft", `Correct on ${longDate(P.asOf)}. What to copy is our own summary.`)))];
}
// Nothing is asked of YouTube but the still picture until it is pressed. Some owners allow playing only on YouTube.
// `meet`: an interview, for the few who have no photo that is free to use.
function film(p, v, meet) {
  const [id, length, by, how = ""] = v, what = meet ? "an interview with" : "highlights of", out = how.includes("link"), url = "https://www.youtube.com/watch?v=" + id, box = el("div", "film"), still = el("img");
  Object.assign(still, { src: `https://i.ytimg.com/vi/${id}/${/still\d/.test(how) ? "hq" + how.match(/still(\d)/)[1] : "hqdefault"}.jpg`, alt: "", decoding: "async", loading: "lazy" }); still.onerror = () => still.remove();
  const on = el("span", "playbtn", icon("M8 5.5v13l11-6.500z")), start = out ? away(link("still", [still, on], url)) : button("still", [still, on], () => {
    const f = el("iframe"); Object.assign(f, { src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`, title: `${what[0].toUpperCase() + what.slice(1)} ${p.n}`, allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin" });
    box.replaceChildren(f);
  });
  start.setAttribute("aria-label", `Play ${what} ${p.n}${out ? " on YouTube" : ""}`); box.append(start);
  return part(meet ? "What they look like" : "Watch", box, el("p", "soft", `${length}, from ${by} on YouTube.`, how.includes("fan") && " Made by a fan: we found no official one.", how.includes("uk") && " It plays only in the UK and Ireland.", out ? " It opens there." : " ", !out && away(link("", "Open in YouTube", url))));
}
function viewTactics() {
  return page(back("learn", "Learn"), el("h1", null, "Tactics"), el("div", "rows", [["Team tactics", "Pressing, building up and defending together"], ["Set pieces", "Corners, free kicks, throw-ins and penalties"], ["On the ball and off it", "Attacking, defending and what to look for"]].map(([n, about], i) => link("go-to", [el("div", null, el("b", null, n), el("span", null, about)), icon(RIGHT)], "#moves/" + i))),
    tactics.groups.map(([g, n]) => part(n, shelf(tactics.list.filter((f) => f.g === g).map((f) => ["#shape/" + f.id, shapeBoard(f, "paper", { r: 6, view: "-27 -1 154 156" }), f.n, f.nick])))));
}
const PHASES = [["paper", "On paper"], ["on", "With the ball"], ["off", "Without it"]];
function viewShape() {
  const f = shapeOf(arg); if (!f) return viewTactics();
  const board = shapeBoard(f, "paper", { names: true, r: 5 }), say = el("p", "soft", f.nick), an = (n) => (/^[18]/.test(n) ? "an" : "a");
  const phase = tabs(PHASES, "paper", (k) => { moveShape(board, f, k); const i = PHASES.findIndex((p) => p[0] === k); say.textContent = i ? `Usually ${an(f.becomes[i - 1])} ${f.becomes[i - 1]}` : f.nick; }, "Show the team");
  const jobs = el("div", "rows", f.jobs.map(([n, lit, what]) => { const d = el("details", "", el("summary", null, n), el("div", null, el("p", null, what))); d.name = "job"; d.ontoggle = () => { if (d.open) pickOut(board, lit); else if (![...jobs.children].some((x) => x.open)) pickOut(board, []); }; return d; }));
  return page(back("tactics", "Tactics"), el("div", null, el("h1", null, f.n), say), phase, el("div", "full", board), el("p", null, f.about), part("Who does what", jobs), part("Good for", points(f.good)), part("Watch out for", points(f.bad)),
    part("How to beat it", el("p", null, f.beat)), part(f.g === "old" ? "Today" : "Play it if", el("p", null, f.fits)), part("Who used it", el("div", "rows", f.used.map(([t, boss, when, note]) => el("div", "used", el("b", null, t), el("span", null, `${boss}, ${when[0].toLowerCase() + when.slice(1)}`), el("p", null, note))))), part("Worth knowing", el("p", null, f.more)));
}
function viewMoves() { const L = need("learn"), m = L?.moves[+arg]; return m ? page(back("tactics", "Tactics"), el("h1", null, m[0]), rows(m[1])) : L ? viewTactics() : waiting("tactics", "Tactics"); }
function viewLaws() {
  const L = need("learn"); if (!L) return waiting("learn", "Learn");
  return page(back("learn", "Learn"), el("div", null, el("h1", null, "Laws"), el("p", "soft", "The 2026/27 laws. Tap one for the answer.")), L.laws.map(([n, list]) => part(n, rows(list))));
}
let word = "";
function viewWords() {
  const L = need("learn"); if (!L) return waiting("learn", "Learn");
  const out = el("div", "found"), fill = () => { const q = core.norm(word), got = L.words.map(([n, l]) => [n, q ? l.filter((r) => core.norm(r.join(" ")).includes(q)) : l]).filter((x) => x[1].length); out.replaceChildren(...(got.length ? got.map(([n, l]) => part(n, rows(l))) : [el("p", "soft", "No word like that here.")])); };
  fill();
  return page(back("learn", "Learn"), el("h1", null, "Football words"), search("Search the words", word, (v) => { word = v; fill(); }), out);
}
// A club whose crest isn't free to use gets a shield in its colours: `c` is [pattern, colour, colour, letters' colour].
let shields = 0;
function shield(name, [pattern, a, b, ink]) {
  const id = "sh" + shields++, words = name.split(/[ -]/), text = (words.length > 1 ? words.map((w) => w[0]).join("") : name.slice(0, 3)).toUpperCase().slice(0, 3);
  const bars = (vertical) => [0, 2, 4].map((n) => (vertical ? `<path d="M${n * 8} 0h8v48h-8z"/>` : `<path d="M0 ${n * 9.6}h40v9.6H0z"/>`)).join("");
  const over = { stripes: bars(true), hoops: bars(false), halves: '<path d="M0 0h20v48H0z"/>', band: '<path d="M0 14h40v18H0z"/>', pale: '<path d="M12 0h16v48H12z"/>', sash: '<path d="M0 0h13l27 34v14h-5L0 6z"/>', sleeves: '<path d="M0 0h8v48H0zM32 0h8v48h-8z"/>', plain: "" }[pattern];
  const [under, on] = ["stripes", "hoops", "halves"].includes(pattern) ? [b, a] : [a, b], busy = !["plain", "sleeves", "pale"].includes(pattern);
  return draw(`<svg class="shield" viewBox="0 0 40 48" aria-hidden="true"><clipPath id="${id}"><path d="M3 3q17 5 34 0v22q0 14-17 20Q3 39 3 25z"/></clipPath><g clip-path="url(#${id})"><path fill="${under}" d="M0 0h40v48H0z"/><g fill="${on}">${over}</g>${busy ? `<path fill="${ink === "#ffffff" ? "#10231a" : "#ffffff"}" d="M0 15h40v15H0z"/>` : ""}<text x="20" y="27" fill="${ink}"${pattern === "sleeves" || pattern === "pale" ? ' class="slim"' : ""}>${text}</text></g><path class="rim" d="M3 3q17 5 34 0v22q0 14-17 20Q3 39 3 25z"/></svg>`);
}
function badge(L, name, cls = "") {
  const p = L.pics[name]; if (!p) return null;
  if (!p.f) return el("span", "badge club " + cls, shield(name, p.c));
  const i = el("img"); i.alt = ""; i.decoding = "async"; i.loading = "lazy"; i.src = p.f; return el("span", `badge ${p.k} ${cls}`, i);
}
// A list of winners. The cups for countries have a picture for each tournament, and open to show it large.
function winner(L, k, [y, w, note, other, event, more]) {
  const about = el("div", null, el("span", "when", String(y)), el("b", null, w), note && el("small", null, k !== "person" && badge(L, other, "tiny"), note));
  if (k === "person") return el("li", null, photo(w, "face"), about, badge(L, other));
  if (k === "club") return el("li", null, badge(L, w), about);
  const { f, t } = L.pics[event], d = el("details", null, el("summary", null, badge(L, event), about, badge(L, w)));
  d.ontoggle = () => { if (!d.open || d.children.length > 1) return; const i = el("img"); i.alt = ""; i.src = f; d.append(el("figure", L.pics[event].k, i, el("figcaption", null, more && el("p", null, more), L.pics[event].k === "scene" && el("p", "soft", `Picture: ${t}.`)))); };
  return el("li", null, d);
}
function viewWinners() {
  const L = need("learn"); if (!L) return waiting("learn", "Learn");
  const t = arg && L.winners[+arg];
  if (t) return page(back("winners", "Winners"), el("h1", null, t.n), t.k === "nation" && el("p", "soft", "Tap a tournament to see its picture large."), el("ol", "wins " + t.k, t.l.map((r) => winner(L, t.k, r))));
  return page(back("learn", "Learn"), el("h1", null, "Winners"), el("div", "rows", L.winners.map(({ n, k, l }, i) => link("go-to with-pic", [k === "person" ? photo(l[0][1], "face") : badge(L, l[0][1]), el("div", null, el("b", null, n), el("span", null, `${l.at(-1)[0]} to ${l[0][0]}`)), icon(RIGHT)], "#winners/" + i))));
}

// ---- You ----
function week(now) {
  const today = new Date(now - 4 * 3600e3), at = (today.getDay() + 6) % 7;
  return el("div", "week", [...Array(7).keys()].map((i) => {
    const t = core.daysFrom(now, i - at), did = !!store.days[core.dayKey(t)]?.n, name = new Date(t - 4 * 3600e3).toLocaleDateString("en-GB", { weekday: "long" });
    const d = el("div", (did ? "did " : "") + (i === at ? "now" : ""), el("i", null, did && icon(TICK, "tick")), name.slice(0, 2)); d.setAttribute("role", "img"); d.setAttribute("aria-label", `${name}: ${did ? "played" : "not played"}`); return d;
  }));
}
function viewYou() {
  const now = Date.now(), n = core.streak(store, now);
  return [el("div", "streak", brand(), oneShirt(HOME, { number: n, name: n === 1 ? "DAY" : "DAYS" }, "big"), el("h1", null, n ? `${plural(n, "day")} in a row` : "Play today to start a streak"), week(now)), page(
    part("What you know", el("div", "known", [...TOPICS, ["", "Match situations", (c) => c.s]].map(([, name, only]) => { const s = core.summary(store, now, only), k = s.young + s.solid, i = el("i"); i.style.setProperty("--p", (100 * k) / s.total + "%"); return el("div", null, el("span", null, name), el("b", null, `${k} of ${s.total}`), i); }))),
    el("div", "rows", link("go-to", [el("div", null, el("b", null, "Settings"), el("span", null, "Your other devices, backups and how you answer")), icon(RIGHT)], "#settings")))];
}
let sure = false, copies = null;   // copies: the database's backups, once asked for
function viewSettings() {
  const file = el("input"); Object.assign(file, { type: "file", accept: "application/json,.json", hidden: true });
  file.onchange = async () => {
    try { const n = core.merge(store, JSON.parse(await file.files[0].text())); save(); render(); sync(true); toast(n ? `Brought in ${plural(n, "newer record")}.` : "Nothing in that file was newer."); }
    catch { toast("That file isn't a Ball Knowledge backup."); }
  };
  return page(back("you", "You"), el("h1", null, "Settings"),
    part("How you answer", tabs([["mix", "Spell and type some"], ["tap", "Always choose"]], store.meta.how, (how) => { store.meta = { ...store.meta, how, t: Date.now() }; store.dirty.meta = 1; save(); pushSoon(); }, "How you answer"), el("p", "soft", "Once you know a name, writing it yourself makes it stick better than picking it.")),
    canFeel && part("Vibration", tabs([["on", "On"], ["off", "Off"]], isOn() ? "on" : "off", (v) => setFeel(v === "on"), "Vibration"), el("p", "soft", "A light tap you can feel when you press an answer.")),
    installBox(), DB && syncBox(),
    part("Backups", DB && el("p", "soft", "There is a copy from each of the last seven days you played."), DB && backupBox(), el("div", "pair", button("line", "Save a file", exportFile), button("line", "Load a file", () => file.click())), file),
    (old || disk.get("ball-saved")) && DB && part("The first version", el("p", "soft", settled(disk, store.code) ? "Your progress from the first version is saved separately. Nothing here changes it." : "Your progress from the first version is on this device. It will be copied to the database when there is a connection.")),
    part("Start again", sure ? [el("p", "soft", "This erases your progress in this version, here and in the database, and gives this device a new sync link."), el("div", "pair", button("line", "Keep it", () => { sure = false; render(); }), button("line danger", "Erase it", eraseAll))] : button("line", "Erase my progress", () => { sure = true; render(); })),
    part("About", el("p", "soft", "Results are correct to 27 December 2026, and the laws are those of 2026/27."), creditsBox()));
}
// Who took the photos: their licences ask for it.
function creditsBox() {
  const d = el("details", "", el("summary", null, "Picture credits"));
  d.ontoggle = async () => {
    if (!d.open || d.children.length > 1) return;
    const { default: list } = await import("./data/credits.js");
    d.append(el("div", "credits", el("p", null, "From Wikimedia Commons, cropped and made smaller. Shields in club colours are our own drawing, used where a crest isn't free to use. Logos are trademarks of their owners, who have no part in this app."), el("ul", null, list.map((c) => el("li", null, away(link("", c.n, c.page)), `: ${c.by}, ${c.licence}`)))));
  };
  return el("div", "rows", d);
}
function exportFile() {
  const a = el("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ cards: store.cards, days: store.days, meta: store.meta, saved: new Date().toISOString() })], { type: "application/json" }));
  a.download = `ball-knowledge-${core.dayKey(Date.now())}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function syncBox() {
  const paste = el("input"), form = el("form", "part", paste, el("button", "line", "Use this link"));
  Object.assign(paste, { type: "text", placeholder: "Paste a sync link", autocomplete: "off", spellcheck: false }); paste.setAttribute("aria-label", "Sync link from your other device"); paste.setAttribute("autocapitalize", "off");
  form.onsubmit = (e) => { e.preventDefault(); const code = core.readCode(paste.value); if (code) { useCode(code); render(); } else toast("That isn't a whole sync link. Copy it again from the other device."); };
  return part("Your other devices", el("p", "soft sync", syncText()), el("p", "soft", "Your sync link carries your progress to another phone or computer. Keep it private: whoever has it can change your progress."),
    button("line", "Copy my sync link", async () => {
      const url = location.origin + location.pathname + "#sync=" + store.code;
      try { await navigator.clipboard.writeText(url); toast("Sync link copied."); } catch { paste.value = url; paste.select(); toast("Couldn't copy by itself: the link is in the box below."); }
    }), form);
}
function backupBox() {
  if (!copies) return button("line", "Go back to an earlier day", async (e) => {
    e.currentTarget.disabled = true;
    try { copies = (await Promise.all([0, 1, 2, 3, 4, 5, 6].map(async (n) => [n, await db(`backups/${n}/t`)]))).filter((x) => x[1]).sort((a, b) => b[1] - a[1]); if (!copies.length) { copies = null; toast("No backups yet. The first is made the day after you start."); } }
    catch { copies = null; toast("Couldn't reach the database. Try again with a connection."); }
    if (view === "settings") render();
  });
  return [el("p", "soft", "Pick a day. Every question goes back to how it stood that morning. Ones first asked since then stay."),
    copies.map(([n, t]) => button("line", new Date(t).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }), async () => {
      try { core.restore(store, JSON.parse(await db(`backups/${n}/data`)), Date.now()); copies = null; save(); render(); sync(true); toast("Your progress is back to that day."); }
      catch { toast("Couldn't load that backup. Nothing was changed."); }
    })), button("plain", "Cancel", () => { copies = null; render(); })];
}
// Only this version's progress: the first version's stays where it is.
async function eraseAll() {
  const was = store.code; clearTimeout(pushTimer);
  if (DB) try { await db("", { method: "DELETE" }, was); } catch { toast("Couldn't reach the database, so nothing was erased. Try again with a connection."); return; }
  store = { ...core.emptyStore(), code: DB ? core.newCode() : "" }; if (DB) settle(disk, store.code);
  sure = false; copies = null; save(); render(); toast("Progress erased.");
}

// ---- The database ----
// Progress lives at <DB>/v1/<place>/{cards, days, meta}, as in flags, where the place is worked out from the sync code
// (core.homeOf). The database lets anyone who has a place's code read and write under it and lists none, so the code is
// the key. Each record carries when it last changed and the newer one wins (core.merge), so answers given offline on two
// devices join up. The day's first sync also puts what the database held into backups/<weekday>.
const state = { at: 0, failed: false, busy: false, again: false }, homes = new Map();
async function at(place, path, options = {}) {
  const r = await fetch(`${DB}/v1/${place}${path && "/" + path}.json`, { cache: "no-store", ...options });
  if (!r.ok) throw new Error(`database: ${r.status}`);
  return r.json();
}
async function db(path, options, code = store.code) { if (!homes.has(code)) homes.set(code, await core.homeOf(code)); return at(homes.get(code), path, options); }
function syncText() {
  if (state.failed || !navigator.onLine) return "Not synced: your answers are saved on this device and will go up when there is a connection.";
  return state.at ? `Saved to the database at ${new Date(state.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}.` : "Syncing…";
}
function paintSync() { for (const e of document.querySelectorAll(".sync")) e.textContent = syncText(); }
// The first version's progress, once for each sync code: copied to a safe place, and its days taken over.
async function carryOver() {
  const { code } = store; if (settled(disk, code)) return 0;
  const got = await saveOld(disk, code, at);
  if (code === store.code) { takeDays(store, got.days); if (!starting) save(); }
  return got.cards;
}
async function sync(now) {
  if (!DB || starting || (!now && Date.now() - state.at < 20e3)) return;
  if (state.busy) { state.again ||= now; return; }
  state.busy = true;
  const { code } = store, played = Object.keys(store.days).length;
  try {
    await carryOver();
    const [c, days, meta] = await Promise.all(["cards", "days", "meta"].map((k) => db(k, {}, code)));
    if (code !== store.code) throw new Error("the code changed");
    if (c) await backUp({ cards: c, days, meta }, code).catch(() => {});
    if (code !== store.code) throw new Error("the code changed");
    const took = core.merge(store, { cards: c || {}, days, meta });
    save(); await push();
    state.at = Date.now(); state.failed = false;
    if ((took || Object.keys(store.days).length > played) && (view === "you" || view === "train") && !session) render();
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
  if (!DB || starting || !paths.length) return;
  const { code } = store, sent = Object.fromEntries(paths.map((p) => [p, core.at(store, p).t])), body = JSON.stringify(Object.fromEntries(paths.map((p) => [p, core.at(store, p)])));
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

// ---- Fitting the screen ----
// On an iPhone the keyboard covers the page without resizing it, so the app is pinned to the part that can be seen.
function fit() {
  const v = window.visualViewport; if (v && v.scale > 1.01) return;
  app.style.height = (v ? v.height : innerHeight) + "px"; app.style.top = (v ? v.offsetTop : 0) + "px";
}
(window.visualViewport || window).addEventListener("resize", fit); window.visualViewport?.addEventListener("scroll", fit); fit();
navigator.storage?.persist?.().catch(() => {});
addEventListener("hashchange", route);
// Coming back to an app left open: a new day may have begun.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") { if (view === "you") render(); sync(); }
  else { clearTimeout(pushTimer); push(true).catch(() => {}); }
});
addEventListener("online", () => sync(true));
// Another tab changed the progress: take it, so this one doesn't write over it.
addEventListener("storage", (e) => { if (e.key === KEY && e.newValue) { store = load(); if (view === "you") render(); } });

if (DB && !store.code) store.code = core.newCode();
if (starting && DB) firstSave(); else { starting = null; save(); }
route(); sync(true);

if ("serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    // The pictures are fetched in the background, for use with no signal.
    navigator.serviceWorker.ready.then((r) => r.active.postMessage("pictures"));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }, () => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!had) return; if (session || view === "player" || starting) reloadWhenIdle = true; else location.reload(); });
}
