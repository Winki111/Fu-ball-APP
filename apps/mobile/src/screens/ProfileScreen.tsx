import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients } from '../theme/colors';
import { font } from '../theme/typography';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Badge } from '../components/Badge';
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
    { name: 'Transfers', rating: 1420, icon: 'swap-horizontal-bold' as const },
    { name: 'Players', rating: 1310, icon: 'run-fast' as const },
    { name: 'Clubs', rating: 1180, icon: 'shield-outline' as const },
    { name: 'History', rating: 1050, icon: 'book-open-page-variant-outline' as const },
    { name: 'Tactics', rating: 980, icon: 'chess-knight' as const },
    { name: 'Nations', rating: 1205, icon: 'earth' as const },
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
      <View style={styles.header}>
        <Pressable onPress={onBack} hitSlop={12} style={styles.backButton}>
          <Ionicons name="arrow-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={styles.heading}>Profil</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.headerRow}>
        <LinearGradient colors={gradients.primary} style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={30} color={colors.textInverse} />
        </LinearGradient>
        <View style={{ marginLeft: 14 }}>
          <Text style={styles.handle}>{MOCK_PROFILE.handle}</Text>
          <Badge label={division.name} color={division.color} icon="shield-star" />
        </View>
      </View>

      <Card style={styles.panel}>
        <Text style={styles.label}>RATING {MOCK_PROFILE.overallRating}</Text>
        <ProgressBar progress={progress} color={division.color} colorDark={division.color} />
        <Text style={styles.hint}>
          {division.max === Infinity ? 'Top 100 weltweit' : `bis ${division.max}: ${division.max - MOCK_PROFILE.overallRating} Punkte`}
        </Text>
      </Card>

      <View style={styles.statRow}>
        <StatBox icon="trophy-outline" label="SIEGE" value={`${MOCK_PROFILE.wins}`} />
        <StatBox icon="percent-outline" label="WIN RATE" value={`${winRate}%`} />
        <StatBox icon="fire" label="STREAK" value={`${MOCK_PROFILE.streak}`} />
      </View>

      <Card style={styles.panel}>
        <Text style={styles.label}>KATEGORIEN</Text>
        {MOCK_PROFILE.categories.map((c) => (
          <View key={c.name} style={styles.categoryRow}>
            <View style={styles.categoryHeader}>
              <MaterialCommunityIcons name={c.icon} size={16} color={colors.textDim} />
              <Text style={styles.categoryName}>{c.name}</Text>
              {c.name === best.name && <MaterialCommunityIcons name="star" size={14} color={colors.gold} />}
              {c.name === worst.name && <MaterialCommunityIcons name="trending-down" size={14} color={colors.danger} />}
            </View>
            <ProgressBar progress={Math.min(1, c.rating / 2100)} height={10} />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

function StatBox({ icon, label, value }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; value: string }) {
  return (
    <Card style={styles.statBox} padding={14}>
      <MaterialCommunityIcons name={icon} size={20} color={colors.primary} style={{ marginBottom: 6 }} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </Card>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 420,
    marginBottom: 4,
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 4,
    width: '100%',
    maxWidth: 420,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handle: {
    fontFamily: font.headlineBold,
    fontSize: 22,
    color: colors.text,
    marginBottom: 6,
  },
  panel: {
    width: '100%',
    maxWidth: 420,
  },
  label: {
    fontFamily: font.bodySemiBold,
    fontSize: 12,
    letterSpacing: 1,
    color: colors.textDim,
    marginBottom: 10,
  },
  hint: {
    fontFamily: font.body,
    fontSize: 11,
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
    fontFamily: font.headlineBold,
    fontSize: 20,
    color: colors.text,
    marginBottom: 2,
  },
  statLabel: {
    fontFamily: font.bodySemiBold,
    fontSize: 10,
    color: colors.textDim,
    letterSpacing: 0.5,
  },
  categoryRow: {
    marginBottom: 14,
    gap: 6,
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryName: {
    flex: 1,
    fontFamily: font.bodySemiBold,
    fontSize: 13,
    color: colors.text,
  },
});
