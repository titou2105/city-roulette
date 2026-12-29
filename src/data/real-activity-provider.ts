import type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
import { filterByMoment } from '@/data/filter-by-moment';
import type { Activity } from '@/data/types';

// Copie du fichier de la collecte, publiée avec la démo par .github/workflows/demo.yml.
export const PUBLISHED_ACTIVITIES_URL =
  'https://titou2105.github.io/city-roulette/data/que-faire-a-paris.json';

/** Attente maximum, téléchargement compris, avant d'utiliser la copie embarquée. */
export const DOWNLOAD_TIMEOUT_MS = 5_000;

type CollectedFile = { activities: Activity[] };

// Source réelle (US-5.2) : les sorties de Que Faire à Paris, collectées par `npm run collect`.
// On lit le fichier du jour en ligne (US-5.6), sinon la copie embarquée dans l'app.
export const realActivityProvider: ActivityProvider = {
  async getActivities(filter?: ActivityFilter) {
    const activities = await downloadActivities().catch((error: unknown) => {
      // Pas de message à l'écran : le tirage marche quand même. Le détail va dans la console.
      console.warn('Published activities unavailable, using the bundled copy', error);
      return readBundledActivities();
    });
    return filterByMoment(activities, filter?.moment);
  },
};

async function downloadActivities(): Promise<Activity[]> {
  // Le signal coupe aussi un téléchargement commencé mais trop lent.
  const response = await fetch(PUBLISHED_ACTIVITIES_URL, {
    signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Unexpected status ${response.status}`);

  const file: Partial<CollectedFile> | null = await response.json();
  if (!Array.isArray(file?.activities) || file.activities.length === 0) {
    throw new Error('No activities in the published file');
  }
  return file.activities;
}

function readBundledActivities(): Activity[] {
  // « require » ici plutôt qu'un import en haut : ce gros fichier n'est lu qu'en cas de besoin.
  const bundled: CollectedFile = require('@/data/collected/que-faire-a-paris.json');
  return bundled.activities;
}
