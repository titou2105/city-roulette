import type { Activity, ActivityMoment } from '@/data/types';

export type ActivityFilter = {
  /** Si absent : toutes les activités. */
  moment?: ActivityMoment;
};

// Contrat unique que toute source de données doit respecter.
// Les écrans ne parlent qu'à cette interface : on peut changer de source sans les toucher.
// Async dès maintenant, car la vraie source (flux RSS) passera par le réseau.
export interface ActivityProvider {
  getActivities(filter?: ActivityFilter): Promise<Activity[]>;
}
