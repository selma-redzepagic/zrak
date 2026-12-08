// create, read, update and delete for daily symptom entries
import { getCurrentAir } from './api.js';
import { loadSettings, loadEntries, saveEntries } from './storage.js';
import { t } from './i18n.js';

const SYMPTOMS = ['cough', 'headache', 'eyes', 'breathing'];
const form = document.getElementById('journal-form');
const message = document.getElementById('message');
let editingDate = null;
let chart;

for (const name of SYMPTOMS) {
  const label = document.createElement('label');
  const select = document.createElement('select');
  select.name = name;
  for (const value of ['', 1, 2, 3, 4, 5]) {
    select.add(new Option(value || t('choose', 'Choose'), value));
  }
  label.append(`${t(`symptom_${name}`, name)} `, select);
  document.getElementById('fields').append(label, document.createElement('br'));
}

function makeButton(text, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', onClick);
  return button;
}

function render() {
  const entries = loadEntries().sort((a, b) => a.date.localeCompare(b.date));
  const list = document.getElementById('entries');
  list.replaceChildren();

  for (const entry of entries) {
    const item = document.createElement('li');
    const scores = SYMPTOMS.map(s => `${t(`symptom_${s}`, s)} ${entry[s]}`).join(', ');
    item.append(
      `${entry.date} (AQI ${entry.aqi ?? t('unknown', 'unknown')}): ${scores} `,
      makeButton(t('edit', 'Edit'), () => {
        editingDate = entry.date;
        SYMPTOMS.forEach(s => (form.elements[s].value = entry[s]));
        message.textContent = `${t('editing', 'Editing')} ${entry.date}`;
      }),
      makeButton(t('delete', 'Delete'), () => {
        if (!confirm(`${t('confirmDelete', 'Delete the entry for')} ${entry.date}?`)) return;
        saveEntries(loadEntries().filter(e => e.date !== entry.date));
        form.reset();
        render();
      })
    );
    list.append(item);
  }

  chart?.destroy();
  chart = new Chart(document.getElementById('journal-chart'), {
    type: 'line',
    data: {
      labels: entries.map(e => e.date),
      datasets: [
        { label: 'AQI', data: entries.map(e => e.aqi), yAxisID: 'y' },
        {
          label: t('severity', 'Average symptom severity'),
          data: entries.map(e => SYMPTOMS.reduce((sum, s) => sum + e[s], 0) / SYMPTOMS.length),
          yAxisID: 'severity',
        },
      ],
    },
    options: {
      scales: {
        y: { beginAtZero: true },
        severity: { position: 'right', min: 1, max: 5 },
      },
    },
  });
}

form.addEventListener('reset', () => {
  editingDate = null;
  message.textContent = '';
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (SYMPTOMS.some(s => !form.elements[s].value)) {
    message.textContent = t('rateAll', 'Please rate every symptom.');
    return;
  }

  const scores = Object.fromEntries(SYMPTOMS.map(s => [s, Number(form.elements[s].value)]));
  // sv-SE gives YYYY-MM-DD in local time
  const date = editingDate ?? new Date().toLocaleDateString('sv-SE');
  const old = loadEntries().find(e => e.date === date);
  if (old && !editingDate) {
    message.textContent = t('alreadyLogged', 'Today is already logged. Use Edit.');
    return;
  }

  const submit = form.querySelector('[type="submit"]');
  submit.disabled = true;
  let aqi = old?.aqi ?? null;

  if (!old) {
    try {
      const { lat = 43.8563, lon = 18.4131 } = loadSettings();
      const data = await getCurrentAir(lat, lon);
      if (Number.isFinite(data.aqi)) aqi = data.aqi;
    } catch (error) {
      console.error(error);
    }
  }

  const others = loadEntries().filter(e => e.date !== date);
  saveEntries([...others, { date, aqi, ...scores }]);
  form.reset();
  render();
  submit.disabled = false;
  message.textContent = t('saved', 'Saved.');
});

render();