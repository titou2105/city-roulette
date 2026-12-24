import { fireEvent, render, screen } from '@testing-library/react-native';

import { AccessibilityInfo } from 'react-native';

import HomeScreen from '@/app/index';
import { activityProvider } from '@/data';
import { en } from '@/i18n/en';
import { mockActivities } from '@/mocks/activities';

// Langue fixée : le test ne doit pas dépendre de celle de l'ordinateur.
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageCode: 'en' }] }));
// Jest ne lit pas le CSS, qui ne sert qu'au web : on le remplace par un module vide.
jest.mock('@/global.css', () => ({}));

const [activity] = mockActivities;

// On remplace la source par des réponses choisies, pour provoquer chaque cas d'erreur (US-1.4).
let getActivities: jest.SpiedFunction<typeof activityProvider.getActivities>;
let warn: jest.SpiedFunction<typeof console.warn>;

beforeEach(() => {
  getActivities = jest.spyOn(activityProvider, 'getActivities');
  // L'écran note l'échec dans la console : on le vérifie sans polluer la sortie des tests.
  warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

async function press(label: string) {
  await fireEvent.press(await screen.findByRole('button', { name: label }));
}

describe('HomeScreen', () => {
  test('draws an activity when the button is pressed', async () => {
    getActivities.mockResolvedValue([activity]);
    await render(<HomeScreen />);

    await press(en.home.surpriseMe);

    expect(screen.getByText(activity.title)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: en.home.reroll })).toBeOnTheScreen();
  });

  test('exposes headings and hides decorative icons for screen readers', async () => {
    getActivities.mockResolvedValue([activity]);
    await render(<HomeScreen />);
    await press(en.home.surpriseMe);

    expect(screen.getByRole('heading', { name: en.home.title })).toBeOnTheScreen();
    expect(screen.getByRole('heading', { name: activity.title })).toBeOnTheScreen();
    // Le libellé est seul dans son texte : l'emoji est à part, et masqué.
    expect(screen.getByText(en.category[activity.category])).toBeOnTheScreen();
    const icon = /^\p{Extended_Pictographic}/u;
    expect(screen.getByText(icon, { includeHiddenElements: true })).toBeOnTheScreen();
    expect(screen.queryByText(icon, { includeHiddenElements: false })).not.toBeOnTheScreen();
  });

  test('announces the drawn activity on iOS', async () => {
    // Déjà remplacée par le preset Jest d'Expo : on oublie les appels des tests précédents.
    const announce = jest.mocked(AccessibilityInfo.announceForAccessibility).mockClear();
    getActivities.mockResolvedValue([activity]);
    await render(<HomeScreen />);
    expect(announce).not.toHaveBeenCalled();

    await press(en.home.surpriseMe);

    expect(announce).toHaveBeenCalledWith(activity.title);
  });

  test('draws a different activity when "Try another" is pressed', async () => {
    const [first, second] = mockActivities;
    getActivities.mockResolvedValue([first, second]);
    // Hasard fixé sur le premier choix : sans la mémoire des activités vues, `first` reviendrait.
    jest.spyOn(Math, 'random').mockReturnValue(0);
    await render(<HomeScreen />);

    await press(en.home.surpriseMe);
    expect(screen.getByText(first.title)).toBeOnTheScreen();

    await press(en.home.reroll);
    expect(screen.getByText(second.title)).toBeOnTheScreen();
  });

  test('shows an error when loading fails, then recovers with "Try again"', async () => {
    getActivities.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce([activity]);
    await render(<HomeScreen />);

    expect(await screen.findByText(en.home.loadError)).toBeOnTheScreen();
    expect(warn).toHaveBeenCalledTimes(1);

    await press(en.home.retry);

    expect(await screen.findByText(en.home.prompt)).toBeOnTheScreen();
    expect(screen.queryByText(en.home.loadError)).not.toBeOnTheScreen();
    expect(getActivities).toHaveBeenCalledTimes(2);
  });

  test('shows a message when the list is empty, then recovers with "Try again"', async () => {
    getActivities.mockResolvedValueOnce([]).mockResolvedValueOnce([activity]);
    await render(<HomeScreen />);

    expect(await screen.findByText(en.home.empty)).toBeOnTheScreen();

    await press(en.home.retry);

    expect(await screen.findByText(en.home.prompt)).toBeOnTheScreen();
    expect(screen.queryByText(en.home.empty)).not.toBeOnTheScreen();
    expect(getActivities).toHaveBeenCalledTimes(2);
  });

  describe('moment filter', () => {
    const tonightOnly = { ...mockActivities[0], id: 'a', title: 'Tonight only', moments: ['tonight' as const] };
    const weekendOnly = { ...mockActivities[0], id: 'b', title: 'Weekend only', moments: ['weekend' as const] };

    async function choose(label: string) {
      await fireEvent.press(screen.getByRole('radio', { name: label }));
    }

    test('offers the three choices before drawing, "Anytime" by default', async () => {
      getActivities.mockResolvedValue([tonightOnly, weekendOnly]);
      await render(<HomeScreen />);
      await screen.findByText(en.home.prompt);

      expect(screen.getByRole('radio', { name: en.moment.tonight })).not.toBeChecked();
      expect(screen.getByRole('radio', { name: en.moment.weekend })).not.toBeChecked();
      expect(screen.getByRole('radio', { name: en.moment.any })).toBeChecked();
    });

    test.each([
      [en.moment.tonight, tonightOnly, weekendOnly],
      [en.moment.weekend, weekendOnly, tonightOnly],
    ])('only draws matching activities: %s', async (label, matching, other) => {
      // La sortie incompatible est en premier : sans filtre, un hasard à 0 la choisirait.
      getActivities.mockResolvedValue([other, matching]);
      jest.spyOn(Math, 'random').mockReturnValue(0);
      await render(<HomeScreen />);
      await screen.findByText(en.home.prompt);
      await choose(label);

      await press(en.home.surpriseMe);
      expect(screen.getByText(matching.title)).toBeOnTheScreen();
      await press(en.home.reroll);
      expect(screen.getByText(matching.title)).toBeOnTheScreen();
    });

    test('allows every activity again when back to "Anytime"', async () => {
      getActivities.mockResolvedValue([weekendOnly]);
      await render(<HomeScreen />);
      await screen.findByText(en.home.prompt);

      await choose(en.moment.tonight);
      expect(screen.getByRole('radio', { name: en.moment.tonight })).toBeChecked();
      expect(screen.getByText(en.home.emptyForMoment)).toBeOnTheScreen();

      await choose(en.moment.any);
      await press(en.home.surpriseMe);
      expect(screen.getByText(weekendOnly.title)).toBeOnTheScreen();
    });

    test('removes the displayed activity when it does not match the new choice', async () => {
      getActivities.mockResolvedValue([tonightOnly]);
      await render(<HomeScreen />);
      await press(en.home.surpriseMe);

      await choose(en.moment.tonight);
      expect(screen.getByText(tonightOnly.title)).toBeOnTheScreen();

      await choose(en.moment.weekend);
      expect(screen.queryByText(tonightOnly.title)).not.toBeOnTheScreen();
      expect(screen.getByText(en.home.emptyForMoment)).toBeOnTheScreen();
    });
  });

  // L'app peut rester ouverte : le tirage se fait à l'heure du clic (US-5.4).
  describe('real dates', () => {
    const concert = {
      ...activity,
      moments: [],
      schedule: { startDate: '2027-01-15', endDate: '2027-01-15', sessions: ['2027-01-15 20:00-22:00'] },
    };

    beforeEach(() => {
      // Vendredi 15 janvier 2027, 21 h à Paris.
      jest.useFakeTimers({ now: new Date('2027-01-15T20:00Z') });
      getActivities.mockResolvedValue([concert]);
    });

    afterEach(() => jest.useRealTimers());

    test('draws an activity taking place tonight', async () => {
      await render(<HomeScreen />);
      await screen.findByText(en.home.prompt);
      await fireEvent.press(screen.getByRole('radio', { name: en.moment.tonight }));

      await press(en.home.surpriseMe);

      expect(screen.getByText(concert.title)).toBeOnTheScreen();
    });

    test.each([
      [en.moment.tonight, en.home.emptyForMoment],
      [en.moment.any, en.home.empty],
    ])('says so when everything ended while the app was open: %s', async (label, message) => {
      await render(<HomeScreen />);
      await screen.findByText(en.home.prompt);
      await fireEvent.press(screen.getByRole('radio', { name: label }));

      // 22 h à Paris : le concert vient de finir.
      jest.setSystemTime(new Date('2027-01-15T21:00Z'));
      await press(en.home.surpriseMe);

      expect(screen.queryByText(concert.title)).not.toBeOnTheScreen();
      expect(screen.getByText(message)).toBeOnTheScreen();
    });
  });
});
