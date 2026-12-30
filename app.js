import { WORLD_CUPS, HOSTS } from "./worldcups.js";
import { CHAMPIONS } from "./champions.js";
import { SEASONS } from "./seasons.js";
import { MANAGERS } from "./managers.js";
import { FINALS, HIGHLIGHTS } from "./finals.js";
import { summary, dayKey, answers } from "./progress.js";
import { CATEGORIES, SITUATION_GROUPS, ALL_SITUATIONS, progress } from "./bank.js";
import { PHOTOS, CUP_PHOTOS, credit } from "./photos.js";
import { LAW_PHOTOS } from "./lawphotos.js";
import { LEAGUE_PHOTOS } from "./leaguephotos.js";
import { EXTRA_PHOTOS } from "./extraphotos.js";
import { seasonName } from "./leaguequiz.js";
import { LEGENDS, CHECKED } from "./players.js";
import { LAWS, LAWS_CHECKED } from "./laws.js";
import { FORMATIONS, FLAGS, pitch, move } from "./formations.js";
import { badge } from "./badges.js";
import { PLAYER_PHOTOS, PLAYER_VIDEOS } from "./playermedia.js";
import { playerOfTheDay } from "./daily.js";
import { dailyQuestions } from "./dailyquiz.js";
import * as cloud from "./sync.js";
import { start, startList, setOnAnswer, setOnPlayer, setOnSeason, setOnFormation, bar, TICK } from "./game.js";
import "./haptics.js";

const $ = (id) => document.getElementById(id);
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// The stars and red cards, at the top of home and of the question screen. The one that has just gone up gives a small jump.
const STAR_SHAPE = "M12 2l3 6.600 7.200.8-5.400 4.900 1.500 7.100L12 17.800l-6.300 3.600 1.500-7.100L1.800 9.400 9 8.600z";
let had; // the totals last shown
function drawTally({ stars, reds }) {
  const n = (x) => x.toLocaleString("en-GB");
  for (const t of document.querySelectorAll(".tally")) {
    t.classList.toggle("long", n(stars).length + n(reds).length > 6);
    t.setAttribute("aria-label", `${n(stars)} ${stars === 1 ? "star" : "stars"}, ${n(reds)} red ${reds === 1 ? "card" : "cards"}`);
    t.innerHTML = `<span class="${had && stars > had.stars ? "up" : ""}"><svg viewBox="0 0 24 24"><path fill="#ffd24a" d="${STAR_SHAPE}"/></svg>${n(stars)}</span><span class="${had && reds > had.reds ? "up" : ""}"><svg viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="2.500" fill="#f2453d"/></svg>${n(reds)}</span>`;
  }
  had = { stars, reds };
}

// Home
function draw() {
  const s = summary();
  drawTally(s);
  $("p1").textContent = s.answered.toLocaleString("en-GB");
  $("p2").textContent = s.answered ? Math.round(s.correct / s.answered * 100) + "%" : "–";
  $("days").textContent = $("p3").textContent = s.streak;
  $("fire").classList.toggle("out", !s.streak); // grey until there is a streak
  $("week").innerHTML = DAYS.map((d, i) => `<li class="${i === s.today ? "today" : ""} ${s.week[i] ? "played" : ""}" aria-label="${d}${s.week[i] ? ", played" : ""}">${d[0]}<span>${s.week[i] ? TICK : ""}</span></li>`).join("");
  $("topicprogress").innerHTML = [...CATEGORIES, ALL_SITUATIONS].map((c) => { const p = progress(c); return `<div class="row topicrow"><span>${c.name}</span><b>${p.answered} of ${p.total}</b>${bar(p)}<span class="soft marks"><span><i class="yes"></i>${p.right} right</span><span><i class="no"></i>${p.answered - p.right} wrong</span></span></div>`; }).join("");
  drawTopics(); drawGroups();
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
   <button class="ball" data-name="${ball}" aria-label="Match ball: ${ball}"><img src="balls/${year}.webp" alt="" draggable="false"></button>
   <button class="winner" data-year="${year}" aria-label="Winner: ${winner}. See the final"><img src="flags/${flag}.svg" alt=""><b>${winner}</b></button></li>`).join("");
  $("credits").innerHTML = WORLD_CUPS.map(([year, , , , ball, by, cc, file]) => `<li>${year}, <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}" target="_blank" rel="noopener">${ball}</a>, by ${by}, ${cc ? `<a href="https://creativecommons.org/licenses/${cc}/" target="_blank" rel="noopener">CC ${cc.replace("/", " ").toUpperCase()}</a>` : "public domain"}</li>`).join("");
}

function drawChampions() {
  $("titles").innerHTML = CHAMPIONS.map(([year, club]) => `<li><h2>${seasonName(year)}</h2><button class="champion" data-season="${year}" aria-label="Winner: ${club}. See the season">${badge(club)}<b>${club}</b></button></li>`).join("");
}

// A winning season, opened from the club on the timeline or from a question about it
function openSeason(year, button, screen) {
  const [, club] = CHAMPIONS.find(([y]) => y === year);
  const [id, scorer, goals, players] = SEASONS[year], [manager, by, cc, file] = MANAGERS[id];
  const person = (text, extra = "") => { // a player who is in Players too opens their profile
    const [name, position, note] = text.split(", "), known = everyLegend.find((p) => p.name === name);
    const who = `<span class="who"><b>${name}</b><span class="soft">${position}${note ? ` · ${note}` : ""}</span></span>${extra}`;
    return known ? `<button class="person" data-player="${known.id}">${who}<svg class="i soft" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>` : `<div class="person">${who}</div>`;
  };
  $("st").textContent = seasonName(year);
  $("campaign").innerHTML = `<section class="card clubname">${badge(club)}<h2>${club}</h2></section>
   <section class="card boss"><img src="managers/${id}.webp" alt="${manager}"><div><span class="soft">Manager</span><h2>${manager}</h2></div></section>
   <section class="card part topscorer"><h2>Top Scorer</h2>${person(scorer, `<span class="count"><strong>${goals}</strong><span class="soft">league goals</span></span>`)}</section>
   <section class="card part keyplayers"><h2>Key Players</h2><ul>${players.map((p) => `<li>${person(p)}</li>`).join("")}</ul></section>
   <p class="source">The top scorer is the club’s own. Goals and games are Premier League only. ${credit("Manager photo", by, cc, file)}, cropped.</p>`;
  place = $("screen").scrollTop;
  opened = button; cameFrom = screen;
  $("seasonback").setAttribute("aria-label", screen === "game" ? "Back to your questions" : "Back to Premier League");
  openLearn("season", "st");
}

// The final, opened from the winner on the timeline
let place = 0, opened;
function openFinal(button) {
  const year = +button.dataset.year, [, winner, flag] = WORLD_CUPS.find(([y]) => y === year);
  const [other, otherFlag, score, date, stadium, city, goals, otherGoals, { aet, pens } = {}] = FINALS[year];
  const [video, length] = HIGHLIGHTS[year];
  const team = (name, file) => `<div class="team"><img src="flags/${file}.svg" alt=""><b>${name}</b></div>`;
  const scorers = (list) => `<ul>${list.map((g) => `<li>${g.replace(/ (?=\d)/, " <span>")}</span></li>`).join("")}</ul>`;
  $("ft").textContent = `${year} Final`;
  $("match").innerHTML = `<section class="card score">${team(winner, flag)}<div class="goals"><strong>${score.join("–")}</strong></div>${team(other, otherFlag)}
   ${pens || aet ? `<p>${pens ? `${winner} won ${pens.join("–")} on penalties` : "After extra time"}</p>` : ""}${goals.length + otherGoals.length ? scorers(goals) + scorers(otherGoals) : ""}</section>
   <a class="card watch" href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#cbfa4f"/><path d="M19 14.500v19l16-9.500z" fill="#07160f"/></svg><span><b>Watch Highlights</b><span class="soft">${length} on YouTube</span></span></a>
   <section class="card facts"><div class="row"><span class="soft">Date</span><b>${date}</b></div><div class="row"><span class="soft">Stadium</span><b>${stadium}</b></div><div class="row"><span class="soft">City</span><b>${city}</b></div></section>`;
  place = $("screen").scrollTop;
  opened = button;
  openLearn("final", "ft");
}

// Laws: the subjects, then a page of laws for each
function drawSubjects() {
  $("subjects").innerHTML = LAWS.map((s) => `<button class="card topic" data-subject="${s.id}"><svg class="i mark" viewBox="0 0 24 24" aria-hidden="true"><path d="${s.icon}"/></svg><b>${s.name}</b><svg class="i soft" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join("");
}
function openSubject(button) {
  const { name, laws } = LAWS.find((s) => s.id === button.dataset.subject);
  $("lt").textContent = name;
  $("rules").innerHTML = laws.map(([question, short, more, grey]) => `<section class="card rule"><h2>${question}</h2><p class="short">${short}</p><p>${more}</p>${grey ? `<p class="grey">Grey area</p>` : ""}</section>`).join("")
    + `<p class="source">${laws.some((l) => l[3]) ? "Grey area means the referee has to judge it. " : ""}${LAWS_CHECKED} Some competitions, such as youth and Sunday leagues, change a few of them.</p>`;
  place = $("screen").scrollTop;
  opened = button;
  openLearn("law", "lt");
}

// Formations: a grid of small pitches, then a page about each
function drawFormations() {
  $("shapes").innerHTML = `<p class="card hint">The numbers count the players from defence to attack. The goalkeeper is left out, so they always add up to ten.</p>`
    + Object.entries(FORMATIONS).map(([group, list]) => `<h2>${group}</h2>` + list.map((f) => `<button class="card shape" data-formation="${f.id}">${pitch(f)}<b>${f.name}</b><span class="soft">${f.known}</span></button>`).join("")).join("");
}
// Keeps "4-3-3" and "5–1" from splitting over two lines.
const whole = (html) => html.replace(/>[^<]+/g, (text) => text.replace(/\b\d(?:[-–]\d)+\b/g, `<span class="nb">$&</span>`));
// The diagram's three shapes. Pressing one slides the players there and changes the words beside it.
const TABS = { start: "Starting", attack: "Attacking", defend: "Defending" };
const phase = (f, k) => {
  if (k === "start") return `<h2>${f.known}</h2><p>${f.about}</p>`;
  const [name, what] = f[k];
  return `<h2>${TABS[k]}: ${name || `Still a ${f.name}`}</h2><p>${what}</p>`;
};
function changeShape(button) {
  const f = Object.values(FORMATIONS).flat().find((x) => x.id === opened.dataset.formation), k = button.dataset.shape;
  for (const b of $("tactics").querySelectorAll("[data-shape]")) b.setAttribute("aria-pressed", b === button);
  move($("tactics"), f, k);
  $("phase").innerHTML = whole(phase(f, k));
}
function openFormation(button, screen) {
  const f = Object.values(FORMATIONS).flat().find((x) => x.id === button.dataset.formation);
  const points = (title, kind, list) => `<section class="card part ${kind}"><h2>${title}</h2><ul class="points">${list.map(([point, why]) => `<li><b>${point}</b>${why ? `<span>${why}</span>` : ""}</li>`).join("")}</ul></section>`;
  $("fmt").textContent = f.name;
  $("tactics").innerHTML = whole(`<section class="card board"><div class="tabs">${Object.keys(TABS).map((k, i) => `<button data-shape="${k}" aria-pressed="${!i}">${TABS[k]}</button>`).join("")}</div>${pitch(f, true)}</section>
   <div class="notes"><section class="card part" id="phase" role="status">${phase(f, "start")}</section>
   <section class="card part"><h2><i class="dot"></i>Key Role</h2><p><b>${f.star[0]}.</b> ${f.star[1]}</p></section></div>
   ${points("Strengths", "good", f.good)}${points("Weaknesses", "bad", f.bad)}
   <section class="card part users"><h2>Who Used It</h2><ul>${f.used.map(([team, who, what]) => `<li>${FLAGS[team] ? `<img src="flags/${FLAGS[team]}.svg" alt="">` : badge(team)}<div><b>${team}</b><span class="soft">${who}</span><p>${what}</p></div></li>`).join("")}</ul></section>
   <section class="card part"><h2>What to Know</h2><ul class="know">${f.know.map((k) => `<li>${k}</li>`).join("")}</ul></section>
   <p class="source">Teams change shape during a game, so this is the one each is best known for. The numbers are the usual ones for each position, but teams differ. So do the attacking and defending shapes. Checked on 29 December 2026.</p>`);
  place = $("screen").scrollTop;
  opened = button; cameFrom = screen;
  $("formationback").setAttribute("aria-label", screen === "game" ? "Back to your questions" : "Back to Formations");
  openLearn("formation", "fmt");
}

// Players (Legends at first, hence the names in the code): a grid by position, and a page about each player
const everyLegend = Object.values(LEGENDS).flat();
function drawPlayers() {
  $("squad").innerHTML = Object.entries(LEGENDS).map(([position, players]) => `<h2>${position}</h2>` + players.map((p) => `<button class="card face" data-player="${p.id}"><img src="players/${p.id}.webp" alt="" loading="lazy" draggable="false"><b>${p.name}</b></button>`).join("")).join("");
}
function age(born, on = dayKey()) {
  const [y, m, d] = born.split("-").map(Number), [Y, M, D] = on.split("-").map(Number);
  return Y - y - (M < m || (M === m && D < d) ? 1 : 0);
}
const longDate = (day) => new Date(day + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
// "Hamburg (loan)" or "Antalyaspor, Konyaspor" with a badge before each club
const clubs = (text) => (text.startsWith("Clubs in") ? [text] : text.split(", ")).map((c) => `<span class="club">${badge(c.replace(/ (\(.*|and others)$/, ""))}<span>${c}</span></span>`).join("");
const film = (p) => {
  const [video, length, channel] = PLAYER_VIDEOS[p.id];
  return `${navigator.onLine ? `<iframe src="https://www.youtube.com/embed/${video}?playsinline=1&rel=0" title="${p.name} highlights" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>` : `<p>The video needs an internet connection.</p>`}
    <p class="soft">${length}, by ${channel}. <a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener">Open in YouTube</a></p>`;
};
let cameFrom; // the screen a player, a season or a formation was opened from: Learn, or a question
function openPlayer(id, button, screen) {
  const p = everyLegend.find((x) => x.id === id), [by, cc, file] = PLAYER_PHOTOS[p.id];
  const row = (label, value) => `<div class="row"><span class="soft">${label}</span><b>${value}</b></div>`;
  const list = (title, items) => items.length ? `<section class="card part"><h2>${title}</h2>${items.join("")}</section>` : "";
  $("pn").textContent = p.name;
  $("profile").innerHTML = `<img class="portrait" src="players/${p.id}.webp" alt="${p.name}">
   <section class="card facts">${row("Age", p.died ? `Died in ${p.died.slice(0, 4)}, aged ${age(p.born, p.died)}` : age(p.born))}${row("Born", longDate(p.born))}${row("Position", p.position)}
    ${row("Country", `${p.flag ? `<img src="flags/${p.flag}.svg" alt="">` : ""}${p.country}`)}${row(p.active ? "Club" : "Best known at", clubs(p.club))}${row("Height", p.height.toFixed(2) + " m")}
    ${p.caps ? row(`For ${p.country}`, `${p.caps[0]} games${p.caps.length > 1 ? `, ${p.caps[1]} ${p.caps[1] === 1 ? "goal" : "goals"}` : ""}`) : ""}</section>
   <section class="card part"><h2>Best Attributes</h2><ul class="chips">${p.best.map((b) => `<li>${b}</li>`).join("")}</ul></section>
   <section class="card part"><h2>What to Know</h2><ul class="know">${p.know.map((k) => `<li>${k}</li>`).join("")}</ul></section>
   <section class="card part film"><h2>Highlights</h2>${film(p)}</section>
   ${list("Career", p.career.map((c) => { const at = c.indexOf(" "); return `<div class="row"><span class="soft">${c.slice(0, at)}</span><b>${clubs(c.slice(at + 1))}</b></div>`; }))}
   ${list("Trophies and Awards", p.won.map((w) => { const at = w.lastIndexOf(" "); return `<div class="row"><span>${w.slice(0, at)}</span><b>${w.slice(at + 1)}</b></div>`; }))}
   <p class="source">Checked on ${CHECKED}. ${credit("Photo", by, cc, file)}, cropped.</p>`;
  place = $("screen").scrollTop;
  opened = button; cameFrom = screen;
  $("playerback").setAttribute("aria-label", { game: "Back to your questions", today: "Back to Daily Highlights", season: `Back to ${$("st").textContent}` }[screen] || "Back to Players");
  openLearn("player", "pn");
}

// Press and hold a host flag to see the country's name, or a ball to see what it is called. Scrolling or letting go puts it away.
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
$("screen").addEventListener("scroll", () => $("game").classList.toggle("scrolled", $("screen").scrollTop > 4), { passive: true }); // darkens behind the pinned bar
$("cups").addEventListener("contextmenu", (e) => { if (e.target.closest("[data-name]")) e.preventDefault(); });
$("cups").addEventListener("focusin", (e) => { if (e.target.matches("[data-name]:focus-visible")) showName(e.target); });
$("cups").addEventListener("focusout", hideName);

// Daily Highlights: the player of the day on the home screen, then their video and a way to their profile
let todays;
function drawDaily() {
  const p = everyLegend.find((x) => x.id === playerOfTheDay(everyLegend, dayKey()));
  $("dailyphoto").src = `players/${p.id}.webp`;
  $("dailyname").textContent = p.name;
  return p;
}
// The questions about the player: those answered today are skipped until all are done, and then the card shows the score
const answeredToday = (q) => { const a = answers()[q.id]; return a && dayKey(new Date(a[1])) === dayKey(); };
function drawTodayQuiz() {
  const all = dailyQuestions(todays.id), done = all.filter(answeredToday), right = done.filter((q) => answers()[q.id][0]).length;
  $("todayquizname").textContent = `${todays.name} Quiz`;
  $("todayscore").textContent = done.length === all.length ? `${right} of ${all.length} right today` : done.length ? `${done.length} of ${all.length} answered` : `${all.length} questions`;
  $("todaygo").textContent = done.length === all.length ? "Play again" : done.length ? "Carry on" : "Play";
}
function playToday() {
  const all = dailyQuestions(todays.id), left = all.filter((q) => !answeredToday(q));
  $("todayfilm").innerHTML = ""; // so the video stops
  playedFrom = $("todayquiz"); place = $("screen").scrollTop;
  show("game"); startList(left.length ? left : all, all.length, () => $("quit").onclick());
}
function drawFilm() { $("todayfilm").innerHTML = film(todays); }
function openToday() {
  todays = drawDaily();
  $("todayphoto").src = `players/${todays.id}.webp`;
  $("todayname").textContent = todays.name;
  $("todayabout").textContent = `${todays.position}, ${todays.country}`;
  drawFilm(); drawTodayQuiz();
  openLearn("today", "tdt");
}

function openLearn(id, title) { show(id); $(title).focus({ preventScroll: true }); }

// Playing, and the topics chosen in the filter: none chosen means everything. They are kept on this device.
const TOPICS = "ballknowledge.topics.v1";
let chosen = [];
try { chosen = CATEGORIES.map((c) => c.id).filter((id) => JSON.parse(localStorage.getItem(TOPICS)).includes(id)); } catch {}
function drawTopics() {
  $("choices").innerHTML = `<button class="choice" data-topic="" aria-pressed="${!chosen.length}"><b>All Topics</b><i class="check">${TICK}</i></button>` + CATEGORIES.map((c) => {
    const p = progress(c);
    return `<button class="choice" data-topic="${c.id}" aria-pressed="${chosen.includes(c.id)}"><img src="icons/${c.icon}.svg" alt=""><span class="grow"><b>${c.name}</b><span class="soft">${p.answered} of ${p.total} answered</span></span><i class="check">${TICK}</i></button>`;
  }).join("");
  drawPicked();
}
function drawPicked() {
  for (const b of $("choices").children) b.setAttribute("aria-pressed", b.dataset.topic ? chosen.includes(b.dataset.topic) : !chosen.length);
  $("playing").textContent = CATEGORIES.filter((c) => chosen.includes(c.id)).map((c) => c.name).join(", ") || "All Topics";
  $("picked").hidden = !chosen.length; $("picked").textContent = chosen.length;
  $("filter").setAttribute("aria-label", `Choose topics. Now: ${$("playing").textContent}`);
}
$("choices").onclick = (e) => {
  const id = e.target.closest("[data-topic]")?.dataset.topic;
  if (id === undefined) return;
  chosen = !id ? [] : chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id];
  try { localStorage.setItem(TOPICS, JSON.stringify(chosen)); } catch {}
  drawPicked(); // not redrawn, as a button taken away while it is pressed gives no tick
};
let playedFrom; // the button that started the questions, which the cross goes back to
function play() { playedFrom = $("start"); show("game"); start(CATEGORIES.filter((c) => chosen.includes(c.id))); }

// Match Situations: play every group, or one of them
function drawGroups() {
  $("groups").innerHTML = SITUATION_GROUPS.map((g) => {
    const p = progress(g);
    return `<button class="card topic" data-group="${g.id}"><svg class="i mark" viewBox="0 0 24 24" aria-hidden="true"><path d="${g.icon}"/></svg><span class="grow"><b>${g.name}</b><span class="soft">${p.answered} of ${p.total} answered</span></span><svg class="i soft" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
  }).join("");
}
function playSituations(button, groups) {
  playedFrom = button.dataset.group ? `[data-group="${button.dataset.group}"]` : button; // the groups are redrawn after each answer
  place = $("screen").scrollTop;
  show("game"); start(groups);
}
setOnAnswer(() => { draw(); cloud.syncSoon(); });

function drawCredits() {
  $("homecredits").innerHTML = `<li>${credit(...LAW_PHOTOS["law-clear-chance"])}</li>`;
  $("photocredits").innerHTML = Object.entries(CUP_PHOTOS).reverse().map(([, [what, by, cc, file]]) => `<li>${credit(what, by, cc, file)}</li>`).join("");
  $("lawcredits").innerHTML = Object.values(LAW_PHOTOS).map(([what, by, cc, file]) => `<li>${credit(what, by, cc, file)}</li>`).join("");
  $("leaguecredits").innerHTML = Object.values(LEAGUE_PHOTOS).map(([what, by, cc, file]) => `<li>${credit(what, by, cc, file)}</li>`).join("");
  $("extracredits").innerHTML = Object.values(EXTRA_PHOTOS).map(([what, by, cc, file]) => `<li>${credit(what, by, cc, file)}</li>`).join("");
  $("playercredits").innerHTML = everyLegend.map((p) => `<li>${credit(p.name, ...PLAYER_PHOTOS[p.id])}</li>`).join("");
  $("managercredits").innerHTML = Object.values(MANAGERS).map((m) => `<li>${credit(...m)}</li>`).join("");
  $("ballcredits").innerHTML = WORLD_CUPS.map(([year, , , , ball, by, cc, file]) => `<li>${year}, ${credit(ball, by, cc, file)}</li>`).join("");
}

// Sync
let said = ""; // the outcome of the last press, shown until the next sync finishes
function drawSync() {
  const { at, failed } = cloud.status;
  $("syncstatus").textContent = said || (!cloud.connected() ? "Not connected yet. This device keeps its own progress."
    : failed ? "Couldn't sync just now. Your answers are safe on this device and it will try again."
    : at ? `Synced at ${new Date(at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}` : "Syncing…");
}
cloud.setOnChange(() => { draw(); drawSync(); });
$("copylink").onclick = async () => {
  cloud.create();
  try { await navigator.clipboard.writeText(cloud.link()); said = "Link copied. Now paste it on your other device."; }
  catch { $("joinlink").value = cloud.link(); $("joinlink").select(); said = "Couldn't copy it for you. The link is in the box above, ready to copy."; }
  drawSync();
  await cloud.sync();
  if (cloud.status.failed) { said = ""; drawSync(); }
};
$("joinform").onsubmit = async (e) => {
  e.preventDefault();
  const code = cloud.codeIn($("joinlink").value);
  $("joinlink").blur();
  if (!code) { said = "That isn't a sync link. Copy it again on your other device."; return drawSync(); }
  said = ""; $("joinlink").value = "";
  const done = cloud.join(code);
  drawSync();
  await done;
  if (!cloud.status.failed) { said = "Connected. Both devices now share your progress."; drawSync(); }
};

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

$("start").onclick = play;
$("filter").onclick = () => openPanel("topicfilter", $("filter"));
$("playtopics").onclick = () => { closePanel(); play(); };
$("quit").onclick = () => {
  const home = playedFrom === $("start"), today = playedFrom === $("todayquiz");
  if (today) { drawFilm(); drawTodayQuiz(); }
  show(home ? "home" : today ? "today" : "situations");
  if (!home) $("screen").scrollTo(0, place);
  (typeof playedFrom === "string" ? document.querySelector(playedFrom) : playedFrom).focus({ preventScroll: true });
};
// Settings, and the two screens opened from it
$("menu").onclick = () => openLearn("settings", "sgt");
$("settingsback").onclick = () => { show("home"); $("menu").focus({ preventScroll: true }); };
function openSync() { said = ""; place = $("screen").scrollTop; openLearn("sync", "syt"); drawSync(); }
$("syncrow").onclick = () => { openSync(); cloud.sync(); };
function backToSettings(row) { show("settings"); $("screen").scrollTo(0, place); $(row).focus({ preventScroll: true }); }
$("syncback").onclick = () => backToSettings("syncrow");
$("daily").onclick = openToday;
$("todayplayer").onclick = () => { $("todayfilm").innerHTML = ""; openPlayer(todays.id, $("todayplayer"), "today"); }; // emptied so the video stops
$("todayquiz").onclick = playToday;
$("todayback").onclick = () => { $("todayfilm").innerHTML = ""; show("home"); $("daily").focus({ preventScroll: true }); };
$("learn").onclick = () => openLearn("topics", "tt");
$("scenes").onclick = () => openLearn("situations", "mst");
$("allsituations").onclick = () => playSituations($("allsituations"), SITUATION_GROUPS);
$("groups").onclick = (e) => { const b = e.target.closest("[data-group]"); if (b) playSituations(b, SITUATION_GROUPS.filter((g) => g.id === b.dataset.group)); };
$("situationsback").onclick = () => { show("home"); $("scenes").focus({ preventScroll: true }); };
$("topicsback").onclick = () => { show("home"); $("learn").focus({ preventScroll: true }); };
$("cupsopen").onclick = () => { if (!$("cups").children.length) drawWinners(); openLearn("winners", "wt"); };
$("cups").addEventListener("click", (e) => { const b = e.target.closest("[data-year]"); if (b) openFinal(b); });
$("finalback").onclick = () => { show("winners"); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true }); };
$("lawsopen").onclick = () => { if (!$("subjects").children.length) drawSubjects(); openLearn("laws", "lst"); };
$("subjects").onclick = (e) => { const b = e.target.closest("[data-subject]"); if (b) openSubject(b); };
$("lawback").onclick = () => { show("laws"); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true }); };
$("lawsback").onclick = () => { show("topics"); $("lawsopen").focus({ preventScroll: true }); };
$("formationsopen").onclick = () => { if (!$("shapes").children.length) drawFormations(); openLearn("formations", "fst"); };
$("shapes").onclick = (e) => { const b = e.target.closest("[data-formation]"); if (b) openFormation(b, "formations"); };
setOnFormation((button) => openFormation(button, "game"));
$("tactics").onclick = (e) => { const b = e.target.closest("[data-shape]"); if (b) changeShape(b); };
$("formationback").onclick = () => { show(cameFrom); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true }); };
$("formationsback").onclick = () => { show("topics"); $("formationsopen").focus({ preventScroll: true }); };
$("leagueopen").onclick = () => { if (!$("titles").children.length) drawChampions(); openLearn("champions", "cht"); };
$("titles").onclick = (e) => { const b = e.target.closest("[data-season]"); if (b) openSeason(+b.dataset.season, b, "champions"); };
setOnSeason((year, button) => openSeason(year, button, "game"));
let season; // where the season page itself goes back to, kept while one of its players is open
$("campaign").onclick = (e) => { const b = e.target.closest("[data-player]"); if (b) { season = [place, opened, cameFrom]; openPlayer(b.dataset.player, b, "season"); } };
$("seasonback").onclick = () => { show(cameFrom); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true }); };
$("championsback").onclick = () => { show("topics"); $("leagueopen").focus({ preventScroll: true }); };
$("playersopen").onclick = () => { drawPlayers(); openLearn("players", "plt"); };
$("squad").onclick = (e) => { const b = e.target.closest("[data-player]"); if (b) openPlayer(b.dataset.player, b, "players"); };
setOnPlayer((id, button) => openPlayer(id, button, "game"));
$("playerback").onclick = () => { $("profile").innerHTML = ""; if (cameFrom === "today") drawFilm(); show(cameFrom); $("screen").scrollTo(0, place); opened.focus({ preventScroll: true });
  if (cameFrom === "season") [place, opened, cameFrom] = season; }; // emptied so the video stops
$("playersback").onclick = () => { show("topics"); $("playersopen").focus({ preventScroll: true }); };
$("winnersback").onclick = () => { show("topics"); $("cupsopen").focus({ preventScroll: true }); };
$("creditsrow").onclick = () => { place = $("screen").scrollTop; drawCredits(); openLearn("creditscreen", "ct"); };
$("creditsback").onclick = () => backToSettings("creditsrow");
for (const b of document.querySelectorAll("[data-x]")) b.onclick = closePanel;
$("scrim").onclick = closePanel;
addEventListener("keydown", (e) => { if (e.key === "Escape" && from) closePanel(); });

// An app left open overnight shows the new day when it is looked at again, and a second tab's answers show here.
let shown = dayKey();
document.addEventListener("visibilitychange", () => { if (!document.hidden && shown !== dayKey()) { shown = dayKey(); draw(); drawDaily(); } });
addEventListener("storage", draw);
draw();
drawDaily();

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
  // Fetches the quiz photos in the background, so that they show offline too.
  navigator.serviceWorker.ready.then((reg) => setTimeout(() => reg.active?.postMessage({ photos: [...Object.keys(PHOTOS).map((p) => `photos/${p}.webp`), ...Object.keys(PLAYER_PHOTOS).map((p) => `players/${p}.webp`), ...Object.keys(MANAGERS).map((m) => `managers/${m}.webp`)] }), 4000));
}

// A sync link opened in the browser: fill it in, and let the person press Connect.
if (cloud.codeIn(location.hash)) {
  const url = location.href;
  history.replaceState(null, "", location.pathname);
  openSync();
  $("joinlink").value = url;
}
cloud.sync();
