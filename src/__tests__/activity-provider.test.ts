import type { ActivityProvider } from '@/data';
import collected from '@/data/collected/que-faire-a-paris.json';
import { mockActivityProvider } from '@/data/mock-activity-provider';
import type { ActivityCategory, ActivityMoment, PriceLevel } from '@/data/types';

// « Record » oblige à lister toutes les valeurs du type : TypeScript signale un oubli.
const CATEGORIES: Record<ActivityCategory, true> = {
  culture: true,
  food: true,
  nightlife: true,
  outdoor: true,
  show: true,
  unusual: true,
  leisure: true,
};
const MOMENTS: Record<ActivityMoment, true> = { tonight: true, weekend: true };
const PRICES: Record<PriceLevel, true> = {
  free: true,
  conditional: true,
  paid: true,
  '€': true,
  '€€': true,
  '€€€': true,
};

describe('mockActivityProvider', () => {
  test('returns valid activities', async () => {
    const activities = await mockActivityProvider.getActivities();

    expect(activities.length).toBeGreaterThan(0);
    for (const activity of activities) {
      for (const text of [
        activity.id,
        activity.title,
        activity.summary,
        activity.neighborhood,
        activity.sourceName,
      ]) {
        expect(text.trim()).not.toBe('');
      }
      expect(Object.keys(CATEGORIES)).toContain(activity.category);
      expect(Object.keys(PRICES)).toContain(activity.price);
      expect(activity.moments.length).toBeGreaterThan(0);
      for (const moment of activity.moments) expect(Object.keys(MOMENTS)).toContain(moment);
      expect(activity.sourceUrl).toMatch(/^https:\/\//);
    }
  });

  test('gives each activity a unique id', async () => {
    // Le tirage reconnaît les activités déjà vues à leur id : un doublon le fausserait.
    const ids = (await mockActivityProvider.getActivities()).map((activity) => activity.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  test.each(Object.keys(MOMENTS) as ActivityMoment[])('filters by moment: %s', async (moment) => {
    const activities = await mockActivityProvider.getActivities({ moment });

    expect(activities.length).toBeGreaterThan(0);
    for (const activity of activities) expect(activity.moments).toContain(moment);
  });
});

describe('activityProvider', () => {
  const initialChoice = process.env.EXPO_PUBLIC_DATA_PROVIDER;

  function setChoice(choice: string | undefined) {
    // Affecter undefined à une variable d'environnement écrirait le texte « undefined ».
    if (choice === undefined) delete process.env.EXPO_PUBLIC_DATA_PROVIDER;
    else process.env.EXPO_PUBLIC_DATA_PROVIDER = choice;
  }

  afterEach(() => {
    setChoice(initialChoice);
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  // Le choix se fait au chargement du module : on le recharge avec la variable voulue.
  function loadProvider(choice: string | undefined): ActivityProvider {
    setChoice(choice);
    jest.resetModules();
    return jest.requireActual<typeof import('@/data')>('@/data').activityProvider;
  }

  test.each(['mock', undefined])('uses the mock source when the variable is %p', async (choice) => {
    const activities = await loadProvider(choice).getActivities();

    expect(activities).toEqual(await mockActivityProvider.getActivities());
  });

  test('uses the real source when the variable is "real"', async () => {
    // Au plus tard à minuit le jour de la collecte (heure de Paris) : aucune sortie n'est terminée.
    jest.useFakeTimers({ now: new Date(`${collected.collectedAt}T00:00:00+02:00`) });
    // Pas de réseau dans les tests : c'est la copie embarquée qui est lue.
    jest.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Network request failed'));
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    const activities = await loadProvider('real').getActivities();

    expect(activities).toHaveLength(collected.activities.length);
    expect(activities[0].sourceName).toBe('Que Faire à Paris');
  });
});

// Garde-fou du fichier produit par `npm run collect` : lu tel quel, sans appel réseau.
describe('collected activities', () => {
  test('credit the source and the ODbL license', () => {
    expect(collected.source).toContain('Que Faire à Paris');
    expect(collected.license).toContain('ODbL');
    expect(collected.licenseUrl).toMatch(/^https:/);
    expect(collected.collectedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  test('are complete and unique', () => {
    const { activities } = collected;
    expect(new Set(activities.map(({ id }) => id)).size).toBe(activities.length);

    // Une liste des anomalies plutôt que des milliers d'assertions : plus rapide, et lisible.
    const broken = activities.filter(
      (activity) =>
        !activity.title ||
        !activity.summary ||
        !activity.neighborhood ||
        !(activity.category in CATEGORIES) ||
        !(activity.price in PRICES) ||
        !activity.sourceUrl.startsWith('https://') ||
        activity.schedule.endDate < collected.collectedAt,
    );
    expect(broken).toEqual([]);
  });
});
