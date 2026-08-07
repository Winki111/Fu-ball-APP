// Retro-Arcade-Stadion-Palette: Flutlicht-Nacht statt Handheld-Grau.
// Kräftig, gesättigt, kontrastreich statt gedeckt/trist.

export const colors = {
  // Hintergründe — tiefes Flutlicht-Indigo statt Navy-Grau
  bg: '#160f30',
  bgAlt: '#1f1543',

  // Panels / Dialogboxen — deutlich abgesetzter Violett-Ton, kein dunkles Blau-Grau mehr
  panel: '#2b1f5e',
  panelBorderLight: '#7c5cff',
  panelBorderDark: '#0a0620',

  // Gras/Feld-Akzent (Fußball-Bezug)
  pitch: '#16a34a',
  pitchLight: '#22c55e',

  // Primärfarbe — heißes Flutlicht-Orange statt mattes Gold
  primary: '#ff5a36',
  primaryDark: '#c23a1c',
  primaryLight: '#ff8a65',

  // Sekundär — elektrisches Cyan statt blasses Pixel-Blau
  secondary: '#00c2ff',
  secondaryDark: '#0086b3',

  // Erfolg / Fehler — kräftiger
  success: '#22e07a',
  successDark: '#0f9c53',
  danger: '#ff3b5c',
  dangerDark: '#b8102c',

  // Text
  text: '#f5f3ff',
  textDim: '#a99fd6',
  textInverse: '#160f30',

  // Divisions-/Rating-Akzente
  gold: '#ffd23f',
  silver: '#cbd5e1',
  bronze: '#d08a4b',

  white: '#ffffff',
  black: '#000000',
} as const;

export type ColorName = keyof typeof colors;
