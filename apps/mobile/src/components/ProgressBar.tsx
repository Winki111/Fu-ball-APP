import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';

interface ProgressBarProps {
  progress: number; // 0..1
  color?: string;
  colorDark?: string;
  height?: number;
}

/**
 * Glatter, abgerundeter Verlaufsbalken statt segmentierter HP-Bar —
 * animiert per Breite, wie in modernen Sport-/Rating-Apps üblich.
 */
export function ProgressBar({ progress, color = colors.primary, colorDark = colors.primaryDark, height = 14 }: ProgressBarProps) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: Math.max(0, Math.min(1, progress)),
      duration: 500,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <Animated.View style={{ width, height: '100%', borderRadius: height / 2, overflow: 'hidden' }}>
        <LinearGradient colors={[color, colorDark]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
});
