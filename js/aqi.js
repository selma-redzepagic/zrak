// turns an AQI number into a level, colour and advice
import { t } from './i18n.js';

export const LEVELS = [
  { max: 50,       key: 'good',          label: 'Good',                           color: '#009966', textColor: '#000' },
  { max: 100,      key: 'moderate',      label: 'Moderate',                       color: '#ffde33', textColor: '#000' },
  { max: 150,      key: 'sensitive',     label: 'Unhealthy for sensitive groups', color: '#ff9933', textColor: '#000' },
  { max: 200,      key: 'unhealthy',     label: 'Unhealthy',                      color: '#cc0033', textColor: '#fff' },
  { max: 300,      key: 'veryUnhealthy', label: 'Very unhealthy',                 color: '#660099', textColor: '#fff' },
  { max: Infinity, key: 'hazardous',     label: 'Hazardous',                      color: '#7e0023', textColor: '#fff' },
];

const ADVICE = {
  good:          { general: 'Enjoy your time outside.',        sensitive: 'A good day to be outside.' },
  moderate:      { general: 'Fine for most people.',           sensitive: 'Consider shorter outdoor exercise.' },
  sensitive:     { general: 'Watch for coughing or irritation.', sensitive: 'Limit long or hard activity outdoors.' },
  unhealthy:     { general: 'Limit time outdoors.',            sensitive: 'Avoid outdoor exertion.' },
  veryUnhealthy: { general: 'Avoid outdoor exertion.',         sensitive: 'Stay indoors if you can.' },
  hazardous:     { general: 'Stay indoors.',                   sensitive: 'Stay indoors and keep windows closed.' },
};

export function getLevel(aqi) {
  if (!Number.isFinite(aqi)) return null;
  // first level whose upper limit fits
  const level = LEVELS.find(l => aqi <= l.max);
  return { ...level, label: t(`level_${level.key}`, level.label) };
}

export function getAdvice(levelKey, profile = 'general') {
  const group = profile === 'general' ? 'general' : 'sensitive';
  return t(`advice_${levelKey}_${group}`, ADVICE[levelKey][group]);
}