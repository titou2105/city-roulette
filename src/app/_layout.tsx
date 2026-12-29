import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { PageHead } from '@/components/page-head';
import { useTheme } from '@/hooks/use-theme';
import { fontFiles } from '@/theme/fonts';

// L'écran de démarrage reste affiché jusqu'au chargement des polices, pour éviter un saut de texte.
SplashScreen.preventAutoHideAsync();

// Layout racine : une simple pile d'écrans (pas d'onglets pour le MVP).
export default function RootLayout() {
  const theme = useTheme();
  const [loaded, error] = useFonts(fontFiles);
  // Une police absente ne bloque pas l'app : la police du système la remplace.
  // Sur le web, la page déjà générée s'affiche tout de suite, sans attendre.
  const isReady = loaded || error !== null || Platform.OS === 'web';

  useEffect(() => {
    if (isReady) SplashScreen.hide();
  }, [isReady]);

  if (!isReady) return null;

  const navigationTheme = theme.dark ? DarkTheme : DefaultTheme;
  const { background, text, accent: primary, surface: card, border } = theme.colors;
  return (
    <ThemeProvider
      value={{
        ...navigationTheme,
        colors: { ...navigationTheme.colors, background, text, primary, card, border },
      }}>
      <PageHead />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
