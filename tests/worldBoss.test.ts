import { describe, expect, it } from 'vitest';
import { WORLD_BOSS_BLUEPRINTS } from '../src/data/events';
import { getMonsterTemplate } from '../src/data/monsters';
import { GameWorld } from '../src/engine/world';
import { rollMonsterDrops } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import { formatCountdownMs, WorldEventManager } from '../src/systems/worldEvents';

describe('Phase 3: World Boss Timed Respawn & Countdown Schedules', () => {
  it('enforces 30–60 minute standard respawn cycles for Frost Golem, Hydra, and Lord Kundun', () => {
    expect(WORLD_BOSS_BLUEPRINTS.length).toBe(3);
    for (const bp of WORLD_BOSS_BLUEPRINTS) {
      const mins = bp.respawnCycleMs / 60000;
      expect(mins).toBeGreaterThanOrEqual(30);
      expect(mins).toBeLessThanOrEqual(60);
    }

    const baseNow = 1_700_000_000_000;
    const mgr = new WorldEventManager(undefined, baseNow);

    // Defeating Frost Golem schedules its 30-min respawn cycle
    const rec = mgr.markWorldBossDefeated('wb_ice_golem', baseNow);
    expect(rec).not.toBeNull();
    expect(rec!.active).toBe(false);
    expect(rec!.nextSpawnAt).toBe(baseNow + 30 * 60 * 1000);

    // 15 minutes later -> still counting down (15:00 left)
    const midNotices = mgr.tick(baseNow + 15 * 60 * 1000);
    expect(midNotices.some((n) => n.kind === 'world_boss')).toBe(false);
    expect(mgr.getWorldBossState('wb_ice_golem')?.active).toBe(false);
    expect(formatCountdownMs(15 * 60 * 1000)).toBe('15:00');

    // At 30 minutes -> respawns automatically with World Boss announcement!
    const spawnNotices = mgr.tick(baseNow + 30 * 60 * 1000);
    expect(spawnNotices.some((n) => n.kind === 'world_boss' && n.title.includes('冰霜巨魔'))).toBe(true);
    expect(mgr.getWorldBossState('wb_ice_golem')?.active).toBe(true);
  });

  it('supports manual solo World Boss trigger and spawns high-spec World Bosses with guaranteed Kundun Box drops', () => {
    const player = createNewPlayer('mg');
    const world = new GameWorld(player);

    // Trigger Lord Kundun manually and warp to Lost Tower
    const ann = world.triggerWorldBossNow('wb_kundun');
    expect(ann).not.toBeNull();
    expect(ann!.title).toContain('魔王昆頓');

    world.changeMap('losttower', { bypassChecks: true });
    const kundun = world.monsters.find((m) => m.alive && m.templateId === 'wb_kundun');
    expect(kundun).toBeDefined();
    expect(kundun!.template.isWorldBoss).toBe(true);

    // Verify guaranteed Box of Kundun +5 & Condor's Feather drops on Lord Kundun
    const drops = rollMonsterDrops(getMonsterTemplate('wb_kundun'), player, 0, () => 0.99);
    expect(drops.some((d) => d.item?.templateId === 'box_kundun_5')).toBe(true);
    expect(drops.some((d) => d.item?.templateId === 'mat_condor_feather')).toBe(true);
  });
});
