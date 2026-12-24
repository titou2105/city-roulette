import type { ActivityProvider } from '@/data/activity-provider';
import { mockActivityProvider } from '@/data/mock-activity-provider';
import { realActivityProvider } from '@/data/real-activity-provider';

export type { ActivityFilter, ActivityProvider } from '@/data/activity-provider';
export { filterByMoment } from '@/data/filter-by-moment';
export type * from '@/data/types';
export { pickRandomActivity, type DrawResult } from '@/data/pick-random-activity';

// Point d'entrée unique : choisit la source selon la variable d'environnement.
// Par défaut « mock », pour que l'app marche sans aucune configuration.
const isReal = process.env.EXPO_PUBLIC_DATA_PROVIDER === 'real';

export const activityProvider: ActivityProvider = isReal ? realActivityProvider : mockActivityProvider;

// La licence ODbL demande de citer la base et sa licence là où ses données sont affichées.
// null en mode mock : les données fictives n'ont pas de licence à citer.
export const dataLicenseUrl = isReal ? 'https://opendatacommons.org/licenses/odbl/1-0/' : null;

// Les vraies sorties ne sont pas encore filtrées par date (US-5.4) : on n'affiche pas un choix
// « Ce soir » qu'on ne saurait pas tenir.
export const canFilterByMoment = !isReal;
