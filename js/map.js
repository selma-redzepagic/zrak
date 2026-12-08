// shows the stations on a Leaflet map and saves the chosen location 
import { WAQI_TOKEN } from './config.js';
import { LEVELS, getLevel } from './aqi.js';
import { loadSettings, saveSettings } from './storage.js';
import { t } from './i18n.js';

const message = document.getElementById('map-message');
const map = L.map('map').setView([43.8563, 18.4131], 11);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

for (const level of LEVELS) {
  const item = document.createElement('li');
  const swatch = document.createElement('span');
  swatch.style.backgroundColor = level.color;
  item.append(swatch, t(`level_${level.key}`, level.label));
  document.getElementById('legend').append(item);
}

function addStation(s) {
  const aqi = s.aqi === '-' ? null : Number(s.aqi); // this endpoint sends text
  const level = getLevel(aqi);
  if (!level) return;

  const popup = document.createElement('div');
  const info = document.createElement('p');
  info.textContent = `${s.station.name}: AQI ${aqi}, ${level.label}. ${t('measured', 'Measured')} ${s.station.time}`;
  const button = document.createElement('button');
  button.textContent = t('setHome', 'Set as my neighbourhood');
  button.addEventListener('click', () => {
    saveSettings({ ...loadSettings(), lat: s.lat, lon: s.lon });
    message.textContent = `${t('homeSet', 'Neighbourhood set to')} ${s.station.name}`;
  });
  popup.append(info, button);

  L.circleMarker([s.lat, s.lon], { radius: 12, color: '#333', fillColor: level.color, fillOpacity: 0.9 })
    .bindPopup(popup)
    .addTo(map);
}

try {
  const url = `https://api.waqi.info/map/bounds/?latlng=43.75,18.20,43.95,18.55&token=${WAQI_TOKEN}`;
  const json = await (await fetch(url)).json();
  if (json.status !== 'ok') throw new Error(json.data);
  json.data.forEach(addStation);
} catch (error) {
  console.error(error);
  message.textContent = t('stationsError', 'Could not load stations.');
}