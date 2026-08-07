import { SpriteMatrix } from './PixelSprite';

// Kleine Helferfunktion: String-Zeilen -> Zeichen-Matrix. '.' = transparent.
function rows(strs: string[]): SpriteMatrix {
  return strs.map((s) => s.split(''));
}

// Gemeinsame Palette für alle Sprites — Keys müssen zu den Matrizen unten passen.
export const spritePalette: Record<string, string> = {
  k: '#0c1626', // Outline / dunkel
  w: '#f4f1e8', // Weiß
  g: '#f4b41a', // Gold
  y: '#ffd866', // Helles Gold (Highlight)
  s: '#3ea6ff', // Shield/Badge Grundfarbe (wird pro Division überschrieben)
  p: '#2e7d4f', // Pitch-Grün
};

export const ballSprite: SpriteMatrix = rows([
  '..kkkkkk..',
  '.kwwwwwwk.',
  'kwwwkwwwwk',
  'kwwwwwwwwk',
  'kwwwwwwwwk',
  'kwwwwwwwwk',
  'kwwwwwwwwk',
  'kwwwkwwwwk',
  '.kwwwwwwk.',
  '..kkkkkk..',
]);

export const trophySprite: SpriteMatrix = rows([
  '.kggggk..',
  'kgggggyk.',
  'kgygggyk.',
  '.kggggk..',
  '..kgyk...',
  '..kgyk...',
  '.kggggk..',
  'kkkkkkkkk',
  '.kkkkkk..',
]);

export const starSprite: SpriteMatrix = rows([
  '...y...',
  '..yyy..',
  'yyyyyyy',
  '.yyyyy.',
  '..y.y..',
  '.y...y.',
  'y.....y',
]);

export const shieldSprite: SpriteMatrix = rows([
  '.sssssss.',
  'sssssssss',
  'sssssssss',
  'sssssssss',
  '.sssssss.',
  '..sssss..',
  '...sss...',
  '....s....',
]);
