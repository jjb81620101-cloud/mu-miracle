import { getItemTemplate, ITEM_TEMPLATES } from '../data/items';
import type { ClassId, ItemInstance, ItemTemplate, PlayerSaveData } from '../types/game';
import {
  addItemToInventory,
  createItemInstance,
  getExcellentPoolForItem,
  getMaxInventorySlots,
  rollExcellentAffixes,
} from './loot';

export interface KundunBoxOpenResult {
  ok: boolean;
  boxTier: 1 | 2 | 3 | 4 | 5;
  rewards: ItemInstance[];
  zenBonus: number;
  message: string;
}

const BOX_TIER_ITEM_RANGE: Record<1 | 2 | 3 | 4 | 5, { minTier: number; maxTier: number }> = {
  1: { minTier: 1, maxTier: 2 },
  2: { minTier: 2, maxTier: 3 },
  3: { minTier: 3, maxTier: 4 },
  4: { minTier: 4, maxTier: 6 },
  5: { minTier: 5, maxTier: 8 },
};

function getKundunGearPool(boxTier: 1 | 2 | 3 | 4 | 5, classId: ClassId): ItemTemplate[] {
  const range = BOX_TIER_ITEM_RANGE[boxTier];
  const allEligible = Object.values(ITEM_TEMPLATES).filter(
    (it) =>
      (it.category === 'weapon' || it.category === 'armor' || it.category === 'accessory') &&
      !it.isChaosWeapon &&
      getExcellentPoolForItem(it.id) !== null &&
      it.tier >= range.minTier &&
      it.tier <= range.maxTier
  );
  const classEligible = allEligible.filter(
    (it) => !it.classes || it.classes.includes(classId)
  );
  if (classEligible.length > 0) return classEligible;
  if (allEligible.length > 0) return allEligible;
  // Fallback: any excellent-eligible weapon/armor
  return Object.values(ITEM_TEMPLATES).filter(
    (it) =>
      (it.category === 'weapon' || it.category === 'armor') &&
      !it.isChaosWeapon &&
      getExcellentPoolForItem(it.id) !== null
  );
}

/**
 * Opens a Box of Kundun (+1 ~ +5) from the player's inventory.
 * Spec guarantee:
 * - ALWAYS awards a genuine Excellent equipment piece (1..3 affixes, scaled by box tier)
 *   AND a high-tier Jewel or Loch's/Condor's Feather material (+ bonus Zen)!
 */
export function openKundunBox(
  player: PlayerSaveData,
  boxUid: string,
  rng: () => number = Math.random
): KundunBoxOpenResult {
  const idx = player.inventory.findIndex((i) => i.uid === boxUid);
  if (idx === -1) {
    return { ok: false, boxTier: 1, rewards: [], zenBonus: 0, message: '背包中找不到該昆頓寶盒。' };
  }
  const boxItem = player.inventory[idx];
  const boxTpl = getItemTemplate(boxItem.templateId);
  if (boxTpl.category !== 'box' || !boxTpl.kundunBoxTier) {
    return { ok: false, boxTier: 1, rewards: [], zenBonus: 0, message: '此物品不是昆頓寶盒。' };
  }

  const tier = boxTpl.kundunBoxTier;

  // Pre-roll the stackable bonus jewel/feather so we calculate EXACT slot needs
  // (if the bonus jewel/feather already exists in the bag, it stacks for 0 extra slots!)
  let bonusId: string;
  let bonusQty = 1;
  const r = rng();
  if (tier === 5) {
    bonusId = r < 0.45 ? 'mat_condor_feather' : r < 0.78 ? 'jewel_creation' : 'jewel_soul';
    bonusQty = bonusId === 'jewel_soul' ? 2 : 1;
  } else if (tier === 4) {
    bonusId = r < 0.4 ? 'mat_loch_feather' : r < 0.72 ? 'jewel_creation' : 'jewel_bless';
    bonusQty = bonusId === 'jewel_bless' ? 2 : 1;
  } else if (tier === 3) {
    bonusId = r < 0.35 ? 'mat_loch_feather' : r < 0.68 ? 'jewel_chaos' : 'jewel_soul';
  } else if (tier === 2) {
    bonusId = r < 0.4 ? 'jewel_soul' : r < 0.75 ? 'jewel_life' : 'jewel_chaos';
  } else {
    bonusId = r < 0.5 ? 'jewel_bless' : r < 0.8 ? 'jewel_soul' : 'jewel_chaos';
  }

  const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked);
  const freedSlots = boxItem.quantity <= 1 ? 1 : 0;
  const bonusStacksExisting = player.inventory.some((i) => i.templateId === bonusId);
  const slotsNeeded = 1 + (bonusStacksExisting ? 0 : 1);
  const projectedSlots = player.inventory.length - freedSlots + slotsNeeded;

  if (projectedSlots > maxSlots) {
    const shortage = projectedSlots - maxSlots;
    return {
      ok: false,
      boxTier: tier,
      rewards: [],
      zenBonus: 0,
      message: `背包空間不足（目前 ${player.inventory.length}/${maxSlots}，還差 ${shortage} 格空位；請先一鍵賣出多餘裝備或解鎖擴充倉）！`,
    };
  }

  // Consume 1 box
  boxItem.quantity -= 1;
  if (boxItem.quantity <= 0) {
    player.inventory.splice(idx, 1);
  }

  const rewards: ItemInstance[] = [];

  // 1. Guaranteed Excellent Equipment piece (1..3 affixes, higher tiers guarantee 2..3 affixes!)
  const pool = getKundunGearPool(tier, player.classId);
  const chosen = pool[Math.floor(rng() * pool.length)];
  const excPool = getExcellentPoolForItem(chosen.id) ?? 'weapon';
  let affixCount: number;
  if (tier >= 5) {
    affixCount = rng() < 0.5 ? 3 : 2;
  } else if (tier >= 3) {
    affixCount = rng() < 0.28 ? 3 : rng() < 0.72 ? 2 : 1;
  } else {
    affixCount = rng() < 0.14 ? 3 : rng() < 0.45 ? 2 : 1;
  }
  const affixes = rollExcellentAffixes(excPool, affixCount, rng);
  const enhanceLevel = Math.min(9, tier + Math.floor(rng() * 3));
  const optionLevel = rng() < 0.45 + tier * 0.08 ? (tier >= 4 ? 12 : 8) : 4;
  const hasLuck = rng() < 0.55 + tier * 0.08;
  const hasSkill = Boolean(chosen.weaponSkillId) && rng() < 0.85;

  const excGear = createItemInstance(chosen.id, {
    enhanceLevel,
    optionLevel,
    hasLuck,
    hasSkill,
    excellentAffixes: affixes,
  });
  addItemToInventory(player, excGear);
  rewards.push(excGear);

  // 2. Guaranteed Bonus High-Tier Jewel or Feather Material
  const bonusItem = createItemInstance(bonusId, { quantity: bonusQty });
  addItemToInventory(player, bonusItem);
  rewards.push(bonusItem);

  const zenBonus = tier * 5000 + Math.floor(rng() * (tier * 2500));
  player.zen += zenBonus;

  const gearLabel = `卓越 ${chosen.name} +${enhanceLevel} (${affixes.length}詞條)`;
  const bonusTpl = getItemTemplate(bonusId);
  const bonusLabel = `${bonusTpl.name} ×${bonusQty}`;

  return {
    ok: true,
    boxTier: tier,
    rewards,
    zenBonus,
    message: `✨ 開啟【昆頓寶盒 +${tier}】獲得：${gearLabel}、${bonusLabel}、${zenBonus.toLocaleString()} Zen！`,
  };
}
