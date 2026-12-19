import { describe, expect, it, vi } from 'vitest';
import { createNewPlayer } from '../src/systems/save';
import { computeDerivedStats } from '../src/systems/stats';
import {
  buildLeaderboardPayload,
  computeHeroCombatPower,
  sortLeaderboardRows,
  SupabaseOnlineService,
  type LeaderboardEntry,
} from '../src/systems/supabaseOnline';
import { WorldEventManager } from '../src/systems/worldEvents';

describe('Supabase Online Leaderboard & Realtime Presence', () => {
  it('computes combat power and builds valid leaderboard payloads', () => {
    const player = createNewPlayer('dw', '蒼穹魔導');
    player.level = 45;
    const derived = computeDerivedStats(player);
    const phase3 = new WorldEventManager().phase3;
    phase3.devilSquareBestWave = 7;
    phase3.devilSquareBestScore = 18500;
    phase3.bloodCastleTierCleared = 2;
    phase3.bloodCastleBestSec = 94;

    const power = computeHeroCombatPower(player, derived);
    expect(power).toBeGreaterThan(100);

    const payload = buildLeaderboardPayload('client-12345678', player, derived, phase3, 'lorencia');
    expect(payload.player_id).toBe('client-12345678');
    expect(payload.player_name).toBe('蒼穹魔導');
    expect(payload.class_id).toBe('dw');
    expect(payload.level).toBe(45);
    expect(payload.combat_power).toBe(power);
    expect(payload.ds_best_wave).toBe(7);
    expect(payload.ds_best_score).toBe(18500);
    expect(payload.bc_best_tier).toBe(2);
    expect(payload.bc_best_sec).toBe(94);
  });

  it('sorts global leaderboard rows accurately across Devil Square, Blood Castle, and Power modes', () => {
    const rows: LeaderboardEntry[] = [
      {
        player_id: 'a',
        player_name: '勇者A',
        class_id: 'dk',
        class_label: '劍士',
        level: 60,
        combat_power: 900,
        ds_best_wave: 5,
        ds_best_score: 12000,
        bc_best_tier: 2,
        bc_best_sec: 110,
        map_id: 'lorencia',
      },
      {
        player_id: 'b',
        player_name: '法師B',
        class_id: 'dw',
        class_label: '魔導師',
        level: 50,
        combat_power: 1400,
        ds_best_wave: 9,
        ds_best_score: 26000,
        bc_best_tier: 2,
        bc_best_sec: 82,
        map_id: 'devias',
      },
      {
        player_id: 'c',
        player_name: '弓手C',
        class_id: 'fe',
        class_label: '弓箭手',
        level: 80,
        combat_power: 1100,
        ds_best_wave: 9,
        ds_best_score: 29000,
        bc_best_tier: 3,
        bc_best_sec: 140,
        map_id: 'atlans',
      },
    ];

    expect(sortLeaderboardRows(rows, 'devil_square').map((r) => r.player_id)).toEqual(['c', 'b', 'a']);
    expect(sortLeaderboardRows(rows, 'blood_castle').map((r) => r.player_id)).toEqual(['c', 'b', 'a']);
    expect(sortLeaderboardRows(rows, 'power').map((r) => r.player_id)).toEqual(['b', 'c', 'a']);
  });

  it('upserts and fetches leaderboard entries via PostgREST fetch', async () => {
    const sampleRows: LeaderboardEntry[] = [
      {
        player_id: 'peer-1',
        player_name: '聖導阿瑞斯',
        class_id: 'dl',
        class_label: '聖導師',
        level: 99,
        combat_power: 2500,
        ds_best_wave: 11,
        ds_best_score: 42000,
        bc_best_tier: 3,
        bc_best_sec: 75,
        map_id: 'lorencia',
      },
    ];

    const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
      if (init?.method === 'POST') {
        return new Response(null, { status: 201 });
      }
      return new Response(JSON.stringify(sampleRows), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });
    vi.stubGlobal('fetch', fetchMock);

    try {
      const svc = new SupabaseOnlineService('https://example.supabase.co', 'pub_key_test', null);
      const player = createNewPlayer('dk', '測試騎士');
      const derived = computeDerivedStats(player);
      const phase3 = new WorldEventManager().phase3;

      const syncRes = await svc.syncScore(player, derived, phase3, 'lorencia', true);
      expect(syncRes.ok).toBe(true);

      const lbRes = await svc.fetchLeaderboard('devil_square');
      expect(lbRes.ok).toBe(true);
      expect(lbRes.rows.length).toBe(1);
      expect(lbRes.rows[0].player_name).toBe('聖導阿瑞斯');
      expect(fetchMock).toHaveBeenCalledTimes(2);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
