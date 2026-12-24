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
    // Lien vers l'article du blog (US-2.2).
    dataLicense: 'Data: Ville de Paris, ODbL license ↗',
    readArticle: 'Read the article ↗',
    // Cas d'erreur (US-1.4) : chargement échoué, ou aucune activité disponible.
    loadError: 'We couldn’t load the activities. Check your connection and try again.',
    empty: 'No activities available right now. Try again in a moment.',
    retry: 'Try again',
    // Filtre « quand » (US-1.3) : aucune activité pour le moment choisi.
    emptyForMoment: 'Nothing for this moment yet. Pick another one, or try again.',
  },
  // Choix du moment, avant le tirage (US-1.3).
  moment: {
    label: 'When?',
    tonight: 'Tonight',
    weekend: 'This weekend',
    any: 'Anytime',
  },
  // Libellés des catégories d'activités (badge de la fiche, US-2.1).
  category: {
    culture: 'Culture',
    food: 'Food & drinks',
    nightlife: 'Nightlife',
    outdoor: 'Outdoors',
    show: 'Show',
    unusual: 'Unusual',
    leisure: 'Leisure',
  },
  // Prix indicatif : les niveaux en € se lisent partout, pas besoin de les traduire.
  price: {
    free: 'Free',
    conditional: 'Free, conditions apply',
    paid: 'Paid',
  },
};

// Forme attendue de chaque dictionnaire : mêmes clés que l'anglais, valeurs en texte.
export type Translations = typeof en;
