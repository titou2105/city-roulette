# City Roulette 🎲

**Don't know what to do in Paris tonight? Let chance decide.**

Ideas for going out are everywhere, and that is the problem: you scroll, you hesitate, you stay home.
City Roulette is a mobile-first app for Parisians (25–35) that replaces the scrolling with one button.
Tap **"Surprise me"**, get one real outing with a short summary and a link to its source. Not tempted? Try another.

### ▶️ [Try the live demo](https://titou2105.github.io/city-roulette/)

Nothing to install: it runs in the browser, on a phone or a computer.

| Pick a moment | Get one idea | In French too |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-en.png" width="240" alt="Home screen: Tonight, This weekend or Anytime, and a Surprise me button"> | <img src="docs/screenshots/activity-en.png" width="240" alt="An exhibition drawn for this weekend, with its venue, category, price and source"> | <img src="docs/screenshots/activity-fr.png" width="240" alt="The same screen in French, with an exhibition drawn for tonight"> |

## What it does today

- **One tap, one idea**: a random draw that never repeats an outing in a session until you have seen them all.
- **Tonight / This weekend / Anytime**: the filter follows the real dates of each event, and its times when the source gives them.
- **Real events**: the demo draws from [Que Faire à Paris](https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/), the City of Paris open data agenda.
- **English and French**: the interface follows the device language. Event details stay in their original French.

The demo redeploys itself after every change to `main` and every daily event collection, once all checks pass.

**Not there yet:** a filterable list, a swipe mode and other cities.

## Product approach

This side project is run like a product: a vision first, then a backlog of user stories with acceptance criteria.
Both documents are in French.

- 🧭 [Product vision](docs/product.md): the problem, the audience, the scope and what is deliberately left out.
- 📋 [Product cockpit](https://titou2105.github.io/city-roulette/cockpit/): milestones, user stories, decisions and risks on one page.

## Tech stack

- [Expo](https://expo.dev) (SDK 58), React Native and [Expo Router](https://docs.expo.dev/router/introduction/): one codebase for iOS, Android and the web
- TypeScript, with Jest and React Native Testing Library
- GitHub Actions for the checks, the daily event collection and the demo deployment to GitHub Pages

Screens only know one `ActivityProvider` interface. An environment variable selects the data behind it: made-up
activities (`mock`) or real events (`real`). There is no server and no API key.

Real events come from a JSON file published next to the demo, so an installed app gets fresh events without an update.
If the file does not arrive within 5 seconds, or the phone is offline, the app uses the copy it was built with.

## Run locally

You need [Node.js](https://nodejs.org) 24, the version used in CI.

```bash
git clone https://github.com/titou2105/city-roulette.git
cd city-roulette
npm install
npm run setup   # creates .env with mock data (never overwrites an existing one)
npm run web     # opens the app in your browser
```

To run it on your phone, use `npx expo start` and scan the QR code with [Expo Go](https://expo.dev/go).

| Command | What it does |
| --- | --- |
| `npm run check` | Types, lint and tests |
| `npm test` | Tests only |
| `npm run collect` | Downloads the latest events from the City of Paris (no API key) |

To see real events, set `EXPO_PUBLIC_DATA_PROVIDER=real` in `.env` and restart the app.
Mock outings are fictional, including the source names on their cards: none of those sites is a partner.

## Content policy

City Roulette never copies articles. An outing shows facts, a short summary written by the app, the name of its source
and a link to it. A source is used only if its terms allow it: today that is Que Faire à Paris alone. Every source
reviewed so far, and why it is accepted or not, is listed in [`sources.json`](sources.json) (in French).

## License

Code: MIT, see [LICENSE](LICENSE).

Event data: `src/data/collected/que-faire-a-paris.json` is adapted from
[Que Faire à Paris](https://opendata.paris.fr/explore/dataset/que-faire-a-paris-/) (Ville de Paris) and made available
under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
