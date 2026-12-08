// gets the current reading from WAQI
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

export async function getAirWithFallback(lat, lon) {
  try {
    return await getCurrentAir(lat, lon);
  } catch (error) {
    console.warn('Live data failed, using sample data:', error);
    const response = await fetch('data/fallback.json');
    if (!response.ok) throw new Error('Fallback file not found');
    return response.json();
  }
}