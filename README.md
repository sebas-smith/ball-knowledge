# Ball Knowledge

A phone app for learning football: World Cup and Ballon d'Or winners, positions, football words, records, famous
moments, clubs and more. 759 questions, asked again just before you would forget them. It is a website that
installs to the home screen and works with no signal.

Built and hosted like the [flags](https://github.com/sebas-smith/flags) site (plain HTML, CSS and JavaScript on
GitHub Pages, no build step for the page), with the same scheduler and the same record format, so the two can be
joined later.

## How it teaches

- **Reviews are timed by FSRS-6** (`vendor/ts-fsrs.js`, default weights), aiming for 9 in 10 remembered. A question
  that is new and missed, or forgotten, comes back in ten minutes, then goes out to days, weeks and months.
- **Ten new questions a day** (Settings), after the reviews, mixed across all topics. Each question has a level
  from 1 to 3 and the whole of level 1 comes first. In year-by-year lists the newest come first.
- **Pick first, type later.** A question is answered from four choices until its gap reaches a week, then typed.
  Small slips are let through, but never one that is as near to another answer. Settings can fix it to one or the other.
- **Two buttons correct the marking**: "Lucky guess" after a right pick, "I was right" after a typed miss.
- **Questions that give each other away never share a day** (the winner and the loser of one final, a word and its
  meaning). They carry the same group, `g`.
- **Nothing jumps**: after an answer the choices stay where they are and what to remember appears on the pitch.
  (On a short phone with long answers, the irrelevant ones go, to make room.)

## Files

| File | What it is |
|---|---|
| `index.html`, `style.css`, `app.js` | The page |
| `core.js`, `text.js` | The rules: reading an answer, what comes next, scheduling, backups |
| `config.js` | The address of the progress database |
| `tools/content/*.mjs` | **The questions.** `tables` (year by year), `terms` (words), `facts` (single questions) |
| `tools/build.mjs` | Turns them into `data/data.js`, and writes the offline list and version |
| `tools/test.mjs` | Checks the rules and every question, and plays through months of use |
| `tools/icons.mjs` | Draws the app icons |

## Changing it

```
node tools/build.mjs     # after changing anything: phones only fetch new files when the version changes
node tools/test.mjs
python3 -m http.server 8765 --bind 127.0.0.1    # then open http://127.0.0.1:8765/
```

A question's id is what progress is filed under: never rename or reuse one that has been published. To add a year,
add a row to the table; the questions follow. `?test` on the address opens a throwaway copy of progress.

## Where the facts come from

Checked on 27 December 2026. The year-by-year winners were read from Wikipedia's lists, and the 2026 World Cup and
Ballon d'Or also from news reports. The other questions were written from memory and then checked against the web in
two passes, which corrected about 20. Not every note could be confirmed against a page: treat a surprising one with
care, and correct it in `tools/content/`.

These go out of date and need looking at each summer and autumn: the tables, and in `facts.mjs` the records, the
Kopa and Yashin winners, and the Camp Nou question. The 2025 Africa Cup of Nations is left out on purpose: Senegal
won the final, the title was then awarded to Morocco, and Senegal appealed.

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

Scheduler: ts-fsrs 5.4.2, MIT. Fonts: Bricolage Grotesque and Instrument Sans, SIL Open Font License.
