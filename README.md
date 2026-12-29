# Ball Knowledge

A football quiz app for iPhone 15 (portrait) and iPad Air (portrait and landscape). A plain HTML, CSS and JavaScript website on
GitHub Pages that installs to the home screen. No build step.

Started again from scratch on 29 December 2026. Nothing is carried over from the first app.

- `index.html`, `style.css`, `app.js`: the home screen, a simple question screen and the panels
- `progress.js`: answers per day and the streak, kept on the device
- `questions.js`: starter questions
- `icons/icon.svg`: the logo (a centre circle from above). The PNG icons are drawn from it, and `index.html` holds the version beside the name
- `sw.js`: offline copy. Change `VERSION` in it with every release, or devices keep the old files

Not built yet: Learn, Quiz, the full question set, syncing between devices, and daily highlights videos.

Font: Hanken Grotesk, SIL Open Font License (`fonts/LICENSE`).
