import { describe, expect, it } from 'vitest';
import { ARMOR_EXC_IDS, ARMOR_EXC_POOL, WEAPON_EXC_IDS, WEAPON_EXC_POOL } from '../src/data/excellent';
import { getMonsterTemplate } from '../src/data/monsters';
import { getSkillDef } from '../src/data/skills';
import { computePlayerAttackDamage } from '../src/systems/combat';
import { createItemInstance, getDropBeamVisual, getExcellentPoolForItem, rollExcellentAffixes } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import { computeDerivedStats } from '../src/systems/stats';

describe('Excellent Affix Pools (2 x 6 = 12) & Combat Impact', () => {
  it('defines exactly 6 weapon affixes and 6 armor affixes', () => {
    expect(WEAPON_EXC_POOL).toHaveLength(6);
    expect(ARMOR_EXC_POOL).toHaveLength(6);
    const combined = new Set([...WEAPON_EXC_IDS, ...ARMOR_EXC_IDS]);
    expect(combined.size).toBe(12);
  });

  it('rolls 1..3 unique affixes from the correct pool for weapons vs armor', () => {
    expect(getExcellentPoolForItem('wpn_dk_3')).toBe('weapon');
    expect(getExcellentPoolForItem('acc_neck_lightning')).toBe('weapon');
    expect(getExcellentPoolForItem('dk_set_3_armor')).toBe('armor');
    expect(getExcellentPoolForItem('acc_ring_ice')).toBe('armor');

    for (let count = 1; count <= 3; count++) {
      const wAff = rollExcellentAffixes('weapon', count);
      expect(wAff).toHaveLength(count);
      expect(new Set(wAff).size).toBe(count);
      wAff.forEach((id) => expect(WEAPON_EXC_IDS).toContain(id));

      const aAff = rollExcellentAffixes('armor', count);
      expect(aAff).toHaveLength(count);
      expect(new Set(aAff).size).toBe(count);
      aAff.forEach((id) => expect(ARMOR_EXC_IDS).toContain(id));
    }
  });

  it('applies excellent affixes to derived stats and triggers green Excellent Damage', () => {
    const dk = createNewPlayer('dk');
    dk.equipment.mainHand = createItemInstance('wpn_dk_4', {
      excellentAffixes: ['exc_rate_10', 'atk_pct_2', 'kill_hp'],
    });
    dk.equipment.armor = createItemInstance('dk_set_4_armor', {
      excellentAffixes: ['hp_pct_4', 'dmg_dec_4', 'reflect_5'],
    });

    const stats = computeDerivedStats(dk);
    expect(stats.excRate).toBeGreaterThanOrEqual(0.12);
    expect(stats.hpOnKillRatio).toBeCloseTo(1 / 8, 5);
    expect(stats.damageReflect).toBeCloseTo(0.05, 5);

    // Deterministic roll: miss check fails (0.99), exc check succeeds (0.01)
    let step = 0;
    const seq = [0.99, 0.01, 0.5];
    const hit = computePlayerAttackDamage(
      stats,
      getSkillDef('twisting_slash'),
      getMonsterTemplate('spider'),
      () => seq[step++] ?? 0.5
    );
    expect(hit.kind).toBe('excellent');
    expect(hit.amount).toBeGreaterThan(0);
  });
});

describe('Drop Glow Visibility (White Gear vs Special Gear)', () => {
  it('disables glow/beam on white gear (even with luck/+enhance) and keeps glow on Excellent/special gear', () => {
    const plainWhite = createItemInstance('wpn_dk_1');
    const luckWhite = createItemInstance('wpn_dk_2', { enhanceLevel: 5, hasLuck: true, optionLevel: 8 });
    const excellentSword = createItemInstance('wpn_dk_2', { excellentAffixes: ['exc_rate_10'] });
    const wings = createItemInstance('wing_gen1_starter');
    const jewel = createItemInstance('jewel_bless');

    expect(getDropBeamVisual(plainWhite).strength).toBe(0);
    expect(getDropBeamVisual(luckWhite).strength).toBe(0);
    expect(getDropBeamVisual(excellentSword).strength).toBeGreaterThan(2);
    expect(getDropBeamVisual(wings).strength).toBeGreaterThan(2);
    expect(getDropBeamVisual(jewel).strength).toBeGreaterThan(1.5);
  });
});
