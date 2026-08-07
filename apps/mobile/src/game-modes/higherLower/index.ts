import { createHigherLower } from './createHigherLower';

// Jeder Modus ist eine Config-Zeile, kein neuer Code — genau das Ziel aus
// docs/02-architektur.md Abschnitt 3. `hl.transfer-fee` ersetzt das ursprünglich
// geplante `hl.market-value` (siehe docs/05-datenquellen-recht.md, Entscheidung 07.08.2026).
export const higherLowerModes = [
  createHigherLower('hl.career-goals', 'players', {
    attribute: 'careerGoals',
    label: 'Karriere-Tore',
    unit: 'Karriere-Tore',
    minGap: 30,
  }),
  createHigherLower('hl.age', 'players', {
    attribute: 'age',
    label: 'Alter',
    unit: 'Lebensjahre',
    minGap: 2,
  }),
  createHigherLower('hl.transfer-fee', 'transfers', {
    attribute: 'transferFeeEur',
    label: 'Höchste Ablöse',
    unit: 'Ablöse',
    minGap: 15_000_000,
  }),
];
