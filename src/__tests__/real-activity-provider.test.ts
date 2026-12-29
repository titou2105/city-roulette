import collected from '@/data/collected/que-faire-a-paris.json';
import {
  DOWNLOAD_TIMEOUT_MS,
  PUBLISHED_ACTIVITIES_URL,
  realActivityProvider,
} from '@/data/real-activity-provider';
import { mockActivities } from '@/mocks/activities';

// Aucun vrai appel réseau : chaque test choisit la réponse du serveur (US-5.6).
let fetchMock: jest.SpiedFunction<typeof fetch>;
let warn: jest.SpiedFunction<typeof console.warn>;

beforeEach(() => {
  // Minuit le jour de la collecte : aucune sortie de la copie embarquée n'est terminée.
  jest.useFakeTimers({ now: new Date(`${collected.collectedAt}T00:00:00+02:00`) });
  fetchMock = jest.spyOn(globalThis, 'fetch');
  warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

function respondWith(body: unknown, status = 200) {
  const response = { ok: status === 200, status, json: async () => body };
  fetchMock.mockResolvedValue(response as Response);
}

async function expectBundledCopy(result: ReturnType<typeof realActivityProvider.getActivities>) {
  expect(await result).toHaveLength(collected.activities.length);
  expect(warn).toHaveBeenCalledTimes(1);
}

test('uses the published file when it is available', async () => {
  const published = [mockActivities[0]];
  respondWith({ activities: published });

  expect(await realActivityProvider.getActivities()).toEqual(published);
  expect(fetchMock).toHaveBeenCalledWith(PUBLISHED_ACTIVITIES_URL, expect.anything());
  expect(warn).not.toHaveBeenCalled();
});

test('falls back to the bundled copy when offline', async () => {
  fetchMock.mockRejectedValue(new TypeError('Network request failed'));

  await expectBundledCopy(realActivityProvider.getActivities());
});

test.each([
  ['the server stays silent', false],
  ['the download is too slow', true],
])('falls back to the bundled copy when %s', async (_name, hasHeaders) => {
  // Le vrai AbortSignal.timeout échappe aux faux minuteurs : on le refait avec setTimeout.
  jest.spyOn(AbortSignal, 'timeout').mockImplementation((ms) => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), ms);
    return controller.signal;
  });
  fetchMock.mockImplementation((_url, init) => {
    const untilAborted = new Promise<never>((_resolve, reject) => {
      init?.signal?.addEventListener('abort', () => reject(new Error('Aborted')));
    });
    // Trop lent : la réponse commence, mais son contenu n'arrive jamais en entier.
    const slowResponse = { ok: true, status: 200, json: () => untilAborted } as unknown as Response;
    return hasHeaders ? Promise.resolve(slowResponse) : untilAborted;
  });
  let isSettled = false;
  const result = realActivityProvider.getActivities().finally(() => {
    isSettled = true;
  });

  await jest.advanceTimersByTimeAsync(DOWNLOAD_TIMEOUT_MS - 1);
  expect(isSettled).toBe(false);
  await jest.advanceTimersByTimeAsync(1);
  await expectBundledCopy(result);
});

test.each([
  ['an error page', {}, 404],
  ['an empty list', { activities: [] }, 200],
  ['an unknown format', { events: [] }, 200],
  ['nothing', null, 200],
])('falls back to the bundled copy when the server returns %s', async (_name, body, status) => {
  respondWith(body, status);

  await expectBundledCopy(realActivityProvider.getActivities());
});

test('falls back to the bundled copy when the file is not JSON', async () => {
  const json = async () => JSON.parse('<html>');
  fetchMock.mockResolvedValue({ ok: true, status: 200, json } as Response);

  await expectBundledCopy(realActivityProvider.getActivities());
});
