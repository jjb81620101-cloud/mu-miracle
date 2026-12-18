import { describe, expect, it } from 'vitest';
import {
  acceptClassChangeQuest,
  completeClassChangeQuest,
  getClassChangeStatus,
  recordQuestTokenCollected,
} from '../src/systems/classChange';
import {
  allocateStat,
  awardExperience,
  calculateEffectiveExp,
  computeExpDecayMultiplier,
  expRequiredForLevel,
  MAX_NORMAL_LEVEL,
  resetPlayerStats,
} from '../src/systems/leveling';
import { MONSTERS } from '../src/data/monsters';
import { computePartyExpBonus } from '../src/systems/aiParty';
import { createNewPlayer } from '../src/systems/save';

describe('Leveling 1–400 Curve, EXP Decay, Stats & Class Change', () => {
  it('has strictly monotonically increasing EXP curve from Lv.1 to Lv.399 and caps at Lv.400', () => {
    let prev = 0;
    for (let lv = 1; lv < MAX_NORMAL_LEVEL; lv++) {
      const req = expRequiredForLevel(lv);
      expect(req).toBeGreaterThan(prev);
      prev = req;
    }
    expect(expRequiredForLevel(MAX_NORMAL_LEVEL)).toBe(0);
  });

  it('decays EXP when high-level player hunts much lower-level monsters', () => {
    const full = computeExpDecayMultiplier(20, 18);
    const mild = computeExpDecayMultiplier(32, 20);
    const steep = computeExpDecayMultiplier(45, 20);
    const floor = computeExpDecayMultiplier(90, 10);

    expect(full).toBe(1.0);
    expect(mild).toBeLessThan(full);
    expect(steep).toBeLessThan(mild);
    expect(floor).toBe(0.1);
    expect(calculateEffectiveExp(100, 90, 10)).toBe(10);
  });

  it('awards 5 stat points/level for DK/DW/FE and 7 stat points/level for MG/DL', () => {
    const dk = createNewPlayer('dk');
    const mg = createNewPlayer('mg');
    const dl = createNewPlayer('dl');
    const dkStartFree = dk.freeStatPoints;
    const mgStartFree = mg.freeStatPoints;
    const dlStartFree = dl.freeStatPoints;

    const expForTwoLevels = expRequiredForLevel(1) + expRequiredForLevel(2);
    awardExperience(dk, expForTwoLevels);
    awardExperience(mg, expForTwoLevels);
    awardExperience(dl, expForTwoLevels);

    expect(dk.level).toBe(3);
    expect(dk.freeStatPoints - dkStartFree).toBe(10);
    expect(mg.freeStatPoints - mgStartFree).toBe(14);
    expect(dl.freeStatPoints - dlStartFree).toBe(14);
  });

  it('restricts Command (cmd) stat to Dark Lord only and resets stats without penalty', () => {
    const dk = createNewPlayer('dk');
    const dl = createNewPlayer('dl');

    expect(allocateStat(dk, 'cmd', 5)).toBe(false);
    expect(allocateStat(dl, 'cmd', 5)).toBe(true);
    expect(dl.stats.cmd).toBe(30);

    expect(allocateStat(dk, 'str', 10)).toBe(true);
    expect(dk.freeStatPoints).toBe(0);

    const res = resetPlayerStats(dk);
    expect(res.ok).toBe(true);
    expect(dk.freeStatPoints).toBe(10); // Full points preserved, zero penalty!
    expect(dk.stats.str).toBe(28);
  });

  it('handles 2nd job (Lv.150) for DK/DW/FE and direct 3rd Master (Lv.400) for MG/DL', () => {
    const dk = createNewPlayer('dk');
    dk.level = 150;
    const s2 = getClassChangeStatus(dk);
    expect(s2.canAccept).toBe(true);
    expect(s2.targetTier).toBe(1);
    expect(s2.targetName).toBe('騎士');

    expect(acceptClassChangeQuest(dk).ok).toBe(true);
    recordQuestTokenCollected(dk, 'token_job2');
    recordQuestTokenCollected(dk, 'token_job2');
    recordQuestTokenCollected(dk, 'token_job2');
    expect(completeClassChangeQuest(dk).ok).toBe(true);
    expect(dk.jobTier).toBe(1);

    // MG skips 2nd job and goes straight to 3rd Master at Lv.400
    const mg = createNewPlayer('mg');
    mg.level = 150;
    expect(getClassChangeStatus(mg).canAccept).toBe(false);
    mg.level = 400;
    const mgStatus = getClassChangeStatus(mg);
    expect(mgStatus.canAccept).toBe(true);
    expect(mgStatus.targetTier).toBe(2);
    expect(mgStatus.targetName).toBe('劍聖');
  });

  it('enforces durable MU leveling pacing across Lv.1->20->60->150->400 even with 5-man AI party +64% bonus', () => {
    const spiderExp = MONSTERS.spider.exp;
    const fiveParty = computePartyExpBonus('dk', [
      { classId: 'dw' },
      { classId: 'fe' },
      { classId: 'mg' },
      { classId: 'dl' },
    ]);

    const lv1Req = expRequiredForLevel(1);
    expect(lv1Req / spiderExp).toBeGreaterThanOrEqual(10);
    expect(lv1Req / (spiderExp * fiveParty.multiplier)).toBeGreaterThanOrEqual(6);

    expect(expRequiredForLevel(20)).toBeGreaterThan(25000);
    expect(expRequiredForLevel(60)).toBeGreaterThan(380000);
    expect(expRequiredForLevel(150)).toBeGreaterThan(4500000);
    expect(expRequiredForLevel(399)).toBeGreaterThan(75000000);
  });
});
