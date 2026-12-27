// The tactics boards: match situations, which play themselves out after the answer, and formations. The pitch is drawn to
// scale, 100 wide and 154 long (68 m by 105 m), with our own goal at the bottom. Everything here is our own text, not a user's.
import tactics from "./data/tactics.js";
const { scenes, list: shapes } = tactics;
export const shapeOf = (id) => shapes.find((f) => f.id === id);
const svg = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstChild; };
const PITCH = (() => {
  const half = (flip) => `<g ${flip ? 'transform="matrix(1 0 0 -1 0 154)"' : ""}><path d="M20.4 154v-24.200h59.200V154M36.5 154v-8.100h27V154M39.3 129.800a13.450 13.450 0 0 1 21.4 0M44.6 154v3.5h10.800V154M0 152.5a1.5 1.5 0 0 1 1.5 1.5M100 152.5a1.5 1.5 0 0 0-1.5 1.5"/></g>`;
  let stripes = ""; for (let y = -11; y < 176; y += 22) stripes += `<rect class="b-stripe" x="-60" y="${y}" width="220" height="11"/>`;
  return `<rect class="b-grass" x="-60" y="-30" width="220" height="220"/>${stripes}<g class="b-line"><path d="M0 0h100v154H0zM0 77h100"/><circle cx="50" cy="77" r="13.450"/>${half(false)}${half(true)}</g><circle class="b-dot" cx="50" cy="77" r="0.9"/><circle class="b-dot" cx="50" cy="137.8" r="0.8"/><circle class="b-dot" cx="50" cy="16.2" r="0.8"/>`;
})();
const counter = (cls, [x, y], label = "", r = 3.7, who = "") => `<g class="mv ${cls}"${who && ` data-w="${who}"`} style="transform:translate(${x}px,${y}px)"><circle r="${r}"/>${label ? `<text class="board-text">${label}</text>` : ""}</g>`;

export function sceneBoard(id, fill = "meet") {
  const s = scenes[id], [, bx, by] = s.p.ball;
  const men = Object.entries(s.p).filter(([k]) => k !== "ball").map(([k, [side, x, y, label]]) => counter(side, [x, y], label, side === "you" ? 4.6 : 3.4, k)).join("");
  return svg(`<svg viewBox="${s.view.join(" ")}" preserveAspectRatio="xMidYMid ${fill}" role="img" aria-label="${s.alt}">${PITCH}<g class="trails"></g>${men}<g data-w="ball" style="transform:translate(${bx}px,${by}px)"><circle class="b-ball" r="1.9"/></g></svg>`);
}
// Plays what happens next: who moves, along which points (two is a line, three a curve), when and for how long.
let playing = 0;
export function playScene(board, id) {
  const s = scenes[id], run = ++playing, put = (w, [x, y]) => { board.querySelector(`[data-w="${w}"]`).style.transform = `translate(${x}px,${y}px)`; };
  const at = (p, t) => (p[2] ? [0, 1].map((i) => (1 - t) ** 2 * p[0][i] + 2 * t * (1 - t) * p[1][i] + t * t * p[2][i]) : [0, 1].map((i) => p[0][i] + (p[1][i] - p[0][i]) * t));
  for (const [k, v] of Object.entries(s.p)) put(k, [v[1], v[2]]);
  board.querySelector(".trails").innerHTML = s.play.map(([w, p]) => `<path class="trail${w === "ball" ? " b" : ""}" d="M${p[0]}${p[2] ? `Q${p[1]} ${p[2]}` : `L${p[1]}`}"/>`).join("");
  const end = Math.max(...s.play.map((m) => m[2] + m[3])), still = matchMedia("(prefers-reduced-motion: reduce)").matches, t0 = performance.now();
  const step = (now) => {
    if (run !== playing || !board.isConnected) return;
    const t = still ? end : now - t0;
    for (const [w, p, from, long] of s.play) if (t >= from) { const u = Math.min(1, (t - from) / long); put(w, at(p, u * u * (3 - 2 * u))); }
    if (t < end) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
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
