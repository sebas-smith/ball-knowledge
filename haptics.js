// What the hand feels after an answer: one tick when right, three quick ones when wrong.
// Safari has no vibration call. The only haptic a web page gets on iPhone is the tick of a switch (<input type="checkbox" switch>):
// - iOS 26.5 and later: only a finger's own tap on the switch's label ticks, once. So a clear label (TAP) lies over each answer button,
//   and a wrong answer calls its tick off, which leaves right = a tick, wrong = nothing.
// - iOS 18 to 26.4: a script can click a label too, shortly after a tap, so a wrong answer gets its three ticks.
// No need to ask which iOS it is: the script's clicks simply do nothing on the newer ones. iPads have no haptics at all.
const box = document.createElement("div");
box.hidden = true;
box.innerHTML = '<label for="tick"></label>';
const tick = document.createElement("input");
tick.type = "checkbox"; tick.id = "tick"; tick.tabIndex = -1; tick.setAttribute("switch", ""); tick.setAttribute("aria-hidden", "true");
for (const x of [tick, box.firstChild]) x.addEventListener("click", (e) => e.stopPropagation()); // never reaches the app as a press
document.body.append(box, tick);

/** Goes inside a button that can answer a question. The button must stay in the page until its press is over. */
export const TAP = '<label class="tap" for="tick" aria-hidden="true"></label>';

/** Plays the haptic for an answer. e is the press that gave it. */
export function feel(e, right) {
  const tapped = e.isTrusted && e.target.classList?.contains("tap");
  if (navigator.vibrate) { quiet(e); return void navigator.vibrate(right ? 15 : [40, 60, 40, 60, 40]); }
  if (right && tapped) return; // the label's own tick follows
  quiet(e);
  for (const wait of right ? [0] : [0, 80, 160]) setTimeout(() => box.firstChild.click(), wait);
}

/** For a press that should not tick, such as choosing the first half of a pair. */
export function quiet(e) { if (e.target.classList?.contains("tap")) e.preventDefault(); }
