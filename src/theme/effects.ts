import type { ViewStyle } from 'react-native';

import type { AppTheme } from '@/hooks/use-theme';

/** Fond d'écran : deux halos de l'accent, en haut et en bas à droite. Une seule fois par écran. */
export function haloBackground({ colors, halo }: AppTheme): ViewStyle {
  return {
    backgroundColor: colors.background,
    backgroundImage: [
      `radial-gradient(circle at 20% 0%, ${halo.accent}, transparent 60%)`,
      `radial-gradient(circle at 100% 100%, ${halo.accentLow}, transparent 55%)`,
    ].join(', '),
  };
}

/** Lueur sous l'action principale et le choix actif. */
export function glowShadow({ glow }: AppTheme): string {
  // Couleur #rrggbb suivie de son opacité en hexadécimal : #rrggbbaa.
  const alpha = Math.round(glow.opacity * 255).toString(16).padStart(2, '0');
  return `0px ${glow.offsetY}px ${glow.radius * 2}px -${glow.offsetY}px ${glow.color}${alpha}`;
}

/** Contour du focus clavier (web) : le navigateur l'affiche, on ne choisit que sa couleur. */
export function focusRing({ colors }: AppTheme): ViewStyle {
  return { outlineColor: colors.accent, outlineOffset: 2 };
}
