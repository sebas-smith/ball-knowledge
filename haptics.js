// A light tap you can feel. Android can buzz in patterns (navigator.vibrate). An iPhone can't: Safari has no such thing. But its own
// on/off switch ticks when it is tapped, so an invisible one lies over each button that should tick. Since iOS 26.5 only a real
// tap does that; before it a script could as well, so `buzz` also tries, and on a newer iPhone nothing happens. Worked out from
// other people's findings and never felt on a real iPhone here. The README has the sources.
const KEY = "ball-feel", phone = /iPhone/.test(navigator.userAgent), android = !phone && !!navigator.vibrate && matchMedia("(pointer: coarse)").matches;
let on = true; try { on = localStorage.getItem(KEY) !== "off"; } catch {}
export const canFeel = phone || android, isOn = () => on;
export function setFeel(yes) { on = yes; try { localStorage.setItem(KEY, yes ? "on" : "off"); } catch {} document.documentElement.classList.toggle("still", !yes); if (yes) buzz(true); }
document.documentElement.classList.toggle("still", !on);
let label;
function lever() {   // one switch for everything, never seen and never read out
  if (label) return label;
  const box = document.createElement("input"); box.type = "checkbox"; box.setAttribute("switch", ""); box.id = "tick"; box.tabIndex = -1;
  label = document.createElement("label"); label.htmlFor = "tick"; const hold = document.createElement("div"); hold.className = "lever"; hold.setAttribute("aria-hidden", "true"); hold.append(box, label); document.body.append(hold);
  return label;
}
// Makes a button tick when it is pressed. What it does waits until the tick has gone off: the switch does nothing once it has
// been taken off the page, and most buttons here redraw it.
export function feel(b) {
  const press = b.onclick;
  if (phone) {
    lever(); const over = document.createElement("label"); over.htmlFor = "tick"; over.className = "over"; over.setAttribute("aria-hidden", "true"); b.append(over);
    b.onclick = (e) => { if (!on || e.target !== over) press(e); else setTimeout(() => { if (b.isConnected && !b.disabled) press(e); }); };
  } else if (android) b.onclick = (e) => { if (on) navigator.vibrate(8); press(e); };
  return b;
}
// Right: one more tap. Wrong: two, further apart.
export function buzz(ok) {
  if (!on) return;
  if (android) navigator.vibrate(ok ? [14, 60, 26] : [45, 70, 45]);
  else if (phone) for (const t of ok ? [90] : [110, 230]) setTimeout(() => lever().click(), t);
}
