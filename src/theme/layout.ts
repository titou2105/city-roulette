import { themes } from '@/theme/theme';

// Mesures communes aux thèmes clair et sombre : utilisables dans StyleSheet.create, hors composant.
export const { space, gap, radius, fontSize, lineHeight, touchTarget } = themes.light;

/** Largeur de lecture confortable (environ 70 caractères) sur tablette et ordinateur. */
export const maxContentWidth = 560;
