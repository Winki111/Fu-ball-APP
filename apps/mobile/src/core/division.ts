// Gespiegelt aus docs/04-rating-und-progression.md (Notion), Abschnitt 4.
export interface DivisionTier {
  name: string;
  min: number;
  max: number;
  color: string;
}

export const DIVISIONS: DivisionTier[] = [
  { name: 'Academy', min: 0, max: 900, color: '#8a94a6' },
  { name: 'Youth Player', min: 900, max: 1000, color: '#9fb0c9' },
  { name: 'Amateur', min: 1000, max: 1100, color: '#d08a4b' },
  { name: 'Semi-Pro', min: 1100, max: 1200, color: '#c98a3a' },
  { name: 'Professional', min: 1200, max: 1300, color: '#3ea6ff' },
  { name: 'First Team', min: 1300, max: 1400, color: '#3a8fe0' },
  { name: 'Starter', min: 1400, max: 1500, color: '#4dd68a' },
  { name: 'Star', min: 1500, max: 1600, color: '#2fbf76' },
  { name: 'World Class', min: 1600, max: 1750, color: '#cbd5e1' },
  { name: 'Elite', min: 1750, max: 1900, color: '#f4b41a' },
  { name: 'Legend', min: 1900, max: 2100, color: '#ffd866' },
  { name: 'GOAT', min: 2100, max: Infinity, color: '#ff5d5d' },
];

export function divisionForRating(rating: number): DivisionTier {
  return DIVISIONS.find((d) => rating >= d.min && rating < d.max) ?? DIVISIONS[0];
}
