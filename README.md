# ⚡ JavaScript Test Game

A fast IT quiz game about JavaScript, built with React + Vite and ready to
host on GitHub Pages.

- ❓ 530 questions in the bank, 20 per round (shuffled order and answers every
  run), each with a short explanation shown after answering
- 🎯 **Question types:** *Mixed interview*, *Theoretical* (conceptual /
  interview questions) and *Practical* (code-reading, output-prediction and
  application questions)
- 🗂️ **Topic filters:** every question carries 1-3 topic slugs from
  `topics.json`; filter by one or more topics (a question matches any selected
  topic), combined with the type filter
- 🖥️ **Retro-PC presentation:** blocky panels, monospace type, keyboard-style
  answer keys `[A]`-`[D]`, CRT texture; restrained so content stays readable
- 🦉 **Happy owl mascot** that cheers when an answer is correct
- 🎉 **7 celebration effects** on correct answers (confetti, fireworks,
  sparkles, balloons, stars, hearts, sunburst), decorative and non-blocking
- 🌍 4 languages - English, Français, 中文, Русский - switchable in the
  header with SVG flags; the choice is remembered and the UI + all questions
  are fully translated
- 🎮 **Two game modes:**
  - **Standard:** 20 questions, 3 lives - a wrong answer or timeout costs one
    life.
  - **Endless:** unlimited questions and no lives. A missed question returns
    after 3 other questions, mixed into the queue, and is mastered only after
    **3 correct answers in a row**; another mistake resets its streak. End the
    session from the pause menu to see the summary.
- ⏱️ 15-second timer per question (a question may override it with its own
  `timeLimit`)
- 📊 Correct count, accuracy and a mistakes review with explanations
- 💾 **No saved game:** a round lives in memory only. Returning to the menu
  keeps the current round, but reloading or starting a new round resets it.
  Only preferences (`theme`, `language`, question type, topics) are stored in
  `localStorage`; there is no progress save, download or upload.
- 🏆 **No scoring:** the game reports correct answers and accuracy, not points,
  streaks or a best score.
- 📱 **Responsive + accessible:** semantic landmarks, headings, forms and
  lists, live regions, skip navigation, focus management, keyboard shortcuts,
  touch targets, safe areas, reduced motion/transparency, high-contrast and
  forced-colours support, print styles
- 🌙☀️ Dark / light mode toggle (remembers your choice, respects your OS on
  first visit, applies before first paint so there is no flash)
- ⏸️ Pause menu: resume, restart round, or return to the main menu

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run verify   # offline data checks (also run automatically by npm run build)
npm run build
npm run preview   # optional: check the production build locally
```

The static site is generated into `dist/`. The Vite config uses a relative
base path (`base: './'`), so the build works from any GitHub Pages project
path - no configuration needed.

## Verify the data

```bash
npm run verify            # offline, fast: locales, question banks, types,
                          # topics, doc links, theme storage key
node scripts/verify.mjs --links   # opt-in: real HTTP check of every unique
                                  # doc URL (slow, needs network)
```

`npm run verify` fails with a non-zero exit code on any problem, so it runs
before every build and in CI (`.github/workflows/deploy.yml`). It checks that
every locale has exactly the same keys as `locales/en.js`, that every question
file keeps the ids, option order and `correctIndex` of the English bank, that
every id has a type in `src/data/questionTypes.json`, that every question
resolves to 1-3 registered topic slugs, and that every question has an MDN
topic. The `--links` flag is deliberately **not** part of the build: CI and
pre-build checks stay offline and fast.

## Deploy to GitHub Pages

This folder is meant to become its own repository named
`javascript_test_game` (username.github.io/javascript_test_game/).

1. Create an empty repository called `javascript_test_game` on GitHub.
2. Push this folder to it:

   ```bash
   git init
   git add .
   git commit -m "JavaScript test game"
   git branch -M main
   git remote add origin https://github.com/<your-username>/javascript_test_game.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages** and set the source to
   **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds and deploys
   automatically on every push to `main`. After a minute your game is live at
   `https://<your-username>.github.io/javascript_test_game/`.

## Customize

- **Questions & explanations:** `src/i18n/questions/<code>.js`
  (`id`, `question`, `options` ×4, `correctIndex`, `explanation`)
- **Topics:** `topics.json` is the canonical registry (slug, label, group,
  MDN link, question ids). `src/data/questionTypes.js` maps types and validates
  slugs; `questionsForMode()` performs type + topic filtering (a question
  matches any selected topic).
- **Question types:** `src/data/questionTypes.json` is the generated
  `{ "<id>": "theoretical" | "practical" }` map for all 530 ids. It is produced
  by `scripts/generate-question-types.mjs` from the standalone bank in
  `../question_banks/javascript_test_game/` (ids 31-530) plus the game-only ids
  1-30, and it is committed so the game stays self-contained - nothing in
  `src/` imports the bank at runtime. `questionType()` throws for an id that
  has no type; `npm run verify` catches that before any build.
- **Documentation links:** `src/data/mdnLinks.js` builds the language-matched
  MDN link for every question from `src/data/mdnTopics.js`; an id without a
  topic throws instead of falling back to a generic page.
- **Game rules** (seconds per question, lives, questions per round, retry gap,
  mastery target): `GAME_CONFIG` in `src/data/questions.js`; the endless queue
  lives in `src/game/engine.js`
- **Tests:** `npm test` (Node's built-in test runner; engine/queue tests in
  `src/game/engine.test.js`) and `npm run verify` (offline data checks)
- **Preferences storage:** `src/storage.js` (`STORAGE_KEYS`, safe reads/writes)
- **Styling / themes:** `src/styles.css` (semantic CSS variables for dark &
  light, retro-PC panels, responsive breakpoints, reduced motion, print)
- **Shared design rules:** `../design/` (`design-system.md`,
  `components.md`, `responsive-accessibility.md`, `game-checklist.md`,
  `tokens.css`)

## Languages (i18n)

Supported: `en` English, `fr` Français, `zh` 中文 (Simplified), `ru` Русский.
The language is auto-detected from the browser on first visit, remembered in
`localStorage`, and switchable from the header. Switching language mid-game
returns to the start screen so a round never mixes languages.

```
src/i18n/
├── index.js            # registry: SUPPORTED_LANGUAGES, detectLanguage(),
│                       # getUI(), getQuestions(), format("{key}", params)
├── locales/            # UI strings: en.js fr.js zh.js ru.js
└── questions/          # translated questions: en.js fr.js zh.js ru.js
```

All locale files must have exactly the same keys as `en.js` (placeholders
included). All question files must have the same `id`s, the same option order
and the same `correctIndex` as the English version - only the texts are
translated.

**Add a language:** copy `locales/en.js` → `locales/<code>.js` and
`questions/en.js` → `questions/<code>.js`, translate both, add the language's
MDN locale in `src/data/mdnLinks.js`, then register the code in
`src/i18n/index.js` (`SUPPORTED_LANGUAGES`, `uiByLanguage`,
`questionsByLanguage`). No component changes needed.

## Planned siblings

More IT test games (HTML, CSS, Python, Git…) can reuse the same structure and
the shared design system in `../design/` - copy the folder, swap the files in
`src/i18n/questions/`, set a new accent colour, and the UI translations and
language switcher carry over unchanged.
