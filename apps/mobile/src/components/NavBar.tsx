import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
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
          <View style={styles.logoDot}>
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
                <Text style={styles.navLink}>{item.toUpperCase()}</Text>
              </Pressable>
            ))}
          </View>
        )}

        <Pressable onPress={onProfile} style={styles.account}>
          <View style={styles.ratingChip}>
            <MaterialCommunityIcons name="shield-star" size={14} color={colors.gold} />
            <Text style={styles.ratingText}>{rating}</Text>
          </View>
          {isWide && <Text style={styles.divisionText}>{division.toUpperCase()}</Text>}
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
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 16,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoDot: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontFamily: font.headlineExtraBold,
    fontSize: 22,
    color: colors.text,
    letterSpacing: 0.5,
  },
  navLinks: {
    flexDirection: 'row',
    gap: 28,
  },
  navLink: {
    fontFamily: font.headlineSemiBold,
    fontSize: 14,
    color: colors.textDim,
    letterSpacing: 1,
  },
  account: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  ratingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  ratingText: {
    fontFamily: font.headlineBold,
    fontSize: 14,
    color: colors.text,
  },
  divisionText: {
    fontFamily: font.headlineSemiBold,
    fontSize: 12,
    color: colors.textDim,
    letterSpacing: 1,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
