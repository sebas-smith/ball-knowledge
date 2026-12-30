// Shares progress between devices through a Firebase Realtime Database, read and written straight from the page.
// The sync code in the link is the key: 32 random letters and digits. Whoever has it can read and change that progress,
// and codes can't be listed. Everything is kept under /v1/<code>/cards, in the shape the database's rules allow:
//   q_<short id>: { t: when, s: the mark in progress.js, 0 if wrong, d: question id }      n_<device>_<YYYY-MM-DD>: { t: 0, s: answered, d: correct }
import { exportCards, mergeCards } from "./progress.js";

const DB = "https://ball-knowledge-sync-default-rtdb.europe-west1.firebasedatabase.app";
const KEY = "ballknowledge.sync.v1";
const CODE = /^[a-z0-9]{32}$/;

let code = null, busy = null, again = false, timer, onChange = () => {};
export const status = { at: 0, failed: false };
try { const c = localStorage.getItem(KEY); if (CODE.test(c)) code = c; } catch {}

export const connected = () => !!code;
export const setOnChange = (f) => { onChange = f; };
export const link = () => `${location.origin}${location.pathname}#sync=${code}`;
/** The code in a pasted sync link, or null. */
export const codeIn = (text) => { const c = text.trim().replace(/^.*#sync=/s, ""); return CODE.test(c) ? c : null; };

function use(c) { code = c; status.at = 0; status.failed = false; try { localStorage.setItem(KEY, c); } catch {} }
/** Gives this device a code of its own, if it has none yet. */
export function create() {
  if (code) return;
  const a = "abcdefghijklmnopqrstuvwxyz234567"; // 32 letters, so each random byte is used evenly
  use([...crypto.getRandomValues(new Uint8Array(32))].map((b) => a[b % 32]).join(""));
}
/** Joins the devices that use this code. Progress already here is added to theirs. */
export function join(c) { use(c); return sync(); }

async function call(place, options) {
  const r = await fetch(`${DB}/v1/${place}/cards.json`, { cache: "no-store", ...options });
  if (!r.ok) throw new Error(`Database answered ${r.status}`);
  return r.json();
}

async function run() {
  const place = code;
  try {
    const theirs = (await call(place)) || {};
    if (place !== code) return;
    mergeCards(theirs);
    const ours = exportCards(), changed = {};
    for (const [k, v] of Object.entries(ours)) { const o = theirs[k]; if (!o || o.t !== v.t || o.s !== v.s || o.d !== v.d) changed[k] = v; }
    if (Object.keys(changed).length) await call(place, { method: "PATCH", body: JSON.stringify(changed) });
    if (place === code) { status.at = Date.now(); status.failed = false; }
  } catch { if (place === code) status.failed = true; }
}

/** Brings in the other devices' progress, then sends what they don't have. */
export async function sync() {
  clearTimeout(timer);
  if (!code) return;
  if (busy) { again = true; return busy; }
  busy = (async () => { do { again = false; await run(); } while (again); })();
  await busy;
  busy = null;
  onChange();
}
/** After an answer: waits a moment, so that quick answers go together. */
export function syncSoon() { if (!code) return; clearTimeout(timer); timer = setTimeout(sync, 1500); }

document.addEventListener("visibilitychange", () => { sync(); });
addEventListener("online", () => { sync(); });
