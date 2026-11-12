import type { ActivityProvider } from '@/data/activity-provider';

// Source réelle (flux RSS des blogs) : pas encore construite.
// On échoue clairement plutôt que de renvoyer une liste vide silencieuse.
export const realActivityProvider: ActivityProvider = {
  async getActivities() {
    throw new Error('Real data provider not implemented yet. Set EXPO_PUBLIC_DATA_PROVIDER=mock.');
  },
};
