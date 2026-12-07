import { getAirWithFallback } from './api.js';
import { getLevel, getAdvice } from './aqi.js';

// shortcut for finding an element by its id
const el = id => document.getElementById(id);

function render(data) {
  const level = getLevel(data.aqi);
  if (!level) {
    el('status').textContent = 'No reading available';
    return;
  if (data.isSample) {
  el('status').textContent += ' (SAMPLE DATA, not live)';
}  
  }

  el('aqi-value').textContent = data.aqi;
  el('gauge').style.backgroundColor = level.color;
  el('gauge').style.color = level.textColor;
  el('status').textContent = level.label;
  el('advice').textContent = getAdvice(level.key);
  el('pm25').textContent = data.iaqi.pm25?.v ?? '-';
  el('pm10').textContent = data.iaqi.pm10?.v ?? '-';
  el('station').textContent =
    `${data.city.name}, measured ${data.time.s}. ` +
    `Sources: ${data.attributions.map(a => a.name).join(', ')}`;
}

try {
  render(await getAirWithFallback(43.8563, 18.4131));
} catch (error) {
  console.error(error);
  el('status').textContent = 'Could not load air quality data.';
}