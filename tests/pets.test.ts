import { describe, expect, it } from 'vitest';
import { getMonsterTemplate } from '../src/data/monsters';
import { getSkillDef } from '../src/data/skills';
import { GameWorld } from '../src/engine/world';
import { executeChaosRecipe } from '../src/systems/chaosMachine';
import { computeMonsterAttackDamage, computePlayerAttackDamage } from '../src/systems/combat';
import { addItemToInventory, createItemInstance } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import { computeDerivedStats } from '../src/systems/stats';

describe('Five Iconic MU Pets & Mounts (Bonuses, Icarus Flight & Indestructibility)', () => {
  it('crafts all 5 pets/mounts via Chaos Goblin recipes', () => {
    const p = createNewPlayer('dk');
    p.zen = 1_000_000;
    addItemToInventory(p, createItemInstance('jewel_chaos', { quantity: 20 }));
    addItemToInventory(p, createItemInstance('jewel_bless', { quantity: 20 }));
    addItemToInventory(p, createItemInstance('jewel_soul', { quantity: 20 }));
    addItemToInventory(p, createItemInstance('jewel_life', { quantity: 10 }));
    addItemToInventory(p, createItemInstance('jewel_creation', { quantity: 10 }));

    expect(executeChaosRecipe(p, 'recipe_pet_angel', () => 0.01).craftedItem?.templateId).toBe('pet_angel');
    expect(executeChaosRecipe(p, 'recipe_pet_imp', () => 0.01).craftedItem?.templateId).toBe('pet_imp');
    expect(executeChaosRecipe(p, 'recipe_pet_uniria', () => 0.01).craftedItem?.templateId).toBe('pet_uniria');
    // Dinorant evolves from Uniria!
    expect(executeChaosRecipe(p, 'recipe_pet_dinorant', () => 0.01).craftedItem?.templateId).toBe('pet_dinorant');
    expect(executeChaosRecipe(p, 'recipe_pet_fenrir', () => 0.01).craftedItem?.templateId).toBe('pet_fenrir');
  });

  it('applies exact bonuses for Angel (20% absorb), Imp (+30% dmg), Uniria (speed), Dinorant (15%/10%/Icarus), and Fenrir (fastest)', () => {
    const p = createNewPlayer('dk');
    delete p.equipment.wings; // isolate pet stats cleanly
    p.level = 130;
    p.zen = 100_000;

    const base = computeDerivedStats(p);
    expect(base.petDmgBonus).toBe(0);
    expect(base.petDmgAbsorb).toBe(0);
    expect(base.canFlyIcarus).toBe(false);

    // 1. Guardian Angel: 20% damage absorption
    p.equipment.pet = createItemInstance('pet_angel');
    const angelStats = computeDerivedStats(p);
    expect(angelStats.petDmgAbsorb).toBeCloseTo(0.2, 5);
    expect(angelStats.damageReduction).toBeCloseTo(base.damageReduction + 0.2, 5);
    const dmgBase = computeMonsterAttackDamage(getMonsterTemplate('gorgon'), base, () => 0.99);
    const dmgAngel = computeMonsterAttackDamage(getMonsterTemplate('gorgon'), angelStats, () => 0.99);
    expect(dmgAngel.damage).toBeLessThan(dmgBase.damage);

    // 2. Imp: +30% damage
    p.equipment.pet = createItemInstance('pet_imp');
    const impStats = computeDerivedStats(p);
    expect(impStats.petDmgBonus).toBeCloseTo(0.3, 5);
    const hitBase = computePlayerAttackDamage(base, getSkillDef('twisting_slash'), getMonsterTemplate('spider'), () => 0.95);
    const hitImp = computePlayerAttackDamage(impStats, getSkillDef('twisting_slash'), getMonsterTemplate('spider'), () => 0.95);
    expect(hitImp.amount).toBeGreaterThan(hitBase.amount);
    expect(hitImp.amount / hitBase.amount).toBeCloseTo(1.3, 1);

    // 3. Uniria: mount move speed boost
    p.equipment.pet = createItemInstance('pet_uniria');
    const uniriaStats = computeDerivedStats(p);
    expect(uniriaStats.moveSpeed).toBeGreaterThan(base.moveSpeed + 50);
    expect(uniriaStats.canFlyIcarus).toBe(false);

    // 4. Dinorant: +15% dmg, 10% absorb, AND unlocks Icarus WITHOUT wings!
    p.equipment.pet = createItemInstance('pet_dinorant');
    const dinoStats = computeDerivedStats(p);
    expect(dinoStats.petDmgBonus).toBeCloseTo(0.15, 5);
    expect(dinoStats.petDmgAbsorb).toBeCloseTo(0.1, 5);
    expect(dinoStats.canFlyIcarus).toBe(true);
    const world = new GameWorld(p);
    expect(world.canEnterMap('icarus', true).ok).toBe(true);

    // 5. Fenrir: strictly the fastest mount in the game!
    p.equipment.pet = createItemInstance('pet_fenrir');
    const fenrirStats = computeDerivedStats(p);
    expect(fenrirStats.moveSpeed).toBeGreaterThan(dinoStats.moveSpeed);
    expect(fenrirStats.moveSpeed).toBeGreaterThan(uniriaStats.moveSpeed);
    expect(fenrirStats.petDmgBonus).toBeCloseTo(0.2, 5);
    expect(fenrirStats.petDmgAbsorb).toBeCloseTo(0.1, 5);
  });

  it('never loses durability and never disappears during world combat simulation', () => {
    const p = createNewPlayer('dk');
    const fenrir = createItemInstance('pet_fenrir');
    const initialDur = fenrir.durability;
    p.equipment.pet = fenrir;

    const world = new GameWorld(p);
    for (let i = 0; i < 120; i++) {
      world.update(1 / 30);
    }
    expect(world.player.equipment.pet).toBeDefined();
    expect(world.player.equipment.pet?.durability).toBe(initialDur);
  });
});
