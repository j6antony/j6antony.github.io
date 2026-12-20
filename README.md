# johan.antony: personal site

Static site, no build step. Open `index.html` or serve the folder (`python3 -m http.server`).

- Content (projects, skills): `js/data.js`
- Portrait: drop a photo at `img/johan.jpg` (4:5 crop works best)
- Demo videos: each `demos/<slug>.html` is a scripted walkthrough; re-record with
  `npm i playwright && npx playwright install chromium && node scripts/record.mjs [slug]`
  → writes `media/<slug>.webm` + `media/<slug>.jpg`
