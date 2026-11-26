import type { Activity } from '@/data/types';

// Tire une activité au hasard, en évitant de reproposer la précédente.
// Fonction « pure » (pas d'état, pas d'écran) : facile à tester (US-1.6).
// `random` est injectable pour que les tests puissent fixer le hasard.
export function pickRandomActivity(
  activities: Activity[],
  previousId?: string,
  random: () => number = Math.random,
): Activity | undefined {
  if (activities.length === 0) return undefined;

  // S'il n'y a qu'une activité, on n'a pas le choix : on la repropose.
  const candidates =
    activities.length > 1
      ? activities.filter((activity) => activity.id !== previousId)
      : activities;

  const index = Math.floor(random() * candidates.length);
  return candidates[index];
}
