import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { PixelSprite } from './PixelSprite';
import { shieldSprite, spritePalette } from './sprites';

interface PixelBadgeProps {
  label: string;
  color?: string;
}

export function PixelBadge({ label, color = colors.secondary }: PixelBadgeProps) {
  return (
    <View style={styles.row}>
      <PixelSprite matrix={shieldSprite} palette={{ ...spritePalette, s: color }} pixelSize={3} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontFamily: 'PixelFont',
    fontSize: 10,
    color: colors.text,
  },
});
