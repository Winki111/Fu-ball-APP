import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, radius, glow } from '../theme/colors';
import { font } from '../theme/typography';
import { Card } from './Card';
import { ModeTileContent } from '../content/landing';

interface ModeTileProps {
  content: ModeTileContent;
  onPress: () => void;
  width: number | string;
}

/**
 * Kachel für einen Spielmodus. Noch nicht gebaute Modi werden nicht versteckt, sondern
 * gedimmt mit Phasen-Hinweis gezeigt — die Startseite soll das Zielprodukt abbilden.
 */
export function ModeTile({ content, onPress, width }: ModeTileProps) {
  const isSoon = content.status === 'soon';

  return (
    <Card
      onPress={isSoon ? undefined : onPress}
      style={[styles.card, { width: width as any }, isSoon && styles.cardSoon]}
      padding={20}
    >
      <View
        style={[
          styles.iconWrap,
          { backgroundColor: content.accent + '1f' },
          isSoon ? null : glow(content.accent),
        ]}
      >
        <MaterialCommunityIcons name={content.icon} size={26} color={content.accent} />
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.title}>{content.title}</Text>
        {isSoon && (
          <View style={styles.soonPill}>
            <Text style={styles.soonText}>{content.phase ?? 'Bald'}</Text>
          </View>
        )}
      </View>

      <Text style={styles.description}>{content.description}</Text>

      <View style={styles.footerRow}>
        <Text style={[styles.action, { color: isSoon ? colors.textDim : content.accent }]}>
          {isSoon ? 'In Arbeit' : 'Jetzt spielen'}
        </Text>
        <MaterialCommunityIcons
          name={isSoon ? 'lock-outline' : 'arrow-right'}
          size={16}
          color={isSoon ? colors.textDim : content.accent}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 14,
  },
  cardSoon: {
    opacity: 0.5,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    flexWrap: 'wrap',
  },
  title: {
    fontFamily: font.headlineBold,
    fontSize: 19,
    color: colors.text,
    letterSpacing: -0.2,
  },
  soonPill: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  soonText: {
    fontFamily: font.body,
    fontSize: 11,
    color: colors.textDim,
  },
  description: {
    fontFamily: font.body,
    fontSize: 15,
    lineHeight: 23,
    color: colors.textDim,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 4,
  },
  action: {
    fontFamily: font.headlineSemiBold,
    fontSize: 14,
    letterSpacing: 0.1,
  },
});
