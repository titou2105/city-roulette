import appConfig from '../../app.json';
import { themes } from '@/theme/theme';

// app.json ne peut pas lire le thème : ce test signale un accent changé d'un seul côté.
test('icon and splash backgrounds use the theme accent', () => {
  const { accent } = themes.light.colors;
  const { android, plugins } = appConfig.expo;

  expect(android.adaptiveIcon.backgroundColor).toBe(accent);
  expect(plugins).toContainEqual([
    'expo-splash-screen',
    expect.objectContaining({ backgroundColor: accent }),
  ]);
});
