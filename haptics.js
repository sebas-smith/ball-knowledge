// A tick in the hand on every press of a button.
// Safari has no vibration call. The only haptic a web page gets on iPhone is the tick of a switch (<input type="checkbox" switch>), and since
// iOS 26.5 only a finger's own tap on that switch's label gives it, once a tap. So every button gets a clear label over it with a switch inside.
// It works from iOS 18. iPads have no haptics. Links aren't covered, as a label over one would stop it opening.
function cover(button) {
  if (button.querySelector(":scope > .tap")) return;
  const label = document.createElement("label"), tick = document.createElement("input");
  label.className = "tap"; label.setAttribute("aria-hidden", "true");
  tick.type = "checkbox"; tick.tabIndex = -1; tick.setAttribute("switch", "");
  tick.addEventListener("click", (e) => e.stopPropagation()); // or the button would be pressed twice
  label.append(tick);
  label.addEventListener("click", (e) => {
    if (e.target !== label) return;
    if (button.disabled) return e.preventDefault();
    if (button.form && button.type === "submit") setTimeout(() => button.form?.requestSubmit(button)); // the label takes the press, so send the form here
  });
  button.append(label);
}

// Buttons come and go, and some have their contents redrawn, so watch for any without one
const coverAll = () => document.querySelectorAll("button").forEach(cover);
new MutationObserver(coverAll).observe(document.body, { childList: true, subtree: true });
coverAll();
