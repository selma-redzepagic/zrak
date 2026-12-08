// switches between English and Bosnian
import { translations } from './translations.js';
import './theme.js';

export const lang = localStorage.getItem('zrak.lang') === 'bs' ? 'bs' : 'en';

const words = translations[lang];

export const t = (key, fallback = key) => words[key] ?? fallback;

document.documentElement.lang = lang;
document.querySelectorAll('[data-i18n]').forEach(element => {
  const text = words[element.dataset.i18n];
  if (text) element.textContent = text;
});

const toggle = document.createElement('button');
toggle.type = 'button';
toggle.textContent = lang === 'en' ? 'Bosanski' : 'English';
toggle.addEventListener('click', () => {
  localStorage.setItem('zrak.lang', lang === 'en' ? 'bs' : 'en');
  location.reload();
});
document.querySelector('nav').append(toggle);