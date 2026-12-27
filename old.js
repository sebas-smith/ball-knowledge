// The first version's progress. It is never changed or cleared from here: it stays on the device under OLD, and in the
// database in the sync code's own place. Before the new version is first played, everything is also copied to a place of
// its own (core.savedCode), and read back to see that it is all there.
import * as core from "./core.js";
export const OLD = "ball-v1";
const DONE = "ball-settled";

export function readOld(disk) {
  try { const s = JSON.parse(disk.get(OLD)); if (s?.cards && s.days) return { ...s, code: core.okCode(s.code) ? s.code : "" }; } catch {}
  return null;
}
export const settled = (disk, code) => disk.get(DONE) === code;
export const settle = (disk, code) => disk.set(DONE, code);

// Makes the copy and returns the days played, for the streak. Throws if the database can't be reached or the copy isn't
// whole; then nothing is marked as done, and the next sync tries again.
//   at(place, path, options)   reads or writes the database under a sync code
export async function saveOld(disk, code, at) {
  const local = readOld(disk), mine = local?.code === code ? local : null, saved = await core.savedCode(code);
  const [cards, days, meta, had] = await Promise.all([...["cards", "days", "meta"].map((k) => at(code, k)), at(saved, "cards")]);
  const { all, unsent } = core.joinOld(mine, { cards, days, meta });
  if (Object.keys(all.cards).length) {
    const send = (to, records) => (Object.keys(records).length ? at(to, "", { method: "PATCH", body: JSON.stringify(records) }) : null);
    await send(code, unsent);                                  // answers this device never got round to sending
    const flat = {}; for (const kind of ["cards", "days"]) for (const [k, r] of Object.entries(all[kind])) if (kind === "days" || !(had?.[k]?.t >= r.t)) flat[`${kind}/${k}`] = r;
    if (all.meta) flat.meta = all.meta;
    await send(saved, flat);
    const back = await at(saved, ""), whole = (kind) => Object.entries(all[kind]).every(([k, r]) => back?.[kind]?.[k]?.t >= r.t && Object.keys(r).every((f) => back[kind][k].t > r.t || back[kind][k][f] === r[f]));
    if (!whole("cards") || !whole("days")) throw new Error("the copy is not whole");
  }
  settle(disk, code);
  return { days: all.days, cards: Object.keys(all.cards).length };
}
