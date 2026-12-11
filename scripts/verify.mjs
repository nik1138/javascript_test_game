#!/usr/bin/env node
// Offline integrity checks for the question bank, the i18n files and the
// generated data maps. Runs before every build (`npm run build`) and in CI,
// so a broken bank can never reach production.
//
//   node scripts/verify.mjs            # offline, fast (default)
//   node scripts/verify.mjs --links    # additionally performs real HTTP
//                                       # checks of every unique doc URL
//                                       # (slow, needs network, opt-in only)
//
// Exits non-zero with a clear message on any failure.
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const srcDir = path.join(root, 'src');
const localesDir = path.join(srcDir, 'i18n', 'locales');
const questionsDir = path.join(srcDir, 'i18n', 'questions');

const args = new Set(process.argv.slice(2));
const checkLinks = args.has('--links');
const unknownArgs = [...args].filter((arg) => arg !== '--links');
if (unknownArgs.length > 0) {
  console.error(`Unknown option(s): ${unknownArgs.join(', ')}. Supported: --links`);
  process.exit(2);
}

const failures = [];
const report = (message) => failures.push(message);

const importModule = (absolutePath) => import(pathToFileURL(absolutePath).href);

const listJsFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.js'))
    .map((entry) => entry.name)
    .sort();
};

// Dotted key paths, so nested locale objects are compared by structure.
function keyPaths(value, prefix = '') {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return [prefix];
  return Object.keys(value).flatMap((key) =>
    keyPaths(value[key], prefix ? `${prefix}.${key}` : key),
  );
}

const isNonEmptyString = (value) => typeof value === 'string' && value.trim().length > 0;

function isHttpsUrl(value) {
  if (typeof value !== 'string' || value.trim() === '') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname !== '';
  } catch {
    return false;
  }
}

async function loadLocaleObjects() {
  const files = await listJsFiles(localesDir);
  const byCode = new Map();
  for (const file of files) {
    const code = path.basename(file, '.js');
    const module = await importModule(path.join(localesDir, file));
    const locale = module[code] ?? Object.values(module).find((v) => v && typeof v === 'object');
    if (!locale || typeof locale !== 'object' || Array.isArray(locale)) {
      report(`locales/${file}: no locale object export found`);
      continue;
    }
    byCode.set(code, { file, locale });
  }
  return byCode;
}

async function loadQuestionBanks() {
  const files = await listJsFiles(questionsDir);
  const byCode = new Map();
  for (const file of files) {
    const code = path.basename(file, '.js');
    const module = await importModule(path.join(questionsDir, file));
    const questions = module.questions;
    if (!Array.isArray(questions)) {
      report(`questions/${file}: expected an exported \`questions\` array`);
      continue;
    }
    byCode.set(code, { file, questions });
  }
  return byCode;
}

// 1. Locale keys -----------------------------------------------------------
async function checkLocaleKeys(locales) {
  const reference = locales.get('en');
  if (!reference) {
    report('locales/en.js is missing; it is the key contract for every other locale');
    return;
  }
  const referenceKeys = new Set(keyPaths(reference.locale));
  for (const [code, { file, locale }] of locales) {
    if (code === 'en') continue;
    const keys = new Set(keyPaths(locale));
    const missing = [...referenceKeys].filter((key) => !keys.has(key));
    const extra = [...keys].filter((key) => !referenceKeys.has(key));
    if (missing.length > 0) {
      report(`locales/${file}: missing key(s) present in en.js: ${missing.join(', ')}`);
    }
    if (extra.length > 0) {
      report(`locales/${file}: key(s) not present in en.js: ${extra.join(', ')}`);
    }
  }
}

// 2. Question banks --------------------------------------------------------
function checkQuestionBanks(banks) {
  const reference = banks.get('en');
  if (!reference) {
    report('questions/en.js is missing; it is the reference bank');
    return;
  }
  const referenceIds = reference.questions.map((question) => question.id);

  for (const [code, { file, questions }] of banks) {
    for (const [index, question] of questions.entries()) {
      const where = `questions/${file} #${index + 1}`;
      if (!question || typeof question !== 'object') {
        report(`${where}: not an object`);
        continue;
      }
      if (!isNonEmptyString(question.question)) report(`${where} (id ${question.id}): missing question text`);
      if (!isNonEmptyString(question.explanation)) {
        report(`${where} (id ${question.id}): missing explanation`);
      }
      // Markdown questions (trial: experiment/question-message-codes):
      // snippets live in triple-backtick fences inside `question` — legacy
      // code/after fields must not creep back.
      if (question.code !== undefined || question.after !== undefined) {
        report(
          `${where} (id ${question.id}): legacy code/after field — put the snippet in a fenced block in question`,
        );
      }
      if (typeof question.question === 'string') {
        const fences = [...question.question.matchAll(/```[^\n]*\n([\s\S]*?)```/g)];
        const fenceMarkers = (question.question.match(/```/g) ?? []).length;
        if (fenceMarkers !== fences.length * 2) {
          report(`${where} (id ${question.id}): unbalanced code fences in question`);
        }
        for (const fence of fences) {
          if (!isNonEmptyString(fence[1])) {
            report(`${where} (id ${question.id}): empty fenced code block in question`);
          }
        }
        const outsideFences = question.question.replace(/```[^\n]*\n[\s\S]*?```/g, '');
        if ((outsideFences.match(/`/g) ?? []).length % 2 !== 0) {
          report(`${where} (id ${question.id}): unbalanced backticks in question`);
        }
      }
      if (
        typeof question.explanation === 'string' &&
        (question.explanation.match(/`/g) ?? []).length % 2 !== 0
      ) {
        report(`${where} (id ${question.id}): unbalanced backticks in explanation`);
      }
      if (!Array.isArray(question.options) || question.options.length !== 4) {
        report(`${where} (id ${question.id}): expected exactly 4 options`);
      } else if (!question.options.every(isNonEmptyString)) {
        report(`${where} (id ${question.id}): an option is empty`);
      }
      if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex > 3) {
        report(`${where} (id ${question.id}): correctIndex must be an integer in 0..3`);
      }
    }

    if (code === 'en') continue;

    const ids = questions.map((question) => question.id);
    if (ids.length !== referenceIds.length) {
      report(`questions/${file}: ${ids.length} questions, en.js has ${referenceIds.length}`);
      continue;
    }
    const firstIdMismatch = ids.findIndex((id, index) => id !== referenceIds[index]);
    if (firstIdMismatch !== -1) {
      report(
        `questions/${file}: id order differs from en.js at position ${firstIdMismatch + 1} ` +
          `(got ${ids[firstIdMismatch]}, expected ${referenceIds[firstIdMismatch]})`,
      );
      continue;
    }
    const firstAnswerMismatch = questions.findIndex(
      (question, index) => question.correctIndex !== reference.questions[index].correctIndex,
    );
    if (firstAnswerMismatch !== -1) {
      const id = questions[firstAnswerMismatch].id;
      report(
        `questions/${file}: correctIndex for id ${id} differs from en.js ` +
          `(got ${questions[firstAnswerMismatch].correctIndex}, ` +
          `expected ${reference.questions[firstAnswerMismatch].correctIndex})`,
      );
    }
  }
}

// 3. Question types --------------------------------------------------------
async function checkQuestionTypes(banks) {
  const reference = banks.get('en');
  if (!reference) return;

  const typeById = JSON.parse(
    await readFile(path.join(srcDir, 'data', 'questionTypes.json'), 'utf8'),
  );
  const bankIds = new Set(reference.questions.map((question) => String(question.id)));

  for (const id of bankIds) {
    if (!isNonEmptyString(typeById[id])) {
      report(`src/data/questionTypes.json: no type for question id ${id}`);
    }
  }
  for (const id of Object.keys(typeById)) {
    if (!bankIds.has(id)) {
      report(`src/data/questionTypes.json: id ${id} does not exist in questions/en.js`);
    }
    if (!['theoretical', 'practical'].includes(typeById[id])) {
      report(`src/data/questionTypes.json: id ${id} has an invalid type ${JSON.stringify(typeById[id])}`);
    }
  }

  const { questionType } = await importModule(path.join(srcDir, 'data', 'questionTypes.js'));
  for (const question of reference.questions) {
    try {
      questionType(question);
    } catch (error) {
      report(`questionType() failed for id ${question.id}: ${error.message}`);
    }
  }
}

// 4. Topics ----------------------------------------------------------------
async function checkTopics(banks) {
  const registry = JSON.parse(await readFile(path.join(root, 'topics.json'), 'utf8'));
  const slugs = new Set(registry.map((topic) => topic.slug));
  const { questionTopicSlugs } = await importModule(path.join(srcDir, 'data', 'questionTypes.js'));

  for (const [, { file, questions }] of banks) {
    for (const question of questions) {
      const resolved = questionTopicSlugs(question);
      if (resolved.length < 1 || resolved.length > 3) {
        report(`questions/${file}: id ${question.id} resolves to ${resolved.length} topic slug(s) (need 1-3)`);
        continue;
      }
      const unknown = resolved.filter((slug) => !slugs.has(slug));
      if (unknown.length > 0) {
        report(`questions/${file}: id ${question.id} uses unknown topic slug(s): ${unknown.join(', ')}`);
      }
    }
  }

  // 7. Doc links declared by the registry.
  for (const topic of registry) {
    if (!isHttpsUrl(topic.mdnUrl)) {
      report(`topics.json: topic "${topic.slug}" has an invalid https mdnUrl: ${JSON.stringify(topic.mdnUrl)}`);
    }
  }
}

// 5. Bank size -------------------------------------------------------------
function checkBankSize(banks) {
  const reference = banks.get('en');
  if (!reference) return;
  if (reference.questions.length < 25) {
    report(`questions/en.js: only ${reference.questions.length} questions, at least 25 are required`);
  }
}

// 6. Documentation links ---------------------------------------------------
async function checkDocLinks(banks) {
  if (!banks.get('en')) return [];

  const { MDN_TOPICS_BY_ID } = await importModule(path.join(srcDir, 'data', 'mdnTopics.js'));
  const { mdnUrlFor } = await importModule(path.join(srcDir, 'data', 'mdnLinks.js'));

  const urls = new Set();
  for (const [language, { file, questions }] of banks) {
    for (const question of questions) {
      // Questions from the standalone bank carry their own doc link, already
      // matched to the language. Game-only ids still resolve through the map.
      if (question.mdnUrl !== undefined) {
        if (!isHttpsUrl(question.mdnUrl)) {
          report(
            `questions/${file} (id ${question.id}): invalid https mdnUrl ${JSON.stringify(question.mdnUrl)}`,
          );
        } else {
          urls.add(question.mdnUrl);
        }
        continue;
      }
      const topic = MDN_TOPICS_BY_ID[question.id] ?? MDN_TOPICS_BY_ID[String(question.id)];
      if (!isNonEmptyString(topic)) {
        report(`src/data/mdnTopics.js: no MDN topic for question id ${question.id}`);
        continue;
      }
      let url;
      try {
        url = mdnUrlFor(language, question.id);
      } catch (error) {
        report(`mdnUrlFor('${language}', ${question.id}) failed: ${error.message}`);
        continue;
      }
      if (!isHttpsUrl(url)) {
        report(`mdnUrlFor('${language}', ${question.id}) produced an invalid https URL: ${url}`);
        continue;
      }
      urls.add(url);
    }
  }
  return urls;
}

// 8. Theme storage key -----------------------------------------------------
async function checkThemeStorageKey() {
  const html = await readFile(path.join(root, 'index.html'), 'utf8');
  const matches = [...html.matchAll(/localStorage\.getItem\(\s*(['"])([^'"]+)\1\s*\)/g)].map(
    (match) => match[2],
  );
  if (matches.length === 0) {
    report('index.html: no hardcoded localStorage.getItem(...) theme key found');
    return;
  }
  const { STORAGE_KEYS } = await importModule(path.join(srcDir, 'storage.js'));
  for (const key of new Set(matches)) {
    if (key !== STORAGE_KEYS.theme) {
      report(
        `index.html reads localStorage key "${key}" but STORAGE_KEYS.theme is "${STORAGE_KEYS.theme}" ` +
          '(the theme would flash before React runs)',
      );
    }
  }
}

// Opt-in network check -----------------------------------------------------
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetries(url, { attempts = 3, timeoutMs = 15000 } = {}) {
  let lastError = 'no attempt made';
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    for (const method of ['HEAD', 'GET']) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(url, {
          method,
          redirect: 'follow',
          signal: controller.signal,
          headers: { 'user-agent': 'javascript-test-game-verify/1.0' },
        });
        if (response.ok) return { ok: true, status: response.status };
        lastError = `HTTP ${response.status} (${method})`;
        if (response.status !== 403 && response.status !== 405 && response.status !== 501) break;
      } catch (error) {
        lastError = `${method} failed: ${error.message}`;
      } finally {
        clearTimeout(timer);
      }
    }
    if (attempt < attempts) await sleep(500 * attempt);
  }
  return { ok: false, status: lastError };
}

async function checkLiveLinks(urls, { paceMs = 150, concurrency = 4 } = {}) {
  const queue = [...urls];
  const broken = [];
  let done = 0;

  const worker = async () => {
    while (queue.length > 0) {
      const url = queue.shift();
      await sleep(paceMs);
      const result = await fetchWithRetries(url);
      done += 1;
      if (!result.ok) broken.push(`${url} -> ${result.status}`);
      if (done % 50 === 0) console.log(`  ... ${done}/${urls.size} checked`);
    }
  };

  await Promise.all(Array.from({ length: concurrency }, worker));
  return broken;
}

// Main ---------------------------------------------------------------------
const started = Date.now();
console.log('Verifying the JavaScript test game data...');

try {
  const locales = await loadLocaleObjects();
  const banks = await loadQuestionBanks();

  await checkLocaleKeys(locales);
  checkQuestionBanks(banks);
  await checkQuestionTypes(banks);
  await checkTopics(banks);
  checkBankSize(banks);
  const docUrls = await checkDocLinks(banks);
  await checkThemeStorageKey();

  console.log(
    `  locales: ${locales.size}, question files: ${banks.size}, ` +
      `questions: ${banks.get('en')?.questions.length ?? 0}, unique doc URLs: ${docUrls.size}`,
  );

  if (checkLinks) {
    console.log(`Checking ${docUrls.size} unique doc URLs over the network (this is slow)...`);
    const broken = await checkLiveLinks(docUrls);
    for (const entry of broken) report(`broken doc URL: ${entry}`);
    console.log(`  live link check finished: ${docUrls.size - broken.length}/${docUrls.size} OK`);
  }
} catch (error) {
  report(`verify crashed: ${error?.stack ?? error}`);
}

if (failures.length > 0) {
  console.error(`\nverify failed with ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

console.log(`verify OK (${Date.now() - started} ms)${checkLinks ? ' including live links' : ''}`);
