import { getItemTemplate } from '../data/items';
import type {
  AutoLootCategory,
  AutoLootFilter,
  AutoSellConfig,
  AutoSettings,
  ClassId,
  ItemInstance,
  PlayerSaveData,
} from '../types/game';
import { getMaxInventorySlots } from './loot';
import { estimateEquipmentPower, resolveDefaultComparisonSlot } from './stats';

export interface LootDropLike {
  zen?: number;
  item?: ItemInstance;
}

export interface AutoSellSweepResult {
  soldCount: number;
  earnedZen: number;
  soldItemNames: string[];
}

export function createDefaultLootFilter(): AutoLootFilter {
  return {
    ownClassOnly: false,
    zen: true,
    materials: true,
    skillbooks: true,
    normalEquip: true,
    excellentEquip: true,
    luckOptionEquip: true,
    potions: true,
  };
}

export function createDefaultAutoSellConfig(): AutoSellConfig {
  return {
    enabled: false,
    mode: 'on_pickup',
    bagThresholdPct: 0.8,
    sellNormalWhite: true,
    sellLowTierEquip: false,
    maxSellTier: 2,
    sellNoLuckNoOptOnly: true,
    sellLowerPowerEquip: false,
    sellLowerPowerIncludeExcellent: false,
    protectRareItems: true,
  };
}

export function createDefaultAutoSettings(): AutoSettings {
  return {
    autoHunt: false,
    autoPotion: true,
    hpThreshold: 0.65,
    mpThreshold: 0.35,
    autoLoot: true,
    autoBuff: true,
    offlineHuntEnabled: true,
    performanceMode: 'auto',
    useGlbModels: true,
    lootFilter: createDefaultLootFilter(),
    autoSell: createDefaultAutoSellConfig(),
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Safely merges partial or legacy AutoSettings from LocalStorage with full defaults.
 */
export function normalizeAutoSettings(
  raw?: Partial<AutoSettings> | null
): AutoSettings {
  const def = createDefaultAutoSettings();
  if (!raw || typeof raw !== 'object') return def;

  const rawFilter: Partial<AutoLootFilter> =
    raw.lootFilter && typeof raw.lootFilter === 'object' ? raw.lootFilter : {};
  const rawSell: Partial<AutoSellConfig> =
    raw.autoSell && typeof raw.autoSell === 'object' ? raw.autoSell : {};

  return {
    autoHunt: typeof raw.autoHunt === 'boolean' ? raw.autoHunt : def.autoHunt,
    autoPotion:
      typeof raw.autoPotion === 'boolean' ? raw.autoPotion : def.autoPotion,
    hpThreshold:
      typeof raw.hpThreshold === 'number' && Number.isFinite(raw.hpThreshold)
        ? clamp(raw.hpThreshold, 0.1, 0.9)
        : def.hpThreshold,
    mpThreshold:
      typeof raw.mpThreshold === 'number' && Number.isFinite(raw.mpThreshold)
        ? clamp(raw.mpThreshold, 0.1, 0.9)
        : def.mpThreshold,
    autoLoot: typeof raw.autoLoot === 'boolean' ? raw.autoLoot : def.autoLoot,
    autoBuff: typeof raw.autoBuff === 'boolean' ? raw.autoBuff : def.autoBuff,
    offlineHuntEnabled:
      typeof raw.offlineHuntEnabled === 'boolean'
        ? raw.offlineHuntEnabled
        : true,
    performanceMode:
      raw.performanceMode === 'power_saver' ||
      raw.performanceMode === 'high' ||
      raw.performanceMode === 'auto'
        ? raw.performanceMode
        : 'auto',
    useGlbModels:
      typeof raw.useGlbModels === 'boolean' ? raw.useGlbModels : true,
    lootFilter: {
      ownClassOnly:
        typeof rawFilter.ownClassOnly === 'boolean'
          ? rawFilter.ownClassOnly
          : def.lootFilter.ownClassOnly,
      zen:
        typeof rawFilter.zen === 'boolean'
          ? rawFilter.zen
          : def.lootFilter.zen,
      materials:
        typeof rawFilter.materials === 'boolean'
          ? rawFilter.materials
          : def.lootFilter.materials,
      skillbooks:
        typeof rawFilter.skillbooks === 'boolean'
          ? rawFilter.skillbooks
          : def.lootFilter.skillbooks,
      normalEquip:
        typeof rawFilter.normalEquip === 'boolean'
          ? rawFilter.normalEquip
          : def.lootFilter.normalEquip,
      excellentEquip:
        typeof rawFilter.excellentEquip === 'boolean'
          ? rawFilter.excellentEquip
          : def.lootFilter.excellentEquip,
      luckOptionEquip:
        typeof rawFilter.luckOptionEquip === 'boolean'
          ? rawFilter.luckOptionEquip
          : def.lootFilter.luckOptionEquip,
      potions:
        typeof rawFilter.potions === 'boolean'
          ? rawFilter.potions
          : def.lootFilter.potions,
    },
    autoSell: {
      enabled:
        typeof rawSell.enabled === 'boolean'
          ? rawSell.enabled
          : def.autoSell.enabled,
      mode:
        rawSell.mode === 'on_pickup' || rawSell.mode === 'bag_threshold'
          ? rawSell.mode
          : def.autoSell.mode,
      bagThresholdPct:
        typeof rawSell.bagThresholdPct === 'number' &&
        Number.isFinite(rawSell.bagThresholdPct)
          ? clamp(rawSell.bagThresholdPct, 0.5, 0.95)
          : def.autoSell.bagThresholdPct,
      sellNormalWhite:
        typeof rawSell.sellNormalWhite === 'boolean'
          ? rawSell.sellNormalWhite
          : def.autoSell.sellNormalWhite,
      sellLowTierEquip:
        typeof rawSell.sellLowTierEquip === 'boolean'
          ? rawSell.sellLowTierEquip
          : def.autoSell.sellLowTierEquip,
      maxSellTier:
        typeof rawSell.maxSellTier === 'number' &&
        Number.isFinite(rawSell.maxSellTier)
          ? Math.round(clamp(rawSell.maxSellTier, 1, 5))
          : def.autoSell.maxSellTier,
      sellNoLuckNoOptOnly:
        typeof rawSell.sellNoLuckNoOptOnly === 'boolean'
          ? rawSell.sellNoLuckNoOptOnly
          : def.autoSell.sellNoLuckNoOptOnly,
      sellLowerPowerEquip:
        typeof rawSell.sellLowerPowerEquip === 'boolean'
          ? rawSell.sellLowerPowerEquip
          : def.autoSell.sellLowerPowerEquip,
      sellLowerPowerIncludeExcellent:
        typeof rawSell.sellLowerPowerIncludeExcellent === 'boolean'
          ? rawSell.sellLowerPowerIncludeExcellent
          : def.autoSell.sellLowerPowerIncludeExcellent,
      protectRareItems:
        typeof rawSell.protectRareItems === 'boolean'
          ? rawSell.protectRareItems
          : def.autoSell.protectRareItems,
    },
  };
}

/**
 * Consistent Zen sell price shared by manual shop/bag selling and Auto-Sell.
 */
export function computeItemSellValue(item: ItemInstance): number {
  const tpl = getItemTemplate(item.templateId);
  if (tpl.category === 'quest') return 0;
  return Math.max(
    20,
    Math.round(
      tpl.buyPrice *
        0.35 *
        (1 + item.enhanceLevel * 0.2 + item.excellentAffixes.length * 0.5) *
        Math.max(1, item.quantity)
    )
  );
}

/**
 * Classifies a ground drop into one of the 7 user-configurable Auto-Pickup categories,
 * or 'special' for rare non-standard drops (wings/pet/dungeon objective) that should never be skipped when autoLoot is ON.
 */
export function classifyGroundDrop(
  drop: LootDropLike
): AutoLootCategory | 'special' | null {
  if (drop.zen && drop.zen > 0) return 'zen';
  if (!drop.item) return null;

  const item = drop.item;
  if (item.templateId === 'quest_archangel_weapon') return 'special';

  const tpl = getItemTemplate(item.templateId);
  switch (tpl.category) {
    case 'jewel':
    case 'material':
    case 'box':
    case 'quest':
    case 'ticket':
      return 'materials';
    case 'skillbook':
      return 'skillbooks';
    case 'potion':
      return 'potions';
    case 'wings':
    case 'pet':
      return 'special';
    case 'weapon':
    case 'armor':
    case 'accessory': {
      if (item.excellentAffixes.length > 0) return 'excellentEquip';
      if (item.hasLuck || item.optionLevel > 0) return 'luckOptionEquip';
      return 'normalEquip';
    }
    default:
      return null;
  }
}

/**
 * Determines whether a ground drop should be picked up by Auto-Pickup under current settings.
 */
/**
 * Returns true if the item is non-excellent ordinary equipment (weapon/armor/accessory with 0 excellent affixes).
 * Materials, jewels, skillbooks, tickets, boxes, quest tokens, potions, wings, and pets return false.
 */
export function isNormalWhiteEquipment(item: ItemInstance): boolean {
  if (!isEquipmentItem(item)) return false;
  return item.excellentAffixes.length === 0;
}

/**
 * Returns true if the item has no class restriction (universal items: jewels, materials,
 * potions, boxes, tickets, rings/pendants, pets, quest relics) OR includes `playerClassId`.
 */
export function isItemUsableByClass(
  item: ItemInstance,
  playerClassId: ClassId
): boolean {
  const tpl = getItemTemplate(item.templateId);
  const allowedClasses =
    tpl.classes && tpl.classes.length > 0
      ? tpl.classes
      : tpl.req?.classes && tpl.req.classes.length > 0
      ? tpl.req.classes
      : undefined;
  if (!allowedClasses) return true;
  return allowedClasses.includes(playerClassId);
}

export function shouldAutoPickupDrop(
  drop: LootDropLike,
  settings: AutoSettings,
  playerClassId?: ClassId
): boolean {
  if (!settings.autoLoot) return false;

  // Own-class filter: skip class-restricted equipment/skillbooks/wings not usable by the player's class
  if (
    settings.lootFilter.ownClassOnly &&
    playerClassId &&
    drop.item &&
    drop.item.templateId !== 'quest_archangel_weapon' &&
    !isItemUsableByClass(drop.item, playerClassId)
  ) {
    return false;
  }

  const cat = classifyGroundDrop(drop);
  if (!cat) return false;
  if (cat === 'special') return true;

  // Strict white-gear rule: when normalEquip ("普通白裝") is unchecked, NO non-excellent equipment
  // (even with +enhance, weapon skill, Luck, or +option) may be auto-picked up!
  if (drop.item && isNormalWhiteEquipment(drop.item)) {
    if (!settings.lootFilter.normalEquip) return false;
    if (cat === 'luckOptionEquip') {
      return Boolean(settings.lootFilter.luckOptionEquip);
    }
    return true;
  }

  return Boolean(settings.lootFilter[cat]);
}

/**
 * Hard safety protection: items that are NEVER auto-sold under any circumstances.
 * Covers jewels, feathers/materials, skill books, Kundun boxes, event tickets,
 * quest tokens, potions, wings, pets, and Chaos synthesis weapons.
 */
export function isHardProtectedFromAutoSell(item: ItemInstance): boolean {
  const tpl = getItemTemplate(item.templateId);
  if (
    tpl.category === 'jewel' ||
    tpl.category === 'material' ||
    tpl.category === 'skillbook' ||
    tpl.category === 'box' ||
    tpl.category === 'ticket' ||
    tpl.category === 'quest' ||
    tpl.category === 'potion' ||
    tpl.category === 'wings' ||
    tpl.category === 'pet'
  ) {
    return true;
  }
  if (tpl.isChaosWeapon) return true;
  return false;
}

/**
 * Full safety check for Auto-Sell.
 * By default (`protectRareItems: true`), NEVER sells:
 * - Any hard-protected item (jewels, feathers, skillbooks, Kundun boxes, tickets, quest tokens, wings, pets, chaos weapons, potions)
 * - Any Excellent equipment (`excellentAffixes.length > 0`)
 * - Any High-tier equipment (`tier >= 6`)
 * - Any High-enhanced equipment (`enhanceLevel >= 7`)
 */
export function isProtectedFromAutoSell(
  item: ItemInstance,
  config: AutoSellConfig
): boolean {
  if (isHardProtectedFromAutoSell(item)) return true;

  const tpl = getItemTemplate(item.templateId);
  if (config.protectRareItems) {
    if (item.excellentAffixes.length > 0) return true;
    if (tpl.tier >= 6) return true;
    if (item.enhanceLevel >= 7) return true;
  }
  return false;
}

export function isEquipmentItem(item: ItemInstance): boolean {
  const tpl = getItemTemplate(item.templateId);
  return (
    tpl.category === 'weapon' ||
    tpl.category === 'armor' ||
    tpl.category === 'accessory'
  );
}

/**
 * Returns true if `item` is equipment whose estimated combat power is strictly lower than
 * the player's currently equipped item in the corresponding slot (or weaker equipped ring when both ring slots are full).
 * Never returns true when the target slot is empty or for hard-protected items.
 */
export function isLowerPowerThanEquipped(
  item: ItemInstance,
  player: PlayerSaveData
): boolean {
  if (!isEquipmentItem(item)) return false;
  if (isHardProtectedFromAutoSell(item)) return false;
  const slot = resolveDefaultComparisonSlot(player, item);
  if (!slot) return false;
  const equipped = player.equipment[slot];
  if (!equipped) return false;
  return (
    estimateEquipmentPower(item, player.level) <
    estimateEquipmentPower(equipped, player.level)
  );
}

/**
 * Evaluates whether an item matches the user's Auto-Sell rules while strictly respecting Safety Protection.
 */
export function shouldAutoSellItem(
  item: ItemInstance,
  config: AutoSellConfig,
  player?: PlayerSaveData
): boolean {
  if (!config.enabled) return false;
  if (!isEquipmentItem(item)) return false;
  if (isHardProtectedFromAutoSell(item)) return false;

  const tpl = getItemTemplate(item.templateId);
  const isExcellent = item.excellentAffixes.length > 0;
  const hasLuckOrOpt = item.hasLuck || item.optionLevel > 0;

  // Rule 3 (optional): Auto-sell equipment with lower estimated power than the currently equipped item
  if (config.sellLowerPowerEquip && player) {
    const protectedByEnh = config.protectRareItems && item.enhanceLevel >= 7;
    const protectedByExc =
      isExcellent && !config.sellLowerPowerIncludeExcellent;
    if (
      !protectedByEnh &&
      !protectedByExc &&
      isLowerPowerThanEquipped(item, player)
    ) {
      return true;
    }
  }

  if (isProtectedFromAutoSell(item, config)) return false;

  // Even if protectRareItems is manually unlocked, white/low-tier rules never blindly sell excellent items
  if (isExcellent) return false;

  // Rule 1: Auto-sell plain white gear (non-excellent, no luck, no +option)
  if (config.sellNormalWhite && !hasLuckOrOpt) {
    return true;
  }

  // Rule 2: Auto-sell low-tier non-excellent gear (tier <= maxSellTier)
  if (config.sellLowTierEquip && tpl.tier <= config.maxSellTier) {
    if (config.sellNoLuckNoOptOnly && hasLuckOrOpt) {
      return false;
    }
    return true;
  }

  return false;
}

export function isStackableItem(item: ItemInstance): boolean {
  const tpl = getItemTemplate(item.templateId);
  return (
    tpl.category === 'jewel' ||
    tpl.category === 'potion' ||
    tpl.category === 'quest' ||
    tpl.category === 'material' ||
    tpl.category === 'skillbook' ||
    tpl.category === 'ticket' ||
    tpl.category === 'box'
  );
}

export function isBagAtAutoSellThreshold(
  player: PlayerSaveData,
  config: AutoSellConfig = player.autoSettings.autoSell
): boolean {
  if (!config.enabled) return false;
  const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked);
  return player.inventory.length / Math.max(1, maxSlots) >= config.bagThresholdPct;
}

/**
 * Anti-stuck guard for Auto-Hunt: returns true if picking up this drop will succeed
 * (Zen, immediate auto-sell on pickup, existing stackable slot, bag has room, or bag_threshold sweep can free a slot).
 */
export function canAcceptAutoPickup(
  player: PlayerSaveData,
  drop: LootDropLike
): boolean {
  if (drop.zen && drop.zen > 0) return true;
  if (!drop.item) return false;

  const autoSell = player.autoSettings.autoSell;
  if (
    autoSell.enabled &&
    autoSell.mode === 'on_pickup' &&
    shouldAutoSellItem(drop.item, autoSell, player)
  ) {
    return true;
  }

  if (
    isStackableItem(drop.item) &&
    player.inventory.some((i) => i.templateId === drop.item!.templateId)
  ) {
    return true;
  }

  const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked);
  if (player.inventory.length < maxSlots) return true;

  // If bag is full and bag_threshold auto-sell can free at least 1 slot, allow pickup
  if (
    autoSell.enabled &&
    autoSell.mode === 'bag_threshold' &&
    player.inventory.some((i) => shouldAutoSellItem(i, autoSell, player))
  ) {
    return true;
  }

  return false;
}

/**
 * Sweeps the player's inventory and auto-sells all items matching `config` rules into Zen.
 */
export function runAutoSellInventorySweep(
  player: PlayerSaveData,
  config: AutoSellConfig = player.autoSettings.autoSell
): AutoSellSweepResult {
  if (!config.enabled) {
    return { soldCount: 0, earnedZen: 0, soldItemNames: [] };
  }

  let soldCount = 0;
  let earnedZen = 0;
  const soldItemNames: string[] = [];

  for (let i = player.inventory.length - 1; i >= 0; i--) {
    const it = player.inventory[i];
    if (shouldAutoSellItem(it, config, player)) {
      const val = computeItemSellValue(it);
      const tpl = getItemTemplate(it.templateId);
      player.inventory.splice(i, 1);
      earnedZen += val;
      soldCount += 1;
      soldItemNames.push(tpl.name);
    }
  }

  if (earnedZen > 0) {
    player.zen += earnedZen;
  }

  return { soldCount, earnedZen, soldItemNames };
}

/**
 * Returns unequipped Excellent equipment items in the player's inventory matching `tier <= maxTier`.
 * Never includes hard-protected items (jewels, feathers, boxes, skillbooks, wings, pets, chaos weapons).
 * By default (`protectHighEnhance: true`), spares items enhanced to +7 or higher.
 */
export function getSellableExcellentByTier(
  player: PlayerSaveData,
  maxTier: number,
  options: { protectHighEnhance?: boolean } = {}
): ItemInstance[] {
  const tierCap = Math.max(1, Math.min(8, Math.round(maxTier)));
  const protectHighEnhance = options.protectHighEnhance ?? true;
  return player.inventory.filter((it) => {
    if (!isEquipmentItem(it)) return false;
    if (isHardProtectedFromAutoSell(it)) return false;
    if (it.excellentAffixes.length === 0) return false;
    if (protectHighEnhance && it.enhanceLevel >= 7) return false;
    const tpl = getItemTemplate(it.templateId);
    return tpl.tier <= tierCap;
  });
}

/**
 * One-click batch sell for unequipped Excellent equipment up to `maxTier` (1..8) in the bag.
 */
export function batchSellExcellentByTier(
  player: PlayerSaveData,
  maxTier: number,
  options: { protectHighEnhance?: boolean } = {}
): AutoSellSweepResult {
  const targets = new Set(
    getSellableExcellentByTier(player, maxTier, options).map((it) => it.uid)
  );
  if (targets.size === 0) {
    return { soldCount: 0, earnedZen: 0, soldItemNames: [] };
  }

  let soldCount = 0;
  let earnedZen = 0;
  const soldItemNames: string[] = [];

  for (let i = player.inventory.length - 1; i >= 0; i--) {
    const it = player.inventory[i];
    if (!targets.has(it.uid)) continue;
    const val = computeItemSellValue(it);
    const tpl = getItemTemplate(it.templateId);
    player.inventory.splice(i, 1);
    earnedZen += val;
    soldCount += 1;
    soldItemNames.push(`卓越 ${tpl.name}`);
  }

  if (earnedZen > 0) {
    player.zen += earnedZen;
  }

  return { soldCount, earnedZen, soldItemNames };
}

/**
 * One-click batch sell for all unequipped non-excellent white equipment in the bag.
 */
export function batchSellNormalWhiteInBag(
  player: PlayerSaveData,
  options: { protectHighEnhance?: boolean } = {}
): AutoSellSweepResult {
  const protectHighEnhance = options.protectHighEnhance ?? true;
  let soldCount = 0;
  let earnedZen = 0;
  const soldItemNames: string[] = [];

  for (let i = player.inventory.length - 1; i >= 0; i--) {
    const it = player.inventory[i];
    if (!isNormalWhiteEquipment(it)) continue;
    if (isHardProtectedFromAutoSell(it)) continue;
    if (protectHighEnhance && it.enhanceLevel >= 7) continue;
    const val = computeItemSellValue(it);
    const tpl = getItemTemplate(it.templateId);
    player.inventory.splice(i, 1);
    earnedZen += val;
    soldCount += 1;
    soldItemNames.push(tpl.name);
  }

  if (earnedZen > 0) {
    player.zen += earnedZen;
  }

  return { soldCount, earnedZen, soldItemNames };
}
