import {
  CHAOS_RECIPES,
  getChaosRecipe,
  type ChaosMaterialRequirement,
  type ChaosRecipeDef,
} from '../data/chaosRecipes';
import { getItemTemplate } from '../data/items';
import type { EquipSlot, ItemInstance, JewelType, PlayerSaveData } from '../types/game';
import { consumeJewels, countJewels } from './enhancement';
import { addItemToInventory, createItemInstance, getMaxInventorySlots } from './loot';

const JEWEL_NAMES: Record<JewelType, string> = {
  bless: '祝福寶石',
  soul: '靈魂寶石',
  life: '生命寶石',
  chaos: '瑪雅寶石',
  creation: '創造寶石',
};

export interface MaterialCheckRow {
  label: string;
  have: number;
  needed: number;
  met: boolean;
}

export interface ChaosPreview {
  recipe: ChaosRecipeDef;
  outputTemplateId: string;
  outputName: string;
  canCraft: boolean;
  reason?: string;
  publicSuccessRate: number;
  zenCost: number;
  materialRows: MaterialCheckRow[];
}

export interface ChaosCraftResult {
  executed: boolean;
  success: boolean;
  publicSuccessRate: number;
  craftedItem?: ItemInstance;
  autoEquipped?: boolean;
  message: string;
}

function itemMatchesRequirement(item: ItemInstance, req: ChaosMaterialRequirement): boolean {
  const tpl = getItemTemplate(item.templateId);
  if (req.templateId) {
    return item.templateId === req.templateId;
  }
  if (req.matchChaosWeapon) {
    return Boolean(tpl.isChaosWeapon);
  }
  if (req.matchWingGen !== undefined) {
    return tpl.category === 'wings' && tpl.wingGen === req.matchWingGen;
  }
  return false;
}

function countMatchingMaterial(player: PlayerSaveData, req: ChaosMaterialRequirement): number {
  let total = 0;
  for (const it of player.inventory) {
    if (itemMatchesRequirement(it, req)) {
      total += it.quantity;
    }
  }
  // Also allow currently equipped wings / pet / chaos weapon to serve as upgrade base!
  if (req.matchWingGen !== undefined && player.equipment.wings) {
    if (itemMatchesRequirement(player.equipment.wings, req)) total += 1;
  }
  if (req.templateId === 'pet_uniria' && player.equipment.pet) {
    if (itemMatchesRequirement(player.equipment.pet, req)) total += 1;
  }
  if (req.matchChaosWeapon && player.equipment.mainHand) {
    if (itemMatchesRequirement(player.equipment.mainHand, req)) total += 1;
  }
  return total;
}

function consumeMatchingMaterial(
  player: PlayerSaveData,
  req: ChaosMaterialRequirement
): { consumedSlot: EquipSlot | null } {
  let remaining = req.qty;
  let consumedSlot: EquipSlot | null = null;

  // Prefer consuming from inventory first
  for (let i = player.inventory.length - 1; i >= 0 && remaining > 0; i--) {
    const it = player.inventory[i];
    if (itemMatchesRequirement(it, req)) {
      const take = Math.min(it.quantity, remaining);
      it.quantity -= take;
      remaining -= take;
      if (it.quantity <= 0) {
        player.inventory.splice(i, 1);
      }
    }
  }

  // If still needed, consume from equipped slot (e.g., upgrading equipped Gen 1 wing -> Gen 2 wing)
  if (remaining > 0) {
    const checkSlots: EquipSlot[] = ['wings', 'pet', 'mainHand'];
    for (const slot of checkSlots) {
      if (remaining <= 0) break;
      const eq = player.equipment[slot];
      if (eq && itemMatchesRequirement(eq, req)) {
        delete player.equipment[slot];
        consumedSlot = slot;
        remaining -= 1;
      }
    }
  }

  return { consumedSlot };
}

export function previewChaosRecipe(player: PlayerSaveData, recipeId: string): ChaosPreview {
  const recipe = getChaosRecipe(recipeId) ?? CHAOS_RECIPES[0];
  const outputSpec = recipe.resolveOutput(player.classId);
  const outputTpl = getItemTemplate(outputSpec.templateId);
  const jewels = countJewels(player);

  const materialRows: MaterialCheckRow[] = [];
  let reason: string | undefined;

  // Check special materials
  for (const mat of recipe.materialsRequired) {
    const have = countMatchingMaterial(player, mat);
    const met = have >= mat.qty;
    materialRows.push({ label: mat.label, have, needed: mat.qty, met });
    if (!met && !reason) {
      reason = `缺少「${mat.label}」（${have}/${mat.qty}）`;
    }
  }

  // Check jewels
  for (const [jType, needed] of Object.entries(recipe.jewelsRequired) as Array<[JewelType, number]>) {
    const have = jewels[jType] ?? 0;
    const met = have >= needed;
    materialRows.push({ label: JEWEL_NAMES[jType], have, needed, met });
    if (!met && !reason) {
      reason = `${JEWEL_NAMES[jType]}不足（${have}/${needed}）`;
    }
  }

  // Check Zen
  if (player.zen < recipe.zenCost && !reason) {
    reason = `金幣不足（需 ${recipe.zenCost.toLocaleString()} Zen）`;
  }

  // Check bag space (if not replacing an equipped item)
  const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked);
  const outputStackable =
    outputTpl.category === 'jewel' ||
    outputTpl.category === 'potion' ||
    outputTpl.category === 'quest' ||
    outputTpl.category === 'material' ||
    outputTpl.category === 'ticket';
  const hasExistingStack =
    outputStackable && player.inventory.some((i) => i.templateId === outputSpec.templateId);
  if (player.inventory.length >= maxSlots && !hasExistingStack && !reason) {
    reason = '背包空間已滿，請先整理背包！';
  }

  return {
    recipe,
    outputTemplateId: outputSpec.templateId,
    outputName: outputTpl.name,
    canCraft: !reason,
    reason,
    publicSuccessRate: recipe.publicSuccessRate,
    zenCost: recipe.zenCost,
    materialRows,
  };
}

/**
 * Execute a fixed Chaos Goblin synthesis recipe.
 * Supports deterministic rng() injection for unit tests.
 */
export function executeChaosRecipe(
  player: PlayerSaveData,
  recipeId: string,
  rng: () => number = Math.random
): ChaosCraftResult {
  const prev = previewChaosRecipe(player, recipeId);
  if (!prev.canCraft) {
    return {
      executed: false,
      success: false,
      publicSuccessRate: prev.publicSuccessRate,
      message: prev.reason ?? '無法合成',
    };
  }

  const recipe = prev.recipe;
  player.zen -= recipe.zenCost;
  consumeJewels(player, recipe.jewelsRequired);

  const roll = rng();
  const success = roll < recipe.publicSuccessRate;

  let replacedEquipSlot: EquipSlot | null = null;
  for (const mat of recipe.materialsRequired) {
    if (success || !mat.preserveOnFail) {
      const res = consumeMatchingMaterial(player, mat);
      if (res.consumedSlot) replacedEquipSlot = res.consumedSlot;
    }
  }

  if (!success) {
    return {
      executed: true,
      success: false,
      publicSuccessRate: recipe.publicSuccessRate,
      message: `合成失敗（機率 ${Math.round(recipe.publicSuccessRate * 100)}%）：${recipe.failPolicyText}`,
    };
  }

  const outSpec = recipe.resolveOutput(player.classId);
  const crafted = createItemInstance(outSpec.templateId, {
    enhanceLevel: outSpec.enhanceLevel ?? 0,
    optionLevel: outSpec.optionLevel ?? 0,
    hasLuck: outSpec.hasLuck ?? false,
    hasSkill: outSpec.hasSkill ?? false,
  });

  const outTpl = getItemTemplate(crafted.templateId);
  let autoEquipped = false;
  // If we consumed the currently equipped wing/pet AND player meets level req, auto-equip the upgraded item!
  if (
    replacedEquipSlot &&
    outTpl.slot === replacedEquipSlot &&
    player.level >= outTpl.req.level
  ) {
    player.equipment[replacedEquipSlot] = crafted;
    autoEquipped = true;
  } else {
    addItemToInventory(player, crafted);
  }

  const enhTag = crafted.enhanceLevel > 0 ? ` +${crafted.enhanceLevel}` : '';
  return {
    executed: true,
    success: true,
    publicSuccessRate: recipe.publicSuccessRate,
    craftedItem: crafted,
    autoEquipped,
    message: `✨ 合成成功！獲得【${outTpl.name}${enhTag}】${autoEquipped ? '（已自動裝備）' : '（已放入背包）'}！`,
  };
}
