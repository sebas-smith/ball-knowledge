// Each Premier League winning season, by the year it started: the manager, the club's top scorer in league games, and its key players.
// Scorer and players are "name, position, note".
// Key players are everyone from the club in the players' union (PFA) Team of the Year, and where that was only a few, others for their goals, games or awards.
// Names spelled as in players.js open that player's profile.
// Notes are league goals and games only. Checked on Wikipedia on 29 December 2026.
const PPY = "Players’ Player of the Year", FWA = "Writers’ Player of the Year", PLP = "Premier League Player of the Season", GG = "Golden Glove";
const BOTH = "Players’ and Writers’ Player of the Year", YPY = "Young Player of the Year";
export const SEASONS = {
  2025: ["arteta", "Viktor Gyökeres, Forward", 14, ["David Raya, Goalkeeper, " + GG, "William Saliba, Defender", "Gabriel, Defender", "Jurriën Timber, Defender", "Declan Rice, Midfielder", "Bukayo Saka, Winger, 7 goals"]],
  2024: ["slot", "Mohamed Salah, Winger, " + BOTH, 29, ["Virgil van Dijk, Defender, Captain", "Alexis Mac Allister, Midfielder", "Ryan Gravenberch, Midfielder", "Luis Díaz, Winger, 13 goals", "Cody Gakpo, Forward, 10 goals"]],
  2023: ["guardiola", "Erling Haaland, Forward", 27, ["Phil Foden, Midfielder, " + BOTH, "Rodri, Midfielder", "Kyle Walker, Defender, Captain", "Julián Alvarez, Forward, 11 goals", "Bernardo Silva, Midfielder, 6 goals"]],
  2022: ["guardiola", "Erling Haaland, Forward, " + BOTH, 36, ["Kevin De Bruyne, Midfielder", "Rodri, Midfielder", "Rúben Dias, Defender", "John Stones, Defender", "İlkay Gündoğan, Midfielder, Captain"]],
  2021: ["guardiola", "Kevin De Bruyne, Midfielder, " + PLP, 15, ["João Cancelo, Defender", "Bernardo Silva, Midfielder", "Rodri, Midfielder, 7 goals", "Raheem Sterling, Winger, 13 goals", "Riyad Mahrez, Winger, 11 goals"]],
  2020: ["guardiola", "İlkay Gündoğan, Midfielder", 13, ["Rúben Dias, Defender, " + FWA, "Kevin De Bruyne, Midfielder, " + PPY, "Ederson, Goalkeeper, " + GG, "João Cancelo, Defender", "John Stones, Defender"]],
  2019: ["klopp", "Mohamed Salah, Winger", 19, ["Jordan Henderson, Midfielder, " + FWA, "Virgil van Dijk, Defender", "Trent Alexander-Arnold, Defender", "Andy Robertson, Defender", "Sadio Mané, Winger", "Alisson, Goalkeeper, 13 clean sheets"]],
  2018: ["guardiola", "Sergio Agüero, Forward", 21, ["Raheem Sterling, Winger, " + FWA, "Bernardo Silva, Midfielder", "Fernandinho, Midfielder", "Aymeric Laporte, Defender", "Ederson, Goalkeeper"]],
  2017: ["guardiola", "Sergio Agüero, Forward", 21, ["Kevin De Bruyne, Midfielder", "David Silva, Midfielder", "Kyle Walker, Defender", "Nicolás Otamendi, Defender", "Raheem Sterling, Winger, 18 goals", "Leroy Sané, Winger, " + YPY]],
  2016: ["conte", "Diego Costa, Forward", 20, ["N’Golo Kanté, Midfielder, " + BOTH, "Eden Hazard, Winger", "Gary Cahill, Defender", "David Luiz, Defender", "Thibaut Courtois, Goalkeeper, " + GG, "César Azpilicueta, Defender, Every league game"]],
  2015: ["ranieri", "Jamie Vardy, Forward, " + FWA, 24, ["Riyad Mahrez, Winger, " + PPY, "N’Golo Kanté, Midfielder", "Wes Morgan, Defender, Captain", "Kasper Schmeichel, Goalkeeper", "Robert Huth, Defender"]],
  2014: ["mourinho", "Diego Costa, Forward", 20, ["Eden Hazard, Winger, " + BOTH, "John Terry, Defender, Captain", "Branislav Ivanović, Defender", "Gary Cahill, Defender", "Nemanja Matić, Midfielder", "Cesc Fàbregas, Midfielder, 35 games"]],
  2013: ["pellegrini", "Yaya Touré, Midfielder", 20, ["Vincent Kompany, Defender, Captain", "Sergio Agüero, Forward, 17 goals", "Edin Džeko, Forward, 16 goals", "David Silva, Midfielder, 7 goals", "Pablo Zabaleta, Defender, 35 games"]],
  2012: ["ferguson", "Robin van Persie, Forward", 26, ["David de Gea, Goalkeeper", "Rio Ferdinand, Defender", "Michael Carrick, Midfielder", "Wayne Rooney, Forward, 12 goals", "Patrice Evra, Defender, 34 games"]],
  2011: ["mancini", "Sergio Agüero, Forward", 23, ["Vincent Kompany, Defender, " + PLP, "Joe Hart, Goalkeeper, " + GG, "Yaya Touré, Midfielder", "David Silva, Midfielder", "Mario Balotelli, Forward, 13 goals"]],
  2010: ["ferguson", "Dimitar Berbatov, Forward", 20, ["Nemanja Vidić, Defender, " + PLP, "Edwin van der Sar, Goalkeeper", "Nani, Winger", "Javier Hernández, Forward, 13 goals", "Wayne Rooney, Forward, 11 goals"]],
  2009: ["ancelotti", "Didier Drogba, Forward", 29, ["Branislav Ivanović, Defender", "Frank Lampard, Midfielder, 22 goals", "Florent Malouda, Winger, 12 goals", "Petr Čech, Goalkeeper, " + GG, "John Terry, Defender, Captain"]],
  2008: ["ferguson", "Cristiano Ronaldo, Winger", 18, ["Ryan Giggs, Winger, " + PPY, "Nemanja Vidić, Defender, " + PLP, "Edwin van der Sar, Goalkeeper, " + GG, "Rio Ferdinand, Defender", "Patrice Evra, Defender", "Wayne Rooney, Forward, 12 goals"]],
  2007: ["ferguson", "Cristiano Ronaldo, Winger, " + BOTH, 31, ["Rio Ferdinand, Defender", "Nemanja Vidić, Defender", "Carlos Tevez, Forward, 14 goals", "Wayne Rooney, Forward, 12 goals", "Edwin van der Sar, Goalkeeper"]],
  2006: ["ferguson", "Cristiano Ronaldo, Winger, " + BOTH, 17, ["Edwin van der Sar, Goalkeeper", "Gary Neville, Defender", "Rio Ferdinand, Defender", "Nemanja Vidić, Defender", "Patrice Evra, Defender", "Paul Scholes, Midfielder", "Ryan Giggs, Winger", "Wayne Rooney, Forward, 14 goals"]],
  2005: ["mourinho", "Frank Lampard, Midfielder", 16, ["John Terry, Defender, Captain", "William Gallas, Defender", "Joe Cole, Midfielder", "Petr Čech, Goalkeeper", "Didier Drogba, Forward"]],
  2004: ["mourinho", "Frank Lampard, Midfielder, " + FWA, 13, ["John Terry, Defender, " + PPY, "Petr Čech, Goalkeeper, " + GG, "Arjen Robben, Winger", "Claude Makélélé, Midfielder", "Didier Drogba, Forward"]],
  2003: ["wenger", "Thierry Henry, Forward, " + BOTH, 30, ["Patrick Vieira, Midfielder, Captain", "Robert Pires, Winger", "Sol Campbell, Defender", "Ashley Cole, Defender", "Lauren, Defender", "Jens Lehmann, Goalkeeper, Every league game"]],
  2002: ["ferguson", "Ruud van Nistelrooy, Forward, " + PLP, 25, ["Paul Scholes, Midfielder, 14 goals", "Ole Gunnar Solskjær, Forward, 9 goals", "Ryan Giggs, Winger, 8 goals", "Mikaël Silvestre, Defender, 34 games", "Rio Ferdinand, Defender, 28 games"]],
  2001: ["wenger", "Thierry Henry, Forward", 24, ["Robert Pires, Winger, " + FWA, "Patrick Vieira, Midfielder", "Freddie Ljungberg, Midfielder, " + PLP, "Dennis Bergkamp, Forward", "Sol Campbell, Defender"]],
  2000: ["ferguson", "Teddy Sheringham, Forward, " + BOTH, 15, ["Roy Keane, Midfielder, Captain", "Ryan Giggs, Winger", "Jaap Stam, Defender", "Wes Brown, Defender", "Fabien Barthez, Goalkeeper"]],
  1999: ["ferguson", "Dwight Yorke, Forward", 20, ["Roy Keane, Midfielder, " + BOTH, "Andy Cole, Forward, 19 goals", "David Beckham, Midfielder", "Jaap Stam, Defender", "Paul Scholes, Midfielder, 9 goals"]],
  1998: ["ferguson", "Dwight Yorke, Forward, " + PLP, 18, ["David Beckham, Midfielder", "Jaap Stam, Defender", "Gary Neville, Defender", "Denis Irwin, Defender", "Roy Keane, Midfielder, Captain", "Andy Cole, Forward, 17 goals", "Peter Schmeichel, Goalkeeper, 34 games"]],
  1997: ["wenger", "Dennis Bergkamp, Forward, " + BOTH, 16, ["Marc Overmars, Winger, 12 goals", "Patrick Vieira, Midfielder, 33 games", "Emmanuel Petit, Midfielder, 32 games", "Tony Adams, Defender, Captain", "David Seaman, Goalkeeper, 31 games"]],
  1996: ["ferguson", "Ole Gunnar Solskjær, Forward", 18, ["David Beckham, Midfielder, " + YPY, "Roy Keane, Midfielder", "Gary Neville, Defender", "Eric Cantona, Forward, Captain", "Peter Schmeichel, Goalkeeper, 36 games"]],
  1995: ["ferguson", "Eric Cantona, Forward, " + FWA, 14, ["Gary Neville, Defender", "Peter Schmeichel, Goalkeeper, " + PLP, "Ryan Giggs, Winger, 11 goals", "Andy Cole, Forward, 11 goals", "Roy Keane, Midfielder, 6 goals"]],
  1994: ["dalglish", "Alan Shearer, Forward, " + PPY, 34, ["Chris Sutton, Forward", "Tim Sherwood, Midfielder", "Colin Hendry, Defender", "Graeme Le Saux, Defender", "Tim Flowers, Goalkeeper"]],
  1993: ["ferguson", "Eric Cantona, Forward, " + PPY, 18, ["Paul Ince, Midfielder", "Gary Pallister, Defender", "Denis Irwin, Defender", "Ryan Giggs, Winger, 13 goals", "Mark Hughes, Forward, 12 goals"]],
  1992: ["ferguson", "Mark Hughes, Forward", 15, ["Ryan Giggs, Winger, " + YPY, "Paul Ince, Midfielder", "Gary Pallister, Defender", "Peter Schmeichel, Goalkeeper", "Eric Cantona, Forward, 9 goals", "Steve Bruce, Defender, Every league game"]],
};
