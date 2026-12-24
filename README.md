# City Roulette 🎲

**Don't know what to do tonight? Spin the wheel.**

City Roulette is a mobile app for Parisians (25–35) who want a quick idea for an outing.
Tap **"Surprise me"** and get one random activity picked from well-known city blogs,
with a short summary and a link to the original article.

> Status: early development — the MVP (the roulette) is being built. Data is mocked for now.

## Features

- **Roulette (MVP)** — one tap, one random outing idea, with a "when" filter (tonight / this weekend).
- *Planned:* filterable list, Tinder-style swipe with favorites, more cities.

## Content policy

City Roulette does **not** copy blog content. Each activity shows only a title, a short
summary and a link to the source article, credited to its blog. Data will come from official
feeds and open data, in line with each site's terms of use: every source reviewed so far, and why
it is allowed or not, is listed in [`sources.json`](sources.json).

## Tech stack

- [Expo](https://expo.dev) (SDK 58) + [Expo Router](https://docs.expo.dev/router/introduction/)
- TypeScript
- Mock data by default; feeds and open data later (switch via `EXPO_PUBLIC_DATA_PROVIDER`)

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

## Screenshots

_Coming soon._

## License

MIT — see [LICENSE](LICENSE).
