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
//   see   only for who has no free photo: an interview, to show the face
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
  { n: "Gordon Banks", c: "England", b: "1937-12-30", d: "2019-02-12", h: 1.83, p: "G Goalkeeper", job: ["1958–1959 Chesterfield", "1959–1967 Leicester City", "1967–1973 Stoke City", "1977–1978 Fort Lauderdale Strikers"], caps: ["1963 1972 73 0"],
    good: ["Reflexes", "Agility", "Positioning"], won: ["World Cup 1966", "League Cup 1964 and 1972"],
    why: "Kept out Pelé's header at the 1970 World Cup, often called the greatest save ever made. Lost the sight in one eye in a car crash in 1972.", v: "9IXEc6BAHpY" },
  { n: "Dino Zoff", c: "Italy", b: "1942-02-28", h: 1.82, p: "G Goalkeeper", job: ["1961–1963 Udinese", "1963–1967 Mantova", "1967–1972 Napoli", "1972–1983 Juventus"], caps: ["1968 1983 112 0"],
    good: ["Positioning", "Calm", "Concentration"], won: ["World Cup 1982", "Euro 1968", "Serie A, six times", "UEFA Cup 1977"],
    why: "Won the World Cup as captain at 40, the oldest player to do so.", v: "zBBiauaifiw" },
  { n: "Oliver Kahn", c: "Germany", b: "1969-06-15", h: 1.88, p: "G Goalkeeper", job: ["1987–1994 Karlsruher SC", "1994–2008 Bayern Munich"], caps: ["1995 2006 86 0"],
    good: ["Reflexes", "Shot-stopping", "Will to win", "Shouting his defence into place"], won: ["Champions League 2001", "Bundesliga, eight times", "German Cup, six times", "UEFA Cup 1996"],
    why: "The only goalkeeper named best player of a World Cup, in 2002. Saved three penalties in the shoot-out that won the 2001 Champions League.", v: "nMAjDtr1GoI" },
  { n: "Edwin van der Sar", c: "Netherlands", b: "1970-10-29", h: 1.98, p: "G Goalkeeper", job: ["1990–1999 Ajax", "1999–2001 Juventus", "2001–2005 Fulham", "2005–2011 Manchester United", "2016 Noordwijk (one game)"], caps: ["1995 2008 130 0"],
    good: ["Playing with his feet", "Calm", "Reach"], won: ["Champions League 1995 and 2008", "Premier League, four times", "Dutch league, four times"],
    why: "One of the first goalkeepers who passed like an outfield player. Saved Nicolas Anelka's penalty to win the 2008 Champions League.", v: "cpNMrmyAPCM" },
  { n: "Petr Čech", c: "Czech Republic", b: "1982-05-20", h: 1.96, p: "G Goalkeeper", job: ["1999–2001 Chmel Blšany", "2001–2002 Sparta Prague", "2002–2004 Rennes", "2004–2015 Chelsea", "2015–2019 Arsenal"], caps: ["2002 2016 124 0"],
    good: ["Commanding his area", "Shot-stopping", "Penalties"], won: ["Champions League 2012", "Premier League, four times", "FA Cup, five times", "Europa League 2013"],
    why: "Kept 24 clean sheets in his first Premier League season, still the record. Wore a head guard after fracturing his skull in 2006.", v: "yY3sE8kJdks" },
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
  { n: "Giacinto Facchetti", c: "Italy", b: "1942-07-18", d: "2006-09-04", h: 1.91, p: "D Left-back", job: ["1960–1978 Inter Milan"], caps: ["1963 1977 94 3"],
    good: ["Attacking from left-back", "Pace", "Fair play"], won: ["European Cup 1964 and 1965", "Serie A, four times", "Euro 1968"],
    why: "The full-back who showed that defenders could attack, in an Inter side famous for not doing so. Captain of Italy's first European champions.", v: "oyXX25rwcOE" },
  { n: "Carlos Alberto", c: "Brazil", b: "1944-07-17", d: "2016-10-25", h: 1.8, p: "D Right-back", job: ["1963–1966 Fluminense", "1966–1974 Santos (on loan at Botafogo, 1971)", "1974–1976 Fluminense", "1976–1977 Flamengo", "1977–1980 New York Cosmos", "1981 California Surf", "1982 New York Cosmos"], caps: ["1964 1977 53 8"],
    good: ["Attacking from the back", "Leadership", "Shooting"], won: ["World Cup 1970"],
    why: "Captain of the 1970 side. Finished the most famous team goal of all, the fourth in the final against Italy.", v: "2RIuzgf9X_8" },
  { n: "Daniel Passarella", c: "Argentina", b: "1953-05-25", h: 1.7, p: "D Centre-back", job: ["1971–1973 Sarmiento", "1973–1982 River Plate", "1982–1986 Fiorentina", "1986–1988 Inter Milan", "1988–1989 River Plate"], caps: ["1976 1986 70 22"],
    good: ["Heading, though not tall", "Free kicks", "Leadership"], won: ["World Cup 1978 and 1986", "Argentine league, seven times"],
    why: "Captain when Argentina won their first World Cup, in 1978. Scored over 130 goals from centre-back.", v: "MjY2fINvMDo" },
  { n: "Gaetano Scirea", c: "Italy", b: "1953-05-25", d: "1989-09-03", h: 1.78, p: "D Sweeper", job: ["1972–1974 Atalanta", "1974–1988 Juventus"], caps: ["1975 1986 78 2"],
    good: ["Reading the game", "Starting attacks", "Fair play"], won: ["World Cup 1982", "Serie A, seven times", "European Cup 1985", "Cup Winners' Cup 1984", "UEFA Cup 1977"],
    why: "The most elegant of sweepers, and never sent off. Killed in a car crash in Poland at 36.", v: "r_9laGYHT74" },
  { n: "Paul Breitner", c: "West Germany", b: "1951-09-05", h: 1.76, p: "D Left-back, later midfielder", job: ["1970–1974 Bayern Munich", "1974–1977 Real Madrid", "1977–1978 Eintracht Braunschweig", "1978–1983 Bayern Munich"], caps: ["1971 1982 48 10"],
    good: ["Going forward", "Shooting", "Penalties"], won: ["World Cup 1974", "Euro 1972", "European Cup 1974", "Bundesliga, five times", "La Liga, twice"],
    why: "One of the few to score in two World Cup finals, in 1974 and 1982. Known as much for his politics and his hair as for his football.", v: "MavNJw36IQI" },
  { n: "Ronald Koeman", c: "Netherlands", b: "1963-03-21", h: 1.81, p: "D Centre-back", job: ["1980–1983 Groningen", "1983–1986 Ajax", "1986–1989 PSV Eindhoven", "1989–1995 Barcelona", "1995–1997 Feyenoord"], caps: ["1983 1994 78 14"],
    good: ["Free kicks", "Long passing", "Scoring from defence"], won: ["Euro 1988", "European Cup 1988 and 1992", "La Liga, four times", "Dutch league, four times"],
    why: "His free kick at Wembley won Barcelona's first European Cup. The highest-scoring defender in history, with more than 200 goals.", v: "xEdtCk1_WiA" },
  { n: "Matthias Sammer", c: "Germany", b: "1967-09-05", h: 1.81, p: "D Sweeper", job: ["1985–1990 Dynamo Dresden", "1990–1992 VfB Stuttgart", "1992–1993 Inter Milan", "1993–1998 Borussia Dortmund"], caps: ["East Germany 1986 1990 23 6", "Germany 1990 1997 51 8"],
    good: ["Stepping out from the back", "Reading the game", "Tackling"], won: ["Ballon d'Or 1996", "Euro 1996", "Champions League 1997", "Bundesliga, three times"],
    why: "One of only three defenders to win the Ballon d'Or. Scored East Germany's last goals, then won the Euros with Germany.", now: "Adviser at Borussia Dortmund", v: "uhNM6CbAT6M" },
  { n: "Alessandro Nesta", c: "Italy", b: "1976-03-19", h: 1.87, p: "D Centre-back", job: ["1993–2002 Lazio", "2002–2012 Milan", "2012–2014 Montreal Impact", "2014 Chennaiyin"], caps: ["1996 2006 78 0"],
    good: ["Clean tackling", "Timing", "Playing out from the back"], won: ["World Cup 2006", "Champions League 2003 and 2007", "Serie A, three times"],
    why: "As graceful as defending gets. Captained Lazio, his boyhood club, to the title in 2000.", now: "Coach of Avellino", v: "pfRh6UlvY_8" },
  { n: "Giorgio Chiellini", c: "Italy", b: "1984-08-14", h: 1.87, p: "D Centre-back", job: ["2000–2004 Livorno", "2004–2022 Juventus (on loan at Fiorentina, 2004–2005)", "2022–2023 Los Angeles FC"], caps: ["2004 2022 117 8"],
    good: ["Marking", "Strength", "Leadership"], won: ["Euro 2020", "Serie A, nine times", "Italian Cup, five times"],
    why: "Loved defending and showed it. Captain of the side that won Euro 2020, and the man Luis Suárez bit at the 2014 World Cup.", v: "fdEWRtrmuWw" },
  { n: "Javier Zanetti", c: "Argentina", b: "1973-08-10", h: 1.78, p: "D Right-back and midfielder", job: ["1992–1993 Talleres", "1993–1995 Banfield", "1995–2014 Inter Milan"], caps: ["1994 2011 145 5"],
    good: ["Stamina", "Playing anywhere", "Never losing the ball"], won: ["Champions League 2010", "Serie A, five times", "UEFA Cup 1998"],
    why: "Inter's captain and record appearance maker. Led them to the treble in 2010, at 36.", now: "Vice-president of Inter Milan", v: "pEkcYvdkMLA" },
  { n: "Marcel Desailly", c: "France", b: "1968-09-07", h: 1.85, p: "D Centre-back and defensive midfielder", job: ["1986–1992 Nantes", "1992–1993 Marseille", "1993–1998 Milan", "1998–2004 Chelsea", "2004–2005 Al-Gharafa", "2005–2006 Qatar SC"], caps: ["1993 2004 116 3"],
    good: ["Strength", "Tackling", "Reading the game"], won: ["World Cup 1998", "Euro 2000", "Champions League 1993 and 1994", "Serie A, twice"],
    why: "The Rock. Won the Champions League two years running with different clubs, and scored in the second final.", v: "Pw12gNhDDuY" },
  { n: "Lilian Thuram", c: "France", b: "1972-01-01", h: 1.85, p: "D Right-back and centre-back", job: ["1991–1996 Monaco", "1996–2001 Parma", "2001–2006 Juventus", "2006–2008 Barcelona"], caps: ["1994 2008 142 2"],
    good: ["Marking", "Pace", "Tackling"], won: ["World Cup 1998", "Euro 2000", "Serie A, twice", "UEFA Cup 1999"],
    why: "Scored only twice for France in 142 games, both in the 1998 World Cup semi-final. Now campaigns against racism; his son Marcus plays for France too.", v: "C9zGtEcloX4" },
  { n: "Jaap Stam", c: "Netherlands", b: "1972-07-17", h: 1.91, p: "D Centre-back", job: ["1992–1993 Zwolle", "1993–1995 Cambuur", "1995–1996 Willem II", "1996–1998 PSV Eindhoven", "1998–2001 Manchester United", "2001–2004 Lazio", "2004–2006 Milan", "2006–2007 Ajax"], caps: ["1996 2004 67 3"],
    good: ["Strength", "Pace for his size", "One against one"], won: ["Champions League 1999", "Premier League, three times", "FA Cup 1999"],
    why: "Won the league in all three of his seasons at Manchester United. Alex Ferguson later called selling him a mistake.", v: "Es3QbZamTjg" },
  { n: "Tony Adams", c: "England", b: "1966-10-10", h: 1.91, p: "D Centre-back", job: ["1983–2002 Arsenal"], caps: ["1987 2000 66 5"],
    good: ["Leadership", "Heading", "Organising the offside trap"], won: ["English league, four times", "FA Cup, three times", "Cup Winners' Cup 1994", "League Cup, twice"],
    why: "Mr Arsenal: a one-club captain who won the league in three different decades.", v: "kU05rOk6SXw" },
  { n: "Rio Ferdinand", c: "England", b: "1978-11-07", h: 1.89, p: "D Centre-back", job: ["1995–2000 West Ham United (on loan at Bournemouth, 1996–1997)", "2000–2002 Leeds United", "2002–2014 Manchester United", "2014–2015 Queens Park Rangers"], caps: ["1997 2011 81 3"],
    good: ["Playing out from the back", "Pace", "Reading the game"], won: ["Champions League 2008", "Premier League, six times", "League Cup, twice"],
    why: "Twice the world's most expensive defender. Captained United in the 2008 Champions League final.", v: "cg7K3Nk-Uq8" },
  { n: "John Terry", c: "England", b: "1980-12-07", h: 1.87, p: "D Centre-back", job: ["1998–2017 Chelsea (on loan at Nottingham Forest, 2000)", "2017–2018 Aston Villa"], caps: ["2003 2012 78 6"],
    good: ["Leadership", "Heading", "Blocking"], won: ["Premier League, five times", "Champions League 2012", "FA Cup, five times", "Europa League 2013"],
    why: "Chelsea's most successful captain, and the Premier League's highest-scoring defender. Slipped taking the penalty that would have won the 2008 Champions League.", v: "W-XZPUEFhPw" },
  { n: "Ashley Cole", c: "England", b: "1980-12-20", h: 1.76, p: "D Left-back", job: ["1999–2006 Arsenal (on loan at Crystal Palace, 2000)", "2006–2014 Chelsea", "2014–2016 Roma", "2016–2018 LA Galaxy", "2019 Derby County"], caps: ["2001 2014 107 0"],
    good: ["One against one", "Pace", "Overlapping"], won: ["Premier League, three times", "FA Cup, seven times", "Champions League 2012"],
    why: "Won the FA Cup seven times, more than any other player. The one who could stop Cristiano Ronaldo at his quickest.", v: "0knkRcYD8sk" },
  { n: "Nemanja Vidić", c: "Serbia", b: "1981-10-21", h: 1.9, p: "D Centre-back", job: ["2000–2004 Red Star Belgrade (on loan at Spartak Subotica, 2000–2001)", "2004–2006 Spartak Moscow", "2006–2014 Manchester United", "2014–2016 Inter Milan"], caps: ["2002 2011 56 2"],
    good: ["Heading", "Bravery", "Tackling"], won: ["Premier League, five times", "Champions League 2008", "League Cup, three times"],
    why: "The fighter beside Rio Ferdinand, in one of the Premier League's great pairs. Twice its player of the season.", v: "H4cXVYBybcc" },
  { n: "Vincent Kompany", c: "Belgium", b: "1986-04-10", h: 1.92, p: "D Centre-back", job: ["2003–2006 Anderlecht", "2006–2008 Hamburger SV", "2008–2019 Manchester City", "2019–2020 Anderlecht"], caps: ["2004 2019 89 4"],
    good: ["Leadership", "Reading the game", "Strength"], won: ["Premier League, four times", "FA Cup, twice", "League Cup, four times"],
    why: "Captain of the first great Manchester City side. His long-range goal against Leicester all but won the 2019 title.", now: "Coach of Bayern Munich", v: "mhiyOr14OxQ" },
  { n: "Gary Neville", c: "England", b: "1975-02-18", h: 1.78, p: "D Right-back", job: ["1992–2011 Manchester United"], caps: ["1995 2007 85 0"],
    good: ["Reliability", "Crossing", "Working with his winger"], won: ["Premier League, eight times", "Champions League 1999", "FA Cup, three times"],
    why: "One of the Class of '92, and a one-club man. Overlapped David Beckham for a decade.", now: "Television pundit", v: "7vv5Zc4yEAk" },
  { n: "Jamie Carragher", c: "England", b: "1978-01-28", h: 1.85, p: "D Centre-back and full-back", job: ["1996–2013 Liverpool"], caps: ["1999 2010 38 0"],
    good: ["Last-ditch tackling", "Organising", "Bravery"], won: ["Champions League 2005", "FA Cup, twice", "UEFA Cup 2001", "League Cup, three times"],
    why: "Played 737 games for Liverpool and nobody else. Defended through cramp in extra time in Istanbul.", now: "Television pundit", v: "S0UFgjg8BAQ" },
  { n: "Gerard Piqué", c: "Spain", b: "1987-02-02", h: 1.94, p: "D Centre-back", job: ["2004–2008 Manchester United (on loan at Zaragoza, 2006–2007)", "2008–2022 Barcelona"], caps: ["2009 2018 102 5"],
    good: ["Passing out from the back", "Heading", "Positioning"], won: ["World Cup 2010", "Euro 2012", "Champions League, four times", "La Liga, nine times"],
    why: "Puyol's calmer partner in the great Barcelona and Spain sides. Won the Champions League in back-to-back years with different clubs.", now: "Runs the Kings League", v: "mLDFMghMjq0" },
  { n: "Dani Alves", c: "Brazil", b: "1983-05-06", h: 1.72, p: "D Right-back", job: ["2001–2003 Bahia", "2003–2008 Sevilla", "2008–2016 Barcelona", "2016–2017 Juventus", "2017–2019 Paris Saint-Germain", "2019–2021 São Paulo", "2021–2022 Barcelona", "2022–2023 Pumas UNAM"], caps: ["2006 2022 126 8"],
    good: ["Attacking from right-back", "Combining with Messi", "Stamina"], won: ["Champions League, three times", "La Liga, six times", "UEFA Cup, twice", "Copa América, twice", "Olympic gold 2020"],
    why: "One of the most decorated players there has been, with over 40 trophies. The full-back as an extra attacker.", v: "PvI8RMEnlBY" },
  { n: "Marcelo", c: "Brazil", b: "1988-05-12", h: 1.74, p: "D Left-back", job: ["2005–2007 Fluminense", "2007–2022 Real Madrid", "2022–2023 Olympiacos", "2023–2024 Fluminense"], caps: ["2006 2018 58 6"],
    good: ["First touch", "Dribbling", "Attacking from left-back"], won: ["Champions League, five times", "La Liga, six times", "Copa Libertadores 2023"],
    why: "Left-back with the feet of a number 10, and Roberto Carlos's heir. Left Real Madrid with 25 trophies.", v: "-B4orUurUP0" },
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
  { n: "Duncan Edwards", c: "England", b: "1936-10-01", d: "1958-02-21", h: 1.8, p: "M Left half", job: ["1953–1958 Manchester United"], caps: ["1955 1957 18 5"],
    good: ["Power", "Doing everything", "Shooting"], won: ["English league 1956 and 1957"],
    why: "The Busby Babe many thought would be the best of all. Died at 21, two weeks after the Munich air crash.", v: "hpiHSyyClNA" },
  { n: "Didi", c: "Brazil", b: "1928-10-08", d: "2001-05-12", h: 1.72, p: "M Central midfielder", job: ["1947–1949 Madureira", "1949–1956 Fluminense", "1956–1959 Botafogo", "1959–1960 Real Madrid", "1960–1962 Botafogo", "1962–1964 Sporting Cristal", "1964–1965 Botafogo", "1965–1966 Veracruz", "1966 São Paulo"], caps: ["1952 1962 68 20"],
    good: ["Passing", "Free kicks that dipped late", "Calm"], won: ["World Cup 1958 and 1962", "European Cup 1960"],
    why: "Named best player of the 1958 World Cup, ahead of the young Pelé. Made the dipping \"dry leaf\" free kick famous.", v: "fKlPlN4b-oU" },
  { n: "Josef Masopust", c: "Czechoslovakia", b: "1931-02-09", d: "2015-06-29", h: 1.77, p: "M Central midfielder", job: ["1950–1952 Teplice", "1952–1968 Dukla Prague", "1968–1970 Crossing Molenbeek"], caps: ["1954 1966 63 10"],
    good: ["Dribbling out of midfield", "Passing", "Stamina"], won: ["Ballon d'Or 1962", "Czechoslovak league, eight times"],
    why: "Took Czechoslovakia to the 1962 World Cup final and scored first in it.", v: "-Uw-Mqr7WYY" },
  { n: "Luis Suárez Miramontes", c: "Spain", b: "1935-05-02", d: "2023-07-09", h: 1.75, p: "M Playmaker", job: ["1953–1954 Deportivo La Coruña", "1954–1961 Barcelona", "1961–1970 Inter Milan", "1970–1973 Sampdoria"], caps: ["1957 1972 32 14"],
    good: ["Long passing", "Vision", "Shooting"], won: ["Ballon d'Or 1960", "European Cup 1964 and 1965", "Euro 1964", "Serie A, three times", "La Liga, twice"],
    why: "The only man born in Spain to win the Ballon d'Or before Rodri. The brain of the great Inter side. No relation to the Uruguayan.", v: "UHYTTrLsWY0" },
  { n: "Gianni Rivera", c: "Italy", b: "1943-08-18", h: 1.75, p: "M Playmaker", job: ["1958–1960 Alessandria", "1960–1979 Milan"], caps: ["1962 1974 60 14"],
    good: ["Passing", "Vision", "Elegance"], won: ["Ballon d'Or 1969", "European Cup 1963 and 1969", "Serie A, three times", "Euro 1968"],
    why: "Milan's Golden Boy. Scored the winner in the 4–3 semi-final against West Germany in 1970, the \"Game of the Century\".", v: "yO5eaSaBzzU" },
  { n: "Rivellino", c: "Brazil", b: "1946-01-01", h: 1.69, p: "M Attacking midfielder", job: ["1965–1974 Corinthians", "1975–1978 Fluminense", "1978–1981 Al-Hilal"], caps: ["1965 1978 92 26"],
    good: ["Free kicks", "Left foot", "The elastico"], won: ["World Cup 1970"],
    why: "Made the elastico famous, the trick Ronaldinho copied. Hit free kicks harder than anyone in the 1970 side.", v: "CRRT6lc3KOI" },
  { n: "Johan Neeskens", c: "Netherlands", b: "1951-09-15", d: "2024-10-06", h: 1.78, p: "M Central midfielder", job: ["1968–1970 RCH", "1970–1974 Ajax", "1974–1979 Barcelona", "1979–1984 New York Cosmos", "1985 Groningen", "1988–1990 Baar", "1991 Zug"], caps: ["1970 1981 49 17"],
    good: ["Pressing", "Tackling", "Penalties"], won: ["European Cup 1971, 1972 and 1973", "Dutch league, twice", "Cup Winners' Cup 1979"],
    why: "The engine of total football, running so that Cruyff could play. Scored a penalty in the 1974 World Cup final before West Germany had touched the ball.", v: "jL-ZGImvjBA" },
  { n: "Sócrates", c: "Brazil", b: "1954-02-19", d: "2011-12-04", h: 1.92, p: "M Attacking midfielder", job: ["1973–1978 Botafogo-SP", "1978–1984 Corinthians", "1984–1985 Fiorentina", "1986–1987 Flamengo", "1988–1989 Santos", "1989 Botafogo-SP"], caps: ["1979 1986 60 22"],
    good: ["Backheels", "Passing", "Reading the game"], won: ["São Paulo state title, three times"],
    why: "Captain of the loved 1982 side, and a qualified doctor. Led Corinthians Democracy, a players' stand against Brazil's dictatorship.", v: "sAvCP9Vvh_I" },
  { n: "Falcão", c: "Brazil", b: "1953-10-16", h: 1.83, p: "M Central midfielder", job: ["1972–1980 Internacional", "1980–1985 Roma", "1985–1986 São Paulo"], caps: ["1976 1986 31 6"],
    good: ["Passing", "Running a game", "Arriving late to shoot"], won: ["Brazilian league, three times", "Serie A 1983", "Italian Cup, twice"],
    why: "The Eighth King of Rome, for the title he brought Roma in 1983. His roaring celebration against Italy in 1982 is one of the World Cup's great pictures.", v: "IpWl9qF7l6E" },
  { n: "Graeme Souness", c: "Scotland", b: "1953-05-06", h: 1.8, p: "M Central midfielder", job: ["1970–1972 Tottenham Hotspur", "1972–1978 Middlesbrough", "1978–1984 Liverpool", "1984–1986 Sampdoria", "1986–1991 Rangers"], caps: ["1974 1986 54 4"],
    good: ["Tackling", "Passing", "Bossing a midfield"], won: ["European Cup 1978, 1981 and 1984", "English league, five times", "League Cup, four times"],
    why: "Captain of Liverpool's treble winners of 1984. As fine a passer as he was feared as a tackler.", v: "XVvT9VMrJyA" },
  { n: "Bryan Robson", c: "England", b: "1957-01-11", h: 1.75, p: "M Central midfielder", job: ["1975–1981 West Bromwich Albion", "1981–1994 Manchester United", "1994–1997 Middlesbrough"], caps: ["1980 1991 90 26"],
    good: ["Box-to-box running", "Tackling", "Goals from midfield"], won: ["Premier League, twice", "FA Cup, three times", "Cup Winners' Cup 1991"],
    why: "Captain Marvel: Manchester United's longest-serving captain. Scored after 27 seconds against France at the 1982 World Cup.", v: "WneEMPKQPmk" },
  { n: "Michael Laudrup", c: "Denmark", b: "1964-06-15", h: 1.83, p: "M Attacking midfielder", job: ["1981 KB", "1982–1983 Brøndby", "1983–1985 Lazio", "1985–1989 Juventus", "1989–1994 Barcelona", "1994–1996 Real Madrid", "1996–1997 Vissel Kobe", "1997–1998 Ajax"], caps: ["1982 1998 104 37"],
    good: ["No-look passes", "Dribbling", "Vision"], won: ["La Liga, five times in a row", "European Cup 1992", "Serie A 1986"],
    why: "The no-look passer of Cruyff's Dream Team. Won La Liga five years running, four with Barcelona and one with Real Madrid.", v: "a4Np7OS5TAA" },
  { n: "Gheorghe Hagi", c: "Romania", b: "1965-02-05", h: 1.74, p: "M Attacking midfielder", job: ["1982–1983 Farul Constanța", "1983–1986 Sportul Studențesc", "1986–1990 Steaua București", "1990–1992 Real Madrid", "1992–1994 Brescia", "1994–1996 Barcelona", "1996–2001 Galatasaray"], caps: ["1983 2000 124 35"],
    good: ["Left foot", "Long-range shooting", "Vision"], won: ["UEFA Cup 2000", "Turkish league, four times", "Romanian league, three times"],
    why: "The Maradona of the Carpathians. Lobbed Colombia's goalkeeper from the touchline at the 1994 World Cup.", now: "Coach of Romania", v: "rx8GxxrkJEc" },
  { n: "Carlos Valderrama", c: "Colombia", b: "1961-09-02", h: 1.75, p: "M Attacking midfielder", job: ["1980–1984 Unión Magdalena", "1984–1985 Millonarios", "1985–1987 Deportivo Cali", "1987–1991 Montpellier", "1991–1992 Real Valladolid", "1992–1993 Independiente Medellín", "1993–1995 Atlético Junior", "1995–1997 Tampa Bay Mutiny", "1997–1999 Miami Fusion", "2000–2001 Tampa Bay Mutiny", "2001–2002 Colorado Rapids"], caps: ["1985 1998 111 11"],
    good: ["Passing", "Slowing a game down", "Vision"], won: ["South American player of the year 1987 and 1993", "French Cup 1990", "Colombian league, twice"],
    why: "The hair everyone knows, and the passer who took Colombia to three World Cups in a row.", v: "srf6Q_1a4VM" },
  { n: "Fernando Redondo", c: "Argentina", b: "1969-06-06", h: 1.86, p: "M Defensive midfielder", job: ["1985–1990 Argentinos Juniors", "1990–1994 Tenerife", "1994–2000 Real Madrid", "2000–2004 Milan"], caps: ["1992 1999 29 1"],
    good: ["Dribbling out of trouble", "Passing", "Protecting the ball"], won: ["Champions League 1998 and 2000", "La Liga, twice", "Copa América 1993"],
    why: "Proof that a holding midfielder can be the most elegant player on the pitch. Backheeled past Henning Berg at Old Trafford in 2000 to set up Raúl.", v: "crBVfgd7uCc" },
  { n: "Didier Deschamps", c: "France", b: "1968-10-15", h: 1.74, p: "M Defensive midfielder", job: ["1985–1989 Nantes", "1989–1994 Marseille (on loan at Bordeaux, 1990–1991)", "1994–1999 Juventus", "1999–2000 Chelsea", "2000–2001 Valencia"], caps: ["1989 2000 103 4"],
    good: ["Winning the ball", "Leadership", "Simple passing"], won: ["World Cup 1998", "Euro 2000", "Champions League 1993 and 1996", "Serie A, three times"],
    why: "Captain of France's first world champions, then coach of their second in 2018. Cantona called him a water carrier.", v: "8L1sBfER-eo" },
  { n: "Clarence Seedorf", c: "Netherlands", b: "1976-04-01", h: 1.77, p: "M Central midfielder", job: ["1992–1995 Ajax", "1995–1996 Sampdoria", "1996–2000 Real Madrid", "2000–2002 Inter Milan", "2002–2012 Milan", "2012–2014 Botafogo"], caps: ["1994 2008 87 11"],
    good: ["Strength on the ball", "Long-range shooting", "Passing"], won: ["Champions League 1995, 1998, 2003 and 2007", "Serie A, twice", "Dutch league, twice", "La Liga 1997"],
    why: "The only player to win the Champions League with three different clubs: Ajax, Real Madrid and Milan.", now: "Coach of Corinthians", v: "8a8KgTSMfa0" },
  { n: "Edgar Davids", c: "Netherlands", b: "1973-03-13", h: 1.69, p: "M Central midfielder", job: ["1991–1996 Ajax", "1996–1997 Milan", "1997–2004 Juventus (on loan at Barcelona, 2004)", "2004–2005 Inter Milan", "2005–2007 Tottenham Hotspur", "2007–2009 Ajax", "2010 Crystal Palace", "2012–2014 Barnet"], caps: ["1994 2005 74 6"],
    good: ["Winning the ball", "Stamina", "Dribbling"], won: ["Champions League 1995", "Serie A, three times", "Dutch league, three times", "UEFA Cup 1992"],
    why: "The Pitbull in the goggles, which he wore because of glaucoma.", v: "31tHXl-lMro" },
  { n: "Claude Makélélé", c: "France", b: "1973-02-18", h: 1.74, p: "M Defensive midfielder", job: ["1991–1997 Nantes", "1997–1998 Marseille", "1998–2000 Celta Vigo", "2000–2003 Real Madrid", "2003–2008 Chelsea", "2008–2011 Paris Saint-Germain"], caps: ["1995 2008 71 0"],
    good: ["Reading danger", "Winning the ball", "Simple passing"], won: ["Champions League 2002", "La Liga, twice", "Premier League, twice", "French league 1995"],
    why: "So good at protecting a defence that the job is still called the Makélélé role. Real Madrid went four years without a big trophy after selling him.", v: "63WojjZy7QE" },
  { n: "Pavel Nedvěd", c: "Czech Republic", b: "1972-08-30", h: 1.77, p: "M Left midfielder", job: ["1991–1992 Dukla Prague", "1992–1996 Sparta Prague", "1996–2001 Lazio", "2001–2009 Juventus"], caps: ["1994 2006 91 18"],
    good: ["Stamina", "Shooting with both feet", "Running at defenders"], won: ["Ballon d'Or 2003", "Serie A, three times", "Cup Winners' Cup 1999"],
    why: "The Czech Cannon. Suspended for the 2003 Champions League final after a booking in the semi-final he had won for Juventus.", now: "Sporting director of Al Shabab", v: "DHKx20X4_HM" },
  { n: "Juan Román Riquelme", c: "Argentina", b: "1978-06-24", h: 1.82, p: "M Attacking midfielder", job: ["1996–2002 Boca Juniors", "2002–2005 Barcelona (on loan at Villarreal, 2003–2005)", "2005–2007 Villarreal (on loan at Boca Juniors, 2007)", "2007–2014 Boca Juniors", "2014–2015 Argentinos Juniors"], caps: ["1997 2008 51 17"],
    good: ["Shielding the ball", "Through passes", "Free kicks"], won: ["Copa Libertadores 2000, 2001 and 2007", "Argentine league, five times", "Olympic gold 2008"],
    why: "The last great old-fashioned number 10, who walked while others ran. Missed the late penalty that would have taken Villarreal's 2006 semi-final to extra time.", now: "President of Boca Juniors", v: "g2OwlAZTdpw" },
  { n: "Jay-Jay Okocha", c: "Nigeria", b: "1973-08-14", h: 1.75, p: "M Attacking midfielder", job: ["1990–1992 Borussia Neunkirchen", "1992–1996 Eintracht Frankfurt", "1996–1998 Fenerbahçe", "1998–2002 Paris Saint-Germain", "2002–2006 Bolton Wanderers", "2006–2007 Qatar SC", "2007–2008 Hull City"], caps: ["1993 2006 73 14"],
    good: ["Dribbling", "Tricks", "Long-range shooting"], won: ["Olympic gold 1996", "Africa Cup of Nations 1994"],
    why: "So good they named him twice, as Bolton's fans sang. Taught the young Ronaldinho at Paris.", v: "2HFso_FLPV4" },
  { n: "Michael Ballack", c: "Germany", b: "1976-09-26", h: 1.89, p: "M Central midfielder", job: ["1995–1997 Chemnitzer FC", "1997–1999 Kaiserslautern", "1999–2002 Bayer Leverkusen", "2002–2006 Bayern Munich", "2006–2010 Chelsea", "2010–2012 Bayer Leverkusen"], caps: ["1999 2010 98 42"],
    good: ["Heading", "Shooting with both feet", "Late runs"], won: ["Bundesliga, four times", "Premier League 2010", "German Cup, three times", "FA Cup, twice"],
    why: "A great player who kept finishing second: in 2002 he lost the league, the cup, the Champions League and the World Cup final, the last of them suspended.", v: "Gpbbt_J7N0Q" },
  { n: "Gennaro Gattuso", c: "Italy", b: "1978-01-09", h: 1.77, p: "M Defensive midfielder", job: ["1995–1997 Perugia", "1997–1998 Rangers", "1998–1999 Salernitana", "1999–2012 Milan", "2012–2013 Sion"], caps: ["2000 2010 73 1"],
    good: ["Winning the ball", "Stamina", "Aggression"], won: ["World Cup 2006", "Champions League 2003 and 2007", "Serie A, twice"],
    why: "Ringhio, the growl. Did the running so that Pirlo could do the passing, for Milan and for Italy.", now: "Coach of Lazio", v: "_SnCIH-xGlw" },
  { n: "Bastian Schweinsteiger", c: "Germany", b: "1984-08-01", h: 1.83, p: "M Central midfielder", job: ["2002–2015 Bayern Munich", "2015–2017 Manchester United", "2017–2019 Chicago Fire"], caps: ["2004 2016 121 24"],
    good: ["Passing", "Timing", "Playing through pain"], won: ["World Cup 2014", "Champions League 2013", "Bundesliga, eight times", "German Cup, seven times"],
    why: "Began as a winger and became the general of the 2014 world champions. Played on in that final with a cut face.", v: "AjlTJFNLm3Y" },
  { n: "Toni Kroos", c: "Germany", b: "1990-01-04", h: 1.83, p: "M Central midfielder", job: ["2007–2014 Bayern Munich (on loan at Bayer Leverkusen, 2009–2010)", "2014–2024 Real Madrid"], caps: ["2010 2024 114 17"],
    good: ["Passing with either foot", "Setting the rhythm", "Corners"], won: ["World Cup 2014", "Champions League, six times", "La Liga, four times", "Bundesliga, three times"],
    why: "Passed so accurately that it looked easy. Retired at the top, right after winning a sixth Champions League and playing Euro 2024.", v: "KcaM13HMwPg" },
  { n: "Xabi Alonso", c: "Spain", b: "1981-11-25", h: 1.83, p: "M Defensive midfielder", job: ["1999–2004 Real Sociedad (on loan at Eibar, 2000–2001)", "2004–2009 Liverpool", "2009–2014 Real Madrid", "2014–2017 Bayern Munich"], caps: ["2003 2014 114 16"],
    good: ["Long passing", "Positioning", "Tackling"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League 2005 and 2014", "La Liga 2012", "Bundesliga, three times"],
    why: "The long passer in three great midfields. Scored the equaliser in Istanbul in 2005, and coached Leverkusen to their first title.", now: "Coach of Chelsea", v: "Pdp2WaOO-DQ" },
  { n: "Cesc Fàbregas", c: "Spain", b: "1987-05-04", h: 1.79, p: "M Central midfielder", job: ["2003–2011 Arsenal", "2011–2014 Barcelona", "2014–2019 Chelsea", "2019–2022 Monaco", "2022–2023 Como"], caps: ["2006 2016 110 15"],
    good: ["Final pass", "Vision", "Quick thinking"], won: ["World Cup 2010", "Euro 2008 and 2012", "Premier League, twice", "La Liga 2013", "FA Cup, twice"],
    why: "Arsenal's youngest player at 16. Passed to Iniesta for the goal that won the 2010 World Cup.", now: "Coach of Como", v: "KvjB6w3xStg" },
  { n: "David Silva", c: "Spain", b: "1986-01-08", h: 1.7, p: "M Attacking midfielder", job: ["2004–2010 Valencia (on loan at Eibar and Celta Vigo, 2004–2006)", "2010–2020 Manchester City", "2020–2023 Real Sociedad"], caps: ["2006 2018 125 35"],
    good: ["Finding space", "Short passing", "First touch"], won: ["World Cup 2010", "Euro 2008 and 2012", "Premier League, four times", "FA Cup, twice", "League Cup, five times"],
    why: "El Mago, the magician of Manchester City's first four Premier League titles. Headed the first goal of the Euro 2012 final.", v: "ua3o_GPhqpk" },
  { n: "Yaya Touré", c: "Ivory Coast", b: "1983-05-13", h: 1.88, p: "M Central midfielder", job: ["2001–2003 Beveren", "2003–2005 Metalurh Donetsk", "2005–2006 Olympiacos", "2006–2007 Monaco", "2007–2010 Barcelona", "2010–2018 Manchester City", "2018 Olympiacos", "2019 Qingdao Huanghai"], caps: ["2004 2015 101 19"],
    good: ["Running with the ball", "Power", "Shooting"], won: ["Premier League, three times", "Champions League 2009", "La Liga, twice", "Africa Cup of Nations 2015"],
    why: "African player of the year four times running. Scored 20 league goals from midfield when City won the 2014 title.", now: "Coach of Slovan Bratislava", v: "pfYgLKtaaFg" },
  { n: "Wesley Sneijder", c: "Netherlands", b: "1984-06-09", h: 1.7, p: "M Attacking midfielder", job: ["2002–2007 Ajax", "2007–2009 Real Madrid", "2009–2013 Inter Milan", "2013–2017 Galatasaray", "2017–2018 Nice", "2018–2019 Al-Gharafa"], caps: ["2003 2018 134 31"],
    good: ["Through passes", "Shooting with both feet", "Free kicks"], won: ["Champions League 2010", "Serie A 2010", "La Liga 2008", "Turkish league, twice"],
    why: "Won the treble with Inter in 2010 and reached the World Cup final that summer, yet came only fourth in the Ballon d'Or. The Netherlands' most capped player.", v: "MHO0JEbtlZM" },
  { n: "Mesut Özil", c: "Germany", b: "1988-10-15", h: 1.8, p: "M Attacking midfielder", job: ["2006–2008 Schalke 04", "2008–2010 Werder Bremen", "2010–2013 Real Madrid", "2013–2021 Arsenal", "2021–2022 Fenerbahçe", "2022–2023 İstanbul Başakşehir"], caps: ["2009 2018 92 23"],
    good: ["Final pass", "Vision", "First touch"], won: ["World Cup 2014", "La Liga 2012", "FA Cup, three times"],
    why: "The assist king of his time. Made 19 in one Premier League season for Arsenal.", v: "UjwTm9KghK8" },
  { n: "Park Ji-sung", c: "South Korea", b: "1981-03-30", h: 1.75, p: "M Midfielder", job: ["2000–2003 Kyoto Purple Sanga", "2003–2005 PSV Eindhoven", "2005–2012 Manchester United", "2012–2014 Queens Park Rangers (on loan at PSV Eindhoven, 2013–2014)"], caps: ["2000 2011 100 13"],
    good: ["Stamina", "Man-marking", "Tactical sense"], won: ["Champions League 2008", "Premier League, four times", "Dutch league, twice"],
    why: "Three-Lung Park, sent by Ferguson to follow Pirlo everywhere in 2010. The first Asian to play in a Champions League final.", v: "2ZUznS2oj0g" },
  { n: "Robert Pires", c: "France", b: "1973-10-29", h: 1.85, p: "M Left winger", job: ["1993–1998 Metz", "1998–2000 Marseille", "2000–2006 Arsenal", "2006–2010 Villarreal", "2010–2011 Aston Villa", "2014–2015 Goa"], caps: ["1996 2004 79 14"],
    good: ["Cutting inside", "Finishing", "Combining with Henry"], won: ["World Cup 1998", "Euro 2000", "Premier League, twice", "FA Cup, twice"],
    why: "Glided in from the left for Arsenal's unbeaten side. Set up the golden goal that won Euro 2000.", v: "Pnuz95dEDcA" },
  { n: "Deco", c: "Portugal", b: "1977-08-27", h: 1.74, p: "M Central midfielder", job: ["1996–1997 Corinthians", "1997 CSA", "1997–1998 Benfica (on loan at Alverca)", "1998–1999 Salgueiros", "1999–2004 Porto", "2004–2008 Barcelona", "2008–2010 Chelsea", "2010–2013 Fluminense"], caps: ["2003 2010 75 5"],
    good: ["Passing", "Dribbling", "Work without the ball"], won: ["Champions League 2004 and 2006", "Portuguese league, three times", "La Liga, twice", "Premier League 2010", "UEFA Cup 2003"],
    why: "The playmaker of Mourinho's Porto, who won the Champions League with them and again with Barcelona. Second in the 2004 Ballon d'Or.", now: "Sporting director of Barcelona", v: "NaWnZ0kovrY" },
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
  { n: "Stanley Matthews", c: "England", b: "1915-02-01", d: "2000-02-23", h: 1.75, p: "F Right winger", job: ["1932–1947 Stoke City", "1947–1961 Blackpool", "1961–1965 Stoke City"], caps: ["1934 1957 54 11"],
    good: ["Dribbling", "Crossing", "Staying fit"], won: ["Ballon d'Or 1956", "FA Cup 1953"],
    why: "Won the first Ballon d'Or, at 41, and played in the top division at 50. The 1953 FA Cup final is still called the Matthews final.", v: "07Y5XidXdP4" },
  { n: "Giuseppe Meazza", c: "Italy", b: "1910-08-23", d: "1979-08-21", h: 1.69, p: "F Forward", job: ["1927–1940 Inter Milan", "1940–1942 Milan", "1942–1943 Juventus", "1944 Varese", "1945–1946 Atalanta", "1946–1947 Inter Milan"], caps: ["1930 1939 53 33"],
    good: ["Dribbling", "Finishing", "Creating"], won: ["World Cup 1934 and 1938", "Serie A, three times"],
    why: "The first great star of Italian football. The San Siro is officially named after him.", v: "xUgoQkG34Es" },
  { n: "Raymond Kopa", c: "France", b: "1931-10-13", d: "2017-03-03", h: 1.68, p: "F Forward and playmaker", job: ["1949–1951 Angers", "1951–1956 Reims", "1956–1959 Real Madrid", "1959–1967 Reims"], caps: ["1952 1962 45 18"],
    good: ["Dribbling", "Passing", "Creating"], won: ["Ballon d'Or 1958", "European Cup 1957, 1958 and 1959", "La Liga, twice", "French league, four times"],
    why: "A miner's son who became the first Frenchman to win the Ballon d'Or. The award for the best young player is named after him.", v: "lLnJahD94MA" },
  { n: "Just Fontaine", c: "France", b: "1933-08-18", d: "2023-02-28", h: 1.74, p: "F Striker", job: ["1950–1953 US Marocaine", "1953–1956 Nice", "1956–1962 Reims"], caps: ["1953 1960 21 30"],
    good: ["Finishing", "Pace", "Movement"], won: ["World Cup Golden Boot 1958", "French league, four times"],
    why: "Scored 13 goals at the 1958 World Cup, a record nobody has come near. Injury ended his career at 28.", v: "kLzNcN98t74" },
  { n: "Sándor Kocsis", c: "Hungary", b: "1929-09-21", d: "1979-07-22", h: 1.77, p: "F Striker", job: ["1946–1950 Ferencváros", "1950–1956 Honvéd", "1957–1958 Young Fellows Zürich", "1958–1965 Barcelona"], caps: ["1948 1956 68 75"],
    good: ["Heading", "Finishing", "Movement"], won: ["World Cup Golden Boot 1954", "Olympic gold 1952", "La Liga, twice", "Hungarian league, four times"],
    why: "Golden Head, with 75 goals in 68 games for Hungary's Mighty Magyars. Top scorer at the 1954 World Cup with 11.", v: "Z5rxa1d2KEE" },
  { n: "Francisco Gento", c: "Spain", b: "1933-10-21", d: "2022-01-18", h: 1.68, p: "F Left winger", job: ["1952–1953 Racing Santander", "1953–1971 Real Madrid"], caps: ["1955 1969 43 5"],
    good: ["Sprinting", "Crossing", "Stopping dead"], won: ["European Cup, six times", "La Liga, twelve times"],
    why: "Won six European Cups, a record that stood alone for almost 60 years.", v: "0eOGFJLow3Q" },
  { n: "Omar Sívori", c: "Argentina", b: "1935-10-02", d: "2005-02-17", h: 1.63, p: "F Forward", job: ["1954–1957 River Plate", "1957–1965 Juventus", "1965–1969 Napoli"], caps: ["1956 1957 19 9", "Italy 1961 1962 9 8"],
    good: ["Dribbling", "Finishing", "Nutmegs"], won: ["Ballon d'Or 1961", "Serie A, three times", "Copa América 1957", "Argentine league, three times"],
    why: "Socks down, no shin pads, and a nutmeg for anyone who came near. Part of Juventus's Magical Trio with John Charles and Giampiero Boniperti.", v: "nkJpcq4lILg" },
  { n: "Denis Law", c: "Scotland", b: "1940-02-24", d: "2025-01-17", h: 1.75, p: "F Striker", job: ["1956–1960 Huddersfield Town", "1960–1961 Manchester City", "1961–1962 Torino", "1962–1973 Manchester United", "1973–1974 Manchester City"], caps: ["1958 1974 55 30"],
    good: ["Finishing", "Heading", "Bravery"], won: ["Ballon d'Or 1964", "English league, twice", "FA Cup 1963"],
    why: "The only Scot to win the Ballon d'Or, and one of United's trinity with Best and Charlton. His last league goal, for City, was a backheel against United.", v: "GAWR-iR7PGY" },
  { n: "Jimmy Greaves", c: "England", b: "1940-02-20", d: "2021-09-19", h: 1.73, p: "F Striker", job: ["1957–1961 Chelsea", "1961 Milan", "1961–1970 Tottenham Hotspur", "1970–1971 West Ham United"], caps: ["1959 1967 57 44"],
    good: ["Finishing", "Dribbling", "Calm in front of goal"], won: ["FA Cup, twice", "Cup Winners' Cup 1963"],
    why: "England's most natural finisher: 357 goals in the top division, still the record. Injured during the 1966 World Cup, he lost his place to Geoff Hurst.", v: "hv2usBeYhMM" },
  { n: "Geoff Hurst", c: "England", b: "1941-12-08", h: 1.82, p: "F Striker", job: ["1958–1972 West Ham United", "1972–1975 Stoke City", "1975–1976 West Bromwich Albion", "1976 Cork Celtic", "1976 Seattle Sounders", "1976–1979 Telford United"], caps: ["1966 1972 49 24"],
    good: ["Heading", "Holding the ball up", "Near-post runs"], won: ["World Cup 1966", "FA Cup 1964", "Cup Winners' Cup 1965"],
    why: "Scored a hat-trick in the 1966 World Cup final. Nobody else did so in a men's final until Kylian Mbappé in 2022.", v: "qxnFW3LjDIg" },
  { n: "Flórián Albert", c: "Hungary", b: "1941-09-15", d: "2011-10-31", h: 1.81, p: "F Forward", job: ["1958–1974 Ferencváros"], caps: ["1959 1974 75 31"],
    good: ["Dribbling", "Elegance", "Creating"], won: ["Ballon d'Or 1967", "Fairs Cup 1965", "Hungarian league, four times"],
    why: "The Emperor, the only Hungarian to win the Ballon d'Or. Outplayed Brazil at the 1966 World Cup.", v: "X2slzT5xSKc" },
  { n: "Jairzinho", c: "Brazil", b: "1944-12-25", h: 1.73, p: "F Right winger", job: ["1962–1974 Botafogo", "1974–1975 Marseille", "1975 Kaizer Chiefs", "1976 Cruzeiro", "1977 Portuguesa (Venezuela)", "1978–1979 Noroeste", "1979 Fast Clube", "1980–1981 Jorge Wilstermann", "1981–1982 Botafogo", "1982–1983 9 de Octubre"], caps: ["1964 1982 81 33"],
    good: ["Power", "Pace", "Finishing"], won: ["World Cup 1970", "Copa Libertadores 1976"],
    why: "The Hurricane: scored in every game of the 1970 World Cup, the final included.", v: "j-VCYveQdY8" },
  { n: "Gigi Riva", c: "Italy", b: "1944-11-07", d: "2024-01-22", h: 1.8, p: "F Striker", job: ["1962–1963 Legnano", "1963–1976 Cagliari"], caps: ["1965 1974 42 35"],
    good: ["Left-foot shooting", "Heading", "Power"], won: ["Serie A 1970", "Euro 1968"],
    why: "Italy's record scorer, with 35 in 42 games. Turned down the giants of the north to stay in Sardinia, and won Cagliari their only title.", v: "_VHzxg67Dpw" },
  { n: "Oleg Blokhin", c: "Soviet Union", b: "1952-11-05", h: 1.8, p: "F Forward", job: ["1969–1988 Dynamo Kyiv", "1988–1989 Vorwärts Steyr", "1989–1990 Aris Limassol"], caps: ["1972 1988 112 42"],
    good: ["Sprinting", "Finishing", "Running at defenders"], won: ["Ballon d'Or 1975", "Cup Winners' Cup 1975 and 1986", "Soviet league, eight times"],
    why: "The Soviet Union's record scorer and most capped player. Won the Ballon d'Or after leading Dynamo Kyiv to their first European trophy.", v: "7A9byxDcnAc" },
  { n: "Allan Simonsen", c: "Denmark", b: "1952-12-15", h: 1.65, p: "F Forward", job: ["1971–1972 Vejle", "1972–1979 Borussia Mönchengladbach", "1979–1982 Barcelona", "1982–1983 Charlton Athletic", "1983–1989 Vejle"], caps: ["1972 1986 55 20"],
    good: ["Pace", "Dribbling", "Finishing"], won: ["Ballon d'Or 1977", "Bundesliga, three times", "UEFA Cup 1975 and 1979", "Cup Winners' Cup 1982"],
    why: "The only Dane to win the Ballon d'Or. Scored in the finals of all three European cups of his day.", v: "eaNZ740qS5U" },
  { n: "Kevin Keegan", c: "England", b: "1951-02-14", d: "2026-07-20", h: 1.73, p: "F Forward", job: ["1968–1971 Scunthorpe United", "1971–1977 Liverpool", "1977–1980 Hamburger SV", "1980–1982 Southampton", "1982–1984 Newcastle United"], caps: ["1972 1982 63 21"],
    good: ["Work rate", "Movement", "Heading for his size"], won: ["Ballon d'Or 1978 and 1979", "European Cup 1977", "English league, three times", "Bundesliga 1979", "UEFA Cup, twice"],
    why: "The only Englishman to win the Ballon d'Or twice. As a manager he brought Newcastle back up and nearly won the 1996 title.", v: "laiLXKWR0uE" },
  { n: "Mario Kempes", c: "Argentina", b: "1954-07-15", h: 1.84, p: "F Striker", job: ["1973–1974 Instituto", "1974–1976 Rosario Central", "1976–1981 Valencia", "1981–1982 River Plate", "1982–1984 Valencia", "1984–1986 Hércules", "1986–1987 First Vienna", "1987–1990 St. Pölten", "1990–1992 Krems", "1995 Fernández Vial", "1995–1996 Pelita Jaya", "1996 Lushnja"], caps: ["1973 1982 43 20"],
    good: ["Running with the ball", "Shooting", "Finishing"], won: ["World Cup 1978", "World Cup Golden Boot 1978", "Cup Winners' Cup 1980", "Spanish Cup 1979"],
    why: "Won Argentina their first World Cup: two goals in the final, and top scorer. The only player in that squad who was with a foreign club.", v: "C7PMSNABUn4" },
  { n: "Karl-Heinz Rummenigge", c: "West Germany", b: "1955-09-25", h: 1.82, p: "F Forward", job: ["1974–1984 Bayern Munich", "1984–1987 Inter Milan", "1987–1989 Servette"], caps: ["1976 1986 95 45"],
    good: ["Dribbling at speed", "Finishing", "Heading"], won: ["Ballon d'Or 1980 and 1981", "Euro 1980", "European Cup 1975 and 1976", "Bundesliga, twice"],
    why: "Europe's best around 1980. Captain in two lost World Cup finals, 1982 and 1986, then the man who ran Bayern Munich for years.", v: "egLUB1JXUwI" },
  { n: "Paolo Rossi", c: "Italy", b: "1956-09-23", d: "2020-12-09", h: 1.74, p: "F Striker", job: ["1973–1976 Juventus (on loan at Como, 1975–1976)", "1976–1980 Vicenza (on loan at Perugia, 1979–1980)", "1981–1985 Juventus", "1985–1986 Milan", "1986–1987 Hellas Verona"], caps: ["1977 1986 48 20"],
    good: ["Movement", "Finishing", "Being in the right place"], won: ["World Cup 1982", "Ballon d'Or 1982", "World Cup Golden Boot 1982", "European Cup 1985", "Serie A, twice"],
    why: "Came back from a two-year ban just before the 1982 World Cup, scored a hat-trick against Brazil and won it for Italy.", v: "V39o8bfxoEQ" },
  { n: "Ian Rush", c: "Wales", b: "1961-10-20", h: 1.8, p: "F Striker", job: ["1978–1980 Chester", "1980–1986 Liverpool", "1986–1988 Juventus (on loan at Liverpool, 1986–1987)", "1988–1996 Liverpool", "1996–1997 Leeds United", "1997–1998 Newcastle United", "1998–1999 Wrexham", "1999–2000 Sydney Olympic"], caps: ["1980 1996 73 28"],
    good: ["Finishing", "Pressing defenders", "Timing his runs"], won: ["European Cup, twice", "English league, five times", "FA Cup, three times", "League Cup, five times"],
    why: "Liverpool's record scorer, with 346 goals. The first defender too: he pressed from the front long before it was fashionable.", v: "ZcOdP23c_bQ" },
  { n: "Hugo Sánchez", c: "Mexico", b: "1958-07-11", h: 1.74, p: "F Striker", job: ["1976–1981 Pumas UNAM", "1981–1985 Atlético Madrid", "1985–1992 Real Madrid", "1992–1993 América", "1993–1994 Rayo Vallecano", "1994–1995 Atlante", "1995–1996 Linz", "1996 Dallas Burn", "1997 Atlético Celaya"], caps: ["1977 1994 58 29"],
    good: ["First-time finishing", "Overhead kicks", "Penalties"], won: ["La Liga, five times in a row", "UEFA Cup 1986", "La Liga top scorer, five times"],
    why: "Mexico's greatest player. In 1989–90 he scored 38 league goals for Real Madrid, every one with a single touch, and celebrated with somersaults.", v: "JhcBajLhuoU" },
  { n: "Gary Lineker", c: "England", b: "1960-11-30", h: 1.77, p: "F Striker", job: ["1978–1985 Leicester City", "1985–1986 Everton", "1986–1989 Barcelona", "1989–1992 Tottenham Hotspur", "1992–1994 Nagoya Grampus"], caps: ["1984 1992 80 48"],
    good: ["Finishing", "Movement in the box", "Pace"], won: ["World Cup Golden Boot 1986", "Cup Winners' Cup 1989", "FA Cup 1991", "Spanish Cup 1988"],
    why: "The first Englishman to win the World Cup's Golden Boot, and never shown a card in his career. Later the face of football on the BBC.", v: "bguG0gUHbf0" },
  { n: "Igor Belanov", c: "Soviet Union", b: "1960-09-25", h: 1.74, p: "F Forward", job: ["1979–1981 SKA Odesa", "1981–1985 Chornomorets Odesa", "1985–1989 Dynamo Kyiv", "1989–1991 Borussia Mönchengladbach", "1991–1995 Eintracht Braunschweig", "1995–1996 Chornomorets Odesa", "1996–1997 Metalurh Mariupol"], caps: ["1985 1990 33 8"],
    good: ["Pace", "Shooting", "Counter-attacks"], won: ["Ballon d'Or 1986", "Cup Winners' Cup 1986", "Soviet league, twice"],
    why: "One of the most surprising Ballon d'Or winners. Scored a hat-trick against Belgium at the 1986 World Cup, and still lost.", v: "4P760B3sePg" },
  { n: "Jean-Pierre Papin", c: "France", b: "1963-11-05", h: 1.76, p: "F Striker", job: ["1984–1985 Valenciennes", "1985–1986 Club Brugge", "1986–1992 Marseille", "1992–1994 Milan", "1994–1996 Bayern Munich", "1996–1998 Bordeaux", "1998–1999 Guingamp"], caps: ["1986 1995 54 30"],
    good: ["Volleys", "Finishing", "Movement"], won: ["Ballon d'Or 1991", "French league, four times", "Champions League 1994", "UEFA Cup 1996", "Serie A, twice"],
    why: "His volleys were so good the French gave them his name: papinade. French league top scorer five years running.", v: "NFI8UpT_Pec" },
  { n: "Jürgen Klinsmann", c: "Germany", b: "1964-07-30", h: 1.81, p: "F Striker", job: ["1981–1984 Stuttgarter Kickers", "1984–1989 VfB Stuttgart", "1989–1992 Inter Milan", "1992–1994 Monaco", "1994–1995 Tottenham Hotspur", "1995–1997 Bayern Munich", "1997–1998 Sampdoria (on loan at Tottenham Hotspur, 1997–1998)"], caps: ["1987 1998 108 47"],
    good: ["Finishing", "Heading", "Acrobatics"], won: ["World Cup 1990", "Euro 1996", "UEFA Cup 1991 and 1996", "Bundesliga 1997"],
    why: "Scored at six big tournaments in a row. Accused of diving, he celebrated his first Tottenham goal with one, and won England over.", v: "iLMTeX8j3NU" },
  { n: "Roger Milla", c: "Cameroon", b: "1952-05-20", h: 1.76, p: "F Striker", job: ["1970–1974 Léopard Douala", "1974–1977 Tonnerre Yaoundé", "1977–1979 Valenciennes", "1979–1980 Monaco", "1980–1984 Bastia", "1984–1986 Saint-Étienne", "1986–1989 Montpellier", "1989–1990 Saint-Pierroise", "1990–1994 Tonnerre Yaoundé"], caps: ["1973 1994 77 43"],
    good: ["Finishing", "Impact as a substitute", "Dribbling"], won: ["Africa Cup of Nations 1984 and 1988", "French Cup, twice"],
    why: "Danced with the corner flag at 38 as Cameroon reached the 1990 quarter-finals. Scored again at 42 in 1994, still the oldest World Cup scorer.", v: "hFS6jgWGeC8" },
  { n: "Hristo Stoichkov", c: "Bulgaria", b: "1966-02-08", h: 1.78, p: "F Forward", job: ["1982–1984 Hebros Harmanli", "1984–1990 CSKA Sofia", "1990–1995 Barcelona", "1995–1996 Parma", "1996–1998 Barcelona", "1998 Al-Nassr", "1998–1999 Kashiwa Reysol", "2000–2002 Chicago Fire", "2003 D.C. United"], caps: ["1986 1999 83 37"],
    good: ["Left-foot shooting", "Free kicks", "Aggression"], won: ["Ballon d'Or 1994", "European Cup 1992", "La Liga, five times", "Bulgarian league, three times"],
    why: "The temper and the left foot of Cruyff's Dream Team. Took Bulgaria, who had never won a World Cup game, to the 1994 semi-finals.", v: "nRN-Wc3heGY" },
  { n: "Gabriel Batistuta", c: "Argentina", b: "1969-02-01", h: 1.89, p: "F Striker", job: ["1988–1989 Newell's Old Boys", "1989–1990 River Plate", "1990–1991 Boca Juniors", "1991–2000 Fiorentina", "2000–2003 Roma (on loan at Inter Milan, 2003)", "2003–2005 Al-Arabi"], caps: ["1991 2002 78 56"],
    good: ["Shooting power", "Heading", "Finishing"], won: ["Copa América 1991 and 1993", "Serie A 2001", "Italian Cup 1996"],
    why: "Batigol. Stayed with Fiorentina when they went down, and has a statue there. The only player with hat-tricks at two World Cups.", v: "mv-dmR3T6aE" },
  { n: "Ian Wright", c: "England", b: "1963-11-03", h: 1.75, p: "F Striker", job: ["1985–1991 Crystal Palace", "1991–1998 Arsenal", "1998–1999 West Ham United (on loan at Nottingham Forest, 1999)", "1999–2000 Celtic", "2000 Burnley"], caps: ["1991 1998 33 9"],
    good: ["Finishing", "Pace", "Improvising"], won: ["Premier League 1998", "FA Cup, twice", "League Cup 1993", "Cup Winners' Cup 1994"],
    why: "Playing Sunday football at 21, and Arsenal's record scorer by 33, until Thierry Henry passed him.", now: "Television pundit", v: "7UslmEai4ts" },
  { n: "Gianfranco Zola", c: "Italy", b: "1966-07-05", h: 1.68, p: "F Second striker", job: ["1984–1986 Nuorese", "1986–1989 Torres", "1989–1993 Napoli", "1993–1996 Parma", "1996–2003 Chelsea", "2003–2005 Cagliari"], caps: ["1991 1997 35 10"],
    good: ["Free kicks", "Dribbling", "Final pass"], won: ["Serie A 1990", "UEFA Cup 1995", "Cup Winners' Cup 1998", "FA Cup, twice"],
    why: "Learnt free kicks from Maradona at Napoli. Came on and scored within a minute to win Chelsea the 1998 Cup Winners' Cup.", v: "zfk-TaKe5NM" },
  { n: "Rivaldo", c: "Brazil", b: "1972-04-19", h: 1.87, p: "F Forward and playmaker", job: ["1991–1992 Santa Cruz", "1992–1994 Mogi Mirim (on loan at Corinthians, 1993–1994)", "1994–1996 Palmeiras", "1996–1997 Deportivo La Coruña", "1997–2002 Barcelona", "2002–2003 Milan", "2004 Cruzeiro", "2004–2007 Olympiacos", "2007–2008 AEK Athens", "2008–2011 Bunyodkor (on loan at São Paulo, 2011)", "2012 Kabuscorp", "2013 São Caetano", "2014–2015 Mogi Mirim"], caps: ["1993 2003 74 35"],
    good: ["Left foot", "Free kicks", "Dribbling"], won: ["World Cup 2002", "Ballon d'Or 1999", "Champions League 2003", "La Liga 1998 and 1999", "Copa América 1999"],
    why: "The left foot of Brazil's three Rs, with Ronaldo and Ronaldinho. Completed a hat-trick against Valencia in 2001 with an overhead kick from the edge of the box.", v: "tXbEqFVLC0A" },
  { n: "Raúl", c: "Spain", b: "1977-06-27", h: 1.8, p: "F Forward", job: ["1994–2010 Real Madrid", "2010–2012 Schalke 04", "2012–2014 Al Sadd", "2014–2015 New York Cosmos"], caps: ["1996 2006 102 44"],
    good: ["Movement", "Chipped finishes", "Reading the game"], won: ["Champions League 1998, 2000 and 2002", "La Liga, six times", "German Cup 2011"],
    why: "Real Madrid's captain and record appearance maker, with 741 games. Never shown a red card.", now: "Coach of Oviedo", v: "4vmHSO1vACM" },
  { n: "Alessandro Del Piero", c: "Italy", b: "1974-11-09", h: 1.74, p: "F Second striker", job: ["1991–1993 Padova", "1993–2012 Juventus", "2012–2014 Sydney FC", "2014 Delhi Dynamos"], caps: ["1995 2008 91 27"],
    good: ["Curling shots from the left", "Free kicks", "Vision"], won: ["World Cup 2006", "Champions League 1996", "Serie A, six times"],
    why: "Juventus's record scorer and appearance maker, who stayed when they were put down a division. Curled so many into the far corner that Italians call the spot the Del Piero zone.", v: "1x9ohaOSi0k" },
  { n: "Andriy Shevchenko", c: "Ukraine", b: "1976-09-29", h: 1.83, p: "F Striker", job: ["1994–1999 Dynamo Kyiv", "1999–2006 Milan", "2006–2009 Chelsea (on loan at Milan, 2008–2009)", "2009–2012 Dynamo Kyiv"], caps: ["1995 2012 111 48"],
    good: ["Finishing", "Pace", "Movement"], won: ["Ballon d'Or 2004", "Champions League 2003", "Serie A 2004", "Ukrainian league, five times"],
    why: "Scored the penalty that won the 2003 Champions League. Ukraine's greatest player, with both goals in their first win at a Euros.", now: "President of Ukraine's football association", v: "XaT4-Njg_xg" },
  { n: "Michael Owen", c: "England", b: "1979-12-14", h: 1.73, p: "F Striker", job: ["1996–2004 Liverpool", "2004–2005 Real Madrid", "2005–2009 Newcastle United", "2009–2012 Manchester United", "2012–2013 Stoke City"], caps: ["1998 2008 89 40"],
    good: ["Pace", "Finishing", "Running in behind"], won: ["Ballon d'Or 2001", "FA Cup 2001", "UEFA Cup 2001", "League Cup, three times", "Premier League 2011"],
    why: "Ran through Argentina at 18, at the 1998 World Cup. The last Englishman to win the Ballon d'Or until Harry Kane. Injuries took his pace young.", v: "yqxxI9ntsAY" },
  { n: "Ruud van Nistelrooy", c: "Netherlands", b: "1976-07-01", h: 1.88, p: "F Striker", job: ["1993–1997 Den Bosch", "1997–1998 Heerenveen", "1998–2001 PSV Eindhoven", "2001–2006 Manchester United", "2006–2010 Real Madrid", "2010–2011 Hamburger SV", "2011–2012 Málaga"], caps: ["1998 2011 70 35"],
    good: ["Finishing", "Movement in the box", "Hold-up play"], won: ["Premier League 2003", "La Liga 2007 and 2008", "FA Cup 2004", "Dutch league, twice"],
    why: "A pure penalty-box striker: 150 goals in 219 games for Manchester United, almost all from inside the area. Top scorer in three leagues.", v: "823I-aDkzQ0" },
  { n: "Filippo Inzaghi", c: "Italy", b: "1973-08-09", h: 1.81, p: "F Striker", job: ["1991–1995 Piacenza (on loan at AlbinoLeffe and Hellas Verona)", "1995–1996 Parma", "1996–1997 Atalanta", "1997–2001 Juventus", "2001–2012 Milan"], caps: ["1997 2007 57 25"],
    good: ["Playing on the last defender's shoulder", "Tap-ins", "Timing"], won: ["World Cup 2006", "Champions League 2003 and 2007", "Serie A, three times"],
    why: "Born offside, Alex Ferguson joked. Scored both goals when Milan won the 2007 Champions League final.", now: "Coach of Palermo", v: "YU-MYJwUr3E" },
  { n: "Miroslav Klose", c: "Germany", b: "1978-06-09", h: 1.84, p: "F Striker", job: ["1999–2004 Kaiserslautern", "2004–2007 Werder Bremen", "2007–2011 Bayern Munich", "2011–2016 Lazio"], caps: ["2001 2014 137 71"],
    good: ["Heading", "Movement", "Finishing"], won: ["World Cup 2014", "World Cup Golden Boot 2006", "Bundesliga, twice", "German Cup, twice"],
    why: "Germany's record scorer, with 71. His 16 World Cup goals over four tournaments were the record when he retired. Celebrated with a somersault.", now: "Coach of Nürnberg", v: "DrAkH2dSozQ" },
  { n: "David Villa", c: "Spain", b: "1981-12-03", h: 1.75, p: "F Striker", job: ["2001–2003 Sporting Gijón", "2003–2005 Real Zaragoza", "2005–2010 Valencia", "2010–2013 Barcelona", "2013–2014 Atlético Madrid", "2014–2018 New York City", "2019–2020 Vissel Kobe"], caps: ["2005 2017 98 59"],
    good: ["Finishing with both feet", "Cutting in from the left", "Movement"], won: ["World Cup 2010", "Euro 2008", "Champions League 2011", "La Liga, three times"],
    why: "Spain's record scorer, with 59. Scored five of the eight goals that won the 2010 World Cup.", v: "PCsvuKY_FmU" },
  { n: "Fernando Torres", c: "Spain", b: "1984-03-20", h: 1.86, p: "F Striker", job: ["2001–2007 Atlético Madrid", "2007–2011 Liverpool", "2011–2015 Chelsea (on loan at Milan, 2014–2015)", "2015–2018 Atlético Madrid (on loan from Milan until 2016)", "2018–2019 Sagan Tosu"], caps: ["2003 2014 110 38"],
    good: ["Pace", "Finishing", "Running in behind"], won: ["World Cup 2010", "Euro 2008 and 2012", "Champions League 2012", "Europa League 2013 and 2018"],
    why: "El Niño. Scored the goal that won Euro 2008 and began Spain's great run. At Liverpool there was no better striker; at Chelsea he was never the same.", now: "Coach of Atlético Madrid's second team", v: "WX3BpfSMO7E" },
  { n: "Robin van Persie", c: "Netherlands", b: "1983-08-06", h: 1.86, p: "F Striker", job: ["2001–2004 Feyenoord", "2004–2012 Arsenal", "2012–2015 Manchester United", "2015–2018 Fenerbahçe", "2018–2019 Feyenoord"], caps: ["2005 2017 102 50"],
    good: ["Volleys", "Left foot", "First touch"], won: ["Premier League 2013", "FA Cup 2005", "UEFA Cup 2002", "Premier League top scorer, twice"],
    why: "Left Arsenal for United and won them the 2013 title. The diving header against Spain in 2014 is one of the great World Cup goals.", v: "HWhWDau5SPg" },
  { n: "Carlos Tevez", c: "Argentina", b: "1984-02-05", h: 1.71, p: "F Forward", job: ["2001–2004 Boca Juniors", "2005–2006 Corinthians", "2006–2007 West Ham United", "2007–2009 Manchester United", "2009–2013 Manchester City", "2013–2015 Juventus", "2015–2016 Boca Juniors", "2016–2018 Shanghai Shenhua", "2018–2021 Boca Juniors"], caps: ["2004 2015 76 13"],
    good: ["Work rate", "Dribbling", "Shooting"], won: ["Champions League 2008", "Premier League, three times", "Serie A, twice", "Copa Libertadores 2003", "Olympic gold 2004"],
    why: "Kept West Ham up on the last day of 2007, then crossed Manchester, winning the league with both clubs. Named El Apache after his neighbourhood.", v: "uQRk_Bwxqso" },
  { n: "Arjen Robben", c: "Netherlands", b: "1984-01-23", h: 1.8, p: "F Right winger", job: ["2000–2002 Groningen", "2002–2004 PSV Eindhoven", "2004–2007 Chelsea", "2007–2009 Real Madrid", "2009–2019 Bayern Munich", "2020–2021 Groningen"], caps: ["2003 2017 96 37"],
    good: ["Cutting in from the right", "Pace", "Left foot"], won: ["Champions League 2013", "Bundesliga, eight times", "Premier League, twice", "La Liga 2008", "German Cup, five times"],
    why: "Everyone knew he would cut in and shoot with his left, and nobody could stop it. Scored the late winner in the 2013 Champions League final.", v: "eoSL0bj0BLU" },
  { n: "Franck Ribéry", c: "France", b: "1983-04-07", h: 1.7, p: "F Left winger", job: ["2000–2002 Boulogne", "2002–2003 Alès", "2003–2004 Brest", "2004–2005 Metz", "2005 Galatasaray", "2005–2007 Marseille", "2007–2019 Bayern Munich", "2019–2021 Fiorentina", "2021–2022 Salernitana"], caps: ["2006 2014 81 16"],
    good: ["Dribbling", "Final pass", "Tracking back"], won: ["Champions League 2013", "Bundesliga, nine times", "German Cup, six times"],
    why: "The other half of \"Robbery\" with Robben. Third in the 2013 Ballon d'Or after winning the treble, which many French fans still call a theft.", v: "9YL1Mknogr8" },
  { n: "Eden Hazard", c: "Belgium", b: "1991-01-07", h: 1.75, p: "F Left winger", job: ["2007–2012 Lille", "2012–2019 Chelsea", "2019–2023 Real Madrid"], caps: ["2008 2022 126 33"],
    good: ["Dribbling", "Balance", "Drawing fouls"], won: ["Premier League 2015 and 2017", "Europa League 2013 and 2019", "Champions League 2022", "French league 2011", "La Liga, twice"],
    why: "Chelsea's best player of the 2010s and nearly impossible to push over. Injuries wrecked his time at Real Madrid, and he retired at 32.", v: "SzDGpM9hsh0" },
  { n: "Zbigniew Boniek", c: "Poland", b: "1956-03-03", h: 1.82, p: "F Forward", job: ["1973–1975 Zawisza Bydgoszcz", "1975–1982 Widzew Łódź", "1982–1985 Juventus", "1985–1988 Roma"], caps: ["1976 1988 80 24"],
    good: ["Counter-attacks", "Pace", "Big European nights"], won: ["European Cup 1985", "Cup Winners' Cup 1984", "Serie A 1984", "Polish league, twice"],
    why: "Poland's star when they came third at the 1982 World Cup. Juventus's owner called him Beautiful at Night, for how he played under floodlights.", v: "BFGu8IFodsM" },
  { n: "Andy Cole", c: "England", b: "1971-10-15", h: 1.78, p: "F Striker", job: ["1989–1992 Arsenal (on loan at Fulham and Bristol City)", "1992–1993 Bristol City", "1993–1995 Newcastle United", "1995–2001 Manchester United", "2001–2004 Blackburn Rovers", "2004–2005 Fulham", "2005–2006 Manchester City", "2006–2007 Portsmouth (on loan at Birmingham City, 2007)", "2007–2008 Sunderland (on loan at Burnley, 2008)", "2008 Nottingham Forest"], caps: ["1995 2001 15 1"],
    good: ["Finishing", "Movement", "Partnerships"], won: ["Champions League 1999", "Premier League, five times", "FA Cup, twice", "League Cup 2002"],
    why: "Scored 187 Premier League goals, with hardly a penalty among them. Formed a great pair with Dwight Yorke in the 1999 treble season.", v: "iQt951l7sis" },
  { n: "Diego Forlán", c: "Uruguay", b: "1979-05-19", h: 1.8, p: "F Forward", job: ["1997–2002 Independiente", "2002–2004 Manchester United", "2004–2007 Villarreal", "2007–2011 Atlético Madrid", "2011–2012 Inter Milan", "2012–2014 Internacional", "2014–2015 Cerezo Osaka", "2015–2016 Peñarol", "2016 Mumbai City", "2018 Kitchee"], caps: ["2002 2014 112 36"],
    good: ["Shooting with both feet", "Long range", "Movement"], won: ["Europa League 2010", "Copa América 2011", "European Golden Shoe, twice", "Premier League 2003"],
    why: "Best player of the 2010 World Cup, when Uruguay came fourth. A joke at Manchester United, then one of Spain's best scorers.", now: "Coach of Uruguay", v: "7UUWe0q7iro" },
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

  { n: "Manuel Neuer", c: "Germany", b: "1986-03-27", h: 1.93, p: "G Goalkeeper", job: ["2006–2011 Schalke 04", "2011– Bayern Munich"], caps: ["2009 2026 128 0"],
    good: ["Sweeping up behind the defence", "Playing with his feet", "One against one"], won: ["World Cup 2014", "Champions League 2013 and 2020", "Bundesliga, thirteen times", "German Cup, seven times"],
    why: "The sweeper-keeper who changed the job. Against Algeria in 2014 he played almost as an extra defender.", v: "WXbMlzgXSOE" },
  { n: "Jan Oblak", c: "Slovenia", b: "1993-01-07", h: 1.88, p: "G Goalkeeper", job: ["2009–2010 Olimpija Ljubljana", "2010–2014 Benfica (four loans in Portugal)", "2014– Atlético Madrid"], caps: ["2012 90 0"],
    good: ["Reflexes", "Positioning", "Catching"], won: ["La Liga 2021", "Europa League 2018", "Portuguese league 2014"],
    why: "Winner of the Zamora trophy, for Spain's best goals-against record, six times: more than anyone.", v: "tFkYsYEodww" },
  { n: "Mike Maignan", c: "France", b: "1995-07-03", h: 1.91, p: "G Goalkeeper", job: ["2015–2021 Lille", "2021– Milan"], caps: ["2020 53 0"],
    good: ["Shot-stopping", "Long passing", "Saving penalties"], won: ["French league 2021", "Serie A 2022", "Nations League 2021"],
    why: "Magic Mike, who took over from Hugo Lloris for France. Champion with Lille and Milan in back-to-back years.", v: "IjfJGsTlngo" },
  { n: "David Raya", c: "Spain", b: "1995-09-15", h: 1.83, p: "G Goalkeeper", job: ["2014–2019 Blackburn Rovers (on loan at Southport, 2014–2015)", "2019–2024 Brentford (on loan at Arsenal, 2023–2024)", "2024– Arsenal"], caps: ["2022 14 0"],
    good: ["Claiming crosses", "Passing", "Saves at full stretch"], won: ["Premier League 2026", "World Cup 2026", "Euro 2024", "Golden Glove, three times"],
    why: "Three Golden Gloves in a row, the last of them as Arsenal won the title. Once on loan in the fifth tier at Southport.", v: "pM1jgQr_YZA" },
  { n: "Ederson", c: "Brazil", b: "1993-08-17", h: 1.88, p: "G Goalkeeper", job: ["2011–2013 Ribeirão", "2013–2015 Rio Ave", "2015–2017 Benfica", "2017–2025 Manchester City", "2025– Fenerbahçe"], caps: ["2017 32 0"],
    good: ["Long passing", "Calm on the ball", "Rushing out"], won: ["Champions League 2023", "Premier League, six times", "Copa América 2019", "Portuguese league, twice"],
    why: "Passes like a midfielder. The goalkeeper Guardiola built his Manchester City attacks from.", v: "nAOyfFeN9xA" },
  { n: "Jordan Pickford", c: "England", b: "1994-03-07", h: 1.85, p: "G Goalkeeper", job: ["2011–2017 Sunderland (six loans)", "2017– Everton"], caps: ["2017 94 0"],
    good: ["Reflexes", "Long kicking", "Penalties"], won: ["Euros runner-up 2020 and 2024", "World Cup third place 2026"],
    why: "England's number one at every tournament since 2018. Saved a penalty in the 2018 shoot-out against Colombia, England's first ever World Cup shoot-out win.", v: "6NtX8Rmp7vM" },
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

  { n: "Antonio Rüdiger", c: "Germany", b: "1993-03-03", h: 1.9, p: "D Centre-back", job: ["2012–2016 VfB Stuttgart (on loan at Roma, 2015–2016)", "2016–2017 Roma", "2017–2022 Chelsea", "2022– Real Madrid"], caps: ["2014 2026 86 3"],
    good: ["One against one", "Pace", "Aggression"], won: ["Champions League 2021 and 2024", "La Liga 2024", "Europa League 2019"],
    why: "The defender strikers hate to face. Scored the winning penalty when Real Madrid knocked out Manchester City in 2024.", v: "GFGw4yBE-Ok" },
  { n: "Rúben Dias", c: "Portugal", b: "1997-05-14", h: 1.87, p: "D Centre-back", job: ["2017–2020 Benfica", "2020– Manchester City"], caps: ["2018 85 3"],
    good: ["Organising", "Blocking", "Leadership"], won: ["Champions League 2023", "Premier League, four times", "Nations League 2019 and 2025", "Portuguese league 2019"],
    why: "Footballer of the Year in England in his first season, rare for a defender.", v: "jq0Nfx4Zf0k" },
  { n: "Marquinhos", c: "Brazil", b: "1994-05-14", h: 1.83, p: "D Centre-back", job: ["2012–2013 Corinthians (on loan at Roma)", "2013 Roma", "2013– Paris Saint-Germain"], caps: ["2013 112 7"],
    good: ["Reading the game", "Passing", "Recovering"], won: ["Champions League 2025 and 2026", "French league, eleven times", "Olympic gold 2016", "Copa América 2019"],
    why: "Captain of PSG and the club's record appearance maker. Lifted the trophy they had chased for years, then lifted it again.", v: "qlg1Q5LHR88" },
  { n: "Thiago Silva", c: "Brazil", b: "1984-09-22", h: 1.81, p: "D Centre-back", job: ["2006–2008 Fluminense", "2009–2012 Milan", "2012–2020 Paris Saint-Germain", "2020–2024 Chelsea", "2024–2025 Fluminense", "2026 Porto", "2026– Fluminense"], caps: ["2008 2022 113 7"],
    good: ["Reading the game", "Calm", "Leadership"], won: ["Champions League 2021", "French league, seven times", "Serie A 2011", "Copa América 2019", "Portuguese league 2026"],
    why: "Still playing at 42, on reading of the game rather than speed. Recovered from tuberculosis as a young player in Moscow.", v: "QCy4PpMS3hA" },
  { n: "Alessandro Bastoni", c: "Italy", b: "1999-04-13", h: 1.9, p: "D Centre-back", job: ["2016–2017 Atalanta", "2017– Inter Milan (on loan at Atalanta and Parma, 2017–2019)"], caps: ["2020 48 5"],
    good: ["Passing with his left foot", "Going forward", "Reading the game"], won: ["Euro 2020", "Serie A, three times", "Italian Cup, three times"],
    why: "The model of a modern left-sided centre-back: he defends, then turns up as a winger to cross.", v: "82C19sGOeiU" },
  { n: "Alphonso Davies", c: "Canada", b: "2000-11-02", h: 1.85, p: "D Left-back", job: ["2016–2018 Vancouver Whitecaps", "2019– Bayern Munich"], caps: ["2017 60 15"],
    good: ["Sprinting", "Dribbling", "Recovery runs"], won: ["Champions League 2020", "Bundesliga, seven times", "German Cup, three times"],
    why: "Born in a refugee camp in Ghana, and Canada's biggest star. Scored their first goal at a men's World Cup, in 2022.", v: "RBQtYPNzKno" },
  { n: "Theo Hernandez", c: "France", b: "1997-10-06", h: 1.84, p: "D Left-back", job: ["2016–2017 Atlético Madrid (on loan at Alavés)", "2017–2019 Real Madrid (on loan at Real Sociedad, 2018–2019)", "2019–2025 Milan", "2025– Al-Hilal"], caps: ["2021 49 2"],
    good: ["Runs from deep", "Power", "Shooting"], won: ["Champions League 2018", "Serie A 2022", "Nations League 2021"],
    why: "Ran the length of the pitch to score against Atalanta as Milan closed in on the 2022 title. His brother Lucas won the World Cup with France.", v: "UPnsk8fEzEo" },
  { n: "Jules Koundé", c: "France", b: "1998-11-12", h: 1.81, p: "D Right-back and centre-back", job: ["2017–2019 Bordeaux", "2019–2022 Sevilla", "2022– Barcelona"], caps: ["2021 58 0"],
    good: ["One against one", "Reading the game", "Overlapping"], won: ["La Liga, three times", "Europa League 2020", "Spanish Cup 2025"],
    why: "A centre-back who became one of the best right-backs. Scored the extra-time winner against Real Madrid in the 2025 Spanish Cup final.", v: "z40WX9n7LQo" },
  { n: "Joško Gvardiol", c: "Croatia", b: "2002-01-23", h: 1.85, p: "D Centre-back and left-back", job: ["2019–2020 Dinamo Zagreb", "2020–2023 RB Leipzig (on loan at Dinamo Zagreb, 2020–2021)", "2023– Manchester City"], caps: ["2021 58 4"],
    good: ["Strength", "Carrying the ball", "Playing two positions"], won: ["Premier League 2024", "German Cup 2022 and 2023", "World Cup third place 2022"],
    why: "The masked defender of the 2022 World Cup, who had a great tournament except for one Messi run.", v: "N2bi_e7QCOc" },
  { n: "Cristian Romero", c: "Argentina", b: "1998-04-27", h: 1.85, p: "D Centre-back", job: ["2016–2018 Belgrano", "2018–2019 Genoa", "2019–2021 Juventus (on loan at Genoa and Atalanta)", "2021–2022 Atalanta (on loan at Tottenham Hotspur)", "2022–2026 Tottenham Hotspur", "2026– Atlético Madrid"], caps: ["2021 61 5"],
    good: ["Tackling", "Stepping up to win the ball", "Aggression"], won: ["World Cup 2022", "Copa América 2021 and 2024", "Europa League 2025"],
    why: "Cuti, the hard man of Argentina's world champions. Best player of the Europa League that Tottenham won in 2025.", v: "TfZ2Zk92Y2U" },
  { n: "Marc Cucurella", c: "Spain", b: "1998-07-22", h: 1.73, p: "D Left-back", job: ["2017–2020 Barcelona (on loan at Eibar and Getafe)", "2020–2021 Getafe", "2021–2022 Brighton & Hove Albion", "2022–2026 Chelsea", "2026– Real Madrid"], caps: ["2021 37 1"],
    good: ["One against one", "Stamina", "Positioning"], won: ["World Cup 2026", "Euro 2024", "Club World Cup 2025", "Conference League 2025"],
    why: "The hair, and one of the best left-backs around. Crossed for the winner in the Euro 2024 final.", v: "I67Ca-ESnJE" },
  { n: "Reece James", c: "England", b: "1999-12-08", h: 1.8, p: "D Right-back and midfielder", job: ["2018– Chelsea (on loan at Wigan Athletic, 2018–2019)"], caps: ["2020 29 1"],
    good: ["Crossing", "Power", "Free kicks"], won: ["Champions League 2021", "Club World Cup 2021 and 2025", "Conference League 2025"],
    why: "Chelsea's captain, at the club since he was six. As good as any right-back when his hamstrings let him play.", v: "KDI5S-uHOBI" },
  { n: "Jurriën Timber", c: "Netherlands", b: "2001-06-17", h: 1.79, p: "D Right-back", job: ["2020–2023 Ajax", "2023– Arsenal"], caps: ["2021 28 2"],
    good: ["One against one", "Carrying the ball", "Playing anywhere in defence"], won: ["Premier League 2026", "Dutch league, twice"],
    why: "Lost his first Arsenal season to a knee injury on opening day, then became the league's best right-back in a title side. His twin Quinten also plays for the Netherlands.", v: "dZZ0_shbTjA" },
  { n: "Willian Pacho", c: "Ecuador", b: "2001-10-16", h: 1.88, p: "D Centre-back", job: ["2019–2022 Independiente del Valle", "2022–2023 Royal Antwerp", "2023–2024 Eintracht Frankfurt", "2024– Paris Saint-Germain"], caps: ["2023 41 2"],
    good: ["Pace", "One against one", "Calm"], won: ["Champions League 2025 and 2026", "French league, twice", "Belgian league 2023"],
    why: "The first Ecuadorian to win the Champions League.", v: "rOr4cedz21w" },
  { n: "Dayot Upamecano", c: "France", b: "1998-10-27", h: 1.86, p: "D Centre-back", job: ["2015–2017 Red Bull Salzburg", "2017–2021 RB Leipzig", "2021– Bayern Munich"], caps: ["2020 49 2"],
    good: ["Pace", "Strength", "Passing forwards"], won: ["Bundesliga, four times", "German Cup 2026", "Nations League 2021"],
    why: "Quick enough to defend with half the pitch behind him, which is how Bayern play.", v: "SltoIQ3WMgQ" },
  { n: "Andrew Robertson", c: "Scotland", b: "1994-03-11", h: 1.78, p: "D Left-back", job: ["2012–2013 Queen's Park", "2013–2014 Dundee United", "2014–2017 Hull City", "2017–2026 Liverpool", "2026– Tottenham Hotspur"], caps: ["2014 103 4"],
    good: ["Crossing", "Stamina", "Pressing"], won: ["Champions League 2019", "Premier League 2020 and 2025", "FA Cup 2022"],
    why: "Scotland's captain. Cost Liverpool £8 million and became, with Trent Alexander-Arnold, half of a pair of full-backs who made the goals.", v: "RtGFhMpt7R8" },
  { n: "Kyle Walker", c: "England", b: "1990-05-28", h: 1.83, p: "D Right-back", job: ["2008–2009 Sheffield United", "2009–2017 Tottenham Hotspur (four loans)", "2017–2025 Manchester City (on loan at Milan, 2025)", "2025– Burnley"], caps: ["2011 2025 96 1"],
    good: ["Sprinting", "Recovery runs", "One against one"], won: ["Champions League 2023", "Premier League, six times", "FA Cup, twice", "League Cup, four times"],
    why: "The speed that let Manchester City attack without fear. The one right-back who could race Kylian Mbappé.", v: "zfu2P_6VeWI" },
  { n: "John Stones", c: "England", b: "1994-05-28", h: 1.88, p: "D Centre-back", job: ["2012–2013 Barnsley", "2013–2016 Everton", "2016–2026 Manchester City", "2026– Inter Milan"], caps: ["2014 94 3"],
    good: ["Passing out from the back", "Stepping into midfield", "Calm"], won: ["Champions League 2023", "Premier League, six times", "FA Cup, three times", "Euros runner-up 2020 and 2024"],
    why: "The centre-back who became an extra midfielder in Manchester City's treble season of 2023.", v: "RfrUjMKxjYk" },
  { n: "Dani Carvajal", c: "Spain", b: "1992-01-11", h: 1.73, p: "D Right-back", job: ["2012–2013 Bayer Leverkusen", "2013–2026 Real Madrid", "2026– Getafe"], caps: ["2014 52 1"],
    good: ["Tackling", "Timing his runs", "Winning big games"], won: ["Champions League, six times", "Euro 2024", "La Liga, four times"],
    why: "One of the few with six Champions Leagues. Headed the first goal of the 2024 final, and as a boy laid the first stone of the club's training ground.", v: "p1u6PpbU0bQ" },
  { n: "Kalidou Koulibaly", c: "Senegal", b: "1991-06-20", h: 1.86, p: "D Centre-back", job: ["2010–2012 Metz", "2012–2014 Genk", "2014–2022 Napoli", "2022–2023 Chelsea", "2023– Al-Hilal"], caps: ["2015 108 2"],
    good: ["Strength", "Pace", "Tackling"], won: ["Africa Cup of Nations 2021", "Italian Cup 2020", "Saudi league 2024"],
    why: "Captained Senegal to their first Africa Cup of Nations. One of Serie A's best defenders for years at Napoli.", v: "HykHUi01bzI" },
  { n: "Federico Dimarco", c: "Italy", b: "1997-11-10", h: 1.75, p: "D Left wing-back", job: ["2017–2018 Sion", "2018– Inter Milan (on loan at Parma and Hellas Verona)"], caps: ["2022 40 3"],
    good: ["Crossing", "Left-foot shooting", "Corners"], won: ["Serie A 2024 and 2026", "Italian Cup, three times"],
    why: "An Inter fan who became Inter's wing-back, with one of the best left feet in Italy.", v: "UslmD6g9jDo" },
  { n: "Marc Guéhi", c: "England", b: "2000-07-13", h: 1.83, p: "D Centre-back", job: ["2019–2021 Chelsea (on loan at Swansea City, 2020–2021)", "2021–2026 Crystal Palace", "2026– Manchester City"], caps: ["2022 41 1"],
    good: ["Timing", "Calm", "Reading the game"], won: ["FA Cup 2025 and 2026", "Euros runner-up 2024"],
    why: "Captain when Crystal Palace won the 2025 FA Cup, the first big trophy in their history.", v: "dCKpY-GtUDE" },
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
  { n: "Thomas Müller", c: "Germany", b: "1989-09-13", h: 1.85, p: "M Attacking midfielder", job: ["2008–2025 Bayern Munich", "2025– Vancouver Whitecaps"], caps: ["2010 2024 131 45"],
    good: ["Finding space", "Timing", "Setting up others"], won: ["World Cup 2014", "Champions League 2013 and 2020", "Bundesliga, thirteen times", "MLS Cup 2026"],
    why: "Calls himself a Raumdeuter, a reader of space. Won the Golden Boot at 20, at his first World Cup in 2010.", v: "uVSCv5f6ERw" },
  { n: "N'Golo Kanté", c: "France", b: "1991-03-29", h: 1.68, p: "M Defensive midfielder", job: ["2012–2013 Boulogne", "2013–2015 Caen", "2015–2016 Leicester City", "2016–2023 Chelsea", "2023–2026 Al-Ittihad", "2026– Fenerbahçe"], caps: ["2016 69 2"],
    good: ["Winning the ball", "Stamina", "Reading passes"], won: ["World Cup 2018", "Champions League 2021", "Premier League 2016 and 2017", "FA Cup 2018"],
    why: "Won the Premier League two years running with different clubs, Leicester and Chelsea. The most liked man in football, too shy to ask to hold the World Cup.", v: "_ETUbzQjs00" },
  { n: "Casemiro", c: "Brazil", b: "1992-02-23", h: 1.85, p: "M Defensive midfielder", job: ["2010–2013 São Paulo (on loan at Real Madrid, 2013)", "2013–2022 Real Madrid (on loan at Porto, 2014–2015)", "2022–2026 Manchester United", "2026– Inter Miami"], caps: ["2011 91 10"],
    good: ["Tackling", "Heading", "Protecting the defence"], won: ["Champions League, five times", "La Liga, three times", "Copa América 2019", "FA Cup 2024"],
    why: "The shield behind Modrić and Kroos in the midfield that won three Champions Leagues in a row.", v: "AzbS0xhsEiE" },
  { n: "Paul Pogba", c: "France", b: "1993-03-15", h: 1.91, p: "M Central midfielder", job: ["2011–2012 Manchester United", "2012–2016 Juventus", "2016–2022 Manchester United", "2022–2024 Juventus", "2025–2026 Monaco"], caps: ["2013 2022 91 11"],
    good: ["Long passing", "Shooting", "Dribbling"], won: ["World Cup 2018", "Serie A, four times", "Europa League 2017"],
    why: "Left United for nothing and came back for a world record £89 million. Scored in the 2018 World Cup final. A doping ban, cut to 18 months, cost him his thirties.", v: "S3q9D5DG-I4" },
  { n: "James Rodríguez", c: "Colombia", b: "1991-07-12", h: 1.81, p: "M Attacking midfielder", job: ["2006–2008 Envigado", "2008–2010 Banfield", "2010–2013 Porto", "2013–2014 Monaco", "2014–2020 Real Madrid (on loan at Bayern Munich, 2017–2019)", "2020–2021 Everton", "2021–2022 Al-Rayyan", "2022–2023 Olympiacos", "2023–2024 São Paulo", "2024–2025 Rayo Vallecano", "2025 León", "2026 Minnesota United", "2026– Atlético Nacional"], caps: ["2011 2026 131 31"],
    good: ["Left foot", "Vision", "Set pieces"], won: ["World Cup Golden Boot 2014", "Champions League 2016 and 2017", "La Liga, twice", "Bundesliga, twice", "Europa League 2011"],
    why: "The star of the 2014 World Cup, with six goals. The chest and volley against Uruguay was voted goal of the year.", v: "zI02ogMpjHU" },
  { n: "Bernardo Silva", c: "Portugal", b: "1994-08-10", h: 1.73, p: "M Midfielder", job: ["2013–2015 Benfica (on loan at Monaco, 2014–2015)", "2015–2017 Monaco", "2017–2026 Manchester City", "2026– Real Madrid"], caps: ["2015 116 15"],
    good: ["Keeping the ball", "Pressing", "Stamina"], won: ["Champions League 2023", "Premier League, six times", "Nations League 2019 and 2025", "French league 2017"],
    why: "Small, tireless and almost impossible to take the ball from. Scored both goals in the first half when City beat Real Madrid 4–0 in 2023.", v: "7v3vCNxKntE" },
  { n: "Enzo Fernández", c: "Argentina", b: "2001-01-17", h: 1.78, p: "M Central midfielder", job: ["2019–2022 River Plate (on loan at Defensa y Justicia, 2020–2021)", "2022–2023 Benfica", "2023–2026 Chelsea", "2026– Manchester City"], caps: ["2022 53 8"],
    good: ["Passing", "Shooting from distance", "Reading the game"], won: ["World Cup 2022", "Copa América 2024", "Club World Cup 2025", "Conference League 2025"],
    why: "Best young player of the 2022 World Cup, which he began on the bench. Weeks later Chelsea paid a British record £107 million for him.", v: "Ss2IaLiOw2Q" },
  { n: "Alexis Mac Allister", c: "Argentina", b: "1998-12-24", h: 1.76, p: "M Central midfielder", job: ["2016–2019 Argentinos Juniors", "2019–2023 Brighton & Hove Albion (on loan at Argentinos Juniors and Boca Juniors)", "2023– Liverpool"], caps: ["2019 59 8"],
    good: ["Passing", "Reading the game", "Shooting"], won: ["World Cup 2022", "Premier League 2025", "Copa América 2024"],
    why: "Set up Di María's goal in the 2022 World Cup final. His father Carlos played for Argentina alongside Maradona.", v: "OsBknsTkyio" },
  { n: "Moisés Caicedo", c: "Ecuador", b: "2001-11-02", h: 1.78, p: "M Defensive midfielder", job: ["2019–2021 Independiente del Valle", "2021–2023 Brighton & Hove Albion (on loan at Beerschot, 2021–2022)", "2023– Chelsea"], caps: ["2020 67 4"],
    good: ["Tackling", "Covering ground", "Winning the ball back"], won: ["Club World Cup 2025", "Conference League 2025"],
    why: "The youngest of ten children. Cost Chelsea a British record £115 million, and grew into one of the best ball-winners in the world.", v: "WTklHFB3CX8" },
  { n: "Frenkie de Jong", c: "Netherlands", b: "1997-05-12", h: 1.81, p: "M Central midfielder", job: ["2015–2016 Willem II", "2016–2019 Ajax", "2019– Barcelona"], caps: ["2018 71 2"],
    good: ["Carrying the ball out of defence", "Passing", "Calm"], won: ["La Liga, three times", "Spanish Cup 2021 and 2025", "Dutch league 2019"],
    why: "Dribbled through midfield for the young Ajax side that reached the 2019 Champions League semi-final. Plays as if nobody is pressing him.", v: "Syg9Wo0KVDE" },
  { n: "Gavi", c: "Spain", b: "2004-08-05", h: 1.74, p: "M Central midfielder", job: ["2021– Barcelona"], caps: ["2021 32 5"],
    good: ["Pressing", "Aggression", "Quick feet"], won: ["World Cup 2026", "La Liga, three times", "Nations League 2023", "Kopa Trophy 2022"],
    why: "Fights for every ball with his bootlaces undone. Scored at the 2022 World Cup at 18, Spain's youngest scorer there.", v: "PPvxzGmiUjs" },
  { n: "Dani Olmo", c: "Spain", b: "1998-05-07", h: 1.82, p: "M Attacking midfielder", job: ["2015–2020 Dinamo Zagreb", "2020–2024 RB Leipzig", "2024– Barcelona"], caps: ["2019 61 12"],
    good: ["Turning in tight spaces", "Finishing", "Playing between the lines"], won: ["World Cup 2026", "Euro 2024", "La Liga 2025 and 2026", "German Cup 2022 and 2023"],
    why: "Joint top scorer of Euro 2024. Left Barcelona's academy for Croatia at 16 to get games, and came back ten years later.", v: "LTVXiWI1UvU" },
  { n: "Fabián Ruiz", c: "Spain", b: "1996-04-03", h: 1.89, p: "M Central midfielder", job: ["2014–2018 Real Betis (on loan at Elche, 2017)", "2018–2022 Napoli", "2022– Paris Saint-Germain"], caps: ["2019 54 7"],
    good: ["Passing", "Long-range shooting", "Reading the game"], won: ["World Cup 2026", "Euro 2024", "Champions League 2025 and 2026", "French league, four times"],
    why: "The third man of PSG's midfield, beside Vitinha and João Neves. His mother worked as a cleaner at Betis when he was in the academy.", v: "LX_PjrJ6GM8" },
  { n: "Aurélien Tchouaméni", c: "France", b: "2000-01-27", h: 1.87, p: "M Defensive midfielder", job: ["2018–2020 Bordeaux", "2020–2022 Monaco", "2022– Real Madrid"], caps: ["2021 50 3"],
    good: ["Winning the ball", "Heading", "Passing"], won: ["Champions League 2024", "La Liga 2024", "Nations League 2021"],
    why: "Took over from Casemiro at Real Madrid. Scored from far out against England in the 2022 World Cup quarter-final.", v: "PVeKqLbREOU" },
  { n: "Ryan Gravenberch", c: "Netherlands", b: "2002-05-16", h: 1.9, p: "M Defensive midfielder", job: ["2018–2022 Ajax", "2022–2023 Bayern Munich", "2023– Liverpool"], caps: ["2021 35 1"],
    good: ["Turning away from pressure", "Carrying the ball", "Intercepting"], won: ["Premier League 2025", "Dutch league, three times", "Bundesliga 2023"],
    why: "A spare part at Bayern, then the find of Liverpool's 2025 title: the league's young player of the season in a new, deeper role.", v: "mb6p17wKyTU" },
  { n: "Dominik Szoboszlai", c: "Hungary", b: "2000-10-25", h: 1.86, p: "M Midfielder", job: ["2018–2021 Red Bull Salzburg", "2021–2023 RB Leipzig", "2023– Liverpool"], caps: ["2019 71 18"],
    good: ["Shooting", "Free kicks", "Stamina"], won: ["Premier League 2025", "Austrian league, four times", "German Cup 2022 and 2023"],
    why: "Hungary's captain and their biggest star since the days of Puskás.", v: "39IXFjD291U" },
  { n: "Bruno Guimarães", c: "Brazil", b: "1997-11-16", h: 1.82, p: "M Central midfielder", job: ["2015–2018 Audax", "2018–2020 Athletico Paranaense", "2020–2022 Lyon", "2022–2026 Newcastle United", "2026– Arsenal"], caps: ["2020 53 4"],
    good: ["Passing under pressure", "Winning fouls", "Leadership"], won: ["League Cup 2025", "Olympic gold 2020", "Brazilian Cup 2019"],
    why: "Captain when Newcastle won the 2025 League Cup, their first big domestic trophy in 70 years. Wore 39 for his father's taxi.", v: "az2YBWzse4A" },
  { n: "Sandro Tonali", c: "Italy", b: "2000-05-08", h: 1.81, p: "M Central midfielder", job: ["2017–2021 Brescia (on loan at Milan, 2020–2021)", "2021–2023 Milan", "2023–2026 Newcastle United", "2026– Tottenham Hotspur"], caps: ["2019 38 4"],
    good: ["Stamina", "Tackling", "Carrying the ball"], won: ["Serie A 2022", "League Cup 2025"],
    why: "Banned for ten months for betting in 2023, and came back better.", v: "kLnmHrnJWbU" },
  { n: "Nicolò Barella", c: "Italy", b: "1997-02-07", h: 1.75, p: "M Central midfielder", job: ["2015–2020 Cagliari (on loan at Como and Inter Milan)", "2020– Inter Milan"], caps: ["2018 75 10"],
    good: ["Stamina", "Late runs", "Passing"], won: ["Euro 2020", "Serie A, three times", "Italian Cup, three times"],
    why: "Runs from box to box for Inter and Italy, and scores volleys. From Sardinia, like Gianfranco Zola.", v: "2vHjkNHlhVM" },
  { n: "Martín Zubimendi", c: "Spain", b: "1999-02-02", h: 1.81, p: "M Defensive midfielder", job: ["2019–2025 Real Sociedad", "2025– Arsenal"], caps: ["2021 32 3"],
    good: ["Positioning", "Passing", "Cutting out attacks"], won: ["Premier League 2026", "World Cup 2026", "Euro 2024", "Spanish Cup 2020"],
    why: "Came on for the injured Rodri at half-time of the Euro 2024 final. Turned down Liverpool, then helped Arsenal win the league.", v: "Nm9wqSZFUUo" },
  { n: "Scott McTominay", c: "Scotland", b: "1996-12-08", h: 1.93, p: "M Midfielder", job: ["2017–2024 Manchester United", "2024– Napoli"], caps: ["2018 75 15"],
    good: ["Late runs into the box", "Power", "Heading"], won: ["Serie A 2025", "FA Cup 2024", "League Cup 2023"],
    why: "Left Manchester United and was named Serie A's best player as Napoli won the title. Scored with an overhead kick on the day they did it.", v: "zqp1_kRoPZQ" },
  { n: "Eberechi Eze", c: "England", b: "1998-06-29", h: 1.78, p: "M Attacking midfielder", job: ["2016–2020 Queens Park Rangers (on loan at Wycombe Wanderers, 2017–2018)", "2020–2025 Crystal Palace", "2025– Arsenal"], caps: ["2023 25 3"],
    good: ["Dribbling", "Shooting", "Gliding past people"], won: ["Premier League 2026", "FA Cup 2025"],
    why: "Scored the winner in the 2025 FA Cup final, Palace's first big trophy. Let go by Arsenal at 13, he returned and scored a hat-trick against Tottenham.", v: "zprMn8gn6_s" },
  { n: "Morgan Rogers", c: "England", b: "2002-07-26", h: 1.87, p: "M Attacking midfielder", job: ["2019–2023 Manchester City (three loans)", "2023–2024 Middlesbrough", "2024–2026 Aston Villa", "2026– Chelsea"], caps: ["2024 28 3"],
    good: ["Running with the ball", "Power", "Turning"], won: ["Europa League 2026", "PFA Young Player of the Year 2025"],
    why: "From the second tier to England in under a year. Best player of the Europa League that Aston Villa won in 2026.", v: "bXL_t2ON4xg" },
  { n: "Rayan Cherki", c: "France", b: "2003-08-17", h: 1.8, p: "M Attacking midfielder", job: ["2019–2025 Lyon", "2025– Manchester City"], caps: ["2025 20 3"],
    good: ["Using both feet", "Final pass", "Tricks"], won: ["FA Cup 2026", "League Cup 2026"],
    why: "So two-footed that it is hard to say which is stronger. In Lyon's first team at 16.", v: "dLuLdgBHcWs" },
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
  { n: "Luis Suárez", c: "Uruguay", b: "1987-01-24", h: 1.82, p: "F Striker", job: ["2005–2006 Nacional", "2006–2007 Groningen", "2007–2011 Ajax", "2011–2014 Liverpool", "2014–2020 Barcelona", "2020–2022 Atlético Madrid", "2022 Nacional", "2023 Grêmio", "2024– Inter Miami"], caps: ["2007 2024 143 69"],
    good: ["Finishing from anywhere", "Nutmegs", "Never giving up"], won: ["Champions League 2015", "La Liga, five times", "Copa América 2011", "European Golden Shoe, twice", "MLS Cup 2025"],
    why: "The S in Barcelona's MSN with Messi and Neymar. Uruguay's record scorer, famous too for a goal-line handball and for biting.", v: "2wIw446It7k" },
  { n: "Ángel Di María", c: "Argentina", b: "1988-02-14", h: 1.78, p: "F Winger", job: ["2005–2007 Rosario Central", "2007–2010 Benfica", "2010–2014 Real Madrid", "2014–2015 Manchester United", "2015–2022 Paris Saint-Germain", "2022–2023 Juventus", "2023–2025 Benfica", "2025– Rosario Central"], caps: ["2008 2024 145 31"],
    good: ["Dribbling", "Left foot", "Scoring in finals"], won: ["World Cup 2022", "Champions League 2014", "Copa América 2021 and 2024", "Olympic gold 2008", "French league, five times"],
    why: "The man for finals: he scored in the ones that won the 2008 Olympics, the 2021 Copa América and the 2022 World Cup.", v: "czx7Tl9x3uE" },
  { n: "Sadio Mané", c: "Senegal", b: "1992-04-10", h: 1.75, p: "F Left winger", job: ["2011–2012 Metz", "2012–2014 Red Bull Salzburg", "2014–2016 Southampton", "2016–2022 Liverpool", "2022–2023 Bayern Munich", "2023– Al-Nassr"], caps: ["2012 134 56"],
    good: ["Pace", "Pressing", "Finishing with both feet"], won: ["Champions League 2019", "Premier League 2020", "Africa Cup of Nations 2021", "Bundesliga 2023"],
    why: "Scored the penalty that won Senegal their first Africa Cup of Nations. Hit the Premier League's fastest hat-trick, in under three minutes.", v: "oD6HXsrQM3g" },
  { n: "Riyad Mahrez", c: "Algeria", b: "1991-02-21", h: 1.79, p: "F Right winger", job: ["2009–2010 Quimper", "2011–2014 Le Havre", "2014–2018 Leicester City", "2018–2023 Manchester City", "2023–2026 Al-Ahli", "2026– Al-Shamal"], caps: ["2014 2026 120 40"],
    good: ["First touch", "Cutting in from the right", "Dribbling"], won: ["Premier League, five times", "Champions League 2023", "Africa Cup of Nations 2019", "Asian Champions League 2025 and 2026"],
    why: "Cost Leicester about £450,000, and was player of the year when they won the league. Nobody kills a high ball like him.", v: "LOE7-puqwcc" },
  { n: "Jamie Vardy", c: "England", b: "1987-01-11", h: 1.79, p: "F Striker", job: ["2006–2010 Stocksbridge Park Steels", "2010–2011 Halifax Town", "2011–2012 Fleetwood Town", "2012–2025 Leicester City", "2025–2026 Cremonese", "2026– Burnley"], caps: ["2015 2018 26 7"],
    good: ["Pace", "Running in behind", "Finishing"], won: ["Premier League 2016", "FA Cup 2021", "Premier League Golden Boot 2020"],
    why: "From non-league to champion of England. Scored in eleven Premier League games in a row in 2015, still the record.", v: "XdWOEE5mCrI" },
  { n: "Paulo Dybala", c: "Argentina", b: "1993-11-15", h: 1.77, p: "F Second striker", job: ["2011–2012 Instituto", "2012–2015 Palermo", "2015–2022 Juventus", "2022– Roma"], caps: ["2015 2024 40 4"],
    good: ["Left foot", "Free kicks", "First touch"], won: ["World Cup 2022", "Serie A, five times", "Italian Cup, four times"],
    why: "La Joya, the jewel. Sent on at the end of the 2022 World Cup final to take a penalty, and scored it.", v: "xOwxr5PkYgY" },
  { n: "Romelu Lukaku", c: "Belgium", b: "1993-05-13", h: 1.91, p: "F Striker", job: ["2009–2011 Anderlecht", "2011–2014 Chelsea (two loans)", "2014–2017 Everton", "2017–2019 Manchester United", "2019–2021 Inter Milan", "2021–2024 Chelsea (on loan at Inter Milan and Roma)", "2024–2026 Napoli", "2026– Fenerbahçe"], caps: ["2010 2026 135 94"],
    good: ["Strength", "Holding the ball up", "Finishing"], won: ["Serie A 2021 and 2025", "World Cup third place 2018", "Italian Cup 2023"],
    why: "Belgium's record scorer, far ahead of anyone else. Laughed at in England, champion twice in Italy under Antonio Conte.", v: "qctRCGIJ2U0" },
  { n: "Rodrygo", c: "Brazil", b: "2001-01-09", h: 1.74, p: "F Right winger", job: ["2017–2019 Santos", "2019– Real Madrid"], caps: ["2019 37 9"],
    good: ["Finishing", "Quick feet", "Big European nights"], won: ["Champions League 2022 and 2024", "La Liga, three times"],
    why: "Scored twice in about a minute, in the 90th and 91st, to save the 2022 semi-final against Manchester City.", v: "echStXXlItU" },
  { n: "Rafael Leão", c: "Portugal", b: "1999-06-10", h: 1.88, p: "F Left winger", job: ["2018 Sporting CP", "2018–2019 Lille", "2019–2026 Milan", "2026– Galatasaray"], caps: ["2021 51 6"],
    good: ["Pace", "Dribbling", "Long stride"], won: ["Serie A 2022", "Nations League 2025"],
    why: "Serie A's best player when Milan won the 2022 title. Holds the record for its fastest goal, after 6.2 seconds.", v: "Ya8jZSrRn8s" },
  { n: "Nico Williams", c: "Spain", b: "2002-07-12", h: 1.81, p: "F Left winger", job: ["2021– Athletic Bilbao"], caps: ["2022 39 8"],
    good: ["Dribbling", "Pace", "Crossing"], won: ["World Cup 2026", "Euro 2024", "Spanish Cup 2024"],
    why: "Best player of the Euro 2024 final, and scorer of its first goal. His brother Iñaki plays for Ghana; their parents crossed the Sahara on foot.", v: "vt43rpIgrqM" },
  { n: "Ferran Torres", c: "Spain", b: "2000-02-29", h: 1.82, p: "F Forward", job: ["2017–2020 Valencia", "2020–2022 Manchester City", "2022–2026 Barcelona", "2026– Paris Saint-Germain"], caps: ["2020 67 25"],
    good: ["Runs in behind", "Finishing", "Playing across the front"], won: ["World Cup 2026", "Euro 2024", "La Liga, three times", "Premier League 2021"],
    why: "Came on to score the winner in the 2026 World Cup final. Calls himself the Shark.", v: "hpDUbX_f24s" },
  { n: "Mikel Oyarzabal", c: "Spain", b: "1997-04-21", h: 1.81, p: "F Forward", job: ["2015– Real Sociedad"], caps: ["2016 65 32"],
    good: ["Movement", "Penalties", "Scoring in finals"], won: ["World Cup 2026", "Euro 2024", "Spanish Cup 2020 and 2026"],
    why: "Scored the winner in the Euro 2024 final, four minutes from the end. One club all his life, and its captain.", v: "wWBCt2kniuI" },
  { n: "Viktor Gyökeres", c: "Sweden", b: "1998-06-04", h: 1.89, p: "F Striker", job: ["2015–2017 Brommapojkarna", "2018–2021 Brighton & Hove Albion (three loans)", "2021–2023 Coventry City", "2023–2025 Sporting CP", "2025– Arsenal"], caps: ["2019 43 27"],
    good: ["Power", "Running the channels", "Finishing"], won: ["Premier League 2026", "Portuguese league 2024 and 2025"],
    why: "Never played a league game for Brighton, then scored 97 in two seasons for Sporting. Puts his hands over his face like a mask when he scores.", v: "g5NokYYWqJQ" },
  { n: "Luis Díaz", c: "Colombia", b: "1997-01-13", h: 1.8, p: "F Left winger", job: ["2016–2017 Barranquilla", "2017–2019 Atlético Junior", "2019–2022 Porto", "2022–2025 Liverpool", "2025– Bayern Munich"], caps: ["2018 79 23"],
    good: ["Dribbling", "Pressing", "Finishing"], won: ["Premier League 2025", "Bundesliga 2026", "Portuguese league 2020 and 2022", "FA Cup 2022"],
    why: "From the Wayuu people of northern Colombia. Scored both goals to beat Brazil in 2023, days after his kidnapped father was freed.", v: "QFVX-Jd_PWg" },
  { n: "Kai Havertz", c: "Germany", b: "1999-06-11", h: 1.93, p: "F Striker and attacking midfielder", job: ["2016–2020 Bayer Leverkusen", "2020–2023 Chelsea", "2023– Arsenal"], caps: ["2018 65 25"],
    good: ["Heading", "Movement", "First touch"], won: ["Champions League 2021", "Premier League 2026", "Club World Cup 2021"],
    why: "Scored the only goal of the 2021 Champions League final, at 21.", v: "F6q0kex2-ro" },
  { n: "Cody Gakpo", c: "Netherlands", b: "1999-05-07", h: 1.93, p: "F Left winger", job: ["2018–2023 PSV Eindhoven", "2023– Liverpool"], caps: ["2021 58 25"],
    good: ["Cutting in from the left", "Shooting", "Heading"], won: ["Premier League 2025", "League Cup 2024", "Dutch league 2018"],
    why: "Scored in all three group games at the 2022 World Cup, and was a joint top scorer of Euro 2024.", v: "hZRXi1bPH8g" },
  { n: "Bryan Mbeumo", c: "Cameroon", b: "1999-08-07", h: 1.71, p: "F Right winger", job: ["2018–2019 Troyes", "2019–2025 Brentford", "2025– Manchester United"], caps: ["2022 37 8"],
    good: ["Counter-attacks", "Finishing", "Penalties"], won: ["Promotion to the Premier League 2021"],
    why: "Scored 20 Premier League goals for Brentford in 2024–25, which took him to Manchester United.", v: "aYaAtxp3L3A" },
  { n: "Marcus Rashford", c: "England", b: "1997-10-31", h: 1.88, p: "F Left winger", job: ["2015– Manchester United (on loan at Aston Villa and Barcelona, 2025–2026)"], caps: ["2016 78 19"],
    good: ["Pace", "Shooting power", "Counter-attacks"], won: ["Europa League 2017", "FA Cup 2016 and 2024", "La Liga 2026", "League Cup, twice"],
    why: "Two goals on his debut at 18, and two more on his league debut days later. His campaign for free school meals changed government policy in 2020.", v: "izeNu929LUc" },
  { n: "Jack Grealish", c: "England", b: "1995-09-10", h: 1.8, p: "F Left winger", job: ["2013–2021 Aston Villa (on loan at Notts County, 2013–2014)", "2021– Manchester City (on loan at Everton since 2025)"], caps: ["2020 2024 39 4"],
    good: ["Carrying the ball", "Drawing fouls", "Keeping possession"], won: ["Champions League 2023", "Premier League, three times", "FA Cup 2023"],
    why: "The first £100 million British player. Socks rolled down, tiny shin pads, and a treble in 2023.", v: "vuTgb5FIZO0" },
  { n: "Christian Pulisic", c: "United States", b: "1998-09-18", h: 1.78, p: "F Winger", job: ["2016–2019 Borussia Dortmund", "2019–2023 Chelsea", "2023– Milan"], caps: ["2016 92 36"],
    good: ["Dribbling", "Finishing", "Running in behind"], won: ["Champions League 2021", "German Cup 2017", "Nations League of North America, three times"],
    why: "Captain America. The first American man to play in a Champions League final.", v: "quZIl4c8KHE" },
  { n: "Bradley Barcola", c: "France", b: "2002-09-02", h: 1.82, p: "F Left winger", job: ["2021–2023 Lyon", "2023–2026 Paris Saint-Germain", "2026– Liverpool"], caps: ["2024 34 6"],
    good: ["Pace", "Dribbling", "Running in behind"], won: ["Champions League 2025 and 2026", "French league, three times"],
    why: "Left Lyon for Paris at 20 and won everything there. Set up the fifth goal of the 5–0 final against Inter in 2025.", v: "iZzpDm43sgs" },
  { n: "Hugo Ekitike", c: "France", b: "2002-06-20", h: 1.9, p: "F Striker", job: ["2020–2023 Reims (on loan at Vejle, then Paris Saint-Germain)", "2023–2024 Paris Saint-Germain", "2024–2025 Eintracht Frankfurt", "2025– Liverpool"], caps: ["2025 8 2"],
    good: ["Dribbling for a tall man", "Counter-attacks", "Finishing"], won: ["French league 2023"],
    why: "Lost at Paris, found at Frankfurt, and bought by Liverpool for what could reach £79 million.", v: "0lHxHngujl0" },
  { n: "João Pedro", c: "Brazil", b: "2001-09-26", h: 1.86, p: "F Striker", job: ["2019–2020 Fluminense", "2020–2023 Watford", "2023–2025 Brighton & Hove Albion", "2025– Chelsea"], caps: ["2023 8 0"],
    good: ["Linking play", "Finishing", "Dribbling"], won: ["Club World Cup 2025"],
    why: "Joined Chelsea in the middle of the 2025 Club World Cup, scored twice in the semi-final and once in the final.", v: "jvbU5IFCzwA" },
  { n: "Anthony Gordon", c: "England", b: "2001-02-24", h: 1.83, p: "F Left winger", job: ["2017–2023 Everton (on loan at Preston North End, 2021)", "2023–2026 Newcastle United", "2026– Barcelona"], caps: ["2024 30 7"],
    good: ["Pace", "Pressing", "Running at defenders"], won: ["League Cup 2025", "Under-21 Euros 2023"],
    why: "A Liverpool-born winger who left Everton for Newcastle, starred in the Champions League and moved to Barcelona in 2026.", v: "SKOxM3vwvbA" },
  { n: "Jérémy Doku", c: "Belgium", b: "2002-05-27", h: 1.73, p: "F Left winger", job: ["2018–2020 Anderlecht", "2020–2023 Rennes", "2023– Manchester City"], caps: ["2020 50 8"],
    good: ["Dribbling", "Acceleration", "Stopping and starting"], won: ["Premier League 2024", "FA Cup 2026", "League Cup 2026"],
    why: "Perhaps the hardest man in the Premier League to stop one against one.", v: "ZBxwjLcJcTU" },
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
  { n: "Luka Vušković", c: "Croatia", b: "2007-02-24", h: 1.93, p: "D Centre-back", job: ["2023–2025 Hajduk Split (on loan at Radomiak Radom and Westerlo)", "2025–2026 Tottenham Hotspur (on loan at Hamburger SV)", "2026– Brighton & Hove Albion"], caps: ["2025 12 1"],
    good: ["Heading", "Scoring from corners", "Strength"], won: ["Bundesliga goal of the year 2025"],
    why: "A teenage centre-back who scores like a striker. Brighton paid a club-record £46 million for him.", v: "Z1uZbCSdUuQ" },
  { n: "Jorrel Hato", c: "Netherlands", b: "2006-03-07", h: 1.82, p: "D Centre-back and left-back", job: ["2023–2025 Ajax", "2025– Chelsea"], caps: ["2023 10 0"],
    good: ["Reading the game", "Passing", "Left foot"], won: ["Dutch league young player of the year 2025"],
    why: "Played for the Netherlands at 17 and captained Ajax at the same age.", v: "Ac4MFXGe8HM" },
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
    why: "Bayern's youth team one year, the senior Germany side the next.", v: "P3S82RxLWK8", see: "U2-VmXVTDzw" },
  { n: "Gilberto Mora", c: "Mexico", b: "2008-10-14", h: 1.68, p: "M Attacking midfielder", job: ["2024– Tijuana"], caps: ["2025 15 2"],
    good: ["Passing", "Close control", "Calm"], won: ["Gold Cup 2025"],
    why: "Won the Gold Cup at 16, the youngest to win a senior international tournament.", v: "85NAQC0cajw" },
  { n: "Cavan Sullivan", c: "United States", b: "2009-09-28", h: 1.7, p: "M Attacking midfielder", job: ["2024– Philadelphia Union"], caps: ["2026 5 3"],
    good: ["Dribbling", "Left foot", "Confidence"], won: ["MLS Young Player of the Year 2026"],
    why: "The youngest to play in MLS, at 14. At 16, became the youngest to score for the United States.", v: "gqOLjyQzAZE" },
  { n: "Kendry Páez", c: "Ecuador", b: "2007-05-04", h: 1.78, p: "M Attacking midfielder and winger", job: ["2023–2025 Independiente del Valle", "2025– Chelsea (on loan at Strasbourg and River Plate)"], caps: ["2023 28 2"],
    good: ["Left foot", "Dribbling", "Passing"], won: ["Recopa Sudamericana 2023"],
    why: "Scored for Ecuador at 16, the youngest ever to score in South America's World Cup qualifying.", v: "fLgF70rXHv0" },
  { n: "Claudio Echeverri", c: "Argentina", b: "2006-01-02", h: 1.71, p: "M Attacking midfielder", job: ["2023–2024 River Plate", "2024– Manchester City (on loan at River Plate, Leverkusen, Girona and Benfica)"], caps: [],
    good: ["Dribbling", "Final pass", "Balance"], won: ["Argentine league 2023"],
    why: "The Little Devil. Scored all three goals when Argentina beat Brazil at the 2023 Under-17 World Cup.", v: "mySADmo8ANo", see: "BYprPwckGew" },
  { n: "Lucas Bergvall", c: "Sweden", b: "2006-02-02", h: 1.87, p: "M Central midfielder", job: ["2022 Brommapojkarna", "2023–2024 Djurgården", "2024– Tottenham Hotspur"], caps: ["2024 18 0"],
    good: ["Carrying the ball", "Pressing", "Passing"], won: ["Europa League 2025"],
    why: "Chose Tottenham over Barcelona at 18, and scored the winner against Liverpool in a League Cup semi-final in his first season.", v: "cJ-DVthQppA" },
  { n: "Ayyoub Bouaddi", c: "Morocco", b: "2007-10-02", h: 1.85, p: "M Defensive midfielder", job: ["2023–2026 Lille", "2026– Manchester City"], caps: ["2026 12 0"],
    good: ["Calm on the ball", "Reading the game", "Passing"], won: [],
    why: "Played in Europe for Lille three days after turning 16. A year later he started, and shone, as they beat Real Madrid. Studied maths alongside football.", v: "nVj1NCDItOU" },
  { n: "Kees Smit", c: "Netherlands", b: "2006-01-20", h: 1.82, p: "M Central midfielder", job: ["2024– AZ"], caps: ["2026 1 0"],
    good: ["Passing", "Turning", "Late runs"], won: ["Under-19 Euros 2025", "Dutch Cup 2026"],
    why: "Best player and top scorer when the Netherlands won the 2025 Under-19 Euros.", v: "6Pv7LvruRmg" },
  { n: "Archie Gray", c: "England", b: "2006-03-12", h: 1.87, p: "M Midfielder and defender", job: ["2023–2024 Leeds United", "2024– Tottenham Hotspur"], caps: [],
    good: ["Playing anywhere", "Calm", "Passing"], won: ["Europa League 2025", "Under-21 Euros 2025"],
    why: "From a Leeds family: his great-uncle Eddie, grandfather Frank and father Andy all played for the club.", v: "5PCe7LuSAiw" },
  { n: "Jobe Bellingham", c: "England", b: "2005-09-23", h: 1.91, p: "M Central midfielder", job: ["2021–2023 Birmingham City", "2023–2025 Sunderland", "2025– Borussia Dortmund"], caps: [],
    good: ["Running with the ball", "Strength", "Pressing"], won: ["Promotion to the Premier League 2025"],
    why: "Jude's younger brother, on the same road from Birmingham to Dortmund. Wears Jobe on his shirt.", v: "3ndrbH9t7h8" },
  { n: "Rodrigo Mora", c: "Portugal", b: "2007-05-05", h: 1.68, p: "M Attacking midfielder", job: ["2024–2026 Porto", "2026– Roma"], caps: [],
    good: ["Dribbling", "Finishing", "Quick feet"], won: ["Portuguese league 2026", "Nations League 2025"],
    why: "The youngest to play professional football in Portugal, at 15, for Porto's reserves. Joined Roma in 2026.", v: "Sm1MwfXwIWY", see: "1WrASP_Y2RM" },
  { n: "Senny Mayulu", c: "France", b: "2006-05-17", h: 1.83, p: "M Midfielder", job: ["2024– Paris Saint-Germain"], caps: ["2026 1 0"],
    good: ["Running into the box", "Finishing", "Playing several positions"], won: ["Champions League 2025 and 2026", "French league, three times"],
    why: "Came off the bench to score the fifth goal of the 2025 Champions League final, at 19.", v: "456ftilxRyE" },
  { n: "Konstantinos Karetsas", c: "Greece", b: "2007-11-19", h: 1.71, p: "M Attacking midfielder and right winger", job: ["2024–2026 Genk", "2026– Borussia Dortmund"], caps: ["2025 14 3"],
    good: ["Left foot", "Dribbling", "Vision"], won: [],
    why: "Born in Belgium, chose Greece. Scored for them at 17, against Scotland at Hampden Park.", v: "_2sTf-kWscg", see: "20jDX4hy2jU" },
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
    why: "Born in Guinea-Bissau. Chelsea agreed the deal more than a year before the move.", v: "2IUxkk_AyIk", see: "9x8zPfGY3K8" },
  { n: "Eli Junior Kroupi", c: "France", b: "2006-06-23", h: 1.79, p: "F Forward", job: ["2023–2025 Lorient", "2025– Bournemouth"], caps: ["2026 2 1"],
    good: ["Finishing", "Movement", "Playing between the lines"], won: ["French second division 2025"],
    why: "Top scorer in France's second division at 18, then a Premier League regular a year later.", v: "P1JQQfrd6mI" },
  { n: "Francesco Pio Esposito", c: "Italy", b: "2005-06-28", h: 1.91, p: "F Striker", job: ["2023– Inter Milan (on loan at Spezia, 2023–2025)"], caps: ["2025 15 10"],
    good: ["Holding the ball up", "Heading", "Finishing"], won: ["Serie A 2026", "Italian Cup 2026", "Under-19 Euros 2023"],
    why: "The centre-forward Italy had been waiting for: ten goals in his first 15 games for them. Two of his brothers are professionals too.", v: "aImPHZppaj4" },
  { n: "Yan Diomande", c: "Ivory Coast", b: "2006-11-14", h: 1.82, p: "F Winger", job: ["2025 Leganés", "2025–2026 RB Leipzig", "2026– Real Madrid"], caps: ["2025 19 3"],
    good: ["Dribbling", "Pace", "Taking on defenders"], won: ["Bundesliga rookie of the season 2026"],
    why: "Real Madrid paid €125 million for him after one season in Germany, the most ever for an African player.", v: "8jkyJ96pbQ4" },
  { n: "Ibrahim Mbaye", c: "Senegal", b: "2008-01-24", h: 1.85, p: "F Winger", job: ["2024–2026 Paris Saint-Germain", "2026– Aston Villa"], caps: ["2025 20 6"],
    good: ["Pace", "Dribbling", "Directness"], won: ["French league 2025 and 2026"],
    why: "The youngest to start a game for Paris Saint-Germain, at 16. Born in France, plays for Senegal.", v: "DOZ_FZuwpjg" },
  { n: "Saïd El Mala", c: "Germany", b: "2006-08-26", h: 1.87, p: "F Left winger", job: ["2024– Köln (on loan at Viktoria Köln, 2024–2025)"], caps: ["2026 3 0"],
    good: ["Dribbling at pace", "Finishing", "Running from deep"], won: ["Third division newcomer of the season 2025"],
    why: "From the third division to the Germany squad in little over a year. His older brother Malek is a professional too.", v: "go8YhU5VqG8", see: "_0aAlGQRXxg" },
];

// The videos: channel, length, then what to know about it. Looked at on asOf from a computer in the UK: each one played and is of the player.
//   still1, still2 or still3  show that moment of it before it plays (YouTube's own), because the cover doesn't show the face
//   link  its owner lets it play only on YouTube (tried from the live site: YouTube's own "embeddable" can't be trusted)
//   uk  it plays only in the UK and Ireland       fan  no official one was found
export const videos = `
Crdat6VM2HA|3:55|Barbosa Fútbol Videos|fan
8-YBByPKRrA|3:31|Juventus
dJwsP2c0AHE|10:01|LALIGA|link
ZxX3MyApITQ|5:06|Manchester United|link
9IXEc6BAHpY|1:46|FIFA|link
zBBiauaifiw|3:00|Serie A
nMAjDtr1GoI|4:14|FC Bayern
cpNMrmyAPCM|10:10|Premier League
yY3sE8kJdks|5:00|Premier League|link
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
oyXX25rwcOE|4:53|Inter
2RIuzgf9X_8|2:31|FIFA|link
MjY2fINvMDo|5:20|Barbosa Fútbol Videos|fan
r_9laGYHT74|2:00|Juventus
MavNJw36IQI|5:06|Barbosa Fútbol Videos|fan
xEdtCk1_WiA|3:31|FC Barcelona
uhNM6CbAT6M|5:26|Barbosa Fútbol Videos|fan
pfRh6UlvY_8|8:17|AJcompsHD|fan
fdEWRtrmuWw|5:00|Juventus
pEkcYvdkMLA|5:39|Inter
Pw12gNhDDuY|3:51|Barbosa Fútbol Videos|fan
C9zGtEcloX4|3:14|FIFA|link
Es3QbZamTjg|5:36|Manchester United
kU05rOk6SXw|3:57|Barbosa Fútbol Videos|fan
cg7K3Nk-Uq8|10:11|Premier League
W-XZPUEFhPw|5:37|Chelsea
0knkRcYD8sk|13:18|Premier League|link
H4cXVYBybcc|5:01|Premier League
mhiyOr14OxQ|5:00|Premier League|link
7vv5Zc4yEAk|1:51|Football Ardent|fan
S0UFgjg8BAQ|3:06|rom7ooo|fan
mLDFMghMjq0|4:04|LALIGA|link
PvI8RMEnlBY|4:00|FC Barcelona
-B4orUurUP0|3:00|Real Madrid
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
hpiHSyyClNA|3:31|TT99 Football|fan
fKlPlN4b-oU|5:01|Barbosa Fútbol Videos|fan
-Uw-Mqr7WYY|10:24|shdqn|fan
UHYTTrLsWY0|6:39|TheGreatOneInterist|fan
yO5eaSaBzzU|4:52|Barbosa Fútbol Videos|fan
CRRT6lc3KOI|4:52|FIFA|link
jL-ZGImvjBA|5:19|Barbosa Fútbol Videos|fan
sAvCP9Vvh_I|12:33|AJcompsHD|fan
IpWl9qF7l6E|1:33|AS Roma
XVvT9VMrJyA|7:24|MatigolVidz|fan
WneEMPKQPmk|3:51|Manchester United
a4Np7OS5TAA|9:22|Barbosa Fútbol Videos|fan
rx8GxxrkJEc|5:00|FIFA|link
srf6Q_1a4VM|5:27|Barbosa Fútbol Videos|fan
crBVfgd7uCc|9:34|Barbosa Fútbol Videos|fan
8L1sBfER-eo|7:30|Vintage Footy|fan
8a8KgTSMfa0|6:10|Inter
31tHXl-lMro|5:08|Juventus
63WojjZy7QE|3:30|UEFA|link
DHKx20X4_HM|6:29|Juventus
g2OwlAZTdpw|6:28|beIN SPORTS USA
2HFso_FLPV4|4:56|Premier League|link
Gpbbt_J7N0Q|5:05|UEFA|link
_SnCIH-xGlw|10:00|AJcompsHD|fan
AjlTJFNLm3Y|3:53|Bundesliga
KcaM13HMwPg|3:36|Real Madrid
Pdp2WaOO-DQ|2:29|Bundesliga
KvjB6w3xStg|5:01|Premier League|link
ua3o_GPhqpk|5:33|Premier League|link
pfYgLKtaaFg|6:15|Premier League|link
MHO0JEbtlZM|4:58|OnsOranje
UjwTm9KghK8|10:18|Premier League
2ZUznS2oj0g|11:30|Manchester United
Pnuz95dEDcA|4:54|Premier League|link
NaWnZ0kovrY|10:35|DM Comps|fan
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
07Y5XidXdP4|4:58|British Pathé
xUgoQkG34Es|5:57|TheGreatOneInterist|fan
lLnJahD94MA|3:40|Barbosa Fútbol Videos|fan
kLzNcN98t74|2:35|FIFA|link
Z5rxa1d2KEE|3:22|Barbosa Fútbol Videos|fan
0eOGFJLow3Q|3:04|Real Madrid
nkJpcq4lILg|4:58|Barbosa Fútbol Videos|fan
GAWR-iR7PGY|2:07|Ye Olde Football Channel|fan
hv2usBeYhMM|3:06|Tottenham Hotspur
qxnFW3LjDIg|2:02|FIFA|link
X2slzT5xSKc|5:00|László Kőfalvi|fan
j-VCYveQdY8|5:00|FIFA|link
_VHzxg67Dpw|3:09|Cagliari Calcio
7A9byxDcnAc|1:59|Football History|fan
eaNZ740qS5U|3:31|Barbosa Fútbol Videos|fan
laiLXKWR0uE|1:46|Bundesliga
C7PMSNABUn4|4:00|FIFA|link
egLUB1JXUwI|1:20|FC Bayern
V39o8bfxoEQ|5:13|FIFA|link
ZcOdP23c_bQ|5:36|Liverpool FC
JhcBajLhuoU|5:11|Barbosa Fútbol Videos|fan
bguG0gUHbf0|8:00|FIFA|link
4P760B3sePg|3:23|Barbosa Fútbol Videos|fan
NFI8UpT_Pec|4:04|Barbosa Fútbol Videos|fan
iLMTeX8j3NU|4:41|FIFA|link
hFS6jgWGeC8|4:59|FIFA|link
nRN-Wc3heGY|7:04|FC Barcelona
mv-dmR3T6aE|2:16|Serie A
7UslmEai4ts|5:00|Premier League|link
zfk-TaKe5NM|4:12|Chelsea
tXbEqFVLC0A|3:11|FC Barcelona
4vmHSO1vACM|3:41|Real Madrid
1x9ohaOSi0k|5:10|Juventus
XaT4-Njg_xg|6:49|Serie A
yqxxI9ntsAY|5:54|England
823I-aDkzQ0|4:27|Manchester United|link
YU-MYJwUr3E|3:43|AC Milan
DrAkH2dSozQ|3:59|FIFA|link
PCsvuKY_FmU|2:49|FIFA|link
WX3BpfSMO7E|2:36|Liverpool FC
HWhWDau5SPg|5:01|Premier League|link
uQRk_Bwxqso|8:09|Man City
eoSL0bj0BLU|5:02|Bundesliga
9YL1Mknogr8|5:13|Bundesliga
SzDGpM9hsh0|5:30|Premier League|link
BFGu8IFodsM|6:26|FZisback4football|fan
iQt951l7sis|8:08|Manchester United
7UUWe0q7iro|4:16|FIFA|link
dNIaXpSF1MY|8:24|Man City
0DP8A85MELw|12:09|Liverpool FC
OvskGVImXj0|5:31|Real Madrid
u7oQ16eIfzo|8:25|Premier League
WXbMlzgXSOE|2:17|Bundesliga
tFkYsYEodww|2:27|UEFA|link
IjfJGsTlngo|4:36|AC Milan
pM1jgQr_YZA|8:28|Arsenal
nAOyfFeN9xA|6:37|Man City
6NtX8Rmp7vM|8:08|Premier League
BLuUYzETmWM|2:41|Premier League
-6LKLycDia0|8:00|Arsenal
O8dFeptjKlM|8:01|Arsenal
0OsqXdOt4XM|5:14|Premier League
oFAuszgbX6Q|6:18|Paris Saint-Germain
Ah-xo0eopcU|8:33|LUTYHD|fan
GFGw4yBE-Ok|8:24|FZ Football|fan
jq0Nfx4Zf0k|4:42|Man City
qlg1Q5LHR88|6:29|90 Minutes Football|fan
QCy4PpMS3hA|8:02|FZ Football|fan
82C19sGOeiU|6:27|FZ Football|fan
RBQtYPNzKno|2:25|Bundesliga
UPnsk8fEzEo|2:27|AC Milan
z40WX9n7LQo|9:36|FC Barcelona
N2bi_e7QCOc|1:46|Man City
TfZ2Zk92Y2U|2:33|Tottenham Hotspur
I67Ca-ESnJE|11:43|ChelsTV|fan
KDI5S-uHOBI|7:35|Chelsea
dZZ0_shbTjA|9:49|Arsenal
rOr4cedz21w|14:46|Paris Saint-Germain
SltoIQ3WMgQ|10:02|Bundesliga
RtGFhMpt7R8|3:42|Liverpool FC
zfu2P_6VeWI|3:20|Man City
RfrUjMKxjYk|5:20|Man City
p1u6PpbU0bQ|4:07|Real Madrid
HykHUi01bzI|1:53|UEFA|link
UslmD6g9jDo|8:41|Serie A
dCKpY-GtUDE|7:39|Premier League
bDJLHelVbSQ|9:12|Man City
VSsrd2QaxCY|5:37|Real Madrid
51UvxTjGNZg|6:34|FC Barcelona
K0yKOYGRQnM|10:46|Arsenal
BHl9b4b-Rf0|6:27|Real Madrid
2bJN3k2E54A|43:12|Paris Saint-Germain
EK5y3hIx18A|23:57|Paris Saint-Germain
Hy2-BjRE2bw|4:42|FC Bayern
151lYEDuLI4|2:47|Bundesliga
vdLeviw01-Q|6:11|Bayer 04 Leverkusen
TPDYlzcDS7Y|13:11|Arsenal
PKSSpQWVAho|8:51|Premier League
Tw1fCcNaKhc|9:56|Man City
giOsv8Ul9Ds|8:27|LALIGA|link
8gFTy6OYCG4|10:03|Premier League
Y0hu8fKX1LI|8:11|Premier League
uVSCv5f6ERw|3:14|Bundesliga
_ETUbzQjs00|4:05|Premier League|link
AzbS0xhsEiE|4:24|Real Madrid
S3q9D5DG-I4|16:23|Manchester United
zI02ogMpjHU|8:00|FIFA|link
7v3vCNxKntE|6:39|Premier League
Ss2IaLiOw2Q|3:49|Premier League
OsBknsTkyio|11:45|Derecha de Neymar|fan
WTklHFB3CX8|11:22|ChelsTV|fan
Syg9Wo0KVDE|6:13|FC Barcelona
PPvxzGmiUjs|8:13|FC Barcelona
LTVXiWI1UvU|7:46|FC Barcelona
LX_PjrJ6GM8|9:07|OriEdits|fan
PVeKqLbREOU|9:51|LALIGA|link
mb6p17wKyTU|8:20|KnoXc|fan
39IXFjD291U|4:25|Laymmouze|fan
az2YBWzse4A|6:02|Premier League
kLnmHrnJWbU|3:25|Premier League
2vHjkNHlhVM|7:58|Inter
Nm9wqSZFUUo|8:08|Arsenal
zqp1_kRoPZQ|6:57|Serie A
zprMn8gn6_s|4:43|Premier League
bXL_t2ON4xg|3:36|Premier League
dLuLdgBHcWs|4:18|Premier League
PMZy53PHbY0|16:27|LALIGA|link
xYGK6lxqAqI|4:11|LALIGA|link
6VC5VHn5EQM|11:14|Real Madrid
EppU7FwAyEc|8:03|Man City
Hs-XWclIz7c|5:57|Bundesliga
Ql-2UXVhTqc|13:02|Paris Saint-Germain
OafcIPFrjfU|9:02|Premier League
_oLjRoXtLAY|13:53|LALIGA|link
tJaOKt3ue84|11:06|Premier League
gufUnze6R8E|8:20|UEFA|link
ID0SyREHFtY|14:53|LALIGA|link
DAfD0D5f_s0|8:42|FC Bayern
KxX-R8HzgTk|10:20|Serie A
xAB67xgII9g|13:08|LALIGA|link
9aqPnTmsS1g|5:08|Premier League
J1UnAsJolsU|12:43|Serie A
TthnLjCrMTg|4:51|Bundesliga
MPn3a0Y6gyQ|13:03|UEFA|link
shkGWuni26w|7:06|Premier League
Jb2jOQGrfBA|11:03|LALIGA|link
2wIw446It7k|2:35|Liverpool FC
czx7Tl9x3uE|13:49|Paris Saint-Germain
oD6HXsrQM3g|5:00|Premier League|link
LOE7-puqwcc|5:08|Premier League
XdWOEE5mCrI|10:30|Leicester City|link
xOwxr5PkYgY|9:32|Juventus
qctRCGIJ2U0|3:32|Inter
echStXXlItU|5:00|Real Madrid
Ya8jZSrRn8s|8:19|AC Milan
vt43rpIgrqM|9:19|Athletic Club
hpDUbX_f24s|14:46|FC Barcelona
wWBCt2kniuI|5:06|Real Sociedad TV
g5NokYYWqJQ|11:18|Arsenal
QFVX-Jd_PWg|12:22|Liverpool FC
F6q0kex2-ro|9:04|Arsenal
hZRXi1bPH8g|2:24|FIFA|link
aYaAtxp3L3A|3:17|Premier League
izeNu929LUc|6:37|Premier League
vuTgb5FIZO0|8:35|Man City
quZIl4c8KHE|8:44|AC Milan
iZzpDm43sgs|15:15|Paris Saint-Germain
0lHxHngujl0|8:22|Liverpool FC
jvbU5IFCzwA|6:01|NinoMichael|fan
SKOxM3vwvbA|5:48|Newcastle United
ZBxwjLcJcTU|7:26|Premier League
cQQsgMpy2cA|13:59|FC Barcelona
GYR7Mw67mUM|8:26|LALIGA|link
bevqvt7gqvQ|8:29|SVMM|fan
9my6MuZrFtQ|7:04|rom7ooo|fan
-hKKPfIUl0I|4:18|Sky Sports Football|uk
51EXnYFGkws|8:00|Arsenal
Z1uZbCSdUuQ|2:39|HSV
Ac4MFXGe8HM|8:24|AFC Ajax
e9SrZA5Y8eE|14:11|Manchester United
gYOCe_ClLEI|29:56|Paris Saint-Germain
Dver9ChEE5o|9:42|LALIGA|link
gTBXNdMvfG0|8:28|LUTYHD|fan
R0J4xH7QUmg|1:50|Arsenal|link
jFqzC9gX3Ok|6:16|Arsenal
P3S82RxLWK8|4:20|Bundesliga
U2-VmXVTDzw|1:18|Goal Deutschland
85NAQC0cajw|3:36|LIGA MX COMPS|fan
gqOLjyQzAZE|11:21|Major League Soccer
fLgF70rXHv0|7:54|LUTYHD|fan
mySADmo8ANo|2:28|FIFA|link
BYprPwckGew|6:14|Manchester City|still2
cJ-DVthQppA|11:32|rom7ooo|fan
nVj1NCDItOU|3:37|Ligue 1|link
6Pv7LvruRmg|8:30|LUTYHD|fan
5PCe7LuSAiw|4:00|THFCtransfers|fan
3ndrbH9t7h8|6:54|Sunderland AFC
Sm1MwfXwIWY|8:33|LUTYHD|fan link
1WrASP_Y2RM|4:14|AS Roma|still3
456ftilxRyE|8:34|OriEdits|fan
_2sTf-kWscg|3:12|Pro League
20jDX4hy2jU|2:13|Borussia Dortmund|still3
iYY-Tgbnnx8|33:17|Paris Saint-Germain
PAY9gCvK8Gw|4:03|Juventus
vzwZYkh9wuw|8:14|Nino12x|fan
RcDj8qe-t9U|9:56|Olympique Lyonnais|link
EbRtHkEPz8c|2:11|Liverpool FC|link
2IUxkk_AyIk|8:35|LUTYHD|fan link
9x8zPfGY3K8|3:25|Chelsea|still3
P1JQQfrd6mI|2:18|AFC Bournemouth
aImPHZppaj4|5:16|Serie A
8jkyJ96pbQ4|7:46|RB Leipzig
DOZ_FZuwpjg|8:30|LUTYHD|fan
go8YhU5VqG8|11:27|1. FC Köln
_0aAlGQRXxg|12:44|1. FC Köln
`;
