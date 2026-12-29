// Formations in Learn: the popular ones by how many play at the back, with a diagram, strengths, weaknesses and who used each.
// spots draws the diagram: "role x y", with the pitch 100 wide and 126 long, our goal at the bottom. numbers are
// the usual shirt numbers, in the same order. key is the role shown in lime.
// attack and defend are the shape with and without the ball: [its name, or "" if it stays the same, what happens, where each player goes].
// They are the usual ones; teams differ. good and bad are [point, why], and the why is left out when it is obvious. used is [team, when or who, what happened]; a badge
// or flag shows if badges.js or FLAGS has the team. Teams change shape during games, so these are the shapes they are best known for.
// Checked on 29 December 2026 against the Premier League's and Coaches' Voice's tactics guides, FourFourTwo, UEFA and Wikipedia.
export const FLAGS = { Spain: "es", Netherlands: "nl", Argentina: "ar", "West Germany": "de", Brazil: "br", France: "fr", England: "gb-eng", Italy: "it", Croatia: "hr", Greece: "gr", Australia: "au", Uruguay: "uy" };

const BACK4 = "GK 50 116,LB 13 90,CB 37 96,CB 63 96,RB 87 90";
const BACK3 = "GK 50 116,CB 24 95,CB 50 98,CB 76 95";

export const FORMATIONS = {
  "Four at the Back": [
    { id: "433", name: "4-3-3", known: "The Attacking Classic", spots: BACK4 + ",CDM 50 75,CM 27 60,CM 73 60,LW 15 28,ST 50 18,RW 85 28", numbers: "1 3 5 4 2 6 10 8 11 9 7", key: "CDM",
      about: "Four defenders, three central midfielders, and a striker with a winger on each side.",
      attack: ["2-3-5", "The full-backs move up beside the holding midfielder. The other two midfielders join the attack, so five players stretch the defence.", "50 112,22 62,36 84,64 84,78 62,50 64,32 35,68 35,10 24,50 18,90 24"],
      defend: ["4-1-4-1", "The wingers drop back level with the midfield, and the holding midfielder guards the space behind them.", "50 116,14 92,37 96,63 96,86 92,50 79,36 64,64 64,12 64,50 40,88 64"],
      good: [
        ["Pressing high up the pitch", "Three forwards can close down a whole back four, so the other team struggles to pass out."],
        ["Keeping the ball", "The players naturally form triangles, so whoever has the ball usually has two easy passes."],
        ["Beating a two-man midfield", "It has a spare player in the middle against a 4-4-2."],
        ["Attacking down the wings"],
      ],
      bad: [
        ["Space behind the wingers", "If they stay high, the full-backs can be left two against one."],
        ["The striker can get isolated", "There is nobody close by if the wingers stay wide."],
      ],
      star: ["Holding midfielder", "Sits in front of the defence on their own, stops counter-attacks and starts the passing. Sergio Busquets and Claude Makélélé are the famous examples."],
      used: [
        ["Barcelona", "Pep Guardiola, 2008–12", "Two Champions Leagues, with Busquets behind Xavi and Iniesta."],
        ["Liverpool", "Jürgen Klopp, 2015–24", "Won the Champions League and Premier League with Salah, Firmino and Mané up front."],
        ["Chelsea", "José Mourinho, 2004–05", "Won the league letting in only 15 goals. Three in midfield outnumbered teams using a 4-4-2."],
        ["Ajax", "Rinus Michels and Ștefan Kovács, 1970s", "Three European Cups in a row with Johan Cruyff."],
        ["Netherlands", "Rinus Michels, 1974", "World Cup runners-up, famous for Total Football, where players kept swapping positions."],
      ],
      know: ["Many wingers now play on the “wrong” side, such as a left-footer on the right, so they can cut inside and shoot. The full-back runs outside them.", "Without the ball it often becomes a 4-5-1 or 4-1-4-1, as the wingers drop back."] },
    { id: "4231", name: "4-2-3-1", known: "The Modern Favourite", spots: BACK4 + ",CDM 35 73,CDM 65 73,LW 15 42,CAM 50 45,RW 85 42,ST 50 19", numbers: "1 3 5 4 2 6 8 11 10 7 9", key: "CAM",
      about: "Two midfielders protect the defence, and a number 10 plays between them and the striker, with a winger on each side.",
      attack: ["3-2-5", "One full-back goes forward like a winger while the other stays back to make a three. The winger on the attacking side moves inside.", "50 112,10 28,28 84,52 86,76 82,38 62,62 62,30 35,70 35,90 26,50 17"],
      defend: ["4-4-2", "The number 10 steps up beside the striker to press, and the wingers drop into a line of four.", "50 116,14 92,37 96,63 96,86 92,37 75,63 75,13 71,36 48,87 71,64 46"],
      good: [
        ["Safe but still attacking", "The two holding midfielders cover, so both full-backs can go forward."],
        ["A creator in the best place", "The number 10 stands between the other team’s midfield and defence, where it isn’t clear who should mark them."],
        ["Hard to play through", "The players stand on four different lines, so one pass rarely gets past many of them."],
        ["Easy to change during a game", "The number 10 can step up to make a 4-4-2, or drop back to make a 4-3-3."],
      ],
      bad: [
        ["The striker can get isolated"],
        ["It needs hard-working wingers", "If they don’t track back, the full-backs are left alone."],
        ["The middle can be outnumbered", "If the number 10 doesn’t help defend, two midfielders face three."],
      ],
      star: ["Number 10", "Links the midfield to the striker and makes most of the chances. Thomas Müller, Mesut Özil and Kevin De Bruyne have all played there."],
      used: [
        ["Spain", "Luis de la Fuente, 2026", "Started the World Cup final in it and beat Argentina 1–0."],
        ["Bayern Munich", "Jupp Heynckes, 2012–13", "Won the league, German Cup and Champions League in one season."],
        ["Barcelona", "Hansi Flick, since 2024", "La Liga in 2024–25 and 2025–26, moving away from the club’s usual 4-3-3."],
        ["Liverpool", "Rafael Benítez, 2007–09", "Steven Gerrard played just behind Fernando Torres."],
        ["England", "Thomas Tuchel, 2026", "Third at the World Cup, attacking in more of a 2-3-5."],
      ],
      know: ["The two holding midfielders are called a double pivot. Usually one wins the ball and the other passes it.", "It was the most used formation in the Premier League in 2024–25.", "It grew out of the 4-4-2: one striker dropped back to become the number 10."] },
    { id: "442", name: "4-4-2", known: "The Traditional One", spots: BACK4 + ",LM 13 57,CM 37 62,CM 63 62,RM 87 57,ST 36 22,ST 64 22", numbers: "1 3 5 4 2 11 6 8 7 10 9", key: "CM",
      about: "Two straight lines of four, with two strikers in front.",
      attack: ["4-2-4", "The wide midfielders push up level with the strikers, and the full-backs move up behind them.", "50 112,16 70,37 82,63 82,84 70,11 26,37 56,63 56,89 26,37 19,63 19"],
      defend: ["", "The two lines of four just move closer together and drop back. This is the shape it is best at.", "50 116,14 92,37 96,63 96,86 92,13 71,37 75,63 75,87 71,38 48,62 48"],
      good: [
        ["Solid and simple", "Everyone has a clear job, and the two lines of four cover the whole width of the pitch."],
        ["Two strikers together", "They keep both centre-backs busy, so neither is free to help out."],
        ["Counter-attacking", "Two players are already up front when the ball is won."],
        ["Protecting the wings", "Each side has a full-back and a wide midfielder."],
      ],
      bad: [
        ["Outnumbered in the middle", "Two central midfielders face three against a 4-3-3 or 4-2-3-1. This is the main reason big teams moved away from it."],
        ["One pass can beat a whole line", "The four midfielders stand level with each other."],
      ],
      star: ["Central midfielders", "Only two of them, so they must defend, attack and cover a lot of ground. Roy Keane and N’Golo Kanté were perfect for it."],
      used: [
        ["AC Milan", "Arrigo Sacchi, 1987–91", "European Cups in 1989 and 1990, with the two lines very close together and pressing as one."],
        ["Manchester United", "Sir Alex Ferguson, 1998–99", "Won the Treble with Beckham and Giggs out wide."],
        ["Leicester City", "Claudio Ranieri, 2015–16", "Shock champions, using it in 35 of 38 league games."],
        ["Atlético Madrid", "Diego Simeone, 2013–14", "Won La Liga by defending deep and close together."],
        ["Argentina", "Lionel Scaloni, 2026", "Started the World Cup final in it and lost to Spain."],
      ],
      know: ["It was the most common formation in the 1990s and early 2000s.", "Plenty of teams still defend in a 4-4-2 even when they attack in something else, because it covers the pitch so evenly."] },
    { id: "442d", name: "4-4-2 Diamond", known: "Also Called 4-1-2-1-2", spots: BACK4 + ",CDM 50 78,CM 26 62,CM 74 62,CAM 50 46,ST 34 21,ST 66 21", numbers: "1 3 5 4 2 6 8 7 10 11 9", key: "CAM",
      about: "A 4-4-2 with the midfield in a diamond: one holding, two in the middle and a number 10. There are no wingers.",
      attack: ["2-3-5", "The full-backs go very high because nobody else plays out wide. The number 10 joins the strikers.", "50 112,10 32,36 84,64 84,90 32,50 68,28 58,72 58,50 38,34 19,66 19"],
      defend: ["", "The diamond gets narrower and slides across to whichever side the ball is on.", "50 116,14 92,37 96,63 96,86 92,50 80,28 71,72 71,50 60,36 44,64 44"],
      good: [
        ["Controlling the middle", "Four central midfielders outnumber almost every other formation there."],
        ["Two strikers and a number 10", "The other team’s centre-backs have no spare player."],
        ["Winning the ball back quickly", "There are always players close by in the middle."],
      ],
      bad: [
        ["No natural width", "Only the full-backs play out wide, so they have to run the whole side."],
        ["Weak against quick switches", "The midfield is narrow, so a long pass to the other side finds space."],
      ],
      star: ["Number 10", "The tip of the diamond, who feeds both strikers. Kaká, Isco and Rui Costa all played there."],
      used: [
        ["AC Milan", "Carlo Ancelotti, 2002–06", "Won the 2003 Champions League with Andrea Pirlo passing from the bottom of the diamond."],
        ["Real Madrid", "Zinedine Zidane, 2017", "Won the Champions League final 4–1 with Isco behind Ronaldo and Benzema."],
        ["Juventus", "Massimiliano Allegri, 2014–15", "Won Serie A and reached the Champions League final."],
        ["Liverpool", "Brendan Rodgers, 2013–14", "Finished second, often with Sterling behind Suárez and Sturridge."],
      ],
      know: ["Ancelotti chose it to fit his best passers into one team. Pirlo moved back from attacking midfield, and it made his career."] },
    { id: "4411", name: "4-4-1-1", known: "One Striker Drops Off", spots: BACK4 + ",LM 13 59,CM 37 64,CM 63 64,RM 87 59,SS 50 39,ST 50 18", numbers: "1 3 5 4 2 11 6 8 7 10 9", key: "SS",
      about: "A 4-4-2 where one striker plays deeper, behind the other.",
      attack: ["4-2-3-1", "The wide midfielders push up level with the second striker.", "50 112,16 70,37 82,63 82,84 70,12 32,36 58,64 58,88 32,50 36,50 17"],
      defend: ["", "The second striker drops back to help the midfield, and the other one waits for a counter-attack.", "50 116,14 92,37 96,63 96,86 92,13 71,37 75,63 75,87 71,50 58,50 38"],
      good: [
        ["Keeps the solid lines of a 4-4-2", "The deeper striker can also help the midfield, so it is less outnumbered."],
        ["Awkward to mark", "If a centre-back follows the deeper striker, a gap opens for the other one."],
        ["Counter-attacking", "The deeper striker gets the ball first and the other runs in behind."],
      ],
      bad: [
        ["Few players attack", "The top striker can end up alone."],
        ["It often means sitting deep"],
      ],
      star: ["Second striker", "Half striker, half midfielder. Dennis Bergkamp and Francesco Totti are two of the best known."],
      used: [
        ["Italy", "Marcello Lippi, 2006", "World Cup winners, often with Totti behind Luca Toni."],
        ["Arsenal", "Arsène Wenger, 2003–04", "The unbeaten Invincibles. A 4-4-2 on paper, but Bergkamp dropped off Thierry Henry."],
        ["Leicester City", "Claudio Ranieri, 2015–16", "How their 4-4-2 looked without the ball, with Vardy waiting to run."],
      ],
      know: ["The line between this, a 4-4-2 and a 4-2-3-1 is blurry. It depends how deep the second striker plays and how high the wide players are."] },
    { id: "4141", name: "4-1-4-1", known: "One Player as the Shield", spots: BACK4 + ",CDM 50 78,LM 13 53,CM 37 57,CM 63 57,RM 87 53,ST 50 21", numbers: "1 3 5 4 2 6 11 10 8 7 9", key: "CDM",
      about: "One holding midfielder sits between a line of four defenders and a line of four midfielders.",
      attack: ["4-3-3", "The wide midfielders become wingers, and the two central midfielders move up to support.", "50 112,16 70,37 82,63 82,84 70,50 64,12 26,29 48,71 48,88 26,50 18"],
      defend: ["", "It is mostly a defending shape already, so everyone just drops back and closes the gaps.", "50 116,14 92,37 96,63 96,86 92,50 80,12 65,36 64,64 64,88 65,50 40"],
      good: [
        ["Closes the most dangerous space", "The holding midfielder stands exactly where a number 10 wants the ball."],
        ["Strong in the middle and out wide"],
        ["Changes easily into a 4-3-3", "The wide midfielders just move forward."],
      ],
      bad: [
        ["The striker can get isolated", "Help has a long way to run."],
        ["A lot rests on one player", "If the holding midfielder is pulled away, the middle opens up."],
      ],
      star: ["Holding midfielder", "Must read danger early and rarely leave the middle. Rodri and Casemiro are good examples."],
      used: [
        ["Croatia", "Zlatko Dalić, 2018", "Started the World Cup final in it, with Mario Mandžukić up front."],
        ["Manchester City", "Pep Guardiola", "Used it when there was no usual striker, with a midfielder such as Foden or Gündoğan up front."],
        ["Liverpool", "Jürgen Klopp", "Attacked in a 4-3-3 but often defended like this."],
        ["Real Madrid", "Carlo Ancelotti", "Another 4-3-3 that turned into this without the ball."],
      ],
      know: ["You will see this more when a team is defending than when it is attacking."] },
    { id: "451", name: "4-5-1", known: "Pack the Midfield", spots: BACK4 + ",LM 11 57,CM 31 63,CM 50 65,CM 69 63,RM 89 57,ST 50 22", numbers: "1 3 5 4 2 11 10 6 8 7 9", key: "ST",
      about: "Five across the midfield and one striker. It is mainly a defensive shape.",
      attack: ["4-3-3", "The wide midfielders run forward to join the striker as soon as the ball is won.", "50 112,16 70,37 82,63 82,84 70,12 26,29 48,50 62,71 48,88 26,50 18"],
      defend: ["", "It is a defending shape already. The five midfielders drop back in front of the defence.", "50 116,14 92,37 96,63 96,86 92,10 70,30 74,50 76,70 74,90 70,50 46"],
      good: [
        ["Very hard to pass through", "Five midfielders leave few gaps."],
        ["Holding on to a lead"],
        ["Doubling up on wingers", "The wide midfielders help the full-backs."],
      ],
      bad: [
        ["The striker is on their own"],
        ["Hard to keep the ball", "The midfielders stand in a flat line, so there are few forward passes."],
      ],
      star: ["Striker", "Has to hold the ball alone until help arrives, or be quick enough to score without it. Thierry Henry could do that."],
      used: [
        ["Arsenal", "Arsène Wenger, 2005–06", "Reached the Champions League final with Henry alone up front, with ten clean sheets in a row."],
        ["Napoli", "Gennaro Gattuso, 2019–20", "Won the Italian Cup with it."],
        ["Newcastle United", "Eddie Howe", "How they often defended, with the wingers helping the full-backs."],
      ],
      know: ["It is a close relative of the 4-3-3. The difference is mostly how high the wide players stand."] },
    { id: "4321", name: "4-3-2-1", known: "The Christmas Tree", spots: BACK4 + ",CM 25 66,CDM 50 71,CM 75 66,CAM 33 43,CAM 67 43,ST 50 19", numbers: "1 3 5 4 2 8 6 7 11 10 9", key: "CAM",
      about: "It gets narrower towards the front, like a Christmas tree: three midfielders, two number 10s, then one striker.",
      attack: ["2-3-5", "The full-backs run high to give width, and both number 10s play just behind the striker.", "50 112,10 28,36 84,64 84,90 28,26 60,50 66,74 60,32 37,68 37,50 18"],
      defend: ["", "It keeps the tree shape but drops back. The three midfielders have to slide across to cover the sides.", "50 116,14 92,37 96,63 96,86 92,27 73,50 76,73 73,35 55,65 55,50 38"],
      good: [
        ["Room for two number 10s", "Both play in the gap in front of the defence, and it is hard to mark two there."],
        ["Strong in the middle", "Five midfielders play there, so it is good for keeping the ball."],
        ["Safe against central counter-attacks"],
      ],
      bad: [
        ["No width", "Only the full-backs play out wide."],
        ["The sides are easy to attack", "The outer midfielders have to run out to help."],
      ],
      star: ["The two number 10s", "They create nearly everything. Kaká and Clarence Seedorf did it for Milan."],
      used: [
        ["AC Milan", "Carlo Ancelotti, 2006–07", "Won the Champions League with Kaká and Seedorf behind one striker."],
        ["Paris Saint-Germain", "Christophe Galtier, 2022–23", "A way to fit in Messi, Neymar and Mbappé."],
        ["Juventus", "Maurizio Sarri, 2019–20", "Used at times in a title-winning season, with Ronaldo up front."],
        ["England", "Terry Venables, 1994", "Made the “Christmas tree” name well known in Britain."],
      ],
      know: ["Ancelotti wrote a coaching book called My Christmas Tree."] },
    { id: "4222", name: "4-2-2-2", known: "The Magic Box", spots: BACK4 + ",CDM 35 73,CDM 65 73,CAM 24 46,CAM 76 46,ST 38 20,ST 62 20", numbers: "1 3 5 4 2 6 8 10 7 11 9", key: "CAM",
      about: "Two holding midfielders, two number 10s and two strikers. The four midfielders make a box.",
      attack: ["2-4-2-2", "The full-backs move up level with the holding midfielders to give the width.", "50 112,11 53,36 84,64 84,89 53,36 61,64 61,26 37,74 37,37 18,63 18"],
      defend: ["4-4-2", "The number 10s drop back and out wide to make a line of four.", "50 116,14 92,37 96,63 96,86 92,37 75,63 75,13 71,87 71,38 48,62 48"],
      good: [
        ["Pressing and winning the ball high", "Four attackers are close together, so they can trap the other team in the middle."],
        ["Fast attacks through the middle", "Once the ball is won, four players are already near goal."],
        ["Both full-backs can attack", "The two holding midfielders cover for them."],
      ],
      bad: [
        ["Little width", "A quick pass to the far side can find a lot of space."],
        ["Harder to keep the ball for long", "Players often stand in line with each other, blocking passes."],
      ],
      star: ["The two number 10s", "They start wide of the strikers, move inside, and lead the press."],
      used: [
        ["RB Leipzig", "Ralph Hasenhüttl, 2016–17", "Second in their first Bundesliga season, with very aggressive pressing."],
        ["France", "Michel Hidalgo, 1984", "Won the Euros. Their midfield of Platini, Giresse, Tigana and Fernández was called the Magic Square."],
        ["Brazil", "Telê Santana, 1982", "Zico, Sócrates and Falcão. Often called the best team not to win a World Cup."],
        ["Real Madrid", "Manuel Pellegrini, 2009–10", "Finished second with 96 points."],
      ],
      know: ["It is the style most linked to the Red Bull clubs and to the coach Ralf Rangnick."] },
    { id: "424", name: "4-2-4", known: "All-Out Attack", spots: BACK4 + ",CM 36 63,CM 64 63,LW 13 27,ST 37 20,ST 63 20,RW 87 27", numbers: "1 3 5 4 2 6 8 11 10 9 7", key: "CM",
      about: "Four attackers in a line, and only two midfielders.",
      attack: ["", "It is an attacking shape already. The wingers stay wide and high to stretch the defence.", "50 112,16 70,37 82,63 82,84 70,36 56,64 56,10 25,37 18,63 18,90 25"],
      defend: ["4-4-2", "The wingers drop back beside the two midfielders. If they don’t, the middle is wide open.", "50 116,14 92,37 96,63 96,86 92,37 75,63 75,13 71,38 48,62 48,87 71"],
      good: [
        ["Lots of players up front", "Every defender in a back four has someone to mark, with nobody spare."],
        ["Pressing from the front", "Four players can press a back four one against one."],
        ["Stretching the defence", "Both wingers stay wide, which leaves gaps in the middle."],
      ],
      bad: [
        ["Only two in midfield", "They are easily outnumbered, and there is a big gap if the ball is lost."],
        ["Open to counter-attacks"],
      ],
      star: ["Central midfielders", "Two of them do the work of three, so they need energy and good passing."],
      used: [
        ["Brazil", "Mário Zagallo, 1970", "World Cup winners with Pelé, Jairzinho, Tostão and Rivellino. Some see that team as an early 4-2-3-1."],
        ["Celtic", "Jock Stein, 1966–67", "The first British club to win the European Cup."],
        ["Liverpool", "Arne Slot, 2024–25", "Champions. They often attacked and pressed like this early in his time there."],
        ["Brighton", "Roberto De Zerbi, 2022–24", "Invited teams to press, then played quickly through to four attackers."],
      ],
      know: ["It was the first formation to be described with numbers.", "Teams often switch to it late in a game when they need a goal."] },
    { id: "460", name: "4-6-0", known: "No Real Striker", spots: BACK4 + ",CDM 50 76,CM 28 65,CM 72 65,LW 18 40,F9 50 31,RW 82 40", numbers: "1 3 5 4 2 6 10 8 11 9 7", key: "F9",
      about: "A midfielder or number 10 plays where the striker would be. That player is called a false nine.",
      attack: ["4-3-3", "The wide players run in behind the defence while the false nine stays deeper than them.", "50 112,16 70,37 82,63 82,84 70,50 63,30 50,70 50,22 20,50 34,78 20"],
      defend: ["4-5-1", "The wide players drop into the midfield, leaving the false nine up front.", "50 116,14 92,37 96,63 96,86 92,50 76,30 74,70 74,10 70,50 46,90 70"],
      good: [
        ["Confusing for centre-backs", "If they follow the false nine, they leave a gap. If they stay, the false nine is free."],
        ["Keeping the ball", "There is an extra player in midfield."],
      ],
      bad: [
        ["Nobody in the box", "Crosses are usually wasted unless midfielders run in."],
        ["It needs very clever players", "Someone has to keep running in behind, or it goes nowhere."],
      ],
      star: ["False nine", "Drops deep to get the ball and pulls defenders out. Francesco Totti, Cesc Fàbregas and Lionel Messi are the best known."],
      used: [
        ["Spain", "Vicente del Bosque, 2012", "Won the Euros final 4–0 against Italy with Fàbregas as the false nine."],
        ["Roma", "Luciano Spalletti, from 2005–06", "Short of strikers, he moved Totti up front. It worked so well that he kept it."],
        ["Manchester United", "Sir Alex Ferguson, 2007–08", "Won the league and Champions League with Ronaldo, Rooney and Tevez swapping places."],
      ],
      know: ["Messi played as a false nine for Guardiola’s Barcelona, but in a 4-3-3 with a forward on each side."] },
  ],
  "Three at the Back": [
    { id: "343", name: "3-4-3", known: "Width and Three Forwards", spots: BACK3 + ",LWB 10 60,CM 37 66,CM 63 66,RWB 90 60,LW 20 27,ST 50 18,RW 80 27", numbers: "1 6 5 4 3 10 8 2 11 9 7", key: "LWB RWB",
      about: "Three centre-backs, a wing-back on each side, two central midfielders and three forwards.",
      attack: ["3-2-5", "The wing-backs go all the way up, and the wide forwards move inside to make room for them.", "50 112,24 82,50 85,76 82,9 28,37 60,63 60,91 28,30 33,50 17,70 33"],
      defend: ["5-4-1", "The wing-backs drop into the defence, and the wide forwards drop into midfield.", "50 116,28 95,50 98,72 95,8 86,38 73,62 73,92 86,14 66,50 42,86 66"],
      good: [
        ["Five players can attack", "The wing-backs join the three forwards, one more than a back four can mark."],
        ["Safe behind them", "Three centre-backs and two midfielders stay back."],
        ["Two against one out wide", "The winger and wing-back team up on the full-back."],
      ],
      bad: [
        ["Space behind the wing-backs", "Three centre-backs can’t cover the whole width of the pitch."],
        ["Only two in central midfield"],
      ],
      star: ["Wing-backs", "Defender and winger in one, so they run more than most. Marcos Alonso, Victor Moses and Reece James did it for Chelsea."],
      used: [
        ["Chelsea", "Antonio Conte, 2016–17", "Changed to it while losing at Arsenal, then won 13 league games in a row and the title."],
        ["Chelsea", "Thomas Tuchel, 2020–21", "Won the Champions League with very few goals let in."],
        ["Arsenal", "Mikel Arteta, 2019–20", "Won the FA Cup in his first season."],
        ["Ajax", "Louis van Gaal, 1994–95", "Won the Champions League. Their midfield four was a diamond, not a line."],
        ["Barcelona", "Johan Cruyff, 1988–96", "Also used the diamond version, with Guardiola at the bottom of it."],
      ],
      know: ["Without the ball the wing-backs drop back, making a 5-4-1.", "The diamond version is very attacking, with no wing-backs at all."] },
    { id: "3421", name: "3-4-2-1", known: "Two Number 10s", spots: BACK3 + ",LWB 10 58,CM 37 67,CM 63 67,RWB 90 58,CAM 32 38,CAM 68 38,ST 50 18", numbers: "1 6 5 4 3 8 7 2 11 10 9", key: "CAM",
      about: "A 3-4-3 where the two wide forwards move inside and play as number 10s.",
      attack: ["3-2-5", "The wing-backs go all the way up, with the number 10s just inside them.", "50 112,24 82,50 85,76 82,9 28,37 60,63 60,91 28,31 34,69 34,50 17"],
      defend: ["5-4-1", "The wing-backs drop into the defence, and the number 10s move out to cover the sides of midfield.", "50 116,28 95,50 98,72 95,8 86,38 73,62 73,92 86,14 66,86 66,50 42"],
      good: [
        ["Four players in the middle", "The two number 10s join the two midfielders, so it can outnumber most midfields."],
        ["The wing-backs have the sides to themselves"],
        ["Quick counter-attacks", "Both number 10s are free to run at the defence."],
      ],
      bad: [
        ["It depends on the wing-backs", "If they are tired or not good enough, there is no width."],
        ["Two midfielders can be outnumbered", "This happens when the number 10s don’t get back."],
      ],
      star: ["The two number 10s", "They play between the lines, and score as well as create. Florian Wirtz and Eberechi Eze are good examples."],
      used: [
        ["Bayer Leverkusen", "Xabi Alonso, 2023–24", "Won their first Bundesliga title without losing a league game."],
        ["Crystal Palace", "Oliver Glasner, 2024–25", "Won the FA Cup, the club’s first major trophy."],
        ["Atalanta", "Gian Piero Gasperini, 2023–24", "Won the Europa League, marking players one against one all over the pitch."],
        ["Manchester United", "Ruben Amorim, 2024–25", "It doesn’t always work: they finished 15th."],
      ],
      know: ["Many people call this a 3-4-3, and the two do overlap. Look at whether the wide forwards stay wide or play inside."] },
    { id: "352", name: "3-5-2", known: "Strong Down the Middle", spots: BACK3 + ",LWB 10 58,CM 31 62,CDM 50 71,CM 69 62,RWB 90 58,ST 36 21,ST 64 21", numbers: "1 6 5 4 3 10 8 7 2 11 9", key: "LWB RWB",
      about: "Three centre-backs, a wing-back on each side, three central midfielders and two strikers.",
      attack: ["3-3-4", "Both wing-backs run up level with the strikers. Inter Milan did this a lot under Simone Inzaghi.", "50 112,24 82,50 85,76 82,9 28,28 50,50 60,72 50,91 28,37 18,63 18"],
      defend: ["5-3-2", "The wing-backs drop back to make a line of five.", "50 116,28 95,50 98,72 95,8 86,26 70,50 75,74 70,92 86,38 46,62 46"],
      good: [
        ["A spare centre-back", "Against two strikers, there are three defenders for two attackers."],
        ["Three midfielders and two strikers", "Most formations have to choose one or the other."],
        ["Easy to pass out from the back", "Two strikers can’t press three centre-backs."],
      ],
      bad: [
        ["Only one player on each side", "A winger and full-back together can double up on the wing-back."],
        ["It can turn into a back five", "If the wing-backs are pushed back, it is hard to get out."],
      ],
      star: ["Wing-backs", "The only width in the team, so they need to defend, run and cross."],
      used: [
        ["Argentina", "Carlos Bilardo, 1986", "World Cup winners. The extra midfielders helped to free Diego Maradona."],
        ["West Germany", "Franz Beckenbauer, 1990", "World Cup winners. Argentina also used it in that final."],
        ["Juventus", "Antonio Conte, 2011–14", "Three titles in a row, the last with a record 102 points."],
        ["Inter Milan", "Simone Inzaghi, 2021–25", "Serie A champions in 2023–24 and twice Champions League finalists."],
      ],
      know: ["It has long been popular in Italy.", "Moving one midfielder up behind the strikers makes it a 3-4-1-2."] },
    { id: "3241", name: "3-2-4-1", known: "The Box Midfield", spots: BACK3 + ",CDM 36 74,CDM 64 74,LW 11 38,CAM 36 46,CAM 64 46,RW 89 38,ST 50 18", numbers: "1 3 5 2 6 4 11 10 8 7 9", key: "CDM",
      about: "A shape for when a team has the ball. Four central midfielders make a box, with a winger on each side.",
      attack: ["", "This is the attacking shape. Teams line up in something else and move into it when they have the ball.", "50 112,24 80,50 83,76 80,36 60,64 60,10 26,33 37,67 37,90 26,50 17"],
      defend: ["4-4-2", "The number 4 drops from midfield back into the defence, and one number 10 joins the striker to press.", "50 116,14 92,37 96,86 92,37 75,63 96,13 71,36 48,63 75,87 71,64 46"],
      good: [
        ["Controls the middle", "Four central midfielders against the usual two or three."],
        ["Stops counter-attacks early", "Five players are already behind the ball, close together."],
        ["Gets wingers one against one", "The box pulls the other team inside, which leaves space out wide."],
      ],
      bad: [
        ["Hard to learn", "Players have to change position every time the ball is won or lost."],
        ["The centre-backs cover a lot of space", "There are no full-backs beside them."],
      ],
      star: ["The defender who steps up", "A defender moves into midfield when the team has the ball. John Stones did it beside Rodri."],
      used: [
        ["Manchester City", "Pep Guardiola, 2022–23", "Won the Treble with Stones stepping into midfield."],
        ["Arsenal", "Mikel Arteta, from 2022–23", "A full-back, first Oleksandr Zinchenko, moved into midfield."],
        ["Aston Villa", "Unai Emery", "Defend in a 4-4-2, then move into this with the ball."],
      ],
      know: ["Almost nobody defends like this. Most teams go back to a 4-4-2 or 4-3-3 when they lose the ball.", "It is very close to the WM from the 1920s."] },
  ],
  "Five at the Back": [
    { id: "532", name: "5-3-2", known: "Defend and Counter", spots: "GK 50 116,LWB 9 82,CB 28 94,CB 50 97,CB 72 94,RWB 91 82,CM 27 62,CM 50 66,CM 73 62,ST 36 23,ST 64 23", numbers: "1 3 6 5 4 2 10 8 7 11 9", key: "LWB RWB",
      about: "The same players as a 3-5-2, but the wing-backs start much deeper, in line with the defence.",
      attack: ["3-5-2", "The wing-backs move up level with the midfield, or higher.", "50 112,10 46,24 82,50 85,76 82,90 46,30 50,50 61,70 50,37 20,63 20"],
      defend: ["", "It is a defending shape already. The five defenders stay in line, with three midfielders just in front.", "50 116,8 86,28 95,50 98,72 95,92 86,26 70,50 75,74 70,38 46,62 46"],
      good: [
        ["Very hard to break down", "Three centre-backs guard the middle, with a player on each side."],
        ["Still dangerous", "Two strikers stay up for counter-attacks."],
        ["Good against crosses", "There are always three centre-backs in the box."],
      ],
      bad: [
        ["Gives up space out wide", "The three midfielders can’t cover the whole width."],
        ["Easy to get pinned back"],
      ],
      star: ["Wing-backs", "They decide how attacking the team is. Cafu and Roberto Carlos were so good that Brazil’s back five rarely looked defensive."],
      used: [
        ["Brazil", "Luiz Felipe Scolari, 2002", "World Cup winners. Also described as a 3-5-2, as Cafu and Roberto Carlos attacked so much."],
        ["Netherlands", "Louis van Gaal, 2014", "Beat Spain 5–1 and finished third at the World Cup, with Robben and Van Persie on the counter."],
        ["Inter Milan", "Helenio Herrera, 1960s", "European Cups in 1964 and 1965, with a sweeper behind the defence."],
      ],
      know: ["A sweeper is a spare defender behind the others who cleans up anything that gets through. Hardly anyone uses one now, because it plays attackers onside.", "Herrera’s defensive style is known as catenaccio, Italian for “door bolt”."] },
    { id: "541", name: "5-4-1", known: "Park the Bus", spots: "GK 50 116,LWB 9 84,CB 28 94,CB 50 97,CB 72 94,RWB 91 84,LM 14 60,CM 38 66,CM 62 66,RM 86 60,ST 50 26", numbers: "1 3 6 5 4 2 11 10 8 7 9", key: "CB",
      about: "Five defenders and four midfielders, with one striker left up front. The most defensive of the popular formations.",
      attack: ["3-4-3", "The wing-backs move up into midfield, and the wide midfielders join the striker.", "50 112,10 50,24 82,50 85,76 82,90 50,20 26,37 59,63 59,80 26,50 18"],
      defend: ["", "It is a defending shape already, so everyone stays behind the ball.", "50 116,8 86,28 95,50 98,72 95,92 86,14 66,38 73,62 73,86 66,50 42"],
      good: [
        ["Hardly any gaps", "Nine players defend in two lines across the whole pitch."],
        ["Lets a weaker team compete with a stronger one"],
        ["Holding on to a lead"],
      ],
      bad: [
        ["Very little attack", "The striker is usually alone."],
        ["The pressure keeps coming", "It is hard to keep the ball after winning it."],
      ],
      star: ["Centre-backs", "The middle one organises the defence and is free to cover the other two."],
      used: [
        ["Greece", "Otto Rehhagel, 2004", "Won the Euros as huge outsiders, with 1–0 wins in all three knockout games. They used a back five against some teams and a back four against others."],
        ["Australia", "World Cup 2026", "Beat Türkiye with it in the group stage."],
        ["Crystal Palace", "Oliver Glasner, 2024–25", "FA Cup winners. How their 3-4-2-1 looked when defending."],
      ],
      know: ["Most teams that use a 3-4-3 or 3-4-2-1 defend like this, so you see it far more often than it is listed."] },
  ],
  "Where It All Began": [
    { id: "wm", name: "WM", known: "3-2-2-3", spots: "GK 50 116,FB 16 92,CB 50 96,FB 84 92,HB 34 73,HB 66 73,IF 34 47,IF 66 47,LW 13 24,CF 50 18,RW 87 24", numbers: "1 3 5 2 6 4 10 8 11 9 7", key: "CB",
      about: "Named after the letters it makes on the pitch: the front five form a W and the back five an M.",
      attack: ["", "Players mostly kept their positions back then. The front five, the W, did the attacking.", "50 112,18 80,50 84,82 80,35 60,65 60,32 37,68 37,10 22,50 17,90 22"],
      defend: ["", "The back five, the M, did most of the defending, with the inside forwards dropping back to help.", "50 116,16 92,50 97,84 92,34 78,66 78,34 58,66 58,12 42,50 36,88 42"],
      good: [
        ["The first proper centre-back", "Before this, the middle player of that line was a midfielder."],
        ["A box in midfield", "Four players there gave good control, and still do today."],
      ],
      bad: [
        ["Everyone has one player to mark", "If one attacker drops deep, the defence is pulled apart. Hungary did this to England in 1953 and won 6–3."],
      ],
      star: ["Centre-back", "Moved back from midfield to mark the striker. Herbie Roberts did it for Arsenal."],
      used: [
        ["Arsenal", "Herbert Chapman, 1925–34", "Won the league in 1931 and 1933, and most English clubs copied it."],
      ],
      know: ["It was a reply to the 1925 offside change. Attackers then needed only two opponents between them and the goal instead of three, so goals shot up.", "Guardiola’s 3-2-4-1 at Manchester City is often compared to it."] },
    { id: "235", name: "2-3-5", known: "The Pyramid", spots: "GK 50 116,FB 32 95,FB 68 95,HB 18 70,CH 50 72,HB 82 70,LW 10 28,IF 30 34,CF 50 22,IF 70 34,RW 90 28", numbers: "1 3 2 6 5 4 11 10 9 8 7", key: "CH",
      about: "Two defenders, three half-backs and five forwards. The standard way to play from the 1890s to the 1920s.",
      attack: ["", "Players mostly kept their positions back then, with all five forwards in a line.", "50 112,33 82,67 82,20 56,50 60,80 56,9 24,30 32,50 17,70 32,91 24"],
      defend: ["", "The three half-backs dropped back to help the two defenders. The forwards mostly stayed up the pitch.", "50 116,33 96,67 96,16 80,50 80,84 80,11 42,32 56,50 38,68 56,89 42"],
      good: [
        ["Five attackers across the whole pitch"],
        ["Better balanced than what came before", "Early teams played with six or more forwards."],
      ],
      bad: [
        ["Only two defenders", "They were in trouble once the offside law changed in 1925."],
      ],
      star: ["Centre-half", "The middle half-back, who both attacked and defended."],
      used: [
        ["Preston North End", "1888–89", "Won the first ever league season unbeaten, and the FA Cup too. That made the shape popular."],
        ["Uruguay", "1924 and 1928", "Olympic champions both times."],
      ],
      know: ["Shirt numbers come from it, counting from the back. That is why a striker is still a number 9.", "It is back in a new form. Many teams attack with five players across the front, with full-backs moving into midfield. Tuchel’s England did it in 2026."] },
  ],
};

export const ROLES = { GK: "Goalkeeper", LB: "Left-back", RB: "Right-back", CB: "Centre-back", FB: "Full-back", LWB: "Left wing-back", RWB: "Right wing-back", CDM: "Holding midfielder", CM: "Central midfielder", CAM: "Number 10", LM: "Left midfielder", RM: "Right midfielder", LW: "Left winger", RW: "Right winger", SS: "Second striker", ST: "Striker", F9: "False nine", HB: "Half-back", CH: "Centre-half", IF: "Inside forward", CF: "Centre-forward" };

/** Where each player goes in a shape: "start", "attack" or "defend". */
export const places = (f, shape) => shape === "start" ? f.spots.split(",").map((s) => s.split(" ").slice(1)) : f[shape][2].split(",").map((s) => s.split(" "));
/** Slides the players of a drawn pitch into a shape. */
export function move(box, f, shape) {
  const to = places(f, shape);
  box.querySelectorAll(".man").forEach((m, i) => { m.style.transform = `translate(${to[i][0]}px,${to[i][1]}px)`; });
}

// The pitch with the players on it. The small one in the list has no numbers or letters. light says who is lime: roles, or places in spots.
const LINES = `<path fill="none" stroke="#bfe0cd" stroke-opacity=".38" stroke-width=".7" d="M3 3h94v120H3zM3 63h94M27 3v17h46V3M39 3v7h22V3M27 123v-17h46v17M39 123v-7h22v7M41 20a10.500 10.500 0 0 0 18 0M41 106a10.500 10.500 0 0 1 18 0"/><circle cx="50" cy="63" r="12" fill="none" stroke="#bfe0cd" stroke-opacity=".38" stroke-width=".7"/>`;
export function pitch(f, letters, light = letters ? f.key : "") {
  const keys = light.split(" "), spots = f.spots.split(",").map((s) => s.split(" ")), numbers = f.numbers.split(" ");
  return `<svg class="pitch" viewBox="0 0 100 126" ${letters ? `role="img" aria-label="${f.name}: ${spots.map(([r], i) => `${numbers[i]} ${ROLES[r]}`).join(", ")}"` : `aria-hidden="true"`}>${LINES}${spots.map(([role, x, y], i) => {
    const fill = keys.includes(role) || keys.includes(String(i)) ? "#cbfa4f" : role === "GK" ? "#8fb5a4" : "#f5faf6";
    return letters ? `<g class="man" style="transform:translate(${x}px,${y}px)"><circle r="7.2" fill="${fill}"/><text y=".9">${numbers[i]}</text><text class="role" y="4.7">${role}</text></g>` : `<circle class="man" r="5.4" fill="${fill}" style="transform:translate(${x}px,${y}px)"/>`;
  }).join("")}</svg>`;
}
