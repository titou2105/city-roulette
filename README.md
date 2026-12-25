# City Roulette 🎲

**Don't know what to do tonight? Spin the wheel.**

City Roulette is a mobile app for Parisians (25–35) who want a quick idea for an outing.
Tap **"Surprise me"** and get one random activity picked from trusted local sources,
with a short summary and a link to the original article.

> Status: early development — the MVP (the roulette) is being built. Data is mocked by default.

## Features

- **Roulette (MVP)** — one tap, one random outing idea, with a "when" filter (tonight / this weekend).
- *Planned:* filterable list, Tinder-style swipe with favorites, more cities.

## Content policy

City Roulette does **not** copy blog content. Each activity shows only a title, a short
summary and a link to the source article, credited by name. Data will come from official
feeds and open data, in line with each site's terms of use: every source reviewed so far, and why
it is allowed or not, is listed in [`sources.json`](sources.json).

## Tech stack

- [Expo](https://expo.dev) (SDK 58) + [Expo Router](https://docs.expo.dev/router/introduction/)
- TypeScript
- Mock data by default; real events from the City of Paris open data (switch via `EXPO_PUBLIC_DATA_PROVIDER`)

## Run locally

Requirements: Node.js (LTS) and the [Expo Go](https://expo.dev/go) app on your phone.

```bash
git clone <repo-url>
cd city-roulette
npm install
npm run setup   # creates .env in mock mode (never overwrites an existing one)
npx expo start
```

Scan the QR code with Expo Go, or press `w` to open it in your browser.

Run every check (types, lint, tests) with `npm run check`, or only the tests with `npm test`.

### Real events

Set `EXPO_PUBLIC_DATA_PROVIDER=real` in `.env` to draw from real upcoming events. They are read from
a JSON file bundled with the app; refresh it with `npm run collect` (Node.js 22.18+, no API key). A scheduled
GitHub Actions workflow (`.github/workflows/collect.yml`) does it every morning; if a source is down or empty,
the run fails and the last valid file is kept.

## Screenshots

_Coming soon._

## License

Code: MIT — see [LICENSE](LICENSE).

Event data: `src/data/collected/que-faire-a-paris.json` is adapted from
[Que Faire à Paris](https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/) (Ville de Paris) and made available
under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
