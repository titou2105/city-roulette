import type { ActivityProvider } from '@/data';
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
};
const MOMENTS: Record<ActivityMoment, true> = { tonight: true, weekend: true };
const PRICES: Record<PriceLevel, true> = { free: true, '€': true, '€€': true, '€€€': true };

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

  afterEach(() => setChoice(initialChoice));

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
    // La vraie source n'existe pas encore : son erreur prouve que c'est bien elle qui répond.
    await expect(loadProvider('real').getActivities()).rejects.toThrow(
      'Real data provider not implemented yet',
    );
  });
});
