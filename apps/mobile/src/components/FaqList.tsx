import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, LayoutAnimation, Platform, UIManager } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { font } from '../theme/typography';
import { FaqItem } from '../content/landing';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface FaqListProps {
  items: FaqItem[];
}

/** Aufklappbare FAQ-Liste, wie sie am Fuß einer Produktseite steht. */
export function FaqList({ items }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <View style={styles.list}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <Pressable key={item.q} onPress={() => toggle(index)} style={styles.item}>
            <View style={styles.questionRow}>
              <Text style={styles.question}>{item.q}</Text>
              <MaterialCommunityIcons
                name={isOpen ? 'chevron-up' : 'chevron-down'}
                size={22}
                color={colors.textDim}
              />
            </View>
            {isOpen && <Text style={styles.answer}>{item.a}</Text>}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  item: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 18,
    gap: 10,
  },
  questionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  question: {
    flex: 1,
    fontFamily: font.headlineBold,
    fontSize: 19,
    color: colors.text,
  },
  answer: {
    fontFamily: font.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.textDim,
  },
});
