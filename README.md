# ⚡ JavaScript Test Game

A fast IT quiz game about JavaScript, built with React + Vite.

- ❓ 1,552 questions in the bank, 20 per round (shuffled order and answers every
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
- ⏱️ Configurable base timer: 15s (default), 20s, 30s or 60s, chosen on
  the start screen and remembered. Practical and code-fence questions get
  1.5× the base (`timeMultiplierFor` in `src/game/engine.js`); a question
  may override with its own `timeMultiplier`, or an absolute `timeLimit`
  that beats the multiplier. Changing the base with a round pending
  discards that round, like changing the game mode
- 📊 Correct count, accuracy and a mistakes review with explanations
- 💾 **No saved game:** a round lives in memory only. Returning to the menu
  keeps the current round, but reloading or starting a new round resets it.
  Only preferences (`theme`, `language`, question type, topics, game mode,
  timer) are stored in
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
base path (`base: './'`), so the build can be served from any sub-path without
extra configuration.

## Verify the data

```bash
npm run verify            # offline, fast: locales, question banks, types,
                          # topics, doc links, theme storage key
node scripts/verify.mjs --links   # opt-in: real HTTP check of every unique
                                  # doc URL (slow, needs network)
```

`npm run verify` fails with a non-zero exit code on any problem, so it runs
before every build. It checks that every locale has exactly the same keys as
`locales/en.js`, that every question
file keeps the ids, option order and `correctIndex` of the English bank, that
every id has a type in `src/data/questionTypes.json`, that every question
resolves to 1-3 registered topic slugs, and that every question has a
documentation link (its own `mdnUrl`, or an MDN topic for the game-only ids). The `--links` flag is deliberately **not** part of the build: pre-build
checks stay offline and fast.

## Customize

- **Questions & explanations:** `src/i18n/questions/<code>.js`
  (`id`, `question`, `options` ×4, `correctIndex`, `explanation`, plus `type`,
  `topics` and a language-matched `mdnUrl`). Trial on this branch
  (`experiment/question-message-codes`): the first 30 questions are coded —
  their texts live in `src/i18n/messages/<code>.js` under codes `q001`…`q030`
  and the questions file keeps only a one-line skeleton per question
  (`id`, `code`, metadata), expanded back at module load so the exported
  bank is unchanged. Regenerate with
  `node scripts/extract-question-messages.mjs --limit=30`. Question texts
  use a small markdown subset — blank-line paragraphs, triple-backtick
  fenced code blocks (rendered as mono `<pre>` blocks in reading order,
  including snippets before/between/after text paragraphs), and backtick
  inline spans in prose (options stay verbatim) — converted by
  `node scripts/to-markdown-questions.mjs`, which preserves every text line
  and is idempotent. 666 English / 663 fr/zh/ru questions contain fences.
- **Topics:** `topics.json` is the canonical registry (slug, label, group,
  MDN link, question ids). `src/data/questionTypes.js` maps types and validates
  slugs; `questionsForMode()` performs type + topic filtering (a question
  matches any selected topic).
- **Question types:** `src/data/questionTypes.json` is the generated
  `{ "<id>": "theoretical" | "practical" }` map for all 1,552 ids. It is produced
  by `scripts/generate-question-types.mjs` (ids 31-1552 come from the standalone
  JavaScript question bank this game was built from; ids 1-30 are game-only),
  and it is committed so the game stays self-contained - nothing in
  `src/` imports any external bank at runtime. `questionType()` throws for an id that
  has no type; `npm run verify` catches that before any build.
- **Documentation links:** every question carries its own language-matched
  `mdnUrl`; for the game-only ids 1-30, `src/data/mdnLinks.js` builds it from
  `src/data/mdnTopics.js`. An id with neither throws instead of falling back to
  a generic page.
- **Game rules** (default seconds per question and the selectable
  `TIMER_OPTIONS`, lives, questions per round, retry gap, mastery target):
  `GAME_CONFIG` / `TIMER_OPTIONS` in `src/data/questions.js`; the endless queue,
  the saved-timer validation (`normalizeTimerOption`) and the per-question
  time scaling (`timeMultiplierFor`: practical/code ×1.5 by default) live in
  `src/game/engine.js`
- **Tests:** `npm test` (Node's built-in test runner; engine/queue tests in
  `src/game/engine.test.js`) and `npm run verify` (offline data checks)
- **Preferences storage:** `src/storage.js` (`STORAGE_KEYS`, safe reads/writes)
- **Styling / themes:** `src/styles.css` (semantic CSS variables for dark &
  light, retro-PC panels, responsive breakpoints, reduced motion, print)
- **Design and themes:** `src/styles.css` holds the retro-PC design system
  (semantic tokens for dark & light, panels, typography, responsive rules).
  Keep the token names stable when restyling.

## Languages (i18n)

Supported: `en` English, `fr` Français, `zh` 中文 (Simplified), `ru` Русский.
The language is auto-detected from the browser on first visit, remembered in
`localStorage`, and switchable from the header. Switching language mid-game
returns to the start screen so a round never mixes languages. If a language's
question chunk fails to load (e.g. a stale tab after a redeploy), the start
screen shows a load error with a Retry button (which reloads the page —
browsers cache a failed module load until then) instead of the empty-filter
message.

```
src/i18n/
├── index.js            # registry: SUPPORTED_LANGUAGES, detectLanguage(),
│                       # getUI(), loadQuestions(), format("{key}", params)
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
`src/i18n/index.js` (`SUPPORTED_LANGUAGES`, `uiByLanguage`, `questionLoaders`).
No component changes needed.

## Making another game

Copy this folder, swap the files in `src/i18n/questions/`, set a new accent
colour and title, and the UI translations and language switcher carry over
unchanged.
