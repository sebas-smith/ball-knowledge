# Ball Knowledge

A phone app for learning football, in two halves. **On the pitch** makes a player better: the finer points of the laws,
tactics, set pieces, how to play the game, positions and roles. **General Knowledge** is the rest: World Cup and Ballon d'Or
winners, clubs, players, managers, moments and football words. Over 1,700 questions, each asked again just before
you would forget it. **Players** has 336 profiles of legends, current greats and wonderkids, each with a highlights video,
and "Test me", a game about them without end. It is a website that installs to the home screen and works with no signal.

Built and hosted like the [flags](https://github.com/sebas-smith/flags) site (plain HTML, CSS and JavaScript on
GitHub Pages, no build step for the page), with the same scheduler and the same record format, so the two can be
joined later.

## How it teaches

- **Reviews are timed by FSRS-6** (`vendor/ts-fsrs.js`, default weights), aiming for 9 in 10 remembered. A question
  that is new and missed, or forgotten, comes back in ten minutes, then goes out to days, weeks and months.
- **Ten new questions a day** (Settings), after the reviews: five from each half, mixed across its topics. Each has a
  level from 1 to 3 and the whole of level 1 comes first. In the laws, level 1 is what is most worth knowing, not what
  is easiest: the basics come last. In year-by-year lists the newest come first.
- **Many ways to answer** (below): two in every five new questions are not multiple choice, and older ones get spelt or typed.
- **Today can be all of it or one half.** Each half has its own share of the day's new questions.
- **Extra time**, once the day is done, goes on for ever. It records nothing, and keeps away from what is due by the end
  of tomorrow or about to be new, so it can't upset the timing. A miss comes round again a few questions later.
- **Two buttons correct the marking**: "Lucky guess" after a right pick, "I was right" after a typed miss.
- **Questions that give each other away never share a day** (the winner and the loser of one final, a word and its
  meaning). They carry the same group, `g`; one made from several others lists all their groups in `gs`.
- **Nothing jumps**: after an answer the choices stay where they are and what to remember appears on the pitch.
  (On a short phone, the irrelevant ones go, to make room.)
- **Yards always come with metres.** The build stops if they don't.

## Kinds

| Kind | On the screen |
|---|---|
| pick | Four answers. About one time in four, knock out the three wrong ones instead |
| tf, multi, order, match, num | True or false, pick every right one, put in order, match up, slide to a number |
| "Who is this?" | A photo, for everyone in `pictures.mjs` with a level and a photo |
| his club, his career | For the better known in Players: a photo and four clubs, or clubs with their years and four names. They wait for the face (`after`) |
| later on | A pick question that has stuck is spelt from letter tiles, then typed and spelt by turns |

`core.format` decides. All of an order, match or multi must be right to count.

## Tactics

Fifteen formations, each on a board that shows it on paper, with the ball and without it, against another one if you like,
with who does what, strengths, weaknesses, how to beat it and who used it. `tools/content/formations.mjs` holds the
places, the pages and the questions; its first lines say how a row is written.

- **The questions are a topic of their own (Formations) in On the pitch**, timed like the rest. A question can put a board
  on the pitch and light up players (`b`). "Quiz me" asks one formation's questions, or all of them, and like extra time
  records nothing. It doesn't keep away from what is due soon, because it is asked for by name.
- **The places on the boards are the usual ones**, drawn by us. "Play it if" and the advice are our summary.
- **Facts** were checked on 27 December 2026: strengths, weaknesses and jobs mostly against Coaches' Voice (on its own site
  and premierleague.com) and FourFourTwo; who used what against those, UEFA, FIFA's training centre and Wikipedia.

## Pictures

People have photos and countries flags; they show beside the answers when all four have one, and on the pitch after
the answer (before it, only for who the question itself names). Colours would give nicknames away, so those show none until
answered. Photos and crests come from Wikimedia Commons, free licences only, credited in Settings. **A crest that isn't
on Commons isn't free to copy, so that club gets a shield in its colours instead**, drawn by the page. Historic flags
are the ones of the time; Czechoslovakia's is the Czech Republic's today.

## Players

An album in three groups, searchable, and a page for each player. `tools/content/players.mjs` holds it all; its first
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
  Konstantinos Karetsas. The page draws a shirt. Duncan Edwards has his statue, so no "Who is this?".
- **Men only**, by choice. Women's football stays in the general questions (19 of them).
- **"Test me"** (`quiz.js`) makes ten kinds of question from the profiles as it goes: the face, the face close up, his club,
  his career, his country, clue by clue, more goals, match the clubs, who never played there, and by age. It records
  nothing. Someone with loans we don't name is never the answer to "who never played there". The timed questions about his
  club and career are made by the same code in the build, so a corrected profile corrects them too.
- **Upkeep**: after each transfer window go through everyone with an open year ("2025–"), then change `asOf`. A
  wonderkid over 21 on that date stops the build: move them to current greats, or drop them.

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css`, `app.js` | The page |
| `quiz.js` | The questions about the people in Players |
| `core.js`, `text.js` | The rules: reading an answer, what comes next and how it is asked, scheduling, backups |
| `config.js` | The address of the progress database |
| `tools/content/*.mjs` | **The questions.** `laws`, `playing` (tactics, set pieces, craft), `terms` (words and roles), `quiz` (General Knowledge's other kinds), `facts` (single questions), `tables` (year by year), `pictures` (who has a picture), `players` (the profiles), `formations` (Tactics) |
| `tools/build.mjs` | Turns them into `data/data.js`, `data/players.js` and `data/tactics.js`, and writes the offline list and version |
| `tools/test.mjs` | Checks the rules and every question, and plays through months of use |
| `tools/pictures.mjs`, `tools/crop.py` | Fetch the pictures and cut them to size |
| `tools/icons.mjs` | Draws the app icons |

## Changing it

```
node tools/build.mjs     # after changing anything: phones only fetch new files when the version changes
node tools/test.mjs
python3 -m http.server 8765 --bind 127.0.0.1    # then open http://127.0.0.1:8765/
```

The explanation after an answer should help someone who has never met the idea: what it looks like on the pitch and why it
is done, in plain words. Trivia and word history go after `\n`, which shows them smaller.

A question's id is what progress is filed under: never rename or reuse one that has been published. To add a year,
add a row to the table; the questions follow. `?test` on the address opens a throwaway copy of progress.

## Where the facts come from

Checked on 27 December 2026. The year-by-year winners were read from Wikipedia's lists, and the 2026 World Cup and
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
Yashin winners and the Camp Nou question. The 2025 Africa Cup of Nations is left out on purpose: Senegal won the final,
the title was then awarded to Morocco, and Senegal appealed. The records topic was removed (its ids,
`re_`, stay retired).

## Progress, syncing and backups

Kept in the browser (`localStorage`, key `ball-v1`) and in a Firebase Realtime Database of its own (`config.js`), read
and written straight from the page the same way as flags. Nothing is shared with the flags database.

```
/v1/<sync code>/cards/<card id>        one card's schedule
/v1/<sync code>/days/<YYYY-MM-DD>      answers that day
/v1/<sync code>/meta                   settings
/v1/<sync code>/backups/<0 to 6>       what the database held at that weekday's first sync: { t, data }
```

The code is 32 random letters and digits, and it is the key: anyone with it can read and change that progress, and
codes can't be listed. Settings copies the sync link and takes one from another device. The newer record wins, so
answers given offline on two devices join up. (A day's answer count is one record, so if both answer offline on one
day the later device's count is shown.) Settings can also go back to one of the seven daily backups, or save a file.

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

Scheduler: ts-fsrs 5.4.2, MIT. Flags: flagcdn.com, by way of the flags repo. Fonts: Bricolage Grotesque and Instrument Sans, SIL Open Font License.
