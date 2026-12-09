// Regenerates src/data/questionTypes.json.
//
// This is a dev-time generator, NOT part of the build or of `npm run verify`.
// It reads the authoritative question-type data from the standalone bank that
// lives next to this game:
//
//   ../question_banks/javascript_test_game/   (ids 31-1552, explicit `type`)
//
// Ids 1-30 exist only in this game, so their classification is kept here as an
// explicit literal (18 theoretical, 12 practical).
//
// Usage (from the game folder, with the sibling bank present):
//   node scripts/generate-question-types.mjs
//
// The generated JSON is committed so the game stays self-contained and
// deployable on its own: nothing under src/ imports the bank at runtime.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { allQuestions } from '../../question_banks/javascript_test_game/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const outputFile = path.join(here, '..', 'src', 'data', 'questionTypes.json');

// Ids 1-30 live only in this game; they are not part of the standalone bank.
const TYPE_BY_ID_FOR_GAME_ONLY_QUESTIONS = {
  1: 'theoretical',
  3: 'theoretical',
  5: 'theoretical',
  7: 'theoretical',
  8: 'theoretical',
  9: 'theoretical',
  11: 'theoretical',
  15: 'theoretical',
  16: 'theoretical',
  18: 'theoretical',
  20: 'theoretical',
  21: 'theoretical',
  22: 'theoretical',
  24: 'theoretical',
  26: 'theoretical',
  27: 'theoretical',
  28: 'theoretical',
  30: 'theoretical',

  2: 'practical',
  4: 'practical',
  6: 'practical',
  10: 'practical',
  12: 'practical',
  13: 'practical',
  14: 'practical',
  17: 'practical',
  19: 'practical',
  23: 'practical',
  25: 'practical',
  29: 'practical',
};

const VALID_TYPES = new Set(['theoretical', 'practical']);

const typeById = { ...TYPE_BY_ID_FOR_GAME_ONLY_QUESTIONS };

for (const question of allQuestions) {
  if (!VALID_TYPES.has(question.type)) {
    throw new Error(`Bank question ${question.id} has an invalid type: ${question.type}`);
  }
  const key = String(question.id);
  if (key in typeById) {
    throw new Error(`Question id ${question.id} is classified twice`);
  }
  typeById[key] = question.type;
}

const ids = Object.keys(typeById)
  .map(Number)
  .sort((a, b) => a - b);

const ordered = Object.fromEntries(ids.map((id) => [String(id), typeById[String(id)]]));

const counts = ids.reduce(
  (accumulator, id) => {
    accumulator[ordered[String(id)]] += 1;
    return accumulator;
  },
  { theoretical: 0, practical: 0 },
);

const body = ids.map((id) => `  ${JSON.stringify(String(id))}: ${JSON.stringify(ordered[String(id)])}`);
const json = `{\n${body.join(',\n')}\n}\n`;

await writeFile(outputFile, json, 'utf8');

console.log(`Wrote ${path.relative(path.join(here, '..'), outputFile)}`);
console.log(`ids: ${ids.length} (${ids[0]}-${ids[ids.length - 1]})`);
console.log(`theoretical: ${counts.theoretical}, practical: ${counts.practical}`);
