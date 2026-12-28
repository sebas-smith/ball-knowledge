# Ball Knowledge

A phone app for serious players who want to know football better than their teammates. **Train** never ends: all topics
mixed, one topic, or match situations to decide on a board, for one position or all. **Learn** is to read and look things up: 336 players, tactics, the laws, football
words and winners. **You** has the streak and what you know. It is a website that installs to the home screen and works with no
signal.

Built and hosted like the [flags](https://github.com/sebas-smith/flags) site (plain HTML, CSS and JavaScript on GitHub Pages, no
build step for the page), with the same scheduler and the same record format, so the two can be joined later.

This is the second version (27 December 2026). The first one is at the end, under "The first version".

## What it is like

- **Calm.** Three tabs, one thing at a time, one main button. No scores, levels, coins or characters.
- **High level.** The reader is a good player: no basics, and every wrong answer is one a good player might choose. Known-by-all
  facts (the last World Cup winner, Messi's face) are left out or come last.
- **An explanation says what it looks like on the pitch and why**, in plain words. Trivia goes after `\n`, which shows it smaller.
- **Nothing jumps.** The explanation covers the answers and leaves the question, or the board, where it was.
- **Yards always come with metres.** The build stops if they don't.

## How it looks

A kit room. The app is claret with sky; every question wears its own shirt (`kits.js`, drawn as SVG, no pictures).

- **A question that names a club or a country wears its colours** (`tools/content/kits.mjs`, and the shields in `pictures.mjs`), laws
  get referees' shirts, and the rest take turns with twenty designs, shown four ways. Only what the question says is used, so a
  shirt can't give the answer away. The number is which question of the session it is. Colours only: no badges. A club whose
  colours aren't listed gets a grey shirt.
- **Match situations and formations keep the green board**, white against red with an orange ring for "You".
- **After an answer**: the colour spreads from the finger, then the shirt jumps and paper in its colours falls, or it swings on its
  peg. The sheet comes after 0.7 seconds, with the run from three right in a row. "Reduce motion" turns all of it off.
- Sofia Sans and Sofia Sans Extra Condensed (`fonts/`, SIL Open Font License). Designed for an iPhone 15 first. From 700 px wide
  (iPad) the sections go down the side, and sideways the answers are next to the question.

### Vibration

`haptics.js`. Android has `navigator.vibrate`. Safari has nothing like it, but its own switch (`<input type="checkbox" switch>`) ticks when
tapped, so an invisible one lies over the answer buttons. Up to iOS 26.4 a script could set it off too, so right and wrong can feel
different there; since 26.5 only a real tap does, so there is one tick for every answer. iPads have no motor for it. From
[haptics-web](https://haptics-web.vercel.app), [flarum#4694](https://github.com/flarum/framework/issues/4694) and
[dotfight#7](https://github.com/beejsbj/dotfight/pull/7), read on 28 December 2026. Not yet felt on a real iPhone.

## How it teaches

- **What comes next** (`core.next`): what was missed a while ago, then what is about to be forgotten (FSRS-6, `vendor/ts-fsrs.js`,
  default weights, aiming for 9 in 10 remembered), then new questions taking turns with earlier ones, two about playing for each one
  about players, winners and history. None of this is ever shown: no due counts, no daily set, no limit.
- **A missed question is back four questions later** (`app.js`), and after that when the timing says.
- **In "All topics" about every fourth question is a match situation.** A topic or a position asks only its own (`TOPICS` and
  `playable` in `app.js`, `only` in `core.next`). All of them record progress in the same way.
- **Easy repeats don't add up**: right before half the wait is over moves nothing. A miss always counts.
- **Questions that give each other away keep off each other's days**: they share a group, `g`, or list others in `gs`.
- **Answers** are picked, true or false, all that are right, in order, matched, or a number on a slider. A name that has stuck is
  spelt from letters and later typed, unless "Always choose" is on.

## Match situations

`tools/content/scenes.mjs`. A board to scale. The last second before the decision is played (`from`), the play stops, and after
the answer the board shows what happens (`play`) and the space it was about (`zone`). `pos` is for the position filter.

- **A decision question needs a board.** Without one there is too little to go on, and several answers can be right. In
  `session.mjs` only ask what has one answer in words: a law, a fact, a reason, a principle.
- **Always clear whose team.** Ours is white, the opponents red, "You" has a ring, and everyone has a position on the counter. In
  the text "your" is our team and "the opponents'" the other, never "they" or "their". The build stops on those.
- The build checks that everybody starts where they stand and stays on the part of the pitch that is shown. Look at each new one,
  before and after.

## Tactics in Learn

Fifteen formations on paper, with the ball and without it, with who does what, strengths, weaknesses, how to beat it and who used it
(`tools/content/formations.mjs`). The places and "Play it if" are our own summary. Facts were checked on 27 December 2026 against
Coaches' Voice, FourFourTwo, UEFA, FIFA's training centre and Wikipedia.

## Pictures

Photos, flags and crests come from Wikimedia Commons, free licences only, credited in Settings. Clubs whose crest isn't free
get a shield in their colours (`tools/content/pictures.mjs`).

**Winners**: each tournament has a picture (`tools/content/events.mjs`), its logo or poster where that is free and a photo where it isn't.
Checked on Wikipedia on 28 December 2026: the World Cup logos or posters of 1930 to 1954, 1970, 1974, 1978 and 1994 are free, and the
1999 Women's World Cup logo. Those of 1958, 1962, 1966, 1982, 1986, 1990 and 1998 to 2026, the other Women's World Cups, every Euros and
every Copa América since 2011 are not. The build stops if a tournament has no picture, so a new row in `tables.mjs` needs one.

## Players

Three groups, searchable, and a page for each player. `tools/content/players.mjs` holds it all; its first
lines say how a row is written, and the build checks dates, years, positions, flags and videos.

- **Facts** were read from Wikipedia on 27 December 2026. Dates, heights, clubs with their years, and games and goals for
  the country were then compared with it again (the first 134 by script, the 206 added later that day against the article's text); big 2026 changes were also checked in the news. The
  facts in the one or two lines on why to know someone were checked the same day against Wikipedia, UEFA or news reports;
  the judgements in them ("one of the great passers") are ours.
- **Strengths are our own words.** Nobody publishes official ratings, so there are no numbers, and the page says so.
- **Videos** are YouTube links, each opened once to see that it plays and is of that player, then
  tried inside the live page: LALIGA, FIFA, UEFA and some of the Premier League's refuse that although YouTube's own data says they allow it. Nothing is
  asked of YouTube but the still until play is pressed. In the list at the end of the file, `link` means its owner allows
  it only on YouTube, `uk` that it plays only in the UK and Ireland, `fan` that no official one was found.
- **No photo that is free to use**: Lennart Karl, Geovany Quenda, Claudio Echeverri, Rodrigo Mora, Saïd El Mala,
  Konstantinos Karetsas. The list draws a shirt, and the page has an
  interview (`see`) whose still shows the face. The build asks for one when a photo is missing. Searched on 27 December 2026: Commons, Wikidata, Flickr and
  YouTube's Creative Commons videos. A licence only counts if whoever gave it plausibly took the picture: "Rodrigo Mora.png"
  on Commons looks like an agency photo, so it is not used, nor are fans' copies of broadcasts.
- **Men only**, by choice. Women's football is in the winners (17 questions and two tables).
- **Questions** about a face, a club or a career are made from the profiles by `tools/people.mjs` in the build, so a corrected
  profile corrects them too. Someone with loans we don't name is never asked about by club.
- **Upkeep**: after each transfer window go through everyone with an open year ("2025–"), then change `asOf`. A
  wonderkid over 21 on that date stops the build: move them to current greats, or drop them.

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css`, `app.js` | The page |
| `boards.js` | The tactics boards |
| `core.js`, `text.js` | The rules: reading an answer, what comes next and how it is asked, scheduling, joining two copies |
| `old.js` | Saving the first version's progress |
| `config.js` | The address of the progress database |
| `tools/content/session.mjs`, `scenes.mjs` | **The questions** written for Train. `tables`, `players`, `pictures` and `formations` make the rest |
| `tools/content/laws.mjs`, `playing.mjs`, `terms.mjs`, `facts.mjs` | What Learn shows, and the explanations a question can borrow (`"=ru_boot"`) |
| `tools/build.mjs`, `people.mjs` | Turn them into `data/`, and write the offline list and version |
| `tools/test.mjs` | Checks the rules and every question, and plays through months of use |
| `tools/content/events.mjs` | The picture beside each tournament in Winners |
| `tools/pictures.mjs`, `tools/crop.py`, `tools/icons.mjs` | Fetch the pictures, cut them to size, draw the app icons |

## Changing it

```
node tools/build.mjs     # after changing anything: phones only fetch new files when the version changes
node tools/test.mjs
python3 -m http.server 8765 --bind 127.0.0.1    # then open http://127.0.0.1:8765/?test
```

A question's id is what progress is filed under: never rename or reuse one that has been published. `?test` on the address opens a
throwaway copy of progress that is never sent anywhere.

## Where the facts come from

Checked on 27 December 2026.

**The questions of this version** (`session.mjs`, `scenes.mjs`): the laws against IFAB's Laws of the Game 2026/27 and its list of
changes, and the FA's Law 12; shots, corners, goal kicks and long throws against premierleague.com; penalties down the middle
against theanalyst.com; looking around before the ball against Jordet and others, 2020 (PMC7573254); the history against
Wikipedia. The advice in tactics, set pieces, craft and the match situations is common coaching knowledge and our own
judgement: coaches differ, and most of it has no page behind it. Where the laws were unclear to us (a taker and a keeper who both
offend at a penalty) there is no question.

**What they build on**: the year-by-year winners were read from Wikipedia's lists, and the 2026 World Cup and
Ballon d'Or also from news reports. The other quiz questions were written from memory and then checked against the web
in two passes, which corrected about 20. Not every note could be confirmed against a page: treat a surprising one with
care, and correct it in `tools/content/`.

**Laws**: each question was checked against the text of the 2026/27 laws on the FA's site (which is IFAB's), law by law,
and IFAB's list of changes. They change every July: read that list and go through `laws.mjs`. `ru_beach-ball` was
wrong and is retired for `ru_beach-goal`. **Tactics, set pieces, craft and roles**: compared with the FA Boot Room,
FIFA's training centre, Coaches' Voice, Opta and others. Those pages back most of the main ideas and contradict none,
but some of the smaller advice (which foot to pass to, where to stand) is common coaching knowledge with no page behind
it. Coaches differ, so these ask for the usual answer.

These go out of date and need looking at each summer and autumn: the laws, the tables, and in `facts.mjs` the Kopa and
Yashin winners. The 2025 Africa Cup of Nations is left out on purpose: Senegal won the final,
the title was then awarded to Morocco, and Senegal appealed. The records topic was removed (its ids,
`re_`, stay retired).

## Progress, syncing and backups

Kept in the browser (`localStorage`, key `ball-v2`) and in a Firebase Realtime Database of its own (`config.js`), read and
written straight from the page. Nothing is shared with the flags database.

```
/v1/<place>/cards/<question id>        one question's schedule
/v1/<place>/days/<YYYY-MM-DD>          answers that day
/v1/<place>/meta                       settings
/v1/<place>/backups/<0 to 6>           what the database held at that weekday's first sync: { t, data }
```

The sync code is 32 random letters and digits, and it is the key: anyone with it can read and change that progress, and codes
can't be listed. The place is worked out from the code (`core.homeOf`). Settings copies the sync link and takes one from another
device. The newer record wins, so answers given offline on two devices join up. (A day's answer count is one record, so if both
answer offline on one day the later device's count is kept.) Settings can also go back to a daily backup, or save a file.

## The first version

The whole app before it was started again is commit `891cd4ce6108cd43ba65e1974d43c6e249acdf90`: `git checkout 891cd4c` brings it
back. Its progress is kept, and nothing in this version changes or erases it:

- on the device, under `ball-v1`;
- in the database, in the sync code's own place, `/v1/<sync code>`;
- as a lasting copy at `core.savedCode`, also worked out from the sync code. `old.js` makes it the first time this version opens with a
  connection, before Start is pressed, and reads it back to see that it is whole. Without a connection it tries again at each sync.
  Opening that code as a sync link in the first version brings everything back.

The days played were carried over, so the streak goes on. Progress on questions was not: the questions are new.

The database's rules:

```json
{"rules":{"v1":{"$code":{
  ".read": "$code.length === 32",
  ".write": "$code.length === 32",
  "cards": {"$id": {".validate": "$id.matches(/^[a-z0-9_-]+$/) && $id.length <= 60 && newData.hasChildren(['t','s','d'])"}},
  "days": {"$day": {".validate": "$day.matches(/^[0-9-]+$/) && $day.length === 10 && newData.hasChildren(['t','n'])"}},
  "meta": {".validate": "newData.hasChildren(['t'])"},
  "backups": {"$n": {".validate": "$n.matches(/^[0-6]$/) && newData.hasChildren(['t','data']) && newData.child('data').isString() && newData.child('data').val().length < 1000000"}},
  "$other": {".validate": false}
}}}}
```

Scheduler: ts-fsrs 5.4.2, MIT. Flags: flagcdn.com, by way of the flags repo. Fonts: Sofia Sans and Sofia Sans Extra Condensed, SIL Open Font License.
