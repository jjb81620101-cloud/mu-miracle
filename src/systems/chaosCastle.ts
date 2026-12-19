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

export const CHAOS_CASTLE_CENTER_X = 700;
export const CHAOS_CASTLE_CENTER_Y = 700;

/**
 * 4 concentric platform bounds:
 * Initial safe radius = 480
 * Collapse 1 removes outer ring (380..480) -> safeRadius = 380
 * Collapse 2 removes mid-outer ring (280..380) -> safeRadius = 280
 * Collapse 3 removes mid-inner ring (185..280) -> safeRadius = 185 (core platform remains!)
 */
export const CHAOS_CASTLE_RING_RADII = [480, 380, 280, 185] as const;

export interface ChaosCastleCollapseScheduleEntry {
  ringIndex: 0 | 1 | 2;
  warnAtSec: number;
  collapseAtSec: number;
  newSafeRadius: number;
}

export const CHAOS_CASTLE_COLLAPSE_SCHEDULE: ChaosCastleCollapseScheduleEntry[] = [
  { ringIndex: 0, warnAtSec: 14, collapseAtSec: 20, newSafeRadius: CHAOS_CASTLE_RING_RADII[1] },
  { ringIndex: 1, warnAtSec: 32, collapseAtSec: 38, newSafeRadius: CHAOS_CASTLE_RING_RADII[2] },
  { ringIndex: 2, warnAtSec: 50, collapseAtSec: 56, newSafeRadius: CHAOS_CASTLE_RING_RADII[3] },
];

export type RingCollapseState = 'intact' | 'warning' | 'collapsed';

export interface ChaosCastleAiFighter {
  id: string;
  name: string;
  classId: ClassId;
  signatureSkillId: string;
  x: number;
  y: number;
  facing: number;
  hp: number;
  maxHp: number;
  atk: number;
  alive: boolean;
  eliminatedByFall: boolean;
  fallDepth: number; // 0..14 when tumbling into the abyss
  moving: boolean;
  animPhase: number;
  attackAnim: number;
  hitFlash: number;
  skillCd: number;
  kills: number;
}

export interface ChaosCastleRunState {
  tier: 1 | 2 | 3 | 4 | 5;
  timeLimitSec: number;
  timeRemainingSec: number;
  elapsedSec: number;
  safeRadius: number;
  collapseStage: number; // 0..3
  ringStates: [RingCollapseState, RingCollapseState, RingCollapseState];
  ringFallProgress: [number, number, number]; // 0..1 visual drop animation
  warningRingIndex: number | null;
  aiFighters: ChaosCastleAiFighter[];
  playerKills: number;
  playerAbyssTickAccum: number;
  playerEliminated: boolean;
  totalParticipants: number; // player + AI fighters + monsters
  returnMapId: MapId;
  returnX: number;
  returnY: number;
  settled: boolean;
  result?: InstanceRewardSummary;
}

const CC_AI_PRESETS: Array<{ id: string; name: string; classId: ClassId; skillId: string }> = [
  { id: 'cc_ai_1', name: '混沌劍士・布萊克 [本機模擬]', classId: 'dk', skillId: 'twisting_slash' },
  { id: 'cc_ai_2', name: '混沌法師・薩拉斯 [本機模擬]', classId: 'dw', skillId: 'evil_spirits' },
  { id: 'cc_ai_3', name: '混沌聖弓・希薇亞 [本機模擬]', classId: 'fe', skillId: 'triple_shot' },
  { id: 'cc_ai_4', name: '混沌魔劍・雷諾 [本機模擬]', classId: 'mg', skillId: 'power_slash' },
  { id: 'cc_ai_5', name: '混沌聖導・馬庫斯 [本機模擬]', classId: 'dl', skillId: 'fire_burst' },
];

export function createChaosCastleRun(
  playerLevel: number,
  playerMaxHp: number,
  returnMapId: MapId,
  returnX: number,
  returnY: number
): ChaosCastleRunState {
  const tier = (Math.min(5, Math.max(1, Math.ceil(playerLevel / 60))) as 1 | 2 | 3 | 4 | 5);
  const aiHp = Math.max(420, Math.round(playerMaxHp * 1.35 + playerLevel * 28));
  const aiAtk = Math.max(30, Math.round(24 + playerLevel * 4.2));

  const aiFighters: ChaosCastleAiFighter[] = CC_AI_PRESETS.map((p, idx) => {
    const angle = (idx / CC_AI_PRESETS.length) * Math.PI * 2 - Math.PI * 0.4;
    // Place some near outer ring so players witness dramatic edge fights & collapses!
    const dist = idx % 2 === 0 ? 415 : 295;
    return {
      id: p.id,
      name: p.name,
      classId: p.classId,
      signatureSkillId: p.skillId,
      x: Math.round(CHAOS_CASTLE_CENTER_X + Math.cos(angle) * dist),
      y: Math.round(CHAOS_CASTLE_CENTER_Y + Math.sin(angle) * dist),
      facing: angle + Math.PI,
      hp: aiHp,
      maxHp: aiHp,
      atk: aiAtk,
      alive: true,
      eliminatedByFall: false,
      fallDepth: 0,
      moving: false,
      animPhase: idx * 1.2,
      attackAnim: 0,
      hitFlash: 0,
      skillCd: 0.7 + idx * 0.3,
      kills: 0,
    };
  });

  return {
    tier,
    timeLimitSec: 90,
    timeRemainingSec: 90,
    elapsedSec: 0,
    safeRadius: CHAOS_CASTLE_RING_RADII[0],
    collapseStage: 0,
    ringStates: ['intact', 'intact', 'intact'],
    ringFallProgress: [0, 0, 0],
    warningRingIndex: null,
    aiFighters,
    playerKills: 0,
    playerAbyssTickAccum: 0,
    playerEliminated: false,
    totalParticipants: 1 + aiFighters.length + 6,
    returnMapId: isEphemeralInstanceMap(returnMapId) ? 'lorencia' : returnMapId,
    returnX,
    returnY,
    settled: false,
  };
}

export function isPointInsideChaosPlatform(
  x: number,
  y: number,
  safeRadius: number
): boolean {
  const dx = x - CHAOS_CASTLE_CENTER_X;
  const dy = y - CHAOS_CASTLE_CENTER_Y;
  return dx * dx + dy * dy <= safeRadius * safeRadius;
}

export interface ChaosCastleTickEvents {
  warningStartedRing: number | null;
  collapsedRing: number | null;
  fallenAiIds: string[];
  playerOutsideSafeZone: boolean;
  timeExpired: boolean;
}

/**
 * Pure deterministic floor-collapse & shrink-ring ticker for Chaos Castle.
 * Advances warning/collapse schedule, updates falling ring animation, and checks out-of-bounds falls.
 */
export function tickChaosCastleFloor(
  run: ChaosCastleRunState,
  dt: number,
  playerX: number,
  playerY: number
): ChaosCastleTickEvents {
  const events: ChaosCastleTickEvents = {
    warningStartedRing: null,
    collapsedRing: null,
    fallenAiIds: [],
    playerOutsideSafeZone: false,
    timeExpired: false,
  };
  if (run.settled) return events;

  run.elapsedSec += dt;
  run.timeRemainingSec = Math.max(0, run.timeRemainingSec - dt);

  for (const sched of CHAOS_CASTLE_COLLAPSE_SCHEDULE) {
    const idx = sched.ringIndex;
    if (run.ringStates[idx] === 'intact' && run.elapsedSec >= sched.warnAtSec) {
      run.ringStates[idx] = 'warning';
      run.warningRingIndex = idx;
      events.warningStartedRing = idx;
    }
    if (run.ringStates[idx] === 'warning' && run.elapsedSec >= sched.collapseAtSec) {
      run.ringStates[idx] = 'collapsed';
      run.safeRadius = Math.min(run.safeRadius, sched.newSafeRadius);
      run.collapseStage = Math.max(run.collapseStage, idx + 1);
      if (run.warningRingIndex === idx) {
        run.warningRingIndex = null;
      }
      events.collapsedRing = idx;
    }
  }

  // Animate collapsed rings tumbling downward into the abyss
  for (let i = 0; i < 3; i++) {
    if (run.ringStates[i] === 'collapsed' && run.ringFallProgress[i] < 1) {
      run.ringFallProgress[i] = Math.min(1, run.ringFallProgress[i] + dt * 0.85);
    }
  }

  // Check AI fighters caught outside collapsed platform -> plunge into abyss!
  for (const ai of run.aiFighters) {
    if (!ai.alive) {
      if (ai.eliminatedByFall && ai.fallDepth < 14) {
        ai.fallDepth = Math.min(14, ai.fallDepth + dt * 16);
      }
      continue;
    }
    if (!isPointInsideChaosPlatform(ai.x, ai.y, run.safeRadius + 6)) {
      ai.alive = false;
      ai.hp = 0;
      ai.eliminatedByFall = true;
      ai.fallDepth = 0.2;
      events.fallenAiIds.push(ai.id);
    }
  }

  events.playerOutsideSafeZone = !isPointInsideChaosPlatform(
    playerX,
    playerY,
    run.safeRadius + 8
  );
  events.timeExpired = run.timeRemainingSec <= 0;
  return events;
}

export function getNextChaosCollapseInfo(run: ChaosCastleRunState): {
  phase: 'warning' | 'countdown' | 'final';
  secondsLeft: number;
  ringLabel: string;
} {
  if (run.warningRingIndex !== null) {
    const sched = CHAOS_CASTLE_COLLAPSE_SCHEDULE[run.warningRingIndex];
    return {
      phase: 'warning',
      secondsLeft: Math.max(0, sched.collapseAtSec - run.elapsedSec),
      ringLabel: `第 ${run.warningRingIndex + 1} 圈外緣即將崩塌！`,
    };
  }
  const next = CHAOS_CASTLE_COLLAPSE_SCHEDULE.find(
    (s) => run.ringStates[s.ringIndex] === 'intact'
  );
  if (next) {
    return {
      phase: 'countdown',
      secondsLeft: Math.max(0, next.warnAtSec - run.elapsedSec),
      ringLabel: `下次縮圈預警（第 ${next.ringIndex + 1} 圈）`,
    };
  }
  return {
    phase: 'final',
    secondsLeft: run.timeRemainingSec,
    ringLabel: '最終核心決戰圈（不再縮圈）',
  };
}

export function settleChaosCastleRun(
  run: ChaosCastleRunState,
  player: PlayerSaveData,
  phase4: Phase4ExtensionState,
  aliveMonstersCount: number,
  victory: boolean
): InstanceRewardSummary {
  if (run.settled && run.result) return run.result;
  run.settled = true;

  const aliveAi = run.aiFighters.filter((a) => a.alive).length;
  const remainingOpponents = aliveAi + aliveMonstersCount;
  const rank = victory ? 1 : Math.max(2, remainingOpponents + 1);

  const tierScale = 1 + (run.tier - 1) * 0.85;
  const baseExp = Math.round((victory ? 7200 : 2400) * tierScale + run.playerKills * 650);
  const baseZen = Math.round((victory ? 24000 : 8500) * tierScale + run.playerKills * 1600);
  const lv = awardExperience(player, baseExp);
  player.zen += baseZen;

  const itemsGranted: string[] = [];
  const jewelQty = victory ? 2 + run.tier : 1;
  addItemToInventory(player, createItemInstance('jewel_bless', { quantity: jewelQty }));
  itemsGranted.push(`祝福寶石 ×${jewelQty}`);
  addItemToInventory(player, createItemInstance('jewel_soul', { quantity: Math.max(1, jewelQty - 1) }));
  itemsGranted.push(`靈魂寶石 ×${Math.max(1, jewelQty - 1)}`);

  if (victory) {
    addItemToInventory(player, createItemInstance('jewel_creation', { quantity: 1 }));
    itemsGranted.push('創造寶石 ×1');
    const boxId = `box_kundun_${run.tier}`;
    addItemToInventory(player, createItemInstance(boxId, { quantity: 1 }));
    itemsGranted.push(`🎁 昆頓寶盒 +${run.tier} ×1`);
    phase4.chaosCastleWins = (phase4.chaosCastleWins ?? 0) + 1;
  }

  if (!phase4.chaosCastleBestRank || rank < phase4.chaosCastleBestRank) {
    phase4.chaosCastleBestRank = rank;
  }

  const summary: InstanceRewardSummary = {
    kind: 'chaos_castle',
    tier: run.tier,
    victory,
    title: victory
      ? '👑 混沌城堡大逃殺制霸！最終生還者！'
      : `💀 混沌城堡結算：第 ${rank} 名`,
    subtitle: victory
      ? `成功挺過 ${run.collapseStage} 輪地板崩落縮圈並稱霸全場（本機模擬混戰）`
      : run.playerEliminated
        ? '在縮圈混戰中遭淘汰或墜落深淵（本機模擬，無掉裝懲罰）'
        : `限時結束，剩餘 ${remainingOpponents} 名對手存活（本機模擬）`,
    expGained: baseExp,
    zenGained: baseZen,
    levelsGained: lv.levelsGained,
    itemsGranted,
    elapsedSec: Math.round(run.elapsedSec),
    playerRank: rank,
    arenaStats: [
      { label: '最終名次', value: `第 ${rank} 名` },
      { label: '擊殺數', value: `${run.playerKills} 擊殺` },
      { label: '地板崩落輪數', value: `${run.collapseStage} / 3 圈` },
      { label: '對手性質', value: '本機模擬 AI 玩家＋魔物' },
    ],
  };
  run.result = summary;
  return summary;
}
