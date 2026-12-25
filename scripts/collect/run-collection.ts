import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

import type { Activity } from '@/data/types';

import { API_FIELDS, SOURCE_NAME, toActivity, type ApiEvent } from './que-faire-a-paris.ts';

// Lit chaque source active de sources.json et écrit son fichier JSON (US-5.5).
// Tout ou rien : à la première erreur, aucun fichier n'est modifié et la commande finit en échec.
// Testé dans src/__tests__/run-collection.test.ts.

// En dessous, la source est vide ou a changé de format : on garde le fichier précédent.
export const MIN_ACTIVITIES = 100;

export type Source = { name: string; status: string; apiUrl: string | null };

type SourceReader = {
  fileName: string;
  /** Contenu complet du fichier à écrire ; lève une erreur si la source est inutilisable. */
  read: (apiUrl: string, today: string) => Promise<string>;
};

// Une source d'un autre format (le RSS d'un blog, D13) ajoutera ici son propre lecteur.
const READERS: Record<string, SourceReader> = {
  [SOURCE_NAME]: { fileName: 'que-faire-a-paris.json', read: readQueFaireAParis },
};

/** `today` : date à Paris, « AAAA-MM-JJ ». */
export async function runCollection(sources: Source[], outputDir: string, today: string) {
  const activeSources = sources.filter(({ status }) => status === 'active');
  if (activeSources.length === 0) throw new Error('Aucune source active dans sources.json.');

  const files: { path: string; content: string }[] = [];
  for (const { name, apiUrl } of activeSources) {
    const reader = READERS[name];
    if (!reader || !apiUrl) throw new Error(`« ${name} » est active, mais on ne sait pas la lire.`);
    files.push({
      path: join(outputDir, reader.fileName),
      content: await reader.read(apiUrl, today),
    });
  }

  // On n'écrit qu'une fois toutes les sources lues et vérifiées.
  for (const { path, content } of files) writeFileSync(path, content);
}

async function readQueFaireAParis(apiUrl: string, today: string): Promise<string> {
  const events = await fetchEvents(apiUrl, today);

  // Rangées par id : une sortie envoyée en double par la source n'est gardée qu'une fois.
  const activitiesById = new Map<string, Activity>();
  const rejections: Record<string, number> = {};
  for (const event of events) {
    const result = toActivity(event, today);
    if ('activity' in result) activitiesById.set(result.activity.id, result.activity);
    else rejections[result.rejected] = (rejections[result.rejected] ?? 0) + 1;
  }
  const activities = [...activitiesById.values()];
  console.log(`${SOURCE_NAME} : ${events.length} événements lus, ${activities.length} sorties gardées.`);
  console.log('Écartées :', rejections);
  if (activities.length < MIN_ACTIVITIES) {
    throw new Error(`${SOURCE_NAME} : moins de ${MIN_ACTIVITIES} sorties, on garde le fichier précédent.`);
  }

  // Ordre stable : deux collectes proches ne diffèrent que par les vraies nouveautés.
  activities.sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
  return toJson(apiUrl, today, activities);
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
