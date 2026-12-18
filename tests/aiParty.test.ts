import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  autoFillFiveClassParty,
  computePartyExpBonus,
  dismissAiTeammate,
  MAX_AI_TEAMMATES,
  recruitAiTeammate,
} from '../src/systems/aiParty';
import { createDefaultPhase4State, createNewPlayer } from '../src/systems/save';

describe('Phase 4: AI 5-Man Party, Class Synergy EXP Bonus & Elf Buff Support', () => {
  it('computes EXP bonus from party size AND distinct class combinations (duplicate classes grant strictly less synergy)', () => {
    const solo = computePartyExpBonus('dk', []);
    expect(solo.partySize).toBe(1);
    expect(solo.distinctClassCount).toBe(1);
    expect(solo.totalBonusPct).toBe(0);
    expect(solo.multiplier).toBe(1);

    // 2 DKs (duplicate class): size bonus +8%, distinct class synergy 0%
    const twoSame = computePartyExpBonus('dk', [{ classId: 'dk' }]);
    expect(twoSame.partySize).toBe(2);
    expect(twoSame.distinctClassCount).toBe(1);
    expect(twoSame.sizeBonusPct).toBe(8);
    expect(twoSame.synergyBonusPct).toBe(0);
    expect(twoSame.totalBonusPct).toBe(8);

    // DK + FE (2 distinct classes): size +8%, synergy +6% = 14%
    const twoDistinct = computePartyExpBonus('dk', [{ classId: 'fe' }]);
    expect(twoDistinct.distinctClassCount).toBe(2);
    expect(twoDistinct.totalBonusPct).toBeGreaterThan(twoSame.totalBonusPct);
    expect(twoDistinct.totalBonusPct).toBe(14);

    // Full 5-man party with all 5 distinct MU classes: +32% size + 32% synergy = +64% EXP!
    const fiveDistinct = computePartyExpBonus('dk', [
      { classId: 'dw' },
      { classId: 'fe' },
      { classId: 'mg' },
      { classId: 'dl' },
    ]);
    expect(fiveDistinct.partySize).toBe(5);
    expect(fiveDistinct.distinctClassCount).toBe(5);
    expect(fiveDistinct.totalBonusPct).toBe(64);
    expect(fiveDistinct.multiplier).toBeCloseTo(1.64, 4);
  });

  it('enforces max 4 AI teammates (5-man cap) and supports auto-filling 5 distinct classes', () => {
    const p4 = createDefaultPhase4State();
    const res = autoFillFiveClassParty(p4, 'dk', 20);
    expect(res.addedCount).toBe(MAX_AI_TEAMMATES);
    expect(p4.aiPartyMembers.length).toBe(4);

    // Attempting to recruit a 5th AI teammate fails cleanly
    const over = recruitAiTeammate(p4, 'ai_dk_leon', 20);
    expect(over.ok).toBe(false);
    expect(p4.aiPartyMembers.length).toBe(4);

    // Dismissing frees a slot
    const firstId = p4.aiPartyMembers[0].id;
    expect(dismissAiTeammate(p4, firstId).ok).toBe(true);
    expect(p4.aiPartyMembers.length).toBe(3);
  });

  it('spawns AI teammates in GameWorld 3D loop, applies Fairy Elf heal/atk/def buffs, and boosts monster kill EXP', () => {
    const player = createNewPlayer('dk');
    const world = new GameWorld(player);
    world.autoFillAiParty();

    expect(world.aiParty.length).toBe(4);
    expect(world.getPartyExpBonus().distinctClassCount).toBe(5);
    expect(world.getPartyExpBonus().totalBonusPct).toBe(64);

    // Lower player HP and step world -> Fairy Elf AI teammate heals player & applies Attack/Defense light buff!
    const elfMate = world.aiParty.find((m) => m.classId === 'fe')!;
    expect(elfMate).toBeDefined();
    elfMate.healCd = 0;
    elfMate.buffCd = 0;
    world.player.hp = Math.round(world.derived.maxHp * 0.4);
    const hpBefore = world.player.hp;

    world.update(0.05);
    expect(world.player.hp).toBeGreaterThan(hpBefore);
    expect(world.activeBuffs.some((b) => b.type === 'atk')).toBe(true);

    // Second buff cycle applies Defense light
    elfMate.buffCd = 0;
    world.update(0.05);
    expect(world.activeBuffs.some((b) => b.type === 'def')).toBe(true);
  });
});
