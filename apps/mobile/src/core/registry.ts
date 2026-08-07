import { GameMode } from '../shared/gameMode';
import { higherLowerModes } from '../game-modes/higherLower';

// Die Engine kennt keinen Modus namentlich — sie iteriert nur über die Registry
// (docs/02-architektur.md Abschnitt 3). Neue Modus-Familien hängen sich hier per
// Spread an, ohne dass irgendwo ein if/switch auf modeId entsteht.
const registry = new Map<string, GameMode<any>>();

[...higherLowerModes].forEach((mode) => registry.set(mode.id, mode));

export function getMode(id: string): GameMode<any> | undefined {
  return registry.get(id);
}

export function listModes(): GameMode<any>[] {
  return Array.from(registry.values());
}
