// Modernes Sport-App-Design: dunkles Stadion-Dashboard statt Pixel-Art/Game-Boy-Look.
// Angelehnt an FIFA/EA-FC-Menüs (dunkle Karten, Neon-Rasen-Grün als Akzent, klare
// Sans-Serif-Hierarchie) — bewusst ohne echte Vereinslogos/Fotos, siehe docs/05.

export const colors = {
  // Hintergründe — tiefes Indigo wie eine moderne Gaming-Plattform-Startseite
  // (GeoGuessr-artig), statt neutralem Anthrazit. Der Grünton bleibt der CTA-Akzent.
  bg: '#161130',
  bgAlt: '#1d1740',

  // Karten/Panels — dezent abgesetzte Fläche mit feinem Rand statt dickem Pixel-Bevel
  surface: '#241d4e',
  surfaceAlt: '#2d2560',
  border: '#3a3170',
  borderLight: '#544a94',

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
  panel: '#241d4e',
  panelBorderLight: '#544a94',
  panelBorderDark: '#100c24',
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
  // Hero-Verlauf der Landing-Page: heller Indigo-Schimmer oben, abfallend in den BG —
  // ersetzt das große Key-Visual, das GeoGuessr dort als Foto einsetzt.
  hero: ['#3a2d7a', '#221a52', colors.bg] as const,
  // Dezenter Verlauf für große Feature-Panels.
  panel: ['#2a2258', '#1c1642'] as const,
} as const;
