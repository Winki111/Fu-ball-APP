import { useState, useCallback } from 'react';
import { GameMode, QuestionInstance, Evaluation } from '../shared/gameMode';

const ROUNDS_PER_MATCH = 5;

export interface MatchState {
  mode: GameMode<any>;
  round: number;
  question: QuestionInstance;
  correctCount: number;
  lastEvaluation: Evaluation | null;
  finished: boolean;
}

export function useMatchSession() {
  const [match, setMatch] = useState<MatchState | null>(null);

  const start = useCallback((mode: GameMode<any>) => {
    setMatch({
      mode,
      round: 1,
      question: mode.generate(),
      correctCount: 0,
      lastEvaluation: null,
      finished: false,
    });
  }, []);

  const answer = useCallback((optionId: string) => {
    setMatch((prev) => {
      if (!prev) return prev;
      const evaluation = prev.mode.evaluate(prev.question, { optionId });
      return {
        ...prev,
        lastEvaluation: evaluation,
        correctCount: prev.correctCount + (evaluation.correct ? 1 : 0),
      };
    });
  }, []);

  const next = useCallback(() => {
    setMatch((prev) => {
      if (!prev) return prev;
      if (prev.round >= ROUNDS_PER_MATCH) {
        return { ...prev, finished: true };
      }
      return {
        ...prev,
        round: prev.round + 1,
        question: prev.mode.generate(),
        lastEvaluation: null,
      };
    });
  }, []);

  const reset = useCallback(() => setMatch(null), []);

  return { match, roundsPerMatch: ROUNDS_PER_MATCH, start, answer, next, reset };
}
