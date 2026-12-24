import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { PageHead } from '@/components/page-head';
// Notre hook (et non celui de react-native) : il évite un décalage serveur/navigateur sur le web.
import { useColorScheme } from '@/hooks/use-color-scheme';

// Layout racine : une simple pile d'écrans (pas d'onglets pour le MVP).
export default function RootLayout() {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <PageHead />
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  );
}
