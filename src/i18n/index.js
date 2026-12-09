import { en as enUI } from './locales/en.js';
import { fr as frUI } from './locales/fr.js';
import { zh as zhUI } from './locales/zh.js';
import { ru as ruUI } from './locales/ru.js';

import { questions as enQuestions } from './questions/en.js';
import { questions as frQuestions } from './questions/fr.js';
import { questions as zhQuestions } from './questions/zh.js';
import { questions as ruQuestions } from './questions/ru.js';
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
const questionsByLanguage = {
  en: enQuestions,
  fr: frQuestions,
  zh: zhQuestions,
  ru: ruQuestions,
};

export function isSupportedLanguage(code) {
  return SUPPORTED_LANGUAGES.some((lang) => lang.code === code);
}

export function getUI(language) {
  return uiByLanguage[language] ?? enUI;
}

export function getQuestions(language) {
  const sourceLanguage = questionsByLanguage[language] ? language : DEFAULT_LANGUAGE;
  const sourceQuestions = questionsByLanguage[sourceLanguage];
  return sourceQuestions.map((question) => ({
    ...question,
    type: questionType(question),
    topics: questionTopicSlugs(question),
    mdnUrl: mdnUrlFor(sourceLanguage, question.id),
  }));
}

// Pick a language: explicit saved choice first, then the browser language
// (e.g. "fr-CA" -> "fr", "zh-CN" -> "zh"), then the default.
export function detectLanguage(savedLanguage) {
  if (isSupportedLanguage(savedLanguage)) return savedLanguage;
  const browserLanguage = (navigator.language || '').toLowerCase();
  const match = SUPPORTED_LANGUAGES.find((lang) =>
    browserLanguage.startsWith(lang.code),
  );
  return match ? match.code : DEFAULT_LANGUAGE;
}

// Replace "{name}" placeholders: format('Hi {name}', { name: 'Sam' }) -> "Hi Sam"
export function format(template, params = {}) {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    String(params[key] ?? `{${key}}`),
  );
}
