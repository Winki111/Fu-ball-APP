// Gespiegelt aus docs/02-architektur.md (Notion), Abschnitt 3 — bewusst dieselben
// Begriffe wie im Konzept, damit der spätere Übergang zu echten Packages kein Rewrite ist.

export type Category = 'players' | 'transfers' | 'clubs' | 'nations' | 'history' | 'tactics';

export type PresentationType = 'binary-choice' | 'multiple-choice' | 'text-input' | 'ordering';

export interface Option {
  id: string;
  label: string;
}

export interface QuestionInstance {
  id: string;
  modeId: string;
  prompt: string;
  subPrompt?: string;
  options: Option[];
  solutionOptionId: string; // im echten Server-Fall würde das NIE an den Client gehen
  asOfNote?: string; // Stichtag/Quellenhinweis, siehe docs/02-architektur.md Abschnitt 4
}

export interface Answer {
  optionId: string;
}

export interface Evaluation {
  correct: boolean;
  solutionOptionId: string;
}

export interface GameMode<Config = unknown> {
  id: string;
  category: Category;
  presentation: PresentationType;
  label: string;
  config: Config;
  generate(): QuestionInstance;
  evaluate(question: QuestionInstance, answer: Answer): Evaluation;
}
