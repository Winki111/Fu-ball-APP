import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../theme/colors';
import { PixelPanel } from '../components/PixelPanel';
import { PixelButton } from '../components/PixelButton';
import { PixelProgressBar } from '../components/PixelProgressBar';
import { PixelBadge } from '../components/PixelBadge';
import { PixelSprite } from '../components/PixelSprite';
import { trophySprite, spritePalette } from '../components/sprites';
import { divisionForRating } from '../core/division';

interface ProfileScreenProps {
  onBack: () => void;
}

// Mock-Profil — echte Persistenz kommt mit docs/06-roadmap.md Phase 4 (Accounts).
const MOCK_PROFILE = {
  handle: 'Simon',
  overallRating: 1284,
  wins: 12,
  played: 27,
  streak: 4,
  categories: [
    { name: 'Transfers', rating: 1420 },
    { name: 'Players', rating: 1310 },
    { name: 'Clubs', rating: 1180 },
    { name: 'History', rating: 1050 },
    { name: 'Tactics', rating: 980 },
    { name: 'Nations', rating: 1205 },
  ],
};

export function ProfileScreen({ onBack }: ProfileScreenProps) {
  const division = divisionForRating(MOCK_PROFILE.overallRating);
  const span = division.max === Infinity ? 300 : division.max - division.min;
  const progress = Math.min(1, (MOCK_PROFILE.overallRating - division.min) / span);
  const winRate = Math.round((MOCK_PROFILE.wins / MOCK_PROFILE.played) * 100);

  const best = [...MOCK_PROFILE.categories].sort((a, b) => b.rating - a.rating)[0];
  const worst = [...MOCK_PROFILE.categories].sort((a, b) => a.rating - b.rating)[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerRow}>
        <PixelSprite matrix={trophySprite} palette={spritePalette} pixelSize={4} />
        <View style={{ marginLeft: 14 }}>
          <Text style={styles.handle}>{MOCK_PROFILE.handle}</Text>
          <PixelBadge label={division.name.toUpperCase()} color={division.color} />
        </View>
      </View>

      <PixelPanel style={styles.panel}>
        <Text style={styles.label}>RATING {MOCK_PROFILE.overallRating}</Text>
        <PixelProgressBar progress={progress} color={division.color} />
        <Text style={styles.hint}>
          {division.max === Infinity ? 'Top 100 weltweit' : `bis ${division.max}: ${division.max - MOCK_PROFILE.overallRating} Punkte`}
        </Text>
      </PixelPanel>

      <View style={styles.statRow}>
        <StatBox label="SIEGE" value={`${MOCK_PROFILE.wins}`} />
        <StatBox label="WIN RATE" value={`${winRate}%`} />
        <StatBox label="STREAK" value={`${MOCK_PROFILE.streak}`} />
      </View>

      <PixelPanel style={styles.panel}>
        <Text style={styles.label}>KATEGORIEN</Text>
        {MOCK_PROFILE.categories.map((c) => (
          <View key={c.name} style={styles.categoryRow}>
            <Text style={styles.categoryName}>
              {c.name}
              {c.name === best.name ? ' ★' : ''}
              {c.name === worst.name ? ' ▾' : ''}
            </Text>
            <PixelProgressBar progress={Math.min(1, c.rating / 2100)} height={10} segments={12} />
          </View>
        ))}
      </PixelPanel>

      <PixelButton label="ZURÜCK" onPress={onBack} variant="secondary" style={styles.back} />
    </ScrollView>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <PixelPanel style={styles.statBox} padding={10}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </PixelPanel>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    padding: 20,
    paddingTop: 56,
    paddingBottom: 40,
    gap: 16,
    alignItems: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  handle: {
    fontFamily: 'PixelFont',
    fontSize: 16,
    color: colors.text,
    marginBottom: 6,
  },
  panel: {
    width: '100%',
    maxWidth: 420,
  },
  label: {
    fontFamily: 'PixelFont',
    fontSize: 10,
    color: colors.textDim,
    marginBottom: 10,
  },
  hint: {
    fontFamily: 'PixelFont',
    fontSize: 7,
    color: colors.textDim,
    marginTop: 8,
  },
  statRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
    maxWidth: 420,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontFamily: 'PixelFont',
    fontSize: 14,
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontFamily: 'PixelFont',
    fontSize: 7,
    color: colors.textDim,
  },
  categoryRow: {
    marginBottom: 12,
    gap: 6,
  },
  categoryName: {
    fontFamily: 'PixelFont',
    fontSize: 8,
    color: colors.text,
  },
  back: {
    width: '100%',
    maxWidth: 260,
    marginTop: 10,
  },
});
