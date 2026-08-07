import React from 'react';
import { View } from 'react-native';

/**
 * Rendert ein handdefiniertes Pixel-Sprite als Grid farbiger Quadrate.
 * Bewusst keine Bilddateien: vermeidet jede Bildrechte-Frage (siehe docs/05-datenquellen-recht)
 * und passt zum Pixel-Art-Stil. `matrix` ist ein 2D-Array von Palette-Keys, "" = transparent.
 */
export type SpriteMatrix = string[][];

interface PixelSpriteProps {
  matrix: SpriteMatrix;
  palette: Record<string, string>;
  pixelSize?: number;
}

export function PixelSprite({ matrix, palette, pixelSize = 4 }: PixelSpriteProps) {
  const width = matrix[0]?.length ?? 0;
  return (
    <View style={{ width: width * pixelSize }}>
      {matrix.map((row, y) => (
        <View key={y} style={{ flexDirection: 'row' }}>
          {row.map((cell, x) => (
            <View
              key={x}
              style={{
                width: pixelSize,
                height: pixelSize,
                backgroundColor: cell ? palette[cell] : 'transparent',
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}
