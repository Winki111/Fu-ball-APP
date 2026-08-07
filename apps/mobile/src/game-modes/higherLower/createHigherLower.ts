import { GameMode, QuestionInstance, Answer, Evaluation, Category } from '../../shared/gameMode';
import { mockPlayers, MockPlayer } from './data';

interface HigherLowerConfig {
  attribute: keyof Pick<MockPlayer, 'careerGoals' | 'age' | 'transferFeeEur'>;
  label: string;
  unit: string;
  minGap: number;
}

/**
 * EIN Generator, konfigurierbar über das Vergleichsattribut — deckt laut
 * docs/02-architektur.md allein ~35 Konzeptpunkte ab. `hl.market-value` gibt es hier
 * bewusst nicht: entschieden ist Ablösesumme (`transferFeeEur`) statt Marktwert,
 * siehe docs/05-datenquellen-recht.md Abschnitt 3.
 */
export function createHigherLower(id: string, category: Category, config: HigherLowerConfig): GameMode<HigherLowerConfig> {
  return {
    id,
    category,
    presentation: 'binary-choice',
    label: config.label,
    config,

    generate(): QuestionInstance {
      const { attribute, minGap } = config;
      let a: MockPlayer, b: MockPlayer;
      do {
        [a, b] = pickTwoDistinct(mockPlayers);
      } while (Math.abs(Number(a[attribute]) - Number(b[attribute])) < minGap);

      const winner = Number(a[attribute]) > Number(b[attribute]) ? a : b;

      return {
        id: `${id}-${a.id}-${b.id}-${Date.now()}`,
        modeId: id,
        prompt: config.label,
        subPrompt: `Wer hat mehr ${config.unit}?`,
        options: [
          { id: a.id, label: a.name },
          { id: b.id, label: b.name },
        ],
        solutionOptionId: winner.id,
        asOfNote: 'Mock-Daten, Stand Prototyp — keine echte Quelle',
      };
    },

    evaluate(question: QuestionInstance, answer: Answer): Evaluation {
      return {
        correct: answer.optionId === question.solutionOptionId,
        solutionOptionId: question.solutionOptionId,
      };
    },
  };
}

function pickTwoDistinct<T>(arr: T[]): [T, T] {
  const i = Math.floor(Math.random() * arr.length);
  let j = Math.floor(Math.random() * arr.length);
  while (j === i) j = Math.floor(Math.random() * arr.length);
  return [arr[i], arr[j]];
}
