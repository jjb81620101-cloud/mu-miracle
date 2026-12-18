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
import { ExtensionRegistry } from '../systems/extensions';
import { awardExperience, calculateEffectiveExp } from '../systems/leveling';
import { addItemToInventory, rollMonsterDrops } from '../systems/loot';
import type { ThrottledSaveManager } from '../systems/save';
import { isSkillLearned } from '../systems/skillBooks';
import {
  canFlyToIcarus,
  checkSkillRequirements,
  computeDerivedStats,
  getEquippedWeaponSkillId,
} from '../systems/stats';
import type {
  ActiveBuff,
  DerivedStats,
  ItemInstance,
  MapDef,
  MapId,
  MonsterSpotDef,
  MonsterTemplate,
  NpcDef,
  PlayerSaveData,
  SkillDef,
} from '../types/game';
import { FloatingTextPool, ParticlePool, ProjectilePool } from './pools';
import { AdaptiveQualityController } from './quality';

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
  beamTimer: number; // >0 = Hydra / Boss firing 3D laser beam!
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

  constructor(
    player: PlayerSaveData,
    saveManager?: ThrottledSaveManager,
    callbacks: WorldCallbacks = {},
    quality?: AdaptiveQualityController
  ) {
    this.player = player;
    this.saveManager = saveManager;
    this.callbacks = callbacks;
    this.quality = quality ?? new AdaptiveQualityController();
    this.map = getMapDef(player.mapId);
    this.derived = computeDerivedStats(this.player, this.activeBuffs);
    this.player.hp = Math.min(this.derived.maxHp, Math.max(1, this.player.hp));
    this.player.mp = Math.min(this.derived.maxMp, Math.max(0, this.player.mp));
    this.cameraX = this.player.x;
    this.cameraY = this.player.y;
    this.populateMapMonsters();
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
    this.populateMapMonsters();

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
      if (!m.alive) continue;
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
    monster.respawnTimer = monster.template.isBoss ? 18 : 6.5;
    if (this.targetMonsterId === monster.id) {
      this.targetMonsterId = null;
    }

    this.player.killsTotal += 1;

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
      this.markDirty();
      return true;
    }
    if (drop.item) {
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

    // Extension tick + throttled save flush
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
    if (m.template.bodyStyle === 'hydra' || m.template.bodyStyle === 'ice_queen' || m.template.bodyStyle === 'phoenix') {
      // Dramatic 3D laser / hydro-beam attack (Mu_sea.wmv Sea Demon Hydra tribute!)
      m.beamTimer = 0.52;
      m.beamTargetX = this.player.x;
      m.beamTargetY = this.player.y;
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
    } else if (this.map.biome === 'lost_tower' || this.map.biome === 'dungeon_crypt') {
      this.particles.spawn(
        'spark',
        rx,
        ry + 80,
        (Math.random() - 0.5) * 18,
        -34 - Math.random() * 20,
        3,
        0.5,
        1.8,
        this.map.biome === 'lost_tower' ? '#f97316' : '#a855f7',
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
