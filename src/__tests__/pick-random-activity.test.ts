import { pickRandomActivity } from '@/data';
import { mockActivities } from '@/mocks/activities';

// Trois activités suffisent : les tours sont courts, donc les cas limites arrivent vite.
const activities = mockActivities.slice(0, 3);
const allIds = activities.map((activity) => activity.id);

// Hasard fixé, pour un résultat identique à chaque lancement : toujours le premier choix,
// toujours celui du milieu, ou toujours le dernier.
const FIXED_RANDOMS = [0, 0.5, 0.999];

// Enchaîne les tirages d'un tour comme le fait l'écran : chacun reçoit les activités déjà vues.
function drawOneRound(random: () => number) {
  const drawnIds: (string | undefined)[] = [];
  let seenIds: string[] = [];
  while (drawnIds.length < activities.length) {
    const draw = pickRandomActivity(activities, seenIds, random);
    drawnIds.push(draw.activity?.id);
    seenIds = draw.seenIds;
  }
  return drawnIds;
}

describe('pickRandomActivity', () => {
  // Le risque de répétition existe au changement de tour, quand tout redevient possible.
  // On essaie donc chaque activité comme « dernière vue », avec chaque hasard.
  test.each(allIds)('never draws the same activity twice in a row (last seen: %s)', (lastSeenId) => {
    const seenIds = [...allIds.filter((id) => id !== lastSeenId), lastSeenId];

    for (const value of FIXED_RANDOMS) {
      const draw = pickRandomActivity(activities, seenIds, () => value);

      expect(allIds).toContain(draw.activity?.id);
      expect(draw.activity?.id).not.toBe(lastSeenId);
    }
  });

  test.each(FIXED_RANDOMS)('shows every activity before repeating one (random = %p)', (value) => {
    const firstRound = drawOneRound(() => value);

    expect([...firstRound].sort()).toEqual([...allIds].sort());
  });

  test('starts a new round once everything has been seen', () => {
    const draw = pickRandomActivity(activities, allIds, () => 0);

    expect(draw.activity?.id).toBe(allIds[0]);
    expect(draw.seenIds).toEqual([allIds[0]]);
  });

  test('remembers activities seen outside a filtered list when a new round starts', () => {
    // Liste filtrée (US-1.3) : seule la première activité est possible, et elle a déjà été vue.
    const draw = pickRandomActivity([activities[0]], [allIds[2], allIds[0]], () => 0);

    expect(draw.seenIds).toEqual([allIds[2], allIds[0]]);
  });

  test('repeats the only activity when there is no other choice', () => {
    const [onlyActivity] = activities;

    expect(pickRandomActivity([onlyActivity], [onlyActivity.id]).activity).toBe(onlyActivity);
  });

  test('draws nothing from an empty list', () => {
    expect(pickRandomActivity([], ['already-seen'])).toEqual({ activity: undefined, seenIds: [] });
  });
});
