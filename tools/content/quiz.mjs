// The pub quiz's other kinds of question: put in order, match up, pick all, slide to a number, true or false.
// Kinds are written as in laws.mjs, with the topic first: [topic, id, level, ...].
// "years" makes order and match questions out of the lists in tables.mjs, so they can't disagree with them:
//   [topic, id, level, kind, question, table, column (1 winner, 4 host), [years], what to remember]

export const years = [
  ["worldcup", "ord-win-10s", 1, "order", "Put these World Cup winners in order, earliest first.", "worldCups", 1, [2010, 2014, 2018, 2022], "Spain, Germany, France, Argentina: four different winners in a row."],
  ["worldcup", "ord-host-00s", 1, "order", "Put these World Cup hosts in order, earliest first.", "worldCups", 4, [1998, 2006, 2010, 2014], "Between France and Germany came South Korea and Japan, in 2002."],
  ["worldcup", "ord-host-80s", 2, "order", "Put these World Cup hosts in order, earliest first.", "worldCups", 4, [1982, 1986, 1990, 1994], ""],
  ["worldcup", "ord-win-70s", 2, "order", "Put these World Cup winners in order, earliest first.", "worldCups", 1, [1966, 1970, 1974, 1978], ""],
  ["worldcup", "mat-win-90s", 1, "match", "Match the World Cup to its winner.", "worldCups", 1, [1998, 2002, 2006, 2010], ""],
  ["worldcup", "mat-win-80s", 2, "match", "Match the World Cup to its winner.", "worldCups", 1, [1978, 1982, 1990, 1994], ""],
  ["worldcup", "mat-boot", 2, "match", "Match the Golden Boot winner to the World Cup.", "goldenBoots", 1, [2002, 2006, 2014, 2018], ""],
  ["ballondor", "ord-20s", 1, "order", "Put these Ballon d'Or winners in order, earliest first.", "ballonDor", 1, [2018, 2022, 2024, 2025], "Messi won in the gaps: 2019, 2021 and 2023."],
  ["ballondor", "ord-00s", 1, "order", "Put these Ballon d'Or winners in order, earliest first.", "ballonDor", 1, [2002, 2005, 2006, 2007], "Kaká was the last winner before Messi and Cristiano Ronaldo shared the next ten."],
  ["ballondor", "mat-00s", 2, "match", "Match the year to its Ballon d'Or winner.", "ballonDor", 1, [2000, 2001, 2003, 2004], ""],
  ["ballondor", "mat-90s", 2, "match", "Match the year to its Ballon d'Or winner.", "ballonDor", 1, [1993, 1995, 1996, 1998], ""],
  ["ballondor", "ord-60s", 3, "order", "Put these Ballon d'Or winners in order, earliest first.", "ballonDor", 1, [1956, 1963, 1965, 1968], ""],
  ["europe", "ord-10s", 1, "order", "Put these Champions League winners in order, earliest first.", "europeanCups", 1, [2010, 2012, 2013, 2019], ""],
  ["europe", "mat-90s", 2, "match", "Match the year to the Champions League winner.", "europeanCups", 1, [1995, 1996, 1997, 1999], ""],
  ["europe", "ord-old", 3, "order", "Put these European Cup winners in order, earliest first.", "europeanCups", 1, [1967, 1970, 1974, 1986], "Celtic, Feyenoord, Bayern's first of three in a row, and Steaua."],
  ["nations", "ord-euros", 1, "order", "Put these European champions in order, earliest first.", "euros", 1, [2004, 2012, 2016, 2020], ""],
  ["nations", "mat-euros", 2, "match", "Match the Euros to its winner.", "euros", 1, [1984, 1988, 1992, 1996], ""],
  ["premier", "ord-pl", 1, "order", "Put these Premier League champions in order, earliest first.", "premierLeague", 1, [1995, 2004, 2005, 2016], "The year is the one the season ended in."],
  ["premier", "mat-boots", 2, "match", "Match the season's end to the Premier League's top scorer.", "plBoots", 1, [2000, 2008, 2014, 2023], ""],
];

export const order = [
  ["moments", "o-scandals", 1, "Put these World Cup moments in order, earliest first.", ["Maradona's Hand of God", "Beckham kicks out at Simeone", "Zidane's headbutt", "Suárez bites Chiellini"], "1986, 1998, 2006 and 2014."],
  ["moments", "o-comebacks", 2, "Put these Champions League nights in order, earliest first.", ["United's two goals in added time", "Liverpool's comeback in Istanbul", "Barcelona 6–1 PSG", "Liverpool 4–0 Barcelona"], "1999, 2005, 2017 and 2019."],
  ["moments", "o-tech", 2, "Put these arrivals in order, earliest first.", ["Red and yellow cards", "The back-pass law", "Goal-line technology at a World Cup", "VAR at a World Cup"], "1970, 1992, 2014 and 2018."],
  ["people", "o-numbers7", 2, "Put Manchester United's number 7s in order, earliest first.", ["George Best", "Bryan Robson", "Eric Cantona", "David Beckham"], "Cristiano Ronaldo came next, in 2003.", { g: "pe_cantona-7" }],
  ["clubs", "o-founded", 3, "Put these clubs in order of age, oldest first.", ["Notts County", "Juventus", "Real Madrid", "Paris Saint-Germain"], "1862, 1897, 1902 and 1970."],
  ["people", "o-born", 2, "Put these players in order of birth, oldest first.", ["Pelé", "Diego Maradona", "Ronaldinho", "Kylian Mbappé"], "1940, 1960, 1980 and 1998."],
];

export const match = [
  ["clubs", "m-grounds", 1, "Match the ground to the club.", [["Anfield", "Liverpool"], ["San Siro", "Inter Milan"], ["Camp Nou", "Barcelona"], ["Parc des Princes", "Paris Saint-Germain"]], ""],
  ["clubs", "m-grounds2", 2, "Match the ground to the club.", [["Celtic Park", "Celtic"], ["Ibrox", "Rangers"], ["Elland Road", "Leeds United"], ["Stadium of Light", "Sunderland"]], ""],
  ["clubs", "m-names", 1, "Match the nickname to the club.", [["The Gunners", "Arsenal"], ["The Toffees", "Everton"], ["The Magpies", "Newcastle United"], ["The Red Devils", "Manchester United"]], ""],
  ["clubs", "m-cities", 1, "Match the club to its city.", [["Juventus", "Turin"], ["Sampdoria", "Genoa"], ["Lazio", "Rome"], ["Atalanta", "Bergamo"]], ""],
  ["clubs", "m-derbies", 2, "Match the derby to its city.", [["Superclásico", "Buenos Aires"], ["Old Firm", "Glasgow"], ["Fla–Flu", "Rio de Janeiro"], ["Madonnina", "Milan"]], ""],
  ["nations", "m-nick", 1, "Match the nickname to the country.", [["Azzurri", "Italy"], ["Oranje", "Netherlands"], ["Super Eagles", "Nigeria"], ["Socceroos", "Australia"]], ""],
  ["nations", "m-nick2", 2, "Match the nickname to the country.", [["Bafana Bafana", "South Africa"], ["Vatreni", "Croatia"], ["El Tri", "Mexico"], ["Black Stars", "Ghana"]], ""],
  ["people", "m-nick", 1, "Match the nickname to the player.", [["Der Kaiser", "Franz Beckenbauer"], ["O Rei", "Pelé"], ["Il Fenomeno", "Ronaldo"], ["La Pulga", "Lionel Messi"]], ""],
  ["people", "m-coach", 2, "Match the coach to the World Cup they won.", [["Carlos Alberto Parreira", "1994"], ["Marcello Lippi", "2006"], ["Vicente del Bosque", "2010"], ["Joachim Löw", "2014"]], ""],
  ["people", "m-coach-cl", 2, "Match the coach to the club they won the Champions League with.", [["Rafael Benítez", "Liverpool"], ["Jupp Heynckes", "Bayern Munich"], ["Roberto Di Matteo", "Chelsea"], ["Luis Enrique", "Barcelona"]], "Heynckes also won it with Real Madrid, and Luis Enrique with Paris Saint-Germain."],
  ["people", "m-trophies", 2, "Match the award to what it is for.", [["Puskás Award", "Best goal"], ["Kopa Trophy", "Best young player"], ["Yashin Trophy", "Best goalkeeper"], ["Pichichi", "Top scorer in Spain"]], ""],
  ["words", "m-skills", 1, "Match the skill to what you see.", [["Panenka", "Chipped penalty"], ["Rabona", "Kick behind the other leg"], ["Nutmeg", "Through the legs"], ["Trivela", "Outside of the boot"]], ""],
  ["words", "m-lang", 2, "Match the word to its language.", [["Remontada", "Spanish"], ["Catenaccio", "Italian"], ["Gegenpressing", "German"], ["Trivela", "Portuguese"]], ""],
];

export const multi = [
  ["worldcup", "x-winners", 1, "Which of these countries have won the men's World Cup?", ["Uruguay", "England", "Spain"], ["Netherlands", "Portugal", "Croatia"], "Only eight countries have: Brazil, Germany, Italy, Argentina, France, Uruguay, Spain and England."],
  ["worldcup", "x-hosts-win", 2, "Which of these won the World Cup at home?", ["England", "Argentina", "France"], ["Brazil", "Spain", "Mexico"], "England in 1966, Argentina in 1978, France in 1998. Uruguay, Italy and West Germany did as well."],
  ["ballondor", "x-winners", 1, "Which of these have won the Ballon d'Or?", ["Michael Owen", "Fabio Cannavaro", "Pavel Nedvěd"], ["Thierry Henry", "Andrés Iniesta", "Paolo Maldini"], "Henry, Iniesta and Maldini each came close: second or third."],
  ["europe", "x-winners", 2, "Which of these clubs have won the European Cup or Champions League?", ["Aston Villa", "Nottingham Forest", "Feyenoord"], ["Roma", "Atlético Madrid", "Valencia"], "Atlético have lost three finals and Valencia two."],
  ["premier", "x-winners", 1, "Which of these have won the Premier League?", ["Blackburn Rovers", "Leicester City", "Liverpool"], ["Tottenham Hotspur", "Newcastle United", "Everton"], "The other three have all been champions of England, but before 1992."],
];

export const num = [
  ["worldcup", "n-first", 1, "In which year was the first World Cup?", 1930, { lo: 1900, hi: 1960, st: 1, say: "1930", tol: 1 }, "In Uruguay, with 13 teams.", { g: "wc1930" }],
  ["premier", "n-start", 1, "In which year did the Premier League begin?", 1992, { lo: 1970, hi: 2005, st: 1, say: "1992", tol: 1 }, "It broke away from the Football League to sell its own TV rights."],
  ["europe", "n-start", 2, "In which year was the first European Cup final?", 1956, { lo: 1930, hi: 1980, st: 1, say: "1956", tol: 1 }, "Real Madrid beat Reims 4–3 in Paris, and won the next four too.", { g: "cl1956" }],
  ["nations", "n-euro", 2, "In which year was the first men's Euros?", 1960, { lo: 1930, hi: 1990, st: 1, say: "1960", tol: 1 }, "Four teams went to France, and the Soviet Union won.", { g: "eu1960" }],
  ["worldcup", "n-women", 2, "In which year was the first Women's World Cup?", 1991, { lo: 1960, hi: 2010, st: 1, say: "1991", tol: 1 }, "In China.", { g: "ww1991" }],
  ["moments", "n-sheffield", 3, "In which year was the world's oldest football club, Sheffield FC, founded?", 1857, { lo: 1820, hi: 1900, st: 1, say: "1857", tol: 3 }, "Six years before the FA wrote its first laws.", { g: "cl_sheffield-fc" }],
];

export const tf = [
  ["worldcup", "t-ned", 1, "The Netherlands have never won the men's World Cup.", true, "They lost the finals of 1974, 1978 and 2010."],
  ["worldcup", "t-ita", 2, "Italy missed the World Cup in 2018, 2022 and 2026.", true, "Four-time champions, and beaten in the play-offs each time."],
  ["clubs", "t-nou", 2, "River Plate have never been relegated.", false, "They went down in 2011, for the first time, and came straight back up."],
  ["clubs", "t-tott", 2, "The Milan clubs own separate stadiums.", false, "They have shared the San Siro since 1947."],
  ["people", "t-messi-club", 1, "Lionel Messi has won the Champions League only with Barcelona.", true, "Four times. He never won it with Paris Saint-Germain."],
  ["people", "t-ibra", 2, "Zlatan Ibrahimović never won the Champions League.", true, "Not with Ajax, Juventus, Inter, Barcelona, Milan, PSG or Manchester United."],
  ["nations", "t-chile", 2, "Chile's first two Copa América titles both came against Argentina on penalties.", true, "In 2015 and 2016."],
  ["moments", "t-puskas", 3, "The first World Cup final was played with one ball.", false, "Argentina and Uruguay each wanted their own, so they used one in each half.", { g: "wc1930" }],
];
