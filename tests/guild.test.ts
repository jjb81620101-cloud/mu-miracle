import { describe, expect, it } from 'vitest';
import {
  CASTLE_SIEGE_SKIP_NOTICE,
  claimGuildQuestReward,
  countClaimableGuildQuests,
  createPlayerGuild,
  donateToGuild,
  joinPresetGuild,
  leaveGuild,
  recordGuildQuestProgress,
  SIMULATED_GUILD_PRESETS,
} from '../src/systems/guild';
import {
  formatSimulatedMarqueeLine,
  getPkStageSpec,
  recordKillForPkWash,
  resetPkToNeutral,
  SIMULATED_MARQUEE_MESSAGES,
  simulateHeroDeed,
  simulatePkDuel,
} from '../src/systems/pkSim';
import {
  createDefaultPhase4State,
  createNewPlayer,
  createSaveEnvelope,
  deserializeSave,
  serializeSave,
} from '../src/systems/save';

describe('Phase 4: Guild System, Quests, Castle Siege Notice & Simulated PK/Marquee', () => {
  it('creates custom guild with AI simulated members, tracks daily/weekly guild quests, donates, and levels up', () => {
    const player = createNewPlayer('dk', '公會測試勇者');
    player.zen = 50000;
    const p4 = createDefaultPhase4State();

    const createRes = createPlayerGuild(p4, player, '聖光奇蹟團', '本機測試公會', 1700000000000);
    expect(createRes.ok).toBe(true);
    expect(p4.guild).toBeTruthy();
    expect(p4.guild!.name).toBe('聖光奇蹟團');
    expect(p4.guild!.members.some((m) => m.isSimulated && m.name.includes('[本機模擬]'))).toBe(true);
    expect(p4.guild!.quests.some((q) => q.period === 'daily')).toBe(true);
    expect(p4.guild!.quests.some((q) => q.period === 'weekly')).toBe(true);
    expect(CASTLE_SIEGE_SKIP_NOTICE).toContain('羅蘭攻城');

    // Donate to guild -> increments contribution, guild EXP, and completes daily donate quest
    const donateRes = donateToGuild(p4, player, 1700000000000);
    expect(donateRes.ok).toBe(true);
    expect(p4.guild!.contribution).toBeGreaterThan(0);
    expect(countClaimableGuildQuests(p4)).toBe(1);

    // Complete daily kill quest and claim reward
    recordGuildQuestProgress(p4, 'kill', 15, 1700000000000);
    expect(countClaimableGuildQuests(p4)).toBe(2);

    const dailyKill = p4.guild!.quests.find((q) => q.period === 'daily' && q.kind === 'kill')!;
    const zenBefore = player.zen;
    const claimRes = claimGuildQuestReward(p4, player, dailyKill.id, 1700000000000);
    expect(claimRes.ok).toBe(true);
    expect(player.zen).toBeGreaterThan(zenBefore);
    // Double-claim prevented
    expect(claimGuildQuestReward(p4, player, dailyKill.id, 1700000000000).ok).toBe(false);

    // Enough donations & quest EXP levels up the guild from Lv.1 to Lv.2+
    donateToGuild(p4, player, 1700000000000);
    expect(p4.guild!.level).toBeGreaterThanOrEqual(2);
  });

  it('joins preset simulated guild, persists phase4 state through save/load, and leaves cleanly', () => {
    const player = createNewPlayer('dw', '存檔驗證者');
    const p4 = createDefaultPhase4State();
    const joinRes = joinPresetGuild(p4, player, SIMULATED_GUILD_PRESETS[0].id);
    expect(joinRes.ok).toBe(true);
    p4.chaosCastleWins = 2;
    p4.illusionTempleWins = 3;

    const raw = serializeSave(createSaveEnvelope(player, 20000, undefined, p4));
    const loaded = deserializeSave(raw);
    expect(loaded).not.toBeNull();
    expect(loaded!.extensions.phase4?.guild?.name).toBe(SIMULATED_GUILD_PRESETS[0].name);
    expect(loaded!.extensions.phase4?.chaosCastleWins).toBe(2);
    expect(loaded!.extensions.phase4?.illusionTempleWins).toBe(3);

    expect(leaveGuild(p4).ok).toBe(true);
    expect(p4.guild).toBeNull();
  });

  it('demonstrates local simulated PK red-name/hero stages, kill-based wash, and labeled marquee lines', () => {
    const p4 = createDefaultPhase4State();
    expect(getPkStageSpec(p4.pkSim.pkScore).shortTag).toBe('良民');

    simulatePkDuel(p4);
    expect(p4.pkSim.pkScore).toBe(1);
    simulatePkDuel(p4);
    expect(p4.pkSim.pkScore).toBe(2);
    expect(getPkStageSpec(p4.pkSim.pkScore).shortTag).toBe('紅名');

    // 5 monster kills wash 1 PK stage
    for (let i = 0; i < 4; i++) {
      expect(recordKillForPkWash(p4).washed).toBe(false);
    }
    expect(recordKillForPkWash(p4).washed).toBe(true);
    expect(p4.pkSim.pkScore).toBe(1);

    resetPkToNeutral(p4);
    expect(p4.pkSim.pkScore).toBe(0);

    simulateHeroDeed(p4);
    simulateHeroDeed(p4);
    expect(getPkStageSpec(p4.pkSim.pkScore).shortTag).toBe('英雄');

    for (const entry of SIMULATED_MARQUEE_MESSAGES) {
      expect(formatSimulatedMarqueeLine(entry)).toContain('【本機模擬');
    }
  });
});
