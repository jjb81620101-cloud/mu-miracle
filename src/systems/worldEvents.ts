import {
  GOLDEN_INVASION_BLUEPRINTS,
  GOLDEN_INVASION_DURATION_MS,
  GOLDEN_INVASION_INTERVAL_MS,
  WORLD_BOSS_BLUEPRINTS,
  type GoldenSpawnBlueprint,
  type WorldBossBlueprint,
} from '../data/events';
import type { MapId, Phase3ExtensionState, WorldBossTimerRecord } from '../types/game';

export interface ActiveGoldenHotspot {
  blueprint: GoldenSpawnBlueprint;
  alive: boolean;
}

export interface WorldEventAnnouncement {
  kind: 'golden_invasion' | 'world_boss' | 'dungeon';
  title: string;
  body: string;
  mapId?: MapId;
}

export interface WorldEventHudSummary {
  goldenActive: boolean;
  goldenRemainingAlive: number;
  goldenRemainingMs: number;
  goldenNextInMs: number;
  goldenActiveMaps: MapId[];
  nextWorldBoss: {
    blueprint: WorldBossBlueprint;
    active: boolean;
    inMs: number;
  };
  activeWorldBosses: WorldBossBlueprint[];
  dungeonNextOpenInMs: number;
  dungeonOpenNow: boolean;
}

export const DUNGEON_CYCLE_MS = 15 * 60 * 1000; // 15-min display schedule reminder
export const DUNGEON_OPEN_WINDOW_MS = 10 * 60 * 1000;

/**
 * Manages timed open-world hotspots & schedules:
 * 1. Golden Invasion (multi-map spawns of Golden Goblin/Titan/Dragon/Lizard King/Tantalos)
 * 2. World Bosses (Frost Golem 30m / Nine-Headed Hydra 45m / Lord Kundun 60m + manual solo trigger)
 * 3. Dungeon Opening Countdown Reminder (Blood Castle / Devil Square)
 */
export class WorldEventManager {
  readonly phase3: Phase3ExtensionState;
  goldenHotspots: ActiveGoldenHotspot[] = [];
  goldenInvasionActive = false;

  constructor(initialPhase3?: Phase3ExtensionState, now: number = Date.now()) {
    this.phase3 = initialPhase3
      ? {
          ...initialPhase3,
          dailyQuestProgress: { ...(initialPhase3.dailyQuestProgress ?? {}) },
          worldBossStates: { ...(initialPhase3.worldBossStates ?? {}) },
        }
      : {
          dailyQuestProgress: {},
          bloodCastleTierCleared: 0,
          devilSquareBestScore: 0,
          worldBossStates: {},
        };

    this.ensureSchedulesInitialized(now);
  }

  private ensureSchedulesInitialized(now: number): void {
    // Default: start a lively initial Golden Invasion shortly (or resume saved window)
    if (!this.phase3.goldenInvasionNextAt) {
      // Make first invasion trigger in 90 seconds so players see a live countdown,
      // OR they can click "立即觸發入侵" anytime in single-player!
      this.phase3.goldenInvasionNextAt = now + 90 * 1000;
    }

    if (
      this.phase3.goldenInvasionEndsAt &&
      this.phase3.goldenInvasionEndsAt > now
    ) {
      this.activateGoldenHotspots(this.phase3.goldenInvasionEndsAt);
    }

    if (!this.phase3.worldBossStates) {
      this.phase3.worldBossStates = {};
    }

    for (let i = 0; i < WORLD_BOSS_BLUEPRINTS.length; i++) {
      const bp = WORLD_BOSS_BLUEPRINTS[i];
      const existing = this.phase3.worldBossStates[bp.id];
      if (!existing) {
        // Frost Golem starts active (ready to hunt in Devias!), others count down on 30-60m schedule
        const startActive = i === 0;
        this.phase3.worldBossStates[bp.id] = {
          bossId: bp.id,
          active: startActive,
          nextSpawnAt: startActive ? now : now + bp.respawnCycleMs,
        };
      }
    }
    this.syncWorldBossNextAt();
  }

  private activateGoldenHotspots(endsAt: number): void {
    this.goldenInvasionActive = true;
    this.phase3.goldenInvasionEndsAt = endsAt;
    if (this.goldenHotspots.length === 0) {
      this.goldenHotspots = GOLDEN_INVASION_BLUEPRINTS.map((bp) => ({
        blueprint: bp,
        alive: true,
      }));
    }
  }

  private syncWorldBossNextAt(): void {
    let soonest = Infinity;
    const states = this.phase3.worldBossStates ?? {};
    for (const bp of WORLD_BOSS_BLUEPRINTS) {
      const st = states[bp.id];
      if (!st) continue;
      if (st.active) {
        soonest = 0;
        break;
      }
      if (st.nextSpawnAt < soonest) soonest = st.nextSpawnAt;
    }
    if (soonest < Infinity) {
      this.phase3.worldBossNextAt = soonest;
    }
  }

  /**
   * Advances event timers against wall-clock `now` (ms).
   * Returns any new announcements triggered on this tick.
   */
  tick(now: number = Date.now()): WorldEventAnnouncement[] {
    const notices: WorldEventAnnouncement[] = [];

    // 1. Golden Invasion lifecycle
    if (this.goldenInvasionActive) {
      const endsAt = this.phase3.goldenInvasionEndsAt ?? 0;
      const aliveCount = this.goldenHotspots.filter((h) => h.alive).length;
      if (now >= endsAt || aliveCount === 0) {
        this.goldenInvasionActive = false;
        this.goldenHotspots = [];
        this.phase3.goldenInvasionEndsAt = undefined;
        this.phase3.goldenInvasionNextAt = now + GOLDEN_INVASION_INTERVAL_MS;
      }
    } else if (
      this.phase3.goldenInvasionNextAt &&
      now >= this.phase3.goldenInvasionNextAt
    ) {
      notices.push(this.triggerGoldenInvasion(now));
    }

    // 2. World Boss timers (30–60 min standard cycles)
    const states = this.phase3.worldBossStates ?? {};
    for (const bp of WORLD_BOSS_BLUEPRINTS) {
      const st = states[bp.id];
      if (!st) continue;
      if (!st.active && now >= st.nextSpawnAt) {
        st.active = true;
        notices.push({
          kind: 'world_boss',
          title: `👑 世界 BOSS【${bp.name}】已降臨！`,
          body: `${bp.name}（Lv.${bp.recommendedLevel}+）已現身，擊殺必掉昆頓寶盒 +${bp.boxTier}！`,
          mapId: bp.mapId,
        });
      }
    }

    this.syncWorldBossNextAt();
    return notices;
  }

  /** Manually or automatically triggers a full multi-map Golden Invasion */
  triggerGoldenInvasion(now: number = Date.now()): WorldEventAnnouncement {
    this.goldenHotspots = GOLDEN_INVASION_BLUEPRINTS.map((bp) => ({
      blueprint: bp,
      alive: true,
    }));
    this.goldenInvasionActive = true;
    this.phase3.goldenInvasionEndsAt = now + GOLDEN_INVASION_DURATION_MS;
    this.phase3.goldenInvasionNextAt = now + GOLDEN_INVASION_INTERVAL_MS;

    return {
      kind: 'golden_invasion',
      title: '🐉 黃金怪入侵開始！',
      body: '黃金哥布林、黃金泰坦、黃金龍、黃金蜥蜴王已現身各大開放地圖，擊殺必掉昆頓寶盒！',
      mapId: 'lorencia',
    };
  }

  /** Manually triggers a specific World Boss immediately (single-player convenience) */
  triggerWorldBoss(bossId: string, now: number = Date.now()): WorldEventAnnouncement | null {
    const bp = WORLD_BOSS_BLUEPRINTS.find((b) => b.id === bossId);
    if (!bp) return null;
    if (!this.phase3.worldBossStates) this.phase3.worldBossStates = {};
    this.phase3.worldBossStates[bossId] = {
      bossId,
      active: true,
      nextSpawnAt: now,
    };
    this.syncWorldBossNextAt();
    return {
      kind: 'world_boss',
      title: `👑 世界 BOSS【${bp.name}】強制降臨！`,
      body: `${bp.name} 已於目標地圖甦醒，快前往挑戰奪取昆頓寶盒 +${bp.boxTier}！`,
      mapId: bp.mapId,
    };
  }

  /** Records a Golden Monster kill during invasion */
  markGoldenKilled(hotspotId: string, now: number = Date.now()): void {
    const hs = this.goldenHotspots.find((h) => h.blueprint.id === hotspotId);
    if (hs && hs.alive) {
      hs.alive = false;
      this.phase3.goldenKillsTotal = (this.phase3.goldenKillsTotal ?? 0) + 1;
    }
    const remaining = this.goldenHotspots.filter((h) => h.alive).length;
    if (remaining === 0 && this.goldenInvasionActive) {
      this.goldenInvasionActive = false;
      this.phase3.goldenInvasionEndsAt = undefined;
      this.phase3.goldenInvasionNextAt = now + GOLDEN_INVASION_INTERVAL_MS;
    }
  }

  /** Records a World Boss defeat and schedules its standard 30–60 min respawn timer */
  markWorldBossDefeated(bossId: string, now: number = Date.now()): WorldBossTimerRecord | null {
    const bp = WORLD_BOSS_BLUEPRINTS.find((b) => b.id === bossId);
    if (!bp) return null;
    if (!this.phase3.worldBossStates) this.phase3.worldBossStates = {};
    const rec: WorldBossTimerRecord = {
      bossId,
      active: false,
      lastDefeatedAt: now,
      nextSpawnAt: now + bp.respawnCycleMs,
    };
    this.phase3.worldBossStates[bossId] = rec;
    this.phase3.worldBossKillsTotal = (this.phase3.worldBossKillsTotal ?? 0) + 1;
    this.syncWorldBossNextAt();
    return rec;
  }

  getActiveGoldenForMap(mapId: MapId): ActiveGoldenHotspot[] {
    if (!this.goldenInvasionActive) return [];
    return this.goldenHotspots.filter((h) => h.alive && h.blueprint.mapId === mapId);
  }

  getActiveWorldBossesForMap(mapId: MapId): WorldBossBlueprint[] {
    const states = this.phase3.worldBossStates ?? {};
    return WORLD_BOSS_BLUEPRINTS.filter(
      (bp) => bp.mapId === mapId && Boolean(states[bp.id]?.active)
    );
  }

  getWorldBossState(bossId: string): WorldBossTimerRecord | undefined {
    return this.phase3.worldBossStates?.[bossId];
  }

  getHudSummary(now: number = Date.now()): WorldEventHudSummary {
    const aliveGolden = this.goldenHotspots.filter((h) => h.alive);
    const activeMaps = Array.from(new Set(aliveGolden.map((h) => h.blueprint.mapId)));
    const goldenRemainingMs = this.goldenInvasionActive
      ? Math.max(0, (this.phase3.goldenInvasionEndsAt ?? now) - now)
      : 0;
    const goldenNextInMs = this.goldenInvasionActive
      ? 0
      : Math.max(0, (this.phase3.goldenInvasionNextAt ?? now) - now);

    const states = this.phase3.worldBossStates ?? {};
    const activeBosses = WORLD_BOSS_BLUEPRINTS.filter((bp) => Boolean(states[bp.id]?.active));
    let nextBossBp = WORLD_BOSS_BLUEPRINTS[0];
    let nextBossInMs = Infinity;
    let nextBossActive = false;

    if (activeBosses.length > 0) {
      nextBossBp = activeBosses[0];
      nextBossInMs = 0;
      nextBossActive = true;
    } else {
      for (const bp of WORLD_BOSS_BLUEPRINTS) {
        const st = states[bp.id];
        const rem = Math.max(0, (st?.nextSpawnAt ?? now + bp.respawnCycleMs) - now);
        if (rem < nextBossInMs) {
          nextBossInMs = rem;
          nextBossBp = bp;
        }
      }
    }

    // Periodic dungeon reminder (single-player can always enter with a ticket,
    // while HUD shows classic MU Blood Castle / Devil Square opening bell countdown!)
    const posInCycle = now % DUNGEON_CYCLE_MS;
    const dungeonOpenNow = posInCycle < DUNGEON_OPEN_WINDOW_MS;
    const dungeonNextOpenInMs = dungeonOpenNow
      ? DUNGEON_OPEN_WINDOW_MS - posInCycle
      : DUNGEON_CYCLE_MS - posInCycle;

    return {
      goldenActive: this.goldenInvasionActive && aliveGolden.length > 0,
      goldenRemainingAlive: aliveGolden.length,
      goldenRemainingMs,
      goldenNextInMs,
      goldenActiveMaps: activeMaps,
      nextWorldBoss: {
        blueprint: nextBossBp,
        active: nextBossActive,
        inMs: Number.isFinite(nextBossInMs) ? nextBossInMs : 0,
      },
      activeWorldBosses: activeBosses,
      dungeonNextOpenInMs,
      dungeonOpenNow,
    };
  }
}

export function formatCountdownMs(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
