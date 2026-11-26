import type { Translations } from './en';

// Dictionnaire français. Le type « Translations » oblige à avoir exactement
// les mêmes clés que l'anglais : une traduction oubliée = erreur TypeScript.
export const fr: Translations = {
  home: {
    title: 'City Roulette',
    loading: 'Chargement…',
    prompt: 'Pas d’idée pour ce soir ? Laisse faire le hasard.',
    surpriseMe: 'Surprends-moi',
    reroll: 'Relancer',
    source: 'Repéré par %{name}',
  },
};
