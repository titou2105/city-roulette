import type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
import { mockActivities } from '@/mocks/activities';

// Petit délai artificiel : imite le temps de réponse de la future vraie source (réseau),
// pour que l'état de chargement de l'écran soit réellement visible et testé.
const SIMULATED_LATENCY_MS = 300;

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Source fictive : lit les activités en mémoire, aucun réseau.
export const mockActivityProvider: ActivityProvider = {
  async getActivities(filter?: ActivityFilter) {
    await wait(SIMULATED_LATENCY_MS);
    const moment = filter?.moment;
    if (!moment) return mockActivities;
    return mockActivities.filter((activity) => activity.moments.includes(moment));
  },
};
