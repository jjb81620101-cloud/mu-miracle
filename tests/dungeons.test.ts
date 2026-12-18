import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  computeDevilSquareRankings,
  countTicketsForTier,
  recordDevilSquareKill,
  tickDevilSquareRun,
} from '../src/systems/instances';
import { createNewPlayer } from '../src/systems/save';

describe('Phase 3: Blood Castle 4-Stage Objective Chain & Devil Square Multi-Wave Ranking', () => {
  it('executes the complete original Blood Castle 4-stage chain: Break Gate -> Clear Monsters -> Shatter Statue -> Deliver Archangel Weapon', () => {
    const player = createNewPlayer('dk');
    player.level = 30;
    player.stats.str = 260; // high damage for fast deterministic test execution
    const world = new GameWorld(player);
    world.recomputeStats();

    // Starter player has 1x Blood Castle ticket +1
    expect(countTicketsForTier(player, 'blood_castle', 1)).toBe(1);
    const enterRes = world.enterBloodCastle(1);
    expect(enterRes.ok).toBe(true);
    expect(countTicketsForTier(player, 'blood_castle', 1)).toBe(0);
    expect(world.map.id).toBe('blood_castle');
    expect(world.bloodCastle?.stage).toBe('break_gate');

    // Stage 1: Castle Gate exists & physically blocks crossing; Crystal Statue is sealed (invulnerable)
    const gate = world.monsters.find((m) => m.eventTag?.kind === 'bc_gate')!;
    const statue = world.monsters.find((m) => m.eventTag?.kind === 'bc_statue')!;
    expect(gate).toBeDefined();
    expect(statue).toBeDefined();
    expect(statue.invulnerable).toBe(true);

    // Move next to gate and destroy it via combat skill
    world.player.x = gate.x;
    world.player.y = gate.y + 52;
    world.targetMonsterId = gate.id;
    let safety = 0;
    while (gate.alive && safety++ < 60) {
      world.skillCooldowns = {};
      world.player.mp = world.derived.maxMp;
      world.castSkill('twisting_slash');
    }
    expect(gate.alive).toBe(false);
    expect(world.bloodCastle?.stage).toBe('clear_monsters');

    // Stage 2: Courtyard wave spawned; slay all required courtyard monsters
    const courtyardMobs = world.monsters.filter((m) => m.eventTag?.kind === 'bc_courtyard' && m.alive);
    expect(courtyardMobs.length).toBe(world.bloodCastle!.courtyardTarget);

    for (const mob of courtyardMobs) {
      world.player.x = mob.x;
      world.player.y = mob.y + 30;
      world.targetMonsterId = mob.id;
      let s = 0;
      while (mob.alive && s++ < 40) {
        world.skillCooldowns = {};
        world.player.mp = world.derived.maxMp;
        world.castSkill('twisting_slash');
      }
    }
    expect(world.bloodCastle?.stage).toBe('shatter_statue');
    expect(statue.invulnerable).toBe(false);

    // Stage 3: Shatter the Crystal Statue
    world.player.x = statue.x;
    world.player.y = statue.y + 42;
    world.targetMonsterId = statue.id;
    let stSafe = 0;
    while (statue.alive && stSafe++ < 60) {
      world.skillCooldowns = {};
      world.player.mp = world.derived.maxMp;
      world.castSkill('twisting_slash');
    }
    expect(statue.alive).toBe(false);
    expect(world.bloodCastle?.stage).toBe('deliver_weapon');

    // Stage 4: Archangel Weapon dropped -> pick up & deliver to Archangel NPC!
    const relicIdx = world.drops.findIndex((d) => d.item?.templateId === 'quest_archangel_weapon');
    expect(relicIdx).toBeGreaterThanOrEqual(0);
    expect(world.pickupDrop(relicIdx)).toBe(true);
    expect(world.bloodCastle?.hasArchangelWeapon).toBe(true);

    const zenBefore = player.zen;
    const delivered = world.deliverBloodCastleWeapon();
    expect(delivered).toBe(true);
    expect(world.map.id).toBe('lorencia'); // returned cleanly to open world
    expect(world.lastInstanceSummary?.victory).toBe(true);
    expect(player.zen).toBeGreaterThan(zenBefore);
    expect(world.worldEvents.phase3.bloodCastleTierCleared).toBe(1);
    expect(player.inventory.some((i) => i.templateId === 'box_kundun_1')).toBe(true);
  });

  it('runs Devil Square multi-wave combat, live scoring, and local simulated player ranking settlement', () => {
    const player = createNewPlayer('dw');
    const world = new GameWorld(player);

    expect(countTicketsForTier(player, 'devil_square', 1)).toBe(1);
    const enterRes = world.enterDevilSquare(1);
    expect(enterRes.ok).toBe(true);
    expect(world.map.id).toBe('devil_square');
    expect(world.devilSquare?.wave).toBe(1);
    expect(world.monsters.filter((m) => m.alive).length).toBeGreaterThanOrEqual(6);

    // Simulate wave progression & high-score kills
    const ds = world.devilSquare!;
    for (let i = 0; i < 18; i++) {
      recordDevilSquareKill(ds, i === 17);
    }
    const tickRes = tickDevilSquareRun(ds, 31, 0);
    expect(tickRes.shouldSpawnNextWave).toBe(true);
    expect(ds.wave).toBe(2);

    // Check explicit local simulation labels in live rankings
    const liveRanks = computeDevilSquareRankings(ds, player.name, '魔法師');
    expect(liveRanks.length).toBe(5);
    const simEntries = liveRanks.filter((r) => r.isSimulated);
    expect(simEntries.length).toBe(4);
    expect(simEntries.every((r) => r.name.includes('[本機模擬]'))).toBe(true);

    // Settle Devil Square and verify rewards & best score tracking
    const summary = world.finishDevilSquareNow();
    expect(summary).not.toBeNull();
    expect(summary!.rankings?.length).toBe(5);
    expect(summary!.playerScore).toBe(ds.score);
    expect(summary!.expGained).toBeGreaterThan(0);
    expect(world.map.id).toBe('lorencia');
    expect(world.worldEvents.phase3.devilSquareBestScore).toBe(ds.score);
  });
});
