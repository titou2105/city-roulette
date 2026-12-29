import type { Activity, ActivityMoment } from '@/data/types';

export type ActivityFilter = {
  /** Si absent : toutes les activités. */
  moment?: ActivityMoment;
};

// Contrat unique que toute source de données doit respecter.
// Les écrans ne parlent qu'à cette interface : on peut changer de source sans les toucher.
// Async : la source réelle lit son fichier en ligne (US-5.6).
export interface ActivityProvider {
  getActivities(filter?: ActivityFilter): Promise<Activity[]>;
}
