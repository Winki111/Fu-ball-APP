import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { font } from '../theme/typography';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { ProgressBar } from '../components/ProgressBar';
import { MatchState } from '../core/useMatchSession';

interface PlayScreenProps {
  match: MatchState;
  roundsPerMatch: number;
  onAnswer: (optionId: string) => void;
  onNext: () => void;
  onPlayAgain: () => void;
  onExit: () => void;
}

export function PlayScreen({ match, roundsPerMatch, onAnswer, onNext, onPlayAgain, onExit }: PlayScreenProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const shake = useRef(new Animated.Value(0)).current;
  const flash = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setSelected(null);
    flash.setValue(0);
  }, [match.question.id]);

  useEffect(() => {
    if (!match.lastEvaluation) return;
    if (match.lastEvaluation.correct) {
      Animated.sequence([
        Animated.timing(flash, { toValue: 1, duration: 120, useNativeDriver: false }),
        Animated.timing(flash, { toValue: 0, duration: 400, useNativeDriver: false }),
      ]).start();
    } else {
      shake.setValue(0);
      Animated.sequence([
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: -1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(shake, { toValue: 0, duration: 60, useNativeDriver: true }),
      ]).start();
    }
  }, [match.lastEvaluation]);

  const handlePress = (optionId: string) => {
    if (selected) return;
    setSelected(optionId);
    onAnswer(optionId);
  };

  if (match.finished) {
    const pct = Math.round((match.correctCount / roundsPerMatch) * 100);
    return (
      <View style={styles.container}>
        <Card style={styles.resultPanel} padding={28}>
          <MaterialCommunityIcons name="trophy" size={56} color={colors.gold} style={{ marginBottom: 12 }} />
          <Text style={styles.resultTitle}>Match beendet</Text>
          <Text style={styles.resultScore}>
            {match.correctCount} / {roundsPerMatch} richtig
          </Text>
          <Text style={styles.resultPct}>{pct}%</Text>
          <View style={{ height: 16, width: '100%' }} />
          <ProgressBar progress={match.correctCount / roundsPerMatch} color={colors.primary} colorDark={colors.primaryDark} />
          <View style={{ height: 24 }} />
          <Button label="Nochmal" onPress={onPlayAgain} variant="primary" icon="refresh" style={styles.fullWidth} />
          <View style={{ height: 10 }} />
          <Button label="Zum Menü" onPress={onExit} variant="outline" style={styles.fullWidth} />
        </Card>
      </View>
    );
  }

  const bg = flash.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.bg, '#123322'],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: bg }]}>
      <View style={styles.header}>
        <View style={styles.headerChip}>
          <Ionicons name="flag-outline" size={14} color={colors.textDim} />
          <Text style={styles.round}>
            RUNDE {match.round}/{roundsPerMatch}
          </Text>
        </View>
        <View style={styles.headerChip}>
          <Ionicons name="checkmark-circle" size={14} color={colors.primary} />
          <Text style={styles.score}>{match.correctCount}</Text>
        </View>
      </View>

      <Text style={styles.prompt}>{match.question.prompt}</Text>
      <Text style={styles.subPrompt}>{match.question.subPrompt}</Text>

      <Animated.View
        style={{
          transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] }) }],
          width: '100%',
          maxWidth: 420,
          gap: 14,
        }}
      >
        {match.question.options.map((opt, i) => {
          const isCorrect = match.lastEvaluation && opt.id === match.lastEvaluation.solutionOptionId;
          const isWrongPick = match.lastEvaluation && selected === opt.id && !match.lastEvaluation.correct;
          const glow = isCorrect ? colors.primary : isWrongPick ? colors.danger : undefined;

          return (
            <View key={opt.id}>
              {i === 1 && (
                <View style={styles.vsRow}>
                  <View style={styles.vsLine} />
                  <Text style={styles.vsText}>VS</Text>
                  <View style={styles.vsLine} />
                </View>
              )}
              <Pressable onPress={() => handlePress(opt.id)}>
                <Card padding={18} style={styles.optionCard} glowColor={glow}>
                  <View style={styles.optionRow}>
                    <View style={[styles.jerseyChip, glow ? { borderColor: glow, backgroundColor: glow + '22' } : null]}>
                      <MaterialCommunityIcons name="tshirt-crew" size={20} color={glow ?? colors.textDim} />
                    </View>
                    <Text
                      style={[
                        styles.optionText,
                        isCorrect && { color: colors.primary },
                        isWrongPick && { color: colors.danger },
                      ]}
                    >
                      {opt.label}
                    </Text>
                    {isCorrect && <MaterialCommunityIcons name="check-circle" size={22} color={colors.primary} />}
                    {isWrongPick && <MaterialCommunityIcons name="close-circle" size={22} color={colors.danger} />}
                  </View>
                </Card>
              </Pressable>
            </View>
          );
        })}
      </Animated.View>

      <Text style={styles.asOf}>{match.question.asOfNote}</Text>

      {match.lastEvaluation && (
        <Button label="Weiter" onPress={onNext} variant="primary" icon="arrow-forward" style={styles.nextButton} />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 56,
    paddingHorizontal: 20,
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 420,
  },
  headerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  round: { fontFamily: font.bodySemiBold, fontSize: 12, color: colors.textDim, letterSpacing: 0.5 },
  score: { fontFamily: font.headlineBold, fontSize: 14, color: colors.primary },
  prompt: {
    fontFamily: font.headlineBold,
    fontSize: 26,
    color: colors.text,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  subPrompt: {
    fontFamily: font.body,
    fontSize: 14,
    color: colors.textDim,
    marginTop: -12,
    textAlign: 'center',
  },
  vsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: -2,
  },
  vsLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  vsText: {
    fontFamily: font.headlineBold,
    fontSize: 12,
    color: colors.textDim,
    letterSpacing: 1,
  },
  optionCard: {
    width: '100%',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  jerseyChip: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
    fontFamily: font.headlineSemiBold,
    fontSize: 18,
    color: colors.text,
  },
  asOf: {
    fontFamily: font.body,
    fontSize: 10,
    color: colors.textDim,
  },
  nextButton: {
    width: '100%',
    maxWidth: 280,
  },
  resultPanel: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
  },
  resultTitle: {
    fontFamily: font.headlineBold,
    fontSize: 22,
    color: colors.text,
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  resultScore: {
    fontFamily: font.headlineExtraBold,
    fontSize: 30,
    color: colors.text,
  },
  resultPct: {
    fontFamily: font.bodySemiBold,
    fontSize: 14,
    color: colors.textDim,
  },
  fullWidth: {
    width: '100%',
  },
});
