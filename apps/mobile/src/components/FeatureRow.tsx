import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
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
      <Text style={[styles.eyebrow, { color: content.accent }]}>{content.eyebrow.toUpperCase()}</Text>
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
      style={[styles.visual, { borderColor: content.accent + '44' }]}
    >
      <View style={[styles.visualGlow, { backgroundColor: content.accent + '18' }]} />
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
    fontFamily: font.headlineBold,
    fontSize: 13,
    letterSpacing: 2,
  },
  title: {
    fontFamily: font.headlineExtraBold,
    fontSize: 36,
    lineHeight: 40,
    color: colors.text,
  },
  body: {
    fontFamily: font.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textDim,
  },
  cta: {
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  visual: {
    flex: 1,
    minHeight: 220,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  visualGlow: {
    position: 'absolute',
    width: 260,
    height: 260,
    borderRadius: 999,
  },
});
