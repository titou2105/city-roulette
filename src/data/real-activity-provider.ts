import type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
import { filterByMoment } from '@/data/filter-by-moment';
import type { Activity } from '@/data/types';

// Source réelle (US-5.2) : les sorties de Que Faire à Paris, lues dans un fichier embarqué
// dans l'app et produit par `npm run collect`. Aucun appel réseau vers la Ville.
export const realActivityProvider: ActivityProvider = {
  async getActivities(filter?: ActivityFilter) {
    // « require » ici plutôt qu'un import en haut : ce gros fichier n'est lu qu'au premier appel,
    // donc jamais en mode mock.
    const collected: { activities: Activity[] } = require('@/data/collected/que-faire-a-paris.json');
    return filterByMoment(collected.activities, filter?.moment);
  },
};
