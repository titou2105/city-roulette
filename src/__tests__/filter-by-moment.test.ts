import { filterByMoment } from '@/data';
import type { Activity, ActivityMoment, ActivitySchedule } from '@/data/types';
import { mockActivities } from '@/mocks/activities';

// Les heures sont données en UTC (« Z ») : le résultat ne dépend ni de l'horloge ni du fuseau
// de l'ordinateur. À Paris : +1 h en hiver, +2 h en été.
// Repères : jeudi 14, vendredi 15, samedi 16, dimanche 17, lundi 18 janvier 2027.
const THURSDAY_NOON = '2027-01-14T11:00Z';
const FRIDAY_20H = '2027-01-15T19:00Z';
const SATURDAY_NOON = '2027-01-16T11:00Z';
const SUNDAY_NOON = '2027-01-17T11:00Z';
const SUNDAY_22H = '2027-01-17T21:00Z';
const MONDAY_00H30 = '2027-01-17T23:30Z';

function isKept(schedule: ActivitySchedule, moment: ActivityMoment | undefined, now: string) {
  const activity: Activity = { ...mockActivities[0], moments: [], schedule };
  return filterByMoment([activity], moment, new Date(now)).length === 1;
}

// Dates larges : quand une sortie a des séances, ce sont elles qui comptent.
function withSessions(...sessions: string[]): ActivitySchedule {
  return { startDate: '2026-01-01', endDate: '2028-12-31', sessions };
}

function withoutSessions(startDate: string, endDate: string): ActivitySchedule {
  return { startDate, endDate, sessions: [] };
}

describe('tonight', () => {
  test.each<[string, string, string, boolean]>([
    ['session this evening', '2027-01-15 20:30-22:30', FRIDAY_20H, true],
    ['session in progress', '2027-01-15 19:00-20:01', FRIDAY_20H, true],
    ['session that just ended', '2027-01-15 18:30-20:00', FRIDAY_20H, false],
    ['afternoon session ending after 18:00', '2027-01-14 14:00-18:01', THURSDAY_NOON, true],
    ['afternoon session ending at 18:00', '2027-01-14 14:00-18:00', THURSDAY_NOON, false],
    ['session tomorrow evening', '2027-01-15 20:30-22:30', THURSDAY_NOON, false],
    ['session ending after midnight', '2027-01-15 22:00-04:00', FRIDAY_20H, true],
    ['session ending at midnight', '2027-01-15 21:00-00:00', FRIDAY_20H, true],
    ['party of the previous evening, after midnight', '2027-01-17 22:00-04:00', MONDAY_00H30, false],
    ['evening of the new day, after midnight', '2027-01-18 20:00-22:00', MONDAY_00H30, true],
    ['no time given', '2027-01-15', FRIDAY_20H, false],
    ['unknown end, not started', '2027-01-15 20:30', FRIDAY_20H, true],
    ['unknown end, already started', '2027-01-15 19:30', FRIDAY_20H, false],
    ['unknown end, afternoon', '2027-01-14 15:00', THURSDAY_NOON, false],
  ])('%s', (_case, session, now, expected) => {
    expect(isKept(withSessions(session), 'tonight', now)).toBe(expected);
  });

  test('never keeps an activity without detailed sessions', () => {
    expect(isKept(withoutSessions('2027-01-15', '2027-01-15'), 'tonight', FRIDAY_20H)).toBe(false);
  });
});

describe('weekend', () => {
  test.each<[string, string, string, boolean]>([
    ['on Thursday, next Saturday', '2027-01-16 14:00-16:00', THURSDAY_NOON, true],
    ['on Thursday, Saturday of the week after', '2027-01-23 14:00-16:00', THURSDAY_NOON, false],
    ['on Friday evening, a session that same evening', '2027-01-15 21:00-23:00', FRIDAY_20H, false],
    ['on Friday evening, Saturday', '2027-01-16 10:00-12:00', FRIDAY_20H, true],
    ['on Friday evening, Sunday', '2027-01-17 10:00-12:00', FRIDAY_20H, true],
    ['on Friday evening, Monday', '2027-01-18 10:00-12:00', FRIDAY_20H, false],
    ['on Saturday, a session already over', '2027-01-16 09:00-11:00', SATURDAY_NOON, false],
    ['on Saturday, Sunday', '2027-01-17 09:00-11:00', SATURDAY_NOON, true],
    ['on Sunday, a session later that day', '2027-01-17 15:00-17:00', SUNDAY_NOON, true],
    ['on Sunday, Saturday is over', '2027-01-16 15:00-17:00', SUNDAY_NOON, false],
    ['on Sunday, not the following weekend', '2027-01-23 15:00-17:00', SUNDAY_NOON, false],
    ['on Sunday after midnight, Saturday party in progress', '2027-01-16 23:00-05:00', '2027-01-17T01:00Z', true],
    ['on Sunday evening, a session until Monday', '2027-01-17 21:00-01:00', SUNDAY_22H, true],
    ['on Monday after midnight, the next weekend', '2027-01-23 15:00-17:00', MONDAY_00H30, true],
    ['Saturday session without a time', '2027-01-16', SATURDAY_NOON, true],
    ['Saturday session without a time, on Sunday', '2027-01-16', SUNDAY_NOON, false],
  ])('%s', (_case, session, now, expected) => {
    expect(isKept(withSessions(session), 'weekend', now)).toBe(expected);
  });

  test.each<[string, string, string, string, boolean]>([
    ['dates around the weekend', '2026-12-01', '2027-03-01', FRIDAY_20H, true],
    ['Saturday only', '2027-01-16', '2027-01-16', FRIDAY_20H, true],
    ['from Sunday', '2027-01-17', '2027-02-01', FRIDAY_20H, true],
    ['until Friday', '2027-01-01', '2027-01-15', FRIDAY_20H, false],
    ['from Monday', '2027-01-18', '2027-02-01', FRIDAY_20H, false],
    ['until Saturday, on Sunday', '2027-01-01', '2027-01-16', SUNDAY_NOON, false],
    ['until Sunday, on Sunday', '2027-01-01', '2027-01-17', SUNDAY_22H, true],
  ])('without detailed sessions: %s', (_case, startDate, endDate, now, expected) => {
    expect(isKept(withoutSessions(startDate, endDate), 'weekend', now)).toBe(expected);
  });
});

describe('any moment', () => {
  test('drops an activity whose sessions are all over, even if the file is old', () => {
    const schedule = withSessions('2027-01-10 20:00-22:00', '2027-01-15 18:00-19:00');

    expect(isKept(schedule, undefined, '2027-01-15T17:59Z')).toBe(true);
    expect(isKept(schedule, undefined, '2027-01-15T18:00Z')).toBe(false);
  });

  test('keeps an activity without detailed sessions until the end of its last day', () => {
    const schedule = withoutSessions('2027-01-01', '2027-01-17');

    expect(isKept(schedule, undefined, SUNDAY_22H)).toBe(true);
    expect(isKept(schedule, undefined, MONDAY_00H30)).toBe(false);
  });

  test('keeps every activity without real dates (mock data)', () => {
    expect(filterByMoment(mockActivities, undefined, new Date(FRIDAY_20H))).toEqual(mockActivities);
  });
});

// Le même horaire affiché à Paris correspond à deux heures UTC différentes avant et après.
describe('daylight saving time', () => {
  test.each([
    ['day before spring change (+1)', '2027-03-27', '2027-03-27T19:59Z', '2027-03-27T20:00Z'],
    ['day of spring change (+2)', '2027-03-28', '2027-03-28T18:59Z', '2027-03-28T19:00Z'],
    ['day before autumn change (+2)', '2027-10-30', '2027-10-30T18:59Z', '2027-10-30T19:00Z'],
    ['day of autumn change (+1)', '2027-10-31', '2027-10-31T19:59Z', '2027-10-31T20:00Z'],
  ])('%s: a session ends at 21:00 in Paris', (_case, day, before, after) => {
    for (const moment of ['tonight', 'weekend'] as const) {
      expect(isKept(withSessions(`${day} 19:00-21:00`), moment, before)).toBe(true);
      expect(isKept(withSessions(`${day} 19:00-21:00`), moment, after)).toBe(false);
    }
  });
});
