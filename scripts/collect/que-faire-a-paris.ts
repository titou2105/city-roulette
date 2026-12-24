import type { Activity, ActivityCategory, PriceLevel } from '@/data/types';

// Transforme les événements de « Que Faire à Paris » au format Activity (US-5.2).
// Fonctions pures, sans réseau ni fichier : testées dans src/__tests__/que-faire-a-paris.test.ts.

export const SOURCE_NAME = 'Que Faire à Paris';

/** Champs lus dans l'API : on ne demande pas les autres (textes et photos ne nous servent pas). */
export const API_FIELDS = [
  'id',
  'url',
  'title',
  'date_start',
  'date_end',
  'occurrences',
  'qfap_tags',
  'audience',
  'price_type',
  'address_name',
  'address_street',
  'address_zipcode',
  'address_city',
] as const;

export type ApiEvent = Record<(typeof API_FIELDS)[number], string | null>;

/** Pourquoi un événement est écarté : affiché en fin de collecte, pour repérer une dérive. */
export type RejectionReason =
  | 'no-title'
  | 'no-link'
  | 'children-only'
  | 'no-venue'
  | 'no-known-type'
  | 'no-known-price'
  | 'over';

// Étiquette de la source -> notre catégorie et le nom du type dans le résumé.
// L'ordre compte : la première étiquette trouvée décide de la catégorie.
// Les étiquettes absentes (Solidarité, Handicap, Santé…) décrivent un thème, pas une sortie :
// un événement qui n'a qu'elles (groupe de parole, permanence…) n'a pas sa place dans la roulette.
const TYPES: [tag: string, category: ActivityCategory, label: string][] = [
  ['Gourmand', 'food', 'sortie gourmande'],
  ['Nuit', 'nightlife', 'soirée'],
  // « show » et non « nightlife » : beaucoup de concerts ont lieu l'après-midi.
  ['Concert', 'show', 'concert'],
  ['Théâtre', 'show', 'théâtre'],
  ['Humour', 'show', 'humour'],
  ['Cirque', 'show', 'cirque'],
  ['Danse', 'show', 'danse'],
  ['Spectacle musical', 'show', 'spectacle musical'],
  // Avant « Ecrans » : une conférence avec projection reste une conférence.
  ['Conférence', 'culture', 'conférence'],
  ['Ecrans', 'show', 'projection'],
  ['Balade urbaine', 'outdoor', 'balade urbaine'],
  ['Expo', 'culture', 'exposition'],
  ['Art contemporain', 'culture', 'art contemporain'],
  ['Peinture', 'culture', 'peinture'],
  ['Photo', 'culture', 'photo'],
  ['Street-art', 'culture', 'street art'],
  ['BD', 'culture', 'bande dessinée'],
  ['Littérature', 'culture', 'littérature'],
  ['Histoire', 'culture', 'histoire'],
  ['Sciences', 'culture', 'sciences'],
  ['Sport', 'leisure', 'sport'],
  ['Atelier', 'leisure', 'atelier'],
  ['Brocante', 'leisure', 'brocante'],
  ['Salon', 'leisure', 'salon'],
  ['Nature', 'outdoor', 'nature'],
  ['Festival', 'culture', 'festival'],
  ['Loisirs', 'leisure', 'loisirs'],
];

// La source ne donne aucun montant fiable : on ne devine pas de fourchette en €.
const PRICES: Record<string, PriceLevel> = {
  gratuit: 'free',
  'gratuit sous condition': 'conditional',
  payant: 'paid',
};

const MAX_TYPES_IN_SUMMARY = 2;

/** Vrai si la sortie vise les enfants : étiquette « Enfants », ou public sans adultes. */
export function isForChildren(event: Pick<ApiEvent, 'audience' | 'qfap_tags'>): boolean {
  if (splitTags(event.qfap_tags).includes('Enfants')) return true;
  const audience = event.audience?.trim();
  if (!audience) return false;
  const [publicTypes] = audience.split('.');
  if (!/tout public|adultes/i.test(publicTypes)) return true;
  // « tout-petits et adultes » : éveil des bébés, l'adulte n'est là que pour accompagner.
  if (/tout-petits/i.test(publicTypes)) return true;
  const maxAge = audience.match(/jusqu'à (\d+) ans/i);
  return maxAge !== null && Number(maxAge[1]) < 18;
}

/**
 * Séances à venir, en heure de Paris : « 2027-01-16 20:30-22:30 », « 2027-01-16 20:30 » si la fin
 * est inconnue, ou « 2027-01-16 » sans horaire.
 * La source écrit « 2027-01-16T20:30:00+02:00 » même en hiver : le décalage est faux, mais l'heure
 * est bien celle affichée sur la page de l'événement. On ignore donc le décalage.
 */
export function parseSessions(occurrences: string | null, today: string): string[] {
  const sessions = (occurrences ?? '').split(';').flatMap((occurrence) => {
    const match = occurrence.match(
      /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})[^_]*_\d{4}-\d{2}-\d{2}T(\d{2}:\d{2})/,
    );
    if (!match || match[1] < today) return [];
    const [, date, start, end] = match;
    // Journée entière = horaire non rempli dans la source (« de  à » sur la page).
    const hasNoTime = start === '00:00' && (end === '23:59' || end === '00:00');
    if (hasNoTime) return [date];
    // Fin égale au début : heure de fin inconnue, on ne garde que le début.
    return [start === end ? `${date} ${start}` : `${date} ${start}-${end}`];
  });
  return [...new Set(sessions)].sort();
}

/** « Théâtre Mandapa (13e) », ou « Théâtre Public Montreuil (Montreuil) » hors de Paris. */
export function formatPlace(name: string, zipCode: string | null, city: string | null): string {
  const area = formatArea(zipCode, city);
  return area ? `${name} (${area})` : name;
}

function formatArea(zipCode: string | null, city: string | null): string | null {
  // 75116 est l'autre code postal du 16e.
  const paris = zipCode?.match(/^75[01](\d{2})\b/);
  const district = paris ? Number(paris[1]) : 0;
  if (district >= 1 && district <= 20) return district === 1 ? '1er' : `${district}e`;
  return clean(city);
}

/** Convertit un événement, ou dit pourquoi il est écarté. `today` : date à Paris, « AAAA-MM-JJ ». */
export function toActivity(
  event: ApiEvent,
  today: string,
): { activity: Activity } | { rejected: RejectionReason } {
  const title = clean(event.title);
  if (!event.id || !title) return { rejected: 'no-title' };
  if (!event.url || !/^https:\/\/\S+$/.test(event.url)) return { rejected: 'no-link' };
  if (isForChildren(event)) return { rejected: 'children-only' };

  const venue = clean(event.address_name);
  if (!venue) return { rejected: 'no-venue' };

  const tags = splitTags(event.qfap_tags);
  const types = TYPES.filter(([tag]) => tags.includes(tag));
  if (types.length === 0) return { rejected: 'no-known-type' };

  const price = PRICES[event.price_type ?? ''];
  if (!price) return { rejected: 'no-known-price' };

  const sessions = parseSessions(event.occurrences, today);
  const startDate = event.date_start?.slice(0, 10);
  const endDate = event.date_end?.slice(0, 10);
  // Des séances annoncées mais toutes passées : terminé, même si la date de fin dit le contraire.
  const isOver = event.occurrences ? sessions.length === 0 : !endDate || endDate < today;
  if (isOver || !startDate || !endDate) return { rejected: 'over' };

  return {
    activity: {
      id: `qfap-${event.id}`,
      title,
      summary: buildSummary(
        types.map(([, , label]) => label),
        venue,
        clean(event.address_street),
        event.audience,
      ),
      category: types[0][1],
      neighborhood: formatPlace(venue, event.address_zipcode, event.address_city),
      // Calculé à partir des dates au moment du tirage (US-5.4), jamais figé à la collecte.
      moments: [],
      schedule: { startDate, endDate, sessions },
      price,
      sourceUrl: event.url,
      sourceName: SOURCE_NAME,
    },
  };
}

/** Résumé composé avec les faits seulement : le texte de la source n'est jamais repris. */
function buildSummary(
  types: string[],
  venue: string,
  street: string | null,
  audience: string | null,
): string {
  const what = capitalize(types.slice(0, MAX_TYPES_IN_SUMMARY).join(' et '));
  const where = street && street !== venue ? `${venue}, ${street}` : venue;
  const who = formatAudience(audience);
  return who ? `${what} – ${where}. ${who}.` : `${what} – ${where}.`;
}

/** « Public adultes. A partir de 18 ans. » -> « Public adultes, à partir de 18 ans ». */
function formatAudience(audience: string | null): string {
  const [who, ...ages] = (audience ?? '')
    .split('.')
    .map((part) => part.trim())
    .filter(Boolean);
  if (!who) return '';
  const limits = ages.map((age) => age.replace(/^A partir/, 'à partir').replace(/^Jusqu/, 'jusqu'));
  return [who, ...limits].join(', ');
}

function splitTags(tags: string | null): string[] {
  return (tags ?? '').split(';').map((tag) => tag.trim());
}

/** Espaces normalisés ; null si le texte est vide ou vaut « à venir ». */
function clean(text: string | null): string | null {
  const cleaned = (text ?? '').replace(/\s+/g, ' ').trim();
  return cleaned === '' || /^à venir$/i.test(cleaned) ? null : cleaned;
}

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
