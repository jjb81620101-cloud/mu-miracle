import { describe, expect, it } from 'vitest';
import { GameWorld } from '../src/engine/world';
import {
  computeDevilSquareRankings,
  countTicketsForTier,
  createDevilSquareRun,
  getDevilSquareWaveScaling,
  recordDevilSquareKill,
  settleDevilSquareRun,
  tickDevilSquareRun,
} from '../src/systems/instances';
import { WorldEventManager } from '../src/systems/worldEvents';
import { sanitizeCharacterName } from '../src/ui/loginScreen';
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

  it('supports endless Devil Square waves with strictly increasing monster strength and higher wave rewards', () => {
    const playerLow = createNewPlayer('dw', '低波測試');
    const playerHigh = createNewPlayer('dw', '高波測試');

    const runLow = createDevilSquareRun(1, 'lorencia', 500, 500);
    const runHigh = createDevilSquareRun(1, 'lorencia', 500, 500);
    expect(runHigh.maxWaves).toBe(0); // unlimited

    // Advance runHigh past old 4-wave cap all the way to wave 8
    for (let w = 2; w <= 8; w++) {
      const t = tickDevilSquareRun(runHigh, 3, 0);
      expect(t.shouldSpawnNextWave).toBe(true);
      expect(runHigh.wave).toBe(w);
    }
    expect(runHigh.wave).toBe(8);

    // Monster strength, level, and wave reward multiplier strictly increase with wave
    const s1 = getDevilSquareWaveScaling(runHigh.spec, 1);
    const s3 = getDevilSquareWaveScaling(runHigh.spec, 3);
    const s8 = getDevilSquareWaveScaling(runHigh.spec, 8);
    expect(s3.statScale).toBeGreaterThan(s1.statScale);
    expect(s8.statScale).toBeGreaterThan(s3.statScale);
    expect(s8.monsterLevel).toBeGreaterThan(s3.monsterLevel);
    expect(s3.hasBoss).toBe(true);
    expect(s8.waveRewardMultiplier).toBeGreaterThan(s3.waveRewardMultiplier);
    expect(s3.waveRewardMultiplier).toBeGreaterThan(s1.waveRewardMultiplier);

    // Same score baseline, higher wave yields strictly higher EXP, Zen & bonus milestone items
    runLow.score = 1500;
    runHigh.score = 1500;
    const sumLow = settleDevilSquareRun(runLow, playerLow, '魔法師', new WorldEventManager().phase3);
    const sumHigh = settleDevilSquareRun(runHigh, playerHigh, '魔法師', new WorldEventManager().phase3);

    expect(sumHigh.expGained).toBeGreaterThan(sumLow.expGained);
    expect(sumHigh.zenGained).toBeGreaterThan(sumLow.zenGained);
    expect(sumHigh.itemsGranted.some((x) => x.includes('生命寶石'))).toBe(true);
    expect(sumHigh.itemsGranted.some((x) => x.includes('創造寶石'))).toBe(true);
    expect(sumHigh.itemsGranted.some((x) => x.includes('昆頓寶盒 +2'))).toBe(true);
  });

  it('sanitizes new user character creation names with fallback per class', () => {
    expect(sanitizeCharacterName('   ', 'dk')).toBe('奇蹟劍士');
    expect(sanitizeCharacterName('', 'dl')).toBe('奇蹟聖導師');
    expect(sanitizeCharacterName('  暗黑   魔導  ', 'dw')).toBe('暗黑 魔導');
    expect(sanitizeCharacterName('12345678901234567890', 'fe').length).toBe(16);
  });

  it('keeps endless Devil Square running past wave 4 inside GameWorld.update without premature settlement', () => {
    const player = createNewPlayer('dw', '無限波實測');
    const world = new GameWorld(player);
    expect(world.enterDevilSquare(1).ok).toBe(true);
    expect(world.devilSquare?.spec.timeLimitSec).toBeGreaterThanOrEqual(300);

    // Clear 6 consecutive waves inside GameWorld.update loop; must stay active and reach wave 7!
    for (let targetWave = 2; targetWave <= 7; targetWave++) {
      for (const m of world.monsters) {
        m.alive = false;
        m.hp = 0;
      }
      // Advance 2.0s (world.update clamps dt to 0.05s per frame) so waveTimerSec passes 1.5s clear threshold
      for (let step = 0; step < 40; step++) {
        world.update(0.05);
      }
      expect(world.devilSquare).not.toBeNull();
      expect(world.devilSquare!.settled).toBe(false);
      expect(world.devilSquare!.wave).toBe(targetWave);
      expect(world.monsters.filter((m) => m.alive).length).toBeGreaterThanOrEqual(7);
    }
  });
});
