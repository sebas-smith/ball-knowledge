// The Premier League quiz: who won each season, how many titles each club has, and who managed them. The facts come from
// champions.js and seasons.js, so a new season there brings its own questions. bank.js adds them to the Quiz.
// plate is the season's photo above the question. Where it would give the answer away it is blurred until answered: "grey" also takes
// out the colours, for questions about which club it was. Once answered, pressing it opens that season's screen.
import { CHAMPIONS } from "./champions.js";
import { SEASONS } from "./seasons.js";
import { MANAGERS } from "./managers.js";
import { LEAGUE_PHOTOS } from "./leaguephotos.js";

export const seasonName = (year) => `${year}–${String(year + 1).slice(2)}`;
const YEARS = CHAMPIONS.map(([y]) => y).sort((a, b) => a - b), WINNER = Object.fromEntries(CHAMPIONS);
const CLUBS = [...new Set(CHAMPIONS.map(([, c]) => c))], won = (club) => YEARS.filter((y) => WINNER[y] === club);
const boss = (year) => SEASONS[year][0], bossesOf = (club) => [...new Set(won(club).map(boss))];
// Photos that show the manager, and those with the year to be read in them
const SHOWS_BOSS = [2009, 2013], SHOWS_YEAR = [1998, 2009, 2013, 2014, 2015, 2019, 2025];
const slug = (club) => club.toLowerCase().replaceAll(" ", "-");

// What else counts when typed, besides the full name and small slips. For managers the surname counts too.
const ALSO = {
  "Manchester United": ["Man United", "Man Utd", "Manchester Utd", "Man U", "United", "MUFC"], "Manchester City": ["Man City", "City", "MCFC"], "Blackburn Rovers": ["Blackburn"], "Leicester City": ["Leicester"],
  ferguson: ["Alex Ferguson", "Sir Alex", "Fergie"], dalglish: ["King Kenny"], wenger: ["Arsène"], mourinho: ["José"], ancelotti: ["Carlo"], guardiola: ["Pep"], klopp: ["Jürgen"],
};
const MATCHES = {
  won: [[1994, 2003, 2009, 2015], [1997, 1998, 2004, 2019], [2001, 2002, 2005, 2011], [2012, 2013, 2014, 2024], [2016, 2018, 2019, 2025]],
  boss: [[2009, 2014, 2015, 2016], [1994, 2011, 2013, 2018], [2003, 2019, 2024, 2025], [1997, 1998, 2004, 2017]],
  titles: [["Manchester United", "Manchester City", "Chelsea", "Arsenal"], ["Liverpool", "Blackburn Rovers", "Arsenal", "Manchester City"]],
};

/** All the questions. The helpers come from bank.js. */
export function leagueQuestions({ four, typed, words, any, shuffle }) {
  const club = (c) => ({ label: c, club: c }), manager = (id) => ({ label: MANAGERS[id][0], manager: id });
  const others = (club, not) => won(club).length > 1 ? `${club} also won in ${words(won(club).filter((y) => y !== not).map(seasonName))}` : "Their only Premier League title";
  // Wrong managers: first those who won it with the same club, as they are the hardest to rule out, then others from around that time
  const wrongBosses = (year) => { const right = boss(year), near = bossesOf(WINNER[year]).filter((m) => m !== right); return [...shuffle(near), ...shuffle(Object.keys(MANAGERS).filter((m) => m !== right && !near.includes(m)).sort((a, b) => gap(a, year) - gap(b, year)).slice(0, 5))]; };
  const gap = (m, year) => Math.min(...YEARS.filter((y) => boss(y) === m).map((y) => Math.abs(y - year)));
  const trueFalse = (right, yes, no) => ({ lead: "True or false?", text: right ? yes : no, answer: right ? "True" : "False", options: [{ label: "True", right }, { label: "False", right: !right }] });

  const make = {
    won: (y) => ({ text: `Who won the Premier League in ${seasonName(y)}?`, answer: WINNER[y], crest: WINNER[y], plate: { season: y, hide: "grey" },
      ...(typed() ? { accept: [WINNER[y], ...(ALSO[WINNER[y]] || [])], hint: "Type a club" } : { options: four(club(WINNER[y]), CLUBS.filter((c) => c !== WINNER[y]).map(club)) }) }),
    boss(y) {
      const id = boss(y), name = MANAGERS[id][0];
      return { text: `Who managed ${WINNER[y]} when they won the league in ${seasonName(y)}?`, answer: name, face: id, crest: WINNER[y], plate: { season: y, hide: SHOWS_BOSS.includes(y) && "blur" },
        ...(typed() ? { accept: [name, name.split(" ").at(-1), ...(ALSO[id] || [])], hint: "Type a manager" } : { options: shuffle([{ ...manager(id), right: true }, ...wrongBosses(y).slice(0, 3).map(manager)]) }) };
    },
    truth(y) { // seasons take turns between a statement about the winner and one about the manager
      const right = Math.random() < .5, c = WINNER[y], s = seasonName(y);
      if (y % 2) {
        const wrong = MANAGERS[wrongBosses(y)[0]][0], name = MANAGERS[boss(y)][0];
        return { ...trueFalse(right, `${name} managed ${c} when they won the league in ${s}.`, `${wrong} managed ${c} when they won the league in ${s}.`), more: right ? "" : `The manager was ${name}`, crest: c, plate: { season: y, hide: SHOWS_BOSS.includes(y) && "blur" } };
      }
      const wrong = any([...new Set(YEARS.filter((x) => Math.abs(x - y) < 6 && WINNER[x] !== c).map((x) => WINNER[x]))]);
      return { ...trueFalse(right, `${c} won the Premier League in ${s}.`, `${wrong} won the Premier League in ${s}.`), more: right ? "" : `The winners were ${c}`, crest: c, plate: { season: y, hide: "grey" } };
    },
    photo: (y) => ({ text: `In which season did ${WINNER[y]} win this title?`, answer: seasonName(y), crest: WINNER[y], plate: { season: y }, options: seasons(y, [y]) }),
    titles(c) {
      const n = won(c).length, near = [1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((d) => [n - d, n + d]).filter((x) => x > 0).slice(0, 5);
      return { text: `How many Premier League titles have ${c} won?`, answer: String(n), crest: c, plate: { season: any(won(c)) }, more: `${n === 1 ? "Won" : "Seasons won:"} ${n === 1 ? "in " : ""}${words(won(c).map(seasonName))}`,
        ...(typed() ? { accept: [String(n)], year: true, hint: "Type a number" } : { options: four({ label: String(n) }, near.map((x) => ({ label: String(x) }))) }) };
    },
    when(c) {
      const y = any(won(c));
      return { text: `In which of these seasons did ${c} win the Premier League?`, answer: seasonName(y), crest: c, plate: { season: y, hide: SHOWS_YEAR.includes(y) && "blur" }, more: others(c, y), options: seasons(y, won(c)) };
    },
    match(kind, list) {
      // A title celebration of one of the clubs, over the top of the screen. No year or manager can be read in these, so it gives nothing away
      const photo = `league-${any((kind === "titles" ? list.flatMap(won) : list).filter((y) => LEAGUE_PHOTOS[`league-${y}`][5]))}`, back = { before: photo, after: photo };
      if (kind === "titles") return { ...back, text: "Match each club to its number of Premier League titles", crests: true, pairs: list.map((c) => [club(c), { label: String(won(c).length) }]) };
      return { ...back, text: kind === "won" ? "Match each season to its winner" : "Match each title win to its manager", crests: true, more: "Press a season to see more about it",
        pairs: list.map((y) => [{ label: seasonName(y), ...(kind === "boss" ? { club: WINNER[y] } : {}), season: y }, kind === "won" ? club(WINNER[y]) : manager(boss(y))]) };
    },
  };
  const seasons = (right, not) => shuffle([right, ...shuffle(YEARS.filter((y) => !not.includes(y))).slice(0, 3)]).map((y) => ({ label: seasonName(y), right: y === right }));

  // about keeps two questions on the same season from coming close together, as one could answer the other
  const question = (kind, key, arg, about) => ({ id: `league:${kind}:${key}`, kind: `league-${kind}`, about, make: () => make[kind](arg) });
  return [
    ...YEARS.flatMap((y) => ["won", "boss", "truth"].map((kind) => question(kind, y, y, `league-${y}`))),
    ...YEARS.filter((y) => LEAGUE_PHOTOS[`league-${y}`]?.[5]).map((y) => question("photo", y, y, `league-${y}`)),
    ...CLUBS.flatMap((c) => ["titles", "when"].map((kind) => question(kind, slug(c), c, `league-${kind}-${c}`))),
    ...Object.entries(MATCHES).flatMap(([kind, sets]) => sets.map((list) => ({ id: `league:match-${kind}:${kind === "titles" ? slug(list[0]) : list[0]}`, kind: "league-match", make: () => make.match(kind, list) }))),
  ];
}
