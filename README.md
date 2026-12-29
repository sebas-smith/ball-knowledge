# Ball Knowledge

A football quiz app for iPhone 15 (portrait) and iPad Air (portrait and landscape). A plain HTML, CSS and JavaScript website on
GitHub Pages that installs to the home screen. No build step.

Started again from scratch on 29 December 2026. Nothing is carried over from the first app.

- `index.html`, `style.css`, `app.js`: the home screen, a simple question screen and the panels
- `progress.js`: answers per day and the streak, kept on the device
- `questions.js`: starter questions
- `worldcups.js`: the World Cup winners timeline in Learn, with the ball photo credits. No tournament logos or posters
- `finals.js`: score, scorers, date and stadium of each final, opened by pressing the winner
- `balls/`: match ball photos from Wikimedia Commons, cut to the ball. Most are CC BY or CC BY-SA, so keep the credits shown under the timeline
- `flags/`: from [flag-icons](https://github.com/lipis/flag-icons), MIT licence (`flags/LICENSE`)
- `icons/icon.svg`: the logo (a centre circle from above). The PNG icons are drawn from it, and `index.html` holds the version beside the name
- `sw.js`: offline copy. Change `VERSION` in it with every release, or devices keep the old files

Not built yet: more Learn topics, Quiz, the full question set, syncing between devices, and daily highlights videos.

Font: Saira, SIL Open Font License (`fonts/LICENSE`). It is used for everything, headings included: new screens inherit it from `body`, with headings at weight 800.
