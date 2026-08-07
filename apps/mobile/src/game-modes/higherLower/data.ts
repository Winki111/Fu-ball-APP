// Handkuratierte Mock-Daten für den Prototyp — allgemein bekannte, öffentliche Karrierezahlen
// (gerundet), keine gescrapten oder lizenzpflichtigen Werte. Ersetzt echte DB-Queries, sobald
// docs/06-roadmap.md Phase 1 (Datenfundament) steht.

export interface MockPlayer {
  id: string;
  name: string;
  careerGoals: number;
  age: number;
  transferFeeEur: number; // höchste je gezahlte Ablöse für diesen Spieler, in EUR
}

export const mockPlayers: MockPlayer[] = [
  { id: 'ronaldo', name: 'Cristiano Ronaldo', careerGoals: 920, age: 40, transferFeeEur: 117_000_000 },
  { id: 'messi', name: 'Lionel Messi', careerGoals: 850, age: 38, transferFeeEur: 0 },
  { id: 'mbappe', name: 'Kylian Mbappé', careerGoals: 320, age: 27, transferFeeEur: 180_000_000 },
  { id: 'haaland', name: 'Erling Haaland', careerGoals: 280, age: 25, transferFeeEur: 60_000_000 },
  { id: 'lewandowski', name: 'Robert Lewandowski', careerGoals: 640, age: 37, transferFeeEur: 0 },
  { id: 'neymar', name: 'Neymar', careerGoals: 460, age: 34, transferFeeEur: 222_000_000 },
  { id: 'debruyne', name: 'Kevin De Bruyne', careerGoals: 180, age: 34, transferFeeEur: 76_000_000 },
  { id: 'kane', name: 'Harry Kane', careerGoals: 430, age: 32, transferFeeEur: 100_000_000 },
  { id: 'bellingham', name: 'Jude Bellingham', careerGoals: 95, age: 22, transferFeeEur: 103_000_000 },
  { id: 'vinicius', name: 'Vinícius Júnior', careerGoals: 130, age: 25, transferFeeEur: 46_000_000 },
];
