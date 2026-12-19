import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  applyDamageToTempleFighter,
  BLUE_ALTAR_POS,
  ILLUSION_TEMPLE_TARGET_SCORE,
  RELIC_PEDESTAL_POS,
  tickIllusionTempleRun,
} from '../src/systems/illusionTemple';
import { createNewPlayer } from '../src/systems/save';

describe('Phase 4: Illusion Temple 3v3 Local Simulated Capture-the-Relic', () => {
  it('runs a strict 3v3 dual-faction arena (distinct from Chaos Castle), supports relic pickup, drop-on-kill, altar scoring, and match settlement', () => {
    const player = createNewPlayer('fe', '幻影奪旗手');
    player.level = 25;
    const world = new GameWorld(player);

    const enterRes = world.enterIllusionTemple();
    expect(enterRes.ok).toBe(true);
    expect(world.map.id).toBe('illusion_temple');
    expect(world.illusionTemple).not.toBeNull();
    expect(world.chaosCastle).toBeNull();

    const itRun = world.illusionTemple!;
    const blueTeam = itRun.fighters.filter((f) => f.team === 'blue');
    const redTeam = itRun.fighters.filter((f) => f.team === 'red');
    expect(blueTeam.length).toBe(3);
    expect(redTeam.length).toBe(3);
    expect(redTeam.every((f) => f.isSimulated && f.name.includes('[本機模擬]'))).toBe(true);
    expect(itRun.relic.status).toBe('pedestal');

    // 1. Player walks to Center Pedestal and picks up the Sacred Relic
    const pickEv = tickIllusionTempleRun(itRun, 0.05, {
      x: RELIC_PEDESTAL_POS.x,
      y: RELIC_PEDESTAL_POS.y,
      hp: world.derived.maxHp,
      maxHp: world.derived.maxHp,
      facing: Math.PI,
    });
    expect(pickEv.pickedUpBy?.id).toBe('blue_player');
    expect(itRun.relic.status).toBe('carried');
    expect(itRun.relic.carrierTeam).toBe('blue');

    // 2. Player escorts the Relic back to the Blue Altar -> scores 1 point & relic enters respawn!
    const scoreEv = tickIllusionTempleRun(itRun, 0.05, {
      x: BLUE_ALTAR_POS.x,
      y: BLUE_ALTAR_POS.y,
      hp: world.derived.maxHp,
      maxHp: world.derived.maxHp,
      facing: Math.PI,
    });
    expect(scoreEv.scoredTeam).toBe('blue');
    expect(itRun.blueScore).toBe(1);
    expect(itRun.relic.status).toBe('respawning');

    // 3. Wait 2.01s -> Relic respawns on Center Pedestal (keep AI fighters slightly away to observe pedestal state)
    for (const f of itRun.fighters) {
      if (!f.isPlayerControlled) {
        f.x = f.spawnX;
        f.y = f.spawnY;
      }
    }
    tickIllusionTempleRun(itRun, 2.01, {
      x: BLUE_ALTAR_POS.x,
      y: BLUE_ALTAR_POS.y,
      hp: world.derived.maxHp,
      maxHp: world.derived.maxHp,
      facing: 0,
    });
    expect(itRun.relic.status).toBe('pedestal');

    // 4. Test interception: Red fighter grabs relic, then gets defeated -> Relic drops on battlefield!
    const red1 = redTeam[0];
    red1.x = RELIC_PEDESTAL_POS.x;
    red1.y = RELIC_PEDESTAL_POS.y;
    tickIllusionTempleRun(itRun, 0.05, {
      x: BLUE_ALTAR_POS.x,
      y: BLUE_ALTAR_POS.y,
      hp: world.derived.maxHp,
      maxHp: world.derived.maxHp,
      facing: 0,
    });
    expect(itRun.relic.carrierId).toBe(red1.id);

    const dropRes = applyDamageToTempleFighter(itRun, red1.id, red1.maxHp + 999, 'blue_player');
    expect(dropRes.killed).toBe(true);
    expect(dropRes.droppedRelic).toBe(true);
    expect(itRun.relic.status).toBe('dropped');

    // 5. Score remaining points to reach targetScore (3) and settle victory!
    itRun.blueScore = ILLUSION_TEMPLE_TARGET_SCORE;
    const zenBefore = player.zen;
    const summary = world.finishIllusionTempleNow();
    expect(summary).not.toBeNull();
    expect(summary!.kind).toBe('illusion_temple');
    expect(summary!.victory).toBe(true);
    expect(world.phase4.illusionTempleWins).toBe(1);
    expect(world.phase4.illusionTempleGoalsTotal).toBe(3);
    expect(player.zen).toBeGreaterThan(zenBefore);
    expect(world.map.id).toBe('lorencia');
  });
});
