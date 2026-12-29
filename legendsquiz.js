// The Players quiz (called legends in the code, from its first name; the question ids must not change): four questions about each player in players.js, always asked together and in this order, so that no answer
// gives away one still to come. bank.js adds them to the quizzes and to Unlimited Play.
import { LEGENDS } from "./players.js";

const PLAYERS = Object.values(LEGENDS).flat();

// Whoever is playing on is asked about at the club they are best known for, which is not always the one they are at now
const BEST_KNOWN = { modric: "Real Madrid", "cristiano-ronaldo": "Real Madrid", suarez: "Barcelona", messi: "Barcelona", neymar: "Paris Saint-Germain", "de-bruyne": "Manchester City", lewandowski: "Bayern Munich", salah: "Liverpool" };
const mainClub = (p) => BEST_KNOWN[p.id] || p.club;
const CLUBS = [...new Set(PLAYERS.map(mainClub))];
const career = (p) => [...new Set(p.career.map((c) => c.slice(c.indexOf(" ") + 1)).filter((c) => !c.startsWith("Clubs in"))
  .flatMap((c) => c.replace(/ (\(.*|and others)$/, "").split(", ")))];

// Typed names: the full name and the last word of it count for everyone, and these too
const ALSO = { cafu: [], "roberto-carlos": [], vanbasten: ["Van Basten"], ronaldinho: ["Ronaldinho Gaúcho"], "ronaldo-r9": ["Ronaldo Nazário", "R9"], "cristiano-ronaldo": ["Cristiano", "CR7"], ibrahimovic: ["Zlatan"], gascoigne: ["Gazza"], "yaya-toure": ["Yaya"], messi: ["Leo Messi"], "xabi-alonso": ["Xabi"], "van-dijk": ["Van Dijk", "Virgil"], "de-bruyne": ["De Bruyne", "KDB"], aguero: ["Kun Agüero"], salah: ["Mo Salah"] };
const names = (p) => [p.name, ...(p.id === "roberto-carlos" ? [] : [p.name.split(" ").at(-1)]), ...(ALSO[p.id] || [])];

// Country: nationality, part of the world, flag file, and what else counts when typed. Wrong answers come from the same part of the world.
const NATIONS = {
  Italy: ["Italian", "Europe", "it"], Spain: ["Spanish", "Europe", "es"], Germany: ["German", "Europe", "de", "West Germany", "West German"], England: ["English", "Europe", "gb-eng"],
  France: ["French", "Europe", "fr"], Netherlands: ["Dutch", "Europe", "nl", "Holland"], Portugal: ["Portuguese", "Europe", "pt"], Croatia: ["Croatian", "Europe", "hr", "Croat"],
  Sweden: ["Swedish", "Europe", "se", "Swede"], "Northern Ireland": ["Northern Irish", "Europe", "gb-nir"], Wales: ["Welsh", "Europe", "gb-wls"], Denmark: ["Danish", "Europe", "dk", "Dane"],
  "Czech Republic": ["Czech", "Europe", "cz", "Czechia"], Belgium: ["Belgian", "Europe", "be"], Poland: ["Polish", "Europe", "pl", "Pole"], "Soviet Union": ["Soviet", "Europe", "", "USSR", "Russia", "Russian"],
  Brazil: ["Brazilian", "South America", "br"], Argentina: ["Argentinian", "South America", "ar", "Argentine"], Uruguay: ["Uruguayan", "South America", "uy"], Chile: ["Chilean", "South America", "cl"],
  "Ivory Coast": ["Ivorian", "Africa", "ci", "Côte d’Ivoire"], Cameroon: ["Cameroonian", "Africa", "cm"], Liberia: ["Liberian", "Africa", "lr"],
  Nigeria: ["Nigerian", "Africa", "ng"], Ghana: ["Ghanaian", "Africa", "gh"], Senegal: ["Senegalese", "Africa", "sn"], Egypt: ["Egyptian", "Africa", "eg"],
};

// Positions: what may be offered as a wrong answer to each, leaving out any that could be argued for. A few players filled so many
// positions that they have a list of their own.
const [GK, CB, LB, RB, DM, AM, W, ST] = ["Goalkeeper", "Centre-back", "Left-back", "Right-back", "Defensive midfielder", "Attacking midfielder", "Winger", "Striker"];
const NOT = {
  [GK]: [CB, RB, DM, AM, ST], [CB]: [GK, DM, AM, W, ST], Sweeper: [GK, RB, W, ST], [LB]: [GK, RB, DM, ST], [RB]: [GK, CB, LB, DM, ST],
  [DM]: [GK, LB, RB, W, ST], Midfielder: [GK, CB, LB, W, ST], "Central midfielder": [GK, CB, LB, W, ST], "Deep-lying playmaker": [GK, CB, RB, W, ST],
  [AM]: [GK, CB, LB, RB, DM], "Right midfielder": [GK, CB, LB, ST], [W]: [GK, CB, LB, DM, ST], "Right winger": [GK, CB, LB, DM, ST],
  [ST]: [GK, CB, LB, DM, AM], "Second striker": [GK, CB, LB, DM], Forward: [GK, CB, LB, RB, DM],
};
const NOT_FOR = { gullit: [GK, LB, RB], matthaus: [GK, LB, W, ST], "yaya-toure": [GK, LB, W, ST], lahm: [GK, CB, W, ST], nedved: [GK, CB, RB, ST], bale: [GK, CB, RB, DM] };
const position = (p) => p.position.split(" and ")[0];

/** All the questions. The helpers come from bank.js. */
export function legendQuestions({ four, typed, words }) {
  const make = {
    name(p) {
      // players of about the same age, whatever their position, so that the choice doesn't give the position away
      const near = PLAYERS.filter((x) => x !== p).sort((a, b) => Math.abs(parseInt(a.born) - parseInt(p.born)) - Math.abs(parseInt(b.born) - parseInt(p.born))).slice(0, 14);
      return { text: "What is the name of this player?", answer: p.name,
        ...(typed() ? { accept: names(p), hint: "Type the player’s name" } : { options: four({ label: p.name }, near.map((x) => ({ label: x.name }))) }) };
    },
    country(p) {
      const [right, part, flag, ...also] = NATIONS[p.country];
      const option = ([label, , f]) => ({ label, ...(flag ? { flags: [f] } : {}) }); // the Soviet Union has no flag here, so then none is shown
      const wrong = Object.values(NATIONS).filter((n) => n[1] === part && n[0] !== right && n[2]);
      return { text: `What nationality ${p.died ? "was" : "is"} ${p.name}?`, answer: right, flags: flag ? [flag] : [],
        ...(typed() ? { accept: [right, p.country, ...also], hint: "Type a nationality or country" } : { options: four(option(NATIONS[p.country]), wrong.map(option)) }) };
    },
    position(p) {
      const right = position(p);
      return { text: `What position ${p.active ? "does" : "did"} ${p.name} mainly play?`, answer: right, more: p.position === right ? "" : `Played as ${p.position.toLowerCase()}`,
        options: four({ label: right }, (NOT_FOR[p.id] || NOT[right]).map((label) => ({ label }))) };
    },
    club(p) {
      const right = mainClub(p), all = career(p), others = all.filter((c) => c !== right);
      const more = [others.length ? `Other clubs: ${others.length > 4 ? others.slice(0, 3).join(", ") + " and more" : words(others)}` : p.career.length === 1 ? "Played for no other club at the top level" : "", p.active && p.club !== right ? `Now at ${p.club}` : ""].filter(Boolean).join(". ");
      return { text: `Which club is ${p.name} best known for?`, answer: right, more, options: four({ label: right, club: right }, CLUBS.filter((c) => !all.includes(c)).map((c) => ({ label: c, club: c }))) };
    },
  };
  return PLAYERS.flatMap((p) => {
    const set = ["name", "country", "position", "club"].map((kind) => ({ id: `legends:${kind}:${p.id}`, kind: "legend", make: () => ({ ...make[kind](p), player: p.id }) }));
    for (const q of set) q.set = set;
    return set;
  });
}
