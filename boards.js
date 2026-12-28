// The tactics boards: match situations, which play themselves out after the answer, and formations. The pitch is drawn to
// scale, 100 wide and 154 long (68 m by 105 m), with our own goal at the bottom. Everything here is our own text, not a user's.
import tactics from "./data/tactics.js";
const { scenes, list: shapes } = tactics;
export const positions = Object.entries(tactics.positions);
export const shapeOf = (id) => shapes.find((f) => f.id === id);
const svg = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstChild; };
const PITCH = (() => {
  const half = (flip) => `<g ${flip ? 'transform="matrix(1 0 0 -1 0 154)"' : ""}><path d="M20.4 154v-24.200h59.200V154M36.5 154v-8.100h27V154M39.3 129.800a13.450 13.450 0 0 1 21.4 0M44.6 154v3.5h10.800V154M0 152.5a1.5 1.5 0 0 1 1.5 1.5M100 152.5a1.5 1.5 0 0 0-1.5 1.5"/></g>`;
  let stripes = ""; for (let y = -11; y < 176; y += 22) stripes += `<rect class="b-stripe" x="-60" y="${y}" width="220" height="11"/>`;
  return `<rect class="b-grass" x="-60" y="-30" width="220" height="220"/>${stripes}<g class="b-line"><path d="M0 0h100v154H0zM0 77h100"/><circle cx="50" cy="77" r="13.450"/>${half(false)}${half(true)}</g><circle class="b-dot" cx="50" cy="77" r="0.9"/><circle class="b-dot" cx="50" cy="137.8" r="0.8"/><circle class="b-dot" cx="50" cy="16.2" r="0.8"/>`;
})();
const counter = (cls, [x, y], label = "", r = 3.7, who = "") => `<g class="mv ${cls}"${who && ` data-w="${who}"`} style="transform:translate(${x}px,${y}px)"><circle r="${r}"/>${label ? `<text class="board-text">${label}</text>` : ""}</g>`;

// Our team is white and the opponents red. "You" is one of ours, with a ring. They stand where they were a second before.
export function sceneBoard(id, fill = "meet", { start = "p" } = {}) {
  const s = scenes[id], at = (k, x, y) => (start === "from" && s.from[k]) || [x, y];
  const men = Object.entries(s.p).filter(([k]) => k !== "ball").map(([k, [side, x, y, label]]) => { const [px, py] = at(k, x, y); return `<g class="mv ${side}" data-w="${k}" style="transform:translate(${px}px,${py}px)">${side === "you" ? '<circle class="pulse" r="4.6"/>' : ""}<circle class="body" r="${side === "you" ? 4.4 : 3.5}"/><text class="board-text${label.length > 2 ? " small" : ""}">${label}</text></g>`; }).join("");
  const [bx, by] = at("ball", s.p.ball[1], s.p.ball[2]), head = (n) => `<marker id="tip-${n}" viewBox="0 0 6 6" refX="4.5" refY="3" markerWidth="4.5" markerHeight="4.5" orient="auto"><path class="tip ${n}" d="M0 0l6 3-6 3z"/></marker>`;
  return svg(`<svg class="scene" viewBox="${s.view.join(" ")}" preserveAspectRatio="xMidYMid ${fill}" role="img" aria-label="${s.alt}"><defs>${["us", "them", "ball"].map(head).join("")}</defs>${PITCH}<g class="space"></g><g class="trails"></g>${men}<g data-w="ball" style="transform:translate(${bx}px,${by}px)"><ellipse class="b-shade" rx="1.9" ry="1.3"/><circle class="b-ball" r="1.9"/></g><g class="burst"></g></svg>`);
}
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const put = (board, w, [x, y], air = 0) => {
  const g = board.querySelector(`[data-w="${w}"]`); g.style.transform = `translate(${x}px,${y}px)`;
  if (w === "ball") g.lastChild.style.transform = air ? `translateY(${-air * 5}px) scale(${1 + air * 0.7})` : "";   // in the air: bigger, and away from its shadow
};
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], soft = (u) => u * u * (3 - 2 * u);
let playing = 0;
// One thing at a time: `frame` is called with the time that has passed until it says it is done.
function run(board, frame, end) {
  const mine = ++playing, t0 = performance.now(), quick = still();
  const step = (now) => { if (mine !== playing || !board.isConnected) return; const t = quick ? end : Math.max(0, now - t0); frame(Math.min(t, end)); if (t < end) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
// The last second before the question: everybody arrives where the decision is made, and stops.
export function leadIn(board, id) {
  const s = scenes[id], list = Object.entries(s.from), wait = 350, long = 1300;
  run(board, (t) => { const u = Math.min(1, Math.max(0, t - wait) / long); for (const [k, from] of list) put(board, k, mix(from, [s.p[k][1], s.p[k][2]], soft(u))); }, wait + long);
}
// Plays what happens next: who moves, along which points (two is a line, three a curve), when and for how long. The lines are
// drawn as they go, and the space it was about lights up. Returns how long it takes.
export function playScene(board, id, slow = 1) {
  const s = scenes[id], at = (p, t) => (p[2] ? mix(mix(p[0], p[1], t), mix(p[1], p[2], t), t) : mix(p[0], p[1], t));
  for (const [k, v] of Object.entries(s.p)) put(board, k, [v[1], v[2]]);
  board.querySelector(".space").innerHTML = s.zone ? `<ellipse class="zone" cx="${s.zone[0]}" cy="${s.zone[1]}" rx="${s.zone[2]}" ry="${s.zone[3]}"/>` : "";
  board.querySelector(".burst").innerHTML = "";
  // A pass is quick at first and slows down. A ball that goes with somebody, for just as long, moves as that player does.
  const moves = s.play.map(([w, p, from, long, how]) => ({ w, p, from, long, air: how === "air", pass: w === "ball" && !s.play.some((m) => m[0] !== "ball" && m[2] === from && m[3] === long && m[1][0].every((v, i) => Math.abs(v - p[0][i]) < 5)) }));
  const trails = board.querySelector(".trails"); trails.innerHTML = moves.map(({ w }) => { const side = w === "ball" ? "ball" : s.p[w][0] === "them" ? "them" : "us"; return `<path class="trail ${side}" marker-end="url(#tip-${side})"/>`; }).join("");
  const end = Math.max(...moves.map((m) => m.from + m.long)), last = moves.filter((m) => m.w === "ball").at(-1)?.p.at(-1), scored = last && (last[1] < 0 || last[1] > 154) && last[0] > 43 && last[0] < 57;
  run(board, (now) => {
    const t = now / slow;
    moves.forEach((m, i) => {
      if (t < m.from) return;
      const u = Math.min(1, (t - m.from) / m.long), e = m.pass ? 1 - (1 - u) ** 1.7 : soft(u), here = at(m.p, e);
      put(board, m.w, here, m.air ? Math.sin(Math.PI * e) : 0);
      if (e > 0.04) trails.children[i].setAttribute("d", `M${m.p[0]}${m.p[2] ? `Q${mix(m.p[0], m.p[1], e)} ${here}` : `L${here}`}`);
    });
    if (scored && t >= end && !board.querySelector(".burst").firstChild) board.querySelector(".burst").innerHTML = `<circle cx="${last[0]}" cy="${last[1]}" r="3"/>`;
  }, end * slow);
  return end * slow;
}

// A formation, from the places in tools/content/formations.mjs (0 to 100 both ways).
//   names    each one's position on the counter        view    the part of the pitch shown
const spot = ([x, y]) => [x, 6 + y * 1.5];
export function shapeBoard(f, phase, { names = false, r = 4.7, view = "-3 -3 106 162", label = f.n } = {}) {
  return svg(`<svg viewBox="${view}" role="img" aria-label="${label}, keeper at the bottom. From the back: ${lines(f[phase])}.">${PITCH}${f[phase].map((p, i) => counter("us", spot(p), names ? f.who[i] : "", r)).join("")}</svg>`);
}
export const moveShape = (board, f, phase) => board.querySelectorAll(".mv").forEach((m, i) => { const [x, y] = spot(f[phase][i]); m.style.transform = `translate(${x}px,${y}px)`; });
export const pickOut = (board, who) => board.querySelectorAll(".mv").forEach((m, i) => { m.classList.toggle("you", who.includes(i)); m.classList.toggle("us", !who.includes(i)); });
// How many stand in each line, for anyone who can't see the board: players within a short step of each other are one line.
function lines(spots) {
  const ys = spots.slice(1).map((p) => p[1]).sort((a, b) => b - a), out = [];
  let from = Infinity; for (const y of ys) { if (from - y > 9) { out.push(0); from = y; } out[out.length - 1]++; }
  return out.join(", ");
}
