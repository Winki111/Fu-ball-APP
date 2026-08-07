// Retro-Gaming-Palette, angelehnt an Game-Boy-Color / 16-Bit-Sportspiele.
// Bewusst satte, klar unterscheidbare Farben statt Fotorealismus.

export const colors = {
  // Hintergründe
  bg: '#0f1b2d',
  bgAlt: '#16243b',

  // Panels / Dialogboxen im Game-Boy-Stil
  panel: '#1e3358',
  panelBorderLight: '#4d6fa8',
  panelBorderDark: '#08101d',

  // Gras/Feld-Akzent (Fußball-Bezug)
  pitch: '#2e7d4f',
  pitchLight: '#3f9c66',

  // Primärfarbe (Buttons, Highlights) — kräftiges Gold/Orange, wie Trophäen
  primary: '#f4b41a',
  primaryDark: '#b8790a',
  primaryLight: '#ffd866',

  // Sekundär (Aktionen, Links) — Pixel-Blau
  secondary: '#3ea6ff',
  secondaryDark: '#1c6fb8',

  // Erfolg / Fehler
  success: '#4dd68a',
  successDark: '#1f8a55',
  danger: '#ff5d5d',
  dangerDark: '#b02e2e',

  // Text
  text: '#f4f1e8',
  textDim: '#9fb0c9',
  textInverse: '#0f1b2d',

  // Divisions-/Rating-Akzente
  gold: '#ffd866',
  silver: '#cbd5e1',
  bronze: '#d08a4b',

  white: '#ffffff',
  black: '#000000',
} as const;

export type ColorName = keyof typeof colors;
