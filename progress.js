// What has been answered, kept on this device.
// Each device counts only its own answers, per day, under its own id. Syncing can then join two devices by
// taking both sets, with nothing counted twice: { me, by: { deviceId: { "2026-12-29": [answered, correct] } } }
// q holds the last answer to each question by its id in bank.js: { questionId: [mark, time] }. To join two devices, keep the later.
// The mark is 0 if it was wrong and 1 if right. A question that was wrong and is now right has 2, 3 or 4 while it is still coming back
// (see WAIT), and 1 again once it has been right each time.
const KEY = "ballknowledge.progress.v1";
const newId = () => Math.random().toString(36).slice(2, 10);

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const shift = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s?.me && s.by?.[s.me]) return s;
  } catch {}
  const me = newId();
  return { me, by: { [me]: {} } };
}

// Bringing a missed question back: about 10 questions later, then, each time it is right, after a day, 3 days and a week.
// Days are calendar days, so one answered in the evening can come back the next morning. Wrong again starts it over.
const LATER = 10, WAIT = { 2: 1, 3: 3, 4: 7 };
const waited = ([mark, t], now) => shift(new Date(t), WAIT[mark]).setHours(0, 0, 0, 0) <= +now;

/** The missed questions still coming back: { due, waiting }, two sets of ids. The 10 questions are those answered since on any device. */
export function comingBack(now = new Date()) {
  const all = Object.entries(answers()), due = new Set(), waiting = new Set();
  const enough = all.map(([, a]) => a[1]).sort((a, b) => b - a)[LATER - 1] ?? -Infinity; // the time of the 10th latest answer
  for (const [id, a] of all) if (a[0] !== 1) (a[0] ? waited(a, now) : a[1] < enough) ? due.add(id) : waiting.add(id);
  return { due, waiting };
}

/** The last answer to each question: { id: [mark, time] }, where the mark is 0 only if it was wrong */
export const answers = () => load().q || {};

export function record(id, correct, now = new Date()) {
  const s = load(), mine = s.by[s.me], k = dayKey(now), [n, ok] = mine[k] || [0, 0];
  mine[k] = [n + 1, ok + (correct ? 1 : 0)];
  const last = (s.q ||= {})[id], mark = last ? last[0] : 1;
  // Right before its time, a question stays at the same step
  s.q[id] = [!correct ? 0 : !mark ? 2 : mark === 1 ? 1 : !waited(last, now) ? mark : mark === 4 ? 1 : mark + 1, +now];
  try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; }
}

// The streak still stands if today has no answer yet, and is lost once a whole day is missed.
// A star for every right answer and a red card for every wrong one. Both come from the same counts, so they sync with everything else.
export function summary(now = new Date()) {
  const days = new Set(); let answered = 0, correct = 0;
  for (const d of Object.values(load().by)) for (const [k, [n, ok]] of Object.entries(d)) { days.add(k); answered += n; correct += ok; }
  let streak = 0, i = days.has(dayKey(now)) ? 0 : -1;
  while (days.has(dayKey(shift(now, i)))) { streak++; i--; }
  const today = (now.getDay() + 6) % 7; // Monday is 0
  const week = [0, 1, 2, 3, 4, 5, 6].map((j) => days.has(dayKey(shift(now, j - today))));
  return { answered, correct, stars: correct, reds: answered - correct, streak, week, today };
}

// Syncing (see sync.js). Counts are per device and day and only ever go up, and the later answer to a question wins, so joining
// two devices in any order gives the same result.
// A question's id can be too long for the database's rules, so its key there is a short number made from the id, and the id is kept in d.
function short(id) {
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (const ch of id) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}
const count = (n) => Number.isInteger(n) && n >= 0 && n < 1e6;
export function exportCards() {
  const s = load(), out = {};
  for (const [id, [right, t]] of Object.entries(s.q || {})) out[`q_${short(id)}`] = { t, s: right, d: id };
  for (const [who, days] of Object.entries(s.by)) for (const [day, [n, ok]] of Object.entries(days)) out[`n_${who}_${day}`] = { t: 0, s: n, d: ok };
  return out;
}
export function mergeCards(cards) {
  const s = load();
  s.q ||= {};
  for (const [k, c] of Object.entries(cards)) {
    let m;
    if (!c) continue;
    if (k.startsWith("q_")) {
      if (typeof c.d === "string" && k === `q_${short(c.d)}` && Number.isFinite(c.t)) {
        const mark = [0, 1, 2, 3, 4].includes(c.s) ? c.s : c.s ? 1 : 0, [had, t] = s.q[c.d] || [0, -Infinity];
        if (c.t > t || (c.t === t && mark > had)) s.q[c.d] = [mark, c.t]; // the same answer can come back as a plain 1 from an older version of the app
      }
    } else if ((m = /^n_([a-z0-9]+)_(\d{4}-\d\d-\d\d)$/.exec(k)) && count(c.s) && count(c.d)) {
      const days = s.by[m[1]] ||= {}, [n, ok] = days[m[2]] || [0, 0];
      days[m[2]] = [Math.max(n, c.s), Math.max(ok, c.d)];
    }
  }
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {}
}
