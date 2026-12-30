// The questions about the player of the day, on the Daily Highlights screen. Everything asked is in the player's profile (players.js):
// the facts below come from "What to Know", and the rest is made from the career, trophies and games for the country.
// A new player needs facts here. They are not in the Quiz, but answers count for stars, red cards and the streak. Never change or reuse an id.
import { LEGENDS } from "./players.js";
import { career, CLUBS } from "./legendsquiz.js";
import { shuffle } from "./bank.js";

// For each: [which line of "What to Know" it comes from, counting from 0 (shown after the answer), question, right answer, three wrong ones].
// Wrong answers must be believable and certainly wrong. Three facts where there is no question about clubs or trophies, otherwise two.
const FACTS = {
  "yashin": [[0, "Which award is Lev Yashin the only goalkeeper to have won?", "The Ballon d’Or", "The World Cup Golden Ball", "The European Golden Shoe", "The PFA Players’ Player of the Year"],
    [2, "What did Lev Yashin win with the Soviet Union in 1960?", "The first Euros", "The World Cup", "Olympic gold", "The Nations League"],
    [3, "What was Lev Yashin’s nickname?", "The Black Spider", "The Black Panther", "The Black Cat", "The Iron Curtain"]],
  "schmeichel": [[3, "With which club did Peter Schmeichel’s son Kasper win the Premier League?", "Leicester City", "Manchester City", "Manchester United", "Chelsea"],
    [1, "Which tournament did Peter Schmeichel win with Denmark?", "Euro 92", "Euro 84", "Euro 88", "Euro 96"]],
  "buffon": [[2, "What happened to Juventus in 2006, when Gianluigi Buffon stayed with them?", "They were sent down to Serie B", "They were banned from Europe for five years", "They went bankrupt", "They lost the Champions League final"],
    [3, "How did Gianluigi Buffon do in Champions League finals?", "He lost all three he reached", "He won one and lost two", "He won the only one he reached", "He never reached one"]],
  "casillas": [[1, "Whose one-on-one did Iker Casillas save in the 2010 World Cup final?", "Arjen Robben", "Wesley Sneijder", "Robin van Persie", "Dirk Kuyt"],
    [2, "Iker Casillas was the youngest goalkeeper to play in which final?", "A Champions League final", "A World Cup final", "A Euros final", "A Europa League final"]],
  "cech": [[1, "Why did Petr Čech start wearing a headguard?", "He fractured his skull", "He broke his nose", "He damaged his hearing", "He injured his eye"],
    [3, "What did Petr Čech become after football?", "An ice hockey goaltender", "A handball goalkeeper", "A rugby full-back", "A rally driver"]],
  "neuer": [[1, "Which award did Manuel Neuer win at the 2014 World Cup?", "The Golden Glove", "The Golden Ball", "The Golden Boot", "Best Young Player"],
    [2, "Where did Manuel Neuer finish in the 2014 Ballon d’Or?", "Third", "First", "Second", "Fifth"]],
  "moore": [[1, "Who called Bobby Moore the greatest defender he had ever played against?", "Pelé", "Eusébio", "Johan Cruyff", "Gerd Müller"],
    [2, "Whom did Bobby Moore famously tackle at the 1970 World Cup?", "Jairzinho", "Pelé", "Tostão", "Rivellino"],
    [3, "Outside which stadium does Bobby Moore’s statue stand?", "Wembley Stadium", "Old Trafford", "Craven Cottage", "Villa Park"]],
  "beckenbauer": [[1, "In what role did Franz Beckenbauer win the World Cup in 1990?", "Manager", "Captain", "Assistant coach", "President of the federation"],
    [3, "What was Franz Beckenbauer’s nickname?", "Der Kaiser", "Der Bomber", "Der Titan", "Der König"]],
  "maldini": [[1, "How many European Cup and Champions League finals did Paolo Maldini play in?", "Eight", "Five", "Six", "Ten"],
    [2, "Which of Paolo Maldini’s shirt numbers did AC Milan retire?", "3", "2", "4", "5"],
    [3, "What was unusual about Paolo Maldini as a left-back?", "He was right-footed", "He began as a goalkeeper", "He was a striker until he was 20", "He never took a throw-in"]],
  "cafu": [[0, "What was Cafu the first player to do?", "Appear in three World Cup finals", "Score in three World Cup finals", "Win four World Cups", "Captain two World Cup winners"],
    [3, "What was Cafu’s nickname in Italy taken from?", "A fast train", "A racing car", "A bird of prey", "A motorbike"]],
  "roberto-carlos": [[0, "Against which country did Roberto Carlos score his famous bending free kick in 1997?", "France", "Italy", "England", "Argentina"],
    [2, "Whose volley came from Roberto Carlos’s cross in the 2002 Champions League final?", "Zinedine Zidane", "Raúl", "Luís Figo", "Fernando Morientes"]],
  "cannavaro": [[1, "Fabio Cannavaro is the last defender to win which award?", "The Ballon d’Or", "The World Cup Golden Ball", "The European Golden Shoe", "UEFA Men’s Player of the Year"],
    [3, "What was Fabio Cannavaro called after the 2006 World Cup?", "The Berlin Wall", "The Iron Curtain", "The Great Wall", "The Rock of Naples"]],
  "puyol": [[1, "Which team did Carles Puyol’s header beat in the 2010 World Cup semi-final?", "Germany", "Portugal", "Paraguay", "Uruguay"],
    [2, "What position did Carles Puyol play when he started out?", "Goalkeeper", "Left-back", "Winger", "Midfielder"],
    [3, "What does Carles Puyol’s nickname, “El Tiburón”, mean?", "The Shark", "The Lion", "The Bull", "The Wolf"]],
  "terry": [[3, "Why did John Terry miss the 2012 Champions League final?", "He was suspended", "He was injured", "He was dropped", "He was ill"],
    [2, "Which award did John Terry win in 2005?", "PFA Players’ Player of the Year", "The Ballon d’Or", "The Premier League Golden Boot", "PFA Young Player of the Year"]],
  "lahm": [[1, "Against which team did Philipp Lahm score the first goal of the 2006 World Cup?", "Costa Rica", "Poland", "Ecuador", "Sweden"],
    [3, "What was Philipp Lahm’s nickname?", "The Magic Dwarf", "The Little Kaiser", "The Pocket Rocket", "The Flea"]],
  "ramos": [[0, "What did Sergio Ramos’s header do in the 2014 Champions League final?", "Took it to extra time", "Took it to penalties", "Won it in extra time", "Opened the scoring"],
    [2, "Which Spain record does Sergio Ramos hold?", "Most caps", "Most goals", "Most World Cup goals", "Youngest captain"]],
  "van-dijk": [[0, "How much did Liverpool pay for Virgil van Dijk?", "£75 million", "£55 million", "£65 million", "£90 million"],
    [3, "What part-time job did Virgil van Dijk have as a youth player?", "Dishwasher", "Postman", "Pizza delivery", "Shelf stacker"]],
  "charlton": [[1, "Which disaster did Bobby Charlton survive?", "The Munich air disaster", "The Superga air disaster", "The Heysel disaster", "The Ibrox disaster"],
    [2, "Who else from Bobby Charlton’s family played in the 1966 World Cup final?", "His brother Jack", "His cousin Gordon", "His uncle Jackie", "His brother Tommy"]],
  "zico": [[3, "In which country did Zico help make football popular, and later manage the national team?", "Japan", "The United States", "China", "Australia"],
    [0, "Who said Zico was the player who came closest to him?", "Pelé", "Diego Maradona", "Garrincha", "Johan Cruyff"]],
  "platini": [[1, "How many goals did Michel Platini score at Euro 84?", "Nine", "Five", "Six", "Seven"],
    [3, "Which organisation was Michel Platini later president of?", "UEFA", "FIFA", "The French federation", "Juventus"]],
  "maradona": [[1, "Against which team did Diego Maradona score the “Hand of God” goal?", "England", "Belgium", "West Germany", "Italy"],
    [3, "Which record did Diego Maradona break twice?", "The world transfer record", "Most goals at a World Cup", "Most goals in a Serie A season", "Youngest World Cup scorer"]],
  "matthaus": [[2, "Lothar Matthäus was the first winner of which award?", "FIFA World Player of the Year", "The Ballon d’Or", "The World Cup Golden Ball", "The European Golden Shoe"],
    [3, "Who called Lothar Matthäus the best rival he ever had?", "Diego Maradona", "Michel Platini", "Roberto Baggio", "Ruud Gullit"]],
  "gullit": [[1, "Who made up AC Milan’s Dutch trio with Ruud Gullit and Marco van Basten?", "Frank Rijkaard", "Ronald Koeman", "Dennis Bergkamp", "Clarence Seedorf"],
    [3, "What was Ruud Gullit’s role when Chelsea won the 1997 FA Cup?", "Player-manager", "Captain", "Assistant manager", "Sporting director"]],
  "gascoigne": [[1, "During which game did Paul Gascoigne’s tears make him a national hero?", "The 1990 World Cup semi-final", "The Euro 96 semi-final", "The 1991 FA Cup final", "The 1990 World Cup quarter-final"],
    [2, "Which Scotland player did Paul Gascoigne flick the ball over at Euro 96?", "Colin Hendry", "Gary McAllister", "John Collins", "Stuart McCall"]],
  "rivaldo": [[2, "Against which club did Rivaldo score his famous hat-trick in 2001?", "Valencia", "Real Madrid", "Atlético Madrid", "Deportivo La Coruña"],
    [0, "In which year did Rivaldo win the Ballon d’Or?", "1999", "1997", "2000", "2002"]],
  "zidane": [[2, "Why was Zinedine Zidane sent off in the 2006 World Cup final?", "For a headbutt", "For two yellow cards", "For a handball", "For a late tackle"],
    [3, "Which job did Zinedine Zidane take in July 2026?", "France head coach", "Real Madrid manager", "Juventus manager", "Algeria head coach"]],
  "nedved": [[1, "Why did Pavel Nedvěd miss the 2003 Champions League final?", "He was suspended", "He was injured", "He was dropped", "He had left the club"],
    [3, "What did Italian fans call Pavel Nedvěd?", "The Czech Fury", "The Czech Cannon", "The Prague Express", "The Blond Arrow"]],
  "scholes": [[2, "Which team did Paul Scholes’s long shot beat in the 2008 Champions League semi-final?", "Barcelona", "Bayern Munich", "AC Milan", "Real Madrid"],
    [3, "What did Paul Scholes do after retiring in 2011?", "Came back and won another title", "Became Manchester United’s manager", "Moved to the United States to play", "Came back and won another Champions League"],
    [1, "How many games did Paul Scholes play for Manchester United?", "718", "518", "618", "818"]],
  "beckham": [[1, "Against which team did David Beckham’s free kick send England to the 2002 World Cup?", "Greece", "Germany", "Finland", "Albania"],
    [2, "Against which club did David Beckham score from the halfway line in 1996?", "Wimbledon", "Coventry City", "Southampton", "Leeds United"]],
  "vieira": [[2, "Which Manchester United player was Patrick Vieira’s great rival?", "Roy Keane", "Paul Scholes", "Nicky Butt", "David Beckham"],
    [3, "What did Patrick Vieira’s last kick for Arsenal do?", "Won the FA Cup final on penalties", "Won the league at Tottenham", "Missed the goal in a Champions League final", "Completed the unbeaten season"]],
  "totti": [[2, "How many players have scored more Serie A goals than Francesco Totti?", "One", "None", "Three", "Five"],
    [3, "Which award did Francesco Totti win in 2007?", "The European Golden Shoe", "The Ballon d’Or", "FIFA World Player of the Year", "The Champions League’s top scorer award"],
    [1, "How many goals did Francesco Totti score for Roma?", "307", "207", "257", "357"]],
  "lampard": [[2, "Who finished ahead of Frank Lampard in the 2005 Ballon d’Or?", "Ronaldinho", "Andriy Shevchenko", "Steven Gerrard", "Thierry Henry"],
    [3, "What did Frank Lampard’s shot against Germany in 2010 help bring in?", "Goal-line technology", "Video referees", "Vanishing spray", "A fourth official"]],
  "pirlo": [[2, "Against which team did Andrea Pirlo chip a penalty at Euro 2012?", "England", "Germany", "Spain", "Croatia"],
    [3, "How did Andrea Pirlo leave AC Milan in 2011?", "For free", "In a swap deal", "For €20 million", "On loan"]],
  "xavi": [[1, "At which tournament was Xavi named best player?", "Euro 2008", "The 2006 World Cup", "The 2010 World Cup", "Euro 2012"],
    [2, "Which national team does Xavi now coach?", "The Netherlands", "Spain", "Qatar", "Belgium"]],
  "ronaldinho": [[0, "Which club’s fans stood to applaud Ronaldinho after he scored twice against them in 2005?", "Real Madrid", "Atlético Madrid", "Chelsea", "AC Milan"],
    [2, "Which club did Ronaldinho return to playing with in 2026?", "Ravenna", "Como", "Venezia", "Parma"]],
  "gerrard": [[2, "Which trophy did Steven Gerrard never win?", "The Premier League", "The Champions League", "The FA Cup", "The UEFA Cup"],
    [1, "Which match is known as the Gerrard Final?", "The 2006 FA Cup final", "The 2005 Champions League final", "The 2001 UEFA Cup final", "The 2003 League Cup final"]],
  "xabi-alonso": [[1, "Against which team did Xabi Alonso score twice on his 100th cap?", "France", "Italy", "Portugal", "Croatia"],
    [2, "Which club did Xabi Alonso lead to their first Bundesliga title as manager?", "Bayer Leverkusen", "RB Leipzig", "Eintracht Frankfurt", "Hoffenheim"]],
  "kaka": [[2, "Against which club did Kaká score three goals in the 2007 Champions League semi-final?", "Manchester United", "Liverpool", "Chelsea", "Bayern Munich"],
    [0, "After Kaká’s Ballon d’Or, for how long did only Messi and Ronaldo win it?", "Ten years", "Five years", "Seven years", "Fifteen years"],
    [3, "For which tournament was Kaká in Brazil’s squad at 20?", "The 2002 World Cup", "The 1998 World Cup", "The 2004 Copa América", "The 2006 World Cup"]],
  "yaya-toure": [[3, "Where did Yaya Touré play in the 2009 Champions League final?", "Centre-back", "Right-back", "Striker", "Right winger"],
    [0, "How many times in a row was Yaya Touré African Footballer of the Year?", "Four", "Two", "Three", "Five"]],
  "iniesta": [[0, "In which minute did Andrés Iniesta win the 2010 World Cup final?", "116th", "90th", "102nd", "120th"],
    [2, "Who finished ahead of Andrés Iniesta in the 2010 Ballon d’Or?", "Lionel Messi", "Xavi", "Wesley Sneijder", "Cristiano Ronaldo"]],
  "modric": [[1, "How far did Luka Modrić captain Croatia at the 2018 World Cup?", "The final", "The semi-finals", "The quarter-finals", "The last 16"],
    [3, "How did Luka Modrić grow up during the war in Croatia?", "As a refugee", "At a football academy in Italy", "With relatives in Germany", "At a boarding school in Austria"]],
  "busquets": [[2, "In which two years did Sergio Busquets win the treble?", "2009 and 2015", "2009 and 2011", "2011 and 2015", "2006 and 2009"],
    [3, "What did Sergio Busquets win just before he retired?", "The MLS Cup", "The Club World Cup", "The Copa del Rey", "The Champions League"]],
  "kroos": [[0, "Against which team did Toni Kroos score twice in two minutes in 2014?", "Brazil", "Portugal", "France", "Argentina"],
    [3, "After which tournament did Toni Kroos retire?", "Euro 2024", "Euro 2020", "The 2018 World Cup", "The 2022 World Cup"]],
  "de-bruyne": [[0, "How many assists did Kevin De Bruyne make in the 2019–20 Premier League season?", "20", "14", "17", "24"],
    [3, "Where did Kevin De Bruyne finish with Belgium at the 2018 World Cup?", "Third", "Second", "Fourth", "In the last eight"]],
  "pele": [[1, "Which team did Pelé score against in the 1970 World Cup final?", "Italy", "West Germany", "Uruguay", "England"],
    [2, "With whom did Pelé share FIFA’s Player of the Century award?", "Diego Maradona", "Johan Cruyff", "Alfredo Di Stéfano", "Franz Beckenbauer"]],
  "eusebio": [[0, "How many goals did Eusébio score at the 1966 World Cup?", "Nine", "Six", "Seven", "Thirteen"],
    [2, "Eusébio was the first winner of which award?", "The European Golden Boot", "The Ballon d’Or", "The World Cup Golden Ball", "FIFA World Player of the Year"],
    [3, "What was Eusébio’s nickname?", "The Black Panther", "The Black Spider", "The Black Cat", "The Black Arrow"]],
  "muller": [[1, "In which World Cup final did Gerd Müller score the winning goal?", "1974", "1966", "1970", "1982"],
    [2, "How many Bundesliga goals did Gerd Müller score, still the record?", "365", "265", "315", "415"]],
  "best": [[3, "What did the scout who found George Best say he had found?", "A genius", "The new Pelé", "A magician", "The fifth Beatle"],
    [2, "Which of these did George Best never play in?", "A World Cup", "A European Cup final", "An FA Cup tie", "A Manchester derby"]],
  "cruyff": [[0, "Which style of play was Johan Cruyff the face of?", "Total Football", "Tiki-taka", "Catenaccio", "Gegenpressing"],
    [3, "What did Johan Cruyff win for the first time in Barcelona’s history, as manager?", "The European Cup", "La Liga", "The Copa del Rey", "The Cup Winners’ Cup"]],
  "vanbasten": [[0, "In which match did Marco van Basten score his most famous volley?", "The Euro 88 final", "The Euro 88 semi-final", "The 1989 European Cup final", "The 1990 European Cup final"],
    [2, "Which injury ended Marco van Basten’s career early?", "Ankle", "Knee", "Back", "Hip"]],
  "cantona": [[1, "Why was Eric Cantona banned for eight months in 1995?", "He kicked a fan", "He punched a referee", "He failed a drugs test", "He bet on matches"],
    [3, "What did Eric Cantona become after he retired at 30?", "An actor", "A racing driver", "A chef", "A politician"]],
  "weah": [[2, "What did George Weah become in 2018?", "President of Liberia", "President of African football", "Liberia’s head coach", "Owner of a French club"],
    [1, "Against which club did George Weah run the length of the pitch to score?", "Verona", "Juventus", "Roma", "Parma"]],
  "baggio": [[0, "What happened to Roberto Baggio in the 1994 World Cup final?", "He missed the last penalty", "He was sent off", "He scored an own goal", "He was injured early on"],
    [2, "What was Roberto Baggio’s nickname?", "The Divine Ponytail", "The Little Prince", "The Golden Boy", "The Eighth King"]],
  "bergkamp": [[0, "Against which team did Dennis Bergkamp score his last-minute winner in 1998?", "Argentina", "Brazil", "Croatia", "Mexico"],
    [3, "What was Dennis Bergkamp afraid of?", "Flying", "Heights", "Boats", "Thunderstorms"]],
  "shearer": [[0, "How many Premier League goals did Alan Shearer score, the record?", "260", "208", "234", "286"],
    [1, "With which club did Alan Shearer win the Premier League?", "Blackburn Rovers", "Newcastle United", "Southampton", "Manchester United"],
    [3, "How much did Newcastle pay for Alan Shearer, a world record?", "£15 million", "£8 million", "£11 million", "£20 million"]],
  "figo": [[1, "What was thrown at Luís Figo when he went back to Barcelona?", "A pig’s head", "A dead fish", "A bag of flour", "A bull’s horn"],
    [2, "Luís Figo was the first of which group of players?", "The Galácticos", "The Invincibles", "The Dream Team", "The Busby Babes"]],
  "ronaldo-r9": [[1, "How old was Ronaldo when he became the youngest Ballon d’Or winner?", "21", "19", "20", "23"],
    [0, "Which injuries did Ronaldo come back from before the 2002 World Cup?", "Knee", "Ankle", "Back", "Foot"]],
  "raul": [[0, "How many games did Raúl play for Real Madrid?", "741", "541", "641", "841"],
    [3, "What did Spain win two years after Raúl last played for them?", "Euro 2008", "The 2006 World Cup", "The 2010 World Cup", "Euro 2012"]],
  "henry": [[1, "How many times was Thierry Henry the Premier League’s top scorer?", "Four", "Two", "Three", "Five"],
    [2, "What is Arsenal’s unbeaten team of 2003–04, with Thierry Henry, called?", "The Invincibles", "The Untouchables", "The Immortals", "The Galácticos"]],
  "drogba": [[0, "In which minute did Didier Drogba equalise in the 2012 Champions League final?", "88th", "71st", "79th", "93rd"],
    [3, "What did Didier Drogba go on television to ask for in 2005?", "An end to a civil war", "Money for flood victims", "New elections", "A new national stadium"]],
  "etoo": [[0, "With which two clubs did Samuel Eto’o win the treble?", "Barcelona and Inter Milan", "Barcelona and Real Madrid", "Barcelona and Chelsea", "Inter Milan and Chelsea"],
    [3, "How many Africa Cup of Nations goals did Samuel Eto’o score, the record?", "18", "12", "15", "21"]],
  "ibrahimovic": [[0, "Against which team did Zlatan Ibrahimović score his long-range overhead kick?", "England", "Italy", "Denmark", "France"],
    [2, "Which trophy did Zlatan Ibrahimović never win?", "The Champions League", "The Europa League", "La Liga", "Serie A"]],
  "villa": [[1, "How many of Spain’s eight goals at the 2010 World Cup did David Villa score?", "Five", "Three", "Four", "Six"],
    [3, "What does David Villa’s nickname, “El Guaje”, mean?", "The Kid", "The Fox", "The Bull", "The Wizard"]],
  "robben": [[1, "In which year did Arjen Robben score the winning goal in the Champions League final?", "2013", "2010", "2012", "2014"],
    [3, "Which club did Arjen Robben come out of retirement to play for?", "Groningen", "PSV", "Ajax", "Bayern Munich"]],
  "torres": [[0, "Which team did Fernando Torres’s goal beat in the Euro 2008 final?", "Germany", "Italy", "Russia", "The Netherlands"],
    [1, "Which award did Fernando Torres win at Euro 2012?", "The Golden Boot", "Player of the Tournament", "Young Player of the Tournament", "Man of the match in the final"]],
  "cristiano-ronaldo": [[2, "For how many different clubs has Cristiano Ronaldo scored 100 goals?", "Four", "Two", "Three", "Five"],
    [3, "In which year did Cristiano Ronaldo retire from playing for Portugal?", "2026", "2022", "2024", "2025"]],
  "rooney": [[1, "In which competition did Wayne Rooney score a hat-trick on his Manchester United debut?", "The Champions League", "The Premier League", "The FA Cup", "The League Cup"],
    [3, "Who passed Wayne Rooney as England’s record scorer?", "Harry Kane", "Raheem Sterling", "Marcus Rashford", "Jamie Vardy"]],
  "suarez": [[2, "Against which team did Luis Suárez stop a goal with his hand at the 2010 World Cup?", "Ghana", "South Korea", "Germany", "The Netherlands"],
    [3, "Whom did Luis Suárez bite at the 2014 World Cup?", "Giorgio Chiellini", "Leonardo Bonucci", "Andrea Barzagli", "Mario Balotelli"]],
  "messi": [[1, "How far did Lionel Messi captain Argentina at the 2026 World Cup?", "The final", "The semi-finals", "The quarter-finals", "The last 16"],
    [3, "How many team trophies has Lionel Messi won, more than any other player?", "47", "35", "41", "53"]],
  "benzema": [[2, "Which club did Karim Benzema knock out of the 2022 Champions League with a hat-trick in 17 minutes?", "Paris Saint-Germain", "Manchester City", "Liverpool", "Bayern Munich"],
    [3, "Who made up the “BBC” attack with Karim Benzema and Cristiano Ronaldo?", "Gareth Bale", "David Beckham", "Jude Bellingham", "Brahim Díaz"]],
  "aguero": [[0, "Against which club did Sergio Agüero score his title-winning goal in 2012?", "Queens Park Rangers", "Manchester United", "Sunderland", "Newcastle United"],
    [3, "Why did Sergio Agüero retire at 33?", "A heart problem", "A knee injury", "A back injury", "A head injury"]],
  "lewandowski": [[0, "Against which club did Robert Lewandowski score five goals in nine minutes?", "Wolfsburg", "Borussia Dortmund", "Schalke 04", "Hamburg"],
    [2, "Why didn’t Robert Lewandowski win the 2020 Ballon d’Or?", "It was cancelled", "He came second to Messi", "He missed half the season injured", "He came second to Ronaldo"]],
  "bale": [[0, "In which final did Gareth Bale score an overhead kick?", "The 2018 Champions League final", "The 2014 Champions League final", "The 2014 Copa del Rey final", "The 2022 MLS Cup final"],
    [3, "What position did Gareth Bale play when he started out?", "Left-back", "Right-back", "Striker", "Centre-back"]],
  "hazard": [[2, "With which club did Eden Hazard win the league and cup double at 20?", "Lille", "Lyon", "Monaco", "Marseille"],
    [3, "At what age did Eden Hazard retire?", "32", "30", "34", "36"]],
  "neymar": [[1, "How much did Paris Saint-Germain pay for Neymar, the world record?", "€222 million", "€180 million", "€200 million", "€250 million"],
    [2, "Who was the “S” in Barcelona’s “MSN” attack with Neymar?", "Luis Suárez", "Alexis Sánchez", "David Silva", "Sergi Roberto"]],
  "salah": [[1, "How many times has Mohamed Salah won the Premier League Golden Boot?", "Four", "Two", "Three", "Five"],
    [3, "How has Mohamed Salah done in Africa Cup of Nations finals?", "He lost two", "He won one", "He won one and lost one", "He never reached one"]],
};

const any = (list) => list[Math.floor(Math.random() * list.length)];
const four = (right, wrong) => shuffle([{ ...right, right: true }, ...shuffle(wrong).slice(0, 3)]);
const inOrder = (right, step, least) => { // four numbers evenly apart, with the right one in any place among them
  const start = Math.max(right - Math.floor(Math.random() * 4) * step, least + (right - least) % step);
  return [0, 1, 2, 3].map((i) => ({ label: String(start + i * step), right: start + i * step === right }));
};
const land = (country) => `${/^(Netherlands|Czech Republic|Soviet Union)$/.test(country) ? "the " : ""}${country}`;
const trophy = (name) => `${/^(La Liga|Serie A|Olympic gold)$/.test(name) ? "" : "the "}${name}`;
// Trophies won at least twice, as [name, how many]. A list that isn't one trophy, such as titles with one club, is left out.
const often = (p) => p.won.map((w) => { const at = w.lastIndexOf(" "); return [w.slice(0, at), +w.slice(at + 1)]; }).filter(([name, n]) => n > 1 && !name.startsWith("League titles"));

const MAKE = {
  club(p) {
    const all = career(p), more = `In order: ${all.join(", ")}`, option = (c) => ({ label: c, club: c });
    if (all.length > 3) return { text: `Which of these clubs did ${p.name} play for first?`, answer: all[0], more, options: four(option(all[0]), all.slice(1).map(option)) };
    const right = any(all.filter((c) => c !== p.club));
    return { text: `Which of these clubs did ${p.name} play for?`, answer: right, more, options: four(option(right), CLUBS.filter((c) => !all.includes(c)).map(option)) };
  },
  trophy(p) {
    const [name, n] = any(often(p));
    return { text: p.active ? `How many times has ${p.name} won ${trophy(name)}?` : `How many times did ${p.name} win ${trophy(name)}?`, answer: String(n), options: inOrder(n, 1, 1) };
  },
  country(p) {
    const [games, goals] = p.caps, scorer = goals >= 20, n = scorer ? goals : games, what = scorer ? "goals" : "games";
    return { text: p.active ? `How many ${what} has ${p.name} ${scorer ? "scored" : "played"} for ${land(p.country)}?` : `How many ${what} did ${p.name} ${scorer ? "score" : "play"} for ${land(p.country)}?`,
      answer: String(n), more: scorer ? `${goals} goals in ${games} games` : "", options: inOrder(n, Math.max(4, Math.round(n * .13)), 1) };
  },
};

/** The questions about one player, always the same ones and in the same order. */
export function dailyQuestions(id) {
  const p = Object.values(LEGENDS).flat().find((x) => x.id === id), kinds = [];
  if (career(p).length > 1) kinds.push("club");
  if (often(p).length) kinds.push("trophy");
  if (p.caps) kinds.push("country");
  const set = [
    ...(FACTS[id] || []).map(([line, text, right, ...wrong]) => ({ id: `daily:fact-${line}:${id}`, make: () => ({ text, answer: right, more: p.know[line].replace(/\.$/, ""), options: four({ label: right }, wrong.map((label) => ({ label }))), player: id }) })),
    ...kinds.map((kind) => ({ id: `daily:${kind}:${id}`, make: () => ({ ...MAKE[kind](p), player: id }) })),
  ];
  for (const q of set) { q.kind = "daily"; q.set = set; }
  return set;
}
