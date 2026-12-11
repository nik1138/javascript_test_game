#!/usr/bin/env node
// Trial converter (branch: experiment/question-message-codes).
//
// Converts question texts to a small markdown subset — blank-line
// paragraphs as text, triple-backtick fences as code blocks, backtick
// spans as inline code — replacing the structured code/after fields:
//
//   "What does this print?\n\n```\nconst limit = 3;\ntry {\n…\n```"
//
// Sources, in order:
//   1. existing code/after splits (question + code [+ after])
//   2. snippet-first questions (HTML snippet, question line, JS snippet;
//      ids 1402-1419): two fences with the question text between
//   3. three-paragraph text/code/text questions (id 26 shape, if unsplit)
//   4. single-newline prompt+code questions (prompt line, then code lines
//      with no blank line): first line is the prompt, the rest is fenced
//
// Everything else keeps its original text. Options and explanations are
// untouched (backticks there stay literal/inline-rendered separately).
// Re-running is safe: questions already containing fences are left alone.
// After converting, run scripts/extract-question-messages.mjs to restore
// the coded first-30 skeleton format around the new texts.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const questionsDir = path.join(root, 'src', 'i18n', 'questions');
const FENCE = '```';
const fence = (code) => `${FENCE}\n${code}\n${FENCE}`;

const codeLike = (line) =>
  /[;{}()=]/.test(line) ||
  /^\s*(const|let|var|function|return|if|for|while|try|catch|class|import|export|console\.|new |await |yield )/.test(line);
const proseQuestionLine = (line) => /[?？]\s*$/.test(line) && !codeLike(line);
const nonEmptyLines = (text) => text.split('\n').filter((l) => l.trim() !== '');

function assertLinesPreserved(q, markdown, where) {
  const expected = q.after
    ? [q.question, ...nonEmptyLines(q.code), q.after]
    : q.code
      ? [q.question, ...nonEmptyLines(q.code)]
      : nonEmptyLines(q.question);
  const actual = nonEmptyLines(markdown).filter((l) => l.trim() !== FENCE);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(
      `${where}: conversion lost or invented lines\n  expected: ${JSON.stringify(expected)}\n  actual:   ${JSON.stringify(actual)}`,
    );
  }
}

function toMarkdown(q, where) {
  const text = q.question;
  if (text.includes(FENCE)) return { markdown: text, kind: 'already' };
  if (q.after) {
    if (q.code.includes(FENCE)) return { markdown: text, kind: 'skip-fence-in-code' };
    return { markdown: [q.question, fence(q.code), q.after].join('\n\n'), kind: 'code+after' };
  }
  if (q.code) {
    if (q.code.includes(FENCE)) return { markdown: text, kind: 'skip-fence-in-code' };
    return { markdown: `${q.question}\n\n${fence(q.code)}`, kind: 'code' };
  }

  const lines = nonEmptyLines(text);

  // Snippet-first: HTML/code line(s), a prose question line, then JS lines.
  const proseAt = lines.findIndex((l, i) => i > 0 && proseQuestionLine(l));
  const snippetFirst =
    (lines[0]?.startsWith('HTML:') || lines[0]?.startsWith('HTML :') || lines[0]?.startsWith('<')) &&
    proseAt > 0 &&
    proseAt < lines.length - 1;
  if (snippetFirst) {
    const before = lines.slice(0, proseAt).join('\n');
    const after = lines.slice(proseAt + 1).join('\n');
    if (before.includes(FENCE) || after.includes(FENCE)) return { markdown: text, kind: 'skip-fence-in-code' };
    return {
      markdown: [fence(before), lines[proseAt], fence(after)].join('\n\n'),
      kind: 'snippet-first',
    };
  }

  // Three blank-line paragraphs: text / code / text.
  const paras = text.split('\n\n');
  if (paras.length === 3) {
    const middleLines = nonEmptyLines(paras[1]);
    const middleIsCode =
      middleLines.length > 0 &&
      middleLines.filter(codeLike).length >= Math.ceil(middleLines.length * 0.6);
    if (middleIsCode && proseQuestionLine(paras[2].trim())) {
      return { markdown: [paras[0], fence(paras[1]), paras[2]].join('\n\n'), kind: 'three-paragraph' };
    }
  }

  // Single-newline prompt + code (no blank lines anywhere).
  if (!text.includes('\n\n') && lines.length >= 2) {
    const [first, ...rest] = lines;
    const last = rest[rest.length - 1];
    if (
      /[:?：？]\s*$/.test(first) &&
      rest.filter(codeLike).length >= Math.ceil(rest.length * 0.6) &&
      !proseQuestionLine(last)
    ) {
      return { markdown: `${first}\n\n${fence(rest.join('\n'))}`, kind: 'single-newline' };
    }
  }

  return { markdown: text, kind: 'unchanged' };
}

for (const code of ['en', 'fr', 'zh', 'ru']) {
  const { questions } = await import(
    pathToFileURL(path.join(questionsDir, `${code}.js`)).href
  );
  const counts = {};
  const converted = { 'snippet-first': [], 'single-newline': [] };
  const transformed = questions.map((q) => {
    const { markdown, kind } = toMarkdown(q, `${code} id ${q.id}`);
    counts[kind] = (counts[kind] ?? 0) + 1;
    if (converted[kind]) converted[kind].push(q.id);
    if (kind !== 'already' && kind !== 'unchanged') {
      assertLinesPreserved(q, markdown, `${code} id ${q.id}`);
    }
    const out = {};
    for (const [key, value] of Object.entries(q)) {
      if (key === 'code' || key === 'after') continue;
      out[key] = key === 'question' ? markdown : value;
    }
    return out;
  });

  await writeFile(
    path.join(questionsDir, `${code}.js`),
    `// ${code} questions (markdown trial, pre-extraction full-inline form).\nexport const questions = ${JSON.stringify(transformed, null, 2)};\n`,
  );
  console.log(
    `${code}: ${JSON.stringify(counts)} snippet-first=[${converted['snippet-first'].join(', ')}] single-newline count=${converted['single-newline'].length}`,
  );
}
console.log('done — now run: node scripts/extract-question-messages.mjs');
