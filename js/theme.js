// light and dark mode
const KEY = 'zrak.theme';
const dark = localStorage.getItem(KEY) === 'dark';

document.documentElement.dataset.theme = dark ? 'dark' : 'light';

// make chart text and grid lines readable on a dark background
if (dark && window.Chart) {
  Chart.defaults.color = '#e6eef0';
  Chart.defaults.borderColor = '#33474f';
}

const button = document.createElement('button');
button.type = 'button';
button.textContent = dark ? '☀️' : '🌙';
button.setAttribute('aria-label', dark ? 'Light mode' : 'Dark mode');
button.addEventListener('click', () => {
  localStorage.setItem(KEY, dark ? 'light' : 'dark');
  location.reload(); // so the charts redraw in the new colours
});
document.querySelector('nav').append(button);