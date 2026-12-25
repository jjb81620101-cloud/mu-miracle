import { getClassDisplayName } from '../data/classes';
import { getItemTemplate } from '../data/items';
import { getMapDef, MAPS } from '../data/maps';
import { getMonsterTemplate } from '../data/monsters';
import { getSkillDef } from '../data/skills';
import {
  autoFillFiveClassParty,
  computePartyExpBonus,
  dismissAiTeammate,
  recruitAiTeammate,
  syncAiTeammateEntities,
  type AiTeammateEntity,
  type PartyExpBonusBreakdown,
} from '../systems/aiParty';
import {
  CHAOS_CASTLE_CENTER_X,
  CHAOS_CASTLE_CENTER_Y,
  createChaosCastleRun,
  isPointInsideChaosPlatform,
  settleChaosCastleRun,
  tickChaosCastleFloor,
  type ChaosCastleRunState,
} from '../systems/chaosCastle';
import { recordQuestTokenCollected } from '../systems/classChange';
import {
  buildBuffFromSkill,
  computeHealAmount,
  computeMonsterAttackDamage,
  computePlayerAttackDamage,
} from '../systems/combat';
import {
  ensureDailyQuestsCurrent,
  recordDailyQuestProgress,
} from '../systems/dailyQuests';
import { ExtensionRegistry } from '../systems/extensions';
import {
  ensureGuildQuestsCurrent,
  getGuildLevelBonus,
  recordGuildQuestProgress,
} from '../systems/guild';
import {
  applyDamageToTempleFighter,
  BLUE_ALTAR_POS,
  createIllusionTempleRun,
  settleIllusionTempleRun,
  tickIllusionTempleRun,
  type IllusionTempleRunState,
} from '../systems/illusionTemple';
import {
  checkAndConsumeDungeonTicket,
  createBloodCastleRun,
  createDevilSquareRun,
  getDevilSquareWaveScaling,
  onBloodCastleCourtyardMonsterKilled,
  onBloodCastleGateBroken,
  onBloodCastleStatueShattered,
  onBloodCastleWeaponPickedUp,
  recordDevilSquareKill,
  settleBloodCastleRun,
  settleDevilSquareRun,
  tickDevilSquareRun,
  type BloodCastleRunState,
  type DevilSquareRunState,
  type InstanceRewardSummary,
} from '../systems/instances';
import { awardExperience, calculateEffectiveExp } from '../systems/leveling';
import {
  canAcceptAutoPickup,
  computeItemSellValue,
  isBagAtAutoSellThreshold,
  normalizeAutoSettings,
  runAutoSellInventorySweep,
  shouldAutoPickupDrop,
  shouldAutoSellItem,
  type AutoSellSweepResult,
} from '../systems/autoLoot';
import { addItemToInventory, createItemInstance, rollMonsterDrops } from '../systems/loot';
import { recordKillForPkWash } from '../systems/pkSim';
import {
  createDefaultPhase4State,
  isEphemeralInstanceMap,
  type ThrottledSaveManager,
} from '../systems/save';
import { isSkillLearned } from '../systems/skillBooks';
import {
  canFlyToIcarus,
  checkSkillRequirements,
  computeDerivedStats,
  getEquippedWeaponSkillId,
} from '../systems/stats';
import type { SupabaseOnlineService } from '../systems/supabaseOnline';
import {
  WorldEventManager,
  type WorldEventAnnouncement,
} from '../systems/worldEvents';
import type {
  ActiveBuff,
  DerivedStats,
  ItemInstance,
  MapDef,
  MapId,
  MonsterSpotDef,
  MonsterTemplate,
  NpcDef,
  ObstacleDef,
  Phase3ExtensionState,
  Phase4ExtensionState,
  PlayerSaveData,
  SkillDef,
} from '../types/game';
import { FloatingTextPool, ParticlePool, ProjectilePool } from './pools';
import { AdaptiveQualityController } from './quality';

export type MonsterEventTag =
  | { kind: 'golden'; hotspotId: string }
  | { kind: 'world_boss'; bossId: string }
  | { kind: 'bc_gate' | 'bc_bridge' | 'bc_courtyard' | 'bc_statue' }
  | { kind: 'ds_wave'; wave: number };

export interface MonsterEntity {
  id: number;
  templateId: string;
  template: MonsterTemplate;
  spot: MonsterSpotDef;
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  facing: number; // angle rad
  hp: number;
  maxHp: number;
  alive: boolean;
  respawnTimer: number;
  aiTimer: number;
  attackCooldown: number;
  hitFlash: number;
  deathAnim: number; // 0 = alive, 0..1 = collapsing/dissolving
  beamTimer: number; // >0 = Hydra / World Boss firing 3D laser beam!
  beamTargetX: number;
  beamTargetY: number;
  patrolX: number;
  patrolY: number;
  patrolWait: number;
  aggroed: boolean;
  sleeping: boolean;
  stuckTimer: number;
  lastCheckX: number;
  lastCheckY: number;
  unstuckAngle: number;
  unstuckTimer: number;
  animPhase: number;
  eventTag?: MonsterEventTag;
  noRespawn?: boolean;
  invulnerable?: boolean;
}

export interface GroundDropEntity {
  id: number;
  x: number;
  y: number;
  zen?: number;
  item?: ItemInstance;
  beamColor: string;
  beamStrength: number;
  label: string;
  age: number;
  maxAge: number;
}

export interface WorldCallbacks {
  onToast?: (msg: string, tone?: 'info' | 'gold' | 'green' | 'danger') => void;
  onNpcInteract?: (npc: NpcDef) => void;
  onMapChanged?: (map: MapDef) => void;
  onPlayerMutated?: () => void;
  onAnnouncement?: (ann: WorldEventAnnouncement) => void;
  onInstanceSettled?: (summary: InstanceRewardSummary) => void;
}

const MAX_GROUND_DROPS = 50;
const NEAR_AI_DIST_SQ = 420 * 420;
const SLEEP_AI_DIST_SQ = 920 * 920;

export class GameWorld {
  player: PlayerSaveData;
  derived: DerivedStats;
  map: MapDef;
  monsters: MonsterEntity[] = [];
  drops: GroundDropEntity[] = [];
  activeBuffs: ActiveBuff[] = [];
  skillCooldowns: Record<string, number> = {};

  readonly particles = new ParticlePool(300);
  readonly floatingTexts = new FloatingTextPool(40);
  readonly projectiles = new ProjectilePool(60);
  readonly quality: AdaptiveQualityController;
  readonly extensions = new ExtensionRegistry();
  readonly worldEvents: WorldEventManager;
  readonly phase4: Phase4ExtensionState;

  // Phase 3 Active Dungeon Instances
  bloodCastle: BloodCastleRunState | null = null;
  devilSquare: DevilSquareRunState | null = null;
  online: SupabaseOnlineService | null = null;
  // Phase 4 Active AI Party & Competitive Arenas
  aiParty: AiTeammateEntity[] = [];
  chaosCastle: ChaosCastleRunState | null = null;
  illusionTemple: IllusionTempleRunState | null = null;
  lastInstanceSummary: InstanceRewardSummary | null = null;

  // Player kinematic / combat state
  playerFacing = Math.PI * 0.5;
  playerAnimPhase = 0;
  playerMoving = false;
  playerAttackAnim = 0;
  playerHitFlash = 0;
  playerGlobalCd = 0;
  moveTarget: { x: number; y: number } | null = null;
  targetMonsterId: number | null = null;
  pendingNpcId: string | null = null;
  joystickVec: { x: number; y: number } = { x: 0, y: 0 };
  cameraX = 0;
  cameraY = 0;
  worldTime = 0;
  portalCooldown = 0;
  hpPotCooldown = 0;
  mpPotCooldown = 0;
  regenAccum = 0;
  autoPickedCount = 0;
  autoSoldCount = 0;
  autoSoldZen = 0;

  private nextMonsterId = 1;
  private nextDropId = 1;
  private saveManager?: ThrottledSaveManager;
  private callbacks: WorldCallbacks;
  private ambientTimer = 0;
  private eventCheckAccum = 0;
  private dailyResetCheckAccum = 0;
  private playerStuckTimer = 0;
  private playerLastCheckX = 0;
  private playerLastCheckY = 0;
  private playerUnstuckTimer = 0;
  private playerUnstuckAngle = 0;
  private playerUnstuckSide: 1 | -1 = 1;
  private playerUnstuckConsecutive = 0;
  private unreachableMonsterUntil = new Map<number, number>();
  private pendingManualDropId: number | null = null;

  constructor(
    player: PlayerSaveData,
    saveManager?: ThrottledSaveManager,
    callbacks: WorldCallbacks = {},
    quality?: AdaptiveQualityController,
    initialPhase3?: Phase3ExtensionState,
    initialPhase4?: Phase4ExtensionState
  ) {
    this.player = player;
    this.player.autoSettings = normalizeAutoSettings(this.player.autoSettings);
    this.saveManager = saveManager;
    this.callbacks = callbacks;
    this.quality = quality ?? new AdaptiveQualityController();
    this.worldEvents = new WorldEventManager(initialPhase3);
    ensureDailyQuestsCurrent(this.worldEvents.phase3, this.player.level);

    const defP4 = createDefaultPhase4State();
    this.phase4 = initialPhase4
      ? {
          ...defP4,
          ...initialPhase4,
          aiPartyMembers: Array.isArray(initialPhase4.aiPartyMembers)
            ? initialPhase4.aiPartyMembers.map((m) => ({ ...m }))
            : [],
          pkSim: {
            ...defP4.pkSim,
            ...(initialPhase4.pkSim ?? {}),
          },
          chatLog: Array.isArray(initialPhase4.chatLog) ? [...initialPhase4.chatLog] : [],
        }
      : defP4;
    if (this.phase4.guild) {
      ensureGuildQuestsCurrent(this.phase4.guild);
      this.phase4.guildContribution = this.phase4.guild.contribution;
    }

    this.saveManager?.setPhase3Provider(() => this.worldEvents.phase3);
    this.saveManager?.setPhase4Provider(() => this.phase4);
    this.map = getMapDef(player.mapId);
    this.derived = computeDerivedStats(this.player, this.activeBuffs);
    this.player.hp = Math.min(this.derived.maxHp, Math.max(1, this.player.hp));
    this.player.mp = Math.min(this.derived.maxMp, Math.max(0, this.player.mp));
    const safeStart = this.resolveObstacleCollisions(this.player.x, this.player.y, 16);
    this.player.x = safeStart.x;
    this.player.y = safeStart.y;
    this.playerLastCheckX = this.player.x;
    this.playerLastCheckY = this.player.y;
    const safeSpawn = this.resolveObstacleCollisions(this.player.x, this.player.y, 16);
    this.player.x = safeSpawn.x;
    this.player.y = safeSpawn.y;
    this.playerLastCheckX = this.player.x;
    this.playerLastCheckY = this.player.y;
    this.playerStuckTimer = 0;
    this.playerUnstuckTimer = 0;
    this.playerUnstuckConsecutive = 0;
    this.unreachableMonsterUntil.clear();
    this.pendingManualDropId = null;
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
    this.populateMapMonsters();
    this.syncEventMonstersForCurrentMap();
    this.syncAiParty(true);
  }

  recomputeStats(): void {
    this.derived = computeDerivedStats(this.player, this.activeBuffs);
    if (this.player.hp > this.derived.maxHp) this.player.hp = this.derived.maxHp;
    if (this.player.mp > this.derived.maxMp) this.player.mp = this.derived.maxMp;
  }

  markDirty(): void {
    this.saveManager?.markDirty();
    this.callbacks.onPlayerMutated?.();
  }

  flushSave(): void {
    this.saveManager?.flushNow(this.player);
    this.callbacks.onPlayerMutated?.();
  }

  getActiveSkillSlots(): string[] {
    const slots = [...this.player.skillBar];
    const wpnSkill = getEquippedWeaponSkillId(this.player);
    if (wpnSkill && !slots.includes(wpnSkill)) {
      if (slots.length < 5) slots.push(wpnSkill);
      else slots[4] = wpnSkill;
    }
    return slots.slice(0, 5);
  }

  private populateMapMonsters(): void {
    this.monsters = [];
    this.drops = [];
    this.projectiles.clear();
    this.particles.clear();
    this.floatingTexts.clear();

    for (const spot of this.map.spots) {
      for (let i = 0; i < spot.count; i++) {
        // Ensure boss spots spawn 1 boss + guards
        let tplId: string;
        if (spot.isBossSpot && i === 0) {
          tplId = spot.monsterIds[spot.monsterIds.length - 1];
        } else {
          tplId = spot.monsterIds[i % spot.monsterIds.length];
        }
        const tpl = getMonsterTemplate(tplId);
        const angle = (i / Math.max(1, spot.count)) * Math.PI * 2 + (i % 3) * 0.4;
        const dist = spot.isBossSpot && i === 0 ? 12 : 35 + ((i * 53) % Math.max(40, spot.radius - 30));
        const rawHx = Math.max(90, Math.min(this.map.width - 90, spot.x + Math.cos(angle) * dist));
        const rawHy = Math.max(90, Math.min(this.map.height - 90, spot.y + Math.sin(angle) * dist));
        const safeHome = this.resolveObstacleCollisions(rawHx, rawHy, tpl.radius);
        const hx = safeHome.x;
        const hy = safeHome.y;

        this.monsters.push({
          id: this.nextMonsterId++,
          templateId: tplId,
          template: tpl,
          spot,
          x: hx,
          y: hy,
          homeX: hx,
          homeY: hy,
          vx: 0,
          vy: 0,
          facing: angle,
          hp: tpl.maxHp,
          maxHp: tpl.maxHp,
          alive: true,
          respawnTimer: 0,
          aiTimer: Math.random() * 0.12,
          attackCooldown: 0.4 + Math.random() * 0.6,
          hitFlash: 0,
          deathAnim: 0,
          beamTimer: 0,
          beamTargetX: hx,
          beamTargetY: hy,
          patrolX: hx,
          patrolY: hy,
          patrolWait: 1 + Math.random() * 2,
          aggroed: false,
          sleeping: false,
          stuckTimer: 0,
          lastCheckX: hx,
          lastCheckY: hy,
          unstuckAngle: 0,
          unstuckTimer: 0,
          animPhase: Math.random() * Math.PI * 2,
        });
      }
    }
  }

  canEnterMap(
    targetMapId: MapId,
    viaWarp: boolean
  ): { ok: boolean; reason?: string; cost: number } {
    const target = MAPS[targetMapId];
    if (!target) return { ok: false, reason: '未知地圖', cost: 0 };
    if (target.requiresWings && !canFlyToIcarus(this.player)) {
      return { ok: false, reason: '進入「天空之城」必須裝備翅膀或恐龍獸！', cost: 0 };
    }
    const reqLv = viaWarp ? target.warpReqLevel : target.walkReqLevel;
    if (this.player.level < reqLv) {
      return {
        ok: false,
        reason: `${viaWarp ? '傳送' : '步行'}進入「${target.name}」需達 Lv.${reqLv}（目前 Lv.${this.player.level}）`,
        cost: target.warpCost,
      };
    }
    const cost = viaWarp ? target.warpCost : 0;
    if (viaWarp && this.player.zen < cost) {
      return {
        ok: false,
        reason: `傳送費用不足（需 ${cost.toLocaleString()} Zen）`,
        cost,
      };
    }
    return { ok: true, cost };
  }

  changeMap(
    targetMapId: MapId,
    options: { viaWarp?: boolean; x?: number; y?: number; bypassChecks?: boolean } = {}
  ): { ok: boolean; reason?: string } {
    const viaWarp = Boolean(options.viaWarp);
    if (!options.bypassChecks) {
      const check = this.canEnterMap(targetMapId, viaWarp);
      if (!check.ok) {
        this.callbacks.onToast?.(check.reason ?? '無法切換地圖', 'danger');
        return { ok: false, reason: check.reason };
      }
      if (viaWarp && check.cost > 0) {
        this.player.zen -= check.cost;
      }
    }

    const prevMapId = this.player.mapId;
    this.map = getMapDef(targetMapId);
    this.player.mapId = targetMapId;
    this.player.x = options.x ?? this.map.spawnX;
    this.player.y = options.y ?? this.map.spawnY;
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
    this.moveTarget = null;
    this.targetMonsterId = null;
    this.pendingNpcId = null;
    this.portalCooldown = 1.6;
    if (targetMapId !== 'blood_castle') this.bloodCastle = null;
    if (targetMapId !== 'devil_square') this.devilSquare = null;
    if (targetMapId !== 'chaos_castle') this.chaosCastle = null;
    if (targetMapId !== 'illusion_temple') this.illusionTemple = null;
    this.populateMapMonsters();
    this.syncEventMonstersForCurrentMap();
    this.syncAiParty(true);

    // Arrival golden ring VFX
    this.particles.spawn(
      'ring',
      this.player.x,
      this.player.y,
      0,
      0,
      14,
      86,
      0.65,
      '#38bdf8',
      '#fde047'
    );

    this.extensions.emitMapChanged(prevMapId, targetMapId, {
      player: this.player,
      mapId: targetMapId,
      timestamp: Date.now(),
    });

    this.saveManager?.flushNow(this.player);
    this.callbacks.onMapChanged?.(this.map);
    this.callbacks.onPlayerMutated?.();
    this.callbacks.onToast?.(`已抵達【${this.map.name}】${this.map.subtitle}`, 'gold');
    return { ok: true };
  }

  // ============================================================================
  // Phase 3: Golden Invasion, World Bosses, Blood Castle & Devil Square
  // ============================================================================

  isInInstance(): boolean {
    return isEphemeralInstanceMap(this.map.id);
  }

  private spawnDynamicMonster(
    templateId: string,
    x: number,
    y: number,
    options: {
      eventTag?: MonsterEventTag;
      statScale?: number;
      levelOverride?: number;
      noRespawn?: boolean;
      invulnerable?: boolean;
      spotRadius?: number;
      aggroed?: boolean;
    } = {}
  ): MonsterEntity {
    const baseTpl = getMonsterTemplate(templateId);
    const scale = options.statScale ?? 1;
    const tpl: MonsterTemplate =
      scale === 1 && options.levelOverride === undefined
        ? baseTpl
        : {
            ...baseTpl,
            level: options.levelOverride ?? baseTpl.level,
            maxHp: Math.max(10, Math.round(baseTpl.maxHp * scale)),
            atkMin: Math.round(baseTpl.atkMin * Math.pow(scale, 0.72)),
            atkMax: Math.round(baseTpl.atkMax * Math.pow(scale, 0.72)),
            defense: Math.round(baseTpl.defense * Math.pow(scale, 0.7)),
            exp: Math.round(baseTpl.exp * scale),
            zenMin: Math.round(baseTpl.zenMin * scale),
            zenMax: Math.round(baseTpl.zenMax * scale),
          };

    const spot: MonsterSpotDef = {
      id: `dyn_${this.nextMonsterId}`,
      name: tpl.name,
      x,
      y,
      radius: options.spotRadius ?? 220,
      monsterIds: [templateId],
      count: 1,
      isBossSpot: tpl.isBoss,
    };

    const entity: MonsterEntity = {
      id: this.nextMonsterId++,
      templateId,
      template: tpl,
      spot,
      x,
      y,
      homeX: x,
      homeY: y,
      vx: 0,
      vy: 0,
      facing: Math.PI * 0.5,
      hp: tpl.maxHp,
      maxHp: tpl.maxHp,
      alive: true,
      respawnTimer: 0,
      aiTimer: 0.04,
      attackCooldown: 0.5,
      hitFlash: 0,
      deathAnim: 0,
      beamTimer: 0,
      beamTargetX: x,
      beamTargetY: y,
      patrolX: x,
      patrolY: y,
      patrolWait: 1.5,
      aggroed: Boolean(options.aggroed),
      sleeping: false,
      stuckTimer: 0,
      lastCheckX: x,
      lastCheckY: y,
      unstuckAngle: 0,
      unstuckTimer: 0,
      animPhase: Math.random() * Math.PI * 2,
      eventTag: options.eventTag,
      noRespawn: options.noRespawn ?? true,
      invulnerable: options.invulnerable ?? false,
    };
    this.monsters.push(entity);
    return entity;
  }

  /** Syncs active Golden Monsters & World Bosses into the current open-world map */
  syncEventMonstersForCurrentMap(): void {
    if (this.isInInstance()) return;

    // 1. Remove expired Golden Monsters if invasion ended
    if (!this.worldEvents.goldenInvasionActive) {
      for (let i = this.monsters.length - 1; i >= 0; i--) {
        if (this.monsters[i].eventTag?.kind === 'golden') {
          this.monsters.splice(i, 1);
        }
      }
    } else {
      const activeGolden = this.worldEvents.getActiveGoldenForMap(this.map.id);
      for (const hs of activeGolden) {
        const exists = this.monsters.some(
          (m) =>
            m.alive &&
            m.eventTag?.kind === 'golden' &&
            m.eventTag.hotspotId === hs.blueprint.id
        );
        if (!exists) {
          this.spawnDynamicMonster(hs.blueprint.templateId, hs.blueprint.x, hs.blueprint.y, {
            eventTag: { kind: 'golden', hotspotId: hs.blueprint.id },
            noRespawn: true,
            spotRadius: 190,
          });
          this.particles.spawn(
            'pillar',
            hs.blueprint.x,
            hs.blueprint.y,
            0,
            0,
            34,
            66,
            1.1,
            '#facc15',
            '#ffffff'
          );
        }
      }
    }

    // 2. Spawn active World Bosses for current map
    const activeBosses = this.worldEvents.getActiveWorldBossesForMap(this.map.id);
    for (const bp of activeBosses) {
      const exists = this.monsters.some(
        (m) =>
          m.alive &&
          m.eventTag?.kind === 'world_boss' &&
          m.eventTag.bossId === bp.id
      );
      if (!exists) {
        this.spawnDynamicMonster(bp.templateId, bp.x, bp.y, {
          eventTag: { kind: 'world_boss', bossId: bp.id },
          noRespawn: true,
          spotRadius: 240,
        });
        this.particles.spawn('pillar', bp.x, bp.y, 0, 0, 44, 82, 1.3, '#ef4444', '#fde047');
        this.particles.spawn('ring', bp.x, bp.y, 0, 0, 20, 140, 0.9, '#ef4444', '#facc15');
      }
    }
  }

  triggerGoldenInvasionNow(): WorldEventAnnouncement {
    const ann = this.worldEvents.triggerGoldenInvasion(Date.now());
    this.syncEventMonstersForCurrentMap();
    this.callbacks.onAnnouncement?.(ann);
    this.markDirty();
    return ann;
  }

  triggerWorldBossNow(bossId: string): WorldEventAnnouncement | null {
    const ann = this.worldEvents.triggerWorldBoss(bossId, Date.now());
    if (!ann) return null;
    this.syncEventMonstersForCurrentMap();
    this.callbacks.onAnnouncement?.(ann);
    this.markDirty();
    return ann;
  }

  navigateToHotspot(
    mapId: MapId,
    x: number,
    y: number,
    bypassChecks: boolean = false
  ): { ok: boolean; reason?: string } {
    if (this.map.id !== mapId) {
      const res = this.changeMap(mapId, {
        viaWarp: true,
        bypassChecks,
        x: Math.max(120, Math.min(MAPS[mapId].width - 120, x - 90)),
        y: Math.max(120, Math.min(MAPS[mapId].height - 120, y + 90)),
      });
      if (!res.ok) return res;
    }
    this.setMoveTarget(x, y);
    return { ok: true };
  }

  enterBloodCastle(
    tier: 1 | 2 | 3 | 4 | 5 = 1,
    options: { bypassTicket?: boolean } = {}
  ): { ok: boolean; reason?: string } {
    if (this.isInInstance()) {
      return { ok: false, reason: '目前已在活動副本中！' };
    }
    if (!options.bypassTicket) {
      const check = checkAndConsumeDungeonTicket(this.player, 'blood_castle', tier, true);
      if (!check.ok) {
        this.callbacks.onToast?.(check.reason ?? '無法進入血色城堡', 'danger');
        return { ok: false, reason: check.reason };
      }
    }

    const retMap = this.map.id;
    const retX = this.player.x;
    const retY = this.player.y;
    const run = createBloodCastleRun(tier, retMap, retX, retY);

    this.changeMap('blood_castle', { bypassChecks: true });
    this.bloodCastle = run;
    this.devilSquare = null;

    // Stage 1 setup: Giant 3D Castle Gate + Bridge Undead Vanguard + Sealed Crystal Statue
    this.spawnDynamicMonster('bc_castle_gate', 600, 1020, {
      eventTag: { kind: 'bc_gate' },
      statScale: run.spec.statScale,
      levelOverride: run.spec.monsterLevel,
      noRespawn: true,
    });

    const bridgeCoords: Array<[number, number, string]> = [
      [535, 1340, 'bc_skeleton_knight'],
      [665, 1335, 'bc_skeleton_knight'],
      [545, 1255, 'bc_magic_skeleton'],
      [655, 1250, 'bc_magic_skeleton'],
      [535, 1175, 'bc_skeleton_knight'],
      [665, 1170, 'bc_skeleton_knight'],
      [560, 1105, 'bc_magic_skeleton'],
      [640, 1100, 'bc_magic_skeleton'],
    ];
    for (const [bx, by, tplId] of bridgeCoords) {
      this.spawnDynamicMonster(tplId, bx, by, {
        eventTag: { kind: 'bc_bridge' },
        statScale: run.spec.statScale,
        levelOverride: run.spec.monsterLevel,
        noRespawn: true,
        spotRadius: 160,
      });
    }

    // Crystal Statue sits at north sanctuary, sealed until Stage 3!
    this.spawnDynamicMonster('bc_crystal_statue', 600, 420, {
      eventTag: { kind: 'bc_statue' },
      statScale: run.spec.statScale,
      levelOverride: run.spec.monsterLevel + 4,
      noRespawn: true,
      invulnerable: true,
    });

    this.callbacks.onAnnouncement?.({
      kind: 'dungeon',
      title: `🏰 已進入【${run.spec.label}】`,
      body: '目標鏈：1.破血色城門 → 2.清城內魔物 → 3.碎水晶雕像 → 4.交回大天使武器！',
      mapId: 'blood_castle',
    });
    this.markDirty();
    return { ok: true };
  }

  private spawnBloodCastleCourtyardWave(): void {
    if (!this.bloodCastle) return;
    const count = this.bloodCastle.courtyardTarget;
    const cols = 4;
    const rows = Math.max(1, Math.ceil(count / cols));
    for (let i = 0; i < count; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cx = 465 + col * 90 + (row % 2) * 14;
      const cy = 895 - (row / Math.max(1, rows - 1)) * 340;
      const tplId = i % 2 === 0 ? 'bc_skeleton_knight' : 'bc_magic_skeleton';
      this.spawnDynamicMonster(tplId, cx, cy, {
        eventTag: { kind: 'bc_courtyard' },
        statScale: this.bloodCastle.spec.statScale * 1.12,
        levelOverride: this.bloodCastle.spec.monsterLevel + 2,
        noRespawn: true,
        spotRadius: 210,
        aggroed: true,
      });
      this.particles.spawn('ring', cx, cy, 0, 0, 10, 46, 0.5, '#f43f5e', '#fde047');
    }
  }

  private spawnBloodCastleStatueGuards(): void {
    if (!this.bloodCastle) return;
    const guardCoords: Array<[number, number, string]> = [
      [520, 465, 'bc_skeleton_knight'],
      [680, 465, 'bc_skeleton_knight'],
      [535, 385, 'bc_magic_skeleton'],
      [665, 385, 'bc_magic_skeleton'],
    ];
    for (const [gx, gy, tplId] of guardCoords) {
      this.spawnDynamicMonster(tplId, gx, gy, {
        eventTag: { kind: 'bc_bridge' },
        statScale: this.bloodCastle.spec.statScale * 1.25,
        levelOverride: this.bloodCastle.spec.monsterLevel + 4,
        noRespawn: true,
        spotRadius: 220,
        aggroed: true,
      });
      this.particles.spawn('ring', gx, gy, 0, 0, 12, 50, 0.55, '#38bdf8', '#fde047');
    }
  }

  deliverBloodCastleWeapon(): boolean {
    if (!this.bloodCastle || this.bloodCastle.settled) return false;
    if (this.bloodCastle.stage !== 'deliver_weapon' || !this.bloodCastle.hasArchangelWeapon) {
      this.callbacks.onToast?.('請先擊碎水晶雕像並拾取【大天使聖潔武器】！', 'info');
      return false;
    }

    const summary = settleBloodCastleRun(
      this.bloodCastle,
      this.player,
      this.worldEvents.phase3,
      true
    );
    this.lastInstanceSummary = summary;
    if (summary.levelsGained > 0) {
      this.recomputeStats();
      this.player.hp = this.derived.maxHp;
      this.player.mp = this.derived.maxMp;
    }

    // Daily Quest 'event' progress!
    const newlyDone = recordDailyQuestProgress(
      this.worldEvents.phase3,
      'event',
      1,
      this.player.level
    );
    for (const q of newlyDone) {
      this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
    }

    this.particles.spawn('pillar', this.player.x, this.player.y, 0, 0, 48, 86, 1.3, '#fde047', '#ffffff');
    const retMap = this.bloodCastle.returnMapId;
    const retX = this.bloodCastle.returnX;
    const retY = this.bloodCastle.returnY;
    this.bloodCastle = null;
    this.changeMap(retMap, { bypassChecks: true, x: retX, y: retY });
    this.syncOnlineScore(true);
    this.callbacks.onInstanceSettled?.(summary);
    this.callbacks.onToast?.(summary.title, 'gold');
    return true;
  }

  enterDevilSquare(
    tier: 1 | 2 | 3 | 4 | 5 = 1,
    options: { bypassTicket?: boolean } = {}
  ): { ok: boolean; reason?: string } {
    if (this.isInInstance()) {
      return { ok: false, reason: '目前已在活動副本中！' };
    }
    if (!options.bypassTicket) {
      const check = checkAndConsumeDungeonTicket(this.player, 'devil_square', tier, true);
      if (!check.ok) {
        this.callbacks.onToast?.(check.reason ?? '無法進入惡魔廣場', 'danger');
        return { ok: false, reason: check.reason };
      }
    }

    const retMap = this.map.id;
    const retX = this.player.x;
    const retY = this.player.y;
    const run = createDevilSquareRun(tier, retMap, retX, retY);

    this.changeMap('devil_square', { bypassChecks: true });
    this.devilSquare = run;
    this.bloodCastle = null;

    this.spawnDevilSquareWave(1);
    this.callbacks.onAnnouncement?.({
      kind: 'dungeon',
      title: `🔥 已進入【${run.spec.label} · 無限波次】`,
      body: '不設波數上限！清光即刷下一波，波數越高怪物越強、經驗／金幣／寶石與寶盒獎勵倍率越高！',
      mapId: 'devil_square',
    });
    this.markDirty();
    return { ok: true };
  }

  spawnDevilSquareWave(wave: number): void {
    if (!this.devilSquare) return;
    const scaling = getDevilSquareWaveScaling(this.devilSquare.spec, wave);
    const count = scaling.monsterCount;

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + wave * 0.4;
      const dist = i === 0 && scaling.hasBoss ? 110 : 210 + (i % 3) * 70;
      const sx = 700 + Math.cos(a) * dist;
      const sy = 700 + Math.sin(a) * dist;
      const tplId =
        scaling.hasBoss && i === 0
          ? 'ds_overlord'
          : wave >= 3 || i % 2 === 1
            ? 'ds_reaper'
            : 'ds_vanguard';
      this.spawnDynamicMonster(tplId, sx, sy, {
        eventTag: { kind: 'ds_wave', wave },
        statScale: scaling.statScale,
        levelOverride: scaling.monsterLevel,
        noRespawn: true,
        spotRadius: 420,
        aggroed: true,
      });
      this.particles.spawn('ring', sx, sy, 0, 0, 12, 54, 0.55, '#c084fc', '#ef4444');
    }

    this.callbacks.onToast?.(
      scaling.hasBoss
        ? `👹 第 ${wave} 波【惡魔領主降臨】：強度 ×${scaling.statScale.toFixed(2)}｜獎勵 ×${scaling.waveRewardMultiplier.toFixed(2)}`
        : `🔥 惡魔廣場第 ${wave} 波湧入（強度 ×${scaling.statScale.toFixed(2)}｜獎勵 ×${scaling.waveRewardMultiplier.toFixed(2)}）！`,
      scaling.hasBoss ? 'danger' : 'gold'
    );
  }

  syncOnlineScore(force = false): void {
    if (!this.online) return;
    void this.online.syncScore(
      this.player,
      this.derived,
      this.worldEvents.phase3,
      this.map.id,
      force
    );
  }

  finishDevilSquareNow(): InstanceRewardSummary | null {
    if (!this.devilSquare || this.devilSquare.settled) return null;
    const run = this.devilSquare;
    const classLabel = getClassDisplayName(this.player.classId, this.player.jobTier);
    const summary = settleDevilSquareRun(
      run,
      this.player,
      classLabel,
      this.worldEvents.phase3
    );
    this.lastInstanceSummary = summary;
    if (summary.levelsGained > 0) {
      this.recomputeStats();
      this.player.hp = this.derived.maxHp;
      this.player.mp = this.derived.maxMp;
    }

    const newlyDone = recordDailyQuestProgress(
      this.worldEvents.phase3,
      'event',
      1,
      this.player.level
    );
    for (const q of newlyDone) {
      this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
    }

    const retMap = run.returnMapId;
    const retX = run.returnX;
    const retY = run.returnY;
    this.devilSquare = null;
    this.changeMap(retMap, { bypassChecks: true, x: retX, y: retY });
    this.syncOnlineScore(true);
    this.callbacks.onInstanceSettled?.(summary);
    return summary;
  }

  exitInstance(): void {
    if (this.chaosCastle && !this.chaosCastle.settled) {
      this.finishChaosCastleNow(false);
      return;
    }
    if (this.illusionTemple && !this.illusionTemple.settled) {
      this.finishIllusionTempleNow();
      return;
    }
    if (this.devilSquare && !this.devilSquare.settled) {
      this.finishDevilSquareNow();
      return;
    }
    if (this.bloodCastle) {
      const retMap = this.bloodCastle.returnMapId;
      const retX = this.bloodCastle.returnX;
      const retY = this.bloodCastle.returnY;
      settleBloodCastleRun(this.bloodCastle, this.player, this.worldEvents.phase3, false);
      this.bloodCastle = null;
      this.changeMap(retMap, { bypassChecks: true, x: retX, y: retY });
      this.callbacks.onToast?.('已離開血色城堡，返回開放世界。', 'info');
    }
  }

  // ============================================================================
  // Phase 4: AI 5-Man Party (Local Simulated), Chaos Castle & Illusion Temple
  // ============================================================================

  getPartyExpBonus(): PartyExpBonusBreakdown {
    return computePartyExpBonus(this.player.classId, this.phase4.aiPartyMembers);
  }

  syncAiParty(reposition = false): void {
    if (this.map.id === 'chaos_castle' || this.map.id === 'illusion_temple') {
      this.aiParty = [];
      return;
    }
    this.aiParty = syncAiTeammateEntities(
      reposition ? [] : this.aiParty,
      this.phase4.aiPartyMembers,
      this.player.x,
      this.player.y,
      this.player.level,
      this.derived.maxHp
    );
  }

  recruitAiMember(candidateId: string): { ok: boolean; message: string } {
    const res = recruitAiTeammate(this.phase4, candidateId, this.player.level);
    if (res.ok) {
      this.syncAiParty(false);
      this.markDirty();
      this.saveManager?.flushNow(this.player);
    }
    this.callbacks.onToast?.(res.message, res.ok ? 'gold' : 'danger');
    return res;
  }

  dismissAiMember(memberId: string): { ok: boolean; message: string } {
    const res = dismissAiTeammate(this.phase4, memberId);
    if (res.ok) {
      this.syncAiParty(false);
      this.markDirty();
      this.saveManager?.flushNow(this.player);
    }
    this.callbacks.onToast?.(res.message, res.ok ? 'info' : 'danger');
    return res;
  }

  autoFillAiParty(): { addedCount: number; message: string } {
    const res = autoFillFiveClassParty(
      this.phase4,
      this.player.classId,
      this.player.level
    );
    this.syncAiParty(false);
    this.markDirty();
    this.saveManager?.flushNow(this.player);
    this.callbacks.onToast?.(res.message, 'gold');
    return res;
  }

  private applyPartyBuffToPlayer(
    type: ActiveBuff['type'],
    value: number,
    duration: number,
    sourceName: string,
    color: string
  ): void {
    const existing = this.activeBuffs.find((b) => b.type === type);
    if (existing) {
      existing.value = Math.max(existing.value, value);
      existing.remaining = duration;
      existing.duration = duration;
      existing.sourceName = sourceName;
    } else {
      this.activeBuffs.push({ type, value, remaining: duration, duration, sourceName });
    }
    this.recomputeStats();
    const budget = this.quality.getProfile().particleBudgetRatio;
    this.particles.spawn('ring', this.player.x, this.player.y, 0, 0, 12, 62, 0.55, color, '#ffffff', 0, 0, budget);
    this.floatingTexts.spawn(this.player.x, this.player.y - 48, `${sourceName}!`, 'heal');
  }

  private updateAiParty(dt: number): void {
    if (this.aiParty.length === 0) return;
    const budget = this.quality.getProfile().particleBudgetRatio;

    for (let i = 0; i < this.aiParty.length; i++) {
      const mate = this.aiParty[i];
      if (mate.attackAnim > 0) mate.attackAnim = Math.max(0, mate.attackAnim - dt);
      if (mate.hitFlash > 0) mate.hitFlash = Math.max(0, mate.hitFlash - dt);
      if (mate.skillCd > 0) mate.skillCd = Math.max(0, mate.skillCd - dt);
      if (mate.buffCd > 0) mate.buffCd = Math.max(0, mate.buffCd - dt);
      if (mate.healCd > 0) mate.healCd = Math.max(0, mate.healCd - dt);

      // 1. Fairy Elf AI Teammate Support: 治療之光 + 攻擊之光 + 防禦之光!
      if (mate.classId === 'fe') {
        if (mate.healCd <= 0 && this.player.hp < this.derived.maxHp * 0.86) {
          mate.healCd = 4.2;
          mate.attackAnim = 0.25;
          const heal = Math.max(35, Math.round(this.derived.maxHp * 0.24));
          this.player.hp = Math.min(this.derived.maxHp, this.player.hp + heal);
          this.particles.spawn('pillar', this.player.x, this.player.y, 0, 0, 28, 48, 0.65, '#4ade80', '#ffffff', 0, 0, budget);
          this.floatingTexts.spawn(this.player.x, this.player.y - 44, `+${heal} 治療之光`, 'heal');
        }
        if (mate.buffCd <= 0) {
          mate.buffCd = 14;
          const hasAtk = this.activeBuffs.some((b) => b.type === 'atk' && b.remaining > 10);
          const hasDef = this.activeBuffs.some((b) => b.type === 'def' && b.remaining > 10);
          if (!hasAtk && mate.supportSkills.includes('elf_atk_buff')) {
            mate.attackAnim = 0.24;
            this.applyPartyBuffToPlayer(
              'atk',
              Math.round(18 + this.player.level * 1.4),
              45,
              'AI弓手・攻擊之光',
              '#f97316'
            );
          } else if (!hasDef && mate.supportSkills.includes('elf_def_buff')) {
            mate.attackAnim = 0.24;
            this.applyPartyBuffToPlayer(
              'def',
              Math.round(16 + this.player.level * 1.2),
              45,
              'AI弓手・防禦之光',
              '#38bdf8'
            );
          }
        }
      } else if (mate.buffCd <= 0 && mate.supportSkills.length > 0) {
        mate.buffCd = 24;
        if (mate.classId === 'dl' && !this.activeBuffs.some((b) => b.type === 'crit' && b.remaining > 8)) {
          this.applyPartyBuffToPlayer('crit', 0.14, 40, 'AI聖導・致命聖印', '#fbbf24');
        } else if (mate.classId === 'dk' && !this.activeBuffs.some((b) => b.type === 'life' && b.remaining > 8)) {
          this.applyPartyBuffToPlayer('life', 0.22, 40, 'AI劍士・生命之光', '#ef4444');
        }
      }

      // 2. Teleport back if separated too far
      const distPlayer = Math.hypot(mate.x - this.player.x, mate.y - this.player.y);
      const formAngle = this.playerFacing + Math.PI + ((i - (this.aiParty.length - 1) * 0.5) * 0.78);
      const formX = this.player.x + Math.cos(formAngle) * 76;
      const formY = this.player.y + Math.sin(formAngle) * 76;
      if (distPlayer > 440) {
        mate.x = formX;
        mate.y = formY;
      }

      // 3. Acquire nearby combat target (prefer player's target or nearest monster within 320px of player)
      let target: MonsterEntity | null = null;
      if (this.targetMonsterId !== null) {
        const pt = this.monsters.find((m) => m.id === this.targetMonsterId && m.alive && !m.invulnerable);
        if (pt && Math.hypot(pt.x - this.player.x, pt.y - this.player.y) < 380) {
          target = pt;
        }
      }
      if (!target) {
        target = this.findNearestAliveMonster(this.player.x, this.player.y, 310);
      }

      const skill = getSkillDef(mate.signatureSkillId);
      const desiredRange = Math.max(64, Math.min(220, skill.range - 12));
      const moveSpeed = Math.max(155, this.derived.moveSpeed * 0.96);

      if (target) {
        const dx = target.x - mate.x;
        const dy = target.y - mate.y;
        const dist = Math.hypot(dx, dy);
        mate.facing = Math.atan2(dy, dx);
        if (dist > desiredRange + target.template.radius) {
          const next = this.moveWithSlide(
            mate.x,
            mate.y,
            (dx / Math.max(1, dist)) * moveSpeed * dt,
            (dy / Math.max(1, dist)) * moveSpeed * dt,
            14
          );
          mate.x = next.x;
          mate.y = next.y;
          mate.moving = true;
          mate.animPhase += dt * 10;
        } else {
          mate.moving = false;
          mate.animPhase += dt * 2.6;
          if (mate.skillCd <= 0) {
            mate.skillCd = Math.max(1.0, skill.cooldown * 1.15);
            mate.attackAnim = 0.28;
            this.spawnActorSkillVfx(mate.x, mate.y, target.x, target.y, mate.facing, skill);

            // Deal real damage scaled to player's power (~42% of player hit so player stays star hero!)
            const baseHit = Math.max(
              10,
              Math.round(
                ((this.derived.physAtkMax + this.derived.magicAtkMax) * 0.26 + this.player.level * 2.2) *
                  skill.dmgMultiplier
              )
            );
            const rSq = Math.max(68, skill.aoeRadius) ** 2;
            for (const m of this.monsters) {
              if (!m.alive || m.invulnerable) continue;
              const mdx = m.x - target.x;
              const mdy = m.y - target.y;
              if (m.id === target.id || mdx * mdx + mdy * mdy <= rSq) {
                const aiLvDiff = m.template.level - this.player.level;
                const aiLvMult = aiLvDiff <= 4 ? 1 : Math.max(0.2, 1 - (aiLvDiff - 4) * 0.06);
                const dmg = Math.max(5, Math.round((baseHit - m.template.defense * 0.35) * aiLvMult));
                m.hp -= dmg;
                m.hitFlash = 0.14;
                m.aggroed = true;
                this.floatingTexts.spawn(m.x, m.y - m.template.radius - 10, `${dmg}`, 'normal');
                if (m.hp <= 0) {
                  this.handleMonsterDeath(m);
                }
                if (skill.aoeRadius <= 0) break;
              }
            }
          }
        }
      } else {
        // Follow player smoothly in formation
        const dx = formX - mate.x;
        const dy = formY - mate.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 18) {
          const next = this.moveWithSlide(
            mate.x,
            mate.y,
            (dx / dist) * moveSpeed * dt,
            (dy / dist) * moveSpeed * dt,
            14
          );
          mate.x = next.x;
          mate.y = next.y;
          mate.facing = Math.atan2(dy, dx);
          mate.moving = true;
          mate.animPhase += dt * 10;
        } else {
          mate.moving = false;
          mate.animPhase += dt * 2.4;
        }
      }
    }
  }

  enterChaosCastle(): { ok: boolean; reason?: string } {
    if (this.isInInstance()) {
      return { ok: false, reason: '目前已在活動副本中！' };
    }
    const retMap = this.map.id;
    const retX = this.player.x;
    const retY = this.player.y;
    const run = createChaosCastleRun(
      this.player.level,
      this.derived.maxHp,
      retMap,
      retX,
      retY
    );

    this.changeMap('chaos_castle', { bypassChecks: true });
    this.chaosCastle = run;
    this.illusionTemple = null;
    this.bloodCastle = null;
    this.devilSquare = null;
    this.aiParty = [];
    this.player.hp = this.derived.maxHp;
    this.player.mp = this.derived.maxMp;

    // Spawn 6 Chaos Castle arena monsters around the outer/mid platform!
    const statScale = Math.max(0.8, 1 + (this.player.level - 1) * 0.09);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.35;
      const r = i % 2 === 0 ? 330 : 230;
      const mx = Math.round(CHAOS_CASTLE_CENTER_X + Math.cos(a) * r);
      const my = Math.round(CHAOS_CASTLE_CENTER_Y + Math.sin(a) * r);
      this.spawnDynamicMonster(i % 2 === 0 ? 'cc_guard' : 'cc_mage', mx, my, {
        statScale,
        levelOverride: Math.max(10, this.player.level),
        noRespawn: true,
        spotRadius: 340,
        aggroed: true,
      });
    }

    this.callbacks.onAnnouncement?.({
      kind: 'dungeon',
      title: '💀【本機模擬】已進入混沌城堡（Chaos Castle）',
      body: '高台多方混戰開始！隨倒數外圈地板發光警示後崩落縮圈，請向中心收縮並成為最後生還者！',
      mapId: 'chaos_castle',
    });
    this.markDirty();
    return { ok: true };
  }

  finishChaosCastleNow(forceVictory?: boolean): InstanceRewardSummary | null {
    if (!this.chaosCastle || this.chaosCastle.settled) return null;
    const run = this.chaosCastle;
    const aliveMonsters = this.monsters.filter((m) => m.alive).length;
    const aliveAi = run.aiFighters.filter((a) => a.alive).length;
    const victory =
      forceVictory !== undefined
        ? forceVictory
        : !run.playerEliminated && aliveMonsters === 0 && aliveAi === 0;

    const summary = settleChaosCastleRun(
      run,
      this.player,
      this.phase4,
      aliveMonsters,
      victory
    );
    this.lastInstanceSummary = summary;
    this.recomputeStats();
    this.player.hp = this.derived.maxHp;
    this.player.mp = this.derived.maxMp;

    recordDailyQuestProgress(this.worldEvents.phase3, 'event', 1, this.player.level);
    recordGuildQuestProgress(this.phase4, 'arena', 1);

    const retMap = run.returnMapId;
    const retX = run.returnX;
    const retY = run.returnY;
    this.chaosCastle = null;
    this.changeMap(retMap, { bypassChecks: true, x: retX, y: retY });
    this.callbacks.onInstanceSettled?.(summary);
    this.callbacks.onToast?.(summary.title, victory ? 'gold' : 'info');
    return summary;
  }

  private updateChaosCastle(dt: number): void {
    const run = this.chaosCastle;
    if (!run || run.settled) return;
    const budget = this.quality.getProfile().particleBudgetRatio;

    const ev = tickChaosCastleFloor(run, dt, this.player.x, this.player.y);

    if (ev.warningStartedRing !== null) {
      this.callbacks.onAnnouncement?.({
        kind: 'world_boss',
        title: `⚠️【本機模擬】混沌城堡第 ${ev.warningStartedRing + 1} 圈地板發光警示！`,
        body: '6 秒後外圈石板即將崩塌墜落深淵，請立即往高台中心撤離！',
        mapId: 'chaos_castle',
      });
      this.callbacks.onToast?.(`⚠️ 第 ${ev.warningStartedRing + 1} 圈外緣地板即將崩落！快向中心收縮！`, 'danger');
    }

    if (ev.collapsedRing !== null) {
      this.particles.spawn('ring', CHAOS_CASTLE_CENTER_X, CHAOS_CASTLE_CENTER_Y, 0, 0, run.safeRadius, run.safeRadius + 90, 0.85, '#ef4444', '#fde047', 0, 0, budget);
      this.callbacks.onToast?.(`💥 第 ${ev.collapsedRing + 1} 圈地板崩塌墜落！安全半徑縮小！`, 'gold');

      // Eliminate any monster caught outside collapsed safe ring!
      for (const m of this.monsters) {
        if (!m.alive) continue;
        if (!isPointInsideChaosPlatform(m.x, m.y, run.safeRadius + 6)) {
          m.alive = false;
          m.hp = 0;
          m.deathAnim = 0.01;
          this.floatingTexts.spawn(m.x, m.y - 28, '墜落淘汰！', 'crit');
        }
      }
    }

    for (const fallenId of ev.fallenAiIds) {
      const f = run.aiFighters.find((a) => a.id === fallenId);
      if (f) {
        this.floatingTexts.spawn(f.x, f.y - 28, `${f.name.split(' ')[0]} 墜落！`, 'crit');
      }
    }

    // Player outside collapsed platform -> rapid abyss knock-out damage!
    if (ev.playerOutsideSafeZone) {
      run.playerAbyssTickAccum += dt;
      if (run.playerAbyssTickAccum >= 0.45) {
        run.playerAbyssTickAccum = 0;
        const dmg = Math.max(15, Math.round(this.derived.maxHp * 0.18));
        this.player.hp = Math.max(0, this.player.hp - dmg);
        this.playerHitFlash = 0.2;
        this.floatingTexts.spawn(this.player.x, this.player.y - 44, `深淵崩落 -${dmg}`, 'player_hit');
        if (this.player.hp <= 0) {
          run.playerEliminated = true;
          this.finishChaosCastleNow(false);
          return;
        }
      }
    } else {
      run.playerAbyssTickAccum = 0;
    }

    // Step Chaos Castle FFA AI Fighters (fight monsters, each other, and player!)
    const targetSafeR = run.warningRingIndex !== null ? Math.max(140, run.safeRadius - 125) : run.safeRadius - 35;
    for (const ai of run.aiFighters) {
      if (!ai.alive) continue;
      if (ai.attackAnim > 0) ai.attackAnim = Math.max(0, ai.attackAnim - dt);
      if (ai.hitFlash > 0) ai.hitFlash = Math.max(0, ai.hitFlash - dt);
      if (ai.skillCd > 0) ai.skillCd = Math.max(0, ai.skillCd - dt);

      const distCenter = Math.hypot(ai.x - CHAOS_CASTLE_CENTER_X, ai.y - CHAOS_CASTLE_CENTER_Y);
      if (distCenter > targetSafeR) {
        // Retreat inward toward center (slightly slower for edge fighters so collapse can catch some!)
        const dx = CHAOS_CASTLE_CENTER_X - ai.x;
        const dy = CHAOS_CASTLE_CENTER_Y - ai.y;
        const spd = 156;
        ai.x += (dx / Math.max(1, distCenter)) * spd * dt;
        ai.y += (dy / Math.max(1, distCenter)) * spd * dt;
        ai.facing = Math.atan2(dy, dx);
        ai.moving = true;
        ai.animPhase += dt * 9.5;
        continue;
      }

      // Find nearest rival (another AI fighter, monster, or player)
      let bestTarget: { kind: 'ai' | 'monster' | 'player'; x: number; y: number; dist: number; ref?: unknown } | null = null;
      const dPlayer = Math.hypot(this.player.x - ai.x, this.player.y - ai.y);
      bestTarget = { kind: 'player', x: this.player.x, y: this.player.y, dist: dPlayer };

      for (const other of run.aiFighters) {
        if (!other.alive || other.id === ai.id) continue;
        const d = Math.hypot(other.x - ai.x, other.y - ai.y);
        if (d < bestTarget.dist * 0.92) {
          bestTarget = { kind: 'ai', x: other.x, y: other.y, dist: d, ref: other };
        }
      }
      for (const m of this.monsters) {
        if (!m.alive) continue;
        const d = Math.hypot(m.x - ai.x, m.y - ai.y);
        if (d < bestTarget.dist * 0.95) {
          bestTarget = { kind: 'monster', x: m.x, y: m.y, dist: d, ref: m };
        }
      }

      const skill = getSkillDef(ai.signatureSkillId);
      const atkRange = ai.classId === 'dw' || ai.classId === 'fe' ? 185 : 86;
      if (bestTarget.dist > atkRange) {
        const dx = bestTarget.x - ai.x;
        const dy = bestTarget.y - ai.y;
        ai.x += (dx / Math.max(1, bestTarget.dist)) * 148 * dt;
        ai.y += (dy / Math.max(1, bestTarget.dist)) * 148 * dt;
        ai.facing = Math.atan2(dy, dx);
        ai.moving = true;
        ai.animPhase += dt * 9;
      } else {
        ai.moving = false;
        ai.animPhase += dt * 2.4;
        ai.facing = Math.atan2(bestTarget.y - ai.y, bestTarget.x - ai.x);
        if (ai.skillCd <= 0) {
          ai.skillCd = 1.05;
          ai.attackAnim = 0.28;
          this.spawnActorSkillVfx(ai.x, ai.y, bestTarget.x, bestTarget.y, ai.facing, skill);
          if (bestTarget.kind === 'player') {
            const dmg = Math.max(10, Math.round(ai.atk * 0.78 - this.derived.defense * 0.16));
            this.player.hp = Math.max(0, this.player.hp - dmg);
            this.playerHitFlash = 0.14;
            this.floatingTexts.spawn(this.player.x, this.player.y - 42, `-${dmg}`, 'player_hit');
            if (this.player.hp <= 0) {
              run.playerEliminated = true;
              this.finishChaosCastleNow(false);
              return;
            }
          } else if (bestTarget.kind === 'ai') {
            const victim = bestTarget.ref as typeof ai;
            const dmg = Math.max(12, Math.round(ai.atk * 0.68));
            victim.hp = Math.max(0, victim.hp - dmg);
            victim.hitFlash = 0.14;
            if (victim.hp <= 0) {
              victim.alive = false;
              ai.kills += 1;
              this.floatingTexts.spawn(victim.x, victim.y - 26, '淘汰！', 'crit');
            }
          } else if (bestTarget.kind === 'monster') {
            const mob = bestTarget.ref as MonsterEntity;
            mob.hp -= Math.max(10, Math.round(ai.atk * 0.9));
            mob.hitFlash = 0.14;
            if (mob.hp <= 0) {
              mob.alive = false;
              mob.deathAnim = 0.01;
              ai.kills += 1;
            }
          }
        }
      }
    }

    // Check victory / end condition
    const aliveOpponents =
      run.aiFighters.filter((a) => a.alive).length +
      this.monsters.filter((m) => m.alive).length;
    if (aliveOpponents === 0) {
      this.finishChaosCastleNow(true);
    } else if (ev.timeExpired) {
      this.finishChaosCastleNow(false);
    }
  }

  enterIllusionTemple(): { ok: boolean; reason?: string } {
    if (this.isInInstance()) {
      return { ok: false, reason: '目前已在活動副本中！' };
    }
    const retMap = this.map.id;
    const retX = this.player.x;
    const retY = this.player.y;
    const run = createIllusionTempleRun(
      this.player,
      this.derived.maxHp,
      retMap,
      retX,
      retY
    );

    this.changeMap('illusion_temple', { bypassChecks: true });
    this.illusionTemple = run;
    this.chaosCastle = null;
    this.bloodCastle = null;
    this.devilSquare = null;
    this.aiParty = [];
    this.player.hp = this.derived.maxHp;
    this.player.mp = this.derived.maxMp;

    this.callbacks.onAnnouncement?.({
      kind: 'dungeon',
      title: '🏛️【本機模擬】已進入幻影寺院 3v3 奪旗戰（Illusion Temple）',
      body: '3v3 雙陣營奪旗運送聖物！搶奪中央黃金聖物並護送回左側「聖光藍方祭壇」先得 3 分獲勝！',
      mapId: 'illusion_temple',
    });
    this.markDirty();
    return { ok: true };
  }

  finishIllusionTempleNow(): InstanceRewardSummary | null {
    if (!this.illusionTemple || this.illusionTemple.settled) return null;
    const run = this.illusionTemple;
    const summary = settleIllusionTempleRun(run, this.player, this.phase4);
    this.lastInstanceSummary = summary;
    this.recomputeStats();
    this.player.hp = this.derived.maxHp;
    this.player.mp = this.derived.maxMp;

    recordDailyQuestProgress(this.worldEvents.phase3, 'event', 1, this.player.level);
    recordGuildQuestProgress(this.phase4, 'arena', 1);

    const retMap = run.returnMapId;
    const retX = run.returnX;
    const retY = run.returnY;
    this.illusionTemple = null;
    this.changeMap(retMap, { bypassChecks: true, x: retX, y: retY });
    this.callbacks.onInstanceSettled?.(summary);
    this.callbacks.onToast?.(summary.title, summary.victory ? 'gold' : 'info');
    return summary;
  }

  private updateIllusionTemple(dt: number): void {
    const run = this.illusionTemple;
    if (!run || run.settled) return;
    const budget = this.quality.getProfile().particleBudgetRatio;

    const ev = tickIllusionTempleRun(run, dt, {
      x: this.player.x,
      y: this.player.y,
      hp: this.player.hp,
      maxHp: this.derived.maxHp,
      facing: this.playerFacing,
    });

    if (ev.pickedUpBy) {
      this.particles.spawn('pillar', run.relic.x, run.relic.y, 0, 0, 34, 62, 0.85, '#fde047', '#ffffff', 0, 0, budget);
      this.callbacks.onToast?.(
        `👑 ${ev.pickedUpBy.name} 奪得中央聖物！（${ev.pickedUpBy.team === 'blue' ? '聖光藍方' : '暗影紅方'}）`,
        ev.pickedUpBy.team === 'blue' ? 'gold' : 'danger'
      );
    }

    if (ev.droppedAt) {
      this.particles.spawn('ring', ev.droppedAt.x, ev.droppedAt.y, 0, 0, 14, 72, 0.55, '#fde047', '#f97316', 0, 0, budget);
      this.callbacks.onToast?.('⚡ 聖物持有者倒地！聖物已掉落於戰場中！', 'info');
    }

    if (ev.scoredTeam && ev.scoredBy) {
      const ax = ev.scoredTeam === 'blue' ? BLUE_ALTAR_POS.x : 1350;
      const ay = BLUE_ALTAR_POS.y;
      this.particles.spawn('pillar', ax, ay, 0, 0, 52, 92, 1.2, ev.scoredTeam === 'blue' ? '#38bdf8' : '#ef4444', '#fde047', 0, 0, budget);
      this.callbacks.onAnnouncement?.({
        kind: 'dungeon',
        title: `🏆【本機模擬】${ev.scoredTeam === 'blue' ? '聖光藍方' : '暗影紅方'} 成功運送聖物得分！`,
        body: `目前比數：藍方 ${run.blueScore} : ${run.redScore} 紅方（先達 ${run.targetScore} 分獲勝）`,
        mapId: 'illusion_temple',
      });
    }

    for (const hit of ev.combatHits) {
      const skill = getSkillDef(hit.attacker.signatureSkillId);
      this.spawnActorSkillVfx(
        hit.attacker.x,
        hit.attacker.y,
        hit.victim.x,
        hit.victim.y,
        hit.attacker.facing,
        skill
      );
      if (hit.victim.id === 'blue_player') {
        const reduced = Math.max(10, Math.round(hit.damage * 0.78));
        this.player.hp = Math.max(0, this.player.hp - reduced);
        this.playerHitFlash = 0.14;
        this.floatingTexts.spawn(this.player.x, this.player.y - 42, `-${reduced}`, 'player_hit');
        if (this.player.hp <= 0) {
          this.player.hp = this.derived.maxHp;
          this.player.mp = this.derived.maxMp;
          this.player.x = 320;
          this.player.y = 550;
          this.moveTarget = null;
          if (run.relic.status === 'carried' && run.relic.carrierId === 'blue_player') {
            run.relic.status = 'dropped';
            run.relic.carrierId = null;
            run.relic.carrierTeam = null;
          }
          this.callbacks.onToast?.('重傷返回聖光藍方祭壇重整！', 'danger');
        }
      } else {
        this.floatingTexts.spawn(hit.victim.x, hit.victim.y - 28, `${hit.damage}`, 'normal');
      }
    }

    if (ev.matchEnded) {
      this.finishIllusionTempleNow();
    }
  }

  private spawnActorSkillVfx(
    ox: number,
    oy: number,
    tx: number,
    ty: number,
    angle: number,
    skill: SkillDef
  ): void {
    const budget = this.quality.getProfile().particleBudgetRatio;
    if (skill.visual === 'evil_spirits') {
      for (let i = 0; i < 3; i++) {
        const a = angle + (i - 1) * 0.6;
        this.projectiles.spawn({
          fromPlayer: true,
          style: 'evil_spirit',
          x: ox,
          y: oy,
          vx: Math.cos(a) * 230,
          vy: Math.sin(a) * 230,
          angle: a,
          maxAge: 0.55,
          radius: 14,
          color: '#6366f1',
          accentColor: '#c084fc',
          skillId: skill.id,
          piercing: true,
          wobblePhase: i,
          wobbleAmp: 3.5,
          damageOverride: 0,
        });
      }
      return;
    }
    if (skill.visual === 'triple_shot' || skill.visual === 'penetration') {
      for (const off of [-0.2, 0, 0.2]) {
        const a = angle + off;
        this.projectiles.spawn({
          fromPlayer: true,
          style: 'arrow',
          x: ox,
          y: oy,
          vx: Math.cos(a) * 410,
          vy: Math.sin(a) * 410,
          angle: a,
          maxAge: 0.52,
          radius: 10,
          color: skill.color,
          accentColor: '#fef08a',
          skillId: skill.id,
          piercing: false,
          wobblePhase: 0,
          wobbleAmp: 0,
          damageOverride: 0,
        });
      }
      return;
    }
    if (skill.visual === 'power_slash') {
      this.projectiles.spawn({
        fromPlayer: true,
        style: 'crescent',
        x: ox,
        y: oy,
        vx: Math.cos(angle) * 330,
        vy: Math.sin(angle) * 330,
        angle,
        maxAge: 0.52,
        radius: 20,
        color: '#a855f7',
        accentColor: '#f5d0fe',
        skillId: skill.id,
        piercing: true,
        wobblePhase: 0,
        wobbleAmp: 0,
        damageOverride: 0,
      });
      return;
    }
    if (skill.visual === 'fire_burst') {
      this.projectiles.spawn({
        fromPlayer: true,
        style: 'fire_chain',
        x: ox,
        y: oy,
        vx: Math.cos(angle) * 340,
        vy: Math.sin(angle) * 340,
        angle,
        maxAge: 0.48,
        radius: 16,
        color: '#fbbf24',
        accentColor: '#fef08a',
        skillId: skill.id,
        piercing: true,
        wobblePhase: 0,
        wobbleAmp: 1.8,
        damageOverride: 0,
      });
      this.particles.spawn('ring', tx, ty, 0, 0, 12, 76, 0.45, '#f59e0b', '#fef08a', 0, 0, budget);
      return;
    }
    // Twisting slash / melee default
    this.particles.spawn('slash_arc', ox, oy, 0, 0, 52, 74, 0.36, skill.color, '#ffffff', angle, 12, budget);
    this.particles.spawn('ring', tx, ty, 0, 0, 10, 58, 0.38, skill.color, '#ffffff', 0, 0, budget);
  }

  setMoveTarget(x: number, y: number): void {
    this.moveTarget = {
      x: Math.max(60, Math.min(this.map.width - 60, x)),
      y: Math.max(60, Math.min(this.map.height - 60, y)),
    };
    this.pendingNpcId = null;
  }

  handleWorldTap(worldX: number, worldY: number): void {
    // 1. Check NPC tap
    for (const npc of this.map.npcs) {
      const dx = worldX - npc.x;
      const dy = worldY - npc.y;
      if (dx * dx + dy * dy <= 38 * 38) {
        const pdx = this.player.x - npc.x;
        const pdy = this.player.y - npc.y;
        if (pdx * pdx + pdy * pdy <= 115 * 115) {
          this.callbacks.onNpcInteract?.(npc);
        } else {
          this.pendingNpcId = npc.id;
          this.moveTarget = { x: npc.x, y: npc.y + 38 };
        }
        return;
      }
    }

    // 2. Check Ground Drop tap (choose closest drop within tap radius)
    let closestDropIdx = -1;
    let closestDropDistSq = 32 * 32;
    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i];
      const dx = worldX - d.x;
      const dy = worldY - d.y;
      const dSq = dx * dx + dy * dy;
      if (dSq <= closestDropDistSq) {
        closestDropDistSq = dSq;
        closestDropIdx = i;
      }
    }
    if (closestDropIdx !== -1) {
      const d = this.drops[closestDropIdx];
      const pdx = this.player.x - d.x;
      const pdy = this.player.y - d.y;
      if (pdx * pdx + pdy * pdy <= 110 * 110) {
        this.pendingManualDropId = null;
        this.pickupDrop(closestDropIdx, { fromAutoLoot: false });
      } else {
        this.pendingManualDropId = d.id;
        this.setMoveTarget(d.x, d.y);
      }
      return;
    }

    // 3. Check Monster tap
    for (const m of this.monsters) {
      if (!m.alive) continue;
      const dx = worldX - m.x;
      const dy = worldY - m.y;
      const hitR = m.template.radius + 18;
      if (dx * dx + dy * dy <= hitR * hitR) {
        this.targetMonsterId = m.id;
        this.pendingNpcId = null;
        this.moveTarget = null;
        return;
      }
    }

    // 4. Tap ground -> move there
    this.targetMonsterId = null;
    this.pendingManualDropId = null;
    this.setMoveTarget(worldX, worldY);
    this.particles.spawn('ring', worldX, worldY, 0, 0, 6, 26, 0.36, '#fde047', '#ffffff');
  }

  drinkPotion(kind: 'hp' | 'mp'): boolean {
    if (kind === 'hp' && this.hpPotCooldown > 0) return false;
    if (kind === 'mp' && this.mpPotCooldown > 0) return false;

    // Prefer large then small potion
    const candidates = kind === 'hp' ? ['pot_hp_large', 'pot_hp_small'] : ['pot_mp_large', 'pot_mp_small'];
    for (const potId of candidates) {
      const idx = this.player.inventory.findIndex((i) => i.templateId === potId && i.quantity > 0);
      if (idx === -1) continue;
      const item = this.player.inventory[idx];
      const tpl = getItemTemplate(potId);
      item.quantity -= 1;
      if (item.quantity <= 0) this.player.inventory.splice(idx, 1);

      if (kind === 'hp') {
        const minPct = potId === 'pot_hp_large' ? 0.45 : 0.3;
        const heal = Math.max(tpl.restoreAmount ?? 140, Math.round(this.derived.maxHp * minPct));
        this.player.hp = Math.min(this.derived.maxHp, this.player.hp + heal);
        this.hpPotCooldown = 0.8;
        this.floatingTexts.spawn(this.player.x, this.player.y - 40, `+${heal} HP`, 'heal');
        this.particles.spawn('ring', this.player.x, this.player.y, 0, 0, 10, 44, 0.4, '#ef4444', '#fca5a5');
      } else {
        const minPct = potId === 'pot_mp_large' ? 0.5 : 0.35;
        const restore = Math.max(tpl.restoreAmount ?? 100, Math.round(this.derived.maxMp * minPct));
        this.player.mp = Math.min(this.derived.maxMp, this.player.mp + restore);
        this.mpPotCooldown = 0.8;
        this.particles.spawn('ring', this.player.x, this.player.y, 0, 0, 10, 44, 0.4, '#3b82f6', '#93c5fd');
      }
      this.markDirty();
      return true;
    }
    return false;
  }

  castSkill(skillId: string): boolean {
    const skill = getSkillDef(skillId);
    if (!isSkillLearned(this.player, skill.id)) {
      this.callbacks.onToast?.(`尚未學習「${skill.name}」，請先打怪掉落並使用對應技能書！`, 'danger');
      return false;
    }
    const req = checkSkillRequirements(this.player, skill);
    if (!req.met) {
      this.callbacks.onToast?.(`無法施放「${skill.name}」：${req.missing.join('、')}`, 'danger');
      return false;
    }

    const cd = this.skillCooldowns[skill.id] ?? 0;
    if (cd > 0) return false;
    if (this.player.mp < skill.mpCost) {
      if (this.player.autoSettings.autoPotion) {
        this.drinkPotion('mp');
      }
      if (this.player.mp < skill.mpCost) {
        this.callbacks.onToast?.('魔力不足，請補充魔力藥水！', 'info');
        return false;
      }
    }

    // Heal skill (Elf Heal)
    if (skill.isHeal) {
      this.player.mp -= skill.mpCost;
      this.skillCooldowns[skill.id] = skill.cooldown;
      const heal = computeHealAmount(this.player, this.derived);
      this.player.hp = Math.min(this.derived.maxHp, this.player.hp + heal);
      this.floatingTexts.spawn(this.player.x, this.player.y - 44, `+${heal}`, 'heal');
      this.spawnSkillVfx(skill, this.player.x, this.player.y, this.playerFacing);
      this.markDirty();
      return true;
    }

    // Buff skills
    if (skill.isBuff) {
      const buff = buildBuffFromSkill(this.player, skill);
      if (!buff) return false;
      this.player.mp -= skill.mpCost;
      this.skillCooldowns[skill.id] = skill.cooldown;
      const existing = this.activeBuffs.find((b) => b.type === buff.type);
      if (existing) {
        existing.value = buff.value;
        existing.remaining = buff.duration;
        existing.duration = buff.duration;
      } else {
        this.activeBuffs.push(buff);
      }
      this.recomputeStats();
      this.floatingTexts.spawn(this.player.x, this.player.y - 46, `${skill.name}!`, 'heal');
      this.spawnSkillVfx(skill, this.player.x, this.player.y, this.playerFacing);
      this.markDirty();
      return true;
    }

    // Offensive skill: pick target monster or nearest within range
    const target = this.findTargetForSkill(skill);
    if (target) {
      this.playerFacing = Math.atan2(target.y - this.player.y, target.x - this.player.x);
      this.targetMonsterId = target.id;
    }

    this.player.mp -= skill.mpCost;
    const speedFactor = Math.max(0.55, 1 / this.derived.attackSpeed);
    this.skillCooldowns[skill.id] = Math.max(0.28, skill.cooldown * speedFactor);
    this.playerGlobalCd = Math.max(0.2, 0.36 * speedFactor);
    this.playerAttackAnim = 0.28;

    const tx = target ? target.x : this.player.x + Math.cos(this.playerFacing) * Math.min(150, skill.range);
    const ty = target ? target.y : this.player.y + Math.sin(this.playerFacing) * Math.min(150, skill.range);

    this.spawnSkillVfx(skill, tx, ty, this.playerFacing);

    // Apply immediate AoE or single-target damage (projectiles supplement visuals & extra spread)
    if (skill.aoeRadius > 0) {
      const centerX =
        skill.visual === 'twisting_slash' ||
        skill.visual === 'evil_spirits' ||
        skill.visual === 'hellfire' ||
        skill.visual === 'earthshake'
          ? this.player.x
          : tx;
      const centerY =
        skill.visual === 'twisting_slash' ||
        skill.visual === 'evil_spirits' ||
        skill.visual === 'hellfire' ||
        skill.visual === 'earthshake'
          ? this.player.y
          : ty;
      const rSq = skill.aoeRadius * skill.aoeRadius;
      let hitAny = false;
      for (const m of this.monsters) {
        if (!m.alive) continue;
        const dx = m.x - centerX;
        const dy = m.y - centerY;
        if (dx * dx + dy * dy <= rSq + m.template.radius * m.template.radius) {
          this.applyPlayerHitToMonster(m, skill);
          hitAny = true;
        }
      }
      if (!hitAny && target && target.alive) {
        const dx = target.x - this.player.x;
        const dy = target.y - this.player.y;
        if (dx * dx + dy * dy <= (skill.range + 40) * (skill.range + 40)) {
          this.applyPlayerHitToMonster(target, skill);
        }
      }
    } else if (target && target.alive) {
      const dx = target.x - this.player.x;
      const dy = target.y - this.player.y;
      if (dx * dx + dy * dy <= (skill.range + target.template.radius + 20) ** 2) {
        this.applyPlayerHitToMonster(target, skill);
      }
    }

    // Phase 4: Also allow player skills to strike Chaos Castle AI rivals & Illusion Temple Red Team AI!
    const arenaHitRadius = Math.max(skill.range + 45, skill.aoeRadius + 40);
    const arenaHitRSq = arenaHitRadius * arenaHitRadius;
    const rawArenaHit = Math.max(
      18,
      Math.round(
        ((skill.useMagic ? this.derived.magicAtkMax : this.derived.physAtkMax) * 0.92 +
          this.player.level * 2.5) *
          skill.dmgMultiplier
      )
    );

    if (this.chaosCastle && !this.chaosCastle.settled) {
      for (const ai of this.chaosCastle.aiFighters) {
        if (!ai.alive) continue;
        const dx = ai.x - this.player.x;
        const dy = ai.y - this.player.y;
        if (dx * dx + dy * dy <= arenaHitRSq) {
          ai.hp = Math.max(0, ai.hp - rawArenaHit);
          ai.hitFlash = 0.16;
          this.floatingTexts.spawn(ai.x, ai.y - 30, `${rawArenaHit}`, 'crit');
          if (ai.hp <= 0) {
            ai.alive = false;
            this.chaosCastle.playerKills += 1;
            this.floatingTexts.spawn(ai.x, ai.y - 46, '淘汰對手！', 'excellent');
          }
          if (skill.aoeRadius <= 0) break;
        }
      }
    }

    if (this.illusionTemple && !this.illusionTemple.settled) {
      for (const f of this.illusionTemple.fighters) {
        if (!f.alive || f.team !== 'red') continue;
        const dx = f.x - this.player.x;
        const dy = f.y - this.player.y;
        if (dx * dx + dy * dy <= arenaHitRSq) {
          const hitRes = applyDamageToTempleFighter(this.illusionTemple, f.id, rawArenaHit, 'blue_player');
          if (hitRes.hit) {
            this.floatingTexts.spawn(f.x, f.y - 30, `${rawArenaHit}`, 'crit');
            if (hitRes.killed) {
              this.floatingTexts.spawn(f.x, f.y - 46, hitRes.droppedRelic ? '奪回聖物！' : '擊退紅方！', 'excellent');
            }
          }
          if (skill.aoeRadius <= 0) break;
        }
      }
    }

    this.markDirty();
    return true;
  }

  private findTargetForSkill(skill: SkillDef): MonsterEntity | null {
    if (this.targetMonsterId !== null) {
      const current = this.monsters.find((m) => m.id === this.targetMonsterId && m.alive);
      if (current) {
        const dx = current.x - this.player.x;
        const dy = current.y - this.player.y;
        if (dx * dx + dy * dy <= (skill.range + 160) ** 2) return current;
      }
    }
    return this.findNearestAliveMonster(this.player.x, this.player.y, skill.range + 120);
  }

  findNearestAliveMonster(
    x: number,
    y: number,
    maxDist: number,
    skipUnreachable = false
  ): MonsterEntity | null {
    let best: MonsterEntity | null = null;
    let bestDistSq = maxDist * maxDist;
    let fallback: MonsterEntity | null = null;
    let fallbackDistSq = maxDist * maxDist;

    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (!m.alive || m.invulnerable) continue;
      const dx = m.x - x;
      const dy = m.y - y;
      const dSq = dx * dx + dy * dy;
      if (dSq >= maxDist * maxDist) continue;

      if (skipUnreachable) {
        const until = this.unreachableMonsterUntil.get(m.id);
        if (until !== undefined && until > this.worldTime) {
          if (dSq < fallbackDistSq) {
            fallbackDistSq = dSq;
            fallback = m;
          }
          continue;
        }
      }

      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = m;
      }
    }
    return best ?? fallback;
  }

  private spawnSkillVfx(skill: SkillDef, tx: number, ty: number, angle: number): void {
    const budget = this.quality.getProfile().particleBudgetRatio;
    const px = this.player.x;
    const py = this.player.y;

    switch (skill.visual) {
      case 'twisting_slash':
        // Spinning blazing blade arcs around hero
        for (let i = 0; i < 3; i++) {
          this.particles.spawn(
            'slash_arc',
            px,
            py,
            0,
            0,
            64 + i * 18,
            88 + i * 18,
            0.42,
            i === 0 ? '#f97316' : i === 1 ? '#fde047' : '#ef4444',
            '#ffffff',
            angle + (i * Math.PI * 2) / 3,
            13.5,
            budget
          );
        }
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          this.particles.spawn(
            'spark',
            px + Math.cos(a) * 38,
            py + Math.sin(a) * 38,
            Math.cos(a + 0.9) * 145,
            Math.sin(a + 0.9) * 145,
            5,
            1,
            0.38,
            '#fb923c',
            '#fef08a',
            0,
            0,
            budget
          );
        }
        break;

      case 'evil_spirits':
        // Iconic swirling dark spectral dragons radiating outward!
        for (let i = 0; i < 6; i++) {
          const a = angle + (i / 6) * Math.PI * 2;
          this.projectiles.spawn({
            fromPlayer: true,
            style: 'evil_spirit',
            x: px + Math.cos(a) * 16,
            y: py + Math.sin(a) * 16,
            vx: Math.cos(a) * 235,
            vy: Math.sin(a) * 235,
            angle: a,
            maxAge: 0.72,
            radius: 16,
            color: '#4338ca',
            accentColor: '#c084fc',
            skillId: skill.id,
            piercing: true,
            wobblePhase: i * 1.1,
            wobbleAmp: 4.5,
            damageOverride: 0, // visual + secondary hit handled cleanly
          });
        }
        this.particles.spawn('ring', px, py, 0, 0, 20, 155, 0.55, '#6366f1', '#c084fc', 0, 0, budget);
        break;

      case 'ice_storm':
        this.particles.spawn('ring', tx, ty, 0, 0, 22, 130, 0.72, '#38bdf8', '#e0f2fe', 0, 0, budget);
        for (let i = 0; i < 16; i++) {
          const ox = (Math.random() - 0.5) * 140;
          const oy = (Math.random() - 0.5) * 110;
          this.particles.spawn(
            'shard',
            tx + ox,
            ty + oy - 110,
            0,
            260 + Math.random() * 90,
            10,
            4,
            0.46,
            '#7dd3fc',
            '#ffffff',
            Math.PI * 0.5,
            0,
            budget
          );
        }
        break;

      case 'triple_shot':
      case 'penetration': {
        const spread = skill.visual === 'penetration' ? [0] : [-0.24, 0, 0.24];
        for (const offset of spread) {
          const a = angle + offset;
          this.projectiles.spawn({
            fromPlayer: true,
            style: 'arrow',
            x: px + Math.cos(a) * 18,
            y: py + Math.sin(a) * 18,
            vx: Math.cos(a) * 440,
            vy: Math.sin(a) * 440,
            angle: a,
            maxAge: 0.62,
            radius: 12,
            color: skill.color,
            accentColor: '#fef08a',
            skillId: skill.id,
            piercing: skill.visual === 'penetration',
            wobblePhase: 0,
            wobbleAmp: 0,
            damageOverride: 0,
          });
        }
        break;
      }

      case 'power_slash':
        for (const offset of [-0.28, 0, 0.28]) {
          const a = angle + offset;
          this.projectiles.spawn({
            fromPlayer: true,
            style: 'crescent',
            x: px + Math.cos(a) * 20,
            y: py + Math.sin(a) * 20,
            vx: Math.cos(a) * 340,
            vy: Math.sin(a) * 340,
            angle: a,
            maxAge: 0.62,
            radius: 22,
            color: '#a855f7',
            accentColor: '#f5d0fe',
            skillId: skill.id,
            piercing: true,
            wobblePhase: 0,
            wobbleAmp: 0,
            damageOverride: 0,
          });
        }
        break;

      case 'fire_burst':
      case 'flame_strike':
        this.projectiles.spawn({
          fromPlayer: true,
          style: 'fire_chain',
          x: px,
          y: py,
          vx: Math.cos(angle) * 360,
          vy: Math.sin(angle) * 360,
          angle,
          maxAge: 0.55,
          radius: 18,
          color: skill.color,
          accentColor: '#fef08a',
          skillId: skill.id,
          piercing: true,
          wobblePhase: 0,
          wobbleAmp: 2.2,
          damageOverride: 0,
        });
        this.particles.spawn('ring', tx, ty, 0, 0, 14, 110, 0.52, skill.color, '#fef08a', 0, 0, budget);
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          this.particles.spawn(
            'spark',
            tx,
            ty,
            Math.cos(a) * 160,
            Math.sin(a) * 160,
            6,
            1,
            0.45,
            skill.color,
            '#ffffff',
            0,
            0,
            budget
          );
        }
        break;

      case 'hellfire':
      case 'earthshake':
      case 'cyclone':
      case 'rageful_blow':
      case 'knight_combo':
      case 'nova_blast':
      case 'gigantic_storm':
      case 'fire_scream':
        this.particles.spawn('pillar', px, py, 0, 0, 34, 64, 0.55, skill.color, '#ffffff', 0, 0, budget);
        this.particles.spawn('ring', px, py, 0, 0, 18, skill.aoeRadius || 140, 0.62, skill.color, '#fef08a', 0, 0, budget);
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2;
          this.particles.spawn(
            'spark',
            px + Math.cos(a) * 24,
            py + Math.sin(a) * 24,
            Math.cos(a) * 210,
            Math.sin(a) * 210,
            7,
            1,
            0.52,
            skill.color,
            '#ffffff',
            0,
            0,
            budget
          );
        }
        break;

      case 'ice_arrow':
        this.projectiles.spawn({
          fromPlayer: true,
          style: 'arrow',
          x: px + Math.cos(angle) * 20,
          y: py + Math.sin(angle) * 20,
          vx: Math.cos(angle) * 480,
          vy: Math.sin(angle) * 480,
          angle,
          maxAge: 0.65,
          radius: 16,
          color: '#22d3ee',
          accentColor: '#ffffff',
          skillId: skill.id,
          piercing: true,
          wobblePhase: 0,
          wobbleAmp: 0,
          damageOverride: 0,
        });
        this.particles.spawn('ring', tx, ty, 0, 0, 14, 96, 0.52, '#38bdf8', '#e0f2fe', 0, 0, budget);
        break;

      case 'buff_heal':
      case 'buff_atk':
      case 'buff_def':
      case 'buff_life':
      case 'buff_barrier':
      case 'buff_crit':
        this.particles.spawn('pillar', px, py, 0, 0, 34, 52, 0.72, skill.color, '#ffffff', 0, 0, budget);
        this.particles.spawn('ring', px, py, 0, 0, 12, 68, 0.6, skill.color, '#ffffff', 0, 0, budget);
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          this.particles.spawn(
            'glow',
            px + Math.cos(a) * 26,
            py + Math.sin(a) * 12,
            0,
            -95 - Math.random() * 40,
            5,
            1,
            0.65,
            skill.color,
            '#ffffff',
            0,
            0,
            budget
          );
        }
        break;

      default:
        this.particles.spawn(
          'slash_arc',
          px + Math.cos(angle) * 24,
          py + Math.sin(angle) * 24,
          0,
          0,
          36,
          46,
          0.24,
          skill.color,
          '#ffffff',
          angle,
          8,
          budget
        );
        break;
    }
  }

  private applyPlayerHitToMonster(monster: MonsterEntity, skill: SkillDef): void {
    if (monster.invulnerable) {
      this.floatingTexts.spawn(monster.x, monster.y - monster.template.radius - 12, '封印保護中', 'miss');
      return;
    }
    const res = computePlayerAttackDamage(this.derived, skill, monster.template);
    monster.aggroed = true;
    monster.sleeping = false;

    if (res.kind === 'miss') {
      this.floatingTexts.spawn(monster.x, monster.y - monster.template.radius - 10, 'MISS', 'miss');
      return;
    }

    const pLvDiff = monster.template.level - this.player.level;
    const pLvMult = pLvDiff <= 4 ? 1 : Math.max(0.2, 1 - (pLvDiff - 4) * 0.06);
    const scaledAmt = Math.max(1, Math.round(res.amount * pLvMult));
    res.amount = scaledAmt;
    monster.hp -= res.amount;
    monster.hitFlash = 0.16;

    const text = res.kind === 'excellent' ? `卓越 ${res.amount}` : `${res.amount}`;
    this.floatingTexts.spawn(
      monster.x,
      monster.y - monster.template.radius - 12,
      text,
      res.kind
    );

    const budget = this.quality.getProfile().particleBudgetRatio;
    const hitColor =
      res.kind === 'excellent' ? '#22c55e' : res.kind === 'crit' ? '#facc15' : skill.color;
    for (let i = 0; i < (res.kind === 'excellent' ? 8 : 4); i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 65 + Math.random() * 90;
      this.particles.spawn(
        'spark',
        monster.x,
        monster.y - 10,
        Math.cos(a) * spd,
        Math.sin(a) * spd,
        res.kind === 'excellent' ? 5.5 : 4,
        1,
        0.34,
        hitColor,
        '#ffffff',
        0,
        0,
        budget
      );
    }

    if (monster.hp <= 0) {
      this.handleMonsterDeath(monster);
    }
  }

  private handleMonsterDeath(monster: MonsterEntity): void {
    monster.alive = false;
    monster.hp = 0;
    monster.aggroed = false;
    monster.deathAnim = 0.01;
    monster.beamTimer = 0;
    monster.respawnTimer = monster.noRespawn ? 999999 : monster.template.isBoss ? 18 : 6.5;
    if (this.targetMonsterId === monster.id) {
      this.targetMonsterId = null;
    }

    this.player.killsTotal += 1;
    if (this.chaosCastle && !this.chaosCastle.settled) {
      this.chaosCastle.playerKills += 1;
    }

    // Phase 4: Guild daily/weekly kill quest progress & simulated PK red-name wash!
    const guildDone = recordGuildQuestProgress(this.phase4, 'kill', 1);
    for (const gq of guildDone) {
      this.callbacks.onToast?.(`🏰 公會任務完成：【${gq.title}】可前往公會領獎！`, 'gold');
    }
    const washRes = recordKillForPkWash(this.phase4);
    if (washRes.washed) {
      this.callbacks.onToast?.(`【本機模擬 PK】打怪洗紅成功 → ${washRes.stage.label}`, 'green');
    }

    // Daily Quest 'kill' tracking
    const killDone = recordDailyQuestProgress(
      this.worldEvents.phase3,
      'kill',
      1,
      this.player.level
    );
    for (const q of killDone) {
      this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
    }

    // Phase 3 Event & Dungeon hooks on monster death
    if (monster.eventTag?.kind === 'golden') {
      this.worldEvents.markGoldenKilled(monster.eventTag.hotspotId);
      const evDone = recordDailyQuestProgress(
        this.worldEvents.phase3,
        'event',
        1,
        this.player.level
      );
      for (const q of evDone) {
        this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
      }
      this.callbacks.onToast?.(
        `🐉 擊敗黃金怪【${monster.template.name}】！掉落閃耀昆頓寶盒！`,
        'gold'
      );
    } else if (monster.eventTag?.kind === 'world_boss') {
      this.worldEvents.markWorldBossDefeated(monster.eventTag.bossId);
      const evDone = recordDailyQuestProgress(
        this.worldEvents.phase3,
        'event',
        1,
        this.player.level
      );
      for (const q of evDone) {
        this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
      }
      this.callbacks.onToast?.(
        `👑 討伐世界 BOSS【${monster.template.name}】成功！已進入下次刷新倒數！`,
        'gold'
      );
    } else if (monster.eventTag?.kind === 'bc_gate' && this.bloodCastle) {
      if (onBloodCastleGateBroken(this.bloodCastle)) {
        this.particles.spawn('pillar', monster.x, monster.y, 0, 0, 52, 95, 1.1, '#f97316', '#fde047');
        this.particles.spawn('ring', monster.x, monster.y, 0, 0, 20, 150, 0.85, '#ef4444', '#ffffff');
        this.spawnBloodCastleCourtyardWave();
        this.callbacks.onToast?.(
          `⚔️ 血色城門已摧毀！階段 2/4：肅清城內 ${this.bloodCastle.courtyardTarget} 隻血色魔物！`,
          'gold'
        );
      }
    } else if (monster.eventTag?.kind === 'bc_courtyard' && this.bloodCastle) {
      const { stageAdvanced } = onBloodCastleCourtyardMonsterKilled(this.bloodCastle);
      if (stageAdvanced) {
        // Unlock Crystal Statue & summon altar guards!
        this.spawnBloodCastleStatueGuards();
        const statue = this.monsters.find((m) => m.eventTag?.kind === 'bc_statue' && m.alive);
        if (statue) {
          statue.invulnerable = false;
          this.particles.spawn('pillar', statue.x, statue.y, 0, 0, 44, 86, 1.2, '#38bdf8', '#fef08a');
        }
        this.callbacks.onToast?.(
          '💎 城內魔物已清剿！階段 3/4：前往北側擊碎「水晶雕像」！',
          'gold'
        );
      }
    } else if (monster.eventTag?.kind === 'bc_statue' && this.bloodCastle) {
      if (onBloodCastleStatueShattered(this.bloodCastle)) {
        this.particles.spawn('pillar', monster.x, monster.y, 0, 0, 56, 110, 1.4, '#fef08a', '#ffffff');
        this.particles.spawn('ring', monster.x, monster.y, 0, 0, 18, 165, 0.95, '#38bdf8', '#fde047');
        const relic = createItemInstance('quest_archangel_weapon');
        this.drops.push({
          id: this.nextDropId++,
          x: monster.x,
          y: monster.y + 34,
          item: relic,
          beamColor: '#fef08a',
          beamStrength: 2.8,
          label: '⚔️ 大天使聖潔武器',
          age: 0,
          maxAge: 180,
        });
        this.callbacks.onToast?.(
          '✨ 水晶雕像已碎裂！階段 4/4：拾取「大天使聖潔武器」並交回南側大天使使者！',
          'gold'
        );
      }
    } else if (monster.eventTag?.kind === 'ds_wave' && this.devilSquare) {
      const pts = recordDevilSquareKill(this.devilSquare, Boolean(monster.template.isBoss));
      if (pts > 0) {
        this.floatingTexts.spawn(monster.x, monster.y - 44, `+${pts} 分`, 'crit');
      }
    }

    // On-kill Excellent HP / MP recovery
    if (this.derived.hpOnKillRatio > 0) {
      const rec = Math.max(1, Math.round(this.derived.maxHp * this.derived.hpOnKillRatio));
      this.player.hp = Math.min(this.derived.maxHp, this.player.hp + rec);
    }
    if (this.derived.mpOnKillRatio > 0) {
      const rec = Math.max(1, Math.round(this.derived.maxMp * this.derived.mpOnKillRatio));
      this.player.mp = Math.min(this.derived.maxMp, this.player.mp + rec);
    }

    // EXP with authentic level-difference decay + Phase 4 AI Party & Guild EXP Bonuses!
    const baseEffectiveExp = calculateEffectiveExp(
      monster.template.exp,
      this.player.level,
      monster.template.level
    );
    const partyBonus = this.getPartyExpBonus();
    const guildBonus = getGuildLevelBonus(this.phase4.guild);
    const gainedExp =
      baseEffectiveExp > 0
        ? Math.max(
            1,
            Math.round(
              baseEffectiveExp * partyBonus.multiplier * (1 + guildBonus.expBonusPct / 100)
            )
          )
        : 0;
    if (gainedExp > 0) {
      const lvRes = awardExperience(this.player, gainedExp);
      this.floatingTexts.spawn(monster.x, monster.y - 26, `+${gainedExp} EXP`, 'exp');
      if (lvRes.levelsGained > 0) {
        this.recomputeStats();
        this.player.hp = this.derived.maxHp;
        this.player.mp = this.derived.maxMp;
        this.particles.spawn('pillar', this.player.x, this.player.y, 0, 0, 42, 72, 1.0, '#facc15', '#ffffff');
        this.particles.spawn('ring', this.player.x, this.player.y, 0, 0, 16, 110, 0.85, '#facc15', '#fef08a');
        this.callbacks.onToast?.(
          `升級！Lv.${lvRes.newLevel}（獲得 +${lvRes.pointsGained} 屬性點）`,
          'gold'
        );
        if (lvRes.newLevel >= 150 && this.player.jobTier === 0) {
          this.callbacks.onToast?.('✨ 已達 Lv.150！可前往冰風谷祭司賽維娜接取二轉任務！', 'gold');
        } else if (lvRes.newLevel >= 400 && this.player.jobTier < 2) {
          this.callbacks.onToast?.('👑 已達 Lv.400！可前往冰風谷祭司賽維娜晉升三轉大師！', 'gold');
        }
      }
    }

    // Spawn loot drops (respect max 50 on ground)
    const drops = rollMonsterDrops(monster.template, this.player, this.derived.zenBonusRatio);
    for (let i = 0; i < drops.length; i++) {
      const spec = drops[i];
      if (this.drops.length >= MAX_GROUND_DROPS) {
        this.drops.shift();
      }
      const angle = (i / Math.max(1, drops.length)) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 16 + i * 14;
      this.drops.push({
        id: this.nextDropId++,
        x: Math.max(60, Math.min(this.map.width - 60, monster.x + Math.cos(angle) * dist)),
        y: Math.max(60, Math.min(this.map.height - 60, monster.y + Math.sin(angle) * dist)),
        zen: spec.zen,
        item: spec.item,
        beamColor: spec.beamColor,
        beamStrength: spec.beamStrength,
        label: spec.label,
        age: 0,
        maxAge: 65,
      });

      if (spec.beamStrength >= 2.0) {
        this.callbacks.onToast?.(`✨ 掉落稀有戰利品：【${spec.label}】`, spec.item?.excellentAffixes.length ? 'green' : 'gold');
      }
    }

    // Death burst particles
    const budget = this.quality.getProfile().particleBudgetRatio;
    this.particles.spawn(
      'ring',
      monster.x,
      monster.y,
      0,
      0,
      10,
      monster.template.radius * 2.2,
      0.45,
      monster.template.colorSecondary,
      '#ffffff',
      0,
      0,
      budget
    );

    this.extensions.emitMonsterKilled(monster.templateId, monster.template.level, {
      player: this.player,
      mapId: this.map.id,
      timestamp: Date.now(),
    });

    this.markDirty();
  }

  sweepInventoryAutoSell(forceEnable: boolean = false): AutoSellSweepResult {
    const cfg = forceEnable
      ? { ...this.player.autoSettings.autoSell, enabled: true }
      : this.player.autoSettings.autoSell;
    const res = runAutoSellInventorySweep(this.player, cfg);
    if (res.soldCount > 0) {
      this.autoSoldCount += res.soldCount;
      this.autoSoldZen += res.earnedZen;
      this.floatingTexts.spawn(
        this.player.x,
        this.player.y - 22,
        `💰 自動賣出 ${res.soldCount} 件 +${res.earnedZen.toLocaleString()} Zen`,
        'loot'
      );
      this.callbacks.onToast?.(
        `💰 已自動賣出 ${res.soldCount} 件符合規則裝備，獲得 ${res.earnedZen.toLocaleString()} Zen`,
        'gold'
      );
      this.markDirty();
    }
    return res;
  }

  pickupDrop(index: number, options: { fromAutoLoot?: boolean } = {}): boolean {
    const drop = this.drops[index];
    if (!drop) return false;
    const fromAutoLoot = Boolean(options.fromAutoLoot);

    // Defense-in-depth: never allow any automatic pickup path to bypass the active Auto-Pickup filter
    if (
      fromAutoLoot &&
      drop.item?.templateId !== 'quest_archangel_weapon' &&
      !shouldAutoPickupDrop(drop, this.player.autoSettings, this.player.classId)
    ) {
      return false;
    }

    if (drop.zen) {
      this.player.zen += drop.zen;
      if (fromAutoLoot) this.autoPickedCount += 1;
      this.floatingTexts.spawn(drop.x, drop.y - 16, `+${drop.zen} Zen`, 'loot');
      this.drops.splice(index, 1);
      const colDone = recordDailyQuestProgress(
        this.worldEvents.phase3,
        'collect',
        1,
        this.player.level
      );
      for (const q of colDone) {
        this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
      }
      this.markDirty();
      return true;
    }
    if (drop.item) {
      if (drop.item.templateId === 'quest_archangel_weapon' && this.bloodCastle) {
        onBloodCastleWeaponPickedUp(this.bloodCastle);
        addItemToInventory(this.player, drop.item);
        if (fromAutoLoot) this.autoPickedCount += 1;
        this.floatingTexts.spawn(drop.x, drop.y - 24, '⚔️ 獲得大天使武器！', 'loot');
        this.drops.splice(index, 1);
        this.callbacks.onToast?.(
          '✨ 已取得【大天使聖潔武器】！請返回南側交回「大天使使者」完成通關！',
          'gold'
        );
        if (this.player.autoSettings.autoHunt) {
          this.moveTarget = { x: 600, y: 1520 };
        }
        this.markDirty();
        return true;
      }

      const autoSell = this.player.autoSettings.autoSell;
      if (
        fromAutoLoot &&
        autoSell.enabled &&
        autoSell.mode === 'on_pickup' &&
        shouldAutoSellItem(drop.item, autoSell, this.player)
      ) {
        const sellValue = computeItemSellValue(drop.item);
        this.player.zen += sellValue;
        this.autoPickedCount += 1;
        this.autoSoldCount += 1;
        this.autoSoldZen += sellValue;
        this.floatingTexts.spawn(
          drop.x,
          drop.y - 18,
          `💰 自動賣出 +${sellValue.toLocaleString()} Zen`,
          'loot'
        );
        this.drops.splice(index, 1);
        const colDone = recordDailyQuestProgress(
          this.worldEvents.phase3,
          'collect',
          1,
          this.player.level
        );
        for (const q of colDone) {
          this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
        }
        this.markDirty();
        return true;
      }

      const tpl = getItemTemplate(drop.item.templateId);
      if (tpl.category === 'quest') {
        recordQuestTokenCollected(this.player, drop.item.templateId);
      }
      let added = addItemToInventory(this.player, drop.item);
      if (!added && fromAutoLoot && autoSell.enabled && autoSell.mode === 'bag_threshold') {
        const swept = this.sweepInventoryAutoSell(false);
        if (swept.soldCount > 0) {
          added = addItemToInventory(this.player, drop.item);
        }
      }
      if (!added) {
        if (!fromAutoLoot) {
          this.callbacks.onToast?.('背包已滿！請先清理或擴充倉庫頁。', 'danger');
        }
        return false;
      }
      if (fromAutoLoot) this.autoPickedCount += 1;
      this.floatingTexts.spawn(drop.x, drop.y - 16, `獲得 ${drop.label}`, 'loot');
      this.drops.splice(index, 1);
      const colDone = recordDailyQuestProgress(
        this.worldEvents.phase3,
        'collect',
        1,
        this.player.level
      );
      for (const q of colDone) {
        this.callbacks.onToast?.(`✅ 每日任務完成：【${q.title}】可前往領獎！`, 'green');
      }
      if (
        fromAutoLoot &&
        autoSell.enabled &&
        autoSell.mode === 'bag_threshold' &&
        isBagAtAutoSellThreshold(this.player, autoSell)
      ) {
        this.sweepInventoryAutoSell(false);
      }
      this.markDirty();
      return true;
    }
    return false;
  }

  /**
   * Main fixed-clamped delta-time simulation step.
   * Identical game speed whether running at 60fps or 30fps!
   */
  update(rawDt: number): void {
    // Clamp delta time to prevent tunneling on tab switch while staying true at 30fps (0.033s)
    const dt = Math.min(0.05, Math.max(0.0001, rawDt));
    this.worldTime += dt;
    this.player.playTimeSeconds += dt;

    if (this.portalCooldown > 0) this.portalCooldown = Math.max(0, this.portalCooldown - dt);
    if (this.hpPotCooldown > 0) this.hpPotCooldown = Math.max(0, this.hpPotCooldown - dt);
    if (this.mpPotCooldown > 0) this.mpPotCooldown = Math.max(0, this.mpPotCooldown - dt);
    if (this.playerGlobalCd > 0) this.playerGlobalCd = Math.max(0, this.playerGlobalCd - dt);
    if (this.playerAttackAnim > 0) this.playerAttackAnim = Math.max(0, this.playerAttackAnim - dt);
    if (this.playerHitFlash > 0) this.playerHitFlash = Math.max(0, this.playerHitFlash - dt);

    // Tick skill cooldowns
    for (const k of Object.keys(this.skillCooldowns)) {
      if (this.skillCooldowns[k] > 0) {
        this.skillCooldowns[k] = Math.max(0, this.skillCooldowns[k] - dt);
      }
    }

    // Tick active buffs
    let buffsChanged = false;
    for (let i = this.activeBuffs.length - 1; i >= 0; i--) {
      this.activeBuffs[i].remaining -= dt;
      if (this.activeBuffs[i].remaining <= 0) {
        this.activeBuffs.splice(i, 1);
        buffsChanged = true;
      }
    }
    if (buffsChanged) this.recomputeStats();

    // Passive HP/MP regen (faster in safe zone)
    this.regenAccum += dt;
    if (this.regenAccum >= 0.5) {
      this.regenAccum -= 0.5;
      const inSafe = this.isPointInSafeZone(this.player.x, this.player.y);
      const hpRegen = Math.max(1, Math.round(this.derived.maxHp * (inSafe ? 0.05 : 0.008)));
      const mpRegen = Math.max(1, Math.round(this.derived.maxMp * (inSafe ? 0.07 : 0.022)));
      if (this.player.hp < this.derived.maxHp) {
        this.player.hp = Math.min(this.derived.maxHp, this.player.hp + hpRegen);
      }
      if (this.player.mp < this.derived.maxMp) {
        this.player.mp = Math.min(this.derived.maxMp, this.player.mp + mpRegen);
      }
    }

    // Auto-potion check
    if (this.player.autoSettings.autoPotion) {
      if (this.player.hp / this.derived.maxHp < this.player.autoSettings.hpThreshold) {
        this.drinkPotion('hp');
      }
      if (this.player.mp / this.derived.maxMp < this.player.autoSettings.mpThreshold) {
        this.drinkPotion('mp');
      }
    }

    // Auto-hunt decision logic
    this.updatePlayerMovementAndAutoHunt(dt);

    // Portal collision check
    if (this.portalCooldown <= 0) {
      for (const portal of this.map.portals) {
        const dx = this.player.x - portal.x;
        const dy = this.player.y - portal.y;
        if (dx * dx + dy * dy <= portal.radius * portal.radius) {
          this.portalCooldown = 2.0;
          this.changeMap(portal.targetMap, {
            viaWarp: false,
            x: portal.targetX,
            y: portal.targetY,
          });
          return;
        }
      }
    }

    // Pending NPC arrival check
    if (this.pendingNpcId) {
      const npc = this.map.npcs.find((n) => n.id === this.pendingNpcId);
      if (npc) {
        const dx = this.player.x - npc.x;
        const dy = this.player.y - npc.y;
        if (dx * dx + dy * dy <= 105 * 105) {
          this.pendingNpcId = null;
          this.moveTarget = null;
          this.callbacks.onNpcInteract?.(npc);
        }
      }
    }

    // Update monsters (tiered AI Hz + sleeping offscreen + straight-line chase & collision slide)
    this.updateMonsters(dt);

    // Safe monster-player separation: never push player or monsters inside obstacles
    this.resolveEntitySeparations();

    // Phase 4: Update AI 5-man Party Teammates (in open world & PvE dungeons)
    if (!this.chaosCastle && !this.illusionTemple) {
      this.updateAiParty(dt);
    }

    // Update projectiles, particles, floating texts
    this.updateProjectiles(dt);
    this.particles.update(dt);
    this.floatingTexts.update(dt);

    // Ground drops expiry + auto-pickup (respects Auto-Pickup master switch & category filters)
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      if (d.age >= d.maxAge) {
        this.drops.splice(i, 1);
        continue;
      }
      const dx = this.player.x - d.x;
      const dy = this.player.y - d.y;
      const distSq = dx * dx + dy * dy;

      // Explicit manual tap-to-pickup target: pick up on arrival even if filtered out from auto-loot
      if (this.pendingManualDropId !== null && d.id === this.pendingManualDropId) {
        if (distSq <= 110 * 110) {
          this.pendingManualDropId = null;
          this.moveTarget = null;
          this.pickupDrop(i, { fromAutoLoot: false });
          continue;
        }
      }

      // Blood Castle objective relic is always pickable in close range
      if (d.item?.templateId === 'quest_archangel_weapon') {
        if (distSq <= 64 * 64) {
          this.pickupDrop(i, { fromAutoLoot: true });
        }
        continue;
      }

      if (
        this.player.autoSettings.autoLoot &&
        shouldAutoPickupDrop(d, this.player.autoSettings, this.player.classId) &&
        canAcceptAutoPickup(this.player, d)
      ) {
        const pickupRadius = 88;
        if (distSq <= pickupRadius * pickupRadius) {
          this.pickupDrop(i, { fromAutoLoot: true });
        }
      }
    }

    // Live Supabase online players interpolation & position broadcast
    if (this.online) {
      this.online.tick(dt);
      this.online.broadcastPlayerState(
        this.player,
        this.map.id,
        this.playerFacing,
        this.playerMoving,
        this.playerAttackAnim
      );
    }

    // Ambient biome particles (Atlans bubbles, snow, embers, Icarus starlight)
    if (this.quality.getProfile().enableAmbientParticles) {
      this.updateAmbientBiomeParticles(dt);
    }

    // Smooth camera follow
    const camLerp = 1 - Math.exp(-8.5 * dt);
    this.cameraX += (this.player.x - this.cameraX) * camLerp;
    this.cameraY += (this.player.y - this.cameraY) * camLerp;

    // Extension tick + Phase 3 Event Timers, Daily Midnight Reset & Dungeon Timers
    this.eventCheckAccum += dt;
    if (this.eventCheckAccum >= 1.0) {
      this.eventCheckAccum = 0;
      const notices = this.worldEvents.tick(Date.now());
      if (notices.length > 0) {
        this.syncEventMonstersForCurrentMap();
        for (const n of notices) {
          this.callbacks.onAnnouncement?.(n);
          this.callbacks.onToast?.(n.title, n.kind === 'world_boss' ? 'danger' : 'gold');
        }
        this.markDirty();
      } else if (!this.isInInstance()) {
        this.syncEventMonstersForCurrentMap();
      }
    }

    this.dailyResetCheckAccum += dt;
    if (this.dailyResetCheckAccum >= 10.0) {
      this.dailyResetCheckAccum = 0;
      const check = ensureDailyQuestsCurrent(this.worldEvents.phase3, this.player.level, Date.now());
      if (check.didReset) {
        this.callbacks.onToast?.('🌙 午夜已過，每日任務已自動重置！', 'gold');
        this.markDirty();
      }
    }

    // Active Blood Castle instance simulation
    if (this.bloodCastle && !this.bloodCastle.settled) {
      this.bloodCastle.elapsedSec += dt;
      this.bloodCastle.timeRemainingSec = Math.max(0, this.bloodCastle.timeRemainingSec - dt);

      // Auto-deliver Archangel Weapon when player walks near Archangel NPC!
      if (this.bloodCastle.stage === 'deliver_weapon' && this.bloodCastle.hasArchangelWeapon) {
        const npc = this.map.npcs.find((n) => n.role === 'archangel');
        if (npc) {
          const dx = this.player.x - npc.x;
          const dy = this.player.y - npc.y;
          if (dx * dx + dy * dy <= 115 * 115) {
            this.deliverBloodCastleWeapon();
            return;
          }
        }
      }

      if (this.bloodCastle.timeRemainingSec <= 0) {
        const run = this.bloodCastle;
        const summary = settleBloodCastleRun(run, this.player, this.worldEvents.phase3, false);
        this.lastInstanceSummary = summary;
        this.bloodCastle = null;
        this.changeMap(run.returnMapId, { bypassChecks: true, x: run.returnX, y: run.returnY });
        this.callbacks.onInstanceSettled?.(summary);
        return;
      }
    }

    // Active Devil Square instance simulation
    if (this.devilSquare && !this.devilSquare.settled) {
      const aliveCount = this.monsters.filter((m) => m.alive).length;
      const { shouldSpawnNextWave, timeExpired } = tickDevilSquareRun(
        this.devilSquare,
        dt,
        aliveCount
      );
      if (shouldSpawnNextWave) {
        this.spawnDevilSquareWave(this.devilSquare.wave);
      }
      const reachedWaveCap =
        this.devilSquare.maxWaves > 0 &&
        this.devilSquare.wave >= this.devilSquare.maxWaves &&
        aliveCount === 0 &&
        this.devilSquare.waveTimerSec >= 2.5;
      if (timeExpired || reachedWaveCap) {
        this.finishDevilSquareNow();
        return;
      }
    }

    // Phase 4 Active Chaos Castle instance simulation
    if (this.chaosCastle && !this.chaosCastle.settled) {
      this.updateChaosCastle(dt);
      if (!this.chaosCastle) return;
    }

    // Phase 4 Active Illusion Temple 3v3 instance simulation
    if (this.illusionTemple && !this.illusionTemple.settled) {
      this.updateIllusionTemple(dt);
      if (!this.illusionTemple) return;
    }

    this.extensions.emitTick(dt, {
      player: this.player,
      mapId: this.map.id,
      timestamp: Date.now(),
    });
    this.saveManager?.tick(this.player);
  }

  private updatePlayerMovementAndAutoHunt(dt: number): void {
    let moveVx = 0;
    let moveVy = 0;
    let isAutomatedMoveIntent = false;

    // 1. Direct manual joystick / keyboard overrides moveTarget
    const jLen = Math.hypot(this.joystickVec.x, this.joystickVec.y);
    if (jLen > 0.08) {
      this.moveTarget = null;
      this.pendingNpcId = null;
      this.pendingManualDropId = null;
      this.playerUnstuckTimer = 0;
      this.playerUnstuckConsecutive = 0;
      const nx = this.joystickVec.x / Math.max(1, jLen);
      const ny = this.joystickVec.y / Math.max(1, jLen);
      moveVx = nx * this.derived.moveSpeed;
      moveVy = ny * this.derived.moveSpeed;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.x;
      const dy = this.moveTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 12) {
        this.moveTarget = null;
      } else {
        moveVx = (dx / dist) * this.derived.moveSpeed;
        moveVy = (dy / dist) * this.derived.moveSpeed;
        isAutomatedMoveIntent = true;
      }
    } else {
      // 2. Auto-Hunt or Manual Targeted Combat
      if (this.player.autoSettings.autoHunt) {
        this.runAutoHuntBrain();
      }

      // If runAutoHuntBrain assigned a moveTarget (drop, spot, dungeon objective), move toward it this frame
      const autoMoveTarget = this.moveTarget as { x: number; y: number } | null;
      if (autoMoveTarget) {
        const dx = autoMoveTarget.x - this.player.x;
        const dy = autoMoveTarget.y - this.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 12) {
          this.moveTarget = null;
        } else {
          moveVx = (dx / dist) * this.derived.moveSpeed;
          moveVy = (dy / dist) * this.derived.moveSpeed;
          isAutomatedMoveIntent = true;
        }
      } else if (this.targetMonsterId !== null) {
        const target = this.monsters.find((m) => m.id === this.targetMonsterId && m.alive);
        if (!target) {
          this.targetMonsterId = null;
        } else {
          const skill = this.pickBestReadyAttackSkill();
          const desiredRange = Math.max(54, skill.range - 14);
          const dx = target.x - this.player.x;
          const dy = target.y - this.player.y;
          const dist = Math.hypot(dx, dy);
          if (dist > desiredRange + target.template.radius) {
            moveVx = (dx / dist) * this.derived.moveSpeed;
            moveVy = (dy / dist) * this.derived.moveSpeed;
            isAutomatedMoveIntent = true;
          } else {
            this.playerUnstuckTimer = 0;
            this.playerUnstuckConsecutive = 0;
            if (this.playerGlobalCd <= 0) {
              this.castSkill(skill.id);
            }
          }
        }
      }
    }

    const desiredSpeed = Math.hypot(moveVx, moveVy);
    if (desiredSpeed > 2) {
      const desiredAngle = Math.atan2(moveVy, moveVx);

      // Anti-stuck detection & lateral detour steering (> 0.6s minimal displacement)
      if (isAutomatedMoveIntent) {
        this.playerStuckTimer += dt;
        if (this.playerStuckTimer >= 0.6) {
          const moved = Math.hypot(
            this.player.x - this.playerLastCheckX,
            this.player.y - this.playerLastCheckY
          );
          if (moved < 18) {
            this.playerUnstuckConsecutive += 1;
            this.playerUnstuckAngle = this.pickBestDetourAngle(
              this.player.x,
              this.player.y,
              desiredAngle,
              16
            );
            this.playerUnstuckTimer = 0.78;
            this.playerUnstuckSide = this.playerUnstuckSide === 1 ? -1 : 1;

            // If repeatedly blocked during Auto-Hunt, mark target unreachable & switch to next reachable target
            if (this.player.autoSettings.autoHunt && this.playerUnstuckConsecutive >= 2) {
              if (this.targetMonsterId !== null) {
                this.unreachableMonsterUntil.set(this.targetMonsterId, this.worldTime + 6.0);
                this.targetMonsterId = null;
              }
              if (this.moveTarget !== null) {
                this.moveTarget = null;
              }
            }
          } else {
            this.playerUnstuckConsecutive = 0;
          }
          this.playerStuckTimer = 0;
          this.playerLastCheckX = this.player.x;
          this.playerLastCheckY = this.player.y;
        }

        if (this.playerUnstuckTimer > 0) {
          this.playerUnstuckTimer = Math.max(0, this.playerUnstuckTimer - dt);
          moveVx = Math.cos(this.playerUnstuckAngle) * this.derived.moveSpeed;
          moveVy = Math.sin(this.playerUnstuckAngle) * this.derived.moveSpeed;
        }
      } else {
        this.playerStuckTimer = 0;
        this.playerLastCheckX = this.player.x;
        this.playerLastCheckY = this.player.y;
      }

      this.playerMoving = true;
      this.playerFacing = Math.atan2(moveVy, moveVx);
      this.playerAnimPhase += dt * 11;
      const next = this.moveWithSlide(
        this.player.x,
        this.player.y,
        moveVx * dt,
        moveVy * dt,
        16,
        this.playerUnstuckSide
      );
      this.player.x = next.x;
      this.player.y = next.y;
    } else {
      this.playerMoving = false;
      this.playerAnimPhase += dt * 2.8;
      this.playerStuckTimer = 0;
      this.playerUnstuckTimer = 0;
      this.playerLastCheckX = this.player.x;
      this.playerLastCheckY = this.player.y;
    }
  }

  private runAutoHuntBrain(): void {
    // 1. Auto-cast ready buffs / heal if enabled
    if (this.player.autoSettings.autoBuff && this.playerGlobalCd <= 0) {
      for (const sid of this.getActiveSkillSlots()) {
        const s = getSkillDef(sid);
        if (s.isHeal && this.player.hp / this.derived.maxHp < 0.72 && (this.skillCooldowns[sid] ?? 0) <= 0) {
          if (this.castSkill(sid)) return;
        }
        if (s.isBuff && s.buffType && (this.skillCooldowns[sid] ?? 0) <= 0) {
          const hasBuff = this.activeBuffs.some((b) => b.type === s.buffType && b.remaining > 6);
          if (!hasBuff && checkSkillRequirements(this.player, s).met && this.player.mp >= s.mpCost) {
            if (this.castSkill(sid)) return;
          }
        }
      }
    }

    // 2. Walk toward nearby eligible drops according to Auto-Pickup filter (prioritizing high-value drops)
    if (this.player.autoSettings.autoLoot) {
      let bestDrop: GroundDropEntity | null = null;
      let bestPriority = -1;
      let bestDistSq = 360 * 360;
      for (const d of this.drops) {
        if (!shouldAutoPickupDrop(d, this.player.autoSettings, this.player.classId)) continue;
        if (!canAcceptAutoPickup(this.player, d)) continue;
        const distSq = (d.x - this.player.x) ** 2 + (d.y - this.player.y) ** 2;
        if (distSq >= 360 * 360 || distSq <= 54 * 54) continue;
        const priority = d.beamStrength >= 1.2 ? 2 : 1;
        if (priority > bestPriority || (priority === bestPriority && distSq < bestDistSq)) {
          bestPriority = priority;
          bestDistSq = distSq;
          bestDrop = d;
        }
      }
      if (bestDrop) {
        this.moveTarget = { x: bestDrop.x, y: bestDrop.y };
        return;
      }
    }

    // 2.5. Smart Blood Castle 4-stage Auto-Hunt objective navigation!
    if (this.bloodCastle && !this.bloodCastle.settled) {
      if (this.bloodCastle.stage === 'deliver_weapon') {
        if (this.bloodCastle.hasArchangelWeapon) {
          this.moveTarget = { x: 600, y: 1525 };
          return;
        }
        const relicDrop = this.drops.find((d) => d.item?.templateId === 'quest_archangel_weapon');
        if (relicDrop) {
          this.moveTarget = { x: relicDrop.x, y: relicDrop.y };
          return;
        }
      } else if (this.bloodCastle.stage === 'shatter_statue') {
        const statue = this.monsters.find((m) => m.eventTag?.kind === 'bc_statue' && m.alive && !m.invulnerable);
        if (statue) {
          this.targetMonsterId = statue.id;
          return;
        }
      } else if (this.bloodCastle.stage === 'break_gate') {
        const nearest = this.findNearestAliveMonster(this.player.x, this.player.y, 450);
        if (nearest) {
          this.targetMonsterId = nearest.id;
          return;
        }
        this.moveTarget = { x: 600, y: 1090 };
        return;
      }
    }

    // 2.6. Smart Phase 4 Chaos Castle Auto-Hunt (stay inside shrinking ring & fight AI rivals/monsters!)
    if (this.chaosCastle && !this.chaosCastle.settled) {
      const safeTargetR =
        this.chaosCastle.warningRingIndex !== null
          ? Math.max(120, this.chaosCastle.safeRadius - 125)
          : this.chaosCastle.safeRadius - 50;
      const distC = Math.hypot(
        this.player.x - CHAOS_CASTLE_CENTER_X,
        this.player.y - CHAOS_CASTLE_CENTER_Y
      );
      if (distC > safeTargetR) {
        this.moveTarget = { x: CHAOS_CASTLE_CENTER_X, y: CHAOS_CASTLE_CENTER_Y };
        return;
      }
      const aliveAi = this.chaosCastle.aiFighters.find((a) => a.alive);
      if (aliveAi) {
        const d = Math.hypot(aliveAi.x - this.player.x, aliveAi.y - this.player.y);
        if (d > 95) {
          this.moveTarget = { x: aliveAi.x, y: aliveAi.y };
        } else if (this.playerGlobalCd <= 0) {
          this.playerFacing = Math.atan2(aliveAi.y - this.player.y, aliveAi.x - this.player.x);
          this.castSkill(this.pickBestReadyAttackSkill().id);
        }
        return;
      }
    }

    // 2.7. Smart Phase 4 Illusion Temple 3v3 Auto-Hunt (grab Relic, deliver to Blue Altar, or intercept Red!)
    if (this.illusionTemple && !this.illusionTemple.settled) {
      const it = this.illusionTemple;
      if (it.relic.status === 'carried' && it.relic.carrierId === 'blue_player') {
        this.moveTarget = { x: BLUE_ALTAR_POS.x, y: BLUE_ALTAR_POS.y };
        return;
      }
      if (it.relic.status === 'pedestal' || it.relic.status === 'dropped') {
        this.moveTarget = { x: it.relic.x, y: it.relic.y };
        return;
      }
      const redEnemy = it.fighters.find((f) => f.alive && f.team === 'red');
      if (redEnemy) {
        const d = Math.hypot(redEnemy.x - this.player.x, redEnemy.y - this.player.y);
        if (d > 95) {
          this.moveTarget = { x: redEnemy.x, y: redEnemy.y };
        } else if (this.playerGlobalCd <= 0) {
          this.playerFacing = Math.atan2(redEnemy.y - this.player.y, redEnemy.x - this.player.x);
          this.castSkill(this.pickBestReadyAttackSkill().id);
        }
        return;
      }
    }

    // 3. Acquire nearest monster, or navigate toward nearest monster spot
    const current = this.targetMonsterId
      ? this.monsters.find((m) => m.id === this.targetMonsterId && m.alive)
      : null;
    if (!current) {
      const nearest = this.findNearestAliveMonster(this.player.x, this.player.y, 850, true);
      if (nearest) {
        this.targetMonsterId = nearest.id;
      } else if (this.map.spots.length > 0) {
        // Walk to nearest spot
        let bestSpot = this.map.spots[0];
        let bestD = Infinity;
        for (const sp of this.map.spots) {
          const d = (sp.x - this.player.x) ** 2 + (sp.y - this.player.y) ** 2;
          if (d < bestD) {
            bestD = d;
            bestSpot = sp;
          }
        }
        this.moveTarget = { x: bestSpot.x, y: bestSpot.y };
      }
    }
  }

  private pickBestReadyAttackSkill(): SkillDef {
    const slots = this.getActiveSkillSlots();
    for (const sid of slots) {
      const s = getSkillDef(sid);
      if (s.isBuff || s.isHeal) continue;
      if (!isSkillLearned(this.player, sid)) continue;
      if ((this.skillCooldowns[sid] ?? 0) > 0) continue;
      if (this.player.mp < s.mpCost) continue;
      if (!checkSkillRequirements(this.player, s).met) continue;
      return s;
    }
    return getSkillDef('basic_attack');
  }

  /** Dramatic 3D Chaos Goblin Forge synthesis burst VFX in the Three.js scene */
  triggerChaosForgeVfx(success: boolean): void {
    const budget = this.quality.getProfile().particleBudgetRatio;
    const px = this.player.x;
    const py = this.player.y;
    const primary = success ? '#facc15' : '#ef4444';
    const secondary = success ? '#c084fc' : '#f97316';
    this.particles.spawn('pillar', px, py, 0, 0, 38, 72, 0.95, primary, '#ffffff', 0, 0, budget);
    this.particles.spawn('ring', px, py, 0, 0, 14, 125, 0.8, primary, secondary, 0, 0, budget);
    this.particles.spawn('ring', px, py, 0, 0, 26, 95, 0.65, secondary, '#ffffff', 0, 0, budget);
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      this.particles.spawn(
        'spark',
        px + Math.cos(a) * 20,
        py + Math.sin(a) * 20,
        Math.cos(a) * (120 + (i % 3) * 45),
        Math.sin(a) * (120 + (i % 3) * 45),
        6,
        1,
        0.7,
        i % 2 === 0 ? primary : secondary,
        '#ffffff',
        0,
        0,
        budget
      );
    }
  }

  private updateMonsters(dt: number): void {
    const playerInSafe = this.isPointInSafeZone(this.player.x, this.player.y);

    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];

      if (!m.alive) {
        if (m.deathAnim > 0 && m.deathAnim < 1) {
          m.deathAnim = Math.min(1, m.deathAnim + dt * 1.45);
        }
        if (m.noRespawn) continue;
        m.respawnTimer -= dt;
        if (m.respawnTimer <= 0) {
          m.alive = true;
          m.hp = m.maxHp;
          m.x = m.homeX;
          m.y = m.homeY;
          m.aggroed = false;
          m.vx = 0;
          m.vy = 0;
          m.hitFlash = 0;
          m.deathAnim = 0;
          m.beamTimer = 0;
        }
        continue;
      }

      if (m.hitFlash > 0) m.hitFlash = Math.max(0, m.hitFlash - dt);
      if (m.beamTimer > 0) m.beamTimer = Math.max(0, m.beamTimer - dt);
      if (m.attackCooldown > 0) m.attackCooldown = Math.max(0, m.attackCooldown - dt);

      // Stationary Blood Castle objectives (Castle Gate & Crystal Statue) never move or attack
      if (m.template.isObjective) {
        m.vx = 0;
        m.vy = 0;
        m.sleeping = false;
        continue;
      }

      const dxP = this.player.x - m.x;
      const dyP = this.player.y - m.y;
      const distPlayerSq = dxP * dxP + dyP * dyP;

      // Sleep offscreen distant entities (performance budget spec)
      if (distPlayerSq > SLEEP_AI_DIST_SQ) {
        m.sleeping = true;
        m.aggroed = false;
        continue;
      }
      m.sleeping = false;

      // Tiered AI Hz: Near (<420px) at 25Hz (0.04s), Far (420–920px) at 6Hz (0.16s)
      const aiInterval = distPlayerSq <= NEAR_AI_DIST_SQ ? 0.04 : 0.16;
      m.aiTimer -= dt;

      if (m.aiTimer <= 0) {
        m.aiTimer = aiInterval;
        this.thinkMonster(m, dxP, dyP, distPlayerSq, playerInSafe, aiInterval);
      }

      // Integrate velocity with straight-line collision sliding
      const spd = Math.hypot(m.vx, m.vy);
      if (spd > 1) {
        m.animPhase += dt * 8.5;
        const next = this.moveWithSlide(m.x, m.y, m.vx * dt, m.vy * dt, m.template.radius);
        m.x = next.x;
        m.y = next.y;
      } else {
        m.animPhase += dt * 2.2;
      }
    }
  }

  private thinkMonster(
    m: MonsterEntity,
    dxP: number,
    dyP: number,
    distPlayerSq: number,
    playerInSafe: boolean,
    aiDt: number
  ): void {
    const distHomeSq = (m.x - m.homeX) ** 2 + (m.y - m.homeY) ** 2;

    // Leash back if player enters safe zone or monster wandered too far from spot
    if (playerInSafe || distHomeSq > (m.spot.radius + 320) ** 2) {
      m.aggroed = false;
    }

    // Active monsters aggro within aggroRange
    if (!m.aggroed && m.template.aggressive && !playerInSafe) {
      if (distPlayerSq <= m.template.aggroRange * m.template.aggroRange) {
        m.aggroed = true;
      }
    }

    if (m.aggroed) {
      const distP = Math.sqrt(distPlayerSq);
      const attackDist = m.template.attackRange + 16;

      if (distP <= attackDist) {
        m.vx = 0;
        m.vy = 0;
        m.facing = Math.atan2(dyP, dxP);
        if (m.attackCooldown <= 0) {
          m.attackCooldown = m.template.attackCooldown;
          this.executeMonsterAttack(m);
        }
        return;
      }

      // Straight-line chase + unstuck steering if stuck against an obstacle
      m.stuckTimer += aiDt;
      if (m.stuckTimer >= 0.45) {
        const movedSq = (m.x - m.lastCheckX) ** 2 + (m.y - m.lastCheckY) ** 2;
        if (movedSq < 25) {
          // Recalculate steering detour only when stuck!
          m.unstuckAngle = Math.atan2(dyP, dxP) + (Math.random() < 0.5 ? 1.15 : -1.15);
          m.unstuckTimer = 0.65;
        }
        m.lastCheckX = m.x;
        m.lastCheckY = m.y;
        m.stuckTimer = 0;
      }

      if (m.unstuckTimer > 0) {
        m.unstuckTimer -= aiDt;
        m.facing = m.unstuckAngle;
        m.vx = Math.cos(m.unstuckAngle) * m.template.moveSpeed;
        m.vy = Math.sin(m.unstuckAngle) * m.template.moveSpeed;
      } else {
        const nx = dxP / Math.max(1, distP);
        const ny = dyP / Math.max(1, distP);
        m.facing = Math.atan2(ny, nx);
        m.vx = nx * m.template.moveSpeed;
        m.vy = ny * m.template.moveSpeed;
      }
      return;
    }

    // Patrol around farming spot
    const dxPat = m.patrolX - m.x;
    const dyPat = m.patrolY - m.y;
    const distPat = Math.hypot(dxPat, dyPat);
    if (distPat <= 12) {
      m.vx = 0;
      m.vy = 0;
      m.patrolWait -= aiDt;
      if (m.patrolWait <= 0) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * (m.spot.radius * 0.72);
        m.patrolX = Math.max(80, Math.min(this.map.width - 80, m.spot.x + Math.cos(a) * r));
        m.patrolY = Math.max(80, Math.min(this.map.height - 80, m.spot.y + Math.sin(a) * r));
        m.patrolWait = 1.6 + Math.random() * 2.5;
      }
    } else {
      const patrolSpeed = m.template.moveSpeed * 0.45;
      m.facing = Math.atan2(dyPat, dxPat);
      m.vx = (dxPat / distPat) * patrolSpeed;
      m.vy = (dyPat / distPat) * patrolSpeed;
    }
  }

  private executeMonsterAttack(m: MonsterEntity): void {
    const res = computeMonsterAttackDamage(m.template, this.derived);
    const budget = this.quality.getProfile().particleBudgetRatio;
    if (
      m.template.bodyStyle === 'hydra' ||
      m.template.bodyStyle === 'ice_queen' ||
      m.template.bodyStyle === 'phoenix' ||
      m.template.bodyStyle === 'ice_golem' ||
      m.template.bodyStyle === 'kundun'
    ) {
      // Dramatic 3D laser / hydro-beam / frost-beam / Kundun dark-beam attack!
      m.beamTimer = 0.56;
      m.beamTargetX = this.player.x;
      m.beamTargetY = this.player.y;
      if (m.template.isWorldBoss) {
        const ringColor =
          m.template.bodyStyle === 'ice_golem'
            ? '#38bdf8'
            : m.template.bodyStyle === 'kundun'
              ? '#ef4444'
              : '#22d3ee';
        this.particles.spawn('ring', m.x, m.y, 0, 0, 20, 155, 0.65, ringColor, '#ffffff', 0, 0, budget);
        if (m.template.bodyStyle === 'kundun') {
          this.particles.spawn('pillar', this.player.x, this.player.y, 0, 0, 30, 56, 0.55, '#ef4444', '#f59e0b', 0, 0, budget);
        }
      }
    }
    if (m.template.attackRange > 80) {
      const a = Math.atan2(this.player.y - m.y, this.player.x - m.x);
      this.projectiles.spawn({
        fromPlayer: false,
        style: 'monster_orb',
        x: m.x,
        y: m.y,
        vx: Math.cos(a) * 280,
        vy: Math.sin(a) * 280,
        angle: a,
        maxAge: 0.55,
        radius: 10,
        color: m.template.glowColor ?? m.template.colorSecondary,
        accentColor: '#ffffff',
        skillId: 'basic_attack',
        piercing: false,
        wobblePhase: 0,
        wobbleAmp: 0,
        damageOverride: 0,
      });
    }

    if (res.dodged) {
      this.floatingTexts.spawn(this.player.x, this.player.y - 42, 'MISS', 'miss');
      return;
    }

    const mLvDiff = m.template.level - this.player.level;
    const mLvMult = mLvDiff <= 4 ? 1 : Math.min(2.2, 1 + (mLvDiff - 4) * 0.05);
    res.damage = Math.max(1, Math.round(res.damage * mLvMult));
    this.player.hp = Math.max(0, this.player.hp - res.damage);
    this.playerHitFlash = 0.16;
    this.floatingTexts.spawn(this.player.x, this.player.y - 42, `-${res.damage}`, 'player_hit');

    // Damage reflect affix!
    if (res.reflected > 0 && m.alive) {
      m.hp -= res.reflected;
      this.floatingTexts.spawn(m.x, m.y - m.template.radius - 8, `反 ${res.reflected}`, 'crit');
      if (m.hp <= 0) {
        this.handleMonsterDeath(m);
      }
    }

    // Player death -> safe respawn in town plaza (zero item loss, classic gentle single-player rule)
    if (this.player.hp <= 0) {
      this.player.hp = this.derived.maxHp;
      this.player.mp = this.derived.maxMp;
      this.player.x = this.map.spawnX;
      this.player.y = this.map.spawnY;
      this.moveTarget = null;
      this.targetMonsterId = null;
      this.player.autoSettings.autoHunt = false;
      this.callbacks.onToast?.(`重傷倒地！已送回「${this.map.name}」安全區回復狀態。`, 'danger');
      this.markDirty();
    }
  }

  private updateProjectiles(dt: number): void {
    let activeCount = 0;
    for (let i = 0; i < this.projectiles.capacity; i++) {
      const p = this.projectiles.items[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        continue;
      }

      if (p.wobbleAmp > 0) {
        const perpX = -Math.sin(p.angle);
        const perpY = Math.cos(p.angle);
        const wave = Math.sin(p.age * 16 + p.wobblePhase) * p.wobbleAmp * 26;
        p.x += (p.vx + perpX * wave) * dt;
        p.y += (p.vy + perpY * wave) * dt;
      } else {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      activeCount += 1;
    }
    this.projectiles.activeCount = activeCount;
  }

  private updateAmbientBiomeParticles(dt: number): void {
    this.ambientTimer += dt;
    const rate = this.map.biome === 'atlans_sea' ? 0.14 : 0.24;
    if (this.ambientTimer < rate) return;
    this.ambientTimer = 0;

    const budget = this.quality.getProfile().particleBudgetRatio;
    const rx = this.cameraX + (Math.random() - 0.5) * 680;
    const ry = this.cameraY + (Math.random() - 0.5) * 560;

    if (this.map.biome === 'atlans_sea') {
      // Rising ocean bubbles
      this.particles.spawn(
        'bubble',
        rx,
        ry + 120,
        (Math.random() - 0.5) * 14,
        -35 - Math.random() * 28,
        3 + Math.random() * 4,
        5,
        2.2,
        'rgba(165, 243, 252, 0.72)',
        '#ffffff',
        0,
        0,
        budget
      );
    } else if (this.map.biome === 'snow_village') {
      this.particles.spawn(
        'glow',
        rx,
        ry - 160,
        -18 + Math.random() * 12,
        48 + Math.random() * 24,
        3.2,
        2.2,
        2.4,
        '#f0f9ff',
        '#bae6fd',
        0,
        0,
        budget
      );
    } else if (this.map.biome === 'icarus_sky') {
      this.particles.spawn(
        'glow',
        rx,
        ry,
        14,
        -12,
        3.5,
        0.5,
        1.9,
        '#fde047',
        '#e0f2fe',
        0,
        0,
        budget
      );
    } else if (
      this.map.biome === 'lost_tower' ||
      this.map.biome === 'dungeon_crypt' ||
      this.map.biome === 'blood_castle' ||
      this.map.biome === 'devil_square'
    ) {
      this.particles.spawn(
        'spark',
        rx,
        ry + 80,
        (Math.random() - 0.5) * 18,
        -34 - Math.random() * 20,
        3,
        0.5,
        1.8,
        this.map.biome === 'blood_castle'
          ? '#f43f5e'
          : this.map.biome === 'devil_square'
            ? '#c084fc'
            : this.map.biome === 'lost_tower'
              ? '#f97316'
              : '#a855f7',
        '#fef08a',
        0,
        0,
        budget
      );
    } else {
      // Lorencia golden fireflies / pollen
      this.particles.spawn(
        'glow',
        rx,
        ry,
        (Math.random() - 0.5) * 16,
        -10 - Math.random() * 10,
        2.8,
        0.6,
        2.0,
        '#fef08a',
        '#bbf7d0',
        0,
        0,
        budget
      );
    }
  }

  getObstacleCollisionRadius(o: ObstacleDef): number {
    if (o.kind === 'house') {
      return o.radius * Math.max(0.82, Math.min(1.08, o.scale * 0.82));
    }
    return o.radius * 0.72;
  }

  private clampToMapBounds(x: number, y: number, prevY = y): { x: number; y: number } {
    let nx = Math.max(54, Math.min(this.map.width - 54, x));
    let ny = Math.max(54, Math.min(this.map.height - 54, y));

    // Blood Castle bridge rails & closed Castle Gate physical barrier!
    if (this.map.id === 'blood_castle') {
      nx = Math.max(465, Math.min(735, nx));
      ny = Math.max(330, Math.min(1630, ny));
      if (this.bloodCastle && !this.bloodCastle.gateBroken && prevY >= 1040 && ny < 1072) {
        ny = 1072;
      }
    } else if (this.map.id === 'devil_square') {
      // Octagonal arena bounds around Demon Altar (center 700,700, radius 470)
      const dxC = nx - 700;
      const dyC = ny - 700;
      const dC = Math.hypot(dxC, dyC);
      if (dC > 465) {
        nx = 700 + (dxC / dC) * 465;
        ny = 700 + (dyC / dC) * 465;
      }
    }
    return { x: nx, y: ny };
  }

  /**
   * Returns true if a circle of `entityRadius` at (x, y) is inside map bounds and clear of all obstacles.
   */
  isPositionWalkable(x: number, y: number, entityRadius = 16): boolean {
    const clamped = this.clampToMapBounds(x, y, y);
    if (Math.abs(clamped.x - x) > 0.5 || Math.abs(clamped.y - y) > 0.5) {
      return false;
    }
    const obs = this.map.obstacles;
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i];
      const minD = entityRadius + this.getObstacleCollisionRadius(o) - 0.5;
      const ox = x - o.x;
      const oy = y - o.y;
      if (ox * ox + oy * oy < minD * minD) {
        return false;
      }
    }
    return true;
  }

  /**
   * Multi-pass iterative collision resolution guaranteeing the returned position
   * is outside every obstacle and inside legal map bounds.
   */
  resolveObstacleCollisions(
    x: number,
    y: number,
    entityRadius: number,
    prevY = y
  ): { x: number; y: number } {
    let pos = this.clampToMapBounds(x, y, prevY);
    const obs = this.map.obstacles;

    for (let pass = 0; pass < 3; pass++) {
      let moved = false;
      for (let i = 0; i < obs.length; i++) {
        const o = obs[i];
        const minD = entityRadius + this.getObstacleCollisionRadius(o);
        const ox = pos.x - o.x;
        const oy = pos.y - o.y;
        const dSq = ox * ox + oy * oy;
        if (dSq < minD * minD) {
          if (dSq > 0.0001) {
            const d = Math.sqrt(dSq);
            const push = minD - d + 0.25;
            pos.x += (ox / d) * push;
            pos.y += (oy / d) * push;
          } else {
            pos.x += minD + 0.5;
          }
          moved = true;
        }
      }
      pos = this.clampToMapBounds(pos.x, pos.y, prevY);
      if (!moved) break;
    }
    return pos;
  }

  /**
   * Samples candidate lateral/escape angles around `desiredAngle` and returns the one
   * with the greatest obstacle-free clearance so the player cleanly escapes obstacle clusters.
   */
  private pickBestDetourAngle(
    x: number,
    y: number,
    desiredAngle: number,
    entityRadius: number
  ): number {
    const s = this.playerUnstuckSide;
    const offsets = [
      s * 0.96,
      -s * 0.96,
      s * 1.48,
      -s * 1.48,
      s * 2.15,
      -s * 2.15,
      s * 2.75,
      -s * 2.75,
    ];
    let bestAngle = desiredAngle + s * 1.15;
    let bestScore = -Infinity;

    for (const off of offsets) {
      const ang = desiredAngle + off;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      let clearance = 0;
      for (const probeDist of [26, 54, 88]) {
        if (this.isPositionWalkable(x + cos * probeDist, y + sin * probeDist, entityRadius)) {
          clearance += 1;
        } else {
          break;
        }
      }
      // Prefer high clearance first, then smaller angular deviation from desired path
      const score = clearance * 10 - Math.abs(off) * 0.8;
      if (score > bestScore) {
        bestScore = score;
        bestAngle = ang;
      }
    }
    return bestAngle;
  }

  /**
   * Gentle monster-player separation that guarantees neither the player nor any monster
   * is ever pushed inside an obstacle.
   */
  private resolveEntitySeparations(): void {
    const playerR = 16;
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (!m.alive || m.sleeping || m.template.isObjective) continue;
      const minD = playerR + m.template.radius * 0.78;
      const dx = this.player.x - m.x;
      const dy = this.player.y - m.y;
      const dSq = dx * dx + dy * dy;
      if (dSq < minD * minD) {
        const d = Math.sqrt(Math.max(0.0001, dSq));
        const nx = dSq > 0.0001 ? dx / d : 1;
        const ny = dSq > 0.0001 ? dy / d : 0;
        const overlap = minD - d;

        // Mostly push monster back, lightly nudge player, then enforce legal walkable zones for both!
        const nextP = this.resolveObstacleCollisions(
          this.player.x + nx * overlap * 0.25,
          this.player.y + ny * overlap * 0.25,
          playerR,
          this.player.y
        );
        const nextM = this.resolveObstacleCollisions(
          m.x - nx * overlap * 0.75,
          m.y - ny * overlap * 0.75,
          m.template.radius,
          m.y
        );
        this.player.x = nextP.x;
        this.player.y = nextP.y;
        m.x = nextM.x;
        m.y = nextM.y;
      }
    }
  }

  /**
   * Move entity with smooth tangential obstacle collision sliding and multi-pass resolution.
   */
  private moveWithSlide(
    x: number,
    y: number,
    dx: number,
    dy: number,
    entityRadius: number,
    preferSide: 1 | -1 = 1
  ): { x: number; y: number } {
    const moveLen = Math.hypot(dx, dy);
    let cand = this.clampToMapBounds(x + dx, y + dy, y);
    const obs = this.map.obstacles;

    // Detect primary blocking obstacle and project movement smoothly along its tangent
    let blocking: ObstacleDef | null = null;
    let maxPen = 0;
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i];
      const minD = entityRadius + this.getObstacleCollisionRadius(o);
      const ox = cand.x - o.x;
      const oy = cand.y - o.y;
      const dSq = ox * ox + oy * oy;
      if (dSq < minD * minD) {
        const pen = minD - Math.sqrt(Math.max(0.0001, dSq));
        if (pen > maxPen) {
          maxPen = pen;
          blocking = o;
        }
      }
    }

    if (blocking && moveLen > 0.001) {
      let rx = x - blocking.x;
      let ry = y - blocking.y;
      let rLen = Math.hypot(rx, ry);
      if (rLen < 0.001) {
        rx = cand.x - blocking.x;
        ry = cand.y - blocking.y;
        rLen = Math.hypot(rx, ry) || 1;
      }
      const nx = rx / rLen;
      const ny = ry / rLen;
      const dot = dx * nx + dy * ny;

      if (dot < 0) {
        let tx = dx - dot * nx;
        let ty = dy - dot * ny;
        const tLen = Math.hypot(tx, ty);

        if (tLen < moveLen * 0.45) {
          // Approaching nearly head-on: pick the clearer tangent side around the obstacle
          const t1x = -ny * preferSide;
          const t1y = nx * preferSide;
          const t2x = -t1x;
          const t2y = -t1y;
          const probe = Math.max(24, entityRadius + 10);
          const clear1 = this.isPositionWalkable(x + t1x * probe, y + t1y * probe, entityRadius);
          const clear2 = this.isPositionWalkable(x + t2x * probe, y + t2y * probe, entityRadius);
          const useFirst = clear1 || !clear2;
          tx = (useFirst ? t1x : t2x) * moveLen * 0.92;
          ty = (useFirst ? t1y : t2y) * moveLen * 0.92;
        } else {
          // Preserve smooth tangential sliding speed along the obstacle perimeter
          const boost = Math.min(1.0, (moveLen * 0.94) / tLen);
          tx *= boost;
          ty *= boost;
        }
        cand = this.clampToMapBounds(x + tx, y + ty, y);
      }
    }

    return this.resolveObstacleCollisions(cand.x, cand.y, entityRadius, y);
  }

  isPointInSafeZone(x: number, y: number): boolean {
    const sz = this.map.safeZone;
    const dx = x - sz.x;
    const dy = y - sz.y;
    return dx * dx + dy * dy <= sz.radius * sz.radius;
  }
}
