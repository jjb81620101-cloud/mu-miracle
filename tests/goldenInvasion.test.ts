import { describe, expect, it } from 'vitest';
import { getItemTemplate } from '../src/data/items';
import { getMonsterTemplate } from '../src/data/monsters';
import { GameWorld } from '../src/engine/world';
import { openKundunBox } from '../src/systems/kundunBox';
import { addItemToInventory, createItemInstance, rollMonsterDrops } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';

describe('Phase 3: Golden Invasion & Box of Kundun (+1 ~ +5)', () => {
  it('spawns Golden Monsters across multiple open-world maps and tracks kills in GameWorld', () => {
    const player = createNewPlayer('dk');
    const world = new GameWorld(player);

    world.triggerGoldenInvasionNow();
    expect(world.worldEvents.goldenInvasionActive).toBe(true);

    const summary = world.worldEvents.getHudSummary();
    expect(summary.goldenActive).toBe(true);
    expect(summary.goldenRemainingAlive).toBeGreaterThanOrEqual(4);
    expect(summary.goldenActiveMaps.length).toBeGreaterThanOrEqual(3);

    // Lorencia should now contain live Golden Monsters (Golden Goblin + Golden Dragon)
    const lorenciaGoldens = world.monsters.filter((m) => m.alive && m.template.isGolden);
    expect(lorenciaGoldens.length).toBeGreaterThanOrEqual(2);

    // Warping to Devias spawns Golden Titan there as well
    world.changeMap('devias', { bypassChecks: true });
    const deviasGoldens = world.monsters.filter((m) => m.alive && m.template.isGolden);
    expect(deviasGoldens.some((m) => m.templateId === 'golden_titan')).toBe(true);
  });

  it('guarantees matching Box of Kundun (+1 ~ +5) drops from Golden Monsters', () => {
    const player = createNewPlayer('dw');
    const goldenIds = [
      { id: 'golden_goblin', expectedBox: 'box_kundun_1' },
      { id: 'golden_titan', expectedBox: 'box_kundun_2' },
      { id: 'golden_dragon', expectedBox: 'box_kundun_3' },
      { id: 'golden_lizard_king', expectedBox: 'box_kundun_4' },
      { id: 'golden_tantalos', expectedBox: 'box_kundun_5' },
    ];

    for (const g of goldenIds) {
      const tpl = getMonsterTemplate(g.id);
      expect(tpl.isGolden).toBe(true);
      const drops = rollMonsterDrops(tpl, player, 0, () => 0.99); // worst-case RNG still guaranteed!
      expect(drops.some((d) => d.item?.templateId === g.expectedBox)).toBe(true);
    }
  });

  it('guarantees Excellent equipment + high-tier Jewel or Feather when opening Box of Kundun +1 ~ +5', () => {
    for (const tier of [1, 2, 3, 4, 5] as const) {
      const player = createNewPlayer('fe');
      const box = createItemInstance(`box_kundun_${tier}`);
      addItemToInventory(player, box);

      const res = openKundunBox(player, box.uid, () => 0.2);
      expect(res.ok).toBe(true);
      expect(res.boxTier).toBe(tier);
      expect(res.zenBonus).toBeGreaterThan(0);
      expect(res.rewards.length).toBe(2);

      // Reward 0 MUST be an Excellent equipment piece with 1..3 affixes
      const gear = res.rewards[0];
      expect(gear.excellentAffixes.length).toBeGreaterThanOrEqual(1);
      expect(gear.excellentAffixes.length).toBeLessThanOrEqual(3);
      if (tier === 5) {
        expect(gear.excellentAffixes.length).toBeGreaterThanOrEqual(2);
      }

      // Reward 1 MUST be a high-tier Jewel or Wing Feather material
      const bonusTpl = getItemTemplate(res.rewards[1].templateId);
      expect(['jewel', 'material']).toContain(bonusTpl.category);
    }
  });
});
