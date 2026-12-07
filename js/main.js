import { getCurrentAir } from './api.js';
import { getLevel, getAdvice } from './aqi.js';

const statusEl = document.querySelector('#status');

try {
  const data = await getCurrentAir(43.8563, 18.4131); // central Sarajevo
  const level = getLevel(data.aqi);

  if (!level) {
    statusEl.textContent = 'No reading available';
  } else {
    statusEl.textContent =
      `AQI ${data.aqi}: ${level.label}\n` +
      `${getAdvice(level.key)}\n` +
      `${data.city.name}, measured ${data.time.s}`;
    statusEl.style.whiteSpace = 'pre-line'; // makes \n show as new lines
    statusEl.style.backgroundColor = level.color;
    statusEl.style.color = level.textColor;
    statusEl.style.padding = '1rem';
  }
} catch (error) {
  console.error(error);
  statusEl.textContent = 'Could not load air quality data.';
}