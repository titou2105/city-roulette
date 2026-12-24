import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { openBrowserAsync } from 'expo-web-browser';
import { Linking, Text } from 'react-native';

import { ExternalLink } from '@/components/external-link';

jest.mock('expo-web-browser', () => ({
  openBrowserAsync: jest.fn(),
  WebBrowserPresentationStyle: { AUTOMATIC: 'automatic' },
}));

const URL = 'https://example.com/article';
let openURL: jest.SpiedFunction<typeof Linking.openURL>;

beforeEach(() => {
  openURL = jest.spyOn(Linking, 'openURL').mockResolvedValue(undefined);
  jest.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

async function pressLink() {
  await render(
    <ExternalLink href={URL}>
      <Text>Read</Text>
    </ExternalLink>,
  );
  // L'événement factice par défaut ignore preventDefault : on imite celui de React Native.
  const event = {
    defaultPrevented: false,
    // « this » : la bibliothèque de test recopie l'événement avant de l'envoyer.
    preventDefault() {
      this.defaultPrevented = true;
    },
  };
  await fireEvent.press(screen.getByText('Read'), event);
}

describe('ExternalLink', () => {
  test('opens the in-app browser', async () => {
    jest.mocked(openBrowserAsync).mockResolvedValue({ type: 'opened' } as never);
    await pressLink();
    expect(openBrowserAsync).toHaveBeenCalledWith(URL, expect.anything());
    expect(openURL).not.toHaveBeenCalled();
  });

  test('falls back to the default browser when the in-app browser fails', async () => {
    jest.mocked(openBrowserAsync).mockRejectedValue(new Error('no browser'));
    await pressLink();
    await waitFor(() => expect(openURL).toHaveBeenCalledWith(URL));
  });
});
