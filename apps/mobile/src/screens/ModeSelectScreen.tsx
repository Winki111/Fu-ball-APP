import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { font } from '../theme/typography';
import { Card } from '../components/Card';
import { GameMode } from '../shared/gameMode';

interface ModeSelectScreenProps {
  modes: GameMode<any>[];
  onSelect: (mode: GameMode<any>) => void;
  onBack: () => void;
}

const CATEGORY_LABEL: Record<string, string> = {
  players: 'Spieler',
  transfers: 'Transfers',
  clubs: 'Vereine',
  nations: 'Nationen',
  history: 'Historie',
  tactics: 'Taktik',
};

const CATEGORY_ICON: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
  players: 'run-fast',
  transfers: 'swap-horizontal-bold',
  clubs: 'shield-outline',
  nations: 'earth',
  history: 'book-open-page-variant-outline',
  tactics: 'chess-knight',
};

const CATEGORY_COLOR: Record<string, string> = {
  players: colors.primary,
  transfers: colors.secondary,
  clubs: colors.gold,
  nations: colors.secondary,
  history: colors.gold,
  tactics: colors.primary,
};

export function ModeSelectScreen({ modes, onSelect, onBack }: ModeSelectScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={styles.heading}>Modus wählen</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {modes.map((mode) => {
          const accent = CATEGORY_COLOR[mode.category] ?? colors.secondary;
          return (
            <Card key={mode.id} style={styles.card} padding={16} onPress={() => onSelect(mode)}>
              <View style={styles.cardRow}>
                <View style={[styles.iconChip, { backgroundColor: accent + '22', borderColor: accent }]}>
                  <MaterialCommunityIcons name={CATEGORY_ICON[mode.category] ?? 'star-outline'} size={22} color={accent} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{mode.label}</Text>
                  <Text style={styles.cardMeta}>
                    {CATEGORY_LABEL[mode.category] ?? mode.category} · Higher/Lower
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textDim} />
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: 56,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  backButton: {
    padding: 4,
  },
  heading: {
    fontFamily: font.headlineBold,
    fontSize: 22,
    color: colors.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  list: {
    gap: 12,
    paddingBottom: 32,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 460,
  },
  card: {
    width: '100%',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconChip: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: font.headlineSemiBold,
    fontSize: 18,
    color: colors.text,
    marginBottom: 2,
  },
  cardMeta: {
    fontFamily: font.body,
    fontSize: 12,
    color: colors.textDim,
  },
});
