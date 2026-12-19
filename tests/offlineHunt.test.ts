import { AdaptiveQualityController } from '../src/engine/quality';
import { normalizeAutoSettings } from '../src/systems/autoLoot';
import { describe, expect, it } from 'vitest';
import {
  estimateOfflineRates,
  formatOfflineDuration,
  OFFLINE_HUNT_MAX_SEC,
  settleOfflineAutoHunt,
} from '../src/systems/offlineHunt';
import { createNewPlayer } from '../src/systems/save';

function makeDeterministicRng(seed = 42): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

describe('Offline Auto-Hunt System (12h Cap)', () => {
  it('skips settlement when away less than 60 seconds or when disabled', () => {
    const player = createNewPlayer('dk', '離線測試員');
    const now = 1_700_000_000_000;

    // 45s offline -> null
    expect(settleOfflineAutoHunt(player, now - 45_000, now, [], makeDeterministicRng())).toBeNull();

    // Disabled -> null even for 3 hours
    player.autoSettings.offlineHuntEnabled = false;
    expect(
      settleOfflineAutoHunt(player, now - 3 * 3600 * 1000, now, [], makeDeterministicRng())
    ).toBeNull();
  });

  it('caps offline auto-hunting strictly at 12 hours (43200s)', () => {
    const p12 = createNewPlayer('dw', '十二小時測試');
    const p20 = createNewPlayer('dw', '二十小時測試');
    const now = 1_700_000_000_000;

    const r12 = settleOfflineAutoHunt(
      p12,
      now - 12 * 3600 * 1000,
      now,
      [],
      makeDeterministicRng(123)
    );
    const r20 = settleOfflineAutoHunt(
      p20,
      now - 20 * 3600 * 1000,
      now,
      [],
      makeDeterministicRng(123)
    );

    expect(r12).not.toBeNull();
    expect(r20).not.toBeNull();
    expect(r12!.effectiveSec).toBe(OFFLINE_HUNT_MAX_SEC);
    expect(r12!.wasCapped).toBe(false);
    expect(r20!.effectiveSec).toBe(OFFLINE_HUNT_MAX_SEC);
    expect(r20!.wasCapped).toBe(true);
    expect(r20!.kills).toBe(r12!.kills);
    expect(r20!.expGained).toBe(r12!.expGained);
    expect(p20.level).toBe(p12.level);
    expect(p20.killsTotal).toBe(r20!.kills);
  });

  it('awards EXP, levels, Zen, and respects auto-sell rules during offline farming', () => {
    const player = createNewPlayer('fe', '弓手掛機');
    player.autoSettings.autoSell.enabled = true;
    player.autoSettings.autoSell.sellNormalWhite = true;
    const startZen = player.zen;
    const now = 1_700_000_000_000;

    const summary = settleOfflineAutoHunt(
      player,
      now - 4 * 3600 * 1000,
      now,
      [{ classId: 'dk' }, { classId: 'dw' }],
      makeDeterministicRng(99)
    );

    expect(summary).not.toBeNull();
    expect(summary!.effectiveSec).toBe(4 * 3600);
    expect(summary!.kills).toBeGreaterThan(500);
    expect(summary!.expGained).toBeGreaterThan(0);
    expect(summary!.levelsGained).toBeGreaterThan(0);
    expect(summary!.partyBonusPct).toBeGreaterThan(0);
    expect(player.zen).toBe(startZen + summary!.totalZenGained);
    expect(summary!.totalZenGained).toBeGreaterThan(0);

    const est = estimateOfflineRates(player, [{ classId: 'dk' }]);
    expect(est.killsPerHour).toBeGreaterThan(0);
    expect(est.expPerHour).toBeGreaterThan(0);
    expect(formatOfflineDuration(12 * 3600)).toBe('12 小時');
    expect(formatOfflineDuration(3 * 3600 + 25 * 60)).toBe('3 小時 25 分鐘');
  });
});

describe('Performance Mode (Power Saver vs High Performance)', () => {
  it('locks Power Saver at 30 FPS / low FX and High Performance at 60 FPS / high FX', () => {
    const qc = new AdaptiveQualityController();
    qc.setMode('power_saver');
    expect(qc.getMode()).toBe('power_saver');
    expect(qc.getProfile().tier).toBe('low');
    expect(qc.getProfile().targetFps).toBe(30);
    expect(qc.getEffectiveDpr(3)).toBe(1.0);

    // Even if 60 FPS frames arrive, Power Saver stays locked
    for (let i = 0; i < 400; i++) qc.recordFrame(1 / 60);
    expect(qc.getProfile().tier).toBe('low');

    qc.setMode('high');
    expect(qc.getMode()).toBe('high');
    expect(qc.getProfile().tier).toBe('high');
    expect(qc.getProfile().targetFps).toBe(60);
    expect(qc.getEffectiveDpr(3)).toBe(1.75);

    const normalized = normalizeAutoSettings({ performanceMode: 'power_saver' });
    expect(normalized.performanceMode).toBe('power_saver');
  });
});
