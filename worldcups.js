// Men's World Cups, newest first: year, winner, flag file, then the real logo's page on Wikipedia.
// Years without that last part have a freely licensed logo or poster in worldcup/. FIFA owns the other logos, so those
// years get a badge of our own (BADGES) and a link. Winners checked against Wikipedia on 29 December 2026.
export const WORLD_CUPS = [
  [2026, "Spain", "es", "2026_FIFA_World_Cup_emblem.svg"],
  [2022, "Argentina", "ar", "2022_FIFA_World_Cup.svg"],
  [2018, "France", "fr", "2018_FIFA_World_Cup.svg"],
  [2014, "Germany", "de", "2014_FIFA_World_Cup.svg"],
  [2010, "Spain", "es", "2010_FIFA_World_Cup.svg"],
  [2006, "Italy", "it", "2006_FIFA_World_Cup.svg"],
  [2002, "Brazil", "br", "2002_FIFA_World_Cup_logo.svg"],
  [1998, "France", "fr", "1998_FIFA_World_Cup.svg"],
  [1994, "Brazil", "br"],
  [1990, "West Germany", "de", "1990_FIFA_World_Cup.svg"],
  [1986, "Argentina", "ar", "1986_FIFA_World_Cup.svg"],
  [1982, "Italy", "it", "1982_FIFA_World_Cup.svg"],
  [1978, "Argentina", "ar"],
  [1974, "West Germany", "de"],
  [1970, "Brazil", "br"],
  [1966, "England", "gb-eng", "1966_FIFA_World_Cup.svg"],
  [1962, "Brazil", "br", "1962_FIFA_World_Cup.svg"],
  [1958, "Brazil", "br", "1958_FIFA_World_Cup.svg"],
  [1954, "West Germany", "de"],
  [1950, "Uruguay", "uy"],
  [1938, "Italy", "it"],
  [1934, "Italy", "it"],
  [1930, "Uruguay", "uy"],
];

const petals = (n, r, shape) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n + r})">${shape}</g>`).join("");

// Our own badges: background, year colour, host, what is drawn, the drawing (120 wide, 0 to 108 down; the year sits below it).
const BADGES = {
  2026: ["#17324f", "#fff", "Canada, Mexico and the USA", "a maple leaf, a pyramid and a star",
    `<path fill="#e5383b" d="M60 12l5 10 7-4-2 13 8-7 2 6 9-1-4 9 4 3-14 11 1 5-14-2v11h-4V55l-14 2 1-5-14-11 4-3-4-9 9 1 2-6 8 7-2-13 7 4z"/><path fill="#35b06f" d="M12 100V92h7v-8h7v-8h7v-7h10v7h7v8h7v8h7v8z"/><path fill="#17324f" d="M35 82h6v18h-6z"/><path fill="#fff" d="M89 66l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z"/>`],
  2022: ["#7a1236", "#fff", "Qatar", "a dhow",
    `<path fill="#fff" d="M56 14c22 14 34 34 38 58H56z"/><path fill="#f0d9c0" d="M51 28C40 40 30 56 26 72h25z"/><path fill="#e2a45c" d="M14 78h94c-6 12-16 19-28 19H40c-13 0-22-7-26-19z"/><path stroke="#fff" stroke-width="3" d="M53.500 10v68"/>`],
  2018: ["#1c4fa3", "#fff", "Russia", "a nesting doll",
    `<path fill="#d62f3c" d="M60 8c16 0 25 11 25 25 0 8-3 13-3 17 7 7 11 16 11 26 0 18-13 28-33 28S27 94 27 76c0-10 4-19 11-26 0-4-3-9-3-17C35 19 44 8 60 8z"/><circle cx="60" cy="33" r="16" fill="#ffe3cb"/><path fill="#5b3216" d="M44 33c0-10 6-17 16-17s16 7 16 17c-5-7-10-10-16-11-6 1-11 4-16 11z"/><path stroke="#31190b" stroke-width="3" stroke-linecap="round" d="M54 34v1M66 34v1"/><path fill="none" stroke="#c4303c" stroke-width="2" stroke-linecap="round" d="M56 41q4 3 8 0"/><ellipse cx="60" cy="77" rx="21" ry="20" fill="#fff"/><g transform="translate(60 76)" fill="#f4b73f">${petals(6, 0, '<circle cy="-9" r="5.500"/>')}<circle r="5" fill="#d62f3c"/></g>`],
  2014: ["#0a7a43", "#ffdf3d", "Brazil", "Sugarloaf Mountain and its cable car",
    `<circle cx="28" cy="30" r="13" fill="#ffdf3d"/><path fill="#123f2b" d="M48 96c3-30 8-68 26-68 17 0 25 36 34 68z"/><path fill="#1c5a3e" d="M4 96c6-16 16-26 28-26s22 10 30 26z"/><path stroke="#fff" stroke-width="2" d="M30 71L73 29"/><path fill="#fff" d="M44 60h15v10H44z"/><path stroke="#fff" stroke-width="2" d="M51.500 50v11"/><path fill="#3d8fd6" d="M0 94h120v12H0z"/>`],
  2010: ["#f2b632", "#12281f", "South Africa", "a protea flower",
    `<path stroke="#1f6b41" stroke-width="7" d="M60 70v38"/><path fill="#1f6b41" d="M60 104C40 104 28 96 24 82c18 0 32 8 36 22zM60 104c20 0 32-8 36-22-18 0-32 8-36 22z"/><g transform="translate(60 74)">${[-75, -50, -25, 0, 25, 50, 75].map((a) => `<path transform="rotate(${a})" fill="#d9486e" d="M0 4C-12-16-10-42 0-60 10-42 12-16 0 4z"/>`).join("")}${[-44, -15, 15, 44].map((a) => `<path transform="rotate(${a})" fill="#f38ba3" d="M0 4C-9-12-8-28 0-42 8-28 9-12 0 4z"/>`).join("")}<circle cy="-6" r="13" fill="#fff0e2"/></g>`],
  2006: ["#1b1b1d", "#ffce2e", "Germany", "a pretzel",
    `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path id="pz" stroke="#b9682a" stroke-width="14" d="M36 88L74 52C92 34 104 22 90 16 74 10 62 26 60 36 58 26 46 10 30 16 16 22 28 34 46 52L84 88" transform="translate(0 4)"/><path stroke="#fff" stroke-width="3" d="M28 25l1 0M92 25l1 0M50 60l1 0M71 59l1 0M60 45l1 0M40 88l1 0M80 88l1 0"/></g>`],
  2002: ["#f7dfe4", "#8d1f3f", "South Korea and Japan", "cherry blossom",
    `<path fill="none" stroke="#6b4030" stroke-width="6" stroke-linecap="round" d="M8 102C30 92 44 84 60 62M34 90c12 4 26 4 44 0"/><g transform="translate(66 44)">${petals(5, 0, '<path fill="#e8638b" d="M0 0C-17-9-17-28-7-36L0-30 7-36C17-28 17-9 0 0z"/>')}<circle r="7" fill="#ffd95a"/></g><g transform="translate(88 88) scale(.42)">${petals(5, 20, '<path fill="#e8638b" d="M0 0C-17-9-17-28-7-36L0-30 7-36C17-28 17-9 0 0z"/>')}<circle r="7" fill="#ffd95a"/></g>`],
  1998: ["#21408f", "#fff", "France", "the Eiffel Tower",
    `<path fill="#fff" d="M58 8h4l3 34 5 22 16 40H72C70 92 66 86 60 86s-10 6-12 18H34l16-40 5-22z"/><path stroke="#e23b45" stroke-width="5" d="M50 44h20M43 70h34"/>`],
  1990: ["#0c7a48", "#fff", "Italy", "the Leaning Tower of Pisa",
    `<path fill="#075433" d="M0 100h120v8H0z"/><g transform="rotate(7 60 100)"><path fill="#fff" d="M42 26h36v76H42zM47 12h26v14H47z"/><path stroke="#c9d8cf" stroke-width="3" d="M39 27h42M39 42h42M39 57h42M39 72h42M39 87h42"/><path stroke="#0c7a48" stroke-width="4" stroke-linecap="round" d="M49 33v4M60 33v4M71 33v4M49 48v4M60 48v4M71 48v4M49 63v4M60 63v4M71 63v4M49 78v4M60 78v4M71 78v4M54 17v5M66 17v5M60 94v8"/></g>`],
  1986: ["#f0a53a", "#0c4a31", "Mexico", "a cactus",
    `<circle cx="88" cy="30" r="14" fill="#fff1c9"/><path fill="#c8642c" d="M0 98c30-8 90-8 120 0v10H0z"/><path fill="none" stroke="#0f6b43" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" d="M58 98V22"/><path fill="none" stroke="#0f6b43" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="M58 74H32V48M58 64h26V50"/><path stroke="#7cc18f" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 7" d="M55 24v70M61 28v66"/><circle cx="58" cy="13" r="5" fill="#e0447a"/>`],
  1982: ["#b3202c", "#ffd23f", "Spain", "a fan",
    `<g transform="translate(60 90) scale(.74)">${[-70, -50, -30, -10, 10, 30, 50, 70].map((a, i) => `<path transform="rotate(${a})" fill="${i % 2 ? "#ffd23f" : "#fff3d6"}" d="M0 0L-13.500-74Q0-84 13.500-74z"/>`).join("")}<path fill="none" stroke="#b3202c" stroke-width="4" d="M-47-17A50 50 0 0 1 47-17"/><circle r="7" fill="#3a0d10"/></g>`],
  1966: ["#e9edf5", "#17305f", "England", "a red double-decker bus",
    `<rect x="14" y="22" width="92" height="70" rx="9" fill="#d3222f"/><path fill="#cfe6f5" d="M22 31h15v16H22zM42 31h15v16H42zM62 31h15v16H62zM82 31h16v16H82zM22 60h15v16H22zM42 60h15v16H42zM62 60h15v16H62z"/><path fill="#fff" d="M14 51h92v4H14z"/><path fill="#8e1520" d="M83 60h15v32H83z"/><circle cx="35" cy="93" r="10" fill="#1c1c22"/><circle cx="72" cy="93" r="10" fill="#1c1c22"/><circle cx="35" cy="93" r="4" fill="#cfd3da"/><circle cx="72" cy="93" r="4" fill="#cfd3da"/>`],
  1962: ["#c62835", "#fff", "Chile", "the Andes",
    `<path fill="#1d3f86" d="M0 100L34 40l20 32 24-52 42 80v8H0z"/><path fill="#fff" d="M34 40l12 19-7 5-5-6-6 6-5-5zM78 20l18 34-9 2-7-8-8 8-9-3z"/><path fill="#16306a" d="M0 96h120v12H0z"/>`],
  1958: ["#1261a8", "#ffd23f", "Sweden", "a Dala horse",
    `<path fill="#d8392b" d="M28 100V62c0-9 5-14 13-14h20c7 0 10-4 11-12l2-14 5-9 5 8c9 2 15 9 18 19l-7 7-13-4c1 11 3 17 3 27v30H70V80H43v20z"/><path fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" d="M74 28c-2 12-4 20-12 26"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" d="M46 50c0 14 16 14 16 1M31 90h9M73 90h9"/><circle cx="88" cy="29" r="2.500" fill="#fff"/>`],
};

export function badge(year) {
  const [bg, ink, host, what, art] = BADGES[year];
  return `<svg viewBox="0 0 120 150" role="img" aria-label="Our badge for ${year}, hosted by ${host}: ${what}"><path fill="${bg}" d="M0 0h120v150H0z"/>${art}<text x="60" y="139" text-anchor="middle" fill="${ink}" font-size="34" font-weight="800" letter-spacing="-1">${year}</text></svg>`;
}
