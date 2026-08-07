import React, { useRef } from 'react';
import { Pressable, View, StyleSheet, ViewStyle, StyleProp, Animated } from 'react-native';
import { colors } from '../theme/colors';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padding?: number;
  onPress?: () => void;
  glowColor?: string;
}

/**
 * Dunkle Karte mit feinem Rand statt dickem Pixel-Bevel. Bei onPress leicht
 * "hebbar" (Scale + Border-Glow) statt Sink-Effekt — modernere Touch-Feedback-Sprache.
 */
export function Card({ children, style, padding = 16, onPress, glowColor }: CardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const content = (
    <Animated.View
      style={[
        styles.base,
        { padding, transform: [{ scale }] },
        glowColor ? { borderColor: glowColor, shadowColor: glowColor } : null,
        style,
      ]}
    >
      {children}
    </Animated.View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => Animated.spring(scale, { toValue: 0.98, useNativeDriver: true, speed: 40 }).start()}
      onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 40 }).start()}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 4,
  },
});
