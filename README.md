# Zrak

**Zrak** is a small web app that shows Sarajevo's air quality in plain language, helps you decide what to do about it, and lets you track how it affects your own health.

Sarajevo regularly ranks among the most polluted cities in Europe in winter. The cause is a mix of its valley location, temperature inversions, household heating with coal and wood, and traffic. Zrak turns raw station data into something a resident can act on: a colour-coded reading, advice tailored to who you are, and a way to report illegal burning.

Built as the final project for **CS412 Web Application Development** (Fall 2026) at the International University of Sarajevo. The topic is social responsibility, and the app uses only HTML, CSS and JavaScript, with no framework and no backend.

## Demo

https://github.com/user-attachments/assets/99d66c47-4599-4f9b-8c20-92638745fd70

## Features

- **Dashboard** – the current AQI for your chosen location, shown as a colour-coded gauge with a health level, PM2.5 and PM10 readings, the measuring station and its data sources. A 24-hour / 7-day trend chart sits below it.
- **Map** – live monitoring stations across the Sarajevo area on an OpenStreetMap map, each coloured by its current AQI. Tap a station and choose *Set as my neighbourhood* to make the dashboard follow it.
- **Health journal** – log how you feel each day (cough, headache, irritated eyes, breathing) on a 1–5 scale. Each entry is stored with the AQI at the time, and a chart compares AQI against your average symptom severity so you can see whether bad air days line up with bad days for you. Entries can be edited or deleted.
- **Personalised advice** – choose a sensitivity profile (general, asthma, child, elderly) and set your own "warn me above AQI" limit in Settings. The dashboard advice changes accordingly and tells you when you are above your limit.
- **Learn** – why Sarajevo's air is bad, the AQI scale, who is most at risk, and a short FAQ.
- **Take action** – ways to protect yourself, a pledge checklist that remembers your choices, and contacts for reporting illegal burning.
- **Bosnian and English** – switch language from the navigation bar.
- **Dark mode** – switch theme from the navigation bar; charts adapt to it.
- **Sample-data fallback** – if the live data request fails, the dashboard shows clearly labelled sample data instead of an empty page.

## Data sources

| What | Source |
| --- | --- |
| Current AQI, PM2.5, PM10, station list | [World Air Quality Index (WAQI) API](https://aqicn.org/api/) |
| 24-hour and 7-day trend | [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api) (CAMS ENSEMBLE model, US AQI) |
| Map tiles | © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors |

The gauge uses real station readings, while the trend chart uses model estimates. The two can differ, and the Learn page explains why.

## Tech stack

- HTML5, CSS3 and vanilla JavaScript (ES modules)
- [Chart.js](https://www.chartjs.org/) for charts (via jsDelivr CDN)
- [Leaflet](https://leafletjs.com/) 1.9.4 for the map (via unpkg CDN)
- `localStorage` for settings, journal entries, pledges, language and theme

There is no build step and no package install.

## Running it locally

### 1. Get the code

```bash
git clone https://github.com/selma-redzepagic/zrak.git
cd zrak
```

### 2. Add your WAQI API token

The app needs a free WAQI token. Request one at [https://aqicn.org/data-platform/token/](https://aqicn.org/data-platform/token/).

The token is kept out of the repository. Create a file called `js/config.js` with this content:

```js
export const WAQI_TOKEN = 'your-token-here';
```

`js/config.js` is listed in `.gitignore`, so it will not be committed.

> `js/config.js` is required: the dashboard and map import it, so the pages will not load without it. With the file present but an invalid token, the dashboard shows sample data and the map shows an error message.

### 3. Start a local server

The app uses ES modules, which browsers will not load from `file://`, so serve the folder over HTTP:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Any static server works, for example the VS Code *Live Server* extension.

## Project structure

```
zrak/
├── index.html        Dashboard (gauge + trend chart)
├── map.html          Station map
├── journal.html      Health journal
├── learn.html        Background and FAQ
├── action.html       Protection tips, pledges, reporting
├── settings.html     Sensitivity profile and AQI limit
├── css/
│   └── style.css
├── data/
│   ├── fallback.json       Sample reading used when live data fails
│   └── translations.json   Translation draft (the app loads js/translations.js)
└── js/
    ├── main.js        Dashboard logic
    ├── api.js         WAQI requests and fallback
    ├── aqi.js         AQI levels, colours and advice
    ├── charts.js      Open-Meteo trend chart
    ├── map.js         Leaflet map and station markers
    ├── journal.js     Journal form, list and chart
    ├── action.js      Pledge checkboxes
    ├── settings.js    Settings form
    ├── storage.js     localStorage helpers
    ├── i18n.js        Language switching
    ├── translations.js  English and Bosnian strings
    ├── theme.js       Light/dark theme
    └── config.js      (you create this) WAQI token
```

## Privacy

Zrak has no accounts and no server of its own. Your settings, journal entries and pledges are stored only in your browser's `localStorage` and are never uploaded. Your location is not requested; the app uses the Sarajevo city centre by default, or the station you pick on the map.

## Limitations

- The dashboard shows the reading for the station WAQI matches to your chosen location, which may not be the one closest to you.
- The trend is modelled, not measured.
- The health advice is general guidance based on the AQI scale and is **not medical advice**.
- The WAQI token is used in client-side code, so anyone who can open the site can see it. For a public deployment, use a token meant for that purpose or move the requests behind a small server.

## Author

Selma Redzepagic – Computer Science and Engineering, International University of Sarajevo

Iman Maljic - Computer Science and Engineering, International University of Sarajevo
