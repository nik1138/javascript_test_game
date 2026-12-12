export const STORAGE_KEYS = {
  theme: 'js-test-game-theme',
  language: 'js-test-game-language',
  questionMode: 'js-test-game-question-mode',
  questionTopics: 'js-test-game-question-topics',
  gameMode: 'js-test-game-game-mode',
  timer: 'js-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
