// Dictionnaire anglais : c'est la langue de référence.
// Toute nouvelle clé s'ajoute ici d'abord, puis dans fr.ts (TypeScript le vérifie).
// %{count} est remplacé par une valeur au moment de l'affichage.
export const en = {
  home: {
    title: 'City Roulette',
    loading: 'Loading…',
    prompt: 'No idea what to do tonight? Let chance decide.',
    surpriseMe: 'Surprise me',
    reroll: 'Try another',
    // %{name} = nom du blog source.
    source: 'Spotted by %{name}',
  },
};

// Forme attendue de chaque dictionnaire : mêmes clés que l'anglais, valeurs en texte.
export type Translations = typeof en;
