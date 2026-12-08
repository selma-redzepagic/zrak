// validates, saves and resets user settings
import { loadSettings, saveSettings, clearSettings } from './storage.js';
import { t } from './i18n.js';

const form = document.querySelector('#settings-form');
const profile = document.querySelector('#profile');
const threshold = document.querySelector('#threshold');
const message = document.querySelector('#message');

const saved = loadSettings();
profile.value = saved.profile;
threshold.value = saved.threshold;

form.addEventListener('submit', event => {
  event.preventDefault();

  const value = Number(threshold.value);
  if (!Number.isInteger(value) || value < 1 || value > 500) {
    message.textContent = t('thresholdError', 'Enter a whole number from 1 to 500.');
    return;
  }

  // keep the saved location
  saveSettings({ ...loadSettings(), profile: profile.value, threshold: value });
  message.textContent = t('saved', 'Saved.');
});

document.querySelector('#clear').addEventListener('click', () => {
  if (!confirm(t('confirmReset', 'Reset your settings to default?'))) return;

  clearSettings();
  const defaults = loadSettings();
  profile.value = defaults.profile;
  threshold.value = defaults.threshold;
  message.textContent = t('resetDone', 'Settings reset.');
});