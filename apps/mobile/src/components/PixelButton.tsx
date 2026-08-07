import React, { useRef } from 'react';
import { Pressable, Text, StyleSheet, Animated, ViewStyle, StyleProp } from 'react-native';
import { colors } from '../theme/colors';

interface PixelButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

const VARIANT_COLORS = {
  primary: { fill: colors.primary, dark: colors.primaryDark, text: colors.textInverse },
  secondary: { fill: colors.secondary, dark: colors.secondaryDark, text: colors.textInverse },
  danger: { fill: colors.danger, dark: colors.dangerDark, text: colors.text },
};

/**
 * Arcade-Taste: heller Bevel oben/links, dunkler unten/rechts.
 * Beim Drücken "sinkt" der Button (translateY) und der Bevel invertiert kurz —
 * klassischer 8-/16-Bit-UI-Trick statt Soft-Shadow-Hover.
 */
export function PixelButton({ label, onPress, variant = 'primary', style, disabled }: PixelButtonProps) {
  const translateY = useRef(new Animated.Value(0)).current;
  const c = VARIANT_COLORS[variant];

  const pressIn = () => {
    Animated.timing(translateY, { toValue: 3, duration: 60, useNativeDriver: true }).start();
  };
  const pressOut = () => {
    Animated.timing(translateY, { toValue: 0, duration: 80, useNativeDriver: true }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={pressIn}
      onPressOut={pressOut}
      disabled={disabled}
      style={style}
    >
      <Animated.View
        style={[
          styles.base,
          {
            backgroundColor: c.fill,
            borderTopColor: '#ffffff55',
            borderLeftColor: '#ffffff55',
            borderRightColor: c.dark,
            borderBottomColor: c.dark,
            transform: [{ translateY }],
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 3,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontFamily: 'PixelFont',
    fontSize: 11,
    textAlign: 'center',
  },
});
