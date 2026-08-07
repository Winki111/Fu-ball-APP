import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { colors } from '../theme/colors';
import { PixelPanel } from '../components/PixelPanel';
import { PixelButton } from '../components/PixelButton';
import { PixelSprite } from '../components/PixelSprite';
import { starSprite, spritePalette } from '../components/sprites';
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

export function ModeSelectScreen({ modes, onSelect, onBack }: ModeSelectScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>MODUS WÄHLEN</Text>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {modes.map((mode) => (
          <Pressable key={mode.id} onPress={() => onSelect(mode)}>
            <PixelPanel style={styles.card} padding={12}>
              <View style={styles.cardRow}>
                <PixelSprite matrix={starSprite} palette={spritePalette} pixelSize={3} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{mode.label.toUpperCase()}</Text>
                  <Text style={styles.cardMeta}>
                    {CATEGORY_LABEL[mode.category] ?? mode.category} · Higher/Lower
                  </Text>
                </View>
              </View>
            </PixelPanel>
          </Pressable>
        ))}
      </ScrollView>
      <PixelButton label="ZURÜCK" onPress={onBack} variant="secondary" style={styles.back} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: 56,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  heading: {
    fontFamily: 'PixelFont',
    fontSize: 14,
    color: colors.text,
    marginBottom: 20,
  },
  list: {
    gap: 14,
    width: '100%',
    maxWidth: 420,
    paddingBottom: 20,
  },
  card: {
    width: '100%',
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardTitle: {
    fontFamily: 'PixelFont',
    fontSize: 11,
    color: colors.text,
    marginBottom: 6,
  },
  cardMeta: {
    fontFamily: 'PixelFont',
    fontSize: 8,
    color: colors.textDim,
  },
  back: {
    marginVertical: 20,
    width: '100%',
    maxWidth: 260,
  },
});
