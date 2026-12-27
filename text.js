// Reading typed text. Used by the page, the build and the tests.

// Plain lower-case words: no accents, no punctuation, no leading articles.
export const norm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ł/g, "l").replace(/đ/g, "d").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/&/g, " and ")
  .replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w && w !== "the" && w !== "a").map((w) => (w === "st" ? "saint" : NUMBERS[w] || w)).join(" ");
const NUMBERS = { four: "4", five: "5", seven: "7", eight: "8", ten: "10", eleven: "11", thirteen: "13", fourteen: "14", fifteen: "15" };

// Slips between two strings: a letter added, dropped or changed, or two neighbours swapped, each count one.
// Anything past max comes back as max + 1.
export function edits(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let before = null, prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], before[j - 2] + 1);
    }
    before = prev; prev = row;
  }
  return Math.min(prev[b.length], max + 1);
}
