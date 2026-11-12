import type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
import { mockActivities } from '@/mocks/activities';

// Source fictive : lit les activités en mémoire, aucun réseau.
export const mockActivityProvider: ActivityProvider = {
  async getActivities(filter?: ActivityFilter) {
    const moment = filter?.moment;
    if (!moment) return mockActivities;
    return mockActivities.filter((activity) => activity.moments.includes(moment));
  },
};
