// Modernes Sport-App-Design: dunkles Stadion-Dashboard statt Pixel-Art/Game-Boy-Look.
// Angelehnt an FIFA/EA-FC-Menüs (dunkle Karten, Neon-Rasen-Grün als Akzent, klare
// Sans-Serif-Hierarchie) — bewusst ohne echte Vereinslogos/Fotos, siehe docs/05.

export const colors = {
  // Hintergründe — Stadion bei Nacht: fast schwarzes Anthrazit statt Retro-Indigo
  bg: '#0b0f14',
  bgAlt: '#121820',

  // Karten/Panels — dezent abgesetzte Fläche mit feinem Rand statt dickem Pixel-Bevel
  surface: '#171f28',
  surfaceAlt: '#1e2833',
  border: '#2a3644',
  borderLight: '#3a4a5a',

  // Rasen-Akzent (Fußball-Bezug), für Verläufe/Glow
  pitch: '#0d3d24',
  pitchLight: '#1a7a44',

  // Primärfarbe — Neon-Rasen-Grün als CTA-/Erfolgsfarbe
  primary: '#2bd97c',
  primaryDark: '#159a56',
  primaryLight: '#6bf5ab',

  // Sekundär — Elektrisch-Blau für zweite Aktionen/Highlights
  secondary: '#3bb6ff',
  secondaryDark: '#1c86cc',
  secondaryLight: '#8ad6ff',

  // Erfolg / Fehler
  success: '#2bd97c',
  successDark: '#159a56',
  danger: '#ff4d5e',
  dangerDark: '#c4212f',

  // Text
  text: '#f2f5f8',
  textDim: '#8b98a5',
  textInverse: '#0b0f14',

  // Divisions-/Rating-Akzente
  gold: '#f5b83d',
  silver: '#cbd5e1',
  bronze: '#c9884b',

  white: '#ffffff',
  black: '#000000',

  // Legacy-Aliase für die noch vorhandenen (unbenutzten) Pixel-Art-Komponenten aus dem
  // ersten Prototyp-Anlauf — nur damit `tsc` projektweit sauber bleibt, kein aktiver Einsatz.
  panel: '#171f28',
  panelBorderLight: '#3a4a5a',
  panelBorderDark: '#0a0e12',
} as const;

export type ColorName = keyof typeof colors;

// Verlaufspaare für LinearGradient — Karten/Buttons bekommen dadurch den
// leichten "Sheen", der Pixel-Bevel-Rahmen ersetzt.
export const gradients = {
  primary: [colors.primaryLight, colors.primary, colors.primaryDark] as const,
  secondary: [colors.secondaryLight, colors.secondary, colors.secondaryDark] as const,
  danger: [colors.danger, colors.dangerDark] as const,
  surface: [colors.surfaceAlt, colors.surface] as const,
  pitch: [colors.pitchLight, colors.pitch] as const,
  hero: ['#152018', colors.bg] as const,
} as const;
