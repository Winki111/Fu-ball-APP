import { MaterialCommunityIcons } from '@expo/vector-icons';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

/**
 * Inhalte der Landing-Page. Bewusst als Daten statt als JSX, damit neue Spielmodi und
 * Features hier eine Zeile sind — dieselbe Logik wie bei der Mode-Registry.
 *
 * `status` steuert, ob eine Kachel spielbar ist oder als Vorschau erscheint. Die
 * Roadmap-Features (Duell, Daily, Turnier, Season …) stehen bewusst schon sichtbar drin,
 * obwohl sie erst in Phase 4/5 gebaut werden — die Startseite soll das ganze Produkt
 * zeigen, nicht nur den aktuellen Prototyp-Stand.
 */
export type ModeStatus = 'live' | 'soon';

export interface ModeTileContent {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: string;
  status: ModeStatus;
  /** Phase aus docs/06-roadmap.md — erklärt dem Nutzer, warum etwas noch fehlt. */
  phase?: string;
}

export const MODE_TILES: ModeTileContent[] = [
  {
    id: 'solo',
    title: 'Solo-Match',
    description: '5 Runden gegen die Fragen-Engine. Jede Antwort zählt auf dein Rating ein.',
    icon: 'account',
    accent: '#2bd97c',
    status: 'live',
  },
  {
    id: 'daily',
    title: 'Daily Challenge',
    description: 'Jeden Tag dieselben Fragen für alle. Ein Versuch, ein Tages-Leaderboard.',
    icon: 'calendar-star',
    accent: '#f5b83d',
    status: 'soon',
    phase: 'Phase 4',
  },
  {
    id: 'duel',
    title: '1 vs. 1 Duell',
    description: 'Identische Fragenserie, gleicher Seed. Erst asynchron, später in Echtzeit.',
    icon: 'sword-cross',
    accent: '#ff4d5e',
    status: 'soon',
    phase: 'Phase 5',
  },
  {
    id: 'category-battle',
    title: 'Category Battle',
    description: 'Beide Spieler wählen ihre Kategorien. Wer ist der breiter aufgestellte Fan?',
    icon: 'shape-outline',
    accent: '#3bb6ff',
    status: 'soon',
    phase: 'Phase 6',
  },
  {
    id: 'tournament',
    title: 'Turniere',
    description: 'K.-o.-Runden gegen Spieler deiner Division. Season-Titel inklusive.',
    icon: 'trophy-variant',
    accent: '#c084fc',
    status: 'soon',
    phase: 'Phase 6',
  },
  {
    id: 'blitz',
    title: 'Blitz',
    description: 'Sehr kurze Fragen, harter Zeitdruck. Für alle, die schneller wissen als denken.',
    icon: 'lightning-bolt',
    accent: '#fb923c',
    status: 'soon',
    phase: 'Phase 5',
  },
];

export interface FeatureSection {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  icon: IconName;
  accent: string;
  cta: string;
}

export const FEATURE_SECTIONS: FeatureSection[] = [
  {
    id: 'rating',
    eyebrow: 'Progression',
    title: 'Dein Football Knowledge Rating',
    body:
      'Ein Gesamtwert plus ein eigener Wert für Transfers, Spieler, Vereine, Nationen, Historie und Taktik. '
      + 'Du siehst schwarz auf weiß, wo du Experte bist — und welche Kategorie dich ausbremst.',
    icon: 'chart-line',
    accent: '#2bd97c',
    cta: 'Rating ansehen',
  },
  {
    id: 'divisions',
    eyebrow: 'Ranglisten',
    title: 'Von der Academy zum GOAT',
    body:
      'Zwölf Divisionen, die ersten elf mit je drei Unterstufen. GOAT ist kein Schwellenwert, '
      + 'sondern ein Platz: nur die Top 100 weltweit. Innerhalb einer Season kannst du nicht absteigen.',
    icon: 'shield-star',
    accent: '#f5b83d',
    cta: 'Divisionen ansehen',
  },
  {
    id: 'modes',
    eyebrow: 'Spielmodi',
    title: 'Nicht ein Quiz. Sehr viele.',
    body:
      'Higher/Lower, Spieler erraten, Karriere-Puzzles, Aufstellungen, Connections, Sortieren. '
      + 'Die Fragen entstehen automatisch aus Daten — deshalb wiederholt sich nichts.',
    icon: 'view-grid-plus',
    accent: '#3bb6ff',
    cta: 'Alle Modi',
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ: FaqItem[] = [
  {
    q: 'Was ist Football IQ?',
    a:
      'Eine kompetitive Fußball-Wissens-Plattform. Statt einer festen Frageliste generiert eine Engine '
      + 'die Fragen automatisch aus einer Fußball-Datenbank — in vielen verschiedenen Spielmodi.',
  },
  {
    q: 'Woher kommen die Daten?',
    a:
      'Im aktuellen Prototyp aus handkuratierten Mock-Datensätzen. Für den echten Betrieb werden öffentlich '
      + 'berichtete Ablösesummen statt lizenzpflichtiger Marktwerte verwendet.',
  },
  {
    q: 'Wie funktioniert das Rating?',
    a:
      'Über Glicko-2. Auch Fragen bekommen ein Rating: Löst ein schwacher Spieler eine Frage, wird sie '
      + 'leichter eingestuft. Nach einigen tausend Antworten ist die Schwierigkeit gemessen statt geschätzt.',
  },
  {
    q: 'Warum sind Modi als "bald" markiert?',
    a:
      'Weil dies ein privater Prototyp ist. Duelle, Dailys und Turniere brauchen Accounts und einen Server — '
      + 'die stehen laut Roadmap in Phase 4 und 5 an.',
  },
];

export const FOOTER_LINKS: { title: string; items: string[] }[] = [
  { title: 'Spielen', items: ['Solo-Match', 'Daily Challenge', 'Duell', 'Turniere'] },
  { title: 'Wettbewerb', items: ['Ranglisten', 'Divisionen', 'Seasons', 'Achievements'] },
  { title: 'Projekt', items: ['Roadmap', 'Datenquellen', 'Frage melden'] },
];
