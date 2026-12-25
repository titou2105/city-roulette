import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { MIN_ACTIVITIES, runCollection, type Source } from '../../scripts/collect/run-collection';

const TODAY = '2026-12-24';
const PREVIOUS = '{"previous":true}';
const source: Source = {
  name: 'Que Faire à Paris',
  status: 'active',
  apiUrl: 'https://example.test/datasets/fictif/records',
};

let outputDir: string;
let outputFile: string;
let fetchMock: jest.SpyInstance;

beforeEach(() => {
  outputDir = mkdtempSync(join(tmpdir(), 'collect-'));
  outputFile = join(outputDir, 'que-faire-a-paris.json');
  writeFileSync(outputFile, PREVIOUS);
  fetchMock = jest.spyOn(globalThis, 'fetch');
  jest.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
  rmSync(outputDir, { recursive: true });
});

function fakeEvents(count: number) {
  return Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    url: `https://www.paris.fr/evenements/fictif-${index + 1}`,
    title: `Concert fictif ${index + 1}`,
    date_start: '2027-01-15T20:30:00+00:00',
    date_end: '2027-01-15T22:30:00+00:00',
    occurrences: '2027-01-15T20:30:00+02:00_2027-01-15T22:30:00+02:00',
    qfap_tags: 'Concert',
    audience: 'Public adultes.',
    price_type: 'payant',
    address_name: 'Salle Imaginaire',
    address_street: null,
    address_zipcode: '75013',
    address_city: 'Paris',
  }));
}

function answerWith(body: unknown, status = 200) {
  fetchMock.mockResolvedValue({ ok: status < 400, status, json: async () => body });
}

const savedFile = () => readFileSync(outputFile, 'utf8');

describe('runCollection', () => {
  test('replaces the file with a valid collection, using a single request', async () => {
    answerWith(fakeEvents(MIN_ACTIVITIES));
    await runCollection([source], outputDir, TODAY);

    const saved = JSON.parse(savedFile());
    expect(saved.collectedAt).toBe(TODAY);
    expect(saved.license).toContain('ODbL');
    expect(saved.activities).toHaveLength(MIN_ACTIVITIES);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain('/exports/json?');
  });

  test('only reads active sources', async () => {
    answerWith(fakeEvents(MIN_ACTIVITIES));
    const pending = { ...source, name: 'Blog fictif', status: 'to-review' };
    await runCollection([pending, source], outputDir, TODAY);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  test.each([
    ['is unreachable', () => fetchMock.mockRejectedValue(new Error('réseau coupé'))],
    ['answers with an error', () => answerWith({}, 503)],
    ['is empty', () => answerWith([])],
    ['has too few activities', () => answerWith(fakeEvents(MIN_ACTIVITIES - 1))],
    ['changes its format', () => answerWith({ message: 'nouveau format' })],
  ])('fails and keeps the previous file when the source %s', async (_, breakSource) => {
    breakSource();
    await expect(runCollection([source], outputDir, TODAY)).rejects.toThrow();
    expect(savedFile()).toBe(PREVIOUS);
  });

  test('keeps an activity only once when the source repeats it', async () => {
    const events = fakeEvents(MIN_ACTIVITIES);
    answerWith([...events, events[0]]);
    await runCollection([source], outputDir, TODAY);
    expect(JSON.parse(savedFile()).activities).toHaveLength(MIN_ACTIVITIES);
  });

  test.each([
    ['has no reader', { ...source, name: 'Blog fictif' }],
    ['has no API address', { ...source, name: 'Blog fictif', apiUrl: null }],
  ])('writes nothing when another active source %s', async (_, unknown) => {
    answerWith(fakeEvents(MIN_ACTIVITIES));
    await expect(runCollection([source, unknown], outputDir, TODAY)).rejects.toThrow('Blog fictif');
    expect(savedFile()).toBe(PREVIOUS);
  });

  test('fails when no source is active', async () => {
    await expect(runCollection([], outputDir, TODAY)).rejects.toThrow('Aucune source active');
  });
});
