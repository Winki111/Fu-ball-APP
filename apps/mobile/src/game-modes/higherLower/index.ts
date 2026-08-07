import { createHigherLower } from './createHigherLower';

// Jeder Modus ist eine Config-Zeile, kein neuer Code — genau das Ziel aus
// docs/02-architektur.md Abschnitt 3. `hl.transfer-fee` ersetzt das ursprünglich
// geplante `hl.market-value` (siehe docs/05-datenquellen-recht.md, Entscheidung 07.08.2026).
export const higherLowerModes = [
  createHigherLower('hl.career-goals', 'players', {
    attribute: 'careerGoals',
    label: 'Karriere-Tore',
    unit: 'Karriere-Toren',
    minGap: 30,
  }),
  createHigherLower('hl.age', 'players', {
    attribute: 'age',
    label: 'Alter',
    unit: 'Lebensjahren',
    minGap: 2,
  }),
  createHigherLower('hl.transfer-fee', 'transfers', {
    attribute: 'transferFeeEur',
    label: 'Höchste Ablöse',
    unit: 'je gezahlter Ablöse',
    minGap: 15_000_000,
  }),
];
