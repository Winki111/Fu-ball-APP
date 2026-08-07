import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { colors } from '../theme/colors';
import { PixelButton } from '../components/PixelButton';
import { PixelSprite } from '../components/PixelSprite';
import { ballSprite, spritePalette } from '../components/sprites';

interface HomeScreenProps {
  onStart: () => void;
  onProfile: () => void;
}

export function HomeScreen({ onStart, onProfile }: HomeScreenProps) {
  const bounce = useRef(new Animated.Value(0)).current;
  const shadowScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(bounce, { toValue: -34, duration: 480, easing: Easing.out(Easing.quad), useNativeDriver: true }),
          Animated.timing(shadowScale, { toValue: 0.6, duration: 480, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(bounce, { toValue: 0, duration: 420, easing: Easing.bounce, useNativeDriver: true }),
          Animated.timing(shadowScale, { toValue: 1, duration: 420, useNativeDriver: true }),
        ]),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FOOTBALL{'\n'}IQ</Text>
      <Text style={styles.subtitle}>— Arbeitstitel —</Text>

      <View style={styles.ballArea}>
        <Animated.View style={{ transform: [{ translateY: bounce }] }}>
          <PixelSprite matrix={ballSprite} palette={spritePalette} pixelSize={6} />
        </Animated.View>
        <Animated.View style={[styles.shadow, { transform: [{ scaleX: shadowScale }] }]} />
      </View>

      <View style={styles.actions}>
        <PixelButton label="SPIELEN" onPress={onStart} variant="primary" style={styles.button} />
        <PixelButton label="PROFIL" onPress={onProfile} variant="secondary" style={styles.button} />
      </View>

      <Text style={styles.footnote}>privater Prototyp — nicht veröffentlicht</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 28,
  },
  title: {
    fontFamily: 'PixelFont',
    fontSize: 28,
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 36,
  },
  subtitle: {
    fontFamily: 'PixelFont',
    fontSize: 9,
    color: colors.textDim,
    marginTop: -16,
  },
  ballArea: {
    height: 90,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  shadow: {
    width: 44,
    height: 10,
    borderRadius: 100,
    backgroundColor: '#00000060',
    marginTop: 6,
  },
  actions: {
    gap: 14,
    width: '100%',
    maxWidth: 260,
  },
  button: {
    width: '100%',
  },
  footnote: {
    fontFamily: 'PixelFont',
    fontSize: 7,
    color: colors.textDim,
    position: 'absolute',
    bottom: 18,
  },
});
