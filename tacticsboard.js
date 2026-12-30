// The moving tactics board in Match Situations. A situation (see situations.js) is drawn in metres: the pitch is 68 wide and 105 long,
// we are lime and attack upwards, and they are red. Its moves are written as text:
//   "7 50 20"   number 7 goes there (theirs start with r: "r4 30 18")      "9 @"      number 9 goes and gets the ball
//   "7>9"       a pass to 9, wherever 9 gets to in that step               "7>50 10"  a pass or shot to a spot    "^" instead of ">" is in the air
// ";" joins moves made together, "|" starts the next step, and "." is a short wait. A player with the ball takes it along.
const VIEWS = { a: [-3, -3.500, 74], m: [-3, 25, 74], d: [-3, 53.500, 74], b: [9, -3.500, 50], k: [9, 71.300, 50], g: [19, 86.300, 30] };
export const SHAPE = 74 / 55; // how wide the board is for its height
const R = 2.100, LOB = 19, PASS = 23, RUN = 8;
const view = (v) => { const [x, y, w] = VIEWS[v]; return { x, y, w, h: w / SHAPE }; };
const PITCH = `<g fill="none" stroke="#bfe0cd" stroke-opacity=".42" stroke-width=".32"><path d="M0 0h68v105H0zM0 52.500h68M13.840 0v16.500h40.320V0M24.840 0v5.500h18.320V0M13.840 105V88.500h40.320V105M24.840 105v-5.500h18.320v5.500M26.700 16.500a9.150 9.150 0 0 0 14.600 0M26.700 88.500a9.150 9.150 0 0 1 14.600 0M0 1a1 1 0 0 0 1-1M67 0a1 1 0 0 0 1 1M0 104a1 1 0 0 1 1 1M67 105a1 1 0 0 1 1-1"/><circle cx="34" cy="52.500" r="9.150"/></g>
  <g fill="#bfe0cd" fill-opacity=".5"><circle cx="34" cy="11" r=".4"/><circle cx="34" cy="94" r=".4"/><circle cx="34" cy="52.500" r=".4"/></g><path d="M30.340 0v-2h7.320v2M30.340 105v2h7.320v-2" fill="#f5faf6" fill-opacity=".14" stroke="#f5faf6" stroke-width=".45"/>`;

const spot = (text) => text.trim().split(/\s+/).map(Number);
// A whole team at once: "=att 50 -4" puts everyone in a 4-3-3 with the ball, its midfield at 50 metres and 4 metres to the left. "=442" and "=433" are
// teams without the ball. Players named after it stand where they are told instead. The rest move a little with the ball, as real teams do.
// Each is [number, metres across, metres in front of the midfield].
const TEAMS = {
  att: [[1, 34, -45], [2, 60, -12], [3, 8, -12], [4, 43, -21], [5, 25, -21], [6, 34, -8], [8, 44, 2], [10, 24, 3], [7, 60, 15], [11, 8, 15], [9, 34, 19]],
  442: [[1, 34, -34], [2, 54, -12], [3, 14, -12], [4, 40, -13], [5, 28, -13], [7, 54, 1], [8, 39, 0], [6, 29, 0], [11, 14, 1], [9, 29, 11], [10, 39, 11]],
  433: [[1, 34, -34], [2, 54, -12], [3, 14, -12], [4, 40, -13], [5, 28, -13], [6, 34, -4], [8, 43, 1], [10, 25, 1], [7, 55, 8], [11, 13, 8], [9, 34, 13]],
};
function side(text, r) {
  const men = new Map();
  for (const p of text.split(",").map((x) => x.trim().split(/\s+/))) {
    if (p[0][0] !== "=") { men.set(p[0], { at: [+p[1], +p[2]] }); continue; }
    for (const [n, x, ahead] of TEAMS[p[0].slice(1)]) {
      const y = +p[1] + (r ? ahead : -ahead);
      men.set(r + n, { at: [Math.min(66, Math.max(2, (r ? 68 - x : x) + +(p[2] || 0))), Math.min(102.500, Math.max(2.500, y))], drifts: true });
    }
  }
  return [...men];
}
const people = (s) => [...side(s.us, ""), ...side(s.them, "r")];

/** Works out where everyone is at any moment. { keys, where(who, t), ballAt(t), introEnd, end } */
export function plan(s) {
  // The ball sits in front of whoever has it, or behind if they have their back to goal
  const feet = (who, [x, y]) => [x, y + (who[0] === "r" ? 2.700 : -2.700) * (s.back === who ? -1 : 1)];
  const men = new Map(people(s).map(([k, m]) => [k, { ...m, parts: [] }]));
  let holder = men.has(s.ball) ? s.ball : null, ball = holder ? feet(holder, men.get(holder).at) : spot(s.ball), t = 0;
  const flights = [], passes = [], lines = []; // the ball's own movements, for drawing and for checking
  const start = { holder, ball };
  const run = (text, answer) => {
    for (const step of text ? text.split("|") : []) {
      const moves = step.split(";").map((m) => m.trim()).filter(Boolean), runs = [];
      let pass, take, longest = .45;
      if (moves[0] === ".") { t += .6; continue; }
      for (const m of moves) {
        const kick = /^(r?\d+)?\s*([>^])\s*(.+)$/.exec(m), go = /^(r?\d+)\s+(.+)$/.exec(m);
        if (kick) pass = { from: kick[1], air: kick[2] === "^", to: kick[3] };
        else if (go && men.has(go[1])) {
          const to = go[2] === "@" ? [ball[0], 2 * ball[1] - feet(go[1], ball)[1]] : spot(go[2]); // so that the ball ends at their feet
          if (go[2] === "@") take = go[1];
          runs.push([go[1], to]);
        } else throw new Error(`${s.id}: can't read "${m}"`);
      }
      for (const [k, to] of runs) longest = Math.max(longest, Math.hypot(to[0] - men.get(k).at[0], to[1] - men.get(k).at[1]) / RUN * .8);
      if (pass && pass.from && pass.from !== holder) throw new Error(`${s.id}: ${pass.from} hasn't got the ball in "${step}"`);
      const before = new Map([...men].map(([k, m]) => [k, m.at]));
      for (const [k, to] of runs) men.get(k).next = to;
      let target;
      if (pass) {
        const who = pass.to.trim();
        target = men.has(who) ? feet(who, men.get(who).next || men.get(who).at) : spot(who);
        longest = Math.max(longest, Math.hypot(target[0] - ball[0], target[1] - ball[1]) / (pass.air ? LOB : PASS));
        passes.push({ by: holder, to: men.has(who) ? who : null, before, ball, step, answer });
      }
      const t1 = t + Math.min(longest, 2.400);
      // Everyone else shifts with the ball, the team without it more
      const taker = pass && men.has(pass.to.trim()) ? pass.to.trim() : take || holder, went = target || (holder && men.get(holder).next ? feet(holder, men.get(holder).next) : ball), theirs = taker?.[0] === "r";
      for (const [k, m] of men) if (m.drifts && !m.next && k !== taker && k !== holder && !/^r?1$/.test(k)) {
        const much = (k[0] === "r") === theirs ? .08 : .2, to = [m.at[0] + (went[0] - ball[0]) * much, m.at[1] + (went[1] - ball[1]) * much * .7];
        m.parts.push({ t0: t, t1, from: m.at, to }); m.at = to;
      }
      for (const [k, to] of runs) { const m = men.get(k); m.parts.push({ t0: t, t1, from: m.at, to, answer }); if (Math.hypot(to[0] - m.at[0], to[1] - m.at[1]) > 1) lines.push({ kind: k[0] === "r" ? "theirs" : "ours", t0: t, t1, from: m.at, to }); m.at = to; delete m.next; }
      if (pass) {
        const who = pass.to.trim();
        flights.push({ t0: t, t1, from: ball, to: target, air: pass.air, by: pass.from, then: men.has(who) ? who : null });
        lines.push({ kind: "pass", t0: t, t1, from: ball, to: target });
        holder = men.has(who) ? who : null; ball = target;
      } else if (take) { flights.push({ t0: t1, t1, from: ball, to: ball, then: take }); holder = take; }
      if (holder) ball = feet(holder, men.get(holder).at);
      t = t1;
    }
  };
  run(s.intro); const introEnd = t;
  if (s.show) { t += .5; run(s.show, true); }
  const ease = (p) => p < .5 ? 2 * p * p : 1 - 2 * (1 - p) ** 2, between = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  const part = (at, x) => x.t1 > x.t0 ? Math.min(1, Math.max(0, (at - x.t0) / (x.t1 - x.t0))) : 1;
  const starts = new Map(people(s).map(([k, m]) => [k, m.at]));
  const where = (k, at) => { let p = starts.get(k); for (const x of men.get(k).parts) { if (at < x.t0) break; p = between(x.from, x.to, ease(part(at, x))); } return p; };
  const ballAt = (at) => {
    let who = start.holder, p = start.ball;
    for (const f of flights) {
      if (at < f.t0) break;
      const done = part(at, f);
      if (done < 1) return [...between(f.from, f.to, 1 - (1 - done) ** 1.400), f.air ? Math.sin(Math.PI * done) : 0];
      who = f.then; p = f.to;
    }
    if (who) p = feet(who, where(who, at));
    return [...p, 0];
  };
  return { keys: [...men.keys()], where, ballAt, lines, passes, flights, introEnd, end: t, ease, part, between };
}

const REPLAY = '<svg class="i" style="stroke-width:2.4" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 12a7.500 7.500 0 1 0 2.400-5.500M4 3.500v4.500h4.500"/></svg>';
const still = matchMedia("(prefers-reduced-motion:reduce)");
let frame; // only one board moves at a time

/** Draws a situation in box and starts it. onSpot(i, button) is called when one of its spots is pressed. */
export function board(box, s, onSpot) {
  cancelAnimationFrame(frame);
  const p = plan(s), v = view(s.view), name = (k) => k.replace("r", "");
  const small = v.w < 60 ? .82 : 1, r = R * small; // players look bigger on a closer view, so are drawn smaller
  box.innerHTML = `<svg viewBox="${v.x} ${v.y} ${v.w} ${v.h}" role="img" aria-label="${s.alt || "A tactics board showing the situation. We are lime and they are red."}"><rect x="-20" y="-20" width="110" height="150" fill="#073a29"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="-20" y="${i * 21}" width="110" height="10.500" fill="#0a4430"/>`).join("")}${PITCH}<g class="trails"></g>
   ${p.keys.map((k) => `<g class="piece ${k[0] === "r" ? "them" : "us"} ${k === "1" || k === "r1" ? "keeper" : ""} ${k === s.you ? "you" : ""}"><circle r="${r}"/><text y="${r * .43}" font-size="${r * 1.220}">${name(k)}</text>${k === s.you ? `<text class="tag" y="${r * 2.200}" font-size="${r * 1.150}">You</text>` : ""}</g>`).join("")}<circle class="football" r="${.95 * small}"/></svg><button class="round replay" aria-label="Play it again">${REPLAY}</button>`;
  const svg = box.firstChild, pieces = [...svg.querySelectorAll(".piece")], football = svg.querySelector(".football"), trails = svg.querySelector(".trails");
  let answered = false;
  const f = (n) => n.toFixed(2);
  function draw(t) {
    p.keys.forEach((k, i) => { const [x, y] = p.where(k, t); pieces[i].setAttribute("transform", `translate(${f(x)} ${f(y)})`); });
    const [bx, by, up] = p.ballAt(t);
    football.setAttribute("transform", `translate(${f(bx)} ${f(by)}) scale(${f(1 + up * .9)})`);
    const from = answered && t > p.introEnd ? p.introEnd : 0; // the answer's lines start clean
    trails.innerHTML = p.lines.filter((l) => l.t0 < t && l.t0 >= from).map((l) => { const at = p.part(t, l), [x, y] = p.between(l.from, l.to, l.kind === "pass" ? 1 - (1 - at) ** 1.400 : p.ease(at)); return `<path class="${l.kind}" d="M${f(l.from[0])} ${f(l.from[1])}L${f(x)} ${f(y)}"/>`; }).join("");
  }
  function play(from, to, byHand) {
    cancelAnimationFrame(frame);
    if (still.matches && !byHand) return draw(to);
    let t = from, last;
    draw(from);
    const tick = (time) => {
      if (!box.isConnected || !box.contains(svg)) return;
      if (box.offsetParent) t += Math.min(.05, last ? (time - last) / 1000 : 0); // waits while another screen is open
      last = time;
      draw(Math.min(t, to));
      if (t < to) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }
  box.querySelector(".replay").onclick = () => play(answered ? 0 : -.3, answered ? p.end : p.introEnd, true);
  // Spots to press: players, or places marked A to D
  const targets = !s.spots ? [] : s.spots.map((x, i) => {
    const b = document.createElement("button"), man = p.keys.includes(x), [px, py] = man ? p.where(x, p.introEnd) : spot(x);
    b.className = `spot ${man ? "man-spot" : "place"}`; b.textContent = man ? "" : s.letters[i];
    b.style.left = `${(px - v.x) / v.w * 100}%`; b.style.top = `${(py - v.y) / v.h * 100}%`;
    b.setAttribute("aria-label", s.answers[i][0]);
    b.onclick = () => onSpot(i, b);
    return b;
  });
  box.append(...targets);
  play(-.6, p.introEnd);
  return {
    /** Shows the answer. right and chosen are numbers of spots, if it has any. */
    answer(right, chosen) {
      answered = true;
      targets.forEach((b, i) => { b.disabled = true; b.classList.add(i === right ? "yes" : i === chosen ? "no" : "off-spot"); });
      if (s.show) play(p.introEnd, p.end); else play(0, p.end);
    },
  };
}
