import { WAQI_TOKEN } from './config.js';

export async function getCurrentAir(lat, lon) {
  const url = `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${WAQI_TOKEN}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const json = await response.json();
  // WAQI reports its own errors in the "status" field
  if (json.status !== 'ok') throw new Error(json.data);

  return json.data;
}