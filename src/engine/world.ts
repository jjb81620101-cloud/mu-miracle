import { getClassDisplayName } from '../data/classes';
import { getItemTemplate } from '../data/items';
import { getMapDef, MAPS } from '../data/maps';
import { getMonsterTemplate } from '../data/monsters';
import { getSkillDef } from '../data/skills';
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
  checkAndConsumeDungeonTicket,
  createBloodCastleRun,
  createDevilSquareRun,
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
import { addItemToInventory, createItemInstance, rollMonsterDrops } from '../systems/loot';
import type { ThrottledSaveManager } from '../systems/save';
import { isSkillLearned } from '../systems/skillBooks';
import {
  canFlyToIcarus,
  checkSkillRequirements,
  computeDerivedStats,
  getEquippedWeaponSkillId,
} from '../systems/stats';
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
  Phase3ExtensionState,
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

  // Phase 3 Active Dungeon Instances
  bloodCastle: BloodCastleRunState | null = null;
  devilSquare: DevilSquareRunState | null = null;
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

  private nextMonsterId = 1;
  private nextDropId = 1;
  private saveManager?: ThrottledSaveManager;
  private callbacks: WorldCallbacks;
  private ambientTimer = 0;
  private eventCheckAccum = 0;
  private dailyResetCheckAccum = 0;

  constructor(
    player: PlayerSaveData,
    saveManager?: ThrottledSaveManager,
    callbacks: WorldCallbacks = {},
    quality?: AdaptiveQualityController,
    initialPhase3?: Phase3ExtensionState
  ) {
    this.player = player;
    this.saveManager = saveManager;
    this.callbacks = callbacks;
    this.quality = quality ?? new AdaptiveQualityController();
    this.worldEvents = new WorldEventManager(initialPhase3);
    ensureDailyQuestsCurrent(this.worldEvents.phase3, this.player.level);
    this.saveManager?.setPhase3Provider(() => this.worldEvents.phase3);
    this.map = getMapDef(player.mapId);
    this.derived = computeDerivedStats(this.player, this.activeBuffs);
    this.player.hp = Math.min(this.derived.maxHp, Math.max(1, this.player.hp));
    this.player.mp = Math.min(this.derived.maxMp, Math.max(0, this.player.mp));
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
    this.populateMapMonsters();
    this.syncEventMonstersForCurrentMap();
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
        const hx = Math.max(90, Math.min(this.map.width - 90, spot.x + Math.cos(angle) * dist));
        const hy = Math.max(90, Math.min(this.map.height - 90, spot.y + Math.sin(angle) * dist));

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
    this.populateMapMonsters();
    this.syncEventMonstersForCurrentMap();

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
    return this.map.id === 'blood_castle' || this.map.id === 'devil_square';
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
      [540, 1260, 'bc_skeleton_knight'],
      [660, 1250, 'bc_skeleton_knight'],
      [560, 1140, 'bc_magic_skeleton'],
      [640, 1135, 'bc_magic_skeleton'],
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
    for (let i = 0; i < count; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = 505 + col * 95 + (row % 2) * 18;
      const cy = 870 - row * 115;
      const tplId = i % 2 === 0 ? 'bc_skeleton_knight' : 'bc_magic_skeleton';
      this.spawnDynamicMonster(tplId, cx, cy, {
        eventTag: { kind: 'bc_courtyard' },
        statScale: this.bloodCastle.spec.statScale,
        levelOverride: this.bloodCastle.spec.monsterLevel + 2,
        noRespawn: true,
        spotRadius: 180,
        aggroed: true,
      });
      this.particles.spawn('ring', cx, cy, 0, 0, 10, 46, 0.5, '#f43f5e', '#fde047');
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
      title: `🔥 已進入【${run.spec.label}】`,
      body: '限時多波次怪物湧入！瘋狂擊殺累積積分，挑戰【本機模擬】排名第一！',
      mapId: 'devil_square',
    });
    this.markDirty();
    return { ok: true };
  }

  spawnDevilSquareWave(wave: number): void {
    if (!this.devilSquare) return;
    const scale = this.devilSquare.spec.statScale * (1 + (wave - 1) * 0.22);
    const baseLv = this.devilSquare.spec.monsterLevel + (wave - 1) * 3;
    const count = wave === 4 ? 7 : 6 + wave;

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + wave * 0.4;
      const dist = i === 0 && wave === 4 ? 110 : 210 + (i % 3) * 70;
      const sx = 700 + Math.cos(a) * dist;
      const sy = 700 + Math.sin(a) * dist;
      const tplId =
        wave === 4 && i === 0
          ? 'ds_overlord'
          : wave >= 3 || i % 2 === 1
            ? 'ds_reaper'
            : 'ds_vanguard';
      this.spawnDynamicMonster(tplId, sx, sy, {
        eventTag: { kind: 'ds_wave', wave },
        statScale: scale,
        levelOverride: baseLv,
        noRespawn: true,
        spotRadius: 420,
        aggroed: true,
      });
      this.particles.spawn('ring', sx, sy, 0, 0, 12, 54, 0.55, '#c084fc', '#ef4444');
    }

    this.callbacks.onToast?.(
      wave === 4
        ? '👹 最終第 4 波：惡魔廣場領主率軍降臨！'
        : `🔥 惡魔廣場第 ${wave} 波魔物湧入！`,
      wave === 4 ? 'danger' : 'gold'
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
    this.callbacks.onInstanceSettled?.(summary);
    return summary;
  }

  exitInstance(): void {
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

    // 2. Check Ground Drop tap
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      const dx = worldX - d.x;
      const dy = worldY - d.y;
      if (dx * dx + dy * dy <= 32 * 32) {
        const pdx = this.player.x - d.x;
        const pdy = this.player.y - d.y;
        if (pdx * pdx + pdy * pdy <= 110 * 110) {
          this.pickupDrop(i);
        } else {
          this.setMoveTarget(d.x, d.y);
        }
        return;
      }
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

  findNearestAliveMonster(x: number, y: number, maxDist: number): MonsterEntity | null {
    let best: MonsterEntity | null = null;
    let bestDistSq = maxDist * maxDist;
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (!m.alive || m.invulnerable) continue;
      const dx = m.x - x;
      const dy = m.y - y;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        best = m;
      }
    }
    return best;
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
        // Unlock Crystal Statue!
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

    // EXP with authentic level-difference decay
    const gainedExp = calculateEffectiveExp(
      monster.template.exp,
      this.player.level,
      monster.template.level
    );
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

  pickupDrop(index: number): boolean {
    const drop = this.drops[index];
    if (!drop) return false;
    if (drop.zen) {
      this.player.zen += drop.zen;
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
      const tpl = getItemTemplate(drop.item.templateId);
      if (tpl.category === 'quest') {
        recordQuestTokenCollected(this.player, drop.item.templateId);
      }
      const added = addItemToInventory(this.player, drop.item);
      if (!added) {
        this.callbacks.onToast?.('背包已滿！請先清理或擴充倉庫頁。', 'danger');
        return false;
      }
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

    // Update projectiles, particles, floating texts
    this.updateProjectiles(dt);
    this.particles.update(dt);
    this.floatingTexts.update(dt);

    // Ground drops expiry + auto-pickup
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      if (d.age >= d.maxAge) {
        this.drops.splice(i, 1);
        continue;
      }
      const dx = this.player.x - d.x;
      const dy = this.player.y - d.y;
      const pickupRadius = this.player.autoSettings.autoLoot ? 78 : 34;
      if (dx * dx + dy * dy <= pickupRadius * pickupRadius) {
        this.pickupDrop(i);
      }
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
      if (timeExpired || (this.devilSquare.wave >= this.devilSquare.maxWaves && aliveCount === 0 && this.devilSquare.waveTimerSec >= 2.5)) {
        this.finishDevilSquareNow();
        return;
      }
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

    // 1. Direct manual joystick / keyboard overrides moveTarget
    const jLen = Math.hypot(this.joystickVec.x, this.joystickVec.y);
    if (jLen > 0.08) {
      this.moveTarget = null;
      this.pendingNpcId = null;
      const nx = this.joystickVec.x / Math.max(1, jLen);
      const ny = this.joystickVec.y / Math.max(1, jLen);
      moveVx = nx * this.derived.moveSpeed;
      moveVy = ny * this.derived.moveSpeed;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.player.x;
      const dy = this.moveTarget.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 10) {
        this.moveTarget = null;
      } else {
        moveVx = (dx / dist) * this.derived.moveSpeed;
        moveVy = (dy / dist) * this.derived.moveSpeed;
      }
    } else {
      // 2. Auto-Hunt or Manual Targeted Combat
      if (this.player.autoSettings.autoHunt) {
        this.runAutoHuntBrain();
      }

      // If we have a combat target, walk into range and attack!
      if (this.targetMonsterId !== null) {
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
          } else if (this.playerGlobalCd <= 0) {
            this.castSkill(skill.id);
          }
        }
      }
    }

    const speed = Math.hypot(moveVx, moveVy);
    if (speed > 2) {
      this.playerMoving = true;
      this.playerFacing = Math.atan2(moveVy, moveVx);
      this.playerAnimPhase += dt * 11;
      const next = this.moveWithSlide(this.player.x, this.player.y, moveVx * dt, moveVy * dt, 16);
      this.player.x = next.x;
      this.player.y = next.y;
    } else {
      this.playerMoving = false;
      this.playerAnimPhase += dt * 2.8;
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

    // 2. Pick nearby high-value drop first
    if (this.player.autoSettings.autoLoot) {
      for (const d of this.drops) {
        if (d.beamStrength >= 1.2) {
          const distSq = (d.x - this.player.x) ** 2 + (d.y - this.player.y) ** 2;
          if (distSq < 340 * 340 && distSq > 65 * 65) {
            this.moveTarget = { x: d.x, y: d.y };
            return;
          }
        }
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

    // 3. Acquire nearest monster, or navigate toward nearest monster spot
    const current = this.targetMonsterId
      ? this.monsters.find((m) => m.id === this.targetMonsterId && m.alive)
      : null;
    if (!current) {
      const nearest = this.findNearestAliveMonster(this.player.x, this.player.y, 850);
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

  /**
   * Move entity with smooth obstacle collision sliding (zero full A* needed!).
   */
  private moveWithSlide(
    x: number,
    y: number,
    dx: number,
    dy: number,
    entityRadius: number
  ): { x: number; y: number } {
    let nx = Math.max(54, Math.min(this.map.width - 54, x + dx));
    let ny = Math.max(54, Math.min(this.map.height - 54, y + dy));

    // Blood Castle bridge rails & closed Castle Gate physical barrier!
    if (this.map.id === 'blood_castle') {
      nx = Math.max(465, Math.min(735, nx));
      ny = Math.max(330, Math.min(1630, ny));
      if (this.bloodCastle && !this.bloodCastle.gateBroken && y >= 1040 && ny < 1072) {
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

    const obs = this.map.obstacles;
    for (let i = 0; i < obs.length; i++) {
      const o = obs[i];
      const minD = entityRadius + o.radius * 0.72;
      const ox = nx - o.x;
      const oy = ny - o.y;
      const dSq = ox * ox + oy * oy;
      if (dSq < minD * minD && dSq > 0.0001) {
        const d = Math.sqrt(dSq);
        const push = minD - d;
        nx += (ox / d) * push;
        ny += (oy / d) * push;
      }
    }
    return { x: nx, y: ny };
  }

  isPointInSafeZone(x: number, y: number): boolean {
    const sz = this.map.safeZone;
    const dx = x - sz.x;
    const dy = y - sz.y;
    return dx * dx + dy * dy <= sz.radius * sz.radius;
  }
}
