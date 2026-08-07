import React, { useRef } from 'react';
import { Pressable, Text, View, StyleSheet, Animated, ViewStyle, StyleProp } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { font } from '../theme/typography';

type Variant = 'primary' | 'secondary' | 'danger' | 'outline';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

const VARIANT_GRADIENT: Record<Variant, readonly [string, string, ...string[]] | null> = {
  primary: gradients.primary,
  secondary: gradients.secondary,
  danger: gradients.danger,
  outline: null,
};

const VARIANT_TEXT_COLOR: Record<Variant, string> = {
  primary: colors.textInverse,
  secondary: colors.textInverse,
  danger: colors.text,
  outline: colors.text,
};

/**
 * Pill-Button mit Verlaufsfüllung und leichtem "Press"-Scale statt Pixel-Sink-Effekt.
 * variant="outline" für sekundäre Aktionen ohne Verlauf (nur Rand).
 */
export function Button({ label, onPress, variant = 'primary', icon, style, disabled }: ButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const gradient = VARIANT_GRADIENT[variant];
  const textColor = VARIANT_TEXT_COLOR[variant];

  const pressIn = () => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true, speed: 50 }).start();
  const pressOut = () => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 50 }).start();

  const inner = (
    <>
      {icon && <Ionicons name={icon} size={18} color={textColor} style={styles.icon} />}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </>
  );

  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut} disabled={disabled} style={style}>
      <Animated.View style={{ transform: [{ scale }], opacity: disabled ? 0.5 : 1 }}>
        {gradient ? (
          <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.base}>
            {inner}
          </LinearGradient>
        ) : (
          <View style={[styles.base, styles.outline]}>{inner}</View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.borderLight,
  },
  icon: {
    marginRight: 8,
  },
  label: {
    fontFamily: font.headlineBold,
    fontSize: 16,
    letterSpacing: 0.5,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
