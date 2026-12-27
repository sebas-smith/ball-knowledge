// The page: Today, the session, Look up, Progress and Settings. The rules live in core.js.
import * as core from "./core.js";
import { DB as REAL_DB } from "./config.js";
const { cards, decks, byId } = core;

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
function el(tag, cls, ...kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const k of kids.flat(2)) if (k != null && k !== false && k !== "") e.append(k);
  return e;
}
function button(cls, text, press) { const b = el("button", cls, text); b.type = "button"; b.onclick = press; return b; }
function link(cls, text, href) { const a = el("a", cls, text); a.href = href; return a; }
function icon(path) { const t = document.createElement("template"); t.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`; return t.content.firstChild; }
const TICK = "M5 12.5l4.5 4.5L19 7.5", CROSS = "M6 6l12 12M18 6L6 18", LEFT = "M15 5l-7 7 7 7";
const plural = (n, one, many = one + "s") => `${n} ${n === 1 ? one : many}`;
const deckOf = (c) => decks.find((d) => d.id === c.d);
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
const VIEWS = { today: viewToday, learn: viewLearn, library: viewLibrary, progress: viewProgress, settings: viewSettings };
function route() {
  // A sync link opened here: take the code from it, and the code out of the address.
  if (location.hash.startsWith("#sync=")) { const code = core.readCode(location.hash); history.replaceState(null, "", location.pathname + location.search + "#today"); if (code) useCode(code); }
  const [v, a = ""] = location.hash.slice(1).split("/");
  view = VIEWS[v] ? v : "today"; arg = a;
  session = view === "learn" ? session || { ahead: false, last: null, cur: null, done: 0 } : null;
  if (reloadWhenIdle && view !== "learn") { location.reload(); return; }
  if ($("detail").open) $("detail").close();
  render(); scrollTo(0, 0);
}
function render() {
  document.body.classList.toggle("learning", view === "learn");
  for (const a of $("nav").children) { const on = a.hash === "#" + view; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); }
  $("main").replaceChildren(...VIEWS[view]().filter(Boolean));
  const f = $("main").querySelector("[data-focus]");
  if (f && (f.tagName === "INPUT" || byKeys)) f.focus({ preventScroll: true });
}
let byKeys = false;
addEventListener("keydown", () => { byKeys = true; }, true);
addEventListener("pointerdown", () => { byKeys = false; }, true);

// ---- Today ----
function viewToday() {
  const now = Date.now(), q = core.today(store, now), day = store.days[core.dayKey(now)], started = Object.keys(store.cards).length > 0;
  const hero = el("section", "pitch hero");
  if (q.left) {
    const old = q.learning.length + q.reviews.length;
    hero.append(el("p", "eyebrow", day?.n ? "Still to play today" : "Today"), el("p", "count", String(q.left)),
      el("p", "lede", [old && plural(old, "review"), q.fresh.length && plural(q.fresh.length, "new question")].filter(Boolean).join(" and ")),
      link("btn go", day?.n ? "Carry on" : "Kick off", "#learn"));
  } else if (q.later.length) {
    hero.append(el("p", "eyebrow", "Today"), el("p", "count word", "Nearly there"),
      el("p", "lede", `${plural(q.later.length, "question")} from today ${q.later.length === 1 ? "comes" : "come"} back in ${span(q.later[0][1] - now)}.`), link("btn go", "Finish them now", "#learn"));
  } else {
    hero.append(el("p", "eyebrow", "Today"), el("p", "count word", "Full time"),
      el("p", "lede", day?.n ? `${day.c} of ${day.n} right today. The next ones are ready tomorrow.` : "Nothing is due today."),
      cards.some((c) => !store.cards[c.id] && !store.meta.off.includes(c.d)) && button("btn", "Play 5 more new ones", () => {
        const k = core.dayKey(now), d = store.days[k] || { n: 0, c: 0, x: 0 };
        const met = Object.values(store.cards).filter((r) => core.dayKey(r.f) === k).length;
        // From where today stands, so five more really are five, even if the pace was lowered since.
        store.days[k] = { ...d, x: Math.max(d.x || 0, met - store.meta.newPerDay) + 5, t: now }; store.dirty[`days/${k}`] = 1; save(); pushSoon();
        if (core.today(store, now).left) location.hash = "#learn"; else toast("The rest open up tomorrow, once their partner questions have stuck.");
      }));
  }
  const out = [hero, week(now)];
  if (!started) out.push(el("section", "stack", el("h2", null, "How it works"),
    el("p", "quiet", "You get about ten new questions a day, plus the old ones you are about to forget. Get one right and it stays away longer each time. Miss one and it is back within minutes."),
    el("p", "quiet", "At first you pick from four answers. Once you know a fact, you type it.")));
  else out.push(installHint());
  out.push(el("section", null, el("div", "decks", decks.filter((d) => !store.meta.off.includes(d.id)).map((d) => deckRow(d, now)))));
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
function deckRow(d, now) {
  const s = core.summary(store, now, d.id);
  return link("deck", [el("b", null, d.n), el("span", null, `${s.young + s.solid} of ${s.total} known`), bar(s)], "#library/" + d.id);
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
    const id = core.pick(store, now, session.ahead, session.last);
    if (!id) return viewRest(now);
    const card = byId.get(id);
    session.cur = { id, card, fresh: !store.cards[id], type: core.typed(store, card), phase: "ask" };
    if (!session.cur.type) session.cur.opts = core.choices(card);
  }
  const cur = session.cur, q = core.today(store, now), done = cur.phase === "done";
  return [topBar(q.left + q.later.length), el("div", "play " + cur.phase, stage(cur, now), !cur.type && options(cur), done ? footDone(cur) : footAsk(cur))];
}
function topBar(left) {
  const close = link("closex", icon(CROSS), "#today"), fill = el("i"), all = session.done + left;
  close.setAttribute("aria-label", "Stop for now");
  fill.style.width = (all ? (session.done / all) * 100 : 100) + "%";
  const n = el("span", "leftn", left ? String(left) : ""); n.setAttribute("aria-label", `${left} left`);
  return el("div", "bartop", close, el("div", "meter", fill), n);
}
function stage(cur, now) {
  const c = cur.card, done = cur.phase === "done", mid = el("div", "mid");
  let head = el("p", "eyebrow", cur.fresh ? `New · ${deckOf(c).n}` : deckOf(c).n);
  if (done) {
    const r = store.cards[cur.id], back = r.s === 2 ? `next in ${span(r.d - now)}` : "back in 10 minutes";
    head = el("p", "eyebrow verdict " + (cur.ok ? "good" : cur.fresh ? "new" : "bad"), cur.ok ? icon(TICK) : el("i", "rc"),
      cur.ok ? "Correct" : cur.fresh ? "One to learn" : "Not this time", el("small", null, back));
    head.setAttribute("role", "status");
  }
  if (c.big) mid.append(el("p", "ques", c.q.replace(/: .*/, "?")), el("h1", "bigword" + (done ? " word" : ""), c.big));
  else mid.append(el("h1", "ques" + (c.q.length > 75 ? " long" : ""), c.q));
  if (done && cur.type) {
    mid.append(el("p", "bigword", c.a));
    if (!cur.ok && (cur.other || cur.text)) mid.append(el("p", "said", `You said ${cur.other || cur.text}`));
    if (cur.ok && cur.spelt) mid.append(el("p", "said", "Close enough: check the spelling"));
  }
  if (done && c.x) mid.append(el("p", "fact", c.x));
  return el("div", "pitch stage", head, mid);
}
function options(cur) {
  const long = cur.opts.some((o) => o.length > 34);
  return el("div", "opts", cur.opts.map((o) => {
    const right = o === cur.card.a, b = button("opt" + (long ? " longer" : ""), o, () => mark(cur, right, { chose: o }));
    if (cur.phase === "done") {
      b.disabled = true;
      if (right) { b.classList.add("right"); b.append(icon(TICK)); b.setAttribute("aria-label", `${o}: the right answer`); }
      else if (o === cur.chose) { b.classList.add("wrong"); b.append(icon(CROSS)); b.setAttribute("aria-label", `${o}: your answer, wrong`); }
    }
    return b;
  }));
}
function footAsk(cur) {
  if (!cur.type) return el("div", "foot", button("btn", "Don't know", () => mark(cur, false, {})));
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
  // A right pick can be luck, and a typed miss can be a fair answer: one tap puts either straight.
  const fix = (label, ok) => el("div", "pair", button("btn", label, () => {
    core.undo(store, cur.id, cur.before);
    Object.assign(cur, { ok, other: undefined, spelt: false, text: ok ? "" : cur.text, before: core.answer(store, cur.id, ok, cur.at) });
    // Stamped now: the first marking may already be in the database, and only a later one replaces it.
    store.cards[cur.id].t = store.days[core.dayKey(cur.at)].t = Date.now();
    save(); pushSoon(); render();
  }), next);
  if (cur.ok && !cur.type) return el("div", "foot", fix("Lucky guess", false));
  if (!cur.ok && cur.type && cur.text) return el("div", "foot", fix("I was right", true));
  return el("div", "foot", next);
}
function mark(cur, ok, extra) {
  const now = Date.now();
  Object.assign(cur, extra, { ok, phase: "done", at: now, before: core.answer(store, cur.id, ok, now) });
  session.done++;
  if (!ok) navigator.vibrate?.(40);
  save(); pushSoon(); render();
}
function viewRest(now) {
  const q = core.today(store, now), day = store.days[core.dayKey(now)];
  const screen = (title, text, foot) => [topBar(q.later.length), el("div", "play ask", el("div", "pitch stage", el("div", "mid", el("h1", "bigword", title), el("p", "fact", text))), el("div", "foot", foot))];
  if (q.later.length) {
    const go = button("btn go", "Finish now", () => { session.ahead = true; render(); }); go.dataset.focus = "";
    return screen("Half-time", `${plural(q.later.length, "question")} you met or missed ${q.later.length === 1 ? "comes" : "come"} back in ${span(q.later[0][1] - now)}. A short gap helps them stick, but you can do them now.`,
      el("div", "pair", link("btn", "Later", "#today"), go));
  }
  const go = link("btn go", "Done", "#today"), n = core.streak(store, now); go.dataset.focus = "";
  return screen("Full time", day?.n ? `${day.c} of ${day.n} right today. ${n > 1 ? `That is ${n} days in a row. ` : ""}The next ones are ready tomorrow.` : "Nothing is due today.", go);
}
// On a keyboard, 1 to 4 pick an answer.
addEventListener("keydown", (e) => {
  const cur = session?.cur;
  if (!cur || cur.phase !== "ask" || cur.type || e.ctrlKey || e.metaKey || e.altKey) return;
  if (+e.key >= 1 && +e.key <= cur.opts.length) { e.preventDefault(); $("main").querySelectorAll(".opt")[+e.key - 1].click(); }
});

// ---- Look up ----
let find = "";
const rowOf = (c) => { const b = button("rowb", [el("span", null, c.q), el("b", null, c.a), el("i", "dot " + core.standing(store.cards[c.id]))], () => showCard(c)); return b; };
function viewLibrary() {
  const now = Date.now(), deck = decks.find((d) => d.id === arg);
  if (deck) {
    const list = cards.filter((c) => c.d === deck.id && !/^t_.*_w$/.test(c.id)).sort((a, b) => kind(a).localeCompare(kind(b)) || (yearOf(b) - yearOf(a)));
    return [link("back", [icon(LEFT), "All topics"], "#library"), el("h2", null, deck.n), el("section", null, bar(core.summary(store, now, deck.id), true)), el("section", null, el("div", "rows", list.map(rowOf)))];
  }
  const input = el("input"), out = el("section");
  Object.assign(input, { type: "search", placeholder: "Search every question", value: find, autocomplete: "off" }); input.setAttribute("aria-label", "Search every question");
  const fill = () => {
    const q = core.norm(find).split(" ").filter(Boolean);
    if (!q.length) { out.replaceChildren(el("div", "decks", decks.map((d) => deckRow(d, now)))); return; }
    const hits = cards.filter((c) => !/^t_.*_w$/.test(c.id)).filter((c) => { const t = core.norm(`${c.q} ${c.a} ${c.x || ""}`); return q.every((w) => t.includes(w)); });
    out.replaceChildren(hits.length ? el("div", "rows", hits.slice(0, 60).map(rowOf)) : el("p", "quiet", "Nothing matches that."));
  };
  input.oninput = () => { find = input.value; fill(); };
  fill();
  return [input, out];
}
const kind = (c) => (/_\d{4}/.test(c.id) ? c.id.replace(/\d{4}/, "") : "zz"), yearOf = (c) => +(/_(\d{4})/.exec(c.id)?.[1] || 0);
function showCard(c) {
  const d = $("detail"), r = store.cards[c.id], close = button("btn", "Close", () => d.close());
  d.replaceChildren(el("div", "sheet", el("p", "eyebrow", c.q), el("p", "a", c.a), c.x && el("p", null, c.x),
    el("p", "quiet", !r ? "Not met yet." : r.s === 2 ? `Answered ${plural(r.r, "time")}. ${r.d <= Date.now() ? "Due now." : `Next in ${span(r.d - Date.now())}.`}` : "Learning now."), close));
  d.showModal();
}
$("detail").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

// ---- Progress ----
function viewProgress() {
  const now = Date.now(), s = core.summary(store, now), n = core.streak(store, now), end = core.dayEnd(now), wk = Array(7).fill(0);
  const tile = (b, t) => el("div", "tile", el("b", null, b), el("span", null, t));
  for (const [id, r] of Object.entries(store.cards)) {
    if (!byId.has(id) || store.meta.off.includes(byId.get(id).d)) continue;
    const i = Math.max(0, Math.ceil((r.d - end) / 86400e3)); if (i < 7) wk[i]++;
  }
  const top = Math.max(1, ...wk), KINDS = [["solid", "Solid: three weeks or more between reviews"], ["young", "Known"], ["learning", "Learning"], ["none", "Not met yet"]];
  const hard = Object.entries(store.cards).filter(([id, r]) => byId.has(id) && r.l >= 2).sort((a, b) => b[1].l - a[1].l).slice(0, 10);
  return [
    el("section", "tiles", tile(String(n), n === 1 ? "day in a row" : "days in a row"), tile(String(s.young + s.solid), `of ${s.total} known`), tile(s.recall == null ? "–" : Math.round(s.recall * 100) + "%", "you'd get right now")),
    el("section", "stack", el("h2", null, "Everything"), bar(s, true), el("div", "key", KINDS.flatMap(([k, t]) => [el("i", "dot " + k), el("span", null, t), el("b", null, String(s[k]))]))),
    el("section", "stack", el("h2", null, "Reviews coming up"), wk.map((v, i) => {
      const f = el("i"); f.style.width = (v / top) * 100 + "%"; if (!v) f.style.visibility = "hidden";
      return el("div", "dayrow", el("span", null, i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Date(core.daysFrom(now - 4 * 3600e3, i)).toLocaleDateString("en-GB", { weekday: "long" })), f, el("b", null, String(v)));
    }), el("p", "quiet", "New questions come on top.")),
    hard.length && el("section", null, el("h2", null, "The ones that keep slipping"), el("div", "rows", hard.map(([id]) => rowOf(byId.get(id))))),
  ];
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
  for (const [v, t] of [["mix", "Pick, then type"], ["tap", "Always pick"], ["type", "Always type"]]) { const b = button(store.meta.how === v ? "on" : "", t, () => { setMeta({ how: v }); render(); }); b.setAttribute("aria-pressed", store.meta.how === v); how.append(b); }
  const topics = decks.map((d) => {
    const i = el("input"); i.type = "checkbox"; i.checked = !store.meta.off.includes(d.id);
    i.onchange = () => {
      const off = i.checked ? store.meta.off.filter((x) => x !== d.id) : [...store.meta.off, d.id];
      if (off.length === decks.length) { i.checked = true; toast("Keep at least one topic on."); return; }
      setMeta({ off });
    };
    return el("label", "switch", d.n, i);
  });
  const file = el("input"); Object.assign(file, { type: "file", accept: "application/json,.json", hidden: true });
  file.onchange = async () => {
    try { const n = core.merge(store, JSON.parse(await file.files[0].text())); save(); render(); sync(true); toast(n ? `Brought in ${plural(n, "newer record")}.` : "Nothing in that file was newer."); }
    catch { toast("That file isn't a Ball Knowledge backup."); }
  };
  return [
    el("section", "stack", el("div", "field", lab, pace), el("p", "quiet", left ? `At this pace you will have met all the remaining ${left} in about ${plural(Math.ceil(left / store.meta.newPerDay), "day")}. Every new question adds reviews later, so raise it only if the days feel short.` : "You have met every question.")),
    el("section", "stack", el("h2", null, "How you answer"), how, el("p", "quiet", "Typing is harder and teaches more. A few questions are always picked, because their answers are too long to type.")),
    el("section", null, el("h2", null, "Topics"), topics),
    DB && syncBox(),
    el("section", "stack", el("h2", null, "Backups"), DB && el("p", "quiet", "The database keeps a copy from each of the last seven days you played."), DB && backupBox(),
      el("p", "quiet", DB ? "You can also keep a file of your own." : "Progress here is only on this device. You can keep a copy as a file."),
      el("div", "pair", button("btn", "Save a file", exportFile), button("btn", "Load a file", () => file.click())), file),
    el("section", "stack", el("h2", null, TEST ? "You are in test mode" : "Test mode"), el("p", "quiet", "A separate, throwaway copy with 50 new questions a day, for trying things out."),
      button("btn", TEST ? "Leave test mode" : "Open test mode", () => { location.href = location.pathname + (TEST ? "" : "?test"); })),
    el("section", "stack", el("h2", null, "Start again"), sure && DB && el("p", "quiet", "This erases your progress here and in the database, backups too, and gives this device a new sync link."), sure
      ? el("div", "pair", button("btn", "Keep it", () => { sure = false; render(); }), button("btn danger", "Erase it all", eraseAll))
      : button("btn", TEST ? "Erase test progress" : "Erase my progress", () => { sure = true; render(); })),
    el("section", "stack", el("h2", null, "About"), el("p", "quiet", "Reviews are timed by FSRS-6, the same method Anki offers, aiming for 9 in 10 remembered. Results are up to date to 27 December 2026.")),
  ];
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
    if (took && view !== "learn" && !$("detail").open && document.activeElement?.tagName !== "INPUT") render();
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
addEventListener("storage", (e) => { if (e.key === KEY) { store = load(); if (view !== "learn") render(); } });
route();
sync(true);

if ("serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update().catch(() => {}); });
  }, () => {});
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (!had) return; if (view === "learn") reloadWhenIdle = true; else location.reload(); });
}
