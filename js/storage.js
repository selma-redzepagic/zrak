// reads and writes settings and journal data in localStorage
const KEY = 'zrak.settings';
const DEFAULTS = { profile: 'general', threshold: 150 };

export function loadSettings() {
  try {
    // saved values override the defaults
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(settings) {
  localStorage.setItem(KEY, JSON.stringify(settings));
}

const JOURNAL_KEY = 'zrak.journal';

export function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(JOURNAL_KEY)) ?? [];
  } catch {
    return [];
  }
}

export function saveEntries(entries) {
  localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries));
}

export function clearSettings() {
  localStorage.removeItem(KEY);
}