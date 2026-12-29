// What has been answered, kept on this device.
// Each device counts only its own answers, per day, under its own id. Syncing can then join two devices by
// taking both sets, with nothing counted twice: { me, by: { deviceId: { "2026-12-29": [answered, correct] } } }
// q holds the last answer to each question by its id in bank.js: { questionId: [1 if right or 0, time] }. To join two devices, keep the later.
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

/** The last answer to each question: { id: [right, time] } */
export const answers = () => load().q || {};

export function record(id, correct, now = new Date()) {
  const s = load(), mine = s.by[s.me], k = dayKey(now), [n, ok] = mine[k] || [0, 0];
  mine[k] = [n + 1, ok + (correct ? 1 : 0)];
  (s.q ||= {})[id] = [correct ? 1 : 0, +now];
  try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch { return false; }
}

// The streak still stands if today has no answer yet, and is lost once a whole day is missed.
export function summary(now = new Date()) {
  const days = new Set(); let answered = 0, correct = 0;
  for (const d of Object.values(load().by)) for (const [k, [n, ok]] of Object.entries(d)) { days.add(k); answered += n; correct += ok; }
  let streak = 0, i = days.has(dayKey(now)) ? 0 : -1;
  while (days.has(dayKey(shift(now, i)))) { streak++; i--; }
  const today = (now.getDay() + 6) % 7; // Monday is 0
  const week = [0, 1, 2, 3, 4, 5, 6].map((j) => days.has(dayKey(shift(now, j - today))));
  return { answered, correct, streak, week, today };
}
