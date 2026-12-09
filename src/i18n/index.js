import { en as enUI } from './locales/en.js';
import { fr as frUI } from './locales/fr.js';
import { zh as zhUI } from './locales/zh.js';
import { ru as ruUI } from './locales/ru.js';

import { questionType, questionTopicSlugs } from '../data/questionTypes.js';
import { mdnUrlFor } from '../data/mdnLinks.js';

// To add a language: create locales/<code>.js + questions/<code>.js
// (same question ids/options order/correctIndex as en.js), then register
// the language here. The rest of the app picks it up automatically.
export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
];

export const DEFAULT_LANGUAGE = 'en';

const uiByLanguage = { en: enUI, fr: frUI, zh: zhUI, ru: ruUI };

// Question banks are loaded on demand so each language is its own chunk.
// The UI strings above stay statically imported: they are tiny and needed
// synchronously to render the first paint.
const questionLoaders = {
  en: () => import('./questions/en.js'),
  fr: () => import('./questions/fr.js'),
  zh: () => import('./questions/zh.js'),
  ru: () => import('./questions/ru.js'),
};

const questionsByLanguage = new Map(); // language -> Promise<question[]>

export function isSupportedLanguage(code) {
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === code);
}

export function getUI(language) {
  return uiByLanguage[language] ?? enUI;
}

// Async, cached per language. Resolves to the mapped question list (type,
// topics and a language-matched mdnUrl added to every question).
export function loadQuestions(language) {
  const sourceLanguage = questionLoaders[language] ? language : DEFAULT_LANGUAGE;
  const cached = questionsByLanguage.get(sourceLanguage);
  if (cached) return cached;

  const pending = questionLoaders[sourceLanguage]()
    .then((module) =>
      module.questions.map((question) => ({
        ...question,
        type: questionType(question),
        topics: questionTopicSlugs(question),
        // Questions carry their own language-matched doc link; ids without one
        // (game-only questions) resolve through the MDN topic map.
        mdnUrl: question.mdnUrl ?? mdnUrlFor(sourceLanguage, question.id),
      })),
    )
    .catch((error) => {
      // Never keep a failed load in the cache, so a retry can succeed.
      questionsByLanguage.delete(sourceLanguage);
      throw error;
    });

  questionsByLanguage.set(sourceLanguage, pending);
  return pending;
}

// Pick a language: explicit saved choice first, then the browser language
// (e.g. "fr-CA" -> "fr", "zh-CN" -> "zh"), then the default.
export function detectLanguage(savedLanguage) {
  if (isSupportedLanguage(savedLanguage)) return savedLanguage;
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of browserLanguages) {
    const browserLanguage = (raw || '').toLowerCase();
    const match = SUPPORTED_LANGUAGES.find((lang) => browserLanguage.startsWith(lang.code));
    if (match) return match.code;
  }
  return DEFAULT_LANGUAGE;
}

// Replace "{name}" placeholders: format('Hi {name}', { name: 'Sam' }) -> "Hi Sam"
export function format(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    String(params[key] ?? `{${key}}`),
  );
}

// Plural form index for a count. English and French need two forms,
// Russian three, Chinese a single one.
export function pluralIndex(language, count) {
  if (language === 'zh') return 0;
  if (language === 'ru') {
    const n = Math.abs(count) % 100;
    const last = n % 10;
    if (n > 10 && n < 20) return 2;
    if (last > 1 && last < 5) return 1;
    if (last === 1) return 0;
    return 2;
  }
  return count === 1 ? 0 : 1;
}

// Locale entry may be a single string (no plural) or an array of forms;
// `{count}`/`{lives}` are filled in after the right form is picked.
export function plural(entry, language, count, params = {}) {
  const forms = Array.isArray(entry) ? entry : [entry];
  const form = forms[Math.min(pluralIndex(language, count), forms.length - 1)];
  return format(form, { count, ...params });
}
