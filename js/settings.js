import { loadSettings, saveSettings } from './storage.js';

const form = document.querySelector('#settings-form');
const profile = document.querySelector('#profile');
const threshold = document.querySelector('#threshold');
const message = document.querySelector('#message');

const saved = loadSettings();
profile.value = saved.profile;
threshold.value = saved.threshold;

form.addEventListener('submit', event => {
  event.preventDefault(); // stop the page reloading

  const value = Number(threshold.value);
  if (!Number.isInteger(value) || value < 1 || value > 500) {
    message.textContent = 'Enter a whole number from 1 to 500.';
    return;
  }

  saveSettings({ profile: profile.value, threshold: value });
  message.textContent = 'Saved.';
});