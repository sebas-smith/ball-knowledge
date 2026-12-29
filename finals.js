// The finals: runner-up, its flag file, [winner's goals, runner-up's goals], date, stadium, city, the winner's scorers,
// the runner-up's scorers, then { aet, pens: [winner, runner-up], note }. Checked against Wikipedia on 29 December 2026.
export const FINALS = {
  2026: ["Argentina", "ar", [1, 0], "19 July 2026", "MetLife Stadium", "East Rutherford, New Jersey", ["Ferran Torres 106′"], [], { aet: true }],
  2022: ["France", "fr", [3, 3], "18 December 2022", "Lusail Stadium", "Lusail", ["Lionel Messi 23′ (pen), 108′", "Ángel Di María 36′"], ["Kylian Mbappé 80′ (pen), 81′, 118′ (pen)"], { aet: true, pens: [4, 2] }],
  2018: ["Croatia", "hr", [4, 2], "15 July 2018", "Luzhniki Stadium", "Moscow", ["Mario Mandžukić 18′ (own goal)", "Antoine Griezmann 38′ (pen)", "Paul Pogba 59′", "Kylian Mbappé 65′"], ["Ivan Perišić 28′", "Mario Mandžukić 69′"]],
  2014: ["Argentina", "ar", [1, 0], "13 July 2014", "Maracanã Stadium", "Rio de Janeiro", ["Mario Götze 113′"], [], { aet: true }],
  2010: ["Netherlands", "nl", [1, 0], "11 July 2010", "Soccer City", "Johannesburg", ["Andrés Iniesta 116′"], [], { aet: true }],
  2006: ["France", "fr", [1, 1], "9 July 2006", "Olympiastadion", "Berlin", ["Marco Materazzi 19′"], ["Zinedine Zidane 7′ (pen)"], { aet: true, pens: [5, 3] }],
  2002: ["Germany", "de", [2, 0], "30 June 2002", "International Stadium", "Yokohama", ["Ronaldo 67′, 79′"], []],
  1998: ["Brazil", "br", [3, 0], "12 July 1998", "Stade de France", "Saint-Denis", ["Zinedine Zidane 27′, 45+1′", "Emmanuel Petit 90+3′"], []],
  1994: ["Italy", "it", [0, 0], "17 July 1994", "Rose Bowl", "Pasadena, California", [], [], { aet: true, pens: [3, 2] }],
  1990: ["Argentina", "ar", [1, 0], "8 July 1990", "Stadio Olimpico", "Rome", ["Andreas Brehme 85′ (pen)"], []],
  1986: ["West Germany", "de", [3, 2], "29 June 1986", "Estadio Azteca", "Mexico City", ["José Luis Brown 23′", "Jorge Valdano 56′", "Jorge Burruchaga 84′"], ["Karl-Heinz Rummenigge 74′", "Rudi Völler 81′"]],
  1982: ["West Germany", "de", [3, 1], "11 July 1982", "Santiago Bernabéu", "Madrid", ["Paolo Rossi 57′", "Marco Tardelli 69′", "Alessandro Altobelli 81′"], ["Paul Breitner 83′"]],
  1978: ["Netherlands", "nl", [3, 1], "25 June 1978", "River Plate Stadium", "Buenos Aires", ["Mario Kempes 38′, 105′", "Daniel Bertoni 115′"], ["Dick Nanninga 82′"], { aet: true }],
  1974: ["Netherlands", "nl", [2, 1], "7 July 1974", "Olympiastadion", "Munich", ["Paul Breitner 25′ (pen)", "Gerd Müller 43′"], ["Johan Neeskens 2′ (pen)"]],
  1970: ["Italy", "it", [4, 1], "21 June 1970", "Estadio Azteca", "Mexico City", ["Pelé 18′", "Gérson 66′", "Jairzinho 71′", "Carlos Alberto 86′"], ["Roberto Boninsegna 37′"]],
  1966: ["West Germany", "de", [4, 2], "30 July 1966", "Wembley Stadium", "London", ["Geoff Hurst 18′, 101′, 120′", "Martin Peters 78′"], ["Helmut Haller 12′", "Wolfgang Weber 89′"], { aet: true }],
  1962: ["Czechoslovakia", "cz", [3, 1], "17 June 1962", "Estadio Nacional", "Santiago", ["Amarildo 17′", "Zito 69′", "Vavá 78′"], ["Josef Masopust 15′"]],
  1958: ["Sweden", "se", [5, 2], "29 June 1958", "Råsunda Stadium", "Solna", ["Vavá 9′, 32′", "Pelé 55′, 90′", "Mário Zagallo 68′"], ["Nils Liedholm 4′", "Agne Simonsson 80′"]],
  1954: ["Hungary", "hu", [3, 2], "4 July 1954", "Wankdorf Stadium", "Bern", ["Max Morlock 10′", "Helmut Rahn 18′, 84′"], ["Ferenc Puskás 6′", "Zoltán Czibor 8′"]],
  1950: ["Brazil", "br", [2, 1], "16 July 1950", "Maracanã Stadium", "Rio de Janeiro", ["Juan Alberto Schiaffino 66′", "Alcides Ghiggia 79′"], ["Friaça 47′"], { note: "There was no official final in 1950. A group of four teams played for the trophy, and this match decided it." }],
  1938: ["Hungary", "hu", [4, 2], "19 June 1938", "Stade Olympique de Colombes", "Paris", ["Gino Colaussi 6′, 35′", "Silvio Piola 16′, 82′"], ["Pál Titkos 8′", "György Sárosi 70′"]],
  1934: ["Czechoslovakia", "cz", [2, 1], "10 June 1934", "Stadio Nazionale PNF", "Rome", ["Raimundo Orsi 81′", "Angelo Schiavio 95′"], ["Antonín Puč 71′"], { aet: true }],
  1930: ["Argentina", "ar", [4, 2], "30 July 1930", "Estadio Centenario", "Montevideo", ["Pablo Dorado 12′", "Pedro Cea 57′", "Santos Iriarte 68′", "Héctor Castro 89′"], ["Carlos Peucelle 20′", "Guillermo Stábile 37′"]],
};

// FIFA's own highlights of each final on YouTube: video id and length. FIFA blocks its videos from playing inside other
// websites (all checked on 29 December 2026), so the app links to them instead.
export const HIGHLIGHTS = {
  2026: ["6HaHNYjnghE", "1:58"], 2022: ["zhEWqfP6V_w", "2:08"], 2018: ["0rtw9uCevMg", "12:14"], 2014: ["Go75btfNyew", "10:00"],
  2010: ["lo8_Ox0YkWI", "10:13"], 2006: ["cfRkHzhM4vE", "13:51"], 2002: ["rL9JCz7S8Jg", "12:29"], 1998: ["fE8AEnbvn9s", "10:22"],
  1994: ["nHa7rvmBprI", "10:01"], 1990: ["EpEPMlkpUyQ", "25:45"], 1986: ["Fw1zBZC--AY", "11:18"], 1982: ["Tv4SDyOBB9E", "1:03"],
  1978: ["g4v4GlEA2yQ", "10:01"], 1974: ["oIQaqzVKz0c", "10:00"], 1970: ["xZRdegSdrBI", "22:49"], 1966: ["FMDuHPvNtgg", "2:50"],
  1962: ["FnV_ezpSMI0", "3:15"], 1958: ["JE2xPzeSiBc", "1:03"], 1954: ["7KQc2W8DNog", "1:03"], 1950: ["Pu1WanatiAM", "2:12"],
  1938: ["dbJIqjny2Jk", "1:39"], 1934: ["EBwZv0eFrCM", "0:57"], 1930: ["3gELBavbzWQ", "2:41"],
};
