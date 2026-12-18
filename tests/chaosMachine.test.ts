import { describe, expect, it } from 'vitest';
import {
  CHAOS_RECIPES,
  CHAOS_WEAPON_BY_CLASS,
  WING_GEN1_BY_CLASS,
  WING_GEN2_BY_CLASS,
  WING_GEN3_BY_CLASS,
} from '../src/data/chaosRecipes';
import { getItemTemplate } from '../src/data/items';
import { GameWorld } from '../src/engine/world';
import { executeChaosRecipe, previewChaosRecipe } from '../src/systems/chaosMachine';
import { addItemToInventory, createItemInstance } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import { computeDerivedStats } from '../src/systems/stats';
import type { ClassId } from '../src/types/game';

describe('Chaos Goblin Synthesis & 1st~3rd Gen Wing Chain', () => {
  it('exposes fixed recipes across Chaos Weapons, Wings, 5 Pets, and Event Tickets with public rates', () => {
    const categories = new Set(CHAOS_RECIPES.map((r) => r.category));
    expect(categories.has('chaos_weapon')).toBe(true);
    expect(categories.has('wings')).toBe(true);
    expect(categories.has('pet')).toBe(true);
    expect(categories.has('ticket')).toBe(true);
    for (const r of CHAOS_RECIPES) {
      expect(r.publicSuccessRate).toBeGreaterThan(0);
      expect(r.publicSuccessRate).toBeLessThanOrEqual(1);
      expect(r.zenCost).toBeGreaterThan(0);
    }
  });

  it('produces deterministic class-specific Chaos Weapons and 1st->2nd->3rd Gen Wings for all 5 classes', () => {
    const classes: ClassId[] = ['dk', 'dw', 'fe', 'mg', 'dl'];
    for (const cls of classes) {
      const p = createNewPlayer(cls);
      p.level = 200;
      p.zen = 2_000_000;
      delete p.equipment.wings; // start from scratch without starter wings
      addItemToInventory(p, createItemInstance('jewel_chaos', { quantity: 20 }));
      addItemToInventory(p, createItemInstance('jewel_bless', { quantity: 20 }));
      addItemToInventory(p, createItemInstance('jewel_soul', { quantity: 20 }));
      addItemToInventory(p, createItemInstance('jewel_creation', { quantity: 10 }));
      addItemToInventory(p, createItemInstance('mat_loch_feather', { quantity: 3 }));
      addItemToInventory(p, createItemInstance('mat_condor_feather', { quantity: 3 }));

      // Step 1: Chaos Weapon
      const wpnRes = executeChaosRecipe(p, 'recipe_chaos_weapon', () => 0.01);
      expect(wpnRes.success).toBe(true);
      expect(wpnRes.craftedItem?.templateId).toBe(CHAOS_WEAPON_BY_CLASS[cls]);

      // Step 2: Chaos Weapon -> Gen 1 Wing
      const g1Res = executeChaosRecipe(p, 'recipe_wing_gen1', () => 0.01);
      expect(g1Res.success).toBe(true);
      expect(g1Res.craftedItem?.templateId).toBe(WING_GEN1_BY_CLASS[cls]);
      const g1Tpl = getItemTemplate(g1Res.craftedItem!.templateId);
      expect(g1Tpl.wingGen).toBe(1);
      expect(g1Tpl.wingDmgPct).toBeGreaterThan(0);
      expect(g1Tpl.wingAbsorbPct).toBeGreaterThan(0);

      // Step 3: Gen 1 Wing + Loch's Feather -> Gen 2 Wing
      const g2Res = executeChaosRecipe(p, 'recipe_wing_gen2', () => 0.01);
      expect(g2Res.success).toBe(true);
      expect(g2Res.craftedItem?.templateId).toBe(WING_GEN2_BY_CLASS[cls]);
      const g2Tpl = getItemTemplate(g2Res.craftedItem!.templateId);
      expect(g2Tpl.wingGen).toBe(2);
      expect(g2Tpl.wingDmgPct!).toBeGreaterThan(g1Tpl.wingDmgPct!);
      expect(g2Tpl.wingAbsorbPct!).toBeGreaterThan(g1Tpl.wingAbsorbPct!);

      // Step 4: Gen 2 Wing + Condor's Feather -> Gen 3 Wing
      const g3Res = executeChaosRecipe(p, 'recipe_wing_gen3', () => 0.01);
      expect(g3Res.success).toBe(true);
      expect(g3Res.craftedItem?.templateId).toBe(WING_GEN3_BY_CLASS[cls]);
      const g3Tpl = getItemTemplate(g3Res.craftedItem!.templateId);
      expect(g3Tpl.wingGen).toBe(3);
      expect(g3Tpl.wingDmgPct!).toBeGreaterThan(g2Tpl.wingDmgPct!);
      expect(g3Tpl.wingAbsorbPct!).toBeGreaterThan(g2Tpl.wingAbsorbPct!);

      // Equipping Gen 3 Wing grants dual damage/absorb bonuses and unlocks Icarus
      p.equipment.wings = g3Res.craftedItem!;
      const derived = computeDerivedStats(p);
      expect(derived.wingDmgBonus).toBeGreaterThan(0.5);
      expect(derived.wingDmgAbsorb).toBeGreaterThan(0.45);
      expect(derived.canFlyIcarus).toBe(true);
      const world = new GameWorld(p);
      expect(world.canEnterMap('icarus', true).ok).toBe(true);
    }
  });

  it('preserves base Gen 1 Wing on Gen 2 synthesis failure while consuming jewels, feather and Zen', () => {
    const p = createNewPlayer('dk');
    p.level = 120;
    p.zen = 200_000;
    addItemToInventory(p, createItemInstance('mat_loch_feather', { quantity: 1 }));

    const prev = previewChaosRecipe(p, 'recipe_wing_gen2');
    expect(prev.canCraft).toBe(true);
    expect(prev.publicSuccessRate).toBe(0.7);

    // Force failure (roll 0.99 >= 0.70)
    const failRes = executeChaosRecipe(p, 'recipe_wing_gen2', () => 0.99);
    expect(failRes.executed).toBe(true);
    expect(failRes.success).toBe(false);
    // Equipped Gen 1 starter wing MUST be preserved!
    expect(p.equipment.wings?.templateId).toBe('wing_gen1_starter');
    // Feather & Zen were consumed
    expect(p.inventory.some((i) => i.templateId === 'mat_loch_feather')).toBe(false);
    expect(p.zen).toBe(120_000);
  });

  it('crafts Blood Castle and Devil Square event tickets cleanly', () => {
    const p = createNewPlayer('dw');
    p.zen = 100_000;
    addItemToInventory(p, createItemInstance('jewel_chaos', { quantity: 5 }));

    const bc = executeChaosRecipe(p, 'recipe_ticket_bc', () => 0.05);
    expect(bc.success).toBe(true);
    expect(bc.craftedItem?.templateId).toBe('ticket_blood_castle');

    const ds = executeChaosRecipe(p, 'recipe_ticket_ds', () => 0.05);
    expect(ds.success).toBe(true);
    expect(ds.craftedItem?.templateId).toBe('ticket_devil_square');
  });
});
