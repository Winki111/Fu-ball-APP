import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';

interface PixelPanelProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
}

/**
 * Game-Boy-artige Dialogbox: dicker dunkler Außenrand, heller Bevel-Rand innen,
 * versetzter "Pixel-Schatten" unten rechts statt weichem Blur-Shadow.
 */
export function PixelPanel({ children, style, padding = 14 }: PixelPanelProps) {
  return (
    <View style={[styles.shadow, style]}>
      <View style={styles.outer}>
        <View style={[styles.inner, { padding }]}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    position: 'relative',
  },
  outer: {
    backgroundColor: colors.panelBorderDark,
    borderWidth: 4,
    borderColor: colors.panelBorderDark,
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 0,
    elevation: 6,
  },
  inner: {
    backgroundColor: colors.panel,
    borderWidth: 3,
    borderTopColor: colors.panelBorderLight,
    borderLeftColor: colors.panelBorderLight,
    borderRightColor: colors.panelBorderDark,
    borderBottomColor: colors.panelBorderDark,
  },
});
