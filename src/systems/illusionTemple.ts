import type {
  ClassId,
  MapId,
  Phase4ExtensionState,
  PlayerSaveData,
} from '../types/game';
import type { InstanceRewardSummary } from './instances';
import { awardExperience } from './leveling';
import { addItemToInventory, createItemInstance } from './loot';
import { isEphemeralInstanceMap } from './save';

export type TempleTeam = 'blue' | 'red';

export const ILLUSION_TEMPLE_WIDTH = 1600;
export const ILLUSION_TEMPLE_HEIGHT = 1100;
export const BLUE_ALTAR_POS = { x: 250, y: 550 };
export const RED_ALTAR_POS = { x: 1350, y: 550 };
export const RELIC_PEDESTAL_POS = { x: 800, y: 550 };
export const ALTAR_SCORE_RADIUS = 88;
export const RELIC_PICKUP_RADIUS = 58;
export const ILLUSION_TEMPLE_TARGET_SCORE = 3;

export interface TempleFighter {
  id: string;
  name: string;
  team: TempleTeam;
  classId: ClassId;
  signatureSkillId: string;
  isPlayerControlled: boolean;
  isSimulated: boolean;
  x: number;
  y: number;
  spawnX: number;
  spawnY: number;
  facing: number;
  hp: number;
  maxHp: number;
  atk: number;
  moveSpeed: number;
  alive: boolean;
  respawnTimer: number;
  moving: boolean;
  animPhase: number;
  attackAnim: number;
  hitFlash: number;
  skillCd: number;
  kills: number;
  captures: number;
}

export interface TempleRelicState {
  x: number;
  y: number;
  status: 'pedestal' | 'carried' | 'dropped' | 'respawning';
  carrierId: string | null;
  carrierTeam: TempleTeam | null;
  respawnTimer: number;
}

export interface IllusionTempleRunState {
  tier: 1 | 2 | 3 | 4 | 5;
  timeLimitSec: number;
  timeRemainingSec: number;
  elapsedSec: number;
  targetScore: number;
  blueScore: number;
  redScore: number;
  relic: TempleRelicState;
  /** 3v3 Roster: 3 Blue (Player + 2 Allied AI) vs 3 Red (3 Enemy AI) */
  fighters: TempleFighter[];
  returnMapId: MapId;
  returnX: number;
  returnY: number;
  settled: boolean;
  result?: InstanceRewardSummary;
}

export function createIllusionTempleRun(
  player: PlayerSaveData,
  playerMaxHp: number,
  returnMapId: MapId,
  returnX: number,
  returnY: number
): IllusionTempleRunState {
  const tier = (Math.min(5, Math.max(1, Math.ceil(player.level / 60))) as 1 | 2 | 3 | 4 | 5);
  const aiHp = Math.max(420, Math.round(playerMaxHp * 1.3 + player.level * 26));
  const aiAtk = Math.max(30, Math.round(24 + player.level * 4.0));

  const fighters: TempleFighter[] = [
    // Blue Team (聖光聯盟 — 3 combatants)
    {
      id: 'blue_player',
      name: player.name,
      team: 'blue',
      classId: player.classId,
      signatureSkillId: 'twisting_slash',
      isPlayerControlled: true,
      isSimulated: false,
      x: 320,
      y: 550,
      spawnX: 320,
      spawnY: 550,
      facing: 0,
      hp: playerMaxHp,
      maxHp: playerMaxHp,
      atk: aiAtk * 1.15,
      moveSpeed: 185,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 0,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 0,
      kills: 0,
      captures: 0,
    },
    {
      id: 'blue_ai_1',
      name: '聖光騎士・艾德里安 [本機模擬]',
      team: 'blue',
      classId: 'dk',
      signatureSkillId: 'twisting_slash',
      isPlayerControlled: false,
      isSimulated: true,
      x: 360,
      y: 430,
      spawnX: 360,
      spawnY: 430,
      facing: 0,
      hp: Math.round(aiHp * 1.15),
      maxHp: Math.round(aiHp * 1.15),
      atk: Math.round(aiAtk * 1.05),
      moveSpeed: 172,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 0.8,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 0.6,
      kills: 0,
      captures: 0,
    },
    {
      id: 'blue_ai_2',
      name: '聖光智弓・菲奧娜 [本機模擬]',
      team: 'blue',
      classId: 'fe',
      signatureSkillId: 'triple_shot',
      isPlayerControlled: false,
      isSimulated: true,
      x: 360,
      y: 670,
      spawnX: 360,
      spawnY: 670,
      facing: 0,
      hp: Math.round(aiHp * 1.08),
      maxHp: Math.round(aiHp * 1.08),
      atk: Math.round(aiAtk * 1.05),
      moveSpeed: 176,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 1.6,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 0.9,
      kills: 0,
      captures: 0,
    },

    // Red Team (暗影教團 — 3 AI combatants)
    {
      id: 'red_ai_1',
      name: '暗影魔劍・莫德雷德 [本機模擬]',
      team: 'red',
      classId: 'mg',
      signatureSkillId: 'power_slash',
      isPlayerControlled: false,
      isSimulated: true,
      x: 1240,
      y: 550,
      spawnX: 1240,
      spawnY: 550,
      facing: Math.PI,
      hp: Math.round(aiHp * 1.30),
      maxHp: Math.round(aiHp * 1.30),
      atk: Math.round(aiAtk * 1.24),
      moveSpeed: 174,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 0.4,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 0.7,
      kills: 0,
      captures: 0,
    },
    {
      id: 'red_ai_2',
      name: '暗影法師・維拉 [本機模擬]',
      team: 'red',
      classId: 'dw',
      signatureSkillId: 'evil_spirits',
      isPlayerControlled: false,
      isSimulated: true,
      x: 1220,
      y: 430,
      spawnX: 1220,
      spawnY: 430,
      facing: Math.PI,
      hp: Math.round(aiHp * 1.18),
      maxHp: Math.round(aiHp * 1.18),
      atk: Math.round(aiAtk * 1.25),
      moveSpeed: 170,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 1.1,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 1.0,
      kills: 0,
      captures: 0,
    },
    {
      id: 'red_ai_3',
      name: '暗影聖導・凱撒 [本機模擬]',
      team: 'red',
      classId: 'dl',
      signatureSkillId: 'fire_burst',
      isPlayerControlled: false,
      isSimulated: true,
      x: 1220,
      y: 670,
      spawnX: 1220,
      spawnY: 670,
      facing: Math.PI,
      hp: Math.round(aiHp * 1.24),
      maxHp: Math.round(aiHp * 1.24),
      atk: Math.round(aiAtk * 1.20),
      moveSpeed: 172,
      alive: true,
      respawnTimer: 0,
      moving: false,
      animPhase: 1.9,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 1.1,
      kills: 0,
      captures: 0,
    },
  ];

  return {
    tier,
    timeLimitSec: 120,
    timeRemainingSec: 120,
    elapsedSec: 0,
    targetScore: ILLUSION_TEMPLE_TARGET_SCORE,
    blueScore: 0,
    redScore: 0,
    relic: {
      x: RELIC_PEDESTAL_POS.x,
      y: RELIC_PEDESTAL_POS.y,
      status: 'pedestal',
      carrierId: null,
      carrierTeam: null,
      respawnTimer: 0,
    },
    fighters,
    returnMapId: isEphemeralInstanceMap(returnMapId) ? 'lorencia' : returnMapId,
    returnX,
    returnY,
    settled: false,
  };
}

export interface IllusionTempleTickEvents {
  pickedUpBy?: TempleFighter;
  droppedAt?: { x: number; y: number };
  scoredTeam?: TempleTeam;
  scoredBy?: TempleFighter;
  combatHits: Array<{
    attacker: TempleFighter;
    victim: TempleFighter;
    damage: number;
    killed: boolean;
  }>;
  matchEnded: boolean;
}

/**
 * Pure simulation step for Illusion Temple 3v3 Capture-the-Relic!
 * Handles:
 * - Syncing player fighter position/HP
 * - AI movement & combat (3v3 Blue vs Red: grab relic, escort carrier, intercept enemy carrier!)
 * - Relic pickup, carrying, drop-on-death, altar scoring & pedestal respawn
 */
export function tickIllusionTempleRun(
  run: IllusionTempleRunState,
  dt: number,
  playerState?: { x: number; y: number; hp: number; maxHp: number; facing: number; autoControlPlayer?: boolean }
): IllusionTempleTickEvents {
  const events: IllusionTempleTickEvents = {
    combatHits: [],
    matchEnded: false,
  };
  if (run.settled) return events;

  run.elapsedSec += dt;
  run.timeRemainingSec = Math.max(0, run.timeRemainingSec - dt);

  const playerFighter = run.fighters.find((f) => f.id === 'blue_player');
  if (playerFighter && playerState && !playerState.autoControlPlayer) {
    playerFighter.x = playerState.x;
    playerFighter.y = playerState.y;
    playerFighter.hp = playerState.hp;
    playerFighter.maxHp = playerState.maxHp;
    playerFighter.facing = playerState.facing;
    playerFighter.alive = playerState.hp > 0;
  }

  // Handle Relic respawn timer
  if (run.relic.status === 'respawning') {
    run.relic.respawnTimer -= dt;
    if (run.relic.respawnTimer <= 0) {
      run.relic.status = 'pedestal';
      run.relic.x = RELIC_PEDESTAL_POS.x;
      run.relic.y = RELIC_PEDESTAL_POS.y;
      run.relic.carrierId = null;
      run.relic.carrierTeam = null;
    }
  }

  // Update each fighter
  for (const f of run.fighters) {
    if (f.hitFlash > 0) f.hitFlash = Math.max(0, f.hitFlash - dt);
    if (f.attackAnim > 0) f.attackAnim = Math.max(0, f.attackAnim - dt);
    if (f.skillCd > 0) f.skillCd = Math.max(0, f.skillCd - dt);

    if (!f.alive) {
      f.respawnTimer -= dt;
      if (f.respawnTimer <= 0) {
        f.alive = true;
        f.hp = f.maxHp;
        f.x = f.spawnX;
        f.y = f.spawnY;
      }
      continue;
    }

    // Run AI brain for all AI fighters (and optionally blue_player in pure simulation tests)
    const runAi = !f.isPlayerControlled || Boolean(playerState?.autoControlPlayer);
    if (runAi) {
      stepTempleFighterAi(run, f, dt, events);
    }
  }

  // Relic Pickup check (when at pedestal or dropped)
  if (run.relic.status === 'pedestal' || run.relic.status === 'dropped') {
    for (const f of run.fighters) {
      if (!f.alive) continue;
      const dx = f.x - run.relic.x;
      const dy = f.y - run.relic.y;
      if (dx * dx + dy * dy <= RELIC_PICKUP_RADIUS * RELIC_PICKUP_RADIUS) {
        run.relic.status = 'carried';
        run.relic.carrierId = f.id;
        run.relic.carrierTeam = f.team;
        events.pickedUpBy = f;
        break;
      }
    }
  }

  // Relic Carrying & Altar Delivery check
  if (run.relic.status === 'carried' && run.relic.carrierId) {
    const carrier = run.fighters.find((f) => f.id === run.relic.carrierId);
    if (!carrier || !carrier.alive) {
      run.relic.status = 'dropped';
      run.relic.carrierId = null;
      run.relic.carrierTeam = null;
      events.droppedAt = { x: run.relic.x, y: run.relic.y };
    } else {
      run.relic.x = carrier.x;
      run.relic.y = carrier.y;
      const homeAltar = carrier.team === 'blue' ? BLUE_ALTAR_POS : RED_ALTAR_POS;
      const dx = carrier.x - homeAltar.x;
      const dy = carrier.y - homeAltar.y;
      if (dx * dx + dy * dy <= ALTAR_SCORE_RADIUS * ALTAR_SCORE_RADIUS) {
        if (carrier.team === 'blue') {
          run.blueScore += 1;
        } else {
          run.redScore += 1;
        }
        carrier.captures += 1;
        events.scoredTeam = carrier.team;
        events.scoredBy = carrier;

        run.relic.status = 'respawning';
        run.relic.carrierId = null;
        run.relic.carrierTeam = null;
        run.relic.x = RELIC_PEDESTAL_POS.x;
        run.relic.y = RELIC_PEDESTAL_POS.y;
        run.relic.respawnTimer = 2.0;
      }
    }
  }

  if (
    run.blueScore >= run.targetScore ||
    run.redScore >= run.targetScore ||
    run.timeRemainingSec <= 0
  ) {
    events.matchEnded = true;
  }

  return events;
}

function stepTempleFighterAi(
  run: IllusionTempleRunState,
  f: TempleFighter,
  dt: number,
  events: IllusionTempleTickEvents
): void {
  const isCarrier = run.relic.status === 'carried' && run.relic.carrierId === f.id;
  const homeAltar = f.team === 'blue' ? BLUE_ALTAR_POS : RED_ALTAR_POS;

  // Find nearest alive enemy
  let nearestEnemy: TempleFighter | null = null;
  let nearestEnemyDist = Infinity;
  let enemyCarrier: TempleFighter | null = null;

  for (const other of run.fighters) {
    if (!other.alive || other.team === f.team) continue;
    const d = Math.hypot(other.x - f.x, other.y - f.y);
    if (d < nearestEnemyDist) {
      nearestEnemyDist = d;
      nearestEnemy = other;
    }
    if (run.relic.status === 'carried' && run.relic.carrierId === other.id) {
      enemyCarrier = other;
    }
  }

  const attackRange = f.classId === 'fe' || f.classId === 'dw' ? 195 : 88;
  const combatTarget = enemyCarrier && Math.hypot(enemyCarrier.x - f.x, enemyCarrier.y - f.y) < 320
    ? enemyCarrier
    : nearestEnemy;

  // Decide destination
  let goalX = RELIC_PEDESTAL_POS.x;
  let goalY = RELIC_PEDESTAL_POS.y;

  if (isCarrier) {
    // Sprint straight back to home altar with the Sacred Relic!
    goalX = homeAltar.x;
    goalY = homeAltar.y;
  } else if (run.relic.status === 'pedestal' || run.relic.status === 'dropped') {
    goalX = run.relic.x;
    goalY = run.relic.y;
  } else if (run.relic.status === 'carried' && run.relic.carrierTeam === f.team) {
    // Escort friendly carrier
    const carrier = run.fighters.find((c) => c.id === run.relic.carrierId);
    if (carrier) {
      goalX = carrier.x + (f.team === 'blue' ? 55 : -55);
      goalY = carrier.y + (f.id.endsWith('1') ? -48 : 48);
    }
  } else if (enemyCarrier) {
    // Intercept enemy relic carrier!
    goalX = enemyCarrier.x;
    goalY = enemyCarrier.y;
  }

  // Attack if enemy in range (carriers prioritize running unless very close)
  if (combatTarget && (!isCarrier || Math.hypot(combatTarget.x - f.x, combatTarget.y - f.y) <= attackRange)) {
    const dist = Math.hypot(combatTarget.x - f.x, combatTarget.y - f.y);
    if (dist <= attackRange && f.skillCd <= 0) {
      f.skillCd = 0.9;
      f.attackAnim = 0.28;
      f.facing = Math.atan2(combatTarget.y - f.y, combatTarget.x - f.x);
      const dmg = Math.max(8, Math.round(f.atk * (0.9 + (f.animPhase % 0.3))));
      combatTarget.hp = Math.max(0, combatTarget.hp - dmg);
      combatTarget.hitFlash = 0.16;
      const killed = combatTarget.hp <= 0;
      if (killed) {
        combatTarget.alive = false;
        combatTarget.respawnTimer = combatTarget.team === 'red' ? 3.4 : 4.2;
        f.kills += 1;
        if (run.relic.status === 'carried' && run.relic.carrierId === combatTarget.id) {
          run.relic.status = 'dropped';
          run.relic.carrierId = null;
          run.relic.carrierTeam = null;
          run.relic.x = combatTarget.x;
          run.relic.y = combatTarget.y;
          events.droppedAt = { x: combatTarget.x, y: combatTarget.y };
        }
      }
      events.combatHits.push({ attacker: f, victim: combatTarget, damage: dmg, killed });
    }
  }

  const dx = goalX - f.x;
  const dy = goalY - f.y;
  const dist = Math.hypot(dx, dy);
  if (dist > 14) {
    const spd = f.moveSpeed * (isCarrier ? 0.86 : 1.0);
    f.x = Math.max(90, Math.min(ILLUSION_TEMPLE_WIDTH - 90, f.x + (dx / dist) * spd * dt));
    f.y = Math.max(90, Math.min(ILLUSION_TEMPLE_HEIGHT - 90, f.y + (dy / dist) * spd * dt));
    f.facing = Math.atan2(dy, dx);
    f.moving = true;
    f.animPhase += dt * 9.5;
  } else {
    f.moving = false;
    f.animPhase += dt * 2.4;
  }
}

export function applyDamageToTempleFighter(
  run: IllusionTempleRunState,
  victimId: string,
  damage: number,
  attackerId: string = 'blue_player'
): { hit: boolean; killed: boolean; droppedRelic: boolean } {
  const victim = run.fighters.find((f) => f.id === victimId && f.alive);
  if (!victim) return { hit: false, killed: false, droppedRelic: false };
  victim.hp = Math.max(0, victim.hp - Math.max(1, Math.round(damage)));
  victim.hitFlash = 0.16;
  if (victim.hp > 0) return { hit: true, killed: false, droppedRelic: false };

  victim.alive = false;
  victim.respawnTimer = 4.0;
  const attacker = run.fighters.find((f) => f.id === attackerId);
  if (attacker) attacker.kills += 1;

  let droppedRelic = false;
  if (run.relic.status === 'carried' && run.relic.carrierId === victim.id) {
    run.relic.status = 'dropped';
    run.relic.carrierId = null;
    run.relic.carrierTeam = null;
    run.relic.x = victim.x;
    run.relic.y = victim.y;
    droppedRelic = true;
  }
  return { hit: true, killed: true, droppedRelic };
}

export function settleIllusionTempleRun(
  run: IllusionTempleRunState,
  player: PlayerSaveData,
  phase4: Phase4ExtensionState
): InstanceRewardSummary {
  if (run.settled && run.result) return run.result;
  run.settled = true;

  const victory = run.blueScore >= run.redScore && run.blueScore > 0;
  const draw = run.blueScore === run.redScore;
  const tierScale = 1 + (run.tier - 1) * 0.85;
  const expGained = Math.round((victory ? 7600 : draw ? 4600 : 3000) * tierScale + run.blueScore * 1100);
  const zenGained = Math.round((victory ? 25000 : draw ? 15000 : 10000) * tierScale + run.blueScore * 2500);
  const lv = awardExperience(player, expGained);
  player.zen += zenGained;

  const itemsGranted: string[] = [];
  const soulQty = victory ? 2 + run.tier : 1;
  addItemToInventory(player, createItemInstance('jewel_soul', { quantity: soulQty }));
  itemsGranted.push(`靈魂寶石 ×${soulQty}`);
  addItemToInventory(player, createItemInstance('jewel_life', { quantity: victory ? 2 : 1 }));
  itemsGranted.push(`生命寶石 ×${victory ? 2 : 1}`);

  if (victory) {
    const boxId = `box_kundun_${run.tier}`;
    addItemToInventory(player, createItemInstance(boxId, { quantity: 1 }));
    itemsGranted.push(`🎁 昆頓寶盒 +${run.tier} ×1`);
    phase4.illusionTempleWins = (phase4.illusionTempleWins ?? 0) + 1;
  }
  phase4.illusionTempleGoalsTotal = (phase4.illusionTempleGoalsTotal ?? 0) + run.blueScore;

  const playerF = run.fighters.find((f) => f.id === 'blue_player');

  const summary: InstanceRewardSummary = {
    kind: 'illusion_temple',
    tier: run.tier,
    victory,
    title: victory
      ? `🏆 幻影寺院 3v3 勝利！（聖光藍方 ${run.blueScore} : ${run.redScore} 暗影紅方）`
      : draw
        ? `⚖️ 幻影寺院 3v3 平手（${run.blueScore} : ${run.redScore}）`
        : `🏛️ 幻影寺院 3v3 結算（藍方 ${run.blueScore} : ${run.redScore} 紅方）`,
    subtitle: '3v3 本機模擬奪旗運送聖物對戰結束（獨立於混沌城堡之雙陣營活動）',
    expGained,
    zenGained,
    levelsGained: lv.levelsGained,
    itemsGranted,
    elapsedSec: Math.round(run.elapsedSec),
    arenaStats: [
      { label: '藍方（友方 3 人）得分', value: `${run.blueScore} 分` },
      { label: '紅方（敵方 3 AI）得分', value: `${run.redScore} 分` },
      { label: '個人達陣 / 擊倒', value: `${playerF?.captures ?? 0} 次運送 · ${playerF?.kills ?? 0} 擊倒` },
      { label: '活動模式', value: '3v3 本機模擬奪旗運送聖物' },
    ],
  };
  run.result = summary;
  return summary;
}
