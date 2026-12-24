// Collecte les sorties à venir de « Que Faire à Paris » dans un fichier JSON embarqué dans l'app (US-5.2).
// Lancé à la main : npm run collect. Node lit directement le TypeScript (version 22.18 ou plus).
import { readFileSync, writeFileSync } from 'node:fs';

import type { Activity } from '@/data/types';

import {
  API_FIELDS,
  SOURCE_NAME,
  toActivity,
  type ApiEvent,
} from './collect/que-faire-a-paris.ts';

const OUTPUT = 'src/data/collected/que-faire-a-paris.json';
// En dessous, la source a sans doute changé de format : on garde le fichier précédent.
const MIN_ACTIVITIES = 100;

type Source = { name: string; status: string; apiUrl: string | null };

async function main() {
  const sources: Source[] = JSON.parse(readFileSync('sources.json', 'utf8'));
  const source = sources.find(({ name }) => name === SOURCE_NAME);
  if (source?.status !== 'active' || !source.apiUrl) {
    throw new Error(`« ${SOURCE_NAME} » n'est pas une source active dans sources.json.`);
  }

  // « sv-SE » écrit les dates au format AAAA-MM-JJ.
  const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
  const events = await fetchEvents(source.apiUrl, today);

  const activities: Activity[] = [];
  const rejections: Record<string, number> = {};
  for (const event of events) {
    const result = toActivity(event, today);
    if ('activity' in result) activities.push(result.activity);
    else rejections[result.rejected] = (rejections[result.rejected] ?? 0) + 1;
  }
  if (activities.length < MIN_ACTIVITIES) {
    throw new Error(`Seulement ${activities.length} sorties gardées : ${OUTPUT} n'est pas modifié.`);
  }

  // Ordre stable : deux collectes proches ne diffèrent que par les vraies nouveautés.
  activities.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
  writeFileSync(OUTPUT, toJson(source.apiUrl, today, activities));
  console.log(`${events.length} événements lus, ${activities.length} sorties gardées dans ${OUTPUT}.`);
  console.log('Écartées :', rejections);
}

async function fetchEvents(apiUrl: string, today: string): Promise<ApiEvent[]> {
  // « /records » est limité à 100 lignes par appel ; « /exports/json » donne tout en une fois.
  const url = new URL(apiUrl.replace(/\/records$/, '/exports/json'));
  url.searchParams.set('select', API_FIELDS.join(','));
  url.searchParams.set('where', `date_end >= date'${today}'`);
  const response = await fetch(url, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`${SOURCE_NAME} a répondu ${response.status}.`);
  return response.json();
}

/** Une sortie par ligne : fichier compact, et différences lisibles dans git. */
function toJson(dataUrl: string, collectedAt: string, activities: Activity[]): string {
  const header = {
    source: `${SOURCE_NAME} – Ville de Paris`,
    sourceUrl: dataUrl,
    license: 'Open Database License (ODbL) 1.0',
    licenseUrl: 'https://opendatacommons.org/licenses/odbl/1-0/',
    notice:
      'Adapted from « Que Faire à Paris » (Ville de Paris). This database is made available under the ODbL.',
    collectedAt,
  };
  const lines = activities.map((activity) => `    ${JSON.stringify(activity)}`).join(',\n');
  return `${JSON.stringify(header, null, 2).slice(0, -2)},\n  "activities": [\n${lines}\n  ]\n}\n`;
}

await main();
