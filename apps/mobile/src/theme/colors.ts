// "Smooth"-Designsystem: weiche, luftige Gaming-Landingpage statt harter Scoreboard-Optik.
// Orientierung: geoguessr.com (Aufbau, große Headlines) + higherlowergame.com (runde Pills,
// große diffuse Schatten, freundliches Grün, viel Weißraum).
//
// Leitregeln, die den Unterschied zur Vorgängerversion ausmachen:
//   - Flächen werden über Helligkeit getrennt, nicht über 1px-Ränder. Ränder sind sehr dezent.
//   - Schatten sind groß und weich (siehe `shadow`), nicht klein und hart.
//   - Radien sind großzügig (siehe `radius`), Buttons vollständig rund.

export const colors = {
  // Hintergründe — sehr dunkles Violett-Schwarz, dadurch weicher als reines Anthrazit
  bg: '#100e1c',
  bgAlt: '#171528',

  // Karten/Panels — durch Helligkeit abgesetzt, nicht durch Kontrastrand
  surface: '#1d1a30',
  surfaceAlt: '#252140',
  border: '#2b2745',
  borderLight: '#3b3560',

  // Rasen-Akzent (Fußball-Bezug), für Verläufe/Glow
  pitch: '#12402c',
  pitchLight: '#1f7d55',

  // Primärfarbe — weiches Mint-Grün, freundlicher als Neon
  primary: '#45dd97',
  primaryDark: '#25a870',
  primaryLight: '#8bf0c2',

  // Sekundär — sanftes Periwinkle statt hartem Elektroblau
  secondary: '#8b95ff',
  secondaryDark: '#5b64d6',
  secondaryLight: '#b9bfff',

  // Erfolg / Fehler
  success: '#45dd97',
  successDark: '#25a870',
  danger: '#ff6b7d',
  dangerDark: '#d13a4e',

  // Text
  text: '#f4f2fb',
  textDim: '#9791b5',
  textInverse: '#100e1c',

  // Divisions-/Rating-Akzente
  gold: '#ffc978',
  silver: '#d5d2e4',
  bronze: '#d09a6b',

  white: '#ffffff',
  black: '#000000',

  // Legacy-Aliase für die noch vorhandenen (unbenutzten) Pixel-Art-Komponenten aus dem
  // ersten Prototyp-Anlauf — nur damit `tsc` projektweit sauber bleibt, kein aktiver Einsatz.
  panel: '#1d1a30',
  panelBorderLight: '#3b3560',
  panelBorderDark: '#0b0a14',
} as const;

export type ColorName = keyof typeof colors;

/** Ecken-Radien zentral — großzügiger als zuvor, das ist der halbe "smooth"-Effekt. */
export const radius = {
  sm: 14,
  md: 20,
  lg: 28,
  xl: 36,
  pill: 999,
} as const;

/**
 * Große, weiche Schatten (higherlowergame.com nutzt z. B. `0 15px 40px rgba(0,0,0,.1)`).
 * Auf Web rendert React Native das als box-shadow, auf Android greift `elevation`.
 */
export const shadow = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 28,
    elevation: 6,
  },
  lifted: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.38,
    shadowRadius: 44,
    elevation: 12,
  },
} as const;

/** Farbiger Glow unter Akzent-Elementen — ersetzt harte Akzentränder. */
export function glow(color: string, strength: 'soft' | 'lifted' = 'soft') {
  return { ...shadow[strength], shadowColor: color, shadowOpacity: strength === 'soft' ? 0.35 : 0.5 };
}

// Verlaufspaare für LinearGradient — flach und weich, kein harter "Sheen".
export const gradients = {
  primary: [colors.primaryLight, colors.primary, colors.primaryDark] as const,
  secondary: [colors.secondaryLight, colors.secondary, colors.secondaryDark] as const,
  danger: [colors.danger, colors.dangerDark] as const,
  surface: [colors.surfaceAlt, colors.surface] as const,
  pitch: [colors.pitchLight, colors.pitch] as const,
  // Hero-Verlauf: weicher Violett-Schimmer, der in den Hintergrund ausläuft.
  hero: ['#2b2450', '#1a1730', colors.bg] as const,
  // Dezenter Verlauf für große Feature-Panels.
  panel: ['#252140', '#1a1730'] as const,
} as const;
