// Généré par la skill design du harnais (Verre & lumière v2, accent pink).
// Ne pas modifier à la main : change docs/design.md ou tokens.json, puis relance build.mjs.
// Usage : const theme = useColorScheme() === "dark" ? themes.dark : themes.light;

const shared = {
  space: [0,4,8,12,16,24,32,48,64],
  gap: { list: 8, card: 16, section: 32, screen: 16 },
  radius: { sm: 12, md: 18, full: 999 },
  fontSize: { xs: 12, sm: 14, base: 15, lg: 17, xl: 20, "2xl": 24, "3xl": 32 },
  lineHeight: 1.5,
  fontWeight: { regular: "400", heading: "700", display: "800" },
  // Charger les polices avec expo-font / @expo-google-fonts (paquet du nom de la police), sous ces noms.
  fontFamily: { sans: "Plus Jakarta Sans", mono: "JetBrains Mono" },
  // Intensité de flou pour expo-blur (0-100) ; durées d'animation en ms (0 si « réduire les animations »).
  blurIntensity: 44,
  motion: { fast: 150, base: 250, slow: 450 },
  touchTarget: 44,
} as const;

export const themes = {
  light: {
    ...shared,
    dark: false,
    colors: {
      background: "#f2f3fa",
      text: "#0f1020",
      muted: "#50526b",
      border: "#dddfec",
      success: "#166534",
      successSoft: "#e3f5ea",
      warn: "#a14a06",
      warnSoft: "#fdf1df",
      danger: "#b42318",
      dangerSoft: "#fdeceb",
      surface: "#fafafd",
      surface2: "#f9f9fd",
      accent: "#be185d",
      accentForeground: "#ffffff",
      accentSoft: "#f4e3ed",
      dangerForeground: "#ffffff",
    },
    glass: { surface: "rgba(255, 255, 255, 0.62)", surface2: "rgba(255, 255, 255, 0.5)", border: "rgba(255, 255, 255, 0.85)" },
    halo: { accent: "rgba(190, 24, 93, 0.2)", accentLow: "rgba(190, 24, 93, 0.12)", secondary: "rgba(244, 114, 182, 0.14)" },
    glow: { color: "#be185d", opacity: 0.6, radius: 14, offsetY: 8 },
  },
  dark: {
    ...shared,
    dark: true,
    colors: {
      background: "#07070c",
      text: "#f4f4fb",
      muted: "#aeafc4",
      border: "#25252f",
      success: "#4ade80",
      successSoft: "#10281a",
      warn: "#fbbf24",
      warnSoft: "#2f230a",
      danger: "#f97066",
      dangerSoft: "#331413",
      surface: "#131318",
      surface2: "#1b1b1f",
      accent: "#f472b6",
      accentForeground: "#07070c",
      accentSoft: "#402638",
      dangerForeground: "#07070c",
    },
    glass: { surface: "rgba(255, 255, 255, 0.05)", surface2: "rgba(255, 255, 255, 0.08)", border: "rgba(255, 255, 255, 0.09)" },
    halo: { accent: "rgba(244, 114, 182, 0.26)", accentLow: "rgba(244, 114, 182, 0.14)", secondary: "rgba(244, 114, 182, 0.12)" },
    glow: { color: "#f472b6", opacity: 0.6, radius: 14, offsetY: 8 },
  },
} as const;

export type Theme = (typeof themes)["light"];
