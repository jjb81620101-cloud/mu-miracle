import { CLASSES } from '../data/classes';
import type { BaseStats, ClassId, PlayerSaveData, StatKey } from '../types/game';

export const MAX_NORMAL_LEVEL = 400;
export const MAX_MASTER_LEVEL = 200; // Reserved hook for Phase 2+/Master Tree

/**
 * Original MU 1–400 level curve (scaled smoothly for single-player web pacing).
 * Strictly monotonically increasing from Lv.1 to Lv.400.
 */
export function expRequiredForLevel(level: number): number {
  const lv = Math.max(1, Math.min(MAX_NORMAL_LEVEL, Math.floor(level)));
  if (lv >= MAX_NORMAL_LEVEL) return 0;
  // Authentic MU 1–400 pacing (calibrated for durable progression even with 5-man AI party +64% EXP):
  // Smooth early warm-up (1-20), steady mid-tier (20-60), rewarding 2nd-job grind (60-150), epic endgame (150-400).
  const base = 260 + lv * 35 + lv * lv * 50 + Math.pow(lv, 3) * 1.15;
  const lateRamp = lv > 150 ? Math.pow(lv - 150, 2.25) * 3.5 : 0;
  return Math.floor(base + lateRamp);
}

/**
 * Experience decay rule — pushes players to progress across all 6 maps!
 * - Within 10 levels above monster: 100% EXP
 * - 11..15 levels above: 75% EXP
 * - 16..22 levels above: 45% EXP
 * - 23..35 levels above: 20% EXP
 * - > 35 levels above: 10% EXP (floor so grinding never hits literal 0)
 * - Fighting higher-level monsters (up to +15): slight 10% bonus for daring players
 * - Fighting way-too-high monsters (> +35 above player): 65% anti-cheese cap
 */
export function computeExpDecayMultiplier(playerLevel: number, monsterLevel: number): number {
  const diff = playerLevel - monsterLevel;
  if (diff <= -35) return 0.65;
  if (diff <= -5) return 1.1;
  if (diff <= 10) return 1.0;
  if (diff <= 15) return 0.75;
  if (diff <= 22) return 0.45;
  if (diff <= 35) return 0.2;
  return 0.1;
}

export function calculateEffectiveExp(
  baseMonsterExp: number,
  playerLevel: number,
  monsterLevel: number
): number {
  if (playerLevel >= MAX_NORMAL_LEVEL) return 0;
  const mult = computeExpDecayMultiplier(playerLevel, monsterLevel);
  return Math.max(1, Math.round(baseMonsterExp * mult));
}

export function getPointsPerLevel(classId: ClassId): number {
  return CLASSES[classId].pointsPerLevel;
}

export interface LevelUpResult {
  levelsGained: number;
  pointsGained: number;
  newLevel: number;
  reachedMaxNormal: boolean;
}

export function awardExperience(player: PlayerSaveData, rawExp: number): LevelUpResult {
  if (player.level >= MAX_NORMAL_LEVEL || rawExp <= 0) {
    return {
      levelsGained: 0,
      pointsGained: 0,
      newLevel: player.level,
      reachedMaxNormal: player.level >= MAX_NORMAL_LEVEL,
    };
  }

  player.exp += Math.floor(rawExp);
  let levelsGained = 0;
  let pointsGained = 0;
  const ptsPerLv = getPointsPerLevel(player.classId);

  while (player.level < MAX_NORMAL_LEVEL) {
    const needed = expRequiredForLevel(player.level);
    if (player.exp < needed) break;
    player.exp -= needed;
    player.level += 1;
    levelsGained += 1;
    player.freeStatPoints += ptsPerLv;
    pointsGained += ptsPerLv;
  }

  if (player.level >= MAX_NORMAL_LEVEL) {
    player.level = MAX_NORMAL_LEVEL;
    player.exp = 0;
  }

  return {
    levelsGained,
    pointsGained,
    newLevel: player.level,
    reachedMaxNormal: player.level >= MAX_NORMAL_LEVEL,
  };
}

export function allocateStat(player: PlayerSaveData, stat: StatKey, amount: number): boolean {
  const add = Math.floor(amount);
  if (add <= 0 || player.freeStatPoints < add) return false;
  if (stat === 'cmd' && !CLASSES[player.classId].hasCommand) return false;
  player.stats[stat] += add;
  player.freeStatPoints -= add;
  return true;
}

/**
 * Free / zero-penalty stat reset (free up to Lv.50, modest 1000 Zen thereafter, never loses any points).
 */
export function getStatResetCost(level: number): number {
  return level <= 50 ? 0 : 1000;
}

export function resetPlayerStats(player: PlayerSaveData): { ok: boolean; reason?: string } {
  const cost = getStatResetCost(player.level);
  if (player.zen < cost) {
    return { ok: false, reason: `金幣不足（需要 ${cost} Zen）` };
  }
  const cls = CLASSES[player.classId];
  const base: BaseStats = { ...cls.baseStats };
  const totalEarned = (player.level - 1) * cls.pointsPerLevel;
  // Also preserve any bonus points from job advancements
  const currentTotalAboveBase =
    (player.stats.str - base.str) +
    (player.stats.agi - base.agi) +
    (player.stats.vit - base.vit) +
    (player.stats.ene - base.ene) +
    (player.stats.cmd - base.cmd) +
    player.freeStatPoints;
  const restoredPoints = Math.max(totalEarned, currentTotalAboveBase);

  player.zen -= cost;
  player.stats = base;
  player.freeStatPoints = restoredPoints;
  return { ok: true };
}
