// One language-matched, question-specific MDN reference per question id.
// The topic map is generated from the English MDN links of the question bank;
// URLs are produced for every supported locale. Content ids are shared across
// all translations.
//
// `scripts/verify.mjs` checks that every question id resolves to a topic here
// (offline, on every build and in CI); `node scripts/verify.mjs --links`
// additionally performs real HTTP checks of every unique doc URL.
import { MDN_TOPICS_BY_ID } from './mdnTopics.js';

export { MDN_TOPICS_BY_ID };

// Some translated MDN pages use a different slug, or a broader translated
// page when a narrower page has not been localized.
export const MDN_TOPIC_OVERRIDES_BY_LANGUAGE = {
  fr: {
    14: 'Web/JavaScript/Reference/Execution_model',
  },
  ru: {
    19: 'Web/JavaScript/Guide/Expressions_and_operators',
  },
};

export const MDN_LANGUAGE_BY_APP_LANGUAGE = {
  en: 'en-US',
  fr: 'fr',
  zh: 'zh-CN',
  ru: 'ru',
};

// MDN does not translate every page. These exact topics returned 404 in the
// link check for the listed locale, so they deliberately fall back to English
// instead of shipping a broken link.
export const MDN_MISSING_TRANSLATIONS = {
  fr: [
    'Web/API/FocusEvent/relatedTarget',
    'Web/API/PromiseRejectionEvent',
    'Web/API/StorageEvent',
    'Web/API/structuredClone',
    'Web/JavaScript/EventLoop',
    'Web/JavaScript/Event_loop',
    'Web/JavaScript/Reference/Operators/Comparison_Operators',
  ],
  'zh-CN': ['Web/JavaScript/Reference/Operators/Comparison_Operators'],
  ru: [
    'Web/API/CustomEvent',
    'Web/API/FocusEvent/relatedTarget',
    'Web/API/Headers',
    'Web/API/PromiseRejectionEvent',
    'Web/API/Response/json',
    'Web/API/StorageEvent',
    'Web/API/queueMicrotask',
    'Web/API/structuredClone',
    'Web/JavaScript/Reference/Global_Objects/Array/findLast',
    'Web/JavaScript/Reference/Global_Objects/Error/cause',
    'Web/JavaScript/Reference/Global_Objects/Map',
    'Web/JavaScript/Reference/Global_Objects/Object/hasOwn',
    'Web/JavaScript/Reference/Global_Objects/Symbol/asyncIterator',
    'Web/JavaScript/Reference/Operators/Comparison_Operators',
    'Web/JavaScript/Reference/Operators/Exponentiation',
    'Web/JavaScript/Reference/Operators/Remainder',
    'Web/JavaScript/Reference/Operators/Subtraction',
    'Web/JavaScript/Reference/Operators/Unary_plus',
    'Web/JavaScript/Reference/Operators/import',
    'Web/JavaScript/Reference/Statements/async_function*',
  ],
};

export function mdnUrlFor(language, id) {
  const topic =
    MDN_TOPIC_OVERRIDES_BY_LANGUAGE[language]?.[id] ??
    MDN_TOPIC_OVERRIDES_BY_LANGUAGE[language]?.[String(id)] ??
    MDN_TOPICS_BY_ID[id] ??
    MDN_TOPICS_BY_ID[String(id)];
  if (!topic) {
    // Never fall back to a generic landing page: a wrong link is worse than a
    // loud failure. `npm run verify` catches a missing id before any build.
    throw new Error(
      `No MDN topic for question id ${id}. Add it to src/data/mdnTopics.js ` +
        '(or to MDN_TOPIC_OVERRIDES_BY_LANGUAGE).',
    );
  }
  const mdnLanguage = MDN_LANGUAGE_BY_APP_LANGUAGE[language] ?? 'en-US';
  const resolvedLanguage = MDN_MISSING_TRANSLATIONS[mdnLanguage]?.includes(topic)
    ? 'en-US'
    : mdnLanguage;
  return `https://developer.mozilla.org/${resolvedLanguage}/docs/${topic}`;
}
