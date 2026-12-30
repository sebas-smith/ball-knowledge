// The question screen of the Quiz: options, typed answers and matching, over a photo.
import { nextFrom, accepted, shuffle } from "./bank.js";
import { PHOTOS, credit } from "./photos.js";
import { WORLD_CUPS } from "./worldcups.js";
import { PLAYER_PHOTOS, PLAYER_FACES } from "./playermedia.js";
import { badge } from "./badges.js";
import { MANAGERS } from "./managers.js";
import { LEAGUE_PHOTOS } from "./leaguephotos.js";
import { seasonName } from "./leaguequiz.js";
import { FORMATIONS, pitch, move } from "./formations.js";
import { board as tacticsBoard } from "./tacticsboard.js";
import { record } from "./progress.js";

const $ = (id) => document.getElementById(id);
export const TICK = '<svg class="i" style="stroke-width:3.2" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5 9-11"/></svg>';
const flagsOf = (flags = []) => flags.map((f) => `<img class="flag" src="flags/${f}.svg" alt="">`).join("");
const ARROW = '<svg class="i" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const formation = (id) => Object.values(FORMATIONS).flat().find((f) => f.id === id);
const inside = ({ label, flags, ball, club, manager, pitch: diagram }) => diagram ? pitch(formation(diagram)) : manager ? `<img class="mface" src="managers/${manager}.webp" alt=""><span>${label}</span>` : club ? `${badge(club)}<span>${label}</span>` : ball ? `<img class="mball" src="balls/hidden/${ball}.webp" alt="A match ball" data-ball="${ball}">` : `${flags ? `<span class="flags">${flagsOf(flags)}</span>` : ""}<span>${label}</span>`;

let topics, asked, answered, recent, q, item, upcoming, onAnswer = () => {}, onPlayer = () => {}, onSeason = () => {}, onFormation = () => {};
let only; // set for a short list of questions with an end: { from: how many of them were answered before, total, onEnd }
let rest = []; // what is still to come of a set of questions that belong together, such as the four about one legend
export const setOnAnswer = (f) => { onAnswer = f; };
/** What to do when the photo of a legend is pressed: f(id, button). */
export const setOnPlayer = (f) => { onPlayer = f; };
/** What to do when a diagram is pressed: f(button), with the formation in its data. */
export const setOnFormation = (f) => { onFormation = f; };
// Keeps a season such as 2009–10, or a formation such as 4-3-3, on one line
const whole = (text) => text.replace(/\b\d+(?:[-–]\d+)+\b/g, '<span class="nb">$&</span>');
/** What to do when a Premier League season's picture is pressed: f(year, button). */
export const setOnSeason = (f) => { onSeason = f; };

/** Starts the Quiz with these topics from bank.js, or with everything if there are none. */
export function start(chosen) {
  only = null; topics = chosen; asked = {}; answered = 0; recent = []; rest = []; upcoming = null;
  ask();
}

/** Asks just these questions from bank.js or dailyquiz.js, then calls onEnd. from is how many of the total were answered earlier. */
export function startList(questions, total, onEnd) {
  only = { from: total - questions.length, total, onEnd }; answered = 0; recent = []; rest = [...questions]; upcoming = null;
  ask();
}
const count = (now) => only ? `${only.from + answered + (now ? 1 : 0)} of ${only.total}` : `${answered} answered`;

// Decides the question after this one early, so that its photo is already loading
function prepare() {
  item = null;
  if (!rest.length && only) return void (upcoming = null);
  if (!rest.length) rest = [...nextFrom(topics, asked, recent)];
  const next = rest.shift();
  recent.push(next.id); if (recent.length > 10) recent.shift();
  upcoming = { item: next, q: next.make() };
  for (const p of [upcoming.q.before, upcoming.q.after]) if (p) new Image().src = `photos/${p}.webp`;
  if (upcoming.q.player) new Image().src = `players/${upcoming.q.player}.webp`;
  if (upcoming.q.plate) new Image().src = `photos/league-${upcoming.q.plate.season}.webp`;
}

function photo(img, id) {
  img.hidden = !id;
  if (!id) return img.removeAttribute("src");
  img.src = `photos/${id}.webp`;
  img.style.objectPosition = PHOTOS[id][4];
}

// A legend's photo. Until their last question is answered it shows only the face, as the shirt could give an answer away.
function legend(id) {
  const box = $("legend"), img = box.firstElementChild;
  box.hidden = !id;
  if (!id) return img.removeAttribute("src");
  const [left, top, width] = PLAYER_FACES[id];
  box.className = ""; box.disabled = true; box.setAttribute("aria-label", "Photo of the player");
  box.onclick = () => onPlayer(id, box);
  if (img.dataset.id !== id) { img.style.transition = "none"; img.src = `players/${id}.webp`; } // a new face appears at once, without a zoom
  img.dataset.id = id;
  img.style.setProperty("--zoom", 1 / width); img.style.setProperty("--left", -left); img.style.setProperty("--top", -top);
  void img.offsetWidth; img.style.transition = "";
}

// The season's photo above a Premier League question, blurred if it would give the answer away. After the answer it opens the season.
function plate(p, open) {
  const box = $("plate"), id = p && `league-${p.season}`;
  box.hidden = !p;
  if (!p) return box.replaceChildren();
  box.className = open ? "open" : p.hide || ""; box.disabled = !open;
  box.setAttribute("aria-label", open ? `See ${q.crest} in ${seasonName(p.season)}` : p.hide ? "A photo, blurred until you answer" : `A photo of ${q.crest}`);
  box.onclick = () => onSeason(p.season, box);
  if (open) box.insertAdjacentHTML("beforeend", `<span class="corner">${badge(q.crest)}</span><span class="see">See ${seasonName(p.season)}${ARROW}</span>`);
  else box.innerHTML = `<img src="photos/${id}.webp" alt="" draggable="false" style="object-position:${LEAGUE_PHOTOS[id][4]}">`;
}

// The diagram above a Formations question. If it would give the answer away the pitch is empty until answered. A question about how the
// shape changes moves the players there after the answer. Then it opens the formation.
function board(b, open) {
  const box = $("plate"), f = formation(b.id);
  if (!open) {
    box.hidden = false; box.disabled = true; box.className = b.hide ? "empty" : ""; box.innerHTML = pitch(f, false, b.light);
    box.setAttribute("aria-label", b.hide ? "An empty pitch until you answer" : q.text.startsWith("Which formation is") ? "A diagram of a formation" : `A diagram of the ${f.name}`);
    return;
  }
  box.className = "open"; box.disabled = false; box.dataset.formation = b.id;
  box.setAttribute("aria-label", `See the ${f.name}`);
  box.onclick = () => onFormation(box);
  if (b.to) move(box, f, b.to);
  box.insertAdjacentHTML("beforeend", `<span class="see">See${ARROW}</span>`);
}

// The moving board of a match situation. Its spots, if it has any, are pressed to answer.
let moving;
function scene(s) {
  const box = $("scene");
  box.hidden = !s; moving = null;
  if (!s) return box.replaceChildren();
  moving = tacticsBoard(box, s, (i) => { $("as").replaceChildren(...optionButtons()); choose(i); });
}

function ask() {
  if (!upcoming) prepare();
  ({ item, q } = upcoming); upcoming = null;
  $("game").className = `${q.before ? "pic" : ""} ${q.pairs ? "matching" : ""} ${q.ball ? "hasball" : ""} ${q.player ? "haslegend" : ""} ${q.plate || q.board ? "hasplate" : ""} ${q.board ? "hasboard" : ""} ${q.scene ? "hasscene" : ""} ${q.pictures ? "pictures" : ""} ${q.names ? "names" : ""} ${q.crests ? "crests" : ""} ${q.long ? "long" : ""} ${q.wordy ? "wordy" : ""}`;
  photo($("before"), q.before); photo($("after"), q.after);
  $("before").classList.toggle("blur", !!q.blur);
  legend(q.player); plate(q.plate); if (q.board) board(q.board);
  scene(q.scene);
  $("run").textContent = count(true); $("next").textContent = "Next";
  $("bigball").hidden = !q.ball;
  if (q.ball) $("bigball").src = `balls/hidden/${q.ball}.webp`;
  $("q").innerHTML = (q.flagInText ? flagsOf([q.flagInText]) : "") + `<span>${q.lead ? `<small>${q.lead}</small>` : ""}${whole(q.text)}</span>`;
  $("told").innerHTML = ""; $("told").className = "";
  $("next").hidden = true;
  $("as").className = q.pairs ? "pairs" : q.accept ? "typed" : q.before || q.player || q.plate || q.names ? "tiles" : "";
  (q.pairs ? askPairs : q.accept ? askTyped : askOptions)();
  $("screen").scrollTo(0, 0);
  $("q").focus({ preventScroll: true });
}

function askOptions() {
  $("as").replaceChildren(...(q.scene?.spots ? [] : optionButtons())); // spots are pressed on the board instead
}
const optionButtons = () => q.options.map((o, i) => {
  const b = document.createElement("button");
  b.className = "a"; b.innerHTML = inside(o);
  b.onclick = () => choose(i);
  return b;
});
function choose(chosen) {
  const buttons = [...$("as").children], right = q.options.findIndex((o) => o.right);
  buttons.forEach((x) => { x.disabled = true; });
  buttons[right].classList.add("yes"); buttons[right].insertAdjacentHTML("beforeend", TICK);
  if (chosen !== right) buttons[chosen].classList.add("no");
  if (q.scene) explain(buttons, right, chosen);
  finish(chosen === right);
}
// After a match situation: why the right answer is right and yours wasn't, with the others behind a button. The board shows the answer.
function explain(buttons, right, chosen) {
  $("as").className = "whys";
  buttons.forEach((b, i) => {
    const { label, why, letter } = q.options[i];
    b.querySelector("span").innerHTML = `${letter ? `<i class="letter">${letter}</i>` : ""}${label}<small>${why}</small>`;
    b.style.order = i === right ? 0 : i === chosen ? 1 : 3;
    b.hidden = i !== right && i !== chosen;
  });
  const more = document.createElement("button");
  more.className = "plain"; more.style.order = 2; more.textContent = "Why not the others?";
  more.onclick = () => { for (const b of buttons) b.hidden = false; more.hidden = true; };
  $("as").append(more);
  moving.answer(right, chosen);
}

function askTyped() {
  $("as").innerHTML = `<form><input id="typed" aria-label="${q.hint}" placeholder="${q.hint}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" ${q.year ? 'inputmode="numeric" maxlength="4"' : 'autocapitalize="words" maxlength="60"'}>
   <button type="button" class="go" id="check">Check</button><button type="button" class="plain" id="giveup">Show the answer</button></form>`;
  const box = $("typed"), done = (right) => {
    box.blur(); box.disabled = true; box.classList.add(right ? "yes" : "no");
    $("check").hidden = $("giveup").hidden = true; // hidden, not removed, so that the press can still tick
    finish(right);
  };
  const check = () => {
    if (box.disabled) return;
    if (!box.value.trim()) return box.focus();
    done(accepted(box.value, q));
  };
  $("check").onclick = check;
  $("as").firstChild.onsubmit = (e) => { e.preventDefault(); check(); }; // the keyboard's Done key
  $("giveup").onclick = () => { box.hidden = true; done(false); };
}

// Matching: press one on each side. A pair moves to the top together once it is right.
function askPairs() {
  let chosen = [null, null], found = 0, slips = 0;
  const sides = [0, 1].map((side) => {
    const col = document.createElement("div");
    col.append(...shuffle(q.pairs.map((p, i) => i)).map((i, at) => {
      const b = document.createElement("button");
      b.className = "a"; b.innerHTML = inside(q.pairs[i][side]); b.dataset.pair = i; b.style.order = 10 + at;
      b.setAttribute("aria-pressed", "false");
      b.onclick = () => press(b, side);
      return b;
    }));
    return col;
  });
  const set = (side, b) => { chosen[side]?.setAttribute("aria-pressed", "false"); chosen[side] = b; b?.setAttribute("aria-pressed", "true"); };
  function press(b, side) {
    set(side, chosen[side] === b ? null : b);
    const [l, r] = chosen;
    if (!l || !r) return;
    set(0, null); set(1, null);
    if (l.dataset.pair === r.dataset.pair) {
      for (const x of [l, r]) { x.disabled = true; x.classList.add("yes"); x.style.order = found; }
      if (++found === q.pairs.length) finish(!slips, slips);
    } else {
      slips++;
      for (const x of [l, r]) { x.classList.remove("shake"); void x.offsetWidth; x.classList.add("shake"); x.onanimationend = () => x.classList.remove("shake"); }
    }
  }
  $("as").replaceChildren(...sides);
}

function finish(right, slips) {
  record(item.id, right);
  answered++;
  onAnswer();
  // The real photo and the real ball, now that they can't give anything away
  $("game").classList.add("shown");
  if (q.ball) $("bigball").src = `balls/${q.ball}.webp`;
  for (const b of $("as").querySelectorAll("[data-ball]")) b.src = `balls/${b.dataset.ball}.webp`;
  const profile = q.player && !rest.length; // the last one about this player for now
  if (profile) { const box = $("legend"); box.disabled = false; box.className = "open"; box.setAttribute("aria-label", "See the player’s profile"); }
  if (q.plate) plate(q.plate, true);
  if (q.board) board(q.board, true);
  // Matched seasons and formations open too
  for (const b of $("as").querySelectorAll("[data-pair]")) { const { season, formation: shape } = q.pairs[b.dataset.pair][0]; if (shape) b.dataset.formation = shape; if (season || shape) { b.disabled = false; b.removeAttribute("aria-pressed"); b.onclick = () => shape ? onFormation(b) : onSeason(season, b); } }
  $("run").textContent = count();
  const verdict = q.pairs ? (right ? "All matched first time" : `All matched, with ${slips} wrong ${slips === 1 ? "try" : "tries"}`)
    : right ? (q.many ? `Correct: ${q.answer}` : "Correct") : q.scene || q.board && !q.names ? "Not quite" // the right one is a whole sentence, already marked above
    : `The ${q.many ? "answers are" : "answer is"} ${q.answer}`;
  const balls = q.ball ? [q.ball] : [...$("as").querySelectorAll("[data-ball]")].map((b) => +b.dataset.ball);
  const ballCredit = balls.map((y) => { const c = WORLD_CUPS.find(([x]) => x === y); return credit(balls.length > 1 ? c[4] : "Ball photo", c[5], c[6], c[7]); }).join("; ");
  const p = PHOTOS[q.after] || (q.plate && LEAGUE_PHOTOS[`league-${q.plate.season}`]), [by, cc, file] = PLAYER_PHOTOS[q.player] || [];
  $("told").className = right ? "good" : "bad";
  $("told").innerHTML = `<p class="verdict">${q.accept && q.flags?.length ? `<span class="flags">${flagsOf(q.flags)}</span>` : q.accept && q.face ? `<img class="mface" src="managers/${q.face}.webp" alt="">` : ""}<b>${verdict}</b></p>${q.more ? `<p>${whole(q.more)}.</p>` : ""}${p ? `<p class="caption">${p[0]}. ${credit("Photo", p[1], p[2], p[3])}${ballCredit ? `. ${ballCredit}` : ""}.</p>` : ""}${file ? `<p class="caption">${credit("Photo", by, cc, file)}, cropped.</p>` : ""}`;
  prepareLater();
  if (!upcoming) $("next").textContent = "Finish";
  $("next").hidden = false;
  $("next").focus({ preventScroll: true });
  if (!q.scene) $("next").scrollIntoView({ block: "nearest" }); // the board stays in view, as it plays the answer
}
function prepareLater() { const keep = [item, q]; prepare(); [item, q] = keep; }

$("next").onclick = () => only && !upcoming ? only.onEnd() : ask();

/** A topic's bar: green for the questions last answered right, red for those last answered wrong, and empty for the rest. */
export const bar = ({ answered, right, total }) => `<span class="meter" role="img" aria-label="${right} right, ${answered - right} wrong">${[["yes", right], ["no", answered - right]].map(([kind, n]) => n ? `<span class="${kind}" style="width:${n / total * 100}%"></span>` : "").join("")}</span>`;
