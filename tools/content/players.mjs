// The Players section: who to know about, by group and position. tools/build.mjs checks it and writes data/players.js.
//
//   n     name, spelt as in pictures.mjs (that is how the photo is found; without one the page draws a shirt)
//   c     country, as in pictures.mjs            b, d  born and died        h  height in metres
//   p     G, D, M or F, then the position in words
//   job   the clubs, oldest first: "1964–1977 Bayern Munich (a note, such as a loan)". An open year, "2023–", is where they are now
//   caps  first year, last year (none while still playing for their country), caps, goals; a second row for a second country
//   good  what they are best at, in our words: nobody publishes an official rating       won  the main honours
//   why   why to know them                      now  what they do today, for some who have retired
//   v     the YouTube video; what is known about each is in `videos` at the end
//
// Correct on this day. Whoever is still playing goes out of date with every transfer window and every international.
export const asOf = "2026-12-27";
export const groups = [["legend", "Legends"], ["now", "Current greats"], ["kid", "Wonderkids"]];

export const legend = [
  // Goalkeepers
  { n: "Lev Yashin", c: "Soviet Union", b: "1929-10-22", d: "1990-03-20", h: 1.89, p: "G Goalkeeper", job: ["1950–1970 Dynamo Moscow"], caps: ["1954 1970 74 0"],
    good: ["Commanding the whole penalty area", "Reflexes", "Rushing out to clear, long before others did"], won: ["Ballon d'Or 1963", "Euro 1960", "Olympic gold 1956", "Soviet league, five times"],
    why: "The Black Spider, and still the only goalkeeper to win the Ballon d'Or. The award for the world's best goalkeeper carries the name.", v: "Crdat6VM2HA" },
  { n: "Gianluigi Buffon", c: "Italy", b: "1978-01-28", h: 1.92, p: "G Goalkeeper", job: ["1995–2001 Parma", "2001–2018 Juventus", "2018–2019 Paris Saint-Germain", "2019–2021 Juventus", "2021–2023 Parma"], caps: ["1997 2018 176 0"],
    good: ["Positioning", "Reflexes", "Organising a defence", "Staying at the top for over 20 years"], won: ["World Cup 2006", "Serie A, ten times", "UEFA Cup 1999"],
    why: "First played in Serie A at 17 and stopped at 45. The one big prize that got away was the Champions League: three finals, three defeats.", v: "8-YBByPKRrA" },
  { n: "Iker Casillas", c: "Spain", b: "1981-05-20", h: 1.85, p: "G Goalkeeper", job: ["1999–2015 Real Madrid", "2015–2020 Porto"], caps: ["2000 2016 167 0"],
    good: ["Lightning reflexes", "One against one", "Nerve in big games"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League, three times", "La Liga, five times"],
    why: "Captain for all three of Spain's titles between 2008 and 2012. A toe that stopped Arjen Robben kept the 2010 final goalless.", v: "dJwsP2c0AHE" },
  { n: "Peter Schmeichel", c: "Denmark", b: "1963-11-18", h: 1.93, p: "G Goalkeeper", job: ["1981–1984 Gladsaxe-Hero", "1984–1987 Hvidovre", "1987–1991 Brøndby", "1991–1999 Manchester United", "1999–2001 Sporting CP", "2001–2002 Aston Villa", "2002–2003 Manchester City"], caps: ["1987 2001 129 1"],
    good: ["Spreading himself in a star shape", "Huge throws that start attacks", "Presence and shouting"], won: ["Euro 1992", "Champions League 1999", "Premier League, five times"],
    why: "Won Euro 92 with a Denmark side called up at short notice to replace Yugoslavia, then captained United in the 1999 Champions League final, his last game for the club.", v: "ZxX3MyApITQ" },
  // Defenders
  { n: "Franz Beckenbauer", c: "West Germany", b: "1945-09-11", d: "2024-01-07", h: 1.81, p: "D Sweeper", job: ["1964–1977 Bayern Munich", "1977–1980 New York Cosmos", "1980–1982 Hamburger SV", "1983 New York Cosmos"], caps: ["1965 1977 103 14"],
    good: ["Reading the game", "Carrying the ball out of defence", "Passing with the outside of the foot", "Leading"], won: ["World Cup 1974, and 1990 as manager", "Euro 1972", "European Cup, three times", "Ballon d'Or 1972 and 1976"],
    why: "Der Kaiser made the sweeper an attacking job: win it, step forward, start the move. Won the World Cup as captain and as manager.", v: "YbXq8ntNkxw" },
  { n: "Paolo Maldini", c: "Italy", b: "1968-06-26", h: 1.86, p: "D Left-back and centre-back", job: ["1984–2009 Milan"], caps: ["1988 2002 126 7"],
    good: ["Positioning, so he rarely had to slide", "Timing", "Equally sure with both feet", "Lasting: 25 seasons at the top"], won: ["European Cup and Champions League, five times", "Serie A, seven times"],
    why: "The model defender, at one club for life. The one to study for how much can be done by standing in the right place.", v: "HIu5W1h05Q8" },
  { n: "Franco Baresi", c: "Italy", b: "1960-05-08", d: "2026-07-31", h: 1.76, p: "D Centre-back and sweeper", job: ["1977–1997 Milan"], caps: ["1982 1994 81 1"],
    good: ["Reading the game", "Leading the offside line", "Tackling", "Bringing the ball out"], won: ["European Cup and Champions League, three times", "Serie A, six times", "World Cup 1982, in the squad"],
    why: "Captain of the back line that Arrigo Sacchi's Milan was built on, and proof that a centre-back needn't be tall. Second for the 1989 Ballon d'Or.", v: "JI4sYqkUAwg" },
  { n: "Bobby Moore", c: "England", b: "1941-04-12", d: "1993-02-24", h: 1.78, p: "D Centre-back", job: ["1958–1974 West Ham United", "1974–1977 Fulham", "1976–1983 Short spells, mostly in the United States"], caps: ["1962 1973 108 2"],
    good: ["Reading what comes next", "Clean tackling", "Calm passing out from the back"], won: ["World Cup 1966", "Cup Winners' Cup 1965", "FA Cup 1964"],
    why: "England's World Cup-winning captain. The tackle on Jairzinho at the 1970 World Cup is still shown as the perfect one.", v: "lPJZu4GJLpk" },
  { n: "Cafu", c: "Brazil", b: "1970-06-07", h: 1.76, p: "D Right-back", job: ["1989–1994 São Paulo", "1995 Real Zaragoza", "1995 Juventude", "1995–1997 Palmeiras", "1997–2003 Roma", "2003–2008 Milan"], caps: ["1990 2006 142 5"],
    good: ["Running all day", "Overlapping", "Crossing on the move"], won: ["World Cup 1994 and 2002", "Champions League 2007", "Serie A 2001 and 2004"],
    why: "The only man to play in three World Cup finals in a row, and captain in 2002. Brazil's most capped man.", v: "-PSp7frWJEw" },
  { n: "Roberto Carlos", c: "Brazil", b: "1973-04-10", h: 1.68, p: "D Left-back", job: ["1991–1993 União São João", "1993–1995 Palmeiras", "1995–1996 Inter Milan", "1996–2007 Real Madrid", "2007–2009 Fenerbahçe", "2010–2011 Corinthians", "2011–2012 Anzhi Makhachkala", "2015–2016 Delhi Dynamos"], caps: ["1992 2006 125 10"],
    good: ["Shooting power", "Free kicks hit with the outside of the foot", "Pace up and down the wing"], won: ["World Cup 2002", "Champions League, three times", "La Liga, four times"],
    why: "A left-back who attacked like a winger. The 1997 free kick against France that bent round the wall is the most famous ever taken.", v: "4nIMaOamFeI" },
  { n: "Philipp Lahm", c: "Germany", b: "1983-11-11", h: 1.7, p: "D Full-back and midfielder", job: ["2002–2017 Bayern Munich (on loan at VfB Stuttgart, 2003–2005)"], caps: ["2004 2014 113 5"],
    good: ["Game intelligence", "Almost never losing the ball", "Playing either side, or midfield"], won: ["World Cup 2014", "Champions League 2013", "Bundesliga, eight times"],
    why: "Lifted the World Cup and retired from Germany days later. Pep Guardiola moved him into midfield because he understood everything.", v: "Th3QotHgv2Y" },
  { n: "Fabio Cannavaro", c: "Italy", b: "1973-09-13", h: 1.76, p: "D Centre-back", job: ["1991–1995 Napoli", "1995–2002 Parma", "2002–2004 Inter Milan", "2004–2006 Juventus", "2006–2009 Real Madrid", "2009–2010 Juventus", "2010–2011 Al Ahli Dubai"], caps: ["1997 2010 136 2"],
    good: ["Marking", "Anticipation", "Winning headers despite his height"], won: ["World Cup 2006", "Ballon d'Or 2006", "La Liga, twice", "UEFA Cup 1999"],
    why: "Captain of the 2006 world champions, and the last defender to win the Ballon d'Or.", now: "Coach of Uzbekistan", v: "c84tuMHtuWM" },
  { n: "Carles Puyol", c: "Spain", b: "1978-04-13", h: 1.78, p: "D Centre-back", job: ["1999–2014 Barcelona"], caps: ["2000 2013 100 3"],
    good: ["Bravery", "Heading", "Leading by example"], won: ["World Cup 2010", "Euro 2008", "Champions League, three times", "La Liga, six times"],
    why: "The fighter in a side of artists, and captain of Barcelona's best years. A thumping header beat Germany in the 2010 World Cup semi-final.", v: "j1wWN_7KuNg" },
  { n: "Sergio Ramos", c: "Spain", b: "1986-03-30", h: 1.84, p: "D Centre-back", job: ["2004–2005 Sevilla", "2005–2021 Real Madrid", "2021–2023 Paris Saint-Germain", "2023–2024 Sevilla", "2025 Monterrey"], caps: ["2005 2021 180 23"],
    good: ["Heading at both ends", "Penalties", "Aggression", "Turning up when it matters"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League, four times", "La Liga, five times"],
    why: "A centre-back with over 100 career goals. The 93rd-minute header in the 2014 final saved Real Madrid's tenth European Cup. Spain's most capped player.", now: "Without a club since leaving Monterrey", v: "kFcGD-4bUK4" },
  // Midfielders
  { n: "Zinedine Zidane", c: "France", b: "1972-06-23", h: 1.85, p: "M Attacking midfielder", job: ["1989–1992 Cannes", "1992–1996 Bordeaux", "1996–2001 Juventus", "2001–2006 Real Madrid"], caps: ["1994 2006 108 31"],
    good: ["First touch", "Balance and the roulette turn", "Finding a pass under pressure", "Big finals"], won: ["World Cup 1998", "Euro 2000", "Champions League 2002", "Ballon d'Or 1998"],
    why: "Two headers won the 1998 World Cup final and a left-foot volley the 2002 Champions League final. The last act was a red card in the 2006 World Cup final.", now: "Coach of France", v: "VyHlj8aD3kE" },
  { n: "Xavi", c: "Spain", b: "1980-01-25", h: 1.7, p: "M Central midfielder", job: ["1998–2015 Barcelona", "2015–2019 Al Sadd"], caps: ["2000 2014 133 13"],
    good: ["Passing", "Looking around before the ball comes", "Setting the tempo", "Keeping the ball"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League, four times", "La Liga, eight times"],
    why: "The brain of tiki-taka. Watch the head, not the feet: it never stops turning to see where the space is.", v: "hmlBSh0KdAQ" },
  { n: "Andrés Iniesta", c: "Spain", b: "1984-05-11", h: 1.71, p: "M Central and attacking midfielder", job: ["2002–2018 Barcelona", "2018–2023 Vissel Kobe", "2023–2024 Emirates"], caps: ["2006 2018 131 13"],
    good: ["Dribbling through tight spaces", "La croqueta, foot to foot past a man", "Killer passes", "Calm"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League, four times", "La Liga, nine times"],
    why: "Scored the goal that won Spain's first World Cup, in extra time in 2010.", now: "Coach of Gulf United", v: "JXsATcfVeSk" },
  { n: "Sergio Busquets", c: "Spain", b: "1988-07-16", h: 1.89, p: "M Defensive midfielder", job: ["2008–2023 Barcelona", "2023–2025 Inter Miami"], caps: ["2009 2022 143 2"],
    good: ["Positioning", "One-touch passing", "Disguising where the pass will go", "Winning the ball by being there first"], won: ["World Cup 2010", "Euro 2012", "Champions League, three times", "La Liga, nine times", "MLS Cup 2025"],
    why: "The model holding midfielder: never fast, always early. Study him to see how a number 6 makes everyone else's game easier.", now: "Assistant coach at Barcelona B", v: "aD0uh6OwIjU" },
  { n: "Andrea Pirlo", c: "Italy", b: "1979-05-19", h: 1.77, p: "M Deep-lying playmaker", job: ["1995–1998 Brescia", "1998–2001 Inter Milan (on loan at Reggina and Brescia)", "2001–2011 Milan", "2011–2015 Juventus", "2015–2017 New York City"], caps: ["2002 2015 116 13"],
    good: ["Long passing", "Free kicks", "Composure", "Always having time"], won: ["World Cup 2006", "Champions League, twice", "Serie A, six times"],
    why: "The regista: a playmaker who sat in front of the defence and ran games from there. Chipped a penalty down the middle against England at Euro 2012.", v: "R1dwKuyA-lk" },
  { n: "Lothar Matthäus", c: "Germany", b: "1961-03-21", h: 1.74, p: "M Midfielder, later sweeper", job: ["1979–1984 Borussia Mönchengladbach", "1984–1988 Bayern Munich", "1988–1992 Inter Milan", "1992–2000 Bayern Munich", "2000 MetroStars"], caps: ["1980 2000 150 23"],
    good: ["Driving runs from deep", "Long shots", "Tackling", "Doing every midfield job"], won: ["World Cup 1990", "Ballon d'Or 1990", "Euro 1980", "Bundesliga titles in both spells at Bayern", "Serie A 1989"],
    why: "Captain of the 1990 world champions, and played at five World Cups. The complete box-to-box midfielder.", v: "zBSbqFx9l5o" },
  { n: "Michel Platini", c: "France", b: "1955-06-21", h: 1.79, p: "M Attacking midfielder", job: ["1972–1979 Nancy", "1979–1982 Saint-Étienne", "1982–1987 Juventus"], caps: ["1976 1987 72 41"],
    good: ["Goals from midfield", "Free kicks", "Passing and vision"], won: ["Euro 1984", "Ballon d'Or 1983, 1984 and 1985", "European Cup 1985", "Serie A, twice"],
    why: "Scored nine goals in five games as France won Euro 1984. Later the president of UEFA.", v: "lSnnmFI9cRM" },
  { n: "Zico", c: "Brazil", b: "1953-03-03", h: 1.72, p: "M Attacking midfielder", job: ["1971–1983 Flamengo", "1983–1985 Udinese", "1985–1989 Flamengo", "1991–1994 Kashima Antlers"], caps: ["1976 1986 71 48"],
    good: ["Free kicks", "Finishing", "Through balls"], won: ["Copa Libertadores 1981", "Intercontinental Cup 1981", "Brazilian league, 1980, 1982 and 1983"],
    why: "Star of the loved Brazil side of 1982, often called the best team not to win the World Cup. Helped make football popular in Japan.", v: "ZV1kSfshqFY" },
  { n: "Ruud Gullit", c: "Netherlands", b: "1962-09-01", h: 1.91, p: "M Midfielder and forward", job: ["1979–1982 Haarlem", "1982–1985 Feyenoord", "1985–1987 PSV Eindhoven", "1987–1994 Milan (on loan at Sampdoria, 1993)", "1994–1995 Sampdoria", "1995–1998 Chelsea"], caps: ["1981 1994 66 17"],
    good: ["Power and athleticism", "Heading", "Playing anywhere"], won: ["Euro 1988", "Ballon d'Or 1987", "European Cup, twice", "Serie A, three times"],
    why: "Captain of the Netherlands' only title, heading the first goal of the final. Total football in one player.", v: "PZOQs_C6IhA" },
  { n: "Frank Rijkaard", c: "Netherlands", b: "1962-09-30", h: 1.9, p: "M Defensive midfielder and centre-back", job: ["1980–1987 Ajax", "1987–1988 Sporting CP (on loan at Real Zaragoza)", "1988–1993 Milan", "1993–1995 Ajax"], caps: ["1981 1994 73 10"],
    good: ["Winning the ball", "Strength", "Playing it forward cleanly", "Timing runs into the box"], won: ["Euro 1988", "European Cup and Champions League, three times", "Dutch league, five times", "Serie A, twice"],
    why: "The balance in the great Milan side, and scorer of the only goal in the 1990 European Cup final. Coached Barcelona to the 2006 Champions League.", v: "ILQ2lpZfrso" },
  { n: "Bobby Charlton", c: "England", b: "1937-10-11", d: "2023-10-21", h: 1.73, p: "M Attacking midfielder and forward", job: ["1956–1973 Manchester United", "1974–1975 Preston North End"], caps: ["1958 1970 106 49"],
    good: ["Long shots with either foot", "Gliding past players", "Sportsmanship"], won: ["World Cup 1966", "Ballon d'Or 1966", "European Cup 1968", "English league, three times"],
    why: "Survived the Munich air disaster in 1958 and scored twice when United won the European Cup ten years later. England's record scorer for 45 years.", v: "T1O2vagV_cs" },
  { n: "Steven Gerrard", c: "England", b: "1980-05-30", h: 1.85, p: "M Central midfielder", job: ["1998–2015 Liverpool", "2015–2016 LA Galaxy"], caps: ["2000 2014 114 21"],
    good: ["Long shots", "Hollywood passes across the pitch", "Tackling", "Dragging a team back into a game"], won: ["Champions League 2005", "UEFA Cup 2001", "FA Cup, twice", "League Cup, three times"],
    why: "Began the comeback from 3–0 down in Istanbul in 2005, as captain. The Premier League was the one that got away.", v: "XaobZYorigo" },
  { n: "Frank Lampard", c: "England", b: "1978-06-20", h: 1.84, p: "M Box-to-box midfielder", job: ["1995–2001 West Ham United", "2001–2014 Chelsea", "2014–2015 Manchester City", "2015–2016 New York City"], caps: ["1999 2014 106 29"],
    good: ["Arriving late in the box", "Finishing", "Stamina", "Penalties"], won: ["Champions League 2012", "Premier League, three times", "FA Cup, four times"],
    why: "Chelsea's record scorer, from midfield. The one to copy for the timing of a run into the box.", now: "Manager of Coventry City", v: "cSYGVnhEkR4" },
  { n: "Paul Scholes", c: "England", b: "1974-11-16", h: 1.68, p: "M Central midfielder", job: ["1993–2011 Manchester United", "2012–2013 Manchester United"], caps: ["1997 2004 66 14"],
    good: ["Passing at any range", "Volleys and long shots", "One touch"], won: ["Premier League, 11 times", "Champions League, twice", "FA Cup, three times"],
    why: "The midfielder other midfielders admired. Tackling was the weak spot. Retired in 2011, came back months later and won another title.", v: "8hV5a7sM4wg" },
  { n: "Patrick Vieira", c: "France", b: "1976-06-23", h: 1.92, p: "M Central midfielder", job: ["1993–1995 Cannes", "1995–1996 Milan", "1996–2005 Arsenal", "2005–2006 Juventus", "2006–2010 Inter Milan", "2010–2011 Manchester City"], caps: ["1997 2009 107 6"],
    good: ["Winning the ball with long legs", "Carrying it through midfield", "Strength"], won: ["World Cup 1998", "Euro 2000", "Premier League, three times", "FA Cup, five times", "Serie A, four times"],
    why: "Captain of Arsenal's unbeaten champions of 2003–04. The rivalry with Roy Keane boiled over in the Highbury tunnel in 2005.", now: "Coach of Senegal", v: "9rRftxszLe4" },
  { n: "Roy Keane", c: "Republic of Ireland", b: "1971-08-10", h: 1.8, p: "M Central midfielder", job: ["1989–1990 Cobh Ramblers", "1990–1993 Nottingham Forest", "1993–2005 Manchester United", "2005–2006 Celtic"], caps: ["1991 2005 67 9"],
    good: ["Tackling", "Simple, quick passing", "Demanding more of everyone"], won: ["Premier League, seven times", "FA Cup, four times", "Champions League 1999"],
    why: "The hardest captain of the Premier League era. Headed the goal that began the comeback from two down at Juventus in the 1999 semi-final, a night when a booking ruled him out of the final.", v: "QxfCoCXocLA" },
  { n: "Paul Gascoigne", c: "England", b: "1967-05-27", h: 1.77, p: "M Attacking midfielder", job: ["1985–1988 Newcastle United", "1988–1992 Tottenham Hotspur", "1992–1995 Lazio", "1995–1998 Rangers", "1998–2000 Middlesbrough", "2000–2002 Everton", "2002–2004 Short spells at Burnley, in China and at Boston United"], caps: ["1988 1998 57 10"],
    good: ["Dribbling", "Free kicks", "Trying what no one else would"], won: ["FA Cup 1991", "Scottish league, twice"],
    why: "The most gifted English player of the era, and its most loved. Tears at the 1990 World Cup, and the flick and volley against Scotland at Euro 96.", v: "Lg2w0kmbtZc" },
  { n: "David Beckham", c: "England", b: "1975-05-02", h: 1.83, p: "M Right midfielder", job: ["1992–2003 Manchester United", "2003–2007 Real Madrid", "2007–2012 LA Galaxy (on loan at Milan, 2009 and 2010)", "2013 Paris Saint-Germain"], caps: ["1996 2009 115 17"],
    good: ["Crossing", "Free kicks", "Long passing", "Work rate"], won: ["Premier League, six times", "Champions League 1999", "La Liga 2007", "MLS Cup, twice"],
    why: "Perhaps the best crosser there has been, without needing to beat a man first. The late free kick against Greece took England to the 2002 World Cup.", now: "Co-owner of Inter Miami", v: "KdvLSCahvM0" },
  { n: "Luís Figo", c: "Portugal", b: "1972-11-04", h: 1.8, p: "M Winger", job: ["1989–1995 Sporting CP", "1995–2000 Barcelona", "2000–2005 Real Madrid", "2005–2009 Inter Milan"], caps: ["1991 2006 127 32"],
    good: ["Dribbling", "Crossing", "Changing direction"], won: ["Ballon d'Or 2000", "Champions League 2002", "La Liga, four times", "Serie A, four times"],
    why: "Left Barcelona for Real Madrid in 2000, among the most hated transfers ever. A pig's head was thrown from the crowd when he went back.", v: "bvqWoCaOOyw" },
  { n: "Kaká", c: "Brazil", b: "1982-04-22", h: 1.86, p: "M Attacking midfielder", job: ["2000–2003 São Paulo", "2003–2009 Milan", "2009–2013 Real Madrid", "2013–2014 Milan", "2014–2017 Orlando City (first on loan at São Paulo)"], caps: ["2002 2016 92 29"],
    good: ["Running with the ball at speed", "Long shots", "Through balls"], won: ["Ballon d'Or 2007", "Champions League 2007", "World Cup 2002", "Serie A 2004", "La Liga 2012"],
    why: "The last Ballon d'Or winner before Messi and Ronaldo shared the next ten.", v: "I0BDsr6Ax6Q" },
  { n: "Ryan Giggs", c: "Wales", b: "1973-11-29", h: 1.79, p: "M Left winger", job: ["1990–2014 Manchester United"], caps: ["1991 2007 64 12"],
    good: ["Dribbling at full speed", "Balance", "Reinventing himself as he aged"], won: ["Premier League, 13 times", "Champions League, twice", "FA Cup, four times"],
    why: "More Premier League titles than anyone. Ran through the Arsenal defence to win the 1999 FA Cup semi-final.", v: "XgPJ8g05qOw" },
  // Forwards
  { n: "Pelé", c: "Brazil", b: "1940-10-23", d: "2022-12-29", h: 1.73, p: "F Forward", job: ["1956–1974 Santos", "1975–1977 New York Cosmos"], caps: ["1957 1971 92 77"],
    good: ["Finishing with both feet and the head", "Dribbling", "Vision", "Jumping"], won: ["World Cup 1958, 1962 and 1970", "Copa Libertadores, twice", "Brazilian league, six times"],
    why: "The only player with three World Cups. Scored twice in the 1958 final aged 17.", v: "y7bMkaYANsw" },
  { n: "Diego Maradona", c: "Argentina", b: "1960-10-30", d: "2020-11-25", h: 1.65, p: "F Attacking midfielder and forward", job: ["1976–1981 Argentinos Juniors", "1981–1982 Boca Juniors", "1982–1984 Barcelona", "1984–1991 Napoli", "1992–1993 Sevilla", "1993–1994 Newell's Old Boys", "1995–1997 Boca Juniors"], caps: ["1977 1994 91 34"],
    good: ["Dribbling", "Low balance, impossible to knock over", "Left foot", "Passing"], won: ["World Cup 1986", "Serie A, twice", "UEFA Cup 1989"],
    why: "Scored the Hand of God and the Goal of the Century four minutes apart against England in 1986. Took Napoli to their first two titles.", v: "XegYZ8y3xMY" },
  { n: "Johan Cruyff", c: "Netherlands", b: "1947-04-25", d: "2016-03-24", h: 1.78, p: "F Forward", job: ["1964–1973 Ajax", "1973–1978 Barcelona", "1979 Los Angeles Aztecs", "1980–1981 Washington Diplomats", "1981 Levante", "1981–1983 Ajax", "1983–1984 Feyenoord"], caps: ["1966 1977 48 33"],
    good: ["Seeing the game before others", "Acceleration", "The Cruyff turn", "Directing team-mates"], won: ["Ballon d'Or 1971, 1973 and 1974", "European Cup, three times", "Dutch league, nine times", "La Liga 1974"],
    why: "The face of total football. As coach, gave Barcelona their first European Cup in 1992 and the style they still play.", v: "25rv6hZK-1A" },
  { n: "Alfredo Di Stéfano", c: "Argentina", b: "1926-07-04", d: "2014-07-07", h: 1.78, p: "F Forward", job: ["1945–1949 River Plate (on loan at Huracán, 1946)", "1949–1953 Millonarios", "1953–1964 Real Madrid", "1964–1966 Espanyol"], caps: ["1947 1947 6 6", "Spain 1957 1961 31 23"],
    good: ["Stamina", "Playing all over the pitch", "Finishing"], won: ["European Cup, five times in a row", "Ballon d'Or 1957 and 1959", "La Liga, eight times"],
    why: "Scored in each of the first five European Cup finals, all won by Real Madrid. Defended, created and finished, decades before that was normal.", v: "b8-Vem_3BhI" },
  { n: "Ferenc Puskás", c: "Hungary", b: "1927-04-01", d: "2006-11-17", h: 1.72, p: "F Forward", job: ["1943–1956 Honvéd", "1958–1966 Real Madrid"], caps: ["1945 1956 85 84", "Spain 1961 1962 4 0"],
    good: ["Left-foot shooting", "The drag-back", "Close control"], won: ["European Cup, three times", "La Liga, five times", "Olympic gold 1952", "World Cup runner-up 1954"],
    why: "Captain of the Hungary side that beat England 6–3 at Wembley in 1953. The award for the best goal of the year carries the name.", v: "sNu61VEPdfU" },
  { n: "Eusébio", c: "Portugal", b: "1942-01-25", d: "2014-01-05", h: 1.75, p: "F Striker", job: ["1961–1975 Benfica", "1975–1979 Short spells in North America and Portugal"], caps: ["1961 1973 64 41"],
    good: ["Pace", "Shooting power", "Finishing"], won: ["Ballon d'Or 1965", "European Cup 1962", "Portuguese league, 11 times", "World Cup top scorer 1966"],
    why: "Born in Mozambique. Scored nine at the 1966 World Cup, four of them when Portugal came from 3–0 down to beat North Korea.", v: "5yySFaJe1yg" },
  { n: "Garrincha", c: "Brazil", b: "1933-10-28", d: "1983-01-20", h: 1.69, p: "F Right winger", job: ["1953–1965 Botafogo", "1966 Corinthians", "1968–1969 Flamengo", "1971–1972 Olaria"], caps: ["1955 1966 50 12"],
    good: ["Dribbling", "The same feint, again and again, and it always worked", "Crossing"], won: ["World Cup 1958 and 1962", "Best player of the 1962 World Cup"],
    why: "Born with bent legs, and perhaps the best dribbler of all. Brazil never lost when Garrincha and Pelé both played.", v: "sPiTbopt7MU" },
  { n: "George Best", c: "Northern Ireland", b: "1946-05-22", d: "2005-11-25", h: 1.75, p: "F Winger", job: ["1963–1974 Manchester United", "1974–1984 Many short spells, among them Fulham, Hibernian and three clubs in the United States"], caps: ["1964 1977 37 9"],
    good: ["Dribbling with both feet", "Balance", "Finishing"], won: ["Ballon d'Or 1968", "European Cup 1968", "English league, twice"],
    why: "Football's first pop star. Scored in the 1968 European Cup final at 22, and was finished at the top by 28.", v: "OYfuS9k9UtI" },
  { n: "Gerd Müller", c: "West Germany", b: "1945-11-03", d: "2021-08-15", h: 1.76, p: "F Striker", job: ["1963–1964 1861 Nördlingen", "1964–1979 Bayern Munich", "1979–1981 Fort Lauderdale Strikers"], caps: ["1966 1974 62 68"],
    good: ["Finishing inside the box", "Turning in no space", "Being where the ball drops"], won: ["World Cup 1974", "Euro 1972", "Ballon d'Or 1970", "European Cup, three times", "Bundesliga, four times"],
    why: "Der Bomber: more goals than games for West Germany, and the winner in the 1974 World Cup final.", v: "JJKwzAlPpv8" },
  { n: "Marco van Basten", c: "Netherlands", b: "1964-10-31", h: 1.88, p: "F Striker", job: ["1981–1987 Ajax", "1987–1995 Milan"], caps: ["1983 1992 58 24"],
    good: ["Volleys", "Finishing with either foot and the head", "Grace for a tall man"], won: ["Euro 1988", "Ballon d'Or 1988, 1989 and 1992", "European Cup, twice", "Serie A with Milan", "Dutch league, three times"],
    why: "The volley from an impossible angle in the Euro 1988 final is among the best goals ever. An ankle injury ended it all: the last match was at 28.", v: "w2sNIIBS1ds" },
  { n: "Ronaldo", c: "Brazil", b: "1976-09-18", h: 1.83, p: "F Striker", job: ["1993–1994 Cruzeiro", "1994–1996 PSV Eindhoven", "1996–1997 Barcelona", "1997–2002 Inter Milan", "2002–2007 Real Madrid", "2007–2008 Milan", "2009–2011 Corinthians"], caps: ["1994 2011 98 62"],
    good: ["Pace with the ball", "Step-overs", "Rounding the goalkeeper", "Finishing"], won: ["World Cup 1994 and 2002", "Ballon d'Or 1997 and 2002", "La Liga, twice", "UEFA Cup 1998"],
    why: "O Fenômeno. Came back from two terrible knee injuries to score eight at the 2002 World Cup, including both goals of the final.", v: "BnAOL7z0GY8" },
  { n: "Ronaldinho", c: "Brazil", b: "1980-03-21", h: 1.82, p: "F Attacking midfielder and left winger", job: ["1998–2001 Grêmio", "2001–2003 Paris Saint-Germain", "2003–2008 Barcelona", "2008–2011 Milan", "2011–2012 Flamengo", "2012–2014 Atlético Mineiro", "2014–2015 Querétaro", "2015 Fluminense", "2026– Ravenna"], caps: ["1999 2013 97 33"],
    good: ["Tricks that work, above all the elastico", "No-look passes", "Free kicks", "Playing with joy"], won: ["World Cup 2002", "Ballon d'Or 2005", "Champions League 2006", "La Liga, twice", "Copa Libertadores 2013"],
    why: "Real Madrid's own fans stood to applaud in 2005. In 2026, aged 46, came out of retirement for Ravenna in Italy's third division.", v: "8GZ8jdYrnr0" },
  { n: "Romário", c: "Brazil", b: "1966-01-29", h: 1.67, p: "F Striker", job: ["1985–1988 Vasco da Gama", "1988–1993 PSV Eindhoven", "1993–1995 Barcelona", "1995–1999 Flamengo (with spells at Valencia, 1996–1997)", "2000–2002 Vasco da Gama", "2002–2004 Fluminense", "2005–2009 Vasco da Gama and short spells elsewhere"], caps: ["1987 2005 70 55"],
    good: ["Toe-poke finishes", "Explosive first steps", "Stillness in the box"], won: ["World Cup 1994, and best player of it", "La Liga 1994", "Dutch league, three times"],
    why: "Johan Cruyff called him a genius of the penalty area. Did little running and scored anyway. Later a senator in Brazil.", v: "dTMi8w1OAjw" },
  { n: "Roberto Baggio", c: "Italy", b: "1967-02-18", h: 1.74, p: "F Second striker", job: ["1982–1985 Vicenza", "1985–1990 Fiorentina", "1990–1995 Juventus", "1995–1997 Milan", "1997–1998 Bologna", "1998–2000 Inter Milan", "2000–2004 Brescia"], caps: ["1988 2004 56 27"],
    good: ["Dribbling", "Free kicks", "Soft finishes"], won: ["Ballon d'Or 1993", "Serie A, twice", "UEFA Cup 1993", "World Cup runner-up 1994"],
    why: "The Divine Ponytail carried Italy to the 1994 World Cup final with five goals, then put the last penalty over the bar.", v: "hi_YftP91rA" },
  { n: "George Weah", c: "Liberia", b: "1966-10-01", h: 1.85, p: "F Striker", job: ["–1987 Clubs in Liberia", "1987–1988 Tonnerre Yaoundé", "1988–1992 Monaco", "1992–1995 Paris Saint-Germain", "1995–2000 Milan (on loan at Chelsea, 2000)", "2000 Manchester City", "2000–2001 Marseille", "2001–2003 Al Jazira"], caps: ["1986 2018 75 18"],
    good: ["Power and pace", "Running with the ball", "Finishing"], won: ["Ballon d'Or 1995", "Serie A, twice"],
    why: "The only African to win the Ballon d'Or. Ran the length of the pitch to score against Verona in 1996. President of Liberia from 2018 to 2024.", v: "m8VlkaLYu5A" },
  { n: "Thierry Henry", c: "France", b: "1977-08-17", h: 1.88, p: "F Striker, from the left", job: ["1994–1999 Monaco", "1999 Juventus", "1999–2007 Arsenal", "2007–2010 Barcelona", "2010–2014 New York Red Bulls (on loan at Arsenal, 2012)"], caps: ["1997 2010 123 51"],
    good: ["Pace", "Cutting in and curling it into the far corner", "Assists too"], won: ["World Cup 1998", "Euro 2000", "Premier League, twice", "Champions League 2009", "La Liga, twice"],
    why: "Arsenal's record scorer and the star of the unbeaten season. Many people's pick for the best the Premier League has had.", v: "TAXrXQe0vjk" },
  { n: "Dennis Bergkamp", c: "Netherlands", b: "1969-05-10", h: 1.83, p: "F Second striker", job: ["1986–1993 Ajax", "1993–1995 Inter Milan", "1995–2006 Arsenal"], caps: ["1990 2000 79 37"],
    good: ["First touch", "Passes that open a defence", "Cool finishing"], won: ["Premier League, three times", "FA Cup, four times", "UEFA Cup, twice", "Dutch league 1990"],
    why: "The best first touch of the lot: see the goals against Argentina in 1998 and Newcastle in 2002. Didn't fly.", v: "2AJ9fCeLpcw" },
  { n: "Eric Cantona", c: "France", b: "1966-05-24", h: 1.88, p: "F Second striker", job: ["1983–1988 Auxerre", "1988–1991 Marseille (on loan at Bordeaux and Montpellier)", "1991–1992 Nîmes", "1992 Leeds United", "1992–1997 Manchester United"], caps: ["1987 1995 45 20"],
    good: ["Vision", "Volleys and chips", "Confidence"], won: ["English league, five times", "FA Cup, twice"],
    why: "The signing that turned Manchester United into champions. Banned for eight months for a kung-fu kick at a fan in 1995. Retired at 30.", v: "LER1wPvAhG8" },
  { n: "Alan Shearer", c: "England", b: "1970-08-13", h: 1.83, p: "F Striker", job: ["1988–1992 Southampton", "1992–1996 Blackburn Rovers", "1996–2006 Newcastle United"], caps: ["1992 2000 63 30"],
    good: ["Shooting power", "Heading", "Penalties", "Holding off defenders"], won: ["Premier League 1995", "Top scorer at Euro 96"],
    why: "The Premier League's record scorer, with 260. Left Blackburn for Newcastle, the hometown club, in 1996 for a world record £15 million.", v: "RmN8oMJ8Y5A" },
  { n: "Wayne Rooney", c: "England", b: "1985-10-24", h: 1.76, p: "F Forward", job: ["2002–2004 Everton", "2004–2017 Manchester United", "2017–2018 Everton", "2018–2019 D.C. United", "2020–2021 Derby County"], caps: ["2003 2018 120 53"],
    good: ["Striking the ball", "Working for the team", "Passing range"], won: ["Premier League, five times", "Champions League 2008", "FA Cup 2016", "Europa League 2017"],
    why: "Manchester United's record scorer, with 253. The overhead kick against City in 2011 was voted the best goal of the Premier League's first 20 seasons.", v: "bq_2sFtKvK8" },
  { n: "Didier Drogba", c: "Ivory Coast", b: "1978-03-11", h: 1.89, p: "F Striker", job: ["1998–2002 Le Mans", "2002–2003 Guingamp", "2003–2004 Marseille", "2004–2012 Chelsea", "2012–2013 Shanghai Shenhua", "2013–2014 Galatasaray", "2014–2015 Chelsea", "2015–2016 Montreal Impact", "2017–2018 Phoenix Rising"], caps: ["2002 2014 105 65"],
    good: ["Strength with his back to goal", "Heading", "Scoring in finals"], won: ["Champions League 2012", "Premier League, four times", "FA Cup, four times"],
    why: "Headed the 88th-minute equaliser and scored the winning penalty in the 2012 Champions League final. Only began as a full professional at 21.", v: "ZWYGRehfmR4" },
  { n: "Samuel Eto'o", c: "Cameroon", b: "1981-03-10", h: 1.8, p: "F Striker", job: ["1997–2000 Real Madrid (mostly out on loan)", "2000–2004 Mallorca", "2004–2009 Barcelona", "2009–2011 Inter Milan", "2011–2013 Anzhi Makhachkala", "2013–2014 Chelsea", "2014–2015 Everton", "2015 Sampdoria", "2015–2018 Antalyaspor", "2018 Konyaspor", "2018–2019 Qatar SC"], caps: ["1997 2014 118 56"],
    good: ["Pace", "Runs behind the defence", "Finishing", "Pressing"], won: ["Champions League 2006, 2009 and 2010", "La Liga, three times", "Africa Cup of Nations, twice", "Olympic gold 2000"],
    why: "Won the treble two years running, with two different clubs: Barcelona in 2009 and Inter in 2010.", now: "President of Cameroon's football federation", v: "B5TH58M2VpM" },
  { n: "Francesco Totti", c: "Italy", b: "1976-09-27", h: 1.8, p: "F Attacking midfielder and forward", job: ["1993–2017 Roma"], caps: ["1998 2006 58 9"],
    good: ["Passing first time, often backheeled", "Shooting", "Chipping the goalkeeper"], won: ["World Cup 2006", "Serie A 2001", "Italian Cup, twice", "Golden Shoe 2007"],
    why: "The King of Rome: one club, 25 seasons, 307 goals. One of the first modern false nines.", v: "AP-EGXifnuw" },
  { n: "Zlatan Ibrahimović", c: "Sweden", b: "1981-10-03", h: 1.95, p: "F Striker", job: ["1999–2001 Malmö", "2001–2004 Ajax", "2004–2006 Juventus", "2006–2009 Inter Milan", "2009–2011 Barcelona (on loan at Milan, 2010–2011)", "2011–2012 Milan", "2012–2016 Paris Saint-Germain", "2016–2018 Manchester United", "2018–2019 LA Galaxy", "2019–2023 Milan"], caps: ["2001 2023 122 62"],
    good: ["Acrobatic finishing, from years of taekwondo", "Touch for a giant", "Strength", "Self-belief"], won: ["Serie A, five times", "French league, four times", "Dutch league, twice", "La Liga 2010", "Europa League 2017"],
    why: "Scored an overhead kick from far outside the box against England in 2012. Won leagues in four countries, never the Champions League.", v: "VU5gQPqrDn0" },
  { n: "Sergio Agüero", c: "Argentina", b: "1988-06-02", h: 1.73, p: "F Striker", job: ["2003–2006 Independiente", "2006–2011 Atlético Madrid", "2011–2021 Manchester City", "2021 Barcelona"], caps: ["2006 2021 101 41"],
    good: ["Hard, early shots", "Low centre of gravity", "Needing no room"], won: ["Premier League, five times", "Copa América 2021", "Olympic gold 2008", "Europa League 2010"],
    why: "The goal at 93 minutes and 20 seconds that won the 2012 title is the Premier League's greatest moment. A heart problem ended his career at 33.", v: "s-XPDRTptJk" },
  { n: "Gareth Bale", c: "Wales", b: "1989-07-16", h: 1.86, p: "F Winger", job: ["2006–2007 Southampton", "2007–2013 Tottenham Hotspur", "2013–2022 Real Madrid (on loan at Tottenham, 2020–2021)", "2022–2023 Los Angeles FC"], caps: ["2006 2022 111 41"],
    good: ["Pace over distance", "Left-foot shooting", "Heading"], won: ["Champions League, five times", "La Liga, three times", "MLS Cup 2022"],
    why: "Began as a left-back and became the world's dearest player. Came off the bench to score an overhead kick in the 2018 Champions League final.", v: "xK9a-9ilVjU" },
  { n: "Kenny Dalglish", c: "Scotland", b: "1951-03-04", h: 1.73, p: "F Forward", job: ["1969–1977 Celtic", "1977–1990 Liverpool"], caps: ["1971 1986 102 30"],
    good: ["Shielding the ball", "Vision", "Curling finishes"], won: ["European Cup, three times", "English league, six times", "Scottish league, four times"],
    why: "King Kenny. Won the league and cup double in 1986 as player and manager at once.", v: "59xL61PmPPs" },
  { n: "Karim Benzema", c: "France", b: "1987-12-19", h: 1.85, p: "F Striker", job: ["2004–2009 Lyon", "2009–2023 Real Madrid", "2023–2026 Al-Ittihad", "2026 Al-Hilal"], caps: ["2007 2022 97 37"],
    good: ["Linking the attack", "Finishing with both feet", "Movement that makes room for others"], won: ["Ballon d'Or 2022", "Champions League, five times", "La Liga, four times", "French league, four times"],
    why: "Years of making space for Cristiano Ronaldo, then the best in the world at 34. Hat-tricks against PSG and Chelsea in the 2022 Champions League.", now: "Without a club since August 2026", v: "QDMKVlNl5Rg" },
  { n: "Mia Hamm", c: "United States", b: "1972-03-17", h: 1.65, p: "F Forward", job: ["2001–2003 Washington Freedom"], caps: ["1987 2004 276 158"],
    good: ["Finishing", "Dribbling at pace", "Making goals as well as scoring them"], won: ["World Cup 1991 and 1999", "Olympic gold 1996 and 2004", "FIFA player of the year 2001 and 2002"],
    why: "The first superstar of the women's game. There was no professional league for most of her career, so the record is with the national team.", v: "NqitrL-L0Fg" },
];

export const now = [
  { n: "Gianluigi Donnarumma", c: "Italy", b: "1999-02-25", h: 1.96, p: "G Goalkeeper", job: ["2015–2021 Milan", "2021–2025 Paris Saint-Germain", "2025– Manchester City"], caps: ["2016 89 0"],
    good: ["Reach", "Penalties", "Reflexes"], won: ["Euro 2020, and best player of it", "Champions League 2025", "French league, four times", "Yashin Trophy 2021 and 2025"],
    why: "Played in Serie A at 16. Saved two penalties in the shoot-out that beat England in the Euro 2020 final.", v: "dNIaXpSF1MY" },
  { n: "Alisson", c: "Brazil", b: "1992-10-02", h: 1.93, p: "G Goalkeeper", job: ["2013–2016 Internacional", "2016–2018 Roma", "2018– Liverpool"], caps: ["2015 83 0"],
    good: ["One against one", "Passing", "Staying on his feet"], won: ["Champions League 2019", "Premier League, twice", "Copa América 2019", "Yashin Trophy 2019"],
    why: "The model for waiting and making yourself big. Headed a stoppage-time winner for Liverpool at West Brom in 2021.", v: "0DP8A85MELw" },
  { n: "Thibaut Courtois", c: "Belgium", b: "1992-05-11", h: 2.01, p: "G Goalkeeper", job: ["2009–2011 Genk", "2011–2018 Chelsea (on loan at Atlético Madrid, 2011–2014)", "2018– Real Madrid"], caps: ["2011 115 0"],
    good: ["Reach", "Catching crosses", "Shots from close in"], won: ["Champions League 2022 and 2024", "La Liga, four times", "Premier League, twice"],
    why: "Nine saves in the 2022 Champions League final against Liverpool, one of the great goalkeeping displays.", v: "OvskGVImXj0" },
  { n: "Emiliano Martínez", c: "Argentina", b: "1992-09-02", h: 1.95, p: "G Goalkeeper", job: ["2012–2020 Arsenal (many loans)", "2020–2026 Aston Villa", "2026– Chelsea"], caps: ["2021 71 0"],
    good: ["Penalty shoot-outs", "Mind games", "Spreading himself"], won: ["World Cup 2022, and best goalkeeper of it", "Copa América 2021 and 2024", "Yashin Trophy 2023 and 2024", "Europa League 2026"],
    why: "Waited ten years for a proper chance. The outstretched leg in the last minute of the 2022 final is the save that won a World Cup.", v: "u7oQ16eIfzo" },

  { n: "Virgil van Dijk", c: "Netherlands", b: "1991-07-08", h: 1.95, p: "D Centre-back", job: ["2011–2013 Groningen", "2013–2015 Celtic", "2015–2018 Southampton", "2018– Liverpool"], caps: ["2015 100 14"],
    good: ["Heading", "Slowing attackers down instead of diving in", "Long diagonal passes", "Calm"], won: ["Premier League, twice", "Champions League 2019", "Ballon d'Or runner-up 2019"],
    why: "Captain of Liverpool and the Netherlands. Watch how little he tackles: he makes the attacker choose the worse option.", v: "BLuUYzETmWM" },
  { n: "William Saliba", c: "France", b: "2001-03-24", h: 1.92, p: "D Centre-back", job: ["2018–2019 Saint-Étienne", "2019– Arsenal (on loan at Saint-Étienne, Nice and Marseille, 2019–2022)"], caps: ["2022 38 0"],
    good: ["Recovery pace", "Calm on the ball", "Winning duels without fouls"], won: ["Premier League 2026"],
    why: "Half of the pair, with Gabriel, behind the Premier League's meanest defence.", v: "-6LKLycDia0" },
  { n: "Gabriel Magalhães", c: "Brazil", b: "1997-12-19", h: 1.9, p: "D Centre-back", job: ["2016–2017 Avaí", "2017–2020 Lille (on loan at Troyes and Dinamo Zagreb)", "2020– Arsenal"], caps: ["2023 26 1"],
    good: ["Heading in goals from corners", "Aggressive defending", "Left foot"], won: ["Premier League 2026"],
    why: "The target of Arsenal's famous corners, and among the Premier League's top-scoring defenders since he joined in 2020.", v: "O8dFeptjKlM" },
  { n: "Trent Alexander-Arnold", c: "England", b: "1998-10-07", h: 1.8, p: "D Right-back", job: ["2016–2025 Liverpool", "2025– Real Madrid"], caps: ["2018 37 4"],
    good: ["Crossing", "Long passing", "Free kicks"], won: ["Premier League, twice", "Champions League 2019"],
    why: "A playmaker who starts at right-back. The quick corner against Barcelona in 2019 finished a comeback from 3–0 down.", v: "0OsqXdOt4XM" },
  { n: "Achraf Hakimi", c: "Morocco", b: "1998-11-04", h: 1.81, p: "D Right-back", job: ["2017–2020 Real Madrid (on loan at Borussia Dortmund, 2018–2020)", "2020–2021 Inter Milan", "2021– Paris Saint-Germain"], caps: ["2016 105 14"],
    good: ["Pace", "Runs into the box", "Free kicks"], won: ["Champions League 2018, 2025 and 2026", "French league, five times", "Serie A 2021", "African Footballer of the Year 2025 and 2026"],
    why: "Born in Madrid, captain of Morocco. Chipped the penalty that knocked Spain out of the 2022 World Cup.", v: "oFAuszgbX6Q" },
  { n: "Nuno Mendes", c: "Portugal", b: "2002-06-19", h: 1.8, p: "D Left-back", job: ["2020–2022 Sporting CP", "2021– Paris Saint-Germain (first season on loan)"], caps: ["2021 53 2"],
    good: ["Pace both ways", "One against one defending", "Bursting forward"], won: ["Champions League 2025 and 2026", "French league, five times", "Nations League 2025"],
    why: "Widely seen as the best left-back in the world. Kept Mohamed Salah quiet when PSG knocked out Liverpool in 2025.", v: "Ah-xo0eopcU" },

  { n: "Rodri", c: "Spain", b: "1996-06-22", h: 1.9, p: "M Defensive midfielder", job: ["2015–2018 Villarreal", "2018–2019 Atlético Madrid", "2019–2026 Manchester City", "2026– Barcelona"], caps: ["2018 74 5"],
    good: ["Positioning", "Passing", "Controlling the pace of a game", "Long shots"], won: ["World Cup 2026, and best player of it", "Euro 2024", "Ballon d'Or 2024", "Champions League 2023", "Premier League, four times"],
    why: "The best holding midfielder of the age and captain of the world champions. Scored the only goal of the 2023 Champions League final.", v: "bDJLHelVbSQ" },
  { n: "Jude Bellingham", c: "England", b: "2003-06-29", h: 1.86, p: "M Attacking midfielder", job: ["2019–2020 Birmingham City", "2020–2023 Borussia Dortmund", "2023– Real Madrid"], caps: ["2020 62 14"],
    good: ["Late runs into the box", "Winning duels", "Carrying the ball", "Big moments"], won: ["Champions League 2024", "La Liga 2024", "World Cup third place 2026"],
    why: "Birmingham retired the number 22 shirt when he left at 17. The overhead kick against Slovakia saved England at Euro 2024.", v: "VSsrd2QaxCY" },
  { n: "Pedri", c: "Spain", b: "2002-11-25", h: 1.74, p: "M Central midfielder", job: ["2019–2020 Las Palmas", "2020– Barcelona"], caps: ["2021 55 6"],
    good: ["Turning away from pressure", "Through balls", "Always finding space"], won: ["World Cup 2026", "Euro 2024", "La Liga, three times", "Golden Boy 2021"],
    why: "The heir to Xavi and Iniesta in Barcelona's midfield.", v: "51UvxTjGNZg" },
  { n: "Declan Rice", c: "England", b: "1999-01-14", h: 1.88, p: "M Central midfielder", job: ["2015–2023 West Ham United", "2023– Arsenal"], caps: ["2019 82 8"],
    good: ["Winning the ball", "Driving forward", "Corners and free kicks", "Stamina"], won: ["Premier League 2026", "Conference League 2023"],
    why: "Two direct free kicks against Real Madrid in one night in 2025. Let go by Chelsea at 14, and played three times for Ireland before choosing England.", v: "K0yKOYGRQnM" },
  { n: "Federico Valverde", c: "Uruguay", b: "1998-07-22", h: 1.82, p: "M Central midfielder and right-back", job: ["2015–2016 Peñarol", "2017– Real Madrid (on loan at Deportivo La Coruña, 2017–2018)"], caps: ["2017 78 10"],
    good: ["Endless running", "Thunderous long shots", "Filling any position"], won: ["Champions League 2022 and 2024", "La Liga, three times"],
    why: "The engine and now the captain of Real Madrid. Set up the goal that won the 2022 Champions League final.", v: "BHl9b4b-Rf0" },
  { n: "Vitinha", c: "Portugal", b: "2000-02-13", h: 1.72, p: "M Central midfielder", job: ["2019–2022 Porto (on loan at Wolverhampton Wanderers, 2020–2021)", "2022– Paris Saint-Germain"], caps: ["2022 49 1"],
    good: ["Keeping the ball under pressure", "Passing", "Setting the rhythm"], won: ["Champions League 2025 and 2026", "French league, four times", "Nations League 2025", "Ballon d'Or third place 2025"],
    why: "The conductor of the PSG side that won Europe two years running. Wolves had the option to keep him and didn't.", v: "2bJN3k2E54A" },
  { n: "João Neves", c: "Portugal", b: "2004-09-27", h: 1.74, p: "M Central midfielder", job: ["2022–2024 Benfica", "2024– Paris Saint-Germain"], caps: ["2023 32 4"],
    good: ["Pressing", "Winning the ball against bigger players", "Heading, despite his size"], won: ["Champions League 2025 and 2026", "French league, twice", "Nations League 2025"],
    why: "Small and everywhere. Plays beside Vitinha in the midfield that won PSG the Champions League in 2025 and 2026.", v: "EK5y3hIx18A" },
  { n: "Joshua Kimmich", c: "Germany", b: "1995-02-08", h: 1.77, p: "M Defensive midfielder and right-back", job: ["2013–2015 RB Leipzig", "2015– Bayern Munich"], caps: ["2016 118 10"],
    good: ["Chipped passes over a defence", "Crossing", "Competing"], won: ["Champions League 2020", "Bundesliga, ten times"],
    why: "Captain of Germany, and as good at right-back as in midfield.", v: "Hy2-BjRE2bw" },
  { n: "Jamal Musiala", c: "Germany", b: "2003-02-26", h: 1.86, p: "M Attacking midfielder", job: ["2020– Bayern Munich"], caps: ["2021 46 10"],
    good: ["Dribbling through crowds", "Changing direction", "Finishing low"], won: ["Champions League 2020", "Bundesliga, six times"],
    why: "Grew up in England and played for its youth teams before choosing Germany. Nicknamed Bambi by teammate Leroy Sané, for being young and gentle.", v: "151lYEDuLI4" },
  { n: "Florian Wirtz", c: "Germany", b: "2003-05-03", h: 1.76, p: "M Attacking midfielder", job: ["2020–2025 Bayer Leverkusen", "2025– Liverpool"], caps: ["2021 50 15"],
    good: ["Passing in tight spaces", "Playing between the lines", "Dribbling"], won: ["Bundesliga 2024", "German Cup 2024"],
    why: "The star when Leverkusen won their first title, unbeaten, in 2024. Scored a hat-trick on the day it was sealed.", v: "vdLeviw01-Q" },
  { n: "Martin Ødegaard", c: "Norway", b: "1998-12-17", h: 1.78, p: "M Attacking midfielder", job: ["2014–2015 Strømsgodset", "2015–2021 Real Madrid (on loan at Heerenveen, Vitesse and Real Sociedad)", "2021– Arsenal"], caps: ["2014 79 6"],
    good: ["Left-foot passing", "Leading the press", "Close control"], won: ["Premier League 2026", "Copa del Rey 2020"],
    why: "Played for Norway at 15 and joined Real Madrid at 16. It took until Arsenal to come good, now as the captain of champions.", v: "TPDYlzcDS7Y" },
  { n: "Bruno Fernandes", c: "Portugal", b: "1994-09-08", h: 1.79, p: "M Attacking midfielder", job: ["2012–2013 Novara", "2013–2016 Udinese", "2016–2017 Sampdoria", "2017–2020 Sporting CP", "2020– Manchester United"], caps: ["2017 99 30"],
    good: ["Making chances", "Penalties", "Risky passes that pay off", "Always being fit"], won: ["FA Cup 2024", "League Cup 2023", "Nations League 2019 and 2025"],
    why: "Manchester United's captain. Voted the Premier League's best player in 2025–26, with a record 21 assists.", v: "PKSSpQWVAho" },
  { n: "Kevin De Bruyne", c: "Belgium", b: "1991-06-28", h: 1.81, p: "M Attacking midfielder", job: ["2008–2012 Genk", "2012–2014 Chelsea (on loan at Werder Bremen, 2012–2013)", "2014–2015 Wolfsburg", "2015–2025 Manchester City", "2025– Napoli"], caps: ["2010 129 41"],
    good: ["Crossing from the right channel", "Through balls", "Shooting with both feet"], won: ["Premier League, six times", "Champions League 2023"],
    why: "One of the great passers. The low, bending cross between goalkeeper and defenders is a signature worth copying.", v: "Tw1fCcNaKhc" },
  { n: "Luka Modrić", c: "Croatia", b: "1985-09-09", h: 1.72, p: "M Central midfielder", job: ["2003–2008 Dinamo Zagreb (two loans)", "2008–2012 Tottenham Hotspur", "2012–2025 Real Madrid", "2025– Milan"], caps: ["2006 208 30"],
    good: ["Outside-of-the-foot passes", "Beating the press", "Covering ground at any age"], won: ["Ballon d'Or 2018", "Champions League, six times", "La Liga, four times", "World Cup runner-up 2018"],
    why: "Grew up a refugee in the Croatian war and took a country of four million to a World Cup final. Still going at the top past 40.", v: "giOsv8Ul9Ds" },
  { n: "Phil Foden", c: "England", b: "2000-05-28", h: 1.71, p: "M Attacking midfielder and winger", job: ["2017– Manchester City"], caps: ["2020 49 4"],
    good: ["Receiving on the half-turn", "Left-foot shots from outside the box", "Close control"], won: ["Premier League, six times", "Champions League 2023", "FA Cup, three times"],
    why: "A Manchester City fan from Stockport, and the league's player of the season in 2023–24.", v: "8gFTy6OYCG4" },
  { n: "Cole Palmer", c: "England", b: "2002-05-06", h: 1.85, p: "M Attacking midfielder", job: ["2020–2023 Manchester City", "2023– Chelsea"], caps: ["2023 14 2"],
    good: ["Coolness", "Penalties", "Disguised passes", "Left foot"], won: ["Club World Cup 2025", "Conference League 2025", "Champions League 2023"],
    why: "Cold Palmer. Scored four in the first half against Brighton in 2024, and twice in the 2025 Club World Cup final.", v: "Y0hu8fKX1LI" },
  { n: "Aitana Bonmatí", c: "Spain", b: "1998-01-18", h: 1.62, p: "M Central midfielder", job: ["2016– Barcelona"], caps: ["2017 91 32"],
    good: ["Turning with the ball", "Runs into the box", "Passing"], won: ["Ballon d'Or 2023, 2024 and 2025", "World Cup 2023, and best player of it", "Champions League, four times"],
    why: "Three Ballons d'Or in a row, the first woman to do it.", v: "pzSKKqeDOm4" },
  { n: "Alexia Putellas", c: "Spain", b: "1994-02-04", h: 1.73, p: "M Attacking midfielder", job: ["2010–2011 Espanyol", "2011–2012 Levante", "2012–2026 Barcelona", "2026– London City Lionesses"], caps: ["2013 150 43"],
    good: ["Left foot", "Arriving in the box", "Vision"], won: ["Ballon d'Or 2021, 2022 and 2026", "World Cup 2023", "Champions League, four times"],
    why: "The player who led Barcelona to the top of the women's game. Came back from a serious knee injury to win a third Ballon d'Or.", v: "QUGUxLC4KXk" },

  { n: "Lionel Messi", c: "Argentina", b: "1987-06-24", h: 1.7, p: "F Forward", job: ["2004–2021 Barcelona", "2021–2023 Paris Saint-Germain", "2023– Inter Miami"], caps: ["2005 2026 208 126"],
    good: ["Dribbling", "Passing", "Finishing", "Free kicks", "Walking to find space"], won: ["World Cup 2022", "Ballon d'Or, eight times", "Champions League, four times", "La Liga, ten times", "Copa América 2021 and 2024", "MLS Cup 2025"],
    why: "For many the greatest of all, and the holder of the most Ballons d'Or. Best at almost everything an attacker does.", v: "PMZy53PHbY0" },
  { n: "Cristiano Ronaldo", c: "Portugal", b: "1985-02-05", h: 1.87, p: "F Forward", job: ["2002–2003 Sporting CP", "2003–2009 Manchester United", "2009–2018 Real Madrid", "2018–2021 Juventus", "2021–2022 Manchester United", "2023– Al-Nassr"], caps: ["2003 2026 234 146"],
    good: ["Heading", "Finishing with both feet", "Movement in the box", "Looking after his body"], won: ["Ballon d'Or, five times", "Champions League, five times", "Euro 2016", "Premier League, three times", "La Liga, twice", "Serie A, twice", "Saudi league 2026"],
    why: "No man has scored more for his country. Began as a tricky winger and turned into the most complete goalscorer.", v: "xYGK6lxqAqI" },
  { n: "Kylian Mbappé", c: "France", b: "1998-12-20", h: 1.78, p: "F Forward", job: ["2015–2018 Monaco", "2017–2024 Paris Saint-Germain (first season on loan)", "2024– Real Madrid"], caps: ["2017 108 67"],
    good: ["Pace", "Finishing across the goalkeeper", "Attacking from the left"], won: ["World Cup 2018", "World Cup Golden Boot 2022 and 2026", "French league, seven times", "Ballon d'Or runner-up 2026"],
    why: "Scored in the 2018 final at 19 and a hat-trick in the 2022 one. The first man to win the Golden Boot twice.", v: "6VC5VHn5EQM" },
  { n: "Erling Haaland", c: "Norway", b: "2000-07-21", h: 1.95, p: "F Striker", job: ["2016–2017 Bryne", "2017–2019 Molde", "2019–2020 Red Bull Salzburg", "2020–2022 Borussia Dortmund", "2022– Manchester City"], caps: ["2019 61 68"],
    good: ["Timing runs behind defenders", "Power and pace", "First-time finishing"], won: ["Champions League 2023", "Premier League, twice", "FA Cup, twice", "Premier League Golden Boot, three times"],
    why: "More goals than games for Norway. Scored 36 in a first Premier League season, a record.", v: "EppU7FwAyEc" },
  { n: "Harry Kane", c: "England", b: "1993-07-28", h: 1.88, p: "F Striker", job: ["2009–2023 Tottenham Hotspur (four early loans)", "2023– Bayern Munich"], caps: ["2015 127 93"],
    good: ["Finishing from anywhere", "Dropping deep to pass", "Penalties"], won: ["Ballon d'Or 2026", "Bundesliga, twice", "German Cup 2026", "World Cup Golden Boot 2018", "World Cup third place 2026"],
    why: "England's captain and record scorer. Went without a trophy until 31, then won the Ballon d'Or at 33.", v: "Hs-XWclIz7c" },
  { n: "Ousmane Dembélé", c: "France", b: "1997-05-15", h: 1.78, p: "F Winger and false nine", job: ["2015–2016 Rennes", "2016–2017 Borussia Dortmund", "2017–2023 Barcelona", "2023– Paris Saint-Germain"], caps: ["2016 71 13"],
    good: ["Equally good with either foot", "Dribbling", "Pressing the goalkeeper"], won: ["Ballon d'Or 2025", "Champions League 2025 and 2026", "World Cup 2018", "La Liga, three times", "French league, three times"],
    why: "Years of injuries at Barcelona, then the world's best after Luis Enrique moved him to the middle at PSG.", v: "Ql-2UXVhTqc" },
  { n: "Mohamed Salah", c: "Egypt", b: "1992-06-15", h: 1.75, p: "F Right winger", job: ["2010–2012 Al-Mokawloon", "2012–2014 Basel", "2014–2016 Chelsea (on loan at Fiorentina and Roma)", "2016–2017 Roma", "2017–2026 Liverpool", "2026– Trabzonspor"], caps: ["2011 124 70"],
    good: ["Cutting in onto the left foot", "Pace", "Assists", "Never missing a game"], won: ["Premier League, twice", "Champions League 2019", "Premier League Golden Boot, four times"],
    why: "Unwanted at Chelsea, a giant at Liverpool: one of the Premier League's great scorers, from the wing.", v: "OafcIPFrjfU" },
  { n: "Vinícius Júnior", c: "Brazil", b: "2000-07-12", h: 1.76, p: "F Left winger", job: ["2017–2018 Flamengo", "2018– Real Madrid"], caps: ["2019 59 19"],
    good: ["Dribbling at speed", "Going outside or inside", "Scoring in finals"], won: ["Champions League 2022 and 2024", "La Liga, three times"],
    why: "Scored in both Champions League finals he has won. A leading voice against racism in Spanish grounds.", v: "_oLjRoXtLAY" },
  { n: "Bukayo Saka", c: "England", b: "2001-09-05", h: 1.78, p: "F Right winger", job: ["2018– Arsenal"], caps: ["2020 59 19"],
    good: ["Beating a full-back both ways", "Left-foot curlers", "Corners"], won: ["Premier League 2026", "FA Cup 2020"],
    why: "At Arsenal since he was seven. Missed the last penalty of the Euro 2020 final at 19, and scored in the shoot-out against Switzerland three years later.", v: "tJaOKt3ue84" },
  { n: "Khvicha Kvaratskhelia", c: "Georgia", b: "2001-02-12", h: 1.83, p: "F Left winger", job: ["2017–2018 Dinamo Tbilisi", "2018–2019 Rustavi (on loan at Lokomotiv Moscow)", "2019–2022 Rubin Kazan", "2022 Dinamo Batumi", "2022–2025 Napoli", "2025– Paris Saint-Germain"], caps: ["2019 54 23"],
    good: ["Dribbling", "Shooting after cutting inside", "Defending from the front"], won: ["Champions League 2025 and 2026", "Champions League player of the season 2026", "Serie A, twice"],
    why: "Kvaradona to the fans in Naples, after Maradona. Captain of Georgia, and widely seen as the best player the country has had.", v: "gufUnze6R8E" },
  { n: "Raphinha", c: "Brazil", b: "1996-12-14", h: 1.76, p: "F Winger and striker", job: ["2016–2018 Vitória de Guimarães", "2018–2019 Sporting CP", "2019–2020 Rennes", "2020–2022 Leeds United", "2022– Barcelona"], caps: ["2021 44 12"],
    good: ["Runs behind the defence", "Left-foot shooting", "Pressing"], won: ["La Liga, three times", "Copa del Rey 2025"],
    why: "Nearly sold by Barcelona in 2024, then became one of the best forwards in the world and a captain of the club.", v: "ID0SyREHFtY" },
  { n: "Michael Olise", c: "France", b: "2001-12-12", h: 1.8, p: "F Right winger", job: ["2019–2021 Reading", "2021–2024 Crystal Palace", "2024– Bayern Munich"], caps: ["2024 31 12"],
    good: ["Left-foot crossing and curling", "Through balls", "Gliding past players"], won: ["Bundesliga, twice", "Bundesliga player of the season 2026"],
    why: "Born in London, plays for France. Creates as many goals as anyone, and says almost nothing about it.", v: "DAfD0D5f_s0" },
  { n: "Lautaro Martínez", c: "Argentina", b: "1997-08-22", h: 1.74, p: "F Striker", job: ["2015–2018 Racing Club", "2018– Inter Milan"], caps: ["2018 87 42"],
    good: ["Hold-up play against bigger men", "Heading", "Pressing"], won: ["World Cup 2022", "Copa América 2021 and 2024", "Serie A, three times"],
    why: "Inter's captain, El Toro. Scored the goal that won the 2024 Copa América final.", v: "KxX-R8HzgTk" },
  { n: "Julián Alvarez", c: "Argentina", b: "2000-01-31", h: 1.7, p: "F Forward", job: ["2018–2022 River Plate", "2022–2024 Manchester City", "2024– Atlético Madrid"], caps: ["2021 64 19"],
    good: ["Work rate", "Finishing", "Free kicks", "Playing across the attack"], won: ["World Cup 2022", "Champions League 2023", "Premier League, twice", "Copa Libertadores 2018", "Copa América 2021 and 2024"],
    why: "The Spider. World Cup, Champions League and Premier League all won by 23.", v: "xAB67xgII9g" },
  { n: "Alexander Isak", c: "Sweden", b: "1999-09-21", h: 1.9, p: "F Striker", job: ["2016–2017 AIK", "2017–2019 Borussia Dortmund (on loan at Willem II)", "2019–2022 Real Sociedad", "2022–2025 Newcastle United", "2025– Liverpool"], caps: ["2017 64 19"],
    good: ["Dribbling for a tall striker", "Finishing", "Drifting to the left"], won: ["League Cup 2025", "Copa del Rey 2020"],
    why: "Scored the second goal in the final that ended Newcastle's 70-year wait for a domestic trophy.", v: "9aqPnTmsS1g" },
  { n: "Victor Osimhen", c: "Nigeria", b: "1998-12-29", h: 1.86, p: "F Striker", job: ["2017–2019 Wolfsburg (on loan at Charleroi, 2018–2019)", "2019–2020 Lille", "2020–2025 Napoli", "2024– Galatasaray (first season on loan)"], caps: ["2017 51 35"],
    good: ["Leaping headers", "Sprinting behind defenders", "Pressing"], won: ["Serie A 2023", "Turkish league, twice", "African Footballer of the Year 2023"],
    why: "Top scorer when Napoli won their first title since Maradona. Known by the face mask.", v: "J1UnAsJolsU" },
  { n: "Robert Lewandowski", c: "Poland", b: "1988-08-21", h: 1.86, p: "F Striker", job: ["2006–2008 Znicz Pruszków", "2008–2010 Lech Poznań", "2010–2014 Borussia Dortmund", "2014–2022 Bayern Munich", "2022–2026 Barcelona", "2026– Chicago Fire"], caps: ["2008 172 92"],
    good: ["Finishing of every kind", "Hold-up play", "Penalties"], won: ["Champions League 2020", "Bundesliga, ten times", "La Liga, three times"],
    why: "Five goals in nine minutes for Bayern in 2015, off the bench. Scored 41 in the 2020–21 season, a Bundesliga record.", v: "TthnLjCrMTg" },
  { n: "Neymar", c: "Brazil", b: "1992-02-05", h: 1.75, p: "F Forward", job: ["2009–2013 Santos", "2013–2017 Barcelona", "2017–2023 Paris Saint-Germain", "2023–2025 Al-Hilal", "2025– Santos"], caps: ["2010 2026 130 80"],
    good: ["Dribbling and tricks", "Creating chances", "Penalties"], won: ["Champions League 2015", "Copa Libertadores 2011", "Olympic gold 2016", "La Liga, twice", "French league, five times"],
    why: "Brazil's record scorer among men and the most expensive player ever: €222 million in 2017.", v: "MPn3a0Y6gyQ" },
  { n: "Son Heung-min", c: "South Korea", b: "1992-07-08", h: 1.83, p: "F Left winger and forward", job: ["2010–2013 Hamburger SV", "2013–2015 Bayer Leverkusen", "2015–2025 Tottenham Hotspur", "2025– Los Angeles FC"], caps: ["2010 153 59"],
    good: ["Finishing with both feet", "Pace on the counter", "Long shots"], won: ["Europa League 2025", "Premier League Golden Boot 2022, shared", "Puskás Award 2020"],
    why: "Asia's greatest player for many. Ran from box to box to score against Burnley in 2019, the goal of that year.", v: "shkGWuni26w" },
  { n: "Antoine Griezmann", c: "France", b: "1991-03-21", h: 1.76, p: "F Second striker", job: ["2009–2014 Real Sociedad", "2014–2019 Atlético Madrid", "2019–2022 Barcelona", "2021–2026 Atlético Madrid (first season on loan)", "2026– Orlando City"], caps: ["2014 2024 137 44"],
    good: ["Linking midfield and attack", "Defending from the front", "Left-foot finishing"], won: ["World Cup 2018", "Europa League 2018", "Top scorer at Euro 2016"],
    why: "The cleverest forward of his time, and Atlético Madrid's record scorer.", v: "Jb2jOQGrfBA" },
  { n: "Marta", c: "Brazil", b: "1986-02-19", h: 1.62, p: "F Forward", job: ["2000–2002 Vasco da Gama", "2002–2004 Santa Cruz", "2004–2008 Umeå", "2009 Los Angeles Sol", "2010 FC Gold Pride", "2011 Western New York Flash", "2012–2014 Tyresö", "2014–2017 Rosengård", "2017– Orlando Pride"], caps: ["2002 214 122"],
    good: ["Dribbling", "Left foot", "Penalties"], won: ["FIFA player of the year, six times", "American league (NWSL) 2024", "World Cup runner-up 2007"],
    why: "Scored 17 World Cup goals, a women's record. For many the greatest woman to play the game.", v: "253r6FlLedk" },
];

export const kid = [
  { n: "Lamine Yamal", c: "Spain", b: "2007-07-13", h: 1.78, p: "F Right winger", job: ["2023– Barcelona"], caps: ["2023 38 11"],
    good: ["Dribbling", "Curling shots into the far corner", "Crosses with the outside of the foot", "Fearlessness"], won: ["World Cup 2026", "Euro 2024", "La Liga, three times", "Golden Boy 2024", "Ballon d'Or runner-up 2025, third 2026"],
    why: "First played for Barcelona at 15. Curled one in from distance against France in the semi-final of Euro 2024, aged 16. Already among the best in the world.", v: "cQQsgMpy2cA" },
  { n: "Pau Cubarsí", c: "Spain", b: "2007-01-22", h: 1.83, p: "D Centre-back", job: ["2023– Barcelona"], caps: ["2024 25 0"],
    good: ["Passing through the lines", "Positioning beyond his age", "Holding a high line"], won: ["World Cup 2026, and best young player of it", "Golden Boy 2026", "La Liga, twice", "Olympic gold 2024"],
    why: "A world champion at centre-back at 19, the position where players usually ripen last.", v: "GYR7Mw67mUM" },
  { n: "Dean Huijsen", c: "Spain", b: "2005-04-14", h: 1.96, p: "D Centre-back", job: ["2023–2024 Juventus (on loan at Roma, 2024)", "2024–2025 Bournemouth", "2025– Real Madrid"], caps: ["2025 10 0"],
    good: ["Long, flat passes", "Heading", "Stepping out with the ball"], won: [],
    why: "Born in Amsterdam, raised in Spain. One season at Bournemouth was enough for Real Madrid.", v: "bevqvt7gqvQ" },
  { n: "Leny Yoro", c: "France", b: "2005-11-13", h: 1.9, p: "D Centre-back", job: ["2022–2024 Lille", "2024– Manchester United"], caps: ["2026 1 0"],
    good: ["Recovery pace", "Timing", "Calm"], won: [],
    why: "Played for Lille at 16. Chose United over Real Madrid at 18.", v: "9my6MuZrFtQ" },
  { n: "Nico O'Reilly", c: "England", b: "2005-03-21", h: 1.93, p: "D Left-back and midfielder", job: ["2022– Manchester City"], caps: ["2025 13 0"],
    good: ["Arriving in the box from left-back", "Size and power", "Passing like the midfielder he was"], won: ["FA Cup 2026", "League Cup 2026", "PFA Young Player of the Year 2026"],
    why: "A midfielder turned left-back. Scored both goals in the 2026 League Cup final.", v: "-hKKPfIUl0I" },
  { n: "Myles Lewis-Skelly", c: "England", b: "2006-09-26", h: 1.78, p: "D Left-back and midfielder", job: ["2024– Arsenal"], caps: ["2025 11 1"],
    good: ["Turning away from pressure", "Strength", "Moving into midfield"], won: ["Premier League 2026"],
    why: "Scored 20 minutes into a first England game, at 18.", v: "51EXnYFGkws" },
  { n: "Kobbie Mainoo", c: "England", b: "2005-04-19", h: 1.84, p: "M Central midfielder", job: ["2022– Manchester United"], caps: ["2024 14 0"],
    good: ["Calm in tight spaces", "Turning past a man", "Close control"], won: ["FA Cup 2024", "World Cup third place 2026"],
    why: "Scored the winner in the 2024 FA Cup final and started the Euro final, all at 19.", v: "e9SrZA5Y8eE" },
  { n: "Warren Zaïre-Emery", c: "France", b: "2006-03-08", h: 1.78, p: "M Central midfielder and right-back", job: ["2022– Paris Saint-Germain"], caps: ["2023 14 1"],
    good: ["Energy", "Maturity", "Doing any job asked"], won: ["Champions League 2025 and 2026", "French league, four times"],
    why: "In PSG's first team at 16 and France's at 17.", v: "gYOCe_ClLEI" },
  { n: "Arda Güler", c: "Turkey", b: "2005-02-25", h: 1.75, p: "M Attacking midfielder", job: ["2021–2023 Fenerbahçe", "2023– Real Madrid"], caps: ["2022 38 8"],
    good: ["Left-foot passing", "Long shots", "Set pieces"], won: ["Champions League 2024", "La Liga 2024", "Champions League young player of the season 2026"],
    why: "The curling shot against Georgia at Euro 2024 made him the youngest to score on a Euros debut.", v: "Dver9ChEE5o" },
  { n: "Franco Mastantuono", c: "Argentina", b: "2007-08-14", h: 1.78, p: "M Attacking midfielder and winger", job: ["2024–2025 River Plate", "2025– Real Madrid", "2026– Fiorentina (on loan from Real Madrid)"], caps: ["2025 8 3"],
    good: ["Left-foot free kicks", "Dribbling", "Personality"], won: [],
    why: "Argentina's youngest player in an official match, at 17. Only friendlies had younger ones, Maradona among them. Joined Real Madrid the day he turned 18.", v: "gTBXNdMvfG0" },
  { n: "Ethan Nwaneri", c: "England", b: "2007-03-21", h: 1.76, p: "M Attacking midfielder and winger", job: ["2022– Arsenal (on loan at Marseille, 2026)", "2026– Borussia Dortmund (on loan from Arsenal)"], caps: [],
    good: ["Shooting early", "Close control", "Cutting in onto the left foot"], won: ["Premier League 2026", "European Under-21 champion 2025"],
    why: "The Premier League's youngest player: 15 years and 181 days. Hasn't yet played for the senior England side.", v: "R0J4xH7QUmg" },
  { n: "Max Dowman", c: "England", b: "2009-12-31", h: 1.83, p: "M Attacking midfielder and right winger", job: ["2025– Arsenal"], caps: [],
    good: ["Dribbling", "Left foot", "Playing without fear"], won: ["Premier League 2026"],
    why: "The youngest to play in the Champions League, at 15, and the youngest Premier League scorer, at 16 years and 73 days.", v: "jFqzC9gX3Ok" },
  { n: "Lennart Karl", c: "Germany", b: "2008-02-22", h: 1.68, p: "M Attacking midfielder and right winger", job: ["2025– Bayern Munich"], caps: ["2026 5 0"],
    good: ["Dribbling", "Left-foot shooting", "Quick feet"], won: ["Bundesliga 2026", "German Cup 2026"],
    why: "Bayern's youth team one year, the senior Germany side the next.", v: "P3S82RxLWK8" },
  { n: "Gilberto Mora", c: "Mexico", b: "2008-10-14", h: 1.68, p: "M Attacking midfielder", job: ["2024– Tijuana"], caps: ["2025 15 2"],
    good: ["Passing", "Close control", "Calm"], won: ["Gold Cup 2025"],
    why: "Won the Gold Cup at 16, the youngest to win a senior international tournament.", v: "85NAQC0cajw" },
  { n: "Cavan Sullivan", c: "United States", b: "2009-09-28", h: 1.7, p: "M Attacking midfielder", job: ["2024– Philadelphia Union"], caps: ["2026 5 3"],
    good: ["Dribbling", "Left foot", "Confidence"], won: ["MLS Young Player of the Year 2026"],
    why: "The youngest to play in MLS, at 14. At 16, became the youngest to score for the United States.", v: "gqOLjyQzAZE" },
  { n: "Désiré Doué", c: "France", b: "2005-06-03", h: 1.81, p: "F Winger and attacking midfielder", job: ["2022–2024 Rennes", "2024– Paris Saint-Germain"], caps: ["2025 20 4"],
    good: ["Dribbling", "Playing anywhere in attack", "Big games"], won: ["Champions League 2025 and 2026", "Golden Boy 2025", "French league, twice"],
    why: "Two goals and an assist in the 2025 Champions League final, at 19.", v: "iYY-Tgbnnx8" },
  { n: "Kenan Yıldız", c: "Turkey", b: "2005-05-04", h: 1.87, p: "F Left winger and attacking midfielder", job: ["2023– Juventus"], caps: ["2023 31 5"],
    good: ["Cutting in to curl one far corner", "Dribbling for his height", "Imagination"], won: ["Italian Cup 2024"],
    why: "Born in Germany. Left Bayern at 17 when his contract ran out, and Juventus got him for free. Wears Juventus's number 10, once Del Piero's.", v: "PAY9gCvK8Gw" },
  { n: "Estêvão", c: "Brazil", b: "2007-04-24", h: 1.78, p: "F Right winger", job: ["2023–2025 Palmeiras", "2025– Chelsea"], caps: ["2024 16 7"],
    good: ["Dribbling", "Left-foot finishing", "Quick changes of direction"], won: ["Brazilian league 2023"],
    why: "Known as Messinho, little Messi, as a boy. Scored against Chelsea at the 2025 Club World Cup, then joined them.", v: "vzwZYkh9wuw" },
  { n: "Endrick", c: "Brazil", b: "2006-07-21", h: 1.73, p: "F Striker", job: ["2022–2024 Palmeiras", "2024– Real Madrid (on loan at Lyon, 2026)"], caps: ["2023 26 5"],
    good: ["Shooting power", "Strength", "Left foot"], won: ["Brazilian league, twice"],
    why: "Scored at Wembley at 17 to beat England in 2024.", v: "RcDj8qe-t9U" },
  { n: "Rio Ngumoha", c: "England", b: "2008-08-29", h: 1.7, p: "F Left winger", job: ["2025– Liverpool"], caps: ["2026 4 0"],
    good: ["Running at defenders", "Acceleration", "Skill"], won: [],
    why: "Scored a last-gasp winner at Newcastle in August 2025, aged 16. Left Chelsea's academy for Liverpool.", v: "EbRtHkEPz8c" },
  { n: "Geovany Quenda", c: "Portugal", b: "2007-04-30", h: 1.72, p: "F Right winger and wing-back", job: ["2024–2026 Sporting CP", "2026– Chelsea"], caps: ["2026 1 0"],
    good: ["Dribbling", "Pace", "Left foot, on either side"], won: ["Portuguese league 2025", "Portuguese Cup 2025"],
    why: "Born in Guinea-Bissau. Chelsea agreed the deal more than a year before the move.", v: "2IUxkk_AyIk" },
];

// The videos: channel, length, then what to know about it. Looked at on asOf from a computer in the UK: each one played and is of the player.
//   link  its owner lets it play only on YouTube (tried from the live site: YouTube's own "embeddable" can't be trusted)
//   uk  it plays only in the UK and Ireland       fan  no official one was found
export const videos = `
Crdat6VM2HA|3:55|Barbosa Fútbol Videos|fan
8-YBByPKRrA|3:31|Juventus
dJwsP2c0AHE|10:01|LALIGA|link
ZxX3MyApITQ|5:06|Manchester United|link
YbXq8ntNkxw|6:14|FIFA|link
HIu5W1h05Q8|2:38|Serie A
JI4sYqkUAwg|4:22|Serie A
lPJZu4GJLpk|5:14|Giova Sports|fan
-PSp7frWJEw|1:05|AC Milan
4nIMaOamFeI|4:19|Real Madrid
Th3QotHgv2Y|7:07|FC Bayern
c84tuMHtuWM|3:44|DM Comps|fan
j1wWN_7KuNg|3:54|LALIGA|link
kFcGD-4bUK4|19:59|Real Madrid
VyHlj8aD3kE|2:14|FIFA|link
hmlBSh0KdAQ|7:03|LALIGA|link
JXsATcfVeSk|4:53|LALIGA|link
aD0uh6OwIjU|20:02|LALIGA|link
R1dwKuyA-lk|4:40|Juventus
zBSbqFx9l5o|4:01|FC Bayern
lSnnmFI9cRM|3:12|Juventus
ZV1kSfshqFY|2:51|FIFA|link
PZOQs_C6IhA|6:21|AC Milan
ILQ2lpZfrso|5:26|AC Milan
T1O2vagV_cs|6:13|FIFA|link
XaobZYorigo|8:08|Liverpool FC
cSYGVnhEkR4|3:44|Chelsea Football Club
8hV5a7sM4wg|9:44|Manchester United
9rRftxszLe4|3:23|Premier League|link
QxfCoCXocLA|2:34|Manchester United|link
Lg2w0kmbtZc|7:14|Barbosa Fútbol Videos|fan
KdvLSCahvM0|9:05|Manchester United
bvqWoCaOOyw|3:10|Real Madrid
I0BDsr6Ax6Q|3:11|AC Milan
XgPJ8g05qOw|5:00|The Emirates FA Cup
y7bMkaYANsw|3:47|FIFA|link
XegYZ8y3xMY|1:45|FIFA|link
25rv6hZK-1A|3:39|AFC Ajax
b8-Vem_3BhI|5:39|Real Madrid
sNu61VEPdfU|6:12|FIFA|link
5yySFaJe1yg|6:14|FIFA|link
sPiTbopt7MU|6:13|FIFA|link
OYfuS9k9UtI|3:39|TNT Sports Football
JJKwzAlPpv8|2:46|Bundesliga
w2sNIIBS1ds|2:47|AC Milan
BnAOL7z0GY8|3:50|FIFA|link
8GZ8jdYrnr0|7:54|FC Barcelona
dTMi8w1OAjw|2:01|FIFA|link
hi_YftP91rA|4:20|FIFA|link
m8VlkaLYu5A|2:11|AC Milan
TAXrXQe0vjk|10:30|Premier League
2AJ9fCeLpcw|7:02|Premier League|link
LER1wPvAhG8|5:37|Premier League|link
RmN8oMJ8Y5A|2:51|Sky Sports Premier League|uk
bq_2sFtKvK8|4:29|Manchester United|link
ZWYGRehfmR4|7:57|Chelsea Football Club
B5TH58M2VpM|14:24|LALIGA|link
AP-EGXifnuw|8:45|AS Roma
VU5gQPqrDn0|10:33|AC Milan
s-XPDRTptJk|6:33|Man City
xK9a-9ilVjU|3:14|Real Madrid
59xL61PmPPs|5:36|Celtic FC
QDMKVlNl5Rg|6:34|Real Madrid
NqitrL-L0Fg|5:12|James Mitchell|fan
253r6FlLedk|7:50|FIFA|link
PMZy53PHbY0|16:27|LALIGA|link
xYGK6lxqAqI|4:11|LALIGA|link
6VC5VHn5EQM|11:14|Real Madrid
EppU7FwAyEc|8:03|Man City
OafcIPFrjfU|9:02|Premier League
Hs-XWclIz7c|5:57|Bundesliga
Ql-2UXVhTqc|13:02|Paris Saint-Germain
bDJLHelVbSQ|9:12|Man City
_oLjRoXtLAY|13:53|LALIGA|link
VSsrd2QaxCY|5:37|Real Madrid
BLuUYzETmWM|2:41|Premier League
Tw1fCcNaKhc|9:56|Man City
giOsv8Ul9Ds|8:27|LALIGA|link
TthnLjCrMTg|4:51|Bundesliga
MPn3a0Y6gyQ|13:03|UEFA|link
shkGWuni26w|7:06|Premier League
Jb2jOQGrfBA|11:03|LALIGA|link
K0yKOYGRQnM|10:46|Arsenal
tJaOKt3ue84|11:06|Premier League
51UvxTjGNZg|6:34|FC Barcelona
vdLeviw01-Q|6:11|Bayer 04 Leverkusen
dNIaXpSF1MY|8:24|Man City
0OsqXdOt4XM|5:14|Premier League
gufUnze6R8E|8:20|UEFA|link
oFAuszgbX6Q|6:18|Paris Saint-Germain
ID0SyREHFtY|14:53|LALIGA|link
0DP8A85MELw|12:09|Liverpool FC
OvskGVImXj0|5:31|Real Madrid
u7oQ16eIfzo|8:25|Premier League
BHl9b4b-Rf0|6:27|Real Madrid
2bJN3k2E54A|43:12|Paris Saint-Germain
151lYEDuLI4|2:47|Bundesliga
KxX-R8HzgTk|10:20|Serie A
xAB67xgII9g|13:08|LALIGA|link
9aqPnTmsS1g|5:08|Premier League
Y0hu8fKX1LI|8:11|Premier League
8gFTy6OYCG4|10:03|Premier League
PKSSpQWVAho|8:51|Premier League
-6LKLycDia0|8:00|Arsenal
O8dFeptjKlM|8:01|Arsenal
J1UnAsJolsU|12:43|Serie A
TPDYlzcDS7Y|13:11|Arsenal
DAfD0D5f_s0|8:42|FC Bayern
Ah-xo0eopcU|8:33|LUTYHD|fan
Hy2-BjRE2bw|4:42|FC Bayern
EK5y3hIx18A|23:57|Paris Saint-Germain
pzSKKqeDOm4|1:53|UEFA|link
QUGUxLC4KXk|3:11|FC Barcelona
cQQsgMpy2cA|13:59|FC Barcelona
GYR7Mw67mUM|8:26|LALIGA|link
bevqvt7gqvQ|8:29|SVMM|fan
RcDj8qe-t9U|9:56|Olympique Lyonnais|link
vzwZYkh9wuw|8:14|Nino12x|fan
gTBXNdMvfG0|8:28|LUTYHD|fan
Dver9ChEE5o|9:42|LALIGA|link
PAY9gCvK8Gw|4:03|Juventus
iYY-Tgbnnx8|33:17|Paris Saint-Germain
gYOCe_ClLEI|29:56|Paris Saint-Germain
9my6MuZrFtQ|7:04|rom7ooo|fan
e9SrZA5Y8eE|14:11|Manchester United
-hKKPfIUl0I|4:18|Sky Sports Football|uk
51EXnYFGkws|8:00|Arsenal
R0J4xH7QUmg|1:50|Arsenal|link
jFqzC9gX3Ok|6:16|Arsenal
EbRtHkEPz8c|2:11|Liverpool FC|link
2IUxkk_AyIk|8:35|LUTYHD|fan link
P3S82RxLWK8|4:20|Bundesliga
85NAQC0cajw|3:36|LIGA MX COMPS|fan
gqOLjyQzAZE|11:21|Major League Soccer
`;
