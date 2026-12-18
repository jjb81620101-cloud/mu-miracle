import { describe, expect, it } from 'vitest';
import { getItemTemplate } from '../src/data/items';
import { getSkillDef } from '../src/data/skills';
import { createItemInstance } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import {
  checkItemRequirements,
  checkSkillRequirements,
  computeDerivedStats,
  getEquippedWeaponSkillId,
} from '../src/systems/stats';

describe('Derived Stats, Attribute Requirements & Equipment Essentials', () => {
  it('enforces equipment level and attribute thresholds accurately', () => {
    const dk = createNewPlayer('dk');
    const dragonArmor = getItemTemplate('dk_set_7_armor'); // Red Dragon: Lv.210, STR 400, AGI 155
    const failCheck = checkItemRequirements(dk, dragonArmor);
    expect(failCheck.met).toBe(false);
    expect(failCheck.missing.some((m) => m.includes('等級'))).toBe(true);
    expect(failCheck.missing.some((m) => m.includes('力量'))).toBe(true);

    dk.level = 220;
    dk.stats.str = 420;
    dk.stats.agi = 170;
    expect(checkItemRequirements(dk, dragonArmor).met).toBe(true);
  });

  it('enforces skill class & attribute thresholds', () => {
    const dw = createNewPlayer('dw');
    const iceStorm = getSkillDef('ice_storm');
    expect(checkSkillRequirements(dw, iceStorm).met).toBe(false);

    dw.level = 20;
    dw.stats.ene = 65;
    expect(checkSkillRequirements(dw, iceStorm).met).toBe(true);

    const dk = createNewPlayer('dk');
    dk.level = 50;
    dk.stats.ene = 200;
    expect(checkSkillRequirements(dk, iceStorm).met).toBe(false);
  });

  it('activates 2/4/5 piece armor set bonuses and Luck +5% crit rate', () => {
    const dk = createNewPlayer('dk');
    // Starter DK wears full 5-piece leather set!
    const derived = computeDerivedStats(dk);
    expect(derived.setBonusDesc.length).toBe(3); // 2pc, 4pc, 5pc

    // Luck check: adding Luck to helm increases critRate by +5%
    const beforeCrit = derived.critRate;
    dk.equipment.helm!.hasLuck = true;
    const afterCrit = computeDerivedStats(dk).critRate;
    expect(afterCrit - beforeCrit).toBeCloseTo(0.05, 5);
  });

  it('unlocks innate weapon skill only when equipped weapon has hasSkill=true', () => {
    const dk = createNewPlayer('dk');
    expect(getEquippedWeaponSkillId(dk)).toBe('wpn_cyclone');

    dk.equipment.mainHand = createItemInstance('wpn_dk_1', { hasSkill: false });
    expect(getEquippedWeaponSkillId(dk)).toBeNull();
  });
});
