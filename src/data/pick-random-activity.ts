import type { Activity } from '@/data/types';

// Résultat d'un tirage : l'activité choisie et la liste à jour des activités déjà vues.
export type DrawResult = {
  activity: Activity | undefined;
  seenIds: string[];
};

// Tire une activité au hasard parmi celles pas encore vues pendant la session (US-1.2).
// Quand tout a été vu, on recommence un nouveau tour, sans reproposer tout de suite
// la dernière activité affichée (US-1.1).
// Fonction « pure » (pas d'état, pas d'écran) : facile à tester (US-1.6).
// `random` est injectable pour que les tests puissent fixer le hasard.
export function pickRandomActivity(
  activities: Activity[],
  seenIds: string[] = [],
  random: () => number = Math.random,
): DrawResult {
  if (activities.length === 0) return { activity: undefined, seenIds: [] };

  const notSeen = activities.filter((activity) => !seenIds.includes(activity.id));
  const isNewRound = notSeen.length === 0;

  // Nouveau tour : tout redevient possible, sauf la dernière vue (s'il y a le choix).
  const lastSeenId = seenIds[seenIds.length - 1];
  const candidates = isNewRound
    ? activities.length > 1
      ? activities.filter((activity) => activity.id !== lastSeenId)
      : activities
    : notSeen;

  const activity = candidates[Math.floor(random() * candidates.length)];
  // En début de tour, on oublie seulement les activités de la liste reçue. Si elle est filtrée
  // (US-1.3), celles déjà vues sous un autre choix restent connues.
  const previousSeen = isNewRound
    ? seenIds.filter((id) => !activities.some((other) => other.id === id))
    : seenIds;
  return { activity, seenIds: [...previousSeen, activity.id] };
}
