#!/usr/bin/env node
// Trial extractor (branch: experiment/question-message-codes).
//
// Splits the texts of the first N questions (default 30) out of
// src/i18n/questions/<code>.js into a coded message catalog
// src/i18n/messages/<code>.js:
//
//   "q001": { "question": "...", "options": [...], "explanation": "..." }
//
// The questions file keeps only a compact skeleton per coded question
// ({ id, code, correctIndex, mdnUrl, topics, ... }) and expands the codes
// back into full question objects at module load, so the exported
// `questions` array is unchanged and no app code needs to know about codes.
// Questions after the first N stay inline, untouched.
//
// Re-running is safe (the export is already resolved) and idempotent:
//   node scripts/extract-question-messages.mjs            # first 30
//   node scripts/extract-question-messages.mjs --limit=100
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const questionsDir = path.join(root, 'src', 'i18n', 'questions');
const messagesDir = path.join(root, 'src', 'i18n', 'messages');

const limitArg = process.argv.find((arg) => arg.startsWith('--limit='));
const limit = limitArg ? Number(limitArg.slice('--limit='.length)) : 30;
if (!Number.isInteger(limit) || limit < 1) {
  console.error(`Invalid --limit value: ${limitArg ?? '(missing)'}`);
  process.exit(2);
}

const LANGUAGE_NAMES = { en: 'English', fr: 'Français', zh: '中文', ru: 'Русский' };
const codeFor = (id) => `q${String(id).padStart(3, '0')}`;
const pretty = (value) => JSON.stringify(value, null, 2);

function skeletonOf(question) {
  // Keep every non-text field, with the code right after the id.
  const skeleton = { id: question.id, code: codeFor(question.id) };
  for (const [key, value] of Object.entries(question)) {
    // Text fields (question/options/explanation, plus legacy code/after
    // if present) belong in the message catalog, not the skeleton.
    if (key === 'id' || key === 'code' || key === 'after' || key === 'question' || key === 'options' || key === 'explanation') {
      continue;
    }
    skeleton[key] = value;
  }
  return skeleton;
}

function codedBlock(coded) {
  // One line per coded question: this section is an index, not prose.
  const entries = coded.map((entry) => `  ${JSON.stringify(entry)}`);
  return `const CODED_QUESTIONS = [\n${entries.join(',\n')},\n];`;
}

function questionsFile(code, coded, inline) {
  const languageName = LANGUAGE_NAMES[code] ?? code;
  const lines = [
    `// ${languageName} questions. Keep the same ids, options order and correctIndex`,
    `// in every other language file - only the texts are translated.`,
    `//`,
    `// TRIAL (experiment/question-message-codes): the first ${coded.length} questions are`,
    `// coded - their texts live in ../messages/${code}.js under "${codeFor(coded[0].id)}"...`,
    `// and this file only carries the skeleton (id, code, metadata). The rest stay`,
    `// inline. To change a coded question's wording, edit the message catalog; to`,
    `// change its metadata (correctIndex, topics, mdnUrl), edit the skeleton here.`,
    `// Regenerate with: node scripts/extract-question-messages.mjs --limit=${coded.length}`,
    `import { messages as messageCatalog } from '../messages/${code}.js';`,
    ``,
    codedBlock(coded),
    ``,
    `function expandCodedQuestion(entry) {`,
    `  const messages = messageCatalog[entry.code];`,
    `  if (!messages) {`,
    '    throw new Error(`questions/' + code + '.js: no message for code "${entry.code}" (id ${entry.id})`);',
    `  }`,
    `  const { code, ...rest } = entry;`,
    `  return { ...rest, question: messages.question, options: messages.options, explanation: messages.explanation };`,
    `}`,
    ``,
    `const INLINE_QUESTIONS = ${pretty(inline)};`,
    ``,
    `export const questions = [...CODED_QUESTIONS.map(expandCodedQuestion), ...INLINE_QUESTIONS];`,
    ``,
  ];
  return lines.join('\n');
}

function messagesFile(code, messages) {
  const languageName = LANGUAGE_NAMES[code] ?? code;
  const codes = Object.keys(messages);
  const lines = [
    `// ${languageName} texts for the coded questions in ../questions/${code}.js.`,
    `// Trial (experiment/question-message-codes): keys are codes ("${codes[0]}" =`,
    `// question id ${Number(codes[0].slice(1))}), values are the question,`,
    `// options and explanation shown in the game. Question texts use a small`,
    `// markdown subset: blank-line paragraphs, fenced code blocks and backtick`,
    `// inline spans. Edit wording here; keep codes stable.`,
    `export const messages = ${pretty(messages)};`,
    ``,
  ];
  return lines.join('\n');
}

await mkdir(messagesDir, { recursive: true });

const files = (await readdir(questionsDir)).filter((file) => file.endsWith('.js')).sort();
for (const file of files) {
  const code = path.basename(file, '.js');
  const module = await import(pathToFileURL(path.join(questionsDir, file)).href);
  const questions = module.questions;
  if (!Array.isArray(questions) || questions.length < limit) {
    console.error(`questions/${file}: expected at least ${limit} questions`);
    process.exit(1);
  }
  const codedQuestions = questions.slice(0, limit);
  const messages = {};
  for (const question of codedQuestions) {
    messages[codeFor(question.id)] = {
      question: question.question,
      options: question.options,
      explanation: question.explanation,
    };
  }
  const coded = codedQuestions.map(skeletonOf);
  const inline = questions.slice(limit);

  await writeFile(path.join(messagesDir, `${code}.js`), messagesFile(code, messages));
  await writeFile(path.join(questionsDir, file), questionsFile(code, coded, inline));
  console.log(`questions/${file}: coded ${coded.length} (${codeFor(codedQuestions[0].id)}..${codeFor(codedQuestions[codedQuestions.length - 1].id)}), inline ${inline.length}; messages/${code}.js written`);
}
console.log('done');
