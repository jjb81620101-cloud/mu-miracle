import {
  ENHANCE_RULES,
  MAX_ENHANCE_LEVEL,
  MAX_OPTION_LEVEL,
  OPTION_STEP,
  type EnhanceRule,
} from '../data/enhancement';
import { getItemTemplate } from '../data/items';
import type { ItemInstance, JewelType, PlayerSaveData } from '../types/game';

export interface EnhancePreview {
  canEnhance: boolean;
  reason?: string;
  currentLevel: number;
  targetLevel: number;
  baseRate: number;
  luckBonus: number;
  finalRate: number; // Public disclosed probability (0..1)
  jewelsRequired: Partial<Record<JewelType, number>>;
  zenCost: number;
  requiresGoblinForge: boolean;
  failPenaltyText: string;
}

export interface EnhanceOutcome {
  executed: boolean;
  success: boolean;
  previousLevel: number;
  newLevel: number;
  finalRate: number;
  message: string;
}

export function countJewels(player: PlayerSaveData): Record<JewelType, number> {
  const counts: Record<JewelType, number> = {
    bless: 0,
    soul: 0,
    life: 0,
    chaos: 0,
    creation: 0,
  };
  for (const item of player.inventory) {
    const tpl = getItemTemplate(item.templateId);
    if (tpl.category === 'jewel' && tpl.jewelType) {
      counts[tpl.jewelType] += item.quantity;
    }
  }
  return counts;
}

export function consumeJewels(
  player: PlayerSaveData,
  required: Partial<Record<JewelType, number>>
): boolean {
  const have = countJewels(player);
  for (const [k, needed] of Object.entries(required) as Array<[JewelType, number]>) {
    if ((have[k] ?? 0) < needed) return false;
  }
  for (const [k, needed] of Object.entries(required) as Array<[JewelType, number]>) {
    let left = needed;
    for (let i = player.inventory.length - 1; i >= 0 && left > 0; i--) {
      const item = player.inventory[i];
      const tpl = getItemTemplate(item.templateId);
      if (tpl.category === 'jewel' && tpl.jewelType === k) {
        const take = Math.min(item.quantity, left);
        item.quantity -= take;
        left -= take;
        if (item.quantity <= 0) {
          player.inventory.splice(i, 1);
        }
      }
    }
  }
  return true;
}

export function getPublicEnhanceRate(rule: EnhanceRule, hasLuck: boolean): number {
  const bonus = hasLuck ? rule.luckBonus : 0;
  return Math.min(rule.maxSuccessRate, Number((rule.baseSuccessRate + bonus).toFixed(4)));
}

export function previewEnhance(player: PlayerSaveData, item: ItemInstance): EnhancePreview {
  const tpl = getItemTemplate(item.templateId);
  const currentLevel = item.enhanceLevel;
  if (
    tpl.category !== 'weapon' &&
    tpl.category !== 'armor' &&
    tpl.category !== 'wings'
  ) {
    return {
      canEnhance: false,
      reason: '此物品無法強化',
      currentLevel,
      targetLevel: currentLevel,
      baseRate: 0,
      luckBonus: 0,
      finalRate: 0,
      jewelsRequired: {},
      zenCost: 0,
      requiresGoblinForge: false,
      failPenaltyText: '無',
    };
  }

  if (currentLevel >= MAX_ENHANCE_LEVEL) {
    return {
      canEnhance: false,
      reason: '已達最高強化 +15',
      currentLevel,
      targetLevel: MAX_ENHANCE_LEVEL,
      baseRate: 0,
      luckBonus: 0,
      finalRate: 0,
      jewelsRequired: {},
      zenCost: 0,
      requiresGoblinForge: false,
      failPenaltyText: '無',
    };
  }

  const targetLevel = currentLevel + 1;
  const rule = ENHANCE_RULES[targetLevel];
  const finalRate = getPublicEnhanceRate(rule, item.hasLuck);
  const have = countJewels(player);

  let reason: string | undefined;
  if (player.zen < rule.zenCost) {
    reason = `金幣不足（需 ${rule.zenCost.toLocaleString()} Zen）`;
  } else {
    for (const [jType, qty] of Object.entries(rule.jewelsRequired) as Array<[JewelType, number]>) {
      if ((have[jType] ?? 0) < qty) {
        const labelMap: Record<JewelType, string> = {
          bless: '祝福寶石',
          soul: '靈魂寶石',
          life: '生命寶石',
          chaos: '瑪雅寶石',
          creation: '創造寶石',
        };
        reason = `${labelMap[jType]}不足（需 ${qty}）`;
        break;
      }
    }
  }

  const failPenaltyText =
    rule.failPenalty === 'none'
      ? '100% 成功（無失敗風險）'
      : `失敗降 1 階（+${currentLevel} → +${Math.max(0, currentLevel - 1)}，絕不爆裝）`;

  return {
    canEnhance: !reason,
    reason,
    currentLevel,
    targetLevel,
    baseRate: rule.baseSuccessRate,
    luckBonus: item.hasLuck ? rule.luckBonus : 0,
    finalRate,
    jewelsRequired: rule.jewelsRequired,
    zenCost: rule.zenCost,
    requiresGoblinForge: rule.requiresGoblinForge,
    failPenaltyText,
  };
}

/**
 * Execute enhancement with optional deterministic roll (0..1) for unit tests.
 * Strictly enforces owner decision: downgrade by 1 level on failure (+7~+15), NEVER destroy item.
 */
export function executeEnhance(
  player: PlayerSaveData,
  item: ItemInstance,
  rng: () => number = Math.random
): EnhanceOutcome {
  const prev = previewEnhance(player, item);
  if (!prev.canEnhance) {
    return {
      executed: false,
      success: false,
      previousLevel: item.enhanceLevel,
      newLevel: item.enhanceLevel,
      finalRate: prev.finalRate,
      message: prev.reason ?? '無法強化',
    };
  }

  const rule = ENHANCE_RULES[prev.targetLevel];
  player.zen -= rule.zenCost;
  consumeJewels(player, rule.jewelsRequired);

  const roll = rng();
  const success = roll < prev.finalRate;
  const previousLevel = item.enhanceLevel;

  if (success) {
    item.enhanceLevel = prev.targetLevel;
    return {
      executed: true,
      success: true,
      previousLevel,
      newLevel: item.enhanceLevel,
      finalRate: prev.finalRate,
      message: `強化成功！裝備提升至 +${item.enhanceLevel}`,
    };
  }

  // Downgrade penalty on fail (owner decision)
  if (rule.failPenalty === 'downgrade_1') {
    item.enhanceLevel = Math.max(0, previousLevel - 1);
  }
  return {
    executed: true,
    success: false,
    previousLevel,
    newLevel: item.enhanceLevel,
    finalRate: prev.finalRate,
    message: `強化失敗，裝備降階為 +${item.enhanceLevel}（未損毀）`,
  };
}

/**
 * Apply Jewel of Life to raise additional option (+4 / +8 / +12 / +16).
 * Disclosed rate: 75% base / 90% with Luck; on fail option drops by 4 (min 0).
 */
export function previewLifeOption(player: PlayerSaveData, item: ItemInstance): {
  canApply: boolean;
  reason?: string;
  rate: number;
  nextOption: number;
} {
  const tpl = getItemTemplate(item.templateId);
  if (tpl.category !== 'weapon' && tpl.category !== 'armor' && tpl.category !== 'wings') {
    return { canApply: false, reason: '此物品無法追加', rate: 0, nextOption: item.optionLevel };
  }
  if (item.optionLevel >= MAX_OPTION_LEVEL) {
    return { canApply: false, reason: '已達最高追加 +16', rate: 0, nextOption: MAX_OPTION_LEVEL };
  }
  const have = countJewels(player);
  const rate = item.hasLuck ? 0.9 : 0.75;
  if (have.life < 1) {
    return { canApply: false, reason: '生命寶石不足', rate, nextOption: item.optionLevel + OPTION_STEP };
  }
  return { canApply: true, rate, nextOption: Math.min(MAX_OPTION_LEVEL, item.optionLevel + OPTION_STEP) };
}

export function applyJewelOfLife(
  player: PlayerSaveData,
  item: ItemInstance,
  rng: () => number = Math.random
): { executed: boolean; success: boolean; newOption: number; message: string } {
  const preview = previewLifeOption(player, item);
  if (!preview.canApply) {
    return {
      executed: false,
      success: false,
      newOption: item.optionLevel,
      message: preview.reason ?? '無法使用生命寶石',
    };
  }
  consumeJewels(player, { life: 1 });
  const success = rng() < preview.rate;
  if (success) {
    item.optionLevel = preview.nextOption;
    return {
      executed: true,
      success: true,
      newOption: item.optionLevel,
      message: `生命寶石成功！追加屬性提升至 +${item.optionLevel}`,
    };
  }
  item.optionLevel = Math.max(0, item.optionLevel - OPTION_STEP);
  return {
    executed: true,
    success: false,
    newOption: item.optionLevel,
    message: `生命寶石失敗，追加屬性降至 +${item.optionLevel}`,
  };
}
