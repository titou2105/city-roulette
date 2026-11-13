import type { Translations } from './en';

// Dictionnaire français. Le type « Translations » oblige à avoir exactement
// les mêmes clés que l'anglais : une traduction oubliée = erreur TypeScript.
export const fr: Translations = {
  home: {
    title: 'City Roulette',
    loading: 'Chargement…',
    // En français, 0 et 1 prennent le singulier (« 0 activité »).
    activitiesLoaded: {
      one: '%{count} activité chargée à Paris',
      other: '%{count} activités chargées à Paris',
    },
  },
};
