import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  CHAOS_CASTLE_CENTER_X,
  CHAOS_CASTLE_CENTER_Y,
  CHAOS_CASTLE_COLLAPSE_SCHEDULE,
  CHAOS_CASTLE_RING_RADII,
  tickChaosCastleFloor,
} from '../src/systems/chaosCastle';
import { createNewPlayer } from '../src/systems/save';

describe('Phase 4: Chaos Castle Collapsing Floor Shrink-Ring & Multi-Way Melee', () => {
  it('enters Chaos Castle, triggers glowing warning then 3 sequential floor collapses shrinking safeRadius and eliminating edge fighters', () => {
    const player = createNewPlayer('dk', '混沌測試員');
    player.level = 30;
    const world = new GameWorld(player);

    const enterRes = world.enterChaosCastle();
    expect(enterRes.ok).toBe(true);
    expect(world.map.id).toBe('chaos_castle');
    expect(world.chaosCastle).not.toBeNull();
    expect(world.illusionTemple).toBeNull();

    const cc = world.chaosCastle!;
    expect(cc.safeRadius).toBe(CHAOS_CASTLE_RING_RADII[0]);
    expect(cc.aiFighters.length).toBe(5);
    expect(cc.aiFighters.every((a) => a.name.includes('[本機模擬]'))).toBe(true);
    expect(world.monsters.length).toBe(6);

    // Place an AI fighter intentionally on the outermost ring (radius 430) so Ring 0 collapse drops them
    const edgeAi = cc.aiFighters[0];
    edgeAi.x = CHAOS_CASTLE_CENTER_X + 430;
    edgeAi.y = CHAOS_CASTLE_CENTER_Y;

    // Step to warning time for Ring 0
    const warnEv = tickChaosCastleFloor(
      cc,
      CHAOS_CASTLE_COLLAPSE_SCHEDULE[0].warnAtSec + 0.5,
      CHAOS_CASTLE_CENTER_X,
      CHAOS_CASTLE_CENTER_Y
    );
    expect(warnEv.warningStartedRing).toBe(0);
    expect(cc.ringStates[0]).toBe('warning');
    expect(cc.safeRadius).toBe(CHAOS_CASTLE_RING_RADII[0]);

    // Step past collapse time for Ring 0
    const colEv = tickChaosCastleFloor(
      cc,
      6.0,
      CHAOS_CASTLE_CENTER_X,
      CHAOS_CASTLE_CENTER_Y
    );
    expect(colEv.collapsedRing).toBe(0);
    expect(cc.ringStates[0]).toBe('collapsed');
    expect(cc.safeRadius).toBe(CHAOS_CASTLE_RING_RADII[1]);
    expect(cc.collapseStage).toBe(1);
    expect(colEv.fallenAiIds).toContain(edgeAi.id);
    expect(edgeAi.alive).toBe(false);
    expect(edgeAi.eliminatedByFall).toBe(true);

    // Advance through Ring 1 and Ring 2 collapses -> shrinks all the way to core radius 185!
    tickChaosCastleFloor(cc, 15, CHAOS_CASTLE_CENTER_X, CHAOS_CASTLE_CENTER_Y);
    tickChaosCastleFloor(cc, 7, CHAOS_CASTLE_CENTER_X, CHAOS_CASTLE_CENTER_Y);
    expect(cc.safeRadius).toBe(CHAOS_CASTLE_RING_RADII[2]);

    tickChaosCastleFloor(cc, 15, CHAOS_CASTLE_CENTER_X, CHAOS_CASTLE_CENTER_Y);
    tickChaosCastleFloor(cc, 7, CHAOS_CASTLE_CENTER_X, CHAOS_CASTLE_CENTER_Y);
    expect(cc.safeRadius).toBe(CHAOS_CASTLE_RING_RADII[3]);
    expect(cc.collapseStage).toBe(3);

    // Player standing outside collapsed core radius is detected as outside safe zone
    const outEv = tickChaosCastleFloor(cc, 0.1, CHAOS_CASTLE_CENTER_X + 260, CHAOS_CASTLE_CENTER_Y);
    expect(outEv.playerOutsideSafeZone).toBe(true);

    // Victory settlement awards rewards, increments chaosCastleWins, and returns to Lorencia
    const zenBefore = player.zen;
    const summary = world.finishChaosCastleNow(true);
    expect(summary).not.toBeNull();
    expect(summary!.kind).toBe('chaos_castle');
    expect(summary!.victory).toBe(true);
    expect(world.phase4.chaosCastleWins).toBe(1);
    expect(player.zen).toBeGreaterThan(zenBefore);
    expect(world.map.id).toBe('lorencia');
  });
});
