// Modèle de données central : toutes les sources (mock, RSS…) produisent ce format.

export type ActivityCategory =
  | 'culture' // expos, musées
  | 'food' // restos, marchés, cafés
  | 'nightlife' // bars, concerts, clubs
  | 'outdoor' // parcs, balades
  | 'show' // théâtre, cinéma, stand-up
  | 'unusual'; // lieux insolites

// Moments où l'activité a du sens : sert au filtre « quand ».
export type ActivityMoment = 'tonight' | 'weekend';

// Prix indicatif, volontairement grossier (les blogs donnent rarement un prix exact).
export type PriceLevel = 'free' | '€' | '€€' | '€€€';

export type Activity = {
  id: string;
  title: string;
  /** Résumé reformulé, 2 phrases max — jamais un copier-coller de l'article. */
  summary: string;
  category: ActivityCategory;
  /** Quartier ou arrondissement, ex. « Le Marais (3e) ». */
  neighborhood: string;
  moments: ActivityMoment[];
  price: PriceLevel;
  /** Lien vers l'article source : on renvoie le lecteur vers le blog. */
  sourceUrl: string;
  /** Nom du blog, affiché sur la fiche. */
  sourceName: string;
};
