import { describe, expect, it } from 'vitest';
import { getGlowTier, MAX_ENHANCE_LEVEL, MAX_OPTION_LEVEL } from '../src/data/enhancement';
import {
  applyJewelOfLife,
  executeEnhance,
  previewEnhance,
} from '../src/systems/enhancement';
import { addItemToInventory, createItemInstance } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';

describe('Jewel Enhancement, Disclosed Rates, Downgrade Penalty & Glow Ladder', () => {
  it('guarantees 100% success for Bless +1~+6', () => {
    const player = createNewPlayer('dk');
    player.zen = 500000;
    const sword = createItemInstance('wpn_dk_2', { enhanceLevel: 0, hasLuck: false });

    for (let lv = 1; lv <= 6; lv++) {
      const prev = previewEnhance(player, sword);
      expect(prev.finalRate).toBe(1.0);
      expect(prev.jewelsRequired.bless).toBe(1);
      // Even worst possible RNG (0.999) succeeds on 100% rate
      const out = executeEnhance(player, sword, () => 0.999);
      expect(out.executed).toBe(true);
      expect(out.success).toBe(true);
      expect(sword.enhanceLevel).toBe(lv);
    }
  });

  it('uses Soul 50% base / 75% Luck for +7~+9 and strictly downgrades (-1) on failure', () => {
    const player = createNewPlayer('dk');
    player.zen = 500000;
    addItemToInventory(player, createItemInstance('jewel_soul', { quantity: 10 }));

    const noLuck = createItemInstance('wpn_dk_2', { enhanceLevel: 6, hasLuck: false });
    const withLuck = createItemInstance('wpn_dk_2', { enhanceLevel: 6, hasLuck: true });

    expect(previewEnhance(player, noLuck).finalRate).toBe(0.5);
    expect(previewEnhance(player, withLuck).finalRate).toBe(0.75);

    // Force failure on +7 -> +8 (rng = 0.99)
    withLuck.enhanceLevel = 7;
    const failRes = executeEnhance(player, withLuck, () => 0.99);
    expect(failRes.executed).toBe(true);
    expect(failRes.success).toBe(false);
    expect(failRes.newLevel).toBe(6); // Downgrade by 1, NEVER destroyed!
    expect(withLuck.enhanceLevel).toBe(6);
  });

  it('discloses descending probabilities for +10~+15 with Luck +25% and downgrades on failure', () => {
    const player = createNewPlayer('dk');
    player.zen = 10_000_000;
    addItemToInventory(player, createItemInstance('jewel_bless', { quantity: 50 }));
    addItemToInventory(player, createItemInstance('jewel_soul', { quantity: 50 }));
    addItemToInventory(player, createItemInstance('jewel_chaos', { quantity: 30 }));

    const armor = createItemInstance('dk_set_7_armor', { enhanceLevel: 9, hasLuck: true });
    let lastRate = 1.0;

    for (let target = 10; target <= MAX_ENHANCE_LEVEL; target++) {
      armor.enhanceLevel = target - 1;
      const prev = previewEnhance(player, armor);
      expect(prev.requiresGoblinForge).toBe(true);
      expect(prev.luckBonus).toBe(0.25);
      expect(prev.finalRate).toBeLessThan(lastRate);
      lastRate = prev.finalRate;
    }

    // Fail +13 -> +14 must downgrade to +12 (NOT destroy or reset to 0)
    armor.enhanceLevel = 13;
    const res = executeEnhance(player, armor, () => 0.99);
    expect(res.success).toBe(false);
    expect(armor.enhanceLevel).toBe(12);
  });

  it('applies Jewel of Life up to +16 option cap and maps all authentic glow tiers', () => {
    const player = createNewPlayer('dk');
    addItemToInventory(player, createItemInstance('jewel_life', { quantity: 10 }));
    const item = createItemInstance('wpn_dk_3', { optionLevel: 0, hasLuck: true });

    for (let step = 4; step <= MAX_OPTION_LEVEL; step += 4) {
      const r = applyJewelOfLife(player, item, () => 0.05);
      expect(r.success).toBe(true);
      expect(item.optionLevel).toBe(step);
    }
    const capped = applyJewelOfLife(player, item, () => 0.05);
    expect(capped.executed).toBe(false);

    // Authentic Glow Ladder check
    expect(getGlowTier(2).tier).toBe(0);
    expect(getGlowTier(3).label).toContain('暗紅');
    expect(getGlowTier(5).label).toContain('暗藍');
    expect(getGlowTier(7).label).toContain('微光');
    expect(getGlowTier(9).label).toContain('強光');
    expect(getGlowTier(11).tier).toBe(5);
    expect(getGlowTier(13).tier).toBe(6);
    expect(getGlowTier(15).tier).toBe(7);
  });
});
