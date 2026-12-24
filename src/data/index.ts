import type { ActivityProvider } from '@/data/activity-provider';
import { mockActivityProvider } from '@/data/mock-activity-provider';
import { realActivityProvider } from '@/data/real-activity-provider';

export type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
export { filterByMoment } from '@/data/filter-by-moment';
export type * from '@/data/types';
export { pickRandomActivity, type DrawResult } from '@/data/pick-random-activity';

// Point d'entrée unique : choisit la source selon la variable d'environnement.
// Par défaut « mock », pour que l'app marche sans aucune configuration.
function pickProvider(): ActivityProvider {
  const choice = process.env.EXPO_PUBLIC_DATA_PROVIDER ?? 'mock';
  return choice === 'real' ? realActivityProvider : mockActivityProvider;
}

export const activityProvider = pickProvider();
