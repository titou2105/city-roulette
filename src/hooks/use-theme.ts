import { useColorScheme } from '@/hooks/use-color-scheme';
import { themes } from '@/theme/theme';

export type AppTheme = (typeof themes)['light' | 'dark'];

/** Thème clair ou sombre, selon le réglage de l'appareil. */
export function useTheme(): AppTheme {
  return useColorScheme() === 'dark' ? themes.dark : themes.light;
}
