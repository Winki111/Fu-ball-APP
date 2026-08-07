import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

interface PixelProgressBarProps {
  progress: number; // 0..1
  color?: string;
  height?: number;
  segments?: number;
}

/**
 * HP-Bar-artige Fortschrittsanzeige (Rating/Division-Fortschritt), in diskrete
 * Pixel-Segmente unterteilt statt einem glatten Gradient-Balken.
 */
export function PixelProgressBar({ progress, color = colors.success, height = 16, segments = 20 }: PixelProgressBarProps) {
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
    <View style={[styles.track, { height }]}>
      <Animated.View style={[styles.fill, { width, backgroundColor: color, height: height - 6 }]} />
      <View style={styles.segmentOverlay} pointerEvents="none">
        {Array.from({ length: segments }).map((_, i) => (
          <View key={i} style={[styles.segmentDivider, { left: `${(i / segments) * 100}%` }]} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    backgroundColor: colors.panelBorderDark,
    borderWidth: 3,
    borderTopColor: colors.panelBorderDark,
    borderLeftColor: colors.panelBorderDark,
    borderRightColor: colors.panelBorderLight,
    borderBottomColor: colors.panelBorderLight,
    padding: 3,
    justifyContent: 'center',
  },
  fill: {
    borderRadius: 0,
  },
  segmentOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  segmentDivider: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: '#00000030',
  },
});
