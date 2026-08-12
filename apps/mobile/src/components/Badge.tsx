import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { font } from '../theme/typography';

interface BadgeProps {
  label: string;
  color?: string;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
}

export function Badge({ label, color = colors.secondary, icon = 'shield-star' }: BadgeProps) {
  return (
    <View style={[styles.pill, { borderColor: color, backgroundColor: color + '22' }]}>
      <MaterialCommunityIcons name={icon} size={14} color={color} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 15,
  },
  label: {
    fontFamily: font.headlineSemiBold,
    fontSize: 12,
    letterSpacing: 0.3,
  },
});
