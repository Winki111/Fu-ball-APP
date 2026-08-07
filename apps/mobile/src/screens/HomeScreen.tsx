import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { font } from '../theme/typography';
import { Button } from '../components/Button';

interface HomeScreenProps {
  onStart: () => void;
  onProfile: () => void;
}

export function HomeScreen({ onStart, onProfile }: HomeScreenProps) {
  const spin = useRef(new Animated.Value(0)).current;
  const glow = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spin, { toValue: 1, duration: 6000, easing: Easing.linear, useNativeDriver: true })
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(glow, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(glow, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const glowOpacity = glow.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0.55] });

  return (
    <LinearGradient colors={gradients.hero} style={styles.container}>
      <View style={styles.badgeRow}>
        <View style={styles.betaChip}>
          <MaterialCommunityIcons name="flask-outline" size={12} color={colors.textDim} />
          <Text style={styles.betaText}>PRIVATER PROTOTYP</Text>
        </View>
      </View>

      <View style={styles.ballArea}>
        <Animated.View style={[styles.ballGlow, { opacity: glowOpacity }]} />
        <Animated.View style={{ transform: [{ rotate }] }}>
          <MaterialCommunityIcons name="soccer" size={92} color={colors.text} />
        </Animated.View>
      </View>

      <Text style={styles.title}>FOOTBALL IQ</Text>
      <Text style={styles.subtitle}>Wer kennt den Fußball wirklich?</Text>

      <View style={styles.actions}>
        <Button label="Spielen" onPress={onStart} variant="primary" icon="play" style={styles.button} />
        <Button label="Profil" onPress={onProfile} variant="outline" icon="person" style={styles.button} />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 24,
  },
  badgeRow: {
    position: 'absolute',
    top: 56,
  },
  betaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  betaText: {
    fontFamily: font.bodySemiBold,
    fontSize: 11,
    letterSpacing: 1,
    color: colors.textDim,
  },
  ballArea: {
    height: 110,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballGlow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  title: {
    fontFamily: font.headlineExtraBold,
    fontSize: 52,
    letterSpacing: 2,
    color: colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: font.body,
    fontSize: 15,
    color: colors.textDim,
    marginTop: -18,
    textAlign: 'center',
  },
  actions: {
    gap: 14,
    width: '100%',
    maxWidth: 280,
    marginTop: 12,
  },
  button: {
    width: '100%',
  },
});
