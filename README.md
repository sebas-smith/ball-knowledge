# Ball Knowledge

A football quiz app for iPhone 15 (portrait) and iPad Air (portrait and landscape). A plain HTML, CSS and JavaScript website on
GitHub Pages that installs to the home screen. No build step.

Started again from scratch on 29 December 2026. Nothing is carried over from the first app.

- `index.html`, `style.css`, `app.js`: the home screen, settings (a screen of its own, with a green and red progress bar for each topic) and the topic filter
- `progress.js`: answers per day, the streak, and the stars (right answers) and red cards (wrong ones), kept on the device, and how two devices are joined
- `sync.js`: the sync link in settings, which joins devices through a Firebase Realtime Database. The database rules are in `database.rules.json`
- `bank.js`: every question by topic, how the next one is picked (missed ones come back after about 10 questions, then a day, 3 days and a week), and how typed answers are checked. The filter beside Play chooses the topics (`app.js`). Answers are kept by question id, so never change an id
- `game.js`: the question screen: options, typed answers and matching
- `haptics.js`: a tick on every press of a button, and what iPhone allows. It finds every `<button>` by itself, so new ones need nothing
- `legendsquiz.js`: the Legends quiz: name, nationality, position and club for each player, always asked together in that order. The photo shows only the face (`PLAYER_FACES` in `playermedia.js`) until the last one is answered, then opens the player's page
- `lawsquiz.js`: the Laws quiz: multiple choice, true or false (one of two statements, by chance) and matching. Check it with `laws.js` when the laws change each July
- `leaguequiz.js`: the Premier League quiz: who won, who managed them and how many titles, made from `champions.js` and `seasons.js`. The season’s photo shows with the question, blurred where it gives the answer away, and once answered it opens that season, and back returns to the question
- `formationsquiz.js`: the Formations quiz: strengths and weaknesses, what a position does, naming a diagram, how a shape changes, who used it, and matching. The diagram above each question comes from `formations.js`, and once answered it opens that formation
- `leaguephotos.js`: a photo for each winning season, `photos/league-YEAR.webp`. A new season needs one
- `extraphotos.js`: photos for the general questions and for matching in Formations, `photos/extra-NAME.webp`. Every quiz question has a picture, so a new one needs one too
- `lawphotos.js`: a photo of its own for each Laws question, named by the question’s id, with its credit
- `situations.js`: Match Situations, opened from its own tile on the home screen: what to do in a match, in groups. Every answer has a reason, and wrong ones must be things a good player might really do. Kept out of the Quiz, but its answers count for stars, red cards and the streak
- `tacticsboard.js`: the moving tactics board above each situation. The moves are written as text, explained at the top of the file
- `questions.js`: general questions for the Quiz
- `photos.js` and `photos/`: quiz backgrounds from Wikimedia Commons, two per World Cup, with their credits. Most licences need the credit shown
- `balls/hidden/`: the ball photos with their printed names and years painted out, for questions
- `worldcups.js`: the World Cup winners timeline in Learn, with the ball photo credits. No tournament logos or posters
- `finals.js`: score, scorers, date and stadium of each final, opened by pressing the winner
- `champions.js`: the Premier League winners timeline in Learn, from 1992–93. Add a row when a season ends
- `seasons.js`: each winning season: manager, top scorer and key players, opened by pressing the winner. Players who are also in `players.js` open their profile. Add one with each new champion
- `managers.js` and `managers/`: the managers’ photos from Wikimedia Commons, with their credits
- `laws.js`: Laws in Learn: lesser-known laws and grey areas by subject, in our own words. IFAB changes the laws every 1 July, so check them again then
- `formations.js`: Formations in Learn: each one’s diagram with its starting, attacking and defending shapes, strengths, weaknesses and who used it. The diagrams are drawn from the player spots in it
- `players.js`: Legends in Learn: 60 players by position. Clubs and caps of those still playing go out of date, so check them again now and then
- `badges.js`: club badges for the Legends pages and the Premier League winners, all our own drawings in each club's colours. Never trace a real badge, copy its layout or draw its emblem
- `playermedia.js` and `players/`: each player's photo, with its credit, and highlights video on YouTube
- `daily.js`: Daily Highlights: which player’s video is on the home screen each day, by date. Add new players to its order
- `dailyquiz.js`: the questions about the day’s player, under their video. All of it is in their profile. A new player needs facts here, and if a “What to Know” line changes, check the fact that points to it
- `balls/`: match ball photos from Wikimedia Commons, cut to the ball. Most are CC BY or CC BY-SA, so keep the credits shown under the timeline
- `flags/`: from [flag-icons](https://github.com/lipis/flag-icons), MIT licence (`flags/LICENSE`)
- `icons/icon.svg`: the logo (a centre circle from above). The PNG icons are drawn from it, and `index.html` holds the version beside the name
- `icons/learn.svg`: the picture on the Learn tile, our own drawing
- `sw.js`: offline copy. Change `VERSION` in it with every release, or devices keep the old files

Not built yet: more topics.

Font: Saira, SIL Open Font License (`fonts/LICENSE`). It is used for everything, headings included: new screens inherit it from `body`, with headings at weight 800.
