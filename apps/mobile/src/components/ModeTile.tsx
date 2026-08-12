import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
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
      <View style={[styles.iconWrap, { backgroundColor: content.accent + '22', borderColor: content.accent + '55' }]}>
        <MaterialCommunityIcons name={content.icon} size={26} color={content.accent} />
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.title}>{content.title}</Text>
        {isSoon && (
          <View style={styles.soonPill}>
            <Text style={styles.soonText}>{content.phase ?? 'BALD'}</Text>
          </View>
        )}
      </View>

      <Text style={styles.description}>{content.description}</Text>

      <View style={styles.footerRow}>
        <Text style={[styles.action, { color: isSoon ? colors.textDim : content.accent }]}>
          {isSoon ? 'IN ARBEIT' : 'JETZT SPIELEN'}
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
    gap: 12,
  },
  cardSoon: {
    opacity: 0.55,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  title: {
    fontFamily: font.headlineBold,
    fontSize: 22,
    color: colors.text,
    letterSpacing: 0.3,
  },
  soonPill: {
    borderWidth: 1,
    borderColor: colors.borderLight,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  soonText: {
    fontFamily: font.headlineSemiBold,
    fontSize: 10,
    color: colors.textDim,
    letterSpacing: 1,
  },
  description: {
    fontFamily: font.body,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textDim,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  action: {
    fontFamily: font.headlineBold,
    fontSize: 13,
    letterSpacing: 1,
  },
});
