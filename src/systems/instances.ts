import {
  DEVIL_SQUARE_SIM_PLAYERS,
  getBloodCastleTierSpec,
  getDevilSquareTierSpec,
  type DungeonTierSpec,
} from '../data/events';
import { getItemTemplate } from '../data/items';
import type { MapId, Phase3ExtensionState, PlayerSaveData } from '../types/game';
import { awardExperience } from './leveling';
import { addItemToInventory, createItemInstance } from './loot';

export type BloodCastleStage =
  | 'break_gate'
  | 'clear_monsters'
  | 'shatter_statue'
  | 'deliver_weapon'
  | 'completed'
  | 'failed';

export interface InstanceRewardSummary {
  kind: 'blood_castle' | 'devil_square' | 'chaos_castle' | 'illusion_temple';
  tier: 1 | 2 | 3 | 4 | 5;
  victory: boolean;
  title: string;
  subtitle: string;
  expGained: number;
  zenGained: number;
  levelsGained: number;
  itemsGranted: string[];
  elapsedSec: number;
  /** Devil Square ranking table (explicitly marked as local simulated) */
  rankings?: DevilSquareRankEntry[];
  playerRank?: number;
  playerScore?: number;
  /** Phase 4 Arena extra summary stats */
  arenaStats?: {
    label: string;
    value: string;
  }[];
}

export interface BloodCastleRunState {
  tier: 1 | 2 | 3 | 4 | 5;
  spec: DungeonTierSpec;
  stage: BloodCastleStage;
  timeRemainingSec: number;
  elapsedSec: number;
  gateBroken: boolean;
  courtyardKills: number;
  courtyardTarget: number;
  statueShattered: boolean;
  hasArchangelWeapon: boolean;
  weaponDelivered: boolean;
  returnMapId: MapId;
  returnX: number;
  returnY: number;
  settled: boolean;
  result?: InstanceRewardSummary;
}

export interface DevilSquareRankEntry {
  id: string;
  name: string;
  classLabel: string;
  score: number;
  isPlayer: boolean;
  isSimulated: boolean;
  rank: number;
}

export interface DevilSquareWaveScaling {
  wave: number;
  statScale: number;
  monsterLevel: number;
  monsterCount: number;
  hasBoss: boolean;
  waveRewardMultiplier: number;
}

export interface DevilSquareRunState {
  tier: 1 | 2 | 3 | 4 | 5;
  spec: DungeonTierSpec;
  wave: number; // 1..∞ (endless waves)
  maxWaves: number; // 0 = unlimited / endless
  waveTimerSec: number;
  timeRemainingSec: number;
  elapsedSec: number;
  score: number;
  kills: number;
  simScores: Record<string, number>;
  returnMapId: MapId;
  returnX: number;
  returnY: number;
  settled: boolean;
  result?: InstanceRewardSummary;
}

/** Counts how many tickets the player owns for a given dungeon & tier */
export function countTicketsForTier(
  player: PlayerSaveData,
  dungeon: 'blood_castle' | 'devil_square',
  tier: 1 | 2 | 3 | 4 | 5
): number {
  const spec =
    dungeon === 'blood_castle'
      ? getBloodCastleTierSpec(tier)
      : getDevilSquareTierSpec(tier);
  let total = 0;
  for (const item of player.inventory) {
    if (item.templateId === spec.ticketId) {
      total += item.quantity;
    }
  }
  return total;
}

/** Checks entry eligibility and consumes 1 matching ticket if `consume` is true */
export function checkAndConsumeDungeonTicket(
  player: PlayerSaveData,
  dungeon: 'blood_castle' | 'devil_square',
  tier: 1 | 2 | 3 | 4 | 5,
  consume: boolean
): { ok: boolean; reason?: string; ticketName: string } {
  const spec =
    dungeon === 'blood_castle'
      ? getBloodCastleTierSpec(tier)
      : getDevilSquareTierSpec(tier);
  const ticketTpl = getItemTemplate(spec.ticketId);

  if (player.level < spec.reqLevel) {
    return {
      ok: false,
      reason: `進入「${spec.label}」需達 Lv.${spec.reqLevel}（目前 Lv.${player.level}）`,
      ticketName: ticketTpl.name,
    };
  }

  const idx = player.inventory.findIndex(
    (i) => i.templateId === spec.ticketId && i.quantity > 0
  );
  if (idx === -1) {
    return {
      ok: false,
      reason: `缺少入場門票【${ticketTpl.name}】（可於瑪雅合成爐合成或打怪掉落）`,
      ticketName: ticketTpl.name,
    };
  }

  if (consume) {
    player.inventory[idx].quantity -= 1;
    if (player.inventory[idx].quantity <= 0) {
      player.inventory.splice(idx, 1);
    }
  }

  return { ok: true, ticketName: ticketTpl.name };
}

// ============================================================================
// Blood Castle (血色城堡) — Original 4-Stage Objective Chain
// Stage 1: 破城門 → Stage 2: 清怪 → Stage 3: 碎水晶雕像 → Stage 4: 取得並交回大天使武器
// ============================================================================

export function createBloodCastleRun(
  tier: 1 | 2 | 3 | 4 | 5,
  returnMapId: MapId,
  returnX: number,
  returnY: number
): BloodCastleRunState {
  const spec = getBloodCastleTierSpec(tier);
  return {
    tier,
    spec,
    stage: 'break_gate',
    timeRemainingSec: spec.timeLimitSec,
    elapsedSec: 0,
    gateBroken: false,
    courtyardKills: 0,
    courtyardTarget: spec.bcClearTarget,
    statueShattered: false,
    hasArchangelWeapon: false,
    weaponDelivered: false,
    returnMapId:
      returnMapId === 'blood_castle' || returnMapId === 'devil_square'
        ? 'lorencia'
        : returnMapId,
    returnX,
    returnY,
    settled: false,
  };
}

export function onBloodCastleGateBroken(run: BloodCastleRunState): boolean {
  if (run.stage !== 'break_gate' || run.settled) return false;
  run.gateBroken = true;
  run.stage = 'clear_monsters';
  return true;
}

export function onBloodCastleCourtyardMonsterKilled(run: BloodCastleRunState): {
  stageAdvanced: boolean;
} {
  if (run.stage !== 'clear_monsters' || run.settled) {
    return { stageAdvanced: false };
  }
  run.courtyardKills = Math.min(run.courtyardTarget, run.courtyardKills + 1);
  if (run.courtyardKills >= run.courtyardTarget) {
    run.stage = 'shatter_statue';
    return { stageAdvanced: true };
  }
  return { stageAdvanced: false };
}

export function onBloodCastleStatueShattered(run: BloodCastleRunState): boolean {
  if (run.stage !== 'shatter_statue' || run.settled) return false;
  run.statueShattered = true;
  run.stage = 'deliver_weapon';
  return true;
}

export function onBloodCastleWeaponPickedUp(run: BloodCastleRunState): boolean {
  if (run.stage !== 'deliver_weapon' || run.settled) return false;
  run.hasArchangelWeapon = true;
  return true;
}

export function settleBloodCastleRun(
  run: BloodCastleRunState,
  player: PlayerSaveData,
  phase3: Phase3ExtensionState,
  victory: boolean
): InstanceRewardSummary {
  if (run.settled && run.result) return run.result;
  run.settled = true;

  // Clean up any quest_archangel_weapon from inventory
  for (let i = player.inventory.length - 1; i >= 0; i--) {
    if (player.inventory[i].templateId === 'quest_archangel_weapon') {
      player.inventory.splice(i, 1);
    }
  }

  if (!victory) {
    run.stage = 'failed';
    const failSummary: InstanceRewardSummary = {
      kind: 'blood_castle',
      tier: run.tier,
      victory: false,
      title: `${run.spec.label} 挑戰結束`,
      subtitle: '時間耗盡，未能於限時內交回大天使武器。',
      expGained: Math.round(run.spec.rewardExp * 0.2),
      zenGained: Math.round(run.spec.rewardZen * 0.25),
      levelsGained: 0,
      itemsGranted: [],
      elapsedSec: Math.round(run.elapsedSec),
    };
    const lv = awardExperience(player, failSummary.expGained);
    failSummary.levelsGained = lv.levelsGained;
    player.zen += failSummary.zenGained;
    run.result = failSummary;
    return failSummary;
  }

  run.weaponDelivered = true;
  run.stage = 'completed';

  // Time speed bonus (up to +35% extra EXP & Zen for fast clears!)
  const timeBonusRatio = Math.min(0.35, (run.timeRemainingSec / run.spec.timeLimitSec) * 0.45);
  const expGained = Math.round(run.spec.rewardExp * (1 + timeBonusRatio));
  const zenGained = Math.round(run.spec.rewardZen * (1 + timeBonusRatio));
  const lv = awardExperience(player, expGained);
  player.zen += zenGained;

  const itemsGranted: string[] = [];

  // Jewels reward (Bless + Soul + Chaos)
  const blessQty = Math.max(1, Math.ceil(run.spec.rewardJewels * 0.5));
  const soulQty = Math.max(1, Math.floor(run.spec.rewardJewels * 0.5));
  addItemToInventory(player, createItemInstance('jewel_bless', { quantity: blessQty }));
  itemsGranted.push(`祝福寶石 ×${blessQty}`);
  addItemToInventory(player, createItemInstance('jewel_soul', { quantity: soulQty }));
  itemsGranted.push(`靈魂寶石 ×${soulQty}`);
  addItemToInventory(player, createItemInstance('jewel_chaos', { quantity: 1 }));
  itemsGranted.push('瑪雅寶石 ×1');

  // Box of Kundun reward matching Blood Castle tier!
  const boxId = `box_kundun_${run.spec.rewardBoxTier}`;
  addItemToInventory(player, createItemInstance(boxId, { quantity: 1 }));
  itemsGranted.push(`🎁 昆頓寶盒 +${run.spec.rewardBoxTier} ×1`);

  const clearSec = Math.max(1, Math.round(run.elapsedSec));
  if (run.tier > phase3.bloodCastleTierCleared) {
    phase3.bloodCastleTierCleared = run.tier;
    phase3.bloodCastleBestSec = clearSec;
  } else if (
    run.tier === phase3.bloodCastleTierCleared &&
    (!phase3.bloodCastleBestSec || clearSec < phase3.bloodCastleBestSec)
  ) {
    phase3.bloodCastleBestSec = clearSec;
  }

  const summary: InstanceRewardSummary = {
    kind: 'blood_castle',
    tier: run.tier,
    victory: true,
    title: `🏆 ${run.spec.label} 完美通關！`,
    subtitle: `已成功交回大天使武器（耗時 ${Math.round(run.elapsedSec)} 秒，速度加成 +${Math.round(timeBonusRatio * 100)}%）`,
    expGained,
    zenGained,
    levelsGained: lv.levelsGained,
    itemsGranted,
    elapsedSec: Math.round(run.elapsedSec),
  };
  run.result = summary;
  return summary;
}

export function getBloodCastleStageObjectiveText(run: BloodCastleRunState): {
  stepNumber: number;
  label: string;
  detail: string;
} {
  switch (run.stage) {
    case 'break_gate':
      return {
        stepNumber: 1,
        label: '階段 1/4：擊破血色城門',
        detail: '突破石橋防線並摧毀前方的「血色城門」！',
      };
    case 'clear_monsters':
      return {
        stepNumber: 2,
        label: `階段 2/4：肅清城內魔物 (${run.courtyardKills}/${run.courtyardTarget})`,
        detail: '消滅城內所有血色骷髏騎士與法師，解除水晶雕像封印！',
      };
    case 'shatter_statue':
      return {
        stepNumber: 3,
        label: '階段 3/4：擊碎水晶雕像',
        detail: '封印已解除！前往北側聖壇擊碎「水晶雕像」奪回大天使武器！',
      };
    case 'deliver_weapon':
      return {
        stepNumber: 4,
        label: run.hasArchangelWeapon
          ? '階段 4/4：交回大天使武器'
          : '階段 4/4：拾取大天使武器',
        detail: run.hasArchangelWeapon
          ? '已取得大天使武器！請返回南側交給「大天使使者」結算豐厚獎勵！'
          : '水晶雕像已碎裂！請拾取地上的黃金光柱「大天使聖潔武器」！',
      };
    case 'completed':
      return {
        stepNumber: 4,
        label: '通關完成！',
        detail: '大天使武器已成功交回！',
      };
    default:
      return {
        stepNumber: 4,
        label: '挑戰結束',
        detail: '限時已結束，即將返回大陸。',
      };
  }
}

// ============================================================================
// Devil Square (惡魔廣場) — Multi-Wave Scoring & Local Simulated Ranking
// ============================================================================

/**
 * Computes progressive monster strength, level, count, boss presence, and reward multiplier
 * for endless Devil Square waves (wave 1..∞).
 */
export function getDevilSquareWaveScaling(
  spec: DungeonTierSpec,
  wave: number
): DevilSquareWaveScaling {
  const w = Math.max(1, Math.floor(wave));
  const statScale = Number(
    (spec.statScale * (1 + (w - 1) * 0.28 + Math.pow(w - 1, 1.35) * 0.06)).toFixed(3)
  );
  const monsterLevel = spec.monsterLevel + (w - 1) * 4;
  const monsterCount = Math.min(16, 6 + w);
  const hasBoss = w % 3 === 0;
  const waveRewardMultiplier = Number((1 + (w - 1) * 0.25).toFixed(2));
  return {
    wave: w,
    statScale,
    monsterLevel,
    monsterCount,
    hasBoss,
    waveRewardMultiplier,
  };
}

export function createDevilSquareRun(
  tier: 1 | 2 | 3 | 4 | 5,
  returnMapId: MapId,
  returnX: number,
  returnY: number
): DevilSquareRunState {
  const spec = getDevilSquareTierSpec(tier);
  const simScores: Record<string, number> = {};
  for (const sp of DEVIL_SQUARE_SIM_PLAYERS) {
    simScores[sp.id] = 0;
  }
  return {
    tier,
    spec,
    wave: 1,
    maxWaves: 0, // 0 = endless (no wave limit)
    waveTimerSec: 0,
    timeRemainingSec: spec.timeLimitSec,
    elapsedSec: 0,
    score: 0,
    kills: 0,
    simScores,
    returnMapId:
      returnMapId === 'blood_castle' || returnMapId === 'devil_square'
        ? 'lorencia'
        : returnMapId,
    returnX,
    returnY,
    settled: false,
  };
}

/**
 * Adds score on monster kill in Devil Square.
 * Higher waves & boss kills award multiplied points!
 */
export function recordDevilSquareKill(
  run: DevilSquareRunState,
  isBoss: boolean
): number {
  if (run.settled) return 0;
  run.kills += 1;
  const tierMul = 1 + (run.tier - 1) * 0.55;
  const waveMul = 1 + (run.wave - 1) * 0.4;
  const basePts = isBoss ? 650 : 120;
  const gained = Math.round(basePts * tierMul * waveMul);
  run.score += gained;
  return gained;
}

/**
 * Advances Devil Square elapsed clock & deterministic local simulated competitor scores.
 * Endless waves: spawns a new, stronger wave every 22s OR as soon as all current monsters are cleared.
 * Returns `{ shouldSpawnNextWave, timeExpired }`.
 */
export function tickDevilSquareRun(
  run: DevilSquareRunState,
  dt: number,
  aliveMonstersCount: number
): { shouldSpawnNextWave: boolean; timeExpired: boolean } {
  if (run.settled) return { shouldSpawnNextWave: false, timeExpired: false };

  run.elapsedSec += dt;
  run.waveTimerSec += dt;
  run.timeRemainingSec = Math.max(0, run.timeRemainingSec - dt);

  // Update local simulated players' scores smoothly based on tier & elapsed ratio
  const tierBaseTarget = 3200 * (1 + (run.tier - 1) * 0.55);
  const progress = Math.min(1, run.elapsedSec / Math.max(1, run.spec.timeLimitSec));
  for (let i = 0; i < DEVIL_SQUARE_SIM_PLAYERS.length; i++) {
    const sp = DEVIL_SQUARE_SIM_PLAYERS[i];
    // Smooth deterministic wave bursts for simulated competitors
    const waveOsc = 1 + Math.sin(progress * Math.PI * 4 + i * 1.1) * 0.06;
    const expected = Math.round(tierBaseTarget * sp.paceFactor * progress * waveOsc);
    if (expected > (run.simScores[sp.id] ?? 0)) {
      run.simScores[sp.id] = expected;
    }
  }

  let shouldSpawnNextWave = false;
  const waveInterval = 20; // Endless waves: new wave every 20s or 1.5s after clearing current wave
  const hasWaveLimit = run.maxWaves > 0;
  if (
    (!hasWaveLimit || run.wave < run.maxWaves) &&
    (run.waveTimerSec >= waveInterval || (aliveMonstersCount === 0 && run.waveTimerSec >= 1.5))
  ) {
    run.wave += 1;
    run.waveTimerSec = 0;
    shouldSpawnNextWave = true;
  }

  const timeExpired = run.timeRemainingSec <= 0;
  return { shouldSpawnNextWave, timeExpired };
}

/** Computes sorted live or final rankings (clearly marking simulated competitors) */
export function computeDevilSquareRankings(
  run: DevilSquareRunState,
  playerName: string,
  playerClassLabel: string
): DevilSquareRankEntry[] {
  const entries: DevilSquareRankEntry[] = [
    {
      id: 'player',
      name: playerName,
      classLabel: playerClassLabel,
      score: run.score,
      isPlayer: true,
      isSimulated: false,
      rank: 1,
    },
    ...DEVIL_SQUARE_SIM_PLAYERS.map((sp) => ({
      id: sp.id,
      name: `${sp.name} [本機模擬]`,
      classLabel: sp.classLabel,
      score: run.simScores[sp.id] ?? 0,
      isPlayer: false,
      isSimulated: true,
      rank: 1,
    })),
  ];

  entries.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.isPlayer ? -1 : 1;
  });
  for (let i = 0; i < entries.length; i++) {
    entries[i].rank = i + 1;
  }
  return entries;
}

export function settleDevilSquareRun(
  run: DevilSquareRunState,
  player: PlayerSaveData,
  playerClassLabel: string,
  phase3: Phase3ExtensionState
): InstanceRewardSummary {
  if (run.settled && run.result) return run.result;
  run.settled = true;

  const rankings = computeDevilSquareRankings(run, player.name, playerClassLabel);
  const playerEntry = rankings.find((r) => r.isPlayer)!;
  const rank = playerEntry.rank;

  // Rank multiplier (#1 = 1.5x..#4-5 = 0.85x) × Endless Wave multiplier (+25% per wave!)
  const rankMul = rank === 1 ? 1.5 : rank === 2 ? 1.25 : rank === 3 ? 1.05 : 0.85;
  const waveScaling = getDevilSquareWaveScaling(run.spec, run.wave);
  const waveRewardMul = waveScaling.waveRewardMultiplier;
  const expGained = Math.round(run.spec.rewardExp * rankMul * waveRewardMul + run.score * 0.9);
  const zenGained = Math.round(run.spec.rewardZen * rankMul * waveRewardMul + run.score * 2.2);
  const lv = awardExperience(player, expGained);
  player.zen += zenGained;

  const itemsGranted: string[] = [];
  const jewelWaveMul = 1 + (run.wave - 1) * 0.2;
  const jewelCount = Math.max(
    1,
    Math.round(run.spec.rewardJewels * (rank <= 2 ? 1.2 : 0.85) * jewelWaveMul)
  );
  addItemToInventory(player, createItemInstance('jewel_soul', { quantity: jewelCount }));
  itemsGranted.push(`靈魂寶石 ×${jewelCount}`);
  const blessCount = Math.max(1, Math.floor(jewelCount * 0.75));
  addItemToInventory(player, createItemInstance('jewel_bless', { quantity: blessCount }));
  itemsGranted.push(`祝福寶石 ×${blessCount}`);

  // High-wave milestone bonus jewels
  if (run.wave >= 4) {
    const lifeQty = Math.max(1, Math.floor(run.wave / 3));
    addItemToInventory(player, createItemInstance('jewel_life', { quantity: lifeQty }));
    itemsGranted.push(`生命寶石 ×${lifeQty}`);
  }
  if (run.wave >= 6) {
    const creationQty = Math.max(1, Math.floor(run.wave / 5));
    addItemToInventory(player, createItemInstance('jewel_creation', { quantity: creationQty }));
    itemsGranted.push(`創造寶石 ×${creationQty}`);
  }

  // Top 2 finish OR reaching wave >= 4 earns Box of Kundun; wave >= 8 upgrades box tier & wave >= 10 grants x2!
  if (rank <= 2 || run.wave >= 4) {
    const effectiveBoxTier = Math.min(5, run.spec.rewardBoxTier + (run.wave >= 8 ? 1 : 0));
    const boxQty = run.wave >= 10 ? 2 : 1;
    const boxId = `box_kundun_${effectiveBoxTier}`;
    addItemToInventory(player, createItemInstance(boxId, { quantity: boxQty }));
    itemsGranted.push(`🎁 昆頓寶盒 +${effectiveBoxTier} ×${boxQty}`);
  }

  if (run.score > phase3.devilSquareBestScore) {
    phase3.devilSquareBestScore = run.score;
  }
  if (run.wave > (phase3.devilSquareBestWave ?? 0)) {
    phase3.devilSquareBestWave = run.wave;
  }
  if (!phase3.devilSquareBestRank || rank < phase3.devilSquareBestRank) {
    phase3.devilSquareBestRank = rank;
  }

  const summary: InstanceRewardSummary = {
    kind: 'devil_square',
    tier: run.tier,
    victory: rank <= 3 || run.wave >= 4,
    title: `🔥 ${run.spec.label} 結算：第 ${rank} 名（第 ${run.wave} 波）！`,
    subtitle: `抵達第 ${run.wave} 波（波數獎勵 ×${waveRewardMul.toFixed(2)}）· 總積分 ${run.score.toLocaleString()} 分 · 擊殺 ${run.kills} 隻魔物（含本機模擬玩家排名）`,
    expGained,
    zenGained,
    levelsGained: lv.levelsGained,
    itemsGranted,
    elapsedSec: Math.round(run.elapsedSec),
    rankings,
    playerRank: rank,
    playerScore: run.score,
  };
  run.result = summary;
  return summary;
}
