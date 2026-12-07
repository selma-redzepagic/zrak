import { loadSettings } from './storage.js';
const { lat = 43.8563, lon = 18.4131 } = loadSettings();

const URL_TREND =
  'https://air-quality-api.open-meteo.com/v1/air-quality' +
  '?latitude=43.8563&longitude=18.4131&hourly=us_aqi' +
  '&past_days=7&forecast_days=1&timezone=Europe%2FSarajevo';

let chart;

function draw(points) {
  chart?.destroy(); // remove the old chart before drawing a new one
  chart = new Chart(document.getElementById('trend'), {
    type: 'line',
    data: {
      labels: points.map(p => p.time.slice(5).replace('T', ' ')),
      datasets: [{ label: 'US AQI', data: points.map(p => p.aqi), pointRadius: 0 }],
    },
  });
}

try {
  const response = await fetch(URL_TREND);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const { hourly } = await response.json();

  // pair each time with its value, and drop hours still in the future
  const points = hourly.time
    .map((time, i) => ({ time, aqi: hourly.us_aqi[i] }))
    .filter(p => new Date(p.time) <= new Date());

  draw(points.slice(-24));
  document.getElementById('btn-24h').addEventListener('click', () => draw(points.slice(-24)));
  document.getElementById('btn-7d').addEventListener('click', () => draw(points.slice(-24 * 7)));
} catch (error) {
  console.error(error);
  document.getElementById('chart-message').textContent = 'Could not load the trend.';
}