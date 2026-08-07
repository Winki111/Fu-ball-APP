import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { colors } from '../theme/colors';
import { PixelPanel } from '../components/PixelPanel';
import { PixelButton } from '../components/PixelButton';
import { PixelProgressBar } from '../components/PixelProgressBar';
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
        Animated.timing(flash, { toValue: 0, duration: 300, useNativeDriver: false }),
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
    return (
      <View style={styles.container}>
        <PixelPanel style={styles.resultPanel}>
          <Text style={styles.resultTitle}>MATCH BEENDET</Text>
          <Text style={styles.resultScore}>
            {match.correctCount} / {roundsPerMatch} richtig
          </Text>
          <View style={{ height: 16 }} />
          <PixelProgressBar progress={match.correctCount / roundsPerMatch} color={colors.success} />
          <View style={{ height: 24 }} />
          <PixelButton label="NOCHMAL" onPress={onPlayAgain} variant="primary" style={styles.fullWidth} />
          <View style={{ height: 10 }} />
          <PixelButton label="ZUM MENÜ" onPress={onExit} variant="secondary" style={styles.fullWidth} />
        </PixelPanel>
      </View>
    );
  }

  const bg = flash.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.bg, '#1f8a55'],
  });

  return (
    <Animated.View style={[styles.container, { backgroundColor: bg }]}>
      <View style={styles.header}>
        <Text style={styles.round}>
          RUNDE {match.round}/{roundsPerMatch}
        </Text>
        <Text style={styles.score}>✓ {match.correctCount}</Text>
      </View>

      <Text style={styles.prompt}>{match.question.prompt.toUpperCase()}</Text>
      <Text style={styles.subPrompt}>{match.question.subPrompt}</Text>

      <Animated.View
        style={{
          transform: [{ translateX: shake.interpolate({ inputRange: [-1, 1], outputRange: [-10, 10] }) }],
          width: '100%',
          gap: 14,
        }}
      >
        {match.question.options.map((opt) => {
          const isCorrect = match.lastEvaluation && opt.id === match.lastEvaluation.solutionOptionId;
          const isWrongPick = match.lastEvaluation && selected === opt.id && !match.lastEvaluation.correct;
          const variant = isCorrect ? 'primary' : isWrongPick ? 'danger' : 'secondary';
          return (
            <Pressable key={opt.id} onPress={() => handlePress(opt.id)}>
              <PixelPanel padding={16} style={styles.optionPanel}>
                <Text
                  style={[
                    styles.optionText,
                    isCorrect && { color: colors.primary },
                    isWrongPick && { color: colors.danger },
                  ]}
                >
                  {opt.label}
                </Text>
              </PixelPanel>
            </Pressable>
          );
        })}
      </Animated.View>

      <Text style={styles.asOf}>{match.question.asOfNote}</Text>

      {match.lastEvaluation && (
        <PixelButton label="WEITER" onPress={onNext} variant="primary" style={styles.nextButton} />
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
  round: { fontFamily: 'PixelFont', fontSize: 10, color: colors.textDim },
  score: { fontFamily: 'PixelFont', fontSize: 10, color: colors.success },
  prompt: {
    fontFamily: 'PixelFont',
    fontSize: 15,
    color: colors.primary,
    textAlign: 'center',
  },
  subPrompt: {
    fontFamily: 'PixelFont',
    fontSize: 9,
    color: colors.textDim,
    marginTop: -8,
    textAlign: 'center',
  },
  optionPanel: {
    width: '100%',
  },
  optionText: {
    fontFamily: 'PixelFont',
    fontSize: 12,
    color: colors.text,
    textAlign: 'center',
  },
  asOf: {
    fontFamily: 'PixelFont',
    fontSize: 6,
    color: colors.textDim,
  },
  nextButton: {
    width: '100%',
    maxWidth: 260,
  },
  resultPanel: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
  },
  resultTitle: {
    fontFamily: 'PixelFont',
    fontSize: 13,
    color: colors.primary,
    marginBottom: 12,
  },
  resultScore: {
    fontFamily: 'PixelFont',
    fontSize: 16,
    color: colors.text,
  },
  fullWidth: {
    width: '100%',
  },
});
