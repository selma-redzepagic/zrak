// fills in the Dashboard gauge, advice and station details
import { getAirWithFallback } from './api.js';
import { getLevel, getAdvice } from './aqi.js';
import { loadSettings } from './storage.js';
import { t } from './i18n.js';

const el = id => document.getElementById(id);

function render(data) {
  const level = getLevel(data.aqi);
  if (!level) {
    el('status').textContent = t('noReading', 'No reading available');
    return;
  }

  const settings = loadSettings();
  let advice = getAdvice(level.key, settings.profile);
  if (data.aqi > settings.threshold) {
    advice = `${t('aboveLimit', 'Above your limit of')} ${settings.threshold}. ${advice}`;
  }

  el('aqi-value').textContent = data.aqi;
  el('gauge').style.backgroundColor = level.color;
  el('gauge').style.color = level.textColor;
  el('status').textContent = level.label;
  el('advice').textContent = advice;
  el('pm25').textContent = data.iaqi.pm25?.v ?? '-';
  el('pm10').textContent = data.iaqi.pm10?.v ?? '-';
  el('station').textContent =
    `${data.city.name}, ${t('measured', 'measured')} ${data.time.s}. ` +
    `${t('sources', 'Sources')}: ${data.attributions.map(a => a.name).join(', ')}`;

  if (data.isSample) {
    el('status').textContent += ` (${t('sample', 'SAMPLE DATA, not live')})`;
  }
}

try {
  const { lat = 43.8563, lon = 18.4131 } = loadSettings();
  render(await getAirWithFallback(lat, lon));
} catch (error) {
  console.error(error);
  el('status').textContent = t('airError', 'Could not load air quality data.');
}