import { getCurrentAir } from './api.js';

const statusEl = document.querySelector('#status');

try {
  const data = await getCurrentAir(43.8563, 18.4131); // central Sarajevo
  console.log(data);
  // your task goes here
} catch (error) {
  console.error(error);
  statusEl.textContent = 'Could not load air quality data.';
}