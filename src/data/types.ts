// Modèle de données central : toutes les sources (mock, open data…) produisent ce format.

export type ActivityCategory =
  | 'culture' // expos, musées
  | 'food' // restos, marchés, cafés
  | 'nightlife' // bars, concerts, clubs
  | 'outdoor' // parcs, balades
  | 'show' // théâtre, cinéma, stand-up
  | 'unusual' // lieux insolites
  | 'leisure'; // sport, ateliers, brocantes

// Moments où l'activité a du sens : sert au filtre « quand ».
export type ActivityMoment = 'tonight' | 'weekend';

// Prix indicatif, volontairement grossier (les blogs donnent rarement un prix exact).
// « conditional » (gratuit sous condition) et « paid » : la source ne donne pas de montant.
export type PriceLevel = 'free' | 'conditional' | 'paid' | '€' | '€€' | '€€€';

/** Dates réelles d'une sortie, en heure de Paris. */
export type ActivitySchedule = {
  /** Premier et dernier jour, « AAAA-MM-JJ ». */
  startDate: string;
  endDate: string;
  /**
   * Séances à venir le jour de la collecte : « 2027-01-16 20:30-22:30 » (une fin plus petite que
   * le début tombe le lendemain), « 2027-01-16 20:30 » si la fin est inconnue, ou « 2027-01-16 »
   * sans horaire. Vide : la source ne donne que le premier et le dernier jour.
   */
  sessions: string[];
};

export type Activity = {
  id: string;
  title: string;
  /** Résumé reformulé, 2 phrases max — jamais un copier-coller de l'article. */
  summary: string;
  category: ActivityCategory;
  /** Quartier ou lieu, avec l'arrondissement ou la ville, ex. « Le Marais (3e) ». */
  neighborhood: string;
  /** Données fictives seulement : une vraie sortie est jugée sur `schedule` au tirage (US-5.4). */
  moments: ActivityMoment[];
  /** Absent des données fictives, qui n'ont pas de vraies dates. */
  schedule?: ActivitySchedule;
  price: PriceLevel;
  /** Lien vers la page source : article ou page de l'événement. */
  sourceUrl: string;
  /** Nom de la source, affiché sur la fiche. */
  sourceName: string;
};
