import { describe, expect, it } from 'vitest';
import {
  claimDailyQuestReward,
  ensureDailyQuestsCurrent,
  getLocalDateKey,
  getMsUntilMidnight,
  recordDailyQuestProgress,
} from '../src/systems/dailyQuests';
import { createNewPlayer, ThrottledSaveManager, type StorageLike } from '../src/systems/save';
import type { Phase3ExtensionState } from '../src/types/game';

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

describe('Phase 3: Daily Quests (Kill / Event / Collect & Midnight Auto-Reset)', () => {
  it('auto-generates all 3 mandatory categories (kill, event, collect), tracks progress, and awards rewards', () => {
    const player = createNewPlayer('dk');
    const phase3: Phase3ExtensionState = {
      dailyQuestProgress: {},
      bloodCastleTierCleared: 0,
      devilSquareBestScore: 0,
    };

    const day1 = new Date(2026, 11, 18, 10, 30, 0).getTime(); // 2026-12-18 10:30 local
    const init = ensureDailyQuestsCurrent(phase3, player.level, day1);
    expect(init.didReset).toBe(true);
    expect(init.dateKey).toBe('2026-12-18');
    expect(init.quests.length).toBe(3);

    const categories = new Set(init.quests.map((q) => q.category));
    expect(categories.has('kill')).toBe(true);
    expect(categories.has('event')).toBe(true);
    expect(categories.has('collect')).toBe(true);

    // Complete the 'event' quest and claim its reward
    const eventQ = init.quests.find((q) => q.category === 'event')!;
    const completed = recordDailyQuestProgress(phase3, 'event', 1, player.level, day1);
    expect(completed.length).toBe(1);
    expect(eventQ.progress).toBe(eventQ.target);

    const zenBefore = player.zen;
    const claimRes = claimDailyQuestReward(player, phase3, eventQ.id, day1);
    expect(claimRes.ok).toBe(true);
    expect(player.zen).toBe(zenBefore + eventQ.rewardZen);
    expect(eventQ.claimed).toBe(true);

    // Double-claim must be blocked
    const dupRes = claimDailyQuestReward(player, phase3, eventQ.id, day1);
    expect(dupRes.ok).toBe(false);
  });

  it('automatically resets Daily Quests across local midnight and persists via LocalStorage', () => {
    const storage = new MemoryStorage();
    const saveMgr = new ThrottledSaveManager(storage, 'test_dq_save', 0);
    const player = createNewPlayer('dw');
    const phase3: Phase3ExtensionState = {
      dailyQuestProgress: {},
      bloodCastleTierCleared: 0,
      devilSquareBestScore: 0,
    };

    const beforeMidnight = new Date(2026, 11, 18, 23, 59, 0).getTime();
    expect(getMsUntilMidnight(beforeMidnight)).toBe(60_000);

    ensureDailyQuestsCurrent(phase3, player.level, beforeMidnight);
    recordDailyQuestProgress(phase3, 'kill', 5, player.level, beforeMidnight);

    saveMgr.setPhase3Provider(() => phase3);
    saveMgr.flushNow(player, beforeMidnight);

    // Reload before midnight -> progress preserved!
    const reloaded = saveMgr.load();
    expect(reloaded?.extensions.phase3?.dailyQuestsDate).toBe(getLocalDateKey(beforeMidnight));
    const killBefore = reloaded!.extensions.phase3!.dailyQuests!.find((q) => q.category === 'kill')!;
    expect(killBefore.progress).toBe(5);

    // Cross midnight to 2026-12-19 00:01 -> auto-resets all 3 quests to 0!
    const afterMidnight = new Date(2026, 11, 19, 0, 1, 0).getTime();
    const resetCheck = ensureDailyQuestsCurrent(
      reloaded!.extensions.phase3!,
      player.level,
      afterMidnight
    );
    expect(resetCheck.didReset).toBe(true);
    expect(resetCheck.dateKey).toBe('2026-12-19');
    expect(resetCheck.quests.every((q) => q.progress === 0 && !q.claimed)).toBe(true);
  });
});
