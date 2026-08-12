import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients, radius, shadow } from '../theme/colors';
import { font } from '../theme/typography';
import { useLayout } from '../theme/layout';
import { Button } from './Button';
import { FeatureSection } from '../content/landing';

interface FeatureRowProps {
  content: FeatureSection;
  /** Bild/Text-Seiten tauschen, damit die Sektionen alternieren. */
  flipped?: boolean;
  onPress: () => void;
}

/**
 * Breite Feature-Sektion: links Text, rechts ein großes Farb-Panel als Key-Visual.
 * Das Panel steht bewusst für das Foto, das eine echte Landing-Page hier hätte — wir
 * arbeiten ohne Spielerfotos/Vereinslogos (siehe docs/05).
 */
export function FeatureRow({ content, flipped, onPress }: FeatureRowProps) {
  const { isWide } = useLayout();

  const text = (
    <View style={styles.textCol}>
      <Text style={[styles.eyebrow, { color: content.accent }]}>{content.eyebrow}</Text>
      <Text style={styles.title}>{content.title}</Text>
      <Text style={styles.body}>{content.body}</Text>
      <Button label={content.cta} onPress={onPress} variant="outline" style={styles.cta} />
    </View>
  );

  const visual = (
    <LinearGradient
      colors={gradients.panel}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.visual}
    >
      <View style={[styles.visualGlow, { backgroundColor: content.accent + '1a' }]} />
      <View style={[styles.visualGlowInner, { backgroundColor: content.accent + '14' }]} />
      <MaterialCommunityIcons name={content.icon} size={isWide ? 96 : 72} color={content.accent} />
    </LinearGradient>
  );

  return (
    <View style={[styles.row, isWide && styles.rowWide, isWide && flipped && styles.rowFlipped]}>
      {text}
      {visual}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    gap: 24,
  },
  rowWide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 48,
  },
  rowFlipped: {
    flexDirection: 'row-reverse',
  },
  textCol: {
    flex: 1,
    gap: 12,
  },
  eyebrow: {
    fontFamily: font.headlineSemiBold,
    fontSize: 14,
    letterSpacing: 0.2,
  },
  title: {
    fontFamily: font.headlineExtraBold,
    fontSize: 34,
    lineHeight: 42,
    color: colors.text,
    letterSpacing: -0.8,
  },
  body: {
    fontFamily: font.body,
    fontSize: 17,
    lineHeight: 28,
    color: colors.textDim,
  },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  visual: {
    flex: 1,
    minHeight: 260,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...shadow.lifted,
  },
  // Zwei ineinanderliegende Kreise ergeben einen weichen Lichtkegel statt einer harten Kante.
  visualGlow: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: radius.pill,
  },
  visualGlowInner: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: radius.pill,
  },
});
