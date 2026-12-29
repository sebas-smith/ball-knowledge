import { QUESTIONS } from "./questions.js";
import { WORLD_CUPS, HOSTS } from "./worldcups.js";
import { FINALS, HIGHLIGHTS } from "./finals.js";
import { record, summary, dayKey } from "./progress.js";

const $ = (id) => document.getElementById(id);
const TICK = '<svg class="i" style="stroke-width:3.2" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>';
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Home
function draw() {
  const s = summary();
  $("total").textContent = $("p1").textContent = s.answered.toLocaleString("en-GB");
  $("p2").textContent = s.answered ? Math.round(s.correct / s.answered * 100) + "%" : "–";
  $("days").textContent = $("p3").textContent = s.streak;
  $("week").innerHTML = DAYS.map((d, i) => `<li class="${i === s.today ? "today" : ""} ${s.week[i] ? "done" : ""}" aria-label="${d}${s.week[i] ? ", played" : ""}">${d[0]}<span>${s.week[i] ? TICK : ""}</span></li>`).join("");
}

let updated = false; // a new version is ready and loads on the next visit to the home screen
function show(id) {
  if (id === "home" && updated) return location.reload();
  for (const m of document.querySelectorAll("main")) m.hidden = m.id !== id;
  $("screen").scrollTo(0, 0);
}

// Learn
function drawWinners() {
  $("cups").innerHTML = WORLD_CUPS.map(([year, winner, flag, hosts, ball]) => `<li>
   <div class="when"><h2>${year}</h2><div class="hosts">${hosts.split(" ").map((h) => `<button data-name="${year === 1974 ? "West Germany" : HOSTS[h]}" aria-label="Host: ${year === 1974 ? "West Germany" : HOSTS[h]}"><img src="flags/${h}.svg" alt="" draggable="false"></button>`).join("")}</div></div>
   <img class="ball" src="balls/${year}.webp" alt="Match ball: ${ball}">
   <button class="winner" data-year="${year}" aria-label="Winner: ${winner}. See the ${year === 1950 ? "deciding match" : "final"}"><img src="flags/${flag}.svg" alt=""><b>${winner}</b></button></li>`).join("");
  $("credits").innerHTML = WORLD_CUPS.map(([year, , , , ball, by, cc, file]) => `<li>${year}, <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${ball}</a>, by ${by}, ${cc ? `<a href="https://creativecommons.org/licenses/${cc}/" target="_blank" rel="noopener">CC ${cc.replace("/", " ").toUpperCase()}</a>` : "public domain"}</li>`).join("");
}

// The final, opened from the winner on the timeline
let place = 0, opened;
function openFinal(button) {
  const year = +button.dataset.year, [, winner, flag] = WORLD_CUPS.find(([y]) => y === year);
  const [other, otherFlag, score, date, stadium, city, goals, otherGoals, { aet, pens, note } = {}] = FINALS[year];
  const [video, length] = HIGHLIGHTS[year];
  const team = (name, file) => `<div class="team"><img src="flags/${file}.svg" alt=""><b>${name}</b></div>`;
  const scorers = (list) => `<ul>${list.map((g) => `<li>${g.replace(/ (?=\d)/, " <span>")}</span></li>`).join("")}</ul>`;
  $("ft").textContent = year === 1950 ? "1950 Deciding Match" : `${year} Final`;
  $("match").innerHTML = `<section class="card score">${team(winner, flag)}<div class="goals"><strong>${score.join("–")}</strong></div>${team(other, otherFlag)}
   ${pens || aet ? `<p>${pens ? `${winner} won ${pens.join("–")} on penalties` : "After extra time"}</p>` : ""}${goals.length + otherGoals.length ? scorers(goals) + scorers(otherGoals) : ""}</section>
   ${note ? `<p class="soft note">${note}</p>` : ""}
   <a class="card watch" href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#cbfa4f"/><path d="M19 14.500v19l16-9.500z" fill="#07160f"/></svg><span><b>Watch Highlights</b><span class="soft">${length} on YouTube</span></span></a>
   <section class="card facts"><div class="row"><span class="soft">Date</span><b>${date}</b></div><div class="row"><span class="soft">Stadium</span><b>${stadium}</b></div><div class="row"><span class="soft">City</span><b>${city}</b></div></section>`;
  place = $("screen").scrollTop;
  opened = button;
  openLearn("final", "ft");
}

// Press and hold a host flag to see the country's name. Scrolling or letting go puts it away.
let hold;
function showName(flag) {
  const tip = $("tip"), app = $("app").getBoundingClientRect(), f = flag.firstChild.getBoundingClientRect();
  tip.textContent = flag.dataset.name;
  tip.hidden = false;
  const middle = f.left + f.width / 2 - app.left, w = tip.offsetWidth;
  const left = Math.max(8, Math.min(middle - w / 2, app.width - w - 8));
  tip.style.left = left + "px";
  tip.style.top = f.top - app.top - tip.offsetHeight - 12 + "px";
  tip.style.setProperty("--point", middle - left + "px");
}
function hideName() { clearTimeout(hold); $("tip").hidden = true; }
$("cups").addEventListener("pointerdown", (e) => {
  const flag = e.target.closest("[data-name]");
  hideName();
  if (flag) hold = setTimeout(showName, 200, flag);
});
for (const t of ["pointerup", "pointercancel", "blur"]) addEventListener(t, hideName);
$("screen").addEventListener("scroll", hideName, { passive: true });
$("cups").addEventListener("contextmenu", (e) => { if (e.target.closest("[data-name]")) e.preventDefault(); });
$("cups").addEventListener("focusin", (e) => { if (e.target.matches("[data-name]:focus-visible")) showName(e.target); });
$("cups").addEventListener("focusout", hideName);

function openLearn(id, title) { show(id); $(title).focus({ preventScroll: true }); }

// Unlimited play: goes through the questions in a new order each time, for ever
let deck = [], last, run = 0;
function ask() {
  if (!deck.length) { deck = shuffle(QUESTIONS); if (deck.at(-1) === last) deck.reverse(); }
  const [text, right, ...wrong] = last = deck.pop();
  $("q").textContent = text;
  $("next").style.visibility = "hidden";
  $("run").textContent = `${run} answered this session`;
  $("as").replaceChildren(...shuffle([right, ...wrong]).map((t) => {
    const b = document.createElement("button");
    b.className = "a"; b.textContent = t;
    b.onclick = () => answer(b, right);
    return b;
  }));
  $("screen").scrollTo(0, 0);
  $("q").focus({ preventScroll: true });
}

function answer(b, right) {
  const correct = b.textContent === right;
  for (const x of $("as").children) {
    x.disabled = true;
    if (x.textContent === right) { x.classList.add("yes"); x.insertAdjacentHTML("beforeend", TICK); }
  }
  if (!correct) b.classList.add("no");
  record(correct);
  run++;
  $("run").textContent = `${run} answered this session`;
  draw();
  $("next").style.visibility = "";
  $("next").focus({ preventScroll: true });
}

// Panels
let from;
function openPanel(id, button) {
  for (const d of document.querySelectorAll("dialog")) d.close();
  from = button;
  $(id).show();
  $("scrim").hidden = false;
  $("screen").inert = true;
}
function closePanel() {
  for (const d of document.querySelectorAll("dialog")) d.close();
  $("scrim").hidden = true;
  $("screen").inert = false;
  from?.focus({ preventScroll: true });
  from = null;
}

$("start").onclick = () => { run = 0; show("game"); ask(); };
$("next").onclick = ask;
$("quit").onclick = () => { show("home"); $("start").focus({ preventScroll: true }); };
$("menu").onclick = () => openPanel("sheet", $("menu"));
$("syncrow").onclick = () => openPanel("sync", $("menu"));
$("daily").onclick = () => openPanel("hl", $("daily"));
$("learn").onclick = () => openLearn("topics", "tt");
$("topicsback").onclick = () => { show("home"); $("learn").focus({ preventScroll: true }); };
$("cupsopen").onclick = () => { if (!$("cups").children.length) drawWinners(); openLearn("winners", "wt"); };
$("cups").addEventListener("click", (e) => { const b = e.target.closest("[data-year]"); if (b) openFinal(b); });
$("finalback").onclick = () => { show("winners"); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true }); };
$("winnersback").onclick = () => { show("topics"); $("cupsopen").focus({ preventScroll: true }); };
$("quiz").onclick = () => { $("st").textContent = "Quiz"; openPanel("soon", $("quiz")); };
for (const b of document.querySelectorAll("[data-x]")) b.onclick = closePanel;
$("scrim").onclick = closePanel;
addEventListener("keydown", (e) => { if (e.key === "Escape" && from) closePanel(); });

// An app left open overnight shows the new day when it is looked at again, and a second tab's answers show here.
let shown = dayKey();
document.addEventListener("visibilitychange", () => { if (!document.hidden && shown !== dayKey()) { shown = dayKey(); draw(); } });
addEventListener("storage", draw);
draw();

if ("serviceWorker" in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  // A new version takes over: load it, but only from the home screen, never in the middle of something.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!had) return;
    if ($("home").hidden) updated = true; else location.reload();
  });
}
