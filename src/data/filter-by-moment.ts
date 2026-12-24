import type { Activity, ActivityMoment } from '@/data/types';

// Garde les activités faisables au moment choisi (US-1.3). Sans choix : toutes les activités.
export function filterByMoment(activities: Activity[], moment?: ActivityMoment): Activity[] {
  if (!moment) return activities;
  return activities.filter((activity) => activity.moments.includes(moment));
}
