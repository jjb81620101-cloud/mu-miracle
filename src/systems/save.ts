import { CLASSES } from '../data/classes';
import { MAPS } from '../data/maps';
import type {
  ClassId,
  MapId,
  Phase3ExtensionState,
  Phase4ExtensionState,
  PlayerSaveData,
  SaveEnvelope,
} from '../types/game';
import { createItemInstance } from './loot';
import { computeDerivedStats } from './stats';

export const SAVE_STORAGE_KEY = 'mu_miracle_save_v1';
export const SAVE_SCHEMA_VERSION = 1;
export const SAVE_THROTTLE_MS = 3000;

export function createNewPlayer(classId: ClassId = 'dk', name?: string): PlayerSaveData {
  const cls = CLASSES[classId];
  const startMap = MAPS.lorencia;
  const starterWeapon = createItemInstance(cls.starterWeaponId, {
    enhanceLevel: 3,
    optionLevel: 4,
    hasLuck: true,
    hasSkill: true,
    excellentAffixes: ['exc_rate_10'],
  });
  const starterArmor = createItemInstance(`${cls.starterSetId}_armor`, {
    enhanceLevel: 3,
    optionLevel: 4,
    hasLuck: true,
    excellentAffixes: ['hp_pct_4'],
  });
  const starterHelm = createItemInstance(`${cls.starterSetId}_helm`, {
    enhanceLevel: 3,
  });
  const starterPants = createItemInstance(`${cls.starterSetId}_pants`, {
    enhanceLevel: 2,
  });
  const starterBoots = createItemInstance(`${cls.starterSetId}_boots`, {
    enhanceLevel: 2,
  });
  const starterGloves = createItemInstance(`${cls.starterSetId}_gloves`, {
    enhanceLevel: 2,
  });

  // Starter wings preview so players immediately feel iconic MU wings & can test Icarus later
  const starterWings = createItemInstance('wing_gen1_starter', {
    enhanceLevel: 5,
    hasLuck: true,
  });

  const player: PlayerSaveData = {
    name: name?.trim() || `${cls.names[0]}勇者`,
    classId,
    jobTier: 0,
    level: 1,
    masterLevel: 0,
    masterPoints: 0,
    exp: 0,
    zen: 18000,
    stats: { ...cls.baseStats },
    freeStatPoints: 10, // Give 10 starter points so user can test stat allocation right away
    hp: cls.baseHp,
    mp: cls.baseMp,
    mapId: 'lorencia',
    x: startMap.spawnX + 120,
    y: startMap.spawnY + 180, // Just south of safe zone facing spiders
    equipment: {
      mainHand: starterWeapon,
      helm: starterHelm,
      armor: starterArmor,
      pants: starterPants,
      gloves: starterGloves,
      boots: starterBoots,
      wings: starterWings,
    },
    inventory: [
      createItemInstance('pot_hp_small', { quantity: 35 }),
      createItemInstance('pot_mp_small', { quantity: 35 }),
      createItemInstance('jewel_bless', { quantity: 8 }),
      createItemInstance('jewel_soul', { quantity: 5 }),
      createItemInstance('jewel_life', { quantity: 3 }),
      createItemInstance('jewel_chaos', { quantity: 3 }),
      createItemInstance('jewel_creation', { quantity: 1 }),
      createItemInstance(cls.starterSkillBookId, { quantity: 1 }),
      createItemInstance('ticket_blood_castle', { quantity: 1 }),
      createItemInstance('ticket_devil_square', { quantity: 1 }),
      createItemInstance('shd_round', { enhanceLevel: 0, hasLuck: true }),
    ],
    storagePagesUnlocked: 1,
    learnedSkills: [...cls.starterLearnedSkills],
    skillBar: [...cls.starterLearnedSkills].slice(0, 5),
    classChange: {
      questStage: 'none',
      tokenCount: 0,
      requiredTokens: 0,
    },
    masterBranches: { defense: 0, skill: 0, attack: 0 },
    autoSettings: {
      autoHunt: false,
      autoPotion: true,
      hpThreshold: 0.65,
      mpThreshold: 0.35,
      autoLoot: true,
      autoBuff: true,
    },
    killsTotal: 0,
    playTimeSeconds: 0,
  };

  const derived = computeDerivedStats(player);
  player.hp = derived.maxHp;
  player.mp = derived.maxMp;
  return player;
}

export function isEphemeralInstanceMap(mapId: MapId | string): boolean {
  return (
    mapId === 'blood_castle' ||
    mapId === 'devil_square' ||
    mapId === 'chaos_castle' ||
    mapId === 'illusion_temple'
  );
}

export function createDefaultPhase4State(): Phase4ExtensionState {
  return {
    aiPartyMembers: [],
    guild: null,
    guildContribution: 0,
    chaosCastleWins: 0,
    illusionTempleWins: 0,
    illusionTempleGoalsTotal: 0,
    pkSim: {
      pkScore: 0,
      simDuelCount: 0,
      washKillsProgress: 0,
    },
    chatLog: [],
  };
}

export function createSaveEnvelope(
  player: PlayerSaveData,
  now: number = Date.now(),
  phase3State?: Phase3ExtensionState,
  phase4State?: Phase4ExtensionState
): SaveEnvelope {
  const ownedPets = Array.from(
    new Set([
      ...(player.equipment.pet ? [player.equipment.pet.templateId] : []),
      ...player.inventory
        .filter((i) => i.templateId.startsWith('pet_'))
        .map((i) => i.templateId),
    ])
  );
  // Never persist player coordinates inside ephemeral dungeon/arena instances
  const safePlayer: PlayerSaveData = isEphemeralInstanceMap(player.mapId)
    ? {
        ...player,
        mapId: 'lorencia',
        x: MAPS.lorencia.spawnX,
        y: MAPS.lorencia.spawnY,
      }
    : player;
  const p4 = phase4State ?? createDefaultPhase4State();
  return {
    version: SAVE_SCHEMA_VERSION,
    savedAt: now,
    player: safePlayer,
    extensions: {
      phase2: {
        chaosMachineUnlocked: true,
        learnedSkillBooks: [...(player.learnedSkills ?? [])],
        ownedPets,
        wingCraftHistory: 0,
      },
      phase3: phase3State ?? {
        dailyQuestProgress: {},
        bloodCastleTierCleared: 0,
        devilSquareBestScore: 0,
      },
      phase4: {
        ...p4,
        guildName: p4.guild?.name ?? p4.guildName,
        guildContribution: p4.guild?.contribution ?? p4.guildContribution ?? 0,
      },
    },
  };
}

export function serializeSave(envelope: SaveEnvelope): string {
  return JSON.stringify(envelope);
}

export function deserializeSave(raw: string | null): SaveEnvelope | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<SaveEnvelope>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.version !== 'number' || !parsed.player) return null;
    const p = parsed.player;
    if (!p.classId || !CLASSES[p.classId]) return null;
    if (!p.mapId || !MAPS[p.mapId] || isEphemeralInstanceMap(p.mapId)) {
      p.mapId = 'lorencia';
      p.x = MAPS.lorencia.spawnX;
      p.y = MAPS.lorencia.spawnY;
    }
    if (typeof p.level !== 'number' || p.level < 1) p.level = 1;
    if (p.level > 400) p.level = 400;
    if (!p.stats || typeof p.stats.str !== 'number') {
      p.stats = { ...CLASSES[p.classId].baseStats };
    }
    if (!Array.isArray(p.inventory)) p.inventory = [];
    if (!p.equipment || typeof p.equipment !== 'object') p.equipment = {};
    if (!Array.isArray(p.learnedSkills) || p.learnedSkills.length === 0) {
      p.learnedSkills = [...CLASSES[p.classId].starterLearnedSkills];
    }
    if (!Array.isArray(p.skillBar) || p.skillBar.length === 0) {
      p.skillBar = [...p.learnedSkills].slice(0, 5);
    }
    if (!p.masterBranches) {
      p.masterBranches = { defense: 0, skill: 0, attack: 0 };
    }
    if (!p.autoSettings) {
      p.autoSettings = {
        autoHunt: false,
        autoPotion: true,
        hpThreshold: 0.65,
        mpThreshold: 0.35,
        autoLoot: true,
        autoBuff: true,
      };
    }
    if (!p.classChange) {
      p.classChange = { questStage: 'none', tokenCount: 0, requiredTokens: 0 };
    }
    if (typeof p.storagePagesUnlocked !== 'number') {
      p.storagePagesUnlocked = 1;
    }
    return {
      version: parsed.version,
      savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now(),
      player: p,
      extensions: parsed.extensions ?? {},
    };
  } catch {
    return null;
  }
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/**
 * Throttled dirty-flag save manager: NEVER writes every frame!
 * Coalesces rapid mutations and flushes at most once every `throttleMs` (default 3000ms),
 * or immediately on `flushNow()` (e.g., page unload / map switch).
 */
export class ThrottledSaveManager {
  private dirty = false;
  private lastSavedAt: number;
  private writeCount = 0;
  private readonly storage: StorageLike;
  private readonly key: string;
  private readonly throttleMs: number;
  private phase3Provider?: () => Phase3ExtensionState;
  private phase4Provider?: () => Phase4ExtensionState;

  constructor(
    storage: StorageLike,
    key: string = SAVE_STORAGE_KEY,
    throttleMs: number = SAVE_THROTTLE_MS
  ) {
    this.storage = storage;
    this.key = key;
    this.throttleMs = throttleMs;
    this.lastSavedAt = -throttleMs;
  }

  setPhase3Provider(provider: () => Phase3ExtensionState): void {
    this.phase3Provider = provider;
  }

  setPhase4Provider(provider: () => Phase4ExtensionState): void {
    this.phase4Provider = provider;
  }

  markDirty(): void {
    this.dirty = true;
  }

  isDirty(): boolean {
    return this.dirty;
  }

  getWriteCount(): number {
    return this.writeCount;
  }

  tick(player: PlayerSaveData, now: number = Date.now()): boolean {
    if (!this.dirty) return false;
    if (now - this.lastSavedAt < this.throttleMs) return false;
    return this.flushNow(player, now);
  }

  flushNow(player: PlayerSaveData, now: number = Date.now()): boolean {
    try {
      const envelope = createSaveEnvelope(
        player,
        now,
        this.phase3Provider?.(),
        this.phase4Provider?.()
      );
      this.storage.setItem(this.key, serializeSave(envelope));
      this.dirty = false;
      this.lastSavedAt = now;
      this.writeCount += 1;
      return true;
    } catch {
      return false;
    }
  }

  load(): SaveEnvelope | null {
    try {
      return deserializeSave(this.storage.getItem(this.key));
    } catch {
      return null;
    }
  }

  clear(): void {
    try {
      this.storage.removeItem(this.key);
      this.dirty = false;
    } catch {
      // ignore
    }
  }
}
