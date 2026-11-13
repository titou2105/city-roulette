// Dictionnaire anglais : c'est la langue de référence.
// Toute nouvelle clé s'ajoute ici d'abord, puis dans fr.ts (TypeScript le vérifie).
// %{count} est remplacé par une valeur au moment de l'affichage.
export const en = {
  home: {
    title: 'City Roulette',
    loading: 'Loading…',
    // Pluriel : « one » pour 1, « other » pour le reste.
    activitiesLoaded: {
      one: '%{count} activity loaded in Paris',
      other: '%{count} activities loaded in Paris',
    },
  },
};

// Forme attendue de chaque dictionnaire : mêmes clés que l'anglais, valeurs en texte.
export type Translations = typeof en;
