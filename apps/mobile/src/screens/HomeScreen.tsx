import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, gradients } from '../theme/colors';
import { font } from '../theme/typography';
import { useLayout, CONTENT_MAX_WIDTH } from '../theme/layout';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { NavBar } from '../components/NavBar';
import { ModeTile } from '../components/ModeTile';
import { FeatureRow } from '../components/FeatureRow';
import { FaqList } from '../components/FaqList';
import { Footer } from '../components/Footer';
import { MODE_TILES, FEATURE_SECTIONS, FAQ } from '../content/landing';

interface HomeScreenProps {
  onStart: () => void;
  onProfile: () => void;
}

const HERO_STATS = [
  { value: '6', label: 'Spielmodus-Familien' },
  { value: '200', label: 'Spieler im Fragen-Pool' },
  { value: '12', label: 'Divisionen bis GOAT' },
];

const COLUMN_WIDTH: Record<number, string> = { 3: '31.5%', 2: '48%', 1: '100%' };

/**
 * Startseite als vollständige Produktseite (Navbar → Hero → Modi → Features → FAQ → Footer)
 * statt als reines Spielmenü. Modi und Features, die laut Roadmap erst später kommen,
 * stehen bereits sichtbar drin — so zeigt der Prototyp das Zielprodukt, nicht nur den Stand.
 */
export function HomeScreen({ onStart, onProfile }: HomeScreenProps) {
  const { isWide, columns } = useLayout();
  const tileWidth = COLUMN_WIDTH[columns];

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent}>
      <NavBar onLogoPress={onStart} onProfile={onProfile} rating={1284} division="Professional" />

      {/* ---------- Hero ---------- */}
      <LinearGradient colors={gradients.hero} style={styles.hero}>
        <View style={[styles.section, styles.heroInner, isWide && styles.heroInnerWide]}>
          <Badge label="Privater Prototyp" icon="flask-outline" color={colors.secondary} />
          <Text style={[styles.heroTitle, isWide && styles.heroTitleWide]}>
            WIE GUT KENNST DU{'\n'}WIRKLICH FUSSBALL?
          </Text>
          <Text style={styles.heroSubtitle}>
            Higher/Lower, Spieler erraten, Karriere-Puzzles und mehr — die Fragen entstehen automatisch
            aus Daten. Bau über alle Modi hinweg dein Football Knowledge Rating auf und steig von der
            Academy bis zum GOAT.
          </Text>

          <View style={styles.heroActions}>
            <Button label="Jetzt spielen" onPress={onStart} icon="play" />
            <Button label="Mein Profil" onPress={onProfile} variant="outline" icon="person-outline" />
          </View>

          <View style={[styles.statsRow, isWide && styles.statsRowWide]}>
            {HERO_STATS.map((stat) => (
              <View key={stat.label} style={styles.stat}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </LinearGradient>

      {/* ---------- Spielmodi ---------- */}
      <View style={styles.section}>
        <SectionHeading
          eyebrow="Spielmodi"
          title="Wähle deinen Modus"
          subtitle="Ein Solo-Match läuft schon. Der Rest folgt der Roadmap — sichtbar, damit klar ist, wohin es geht."
        />
        <View style={styles.grid}>
          {MODE_TILES.map((mode) => (
            <ModeTile key={mode.id} content={mode} onPress={onStart} width={tileWidth} />
          ))}
        </View>
      </View>

      {/* ---------- Feature-Sektionen ---------- */}
      <View style={[styles.section, styles.featureStack]}>
        {FEATURE_SECTIONS.map((feature, index) => (
          <FeatureRow
            key={feature.id}
            content={feature}
            flipped={index % 2 === 1}
            onPress={feature.id === 'rating' || feature.id === 'divisions' ? onProfile : onStart}
          />
        ))}
      </View>

      {/* ---------- Abschluss-CTA ---------- */}
      <View style={styles.section}>
        <LinearGradient colors={gradients.panel} style={styles.ctaBand}>
          <MaterialCommunityIcons name="soccer" size={40} color={colors.primary} />
          <Text style={styles.ctaTitle}>Bereit für die erste Runde?</Text>
          <Text style={styles.ctaBody}>Fünf Runden, keine Anmeldung nötig.</Text>
          <Button label="Match starten" onPress={onStart} icon="play" style={styles.ctaButton} />
        </LinearGradient>
      </View>

      {/* ---------- FAQ ---------- */}
      <View style={styles.section}>
        <SectionHeading eyebrow="FAQ" title="Häufige Fragen" />
        <FaqList items={FAQ} />
      </View>

      <View style={styles.section}>
        <Footer />
      </View>
    </ScrollView>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <View style={styles.sectionHeading}>
      <Text style={styles.sectionEyebrow}>{eyebrow.toUpperCase()}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  scrollContent: {
    alignItems: 'center',
  },

  section: {
    width: '100%',
    maxWidth: CONTENT_MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingVertical: 44,
  },

  // Hero
  hero: {
    width: '100%',
    alignItems: 'center',
  },
  heroInner: {
    alignItems: 'center',
    gap: 18,
    paddingVertical: 56,
  },
  heroInnerWide: {
    paddingVertical: 88,
  },
  heroTitle: {
    fontFamily: font.headlineExtraBold,
    fontSize: 40,
    lineHeight: 44,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  heroTitleWide: {
    fontSize: 64,
    lineHeight: 66,
  },
  heroSubtitle: {
    fontFamily: font.body,
    fontSize: 17,
    lineHeight: 26,
    color: colors.textDim,
    textAlign: 'center',
    maxWidth: 640,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
    marginTop: 6,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 28,
    marginTop: 20,
  },
  statsRowWide: {
    gap: 64,
  },
  stat: {
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontFamily: font.headlineExtraBold,
    fontSize: 30,
    color: colors.primary,
  },
  statLabel: {
    fontFamily: font.body,
    fontSize: 13,
    color: colors.textDim,
  },

  // Section headings
  sectionHeading: {
    gap: 8,
    marginBottom: 28,
  },
  sectionEyebrow: {
    fontFamily: font.headlineBold,
    fontSize: 13,
    letterSpacing: 2,
    color: colors.primary,
  },
  sectionTitle: {
    fontFamily: font.headlineExtraBold,
    fontSize: 36,
    lineHeight: 40,
    color: colors.text,
  },
  sectionSubtitle: {
    fontFamily: font.body,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textDim,
    maxWidth: 620,
  },

  // Modus-Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },

  featureStack: {
    gap: 72,
  },

  // Abschluss-CTA
  ctaBand: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 44,
    paddingHorizontal: 24,
    alignItems: 'center',
    gap: 10,
  },
  ctaTitle: {
    fontFamily: font.headlineExtraBold,
    fontSize: 32,
    color: colors.text,
    textAlign: 'center',
  },
  ctaBody: {
    fontFamily: font.body,
    fontSize: 16,
    color: colors.textDim,
    textAlign: 'center',
  },
  ctaButton: {
    marginTop: 12,
  },
});
