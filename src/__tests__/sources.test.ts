import sources from '../../sources.json';

// Garde-fou de sources.json (US-5.1) : la collecte automatique (US-5.2) lira ce fichier.
// Les règles s'appliquent à chaque ligne : ajouter une source ne demande pas de toucher au test.
const STATUSES = ['active', 'to-review', 'rejected'];

const isHttpsUrl = (value: unknown) => typeof value === 'string' && /^https:\/\/\S+$/.test(value);

describe('sources.json', () => {
  test.each(sources)('describes "$name" completely', (source) => {
    expect(source.name.trim()).not.toBe('');
    expect(source.city.trim()).not.toBe('');
    expect(source.reason.trim()).not.toBe('');
    expect(source.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(typeof source.termsCompatible).toBe('boolean');
    expect(STATUSES).toContain(source.status);
    // null = cherché, mais pas trouvé.
    for (const url of [source.rssUrl, source.apiUrl, source.termsUrl]) {
      expect(url === null || isHttpsUrl(url)).toBe(true);
    }
  });

  test('only activates sources we are allowed to use and able to read', () => {
    for (const source of sources.filter(({ status }) => status === 'active')) {
      expect(source).toMatchObject({ termsCompatible: true, termsUrl: expect.any(String) });
      expect(source.rssUrl ?? source.apiUrl).not.toBeNull();
    }
  });

  test('has at least five sources, one of them active, and no duplicate', () => {
    expect(sources.length).toBeGreaterThanOrEqual(5);
    expect(sources.some(({ status }) => status === 'active')).toBe(true);
    const keys = sources.map(({ city, name }) => `${city}/${name}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
