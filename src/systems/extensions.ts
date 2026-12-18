import type { MapId, PlayerSaveData } from '../types/game';

/**
 * Clean Phase 2–4 Extension Hooks Registry
 * Keeps Phase 1 decoupled while guaranteeing smooth plug-in points for:
 * - Phase 2: Chaos Machine recipes, 1st-3rd Gen Wings chain, 5 Pets/Mounts, Skill Books
 * - Phase 3: Golden Monster Invasion, World Boss timers, Daily Quests, Blood Castle / Devil Square
 * - Phase 4: AI Party (5-man synergy), Guild + AI members, Chaos Castle / Illusion Temple
 */

export interface GameEventContext {
  player: PlayerSaveData;
  mapId: MapId;
  timestamp: number;
}

export interface PhaseModuleHook {
  readonly phase: 2 | 3 | 4;
  readonly id: string;
  readonly name: string;
  onTick?(dt: number, ctx: GameEventContext): void;
  onMonsterKilled?(monsterId: string, monsterLevel: number, ctx: GameEventContext): void;
  onMapChanged?(from: MapId, to: MapId, ctx: GameEventContext): void;
}

export class ExtensionRegistry {
  private readonly hooks: PhaseModuleHook[] = [];

  register(hook: PhaseModuleHook): void {
    if (this.hooks.some((h) => h.id === hook.id)) return;
    this.hooks.push(hook);
  }

  list(): readonly PhaseModuleHook[] {
    return this.hooks;
  }

  emitTick(dt: number, ctx: GameEventContext): void {
    for (let i = 0; i < this.hooks.length; i++) {
      this.hooks[i].onTick?.(dt, ctx);
    }
  }

  emitMonsterKilled(monsterId: string, monsterLevel: number, ctx: GameEventContext): void {
    for (let i = 0; i < this.hooks.length; i++) {
      this.hooks[i].onMonsterKilled?.(monsterId, monsterLevel, ctx);
    }
  }

  emitMapChanged(from: MapId, to: MapId, ctx: GameEventContext): void {
    for (let i = 0; i < this.hooks.length; i++) {
      this.hooks[i].onMapChanged?.(from, to, ctx);
    }
  }
}
