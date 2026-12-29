// Daily Highlights: whose video is on the home screen each day. It goes by the date alone, so every device shows the same player,
// and nobody comes round again until everyone has had a day.
// The order, starting on START. Add new players after the day it has reached, so that days already gone keep their player.
// Anyone in players.js who is missing here takes a turn at the end.
const START = "2026-12-29";
const ORDER = [
  "ronaldinho", "kroos", "maldini", "salah", "cruyff", "scholes", "totti", "cannavaro",
  "yashin", "cech", "moore", "raul", "bale", "vieira", "gascoigne", "rivaldo",
  "figo", "matthaus", "lewandowski", "yaya-toure", "henry", "lahm", "ramos", "cafu",
  "hazard", "puyol", "busquets", "schmeichel", "gerrard", "muller", "de-bruyne", "zidane",
  "weah", "nedved", "villa", "pele", "aguero", "etoo", "beckham", "van-dijk",
  "neuer", "messi", "benzema", "best", "xabi-alonso", "terry", "drogba", "gullit",
  "robben", "torres", "neymar", "vanbasten", "ibrahimovic", "ronaldo-r9", "cristiano-ronaldo", "eusebio",
  "baggio", "suarez", "bergkamp", "iniesta", "kaka", "buffon", "cantona", "xavi",
  "zico", "modric", "maradona", "rooney", "beckenbauer", "casillas", "shearer", "charlton",
  "roberto-carlos", "pirlo", "lampard", "platini",
];

const dayNumber = (day) => { const [y, m, d] = day.split("-").map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
export function playerOfTheDay(players, day) {
  const ids = players.map((p) => p.id), order = [...ORDER.filter((id) => ids.includes(id)), ...ids.filter((id) => !ORDER.includes(id))];
  const n = (dayNumber(day) - dayNumber(START)) % order.length;
  return order[n < 0 ? n + order.length : n]; // below 0 only if the device's date is wrong
}
