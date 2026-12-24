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
    dataLicense: 'Données : Ville de Paris, licence ODbL ↗',
    readArticle: 'Lire l’article ↗',
    loadError: 'Impossible de charger les sorties. Vérifie ta connexion et réessaie.',
    empty: 'Aucune sortie disponible pour le moment. Réessaie dans un instant.',
    retry: 'Réessayer',
    emptyForMoment: 'Rien pour ce moment-là. Choisis-en un autre, ou réessaie.',
  },
  moment: {
    label: 'Quand ?',
    tonight: 'Ce soir',
    weekend: 'Ce week-end',
    any: 'Peu importe',
  },
  category: {
    culture: 'Culture',
    food: 'À table',
    nightlife: 'Sortir le soir',
    outdoor: 'Plein air',
    show: 'Spectacle',
    unusual: 'Insolite',
    leisure: 'Loisirs',
  },
  price: {
    free: 'Gratuit',
    conditional: 'Gratuit sous condition',
    paid: 'Payant',
  },
};
