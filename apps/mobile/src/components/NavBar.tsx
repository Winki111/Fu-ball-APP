import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, radius, glow } from '../theme/colors';
import { font } from '../theme/typography';
import { useLayout, CONTENT_MAX_WIDTH } from '../theme/layout';

interface NavBarProps {
  onLogoPress: () => void;
  onProfile: () => void;
  /** Rating-Chip rechts — im Prototyp aus dem Mock-Profil. */
  rating: number;
  division: string;
}

const NAV_ITEMS = ['Spielen', 'Ranglisten', 'Season', 'Über'];

/**
 * Kopfzeile im Stil einer Gaming-Plattform-Startseite: Marke links, Navigation mittig,
 * Account-Aktionen rechts. Auf schmalen Screens fallen die Navigationslinks weg —
 * dort ist die Kachel-Sektion darunter ohnehin der primäre Einstieg.
 */
export function NavBar({ onLogoPress, onProfile, rating, division }: NavBarProps) {
  const { isWide } = useLayout();

  return (
    <View style={styles.bar}>
      <View style={[styles.inner, { maxWidth: CONTENT_MAX_WIDTH }]}>
        <Pressable onPress={onLogoPress} style={styles.brand}>
          <View style={[styles.logoDot, glow(colors.primary)]}>
            <MaterialCommunityIcons name="soccer" size={18} color={colors.textInverse} />
          </View>
          <Text style={styles.brandText}>
            FOOTBALL<Text style={{ color: colors.primary }}>IQ</Text>
          </Text>
        </Pressable>

        {isWide && (
          <View style={styles.navLinks}>
            {NAV_ITEMS.map((item) => (
              <Pressable key={item} onPress={onLogoPress}>
                <Text style={styles.navLink}>{item}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <Pressable onPress={onProfile} style={styles.account}>
          <View style={styles.ratingChip}>
            <MaterialCommunityIcons name="shield-star" size={14} color={colors.gold} />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
          {isWide && <Text style={styles.divisionText}>{division}</Text>}
          <View style={styles.avatar}>
            <MaterialCommunityIcons name="account" size={18} color={colors.text} />
          </View>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: '100%',
    backgroundColor: colors.bg,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 16,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  logoDot: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontFamily: font.headlineExtraBold,
    fontSize: 19,
    color: colors.text,
    letterSpacing: -0.3,
  },
  navLinks: {
    flexDirection: 'row',
    gap: 32,
  },
  navLink: {
    fontFamily: font.headlineSemiBold,
    fontSize: 14,
    color: colors.textDim,
    letterSpacing: 0.1,
  },
  account: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ratingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  ratingText: {
    fontFamily: font.headlineSemiBold,
    fontSize: 14,
    color: colors.text,
  },
  divisionText: {
    fontFamily: font.body,
    fontSize: 13,
    color: colors.textDim,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
