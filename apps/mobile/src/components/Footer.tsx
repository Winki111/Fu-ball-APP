import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { font } from '../theme/typography';
import { useLayout } from '../theme/layout';
import { FOOTER_LINKS } from '../content/landing';

/** Seitenfuß mit Link-Spalten und rechtlichem Hinweis zum Prototyp-Status. */
export function Footer() {
  const { isWide } = useLayout();

  return (
    <View style={styles.footer}>
      <View style={[styles.columns, isWide && styles.columnsWide]}>
        <View style={styles.brandCol}>
          <View style={styles.brandRow}>
            <View style={styles.logoDot}>
              <MaterialCommunityIcons name="soccer" size={16} color={colors.textInverse} />
            </View>
            <Text style={styles.brandText}>
              FOOTBALL<Text style={{ color: colors.primary }}>IQ</Text>
            </Text>
          </View>
          <Text style={styles.brandNote}>
            Arbeitstitel. Privater Prototyp — nicht veröffentlicht, keine echten Vereinslogos oder Spielerfotos.
          </Text>
        </View>

        {FOOTER_LINKS.map((col) => (
          <View key={col.title} style={styles.linkCol}>
            <Text style={styles.colTitle}>{col.title.toUpperCase()}</Text>
            {col.items.map((item) => (
              <Text key={item} style={styles.link}>
                {item}
              </Text>
            ))}
          </View>
        ))}
      </View>

      <View style={styles.legalRow}>
        <Text style={styles.legal}>© 2026 Football IQ — privates Projekt</Text>
        <Text style={styles.legal}>Daten: handkuratierte Mock-Datensätze</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 36,
    gap: 28,
  },
  columns: {
    gap: 28,
  },
  columnsWide: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 48,
  },
  brandCol: {
    flex: 1.4,
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoDot: {
    width: 28,
    height: 28,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontFamily: font.headlineExtraBold,
    fontSize: 20,
    color: colors.text,
  },
  brandNote: {
    fontFamily: font.body,
    fontSize: 13,
    lineHeight: 19,
    color: colors.textDim,
    maxWidth: 320,
  },
  linkCol: {
    flex: 1,
    gap: 10,
  },
  colTitle: {
    fontFamily: font.headlineBold,
    fontSize: 13,
    letterSpacing: 1.5,
    color: colors.text,
    marginBottom: 2,
  },
  link: {
    fontFamily: font.body,
    fontSize: 14,
    color: colors.textDim,
  },
  legalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  legal: {
    fontFamily: font.body,
    fontSize: 12,
    color: colors.textDim,
  },
});
