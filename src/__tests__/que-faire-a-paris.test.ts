import {
  formatPlace,
  isForChildren,
  parseSessions,
  toActivity,
  type ApiEvent,
} from '../../scripts/collect/que-faire-a-paris';

const TODAY = '2026-12-24';

// Événement fictif, au format de l'API.
const event: ApiEvent = {
  id: '1',
  url: 'https://www.paris.fr/evenements/concert-fictif-1',
  title: 'Concert fictif',
  date_start: '2027-01-15T20:30:00+00:00',
  date_end: '2027-01-15T22:30:00+00:00',
  occurrences: '2027-01-15T20:30:00+02:00_2027-01-15T22:30:00+02:00',
  qfap_tags: 'Concert;Festival',
  audience: 'Public adultes. A partir de 18 ans.',
  price_type: 'payant',
  address_name: 'Salle Imaginaire',
  address_street: '1 rue du Test',
  address_zipcode: '75013',
  address_city: 'Paris',
};

function convert(changes: Partial<ApiEvent> = {}) {
  return toActivity({ ...event, ...changes }, TODAY);
}

describe('toActivity', () => {
  test('converts an event to the Activity format', () => {
    expect(convert()).toEqual({
      activity: {
        id: 'qfap-1',
        title: 'Concert fictif',
        summary:
          'Concert et festival – Salle Imaginaire, 1 rue du Test. Public adultes, à partir de 18 ans.',
        category: 'show',
        neighborhood: 'Salle Imaginaire (13e)',
        moments: [],
        schedule: {
          startDate: '2027-01-15',
          endDate: '2027-01-15',
          sessions: ['2027-01-15 20:30-22:30'],
        },
        price: 'paid',
        sourceUrl: event.url,
        sourceName: 'Que Faire à Paris',
      },
    });
  });

  test.each([
    ['gratuit', 'free'],
    ['gratuit sous condition', 'conditional'],
    ['payant', 'paid'],
  ])('keeps the price as given: %s', (price_type, price) => {
    expect(convert({ price_type })).toMatchObject({ activity: { price } });
  });

  test.each<[string, Partial<ApiEvent>]>([
    ['no-title', { title: ' ' }],
    ['no-link', { url: null }],
    ['no-link', { url: 'paris.fr/evenements' }],
    ['children-only', { audience: 'Public enfants.' }],
    ['no-venue', { address_name: null }],
    ['no-venue', { address_name: 'À venir' }],
    ['no-known-type', { qfap_tags: 'Solidarité' }],
    ['no-known-type', { qfap_tags: null }],
    ['no-known-price', { price_type: null }],
    ['over', { occurrences: '2026-12-23T20:00:00+02:00_2026-12-23T22:00:00+02:00' }],
    ['over', { occurrences: null, date_end: '2026-12-23T23:59:59+00:00' }],
  ])('rejects (%s) %j', (rejected, changes) => {
    expect(convert(changes)).toEqual({ rejected });
  });

  test('keeps an event that only has a first and a last day', () => {
    const changes = { occurrences: null, date_start: '2026-11-01T00:00:00+00:00' };
    expect(convert(changes)).toMatchObject({
      activity: { schedule: { startDate: '2026-11-01', endDate: '2027-01-15', sessions: [] } },
    });
  });
});

describe('isForChildren', () => {
  test.each([
    ['Tout public.', 'Concert', false],
    ['Public enfants, jeunes et adultes.', 'Expo', false],
    [null, 'Expo', false],
    ['Public enfants et jeunes. A partir de 7 ans.', 'Sport', true],
    ['Public tout-petits et adultes.', 'Atelier', true],
    ["Tout public. A partir de 3 ans. Jusqu'à 7 ans.", 'Atelier', true],
    ["Tout public. Jusqu'à 99 ans.", 'Atelier', false],
    ['Tout public.', 'Enfants;Théâtre', true],
  ])('%s / %s -> %s', (audience, qfap_tags, expected) => {
    expect(isForChildren({ audience, qfap_tags })).toBe(expected);
  });
});

describe('parseSessions', () => {
  test('ignores the wrong UTC offset, drops past sessions and sorts the others', () => {
    const occurrences = [
      '2027-01-16T20:30:00+02:00_2027-01-16T00:00:00+02:00',
      '2026-12-23T10:00:00+02:00_2026-12-23T11:00:00+02:00',
      '2026-12-24T10:00:00+02:00_2026-12-24T11:00:00+02:00',
    ].join(';');
    expect(parseSessions(occurrences, TODAY)).toEqual([
      '2026-12-24 10:00-11:00',
      '2027-01-16 20:30-00:00',
    ]);
  });

  test('keeps only the start when the end time is unknown', () => {
    const occurrences = '2027-04-28T15:00:00+02:00_2027-04-28T15:00:00+02:00';
    expect(parseSessions(occurrences, TODAY)).toEqual(['2027-04-28 15:00']);
  });

  test('keeps only the date when the source gives no time', () => {
    const occurrences = '2027-03-13T00:00:00+02:00_2027-03-13T23:59:00+02:00';
    expect(parseSessions(occurrences, TODAY)).toEqual(['2027-03-13']);
  });
});

describe('formatPlace', () => {
  test.each([
    ['75001', 'Paris', 'Lieu (1er)'],
    ['75116', 'Paris', 'Lieu (16e)'],
    ['93100', 'Montreuil', 'Lieu (Montreuil)'],
    [null, null, 'Lieu'],
  ])('%s %s -> %s', (zipCode, city, expected) => {
    expect(formatPlace('Lieu', zipCode, city)).toBe(expected);
  });
});
