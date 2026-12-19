import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  batchSellExcellentByTier,
  batchSellNormalWhiteInBag,
  canAcceptAutoPickup,
  getSellableExcellentByTier,
  classifyGroundDrop,
  computeItemSellValue,
  createDefaultAutoSettings,
  isItemUsableByClass,
  isLowerPowerThanEquipped,
  normalizeAutoSettings,
  runAutoSellInventorySweep,
  shouldAutoPickupDrop,
  shouldAutoSellItem,
} from '../src/systems/autoLoot';
import { openKundunBox } from '../src/systems/kundunBox';
import { createItemInstance, getMaxInventorySlots } from '../src/systems/loot';
import {
  createNewPlayer,
  createSaveEnvelope,
  deserializeSave,
  serializeSave,
  ThrottledSaveManager,
  type StorageLike,
} from '../src/systems/save';

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

describe('Auto-Pickup Filtering, Auto-Sell Rules, Safety Protection & Persistence', () => {
  it('classifies and filters all 7 Auto-Pickup categories plus master toggle', () => {
    const settings = createDefaultAutoSettings();

    const zenDrop = { zen: 500 };
    const blessDrop = { item: createItemInstance('jewel_bless') };
    const featherDrop = { item: createItemInstance('mat_loch_feather') };
    const boxDrop = { item: createItemInstance('box_kundun_3') };
    const tokenDrop = { item: createItemInstance('token_job2') };
    const ticketDrop = { item: createItemInstance('ticket_blood_castle') };
    const bookDrop = { item: createItemInstance('book_twisting_slash') };
    const normalDrop = { item: createItemInstance('dk_set_1_helm') };
    const excDrop = {
      item: createItemInstance('wpn_dk_2', { excellentAffixes: ['exc_rate_10'] }),
    };
    const luckDrop = { item: createItemInstance('dk_set_2_armor', { hasLuck: true }) };
    const optDrop = { item: createItemInstance('dk_set_2_boots', { optionLevel: 8 }) };
    const potDrop = { item: createItemInstance('pot_hp_small', { quantity: 2 }) };

    expect(classifyGroundDrop(zenDrop)).toBe('zen');
    expect(classifyGroundDrop(blessDrop)).toBe('materials');
    expect(classifyGroundDrop(featherDrop)).toBe('materials');
    expect(classifyGroundDrop(boxDrop)).toBe('materials');
    expect(classifyGroundDrop(tokenDrop)).toBe('materials');
    expect(classifyGroundDrop(ticketDrop)).toBe('materials');
    expect(classifyGroundDrop(bookDrop)).toBe('skillbooks');
    expect(classifyGroundDrop(normalDrop)).toBe('normalEquip');
    expect(classifyGroundDrop(excDrop)).toBe('excellentEquip');
    expect(classifyGroundDrop(luckDrop)).toBe('luckOptionEquip');
    expect(classifyGroundDrop(optDrop)).toBe('luckOptionEquip');
    expect(classifyGroundDrop(potDrop)).toBe('potions');

    // Default: all categories enabled
    for (const d of [
      zenDrop,
      blessDrop,
      featherDrop,
      boxDrop,
      tokenDrop,
      ticketDrop,
      bookDrop,
      normalDrop,
      excDrop,
      luckDrop,
      optDrop,
      potDrop,
    ]) {
      expect(shouldAutoPickupDrop(d, settings)).toBe(true);
    }

    // Disable normalEquip and potions: ALL non-excellent white gear (even with Luck/+Opt/+Enhance) is blocked!
    settings.lootFilter.normalEquip = false;
    settings.lootFilter.potions = false;
    expect(shouldAutoPickupDrop(normalDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(luckDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(optDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(potDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(excDrop, settings)).toBe(true);
    expect(shouldAutoPickupDrop(blessDrop, settings)).toBe(true);
    expect(shouldAutoPickupDrop(bookDrop, settings)).toBe(true);
    expect(shouldAutoPickupDrop(zenDrop, settings)).toBe(true);

    // Master switch OFF disables all auto-pickup
    settings.autoLoot = false;
    expect(shouldAutoPickupDrop(zenDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(blessDrop, settings)).toBe(false);
    expect(shouldAutoPickupDrop(excDrop, settings)).toBe(false);
  });

  it('enforces strict Auto-Sell safety protection on rare, excellent, and non-equipment items', () => {
    const config = {
      enabled: true,
      mode: 'on_pickup' as const,
      bagThresholdPct: 0.8,
      sellNormalWhite: true,
      sellLowTierEquip: true,
      maxSellTier: 5,
      sellNoLuckNoOptOnly: false,
      sellLowerPowerEquip: false,
      sellLowerPowerIncludeExcellent: false,
      protectRareItems: true,
    };

    // Must NEVER auto-sell any of these protected items!
    const protectedItems = [
      createItemInstance('wpn_dk_1', { excellentAffixes: ['exc_rate_10'] }), // Excellent weapon
      createItemInstance('dk_set_1_armor', { excellentAffixes: ['hp_pct_4', 'dmg_dec_4'] }), // Excellent armor
      createItemInstance('jewel_bless'),
      createItemInstance('jewel_soul'),
      createItemInstance('jewel_life'),
      createItemInstance('jewel_chaos'),
      createItemInstance('jewel_creation'),
      createItemInstance('mat_loch_feather'),
      createItemInstance('mat_condor_feather'),
      createItemInstance('book_twisting_slash'),
      createItemInstance('box_kundun_1'),
      createItemInstance('box_kundun_5'),
      createItemInstance('ticket_blood_castle'),
      createItemInstance('ticket_devil_square'),
      createItemInstance('token_job2'),
      createItemInstance('token_job3'),
      createItemInstance('wing_gen1_starter'),
      createItemInstance('pet_angel'),
      createItemInstance('wpn_chaos_axe'),
      createItemInstance('pot_hp_small', { quantity: 10 }),
      createItemInstance('dk_set_7_armor'), // High-tier (tier 7 >= 6)
      createItemInstance('wpn_dk_1', { enhanceLevel: 7 }), // High-enhanced (+7)
    ];

    for (const item of protectedItems) {
      expect(shouldAutoSellItem(item, config)).toBe(false);
    }

    // Plain low-tier white gear SHOULD be auto-sold
    const whiteHelm = createItemInstance('dk_set_1_helm');
    expect(shouldAutoSellItem(whiteHelm, config)).toBe(true);

    // When sellNoLuckNoOptOnly is enabled, Luck / +Opt low-tier gear is kept
    const luckArmor = createItemInstance('dk_set_2_armor', { hasLuck: true });
    const optBoots = createItemInstance('dk_set_2_boots', { optionLevel: 4 });
    expect(shouldAutoSellItem(luckArmor, config)).toBe(true);
    expect(shouldAutoSellItem(optBoots, config)).toBe(true);

    const strictConfig = { ...config, sellNoLuckNoOptOnly: true };
    expect(shouldAutoSellItem(luckArmor, strictConfig)).toBe(false);
    expect(shouldAutoSellItem(optBoots, strictConfig)).toBe(false);
    expect(shouldAutoSellItem(whiteHelm, strictConfig)).toBe(true);

    // Tier threshold works when sellNormalWhite is false and sellLowTierEquip is true
    const tierOnlyConfig = {
      ...config,
      sellNormalWhite: false,
      sellLowTierEquip: true,
      maxSellTier: 2,
      sellNoLuckNoOptOnly: true,
    };
    expect(shouldAutoSellItem(createItemInstance('dk_set_2_helm'), tierOnlyConfig)).toBe(true);
    expect(shouldAutoSellItem(createItemInstance('dk_set_3_helm'), tierOnlyConfig)).toBe(false);
  });

  it('auto-picks and auto-sells eligible white gear on_pickup in GameWorld while keeping protected drops', () => {
    const player = createNewPlayer('dk', '自動拾取測試');
    player.x = 900;
    player.y = 900;
    player.autoSettings.autoLoot = true;
    player.autoSettings.lootFilter.potions = false; // Ignore potions
    player.autoSettings.autoSell.enabled = true;
    player.autoSettings.autoSell.mode = 'on_pickup';
    player.autoSettings.autoSell.sellNormalWhite = true;
    player.autoSettings.autoSell.protectRareItems = true;

    const world = new GameWorld(player);
    const startZen = player.zen;
    const startInvLen = player.inventory.length;

    const whiteSword = createItemInstance('wpn_dk_1');
    const expectedSellZen = computeItemSellValue(whiteSword);
    const excArmor = createItemInstance('dk_set_2_armor', {
      excellentAffixes: ['hp_pct_4'],
    });
    const pot = createItemInstance('pot_hp_small', { quantity: 1 });

    // Place 3 drops within auto-pickup radius (88px)
    world.drops.push(
      {
        id: 101,
        x: player.x + 25,
        y: player.y,
        item: whiteSword,
        beamColor: '#94a3b8',
        beamStrength: 0.7,
        label: '短劍',
        age: 0,
        maxAge: 30,
      },
      {
        id: 102,
        x: player.x - 25,
        y: player.y,
        item: excArmor,
        beamColor: '#22c55e',
        beamStrength: 2.2,
        label: '卓越 青銅鎧甲',
        age: 0,
        maxAge: 30,
      },
      {
        id: 103,
        x: player.x,
        y: player.y + 25,
        item: pot,
        beamColor: '#ef4444',
        beamStrength: 0,
        label: '小型治療藥水',
        age: 0,
        maxAge: 30,
      }
    );

    world.update(0.016);

    // 1. White sword was auto-picked & immediately auto-sold for Zen (NOT added to bag)
    expect(player.zen).toBe(startZen + expectedSellZen);
    expect(world.autoSoldCount).toBe(1);
    expect(world.autoSoldZen).toBe(expectedSellZen);

    // 2. Excellent armor was auto-picked and safely KEPT in inventory
    expect(player.inventory.length).toBe(startInvLen + 1);
    expect(player.inventory.some((i) => i.uid === excArmor.uid)).toBe(true);

    // 3. Potion was filtered out and remains on the ground
    expect(world.drops.length).toBe(1);
    expect(world.drops[0].item?.uid).toBe(pot.uid);
  });

  it('triggers batch auto-sell sweep when bag hits bag_threshold and prevents full-bag stall', () => {
    const player = createNewPlayer('dw', '門檻測試');
    player.inventory = [];
    const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked); // 24

    // Fill 18 slots with white helms and 1 slot with a protected Jewel of Bless (19/24 = 79.1%)
    for (let i = 0; i < 18; i++) {
      player.inventory.push(createItemInstance('dw_set_1_helm'));
    }
    const jewel = createItemInstance('jewel_bless', { quantity: 3 });
    player.inventory.push(jewel);

    player.autoSettings.autoLoot = true;
    player.autoSettings.autoSell.enabled = true;
    player.autoSettings.autoSell.mode = 'bag_threshold';
    player.autoSettings.autoSell.bagThresholdPct = 0.8; // 20/24 = 83.3% >= 80%
    player.autoSettings.autoSell.sellNormalWhite = true;

    const world = new GameWorld(player);
    const startZen = player.zen;

    // Drop 1 more white helm right next to player -> pushing bag to 20/24 (>=80%) -> triggers sweep!
    const extraHelm = createItemInstance('dw_set_1_boots');
    world.drops.push({
      id: 201,
      x: player.x + 15,
      y: player.y,
      item: extraHelm,
      beamColor: '#94a3b8',
      beamStrength: 0.7,
      label: '革布戰靴',
      age: 0,
      maxAge: 30,
    });

    world.update(0.016);

    // All 19 white items should have been swept into Zen; only Jewel of Bless remains!
    expect(player.inventory.length).toBe(1);
    expect(player.inventory[0].templateId).toBe('jewel_bless');
    expect(player.zen).toBeGreaterThan(startZen);
    expect(world.autoSoldCount).toBe(19);

    // Anti-stuck check: when bag is full of protected items and autoSell is OFF, canAcceptAutoPickup returns false for non-stackable gear
    player.inventory = [];
    for (let i = 0; i < maxSlots; i++) {
      player.inventory.push(createItemInstance('wpn_dw_1', { excellentAffixes: ['exc_rate_10'] }));
    }
    player.autoSettings.autoSell.enabled = false;
    expect(canAcceptAutoPickup(player, { item: createItemInstance('dw_set_1_helm') })).toBe(false);
    expect(canAcceptAutoPickup(player, { zen: 100 })).toBe(true);

    // Direct sweep helper respects disabled flag
    const noop = runAutoSellInventorySweep(player, player.autoSettings.autoSell);
    expect(noop.soldCount).toBe(0);
  });

  it('persists custom Auto-Pickup and Auto-Sell rules across LocalStorage reload and migrates legacy saves', () => {
    const storage = new MemoryStorage();
    const mgr = new ThrottledSaveManager(storage, 'mu_test_autoloot', 1000);
    const player = createNewPlayer('fe', '設定持久化測試');

    player.autoSettings.autoLoot = true;
    player.autoSettings.lootFilter.normalEquip = false;
    player.autoSettings.lootFilter.potions = false;
    player.autoSettings.lootFilter.excellentEquip = true;
    player.autoSettings.autoSell.enabled = true;
    player.autoSettings.autoSell.mode = 'bag_threshold';
    player.autoSettings.autoSell.bagThresholdPct = 0.85;
    player.autoSettings.autoSell.sellNormalWhite = true;
    player.autoSettings.autoSell.sellLowTierEquip = true;
    player.autoSettings.autoSell.maxSellTier = 3;
    player.autoSettings.autoSell.sellNoLuckNoOptOnly = false;
    player.autoSettings.autoSell.protectRareItems = true;

    expect(mgr.flushNow(player, 2000)).toBe(true);
    const loaded = mgr.load();
    expect(loaded).not.toBeNull();
    expect(loaded!.player.autoSettings).toEqual(player.autoSettings);

    // Legacy save payload missing lootFilter & autoSell
    const legacyEnvelope = createSaveEnvelope(createNewPlayer('dk'), 3000);
    const rawObj = JSON.parse(serializeSave(legacyEnvelope));
    delete rawObj.player.autoSettings.lootFilter;
    delete rawObj.player.autoSettings.autoSell;

    const migrated = deserializeSave(JSON.stringify(rawObj));
    expect(migrated).not.toBeNull();
    expect(migrated!.player.autoSettings.lootFilter.zen).toBe(true);
    expect(migrated!.player.autoSettings.lootFilter.materials).toBe(true);
    expect(migrated!.player.autoSettings.autoSell.enabled).toBe(false);
    expect(migrated!.player.autoSettings.autoSell.protectRareItems).toBe(true);

    // Clamping invalid numeric ranges
    const clamped = normalizeAutoSettings({
      hpThreshold: 5,
      autoSell: {
        enabled: true,
        mode: 'bag_threshold',
        bagThresholdPct: 0.1,
        sellNormalWhite: true,
        sellLowTierEquip: true,
        maxSellTier: 99,
        sellNoLuckNoOptOnly: true,
      sellLowerPowerEquip: false,
      sellLowerPowerIncludeExcellent: false,
        protectRareItems: true,
      },
    });
    expect(clamped.hpThreshold).toBe(0.9);
    expect(clamped.autoSell.bagThresholdPct).toBe(0.5);
    expect(clamped.autoSell.maxSellTier).toBe(5);
  });

  it('never auto-picks non-excellent white gear when normalEquip is OFF, unless explicitly tapped manually', () => {
    const player = createNewPlayer('dk', '白裝過濾實測');
    player.x = 980;
    player.y = 920;
    player.autoSettings.autoLoot = true;
    player.autoSettings.autoHunt = true;
    player.autoSettings.lootFilter.normalEquip = false;
    player.autoSettings.lootFilter.luckOptionEquip = true; // Even if legacy flag is true, normalEquip=false blocks all white gear!
    player.autoSettings.lootFilter.excellentEquip = true;
    player.autoSettings.lootFilter.materials = true;

    const world = new GameWorld(player);
    const startInvLen = player.inventory.length;

    const plainWhite = createItemInstance('wpn_dk_1');
    const luckOptWhite = createItemInstance('dk_set_1_armor', {
      enhanceLevel: 2,
      hasLuck: true,
      optionLevel: 8,
    });
    const excSword = createItemInstance('wpn_dk_2', {
      excellentAffixes: ['exc_rate_10'],
    });
    const blessJewel = createItemInstance('jewel_bless');

    world.drops.push(
      {
        id: 501,
        x: player.x + 12,
        y: player.y,
        item: plainWhite,
        beamColor: '#94a3b8',
        beamStrength: 0.7,
        label: '短劍',
        age: 0,
        maxAge: 40,
      },
      {
        id: 502,
        x: player.x - 12,
        y: player.y,
        item: luckOptWhite,
        beamColor: '#38bdf8',
        beamStrength: 1.3,
        label: '皮革鎧甲 +2',
        age: 0,
        maxAge: 40,
      },
      {
        id: 503,
        x: player.x,
        y: player.y + 14,
        item: excSword,
        beamColor: '#22c55e',
        beamStrength: 2.2,
        label: '卓越 雙手劍',
        age: 0,
        maxAge: 40,
      },
      {
        id: 504,
        x: player.x,
        y: player.y - 14,
        item: blessJewel,
        beamColor: '#e879f9',
        beamStrength: 2.0,
        label: '祝福寶石',
        age: 0,
        maxAge: 40,
      }
    );

    // Step multiple ticks: auto-pickup + defense-in-depth pickupDrop({ fromAutoLoot: true })
    for (let i = 0; i < 10; i++) {
      world.update(0.05);
    }

    // Direct auto-loot call on remaining white item must also be rejected
    const plainIdx = world.drops.findIndex((d) => d.item?.uid === plainWhite.uid);
    expect(plainIdx).toBeGreaterThanOrEqual(0);
    expect(world.pickupDrop(plainIdx, { fromAutoLoot: true })).toBe(false);

    // Neither white item entered inventory; both remain on the ground
    expect(player.inventory.some((i) => i.uid === plainWhite.uid)).toBe(false);
    expect(player.inventory.some((i) => i.uid === luckOptWhite.uid)).toBe(false);
    expect(world.drops.some((d) => d.item?.uid === plainWhite.uid)).toBe(true);
    expect(world.drops.some((d) => d.item?.uid === luckOptWhite.uid)).toBe(true);

    // Excellent gear & Jewel WERE auto-picked up
    expect(player.inventory.some((i) => i.uid === excSword.uid)).toBe(true);
    expect(player.inventory.some((i) => i.templateId === 'jewel_bless')).toBe(true);
    expect(player.inventory.length).toBeGreaterThanOrEqual(startInvLen + 1);

    // Explicit manual click on the white drop DOES pick it up (even if player walked away during autoHunt)
    player.autoSettings.autoHunt = false;
    const manualDrop = world.drops.find((d) => d.item?.uid === plainWhite.uid)!;
    world.handleWorldTap(manualDrop.x, manualDrop.y);
    for (let i = 0; i < 40; i++) {
      if (player.inventory.some((it) => it.uid === plainWhite.uid)) break;
      world.update(0.05);
    }
    expect(player.inventory.some((i) => i.uid === plainWhite.uid)).toBe(true);
  });

  it('supports one-click batch selling of Excellent equipment by tier (1..8) with optional +7 protection', () => {
    const player = createNewPlayer('dw', '卓越批量賣出測試');
    player.inventory = [];

    const excT1 = createItemInstance('dw_set_1_helm', { excellentAffixes: ['hp_pct_4'] });
    const excT3 = createItemInstance('dw_set_3_armor', { excellentAffixes: ['dmg_dec_4'], enhanceLevel: 3 });
    const excT3HighEnh = createItemInstance('dw_set_3_boots', { excellentAffixes: ['def_rate_10'], enhanceLevel: 7 });
    const excT5 = createItemInstance('dw_set_5_armor', { excellentAffixes: ['hp_pct_4', 'dmg_dec_4'] });
    const whiteT2 = createItemInstance('dw_set_2_helm');
    const jewel = createItemInstance('jewel_bless', { quantity: 5 });
    const box = createItemInstance('box_kundun_3');

    player.inventory.push(excT1, excT3, excT3HighEnh, excT5, whiteT2, jewel, box);
    const startZen = player.zen;

    // Tier <= 3 with +7 protection: sells excT1 and excT3 only
    const preview = getSellableExcellentByTier(player, 3, { protectHighEnhance: true });
    expect(preview.map((i) => i.uid)).toEqual([excT1.uid, excT3.uid]);

    const res1 = batchSellExcellentByTier(player, 3, { protectHighEnhance: true });
    expect(res1.soldCount).toBe(2);
    expect(res1.earnedZen).toBe(computeItemSellValue(excT1) + computeItemSellValue(excT3));
    expect(player.zen).toBe(startZen + res1.earnedZen);
    expect(player.inventory.some((i) => i.uid === excT3HighEnh.uid)).toBe(true);
    expect(player.inventory.some((i) => i.uid === excT5.uid)).toBe(true);
    expect(player.inventory.some((i) => i.uid === jewel.uid)).toBe(true);
    expect(player.inventory.some((i) => i.uid === box.uid)).toBe(true);

    // Tier <= 8 without +7 protection: sells remaining excT3HighEnh & excT5, still preserves white/jewel/box
    const res2 = batchSellExcellentByTier(player, 8, { protectHighEnhance: false });
    expect(res2.soldCount).toBe(2);
    expect(player.inventory.map((i) => i.uid)).toEqual([whiteT2.uid, jewel.uid, box.uid]);

    // One-click sell normal white in bag: sells whiteT2 only
    const resWhite = batchSellNormalWhiteInBag(player);
    expect(resWhite.soldCount).toBe(1);
    expect(player.inventory.map((i) => i.uid)).toEqual([jewel.uid, box.uid]);
  });

  it('opens Kundun Box at 24/24 full bag when consuming the box frees 1 slot and bonus jewel stacks into existing stack', () => {
    const player = createNewPlayer('dw', '滿包開寶盒測試');
    player.inventory = [];

    // Fill 24/24: 1x Kundun Box +3, 1x Jewel of Soul stack, 22x filler items
    const box = createItemInstance('box_kundun_3', { quantity: 1 });
    const soulStack = createItemInstance('jewel_soul', { quantity: 16 });
    player.inventory.push(box, soulStack);
    for (let i = 0; i < 22; i++) {
      player.inventory.push(createItemInstance('dw_set_1_helm'));
    }
    expect(player.inventory.length).toBe(24);

    // rng = 0.9 -> tier 3 bonus rolls 'jewel_soul', which stacks into existing soulStack (0 extra slots!)
    const resOk = openKundunBox(player, box.uid, () => 0.9);
    expect(resOk.ok).toBe(true);
    expect(player.inventory.length).toBe(24);
    expect(soulStack.quantity).toBe(17);

    // Now test when bonus item is NOT in bag (rng = 0.1 -> mat_loch_feather) at 24/24: fails cleanly with exact shortage
    const box2 = createItemInstance('box_kundun_3', { quantity: 1 });
    player.inventory[23] = box2;
    const resFail = openKundunBox(player, box2.uid, () => 0.1);
    expect(resFail.ok).toBe(false);
    expect(resFail.message).toContain('24/24');
    expect(resFail.message).toContain('還差 1 格');
  });

  it('skips non-own-class equipment & skillbooks when ownClassOnly is enabled while keeping own-class & universal drops', () => {
    const player = createNewPlayer('dw', '本職業拾取測試');
    player.inventory = [];
    player.autoSettings.autoLoot = true;
    player.autoSettings.lootFilter.ownClassOnly = true;
    player.autoSettings.lootFilter.normalEquip = true;
    player.autoSettings.lootFilter.excellentEquip = true;
    player.autoSettings.lootFilter.skillbooks = true;
    player.autoSettings.lootFilter.materials = true;

    const dkSword = createItemInstance('dk_set_3_helm', { excellentAffixes: ['exc_rate_10'] });
    const dkArmor = createItemInstance('dk_set_2_armor');
    const dkBook = createItemInstance('book_death_stab'); // dk only
    const dwStaff = createItemInstance('dw_set_3_helm', { excellentAffixes: ['exc_rate_10'] });
    const dwBook = createItemInstance('book_evil_spirits'); // dw & mg
    const jewel = createItemInstance('jewel_bless'); // universal

    expect(isItemUsableByClass(dkSword, 'dw')).toBe(false);
    expect(isItemUsableByClass(dkBook, 'dw')).toBe(false);
    expect(isItemUsableByClass(dwStaff, 'dw')).toBe(true);
    expect(isItemUsableByClass(dwBook, 'dw')).toBe(true);
    expect(isItemUsableByClass(dwBook, 'mg')).toBe(true);
    expect(isItemUsableByClass(jewel, 'dw')).toBe(true);

    expect(shouldAutoPickupDrop({ item: dkSword }, player.autoSettings, 'dw')).toBe(false);
    expect(shouldAutoPickupDrop({ item: dkArmor }, player.autoSettings, 'dw')).toBe(false);
    expect(shouldAutoPickupDrop({ item: dkBook }, player.autoSettings, 'dw')).toBe(false);
    expect(shouldAutoPickupDrop({ item: dwStaff }, player.autoSettings, 'dw')).toBe(true);
    expect(shouldAutoPickupDrop({ item: dwBook }, player.autoSettings, 'dw')).toBe(true);
    expect(shouldAutoPickupDrop({ item: jewel }, player.autoSettings, 'dw')).toBe(true);
    expect(shouldAutoPickupDrop({ zen: 500 }, player.autoSettings, 'dw')).toBe(true);

    // End-to-end GameWorld check: off-class drops stay on ground under autoLoot, manual click still works
    const world = new GameWorld(player);
    world.drops = [
      { id: 9001, x: player.x + 12, y: player.y, item: dkSword, label: 'DK卓越劍', beamColor: '#4ade80', beamStrength: 1.4, age: 0, maxAge: 40 },
      { id: 9002, x: player.x + 14, y: player.y, item: dkBook, label: 'DK技能書', beamColor: '#22d3ee', beamStrength: 1.0, age: 0, maxAge: 40 },
      { id: 9003, x: player.x + 16, y: player.y, item: dwStaff, label: 'DW卓越杖', beamColor: '#4ade80', beamStrength: 1.4, age: 0, maxAge: 40 },
      { id: 9004, x: player.x + 18, y: player.y, item: jewel, label: '祝福寶石', beamColor: '#e879f9', beamStrength: 1.5, age: 0, maxAge: 40 },
    ];

    for (let i = 0; i < 6; i++) {
      world.update(0.1);
    }

    const bagIds = player.inventory.map((i) => i.templateId);
    expect(bagIds).toContain('dw_set_3_helm');
    expect(bagIds).toContain('jewel_bless');
    expect(bagIds).not.toContain('dk_set_3_helm');
    expect(bagIds).not.toContain('book_death_stab');

    // Manual pickup still succeeds if player explicitly clicks the off-class drop
    const dkIdx = world.drops.findIndex((d) => d.id === 9001);
    expect(dkIdx).toBeGreaterThanOrEqual(0);
    expect(world.pickupDrop(dkIdx, { fromAutoLoot: true })).toBe(false);
    expect(world.pickupDrop(dkIdx, { fromAutoLoot: false })).toBe(true);
    expect(player.inventory.some((i) => i.templateId === 'dk_set_3_helm')).toBe(true);
  });

  it('auto-sells equipment with lower combat power than equipped slot while keeping stronger items, empty slots, and +7↑ protected gear', () => {
    const player = createNewPlayer('dw', '戰力自動賣出測試');
    player.inventory = [];

    // Equip a strong T4 +4 Excellent armor; leave helm empty
    const equippedArmor = createItemInstance('dw_set_4_armor', {
      enhanceLevel: 4,
      hasLuck: true,
      excellentAffixes: ['hp_pct_4', 'dmg_dec_4'],
    });
    player.equipment.armor = equippedArmor;
    delete player.equipment.helm;

    player.autoSettings.autoLoot = true;
    player.autoSettings.autoSell = {
      ...player.autoSettings.autoSell,
      enabled: true,
      mode: 'on_pickup',
      sellNormalWhite: false,
      sellLowTierEquip: false,
      sellLowerPowerEquip: true,
      sellLowerPowerIncludeExcellent: false,
      protectRareItems: true,
    };

    const weakerWhiteArmor = createItemInstance('dw_set_2_armor', { hasLuck: true, optionLevel: 2 });
    const weakerExcArmor = createItemInstance('dw_set_1_armor', { excellentAffixes: ['hp_pct_4'] });
    const weakerExcHighEnh = createItemInstance('dw_set_1_armor', { enhanceLevel: 7, excellentAffixes: ['hp_pct_4'] });
    const strongerArmor = createItemInstance('dw_set_6_armor', { enhanceLevel: 5, excellentAffixes: ['hp_pct_4', 'dmg_dec_4'] });
    const emptySlotHelm = createItemInstance('dw_set_1_helm');

    expect(isLowerPowerThanEquipped(weakerWhiteArmor, player)).toBe(true);
    expect(isLowerPowerThanEquipped(weakerExcArmor, player)).toBe(true);
    expect(isLowerPowerThanEquipped(strongerArmor, player)).toBe(false);
    expect(isLowerPowerThanEquipped(emptySlotHelm, player)).toBe(false);

    // With sellLowerPowerIncludeExcellent = false: weaker white/luck sells, weaker exc is kept, stronger & empty-slot kept
    expect(shouldAutoSellItem(weakerWhiteArmor, player.autoSettings.autoSell, player)).toBe(true);
    expect(shouldAutoSellItem(weakerExcArmor, player.autoSettings.autoSell, player)).toBe(false);
    expect(shouldAutoSellItem(strongerArmor, player.autoSettings.autoSell, player)).toBe(false);
    expect(shouldAutoSellItem(emptySlotHelm, player.autoSettings.autoSell, player)).toBe(false);

    // With sellLowerPowerIncludeExcellent = true: weaker exc sells, but +7↑ remains protected and stronger/empty-slot kept
    player.autoSettings.autoSell.sellLowerPowerIncludeExcellent = true;
    expect(shouldAutoSellItem(weakerExcArmor, player.autoSettings.autoSell, player)).toBe(true);
    expect(shouldAutoSellItem(weakerExcHighEnh, player.autoSettings.autoSell, player)).toBe(false);
    expect(shouldAutoSellItem(strongerArmor, player.autoSettings.autoSell, player)).toBe(false);

    // End-to-end GameWorld on_pickup test: weaker exc armor turns into Zen immediately, stronger armor enters bag
    const startZen = player.zen;
    const world = new GameWorld(player);
    world.drops = [
      { id: 9101, x: player.x + 12, y: player.y, item: weakerExcArmor, label: '低戰卓越鎧', beamColor: '#4ade80', beamStrength: 1.4, age: 0, maxAge: 40 },
      { id: 9102, x: player.x + 16, y: player.y, item: strongerArmor, label: '高戰卓越鎧', beamColor: '#4ade80', beamStrength: 1.8, age: 0, maxAge: 40 },
    ];
    for (let i = 0; i < 6; i++) {
      world.update(0.1);
    }

    expect(player.zen).toBe(startZen + computeItemSellValue(weakerExcArmor));
    expect(player.inventory.map((i) => i.uid)).toEqual([strongerArmor.uid]);
  });
});
