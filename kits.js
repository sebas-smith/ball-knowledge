// The shirts behind the questions, all drawn here. A question that names a club or a country wears its colours; the laws are
// refereed in referees' shirts; the rest take turns with the designs below. Only what the question itself says is used, so a
// shirt never gives an answer away.
import known from "./data/kits.js";
// [pattern, colour, second colour, number]
const DESIGNS = [
  ["sash", "#f2efe6", "#c22a2e", "#1b1b1f"], ["halves", "#2b6cb0", "#f2efe6", "#0f2747"], ["hoops", "#157a55", "#f2efe6", "#0d3b2a"], ["chevron", "#15356b", "#8ecdf2", "#ffffff"], ["stripes", "#d9512c", "#1c1c22", "#ffffff"],
  ["band", "#f0b91c", "#20407f", "#ffffff"], ["pins", "#8e1f3c", "#e9b3bf", "#ffffff"], ["checks", "#e6e2d6", "#2f7f8c", "#12343b"], ["sleeves", "#5b1230", "#8ecdf2", "#ffffff"], ["pale", "#e46f8d", "#2a1238", "#ffffff"],
  ["cross", "#f2efe6", "#1f5f3f", "#1f5f3f"], ["zigzag", "#1a7f8f", "#f2d04b", "#ffffff"], ["shoulders", "#6a3a93", "#f2efe6", "#ffffff"], ["steps", "#1e5aa8", "#e8462f", "#ffffff"], ["stripes", "#0f6b57", "#0a2b3d", "#f2efe6"],
  ["hoops", "#a3283a", "#26304f", "#ffffff"], ["sash", "#2b2f77", "#f2b632", "#ffffff"], ["pins", "#e9e4d4", "#27408b", "#27408b"], ["chevron", "#e2832b", "#5a1d18", "#ffffff"], ["zigzag", "#d8d3c4", "#a8324a", "#3a1020"],
];
const REFS = [["ref", "#1b1b20", "#f2efe6", "#ffffff"], ["ref", "#f4d21f", "#1b1b20", "#1b1b20"], ["ref", "#e2553c", "#1b1b20", "#1b1b20"], ["ref", "#4db6a4", "#10231f", "#10231f"], ["ref", "#6fb4e6", "#10203a", "#10203a"], ["ref", "#a99bd8", "#1d1637", "#1d1637"]];
export const GREY = ["plain", "#b9b4b6", "#b9b4b6", "#4b4447"];
const hash = (t) => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822519); return (h ^ (h >>> 13)) >>> 0; };
const names = Object.keys(known).sort((a, b) => b.length - a.length), finder = new RegExp(`(?<!\\p{L})(${names.map((n) => n.replace(/[.]/g, "\\$&")).join("|")})(?!\\p{L})`, "u");
export const kitOf = (name) => (typeof known[name] === "string" ? known[known[name]] : known[name]) || null;
let last = "";
// What a question wears, and which of the pictures below shows it.
export function dress(card) {
  const h = hash(card.id), named = finder.exec(card.q)?.[1], list = card.d === "laws" ? REFS : DESIGNS;
  let kit = !card.path && !card.face && named && kitOf(named), i = h % list.length;
  if (!kit) { if (list[i].join() === last) i = (i + 1) % list.length; kit = list[i]; last = kit.join(); }
  return { kit, view: (h >>> 8) % 4, field: field(kit) };
}

const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), hex = (l) => "#" + l.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const mix = (a, b, t) => { const [x, y] = [rgb(a), rgb(b)]; return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const light = (c) => { const [r, g, b] = rgb(c).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const grey = (c) => { const v = rgb(c); return Math.max(...v) - Math.min(...v) < 40; };
// The flat colour behind the shirt: a deep shade of its own, or of its second colour when the shirt itself is white, grey or black.
function field([, a, b, ink]) {
  const from = [a, b, ink].find((c) => c && !grey(c)) || "#4a5560", pale = light(from) > 0.4;
  let c = mix(from, "#0b0a12", pale ? 0.62 : 0.4); while (contrast(c, "#ffffff") < 7) c = mix(c, "#0b0a12", 0.12);
  return c;
}

// The shirt itself, in a box 200 wide and 210 high. `number` and `name` go on its back; without them it is the front.
const BODY = "M66 10L38 21Q26 26 20 40L2 84Q14 96 34 98L45 76Q48 140 43 204Q100 214 157 204Q152 140 155 76L166 98Q186 96 198 84L180 40Q174 26 162 21L134 10Q100 30 66 10Z";
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const PATTERN = {
  plain: () => "", ref: () => "",
  stripes: () => many(5, (i) => `<path d="M${10 + i * 40} 0h20v212h-20z"/>`), pins: () => many(13, (i) => `<path d="M${8 + i * 15} 0h2.500v212h-2.500z"/>`),
  hoops: () => many(5, (i) => `<path d="M0 ${26 + i * 40}h200v20H0z"/>`), halves: () => '<path d="M100 0h100v212H100z"/>', band: () => '<path d="M0 78h200v42H0z"/>', pale: () => '<path d="M68 0h64v212H68z"/>',
  sash: () => '<path d="M34 0h42l110 212h-44z"/>', sleeves: () => '<path d="M0 0h50L45 76v40H0zM200 0h-50l5 76v40h45z"/>', chevron: () => '<path d="M0 44l100 58L200 44v30l-100 58L0 74z"/>', cross: () => '<path d="M86 0h28v78h86v28h-86v106H86V106H0V78h86z"/>',
  checks: () => many(8, (y) => many(4, (x) => `<path d="M${x * 50 + (y % 2) * 25} ${y * 27}h25v27h-25z"/>`)), zigzag: () => many(4, (i) => `<path d="M0 ${52 + i * 40}l25-16 25 16 25-16 25 16 25-16 25 16 25-16 25 16v11l-25-16-25 16-25-16-25 16-25-16-25 16-25-16-25 16z"/>`),
  shoulders: () => '<path d="M0 0h200v100L150 46Q100 66 50 46L0 100z"/>', steps: () => many(6, (i) => `<path d="M0 ${200 - i * 17}h${190 - i * 30}v17H0z"/>`),
};
let ids = 0;
export function shirt([pattern, a, b, ink = "#ffffff"], { number = "", name = "" } = {}) {
  const id = "kit" + ids++, back = number !== "", busy = !["plain", "ref", "sleeves", "shoulders", "pins", "halves"].includes(pattern), trim = pattern === "ref" ? b : a === b ? ink : b, dark = light(a) < 0.03;
  // On a busy shirt the number has an edge in whichever of the two colours it stands out from.
  const edge = busy || pattern === "halves" ? (contrast(ink, a) > contrast(ink, b) ? a : b) : "none", clash = edge !== "none" && contrast(ink, edge) < 2 ? (light(ink) > 0.4 ? "#17181a" : "#ffffff") : edge;
  const collar = back ? `<path d="M66 10Q100 24 134 10L129 5Q100 16 71 5Z" fill="${trim}"/>` : pattern === "ref" ? `<path d="M71 5L100 40 129 5 137 13 112 46 100 36 88 46 63 13Z" fill="${trim}"/>` : `<path d="M66 10Q100 62 134 10L128 6Q100 44 72 6Z" fill="${trim}"/><path d="M72 6Q100 44 128 6Q100 17 72 6Z" fill="${mix(a, "#000000", 0.45)}"/>`;
  return `<g class="shirt"><clipPath id="${id}"><path d="${BODY}"/></clipPath><g clip-path="url(#${id})"><path fill="${a}" d="M0 0h200v214H0z"/><g fill="${b}">${PATTERN[pattern]()}</g>
<path d="M-6 84Q10 104 34 106l3-14Q17 90 5 77zM206 84Q190 104 166 106l-3-14q20-2 32-15z" fill="${trim}"/>
<path d="M45 76Q51 58 47 40 58 66 53 100 52 160 58 208L40 208ZM155 76Q149 58 153 40 142 66 147 100 148 160 142 208L160 208Z" fill="${dark ? "#ffffff" : "#000000"}" fill-opacity="${dark ? 0.08 : 0.13}"/><path d="M60 214Q82 180 76 138 94 176 84 214ZM118 214Q128 176 146 150 134 186 140 214Z" fill="${dark ? "#ffffff" : "#000000"}" fill-opacity="${dark ? 0.05 : 0.07}"/></g>${collar}
${pattern === "ref" && !back ? `<g fill="none" stroke="${b}" stroke-width="2"><path d="M118 72h27v30h-27zM118 79h27"/><path d="M55 72h27v30H55zM55 79h27"/></g>` : ""}
${back ? `${name ? `<text class="kit-name" x="100" y="52" fill="${ink}"${clash === "none" ? "" : ` stroke="${clash}" stroke-width="5"`}>${name}</text>` : ""}<text class="kit-no" x="100" y="150" fill="${ink}"${clash === "none" ? "" : ` stroke="${clash}" stroke-width="9"`}${String(number).length > 2 ? ' style="font-size:86px"' : ""}>${number}</text>` : ""}</g>`;
}
const make = (html) => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstChild; };
const HANGER = '<path d="M100 -34q9-7 5-14t-11-2M100 -34v12L62 8M100 -22L138 8" fill="none" stroke="#fff" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
export const oneShirt = (kit, options, cls = "") => make(`<svg class="${cls}" viewBox="-2 0 204 212" aria-hidden="true">${shirt(kit, options)}</svg>`);
// Four ways to show it: from behind with the number, from the front, very close, or on a hanger with the change shirts beside it.
export function picture({ kit, view }, number, name) {
  const [p, a, b, ink = "#ffffff"] = kit, swap = p === "ref" ? REFS[(REFS.indexOf(kit) + 1) % REFS.length] : [p, b === a ? ink : b, b === a ? ink : a, b === a ? a : light(b) > 0.4 ? "#17181a" : "#ffffff"], back = { number, name };
  const g = (move, inner, cls) => `<g transform="${move}"><g class="${cls}">${inner}</g></g>`;
  const box = [["-15 -8 230 190", () => g("translate(0 0)", shirt(kit, back), "hang")], ["-15 -8 230 190", () => g("translate(0 0)", shirt(kit), "hang")],
    ["18 42 150 124", () => g("rotate(-9 100 100) translate(0 8)", shirt(kit, back), "hang")], ["-62 -52 324 268", () => `<path d="M-400 -44H700" stroke="#fff" stroke-opacity="0.35" stroke-width="5"/>${g("translate(108 0)", HANGER + shirt(swap), "hang late")}${g("translate(-108 0)", HANGER + shirt(swap), "hang late")}${g("translate(0 0)", HANGER + shirt(kit, view === 3 && p !== "ref" ? back : {}), "hang")}`]][view];
  return make(`<svg class="kits v${view}" viewBox="${box[0]}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${box[1]()}</svg>`);
}
// The colours for the ticker tape after a right answer.
export const colours = ([, a, b, ink]) => [...new Set([a, b, ink || "#ffffff", "#ffffff"])];
