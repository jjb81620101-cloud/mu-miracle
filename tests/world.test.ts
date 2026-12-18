import { describe, expect, it } from 'vitest';
import { ParticlePool } from '../src/engine/pools';
import { GameWorld } from '../src/engine/world';
import { createNewPlayer } from '../src/systems/save';

describe('World Simulation: Delta-Time Invariance, Object Pooling & Map Entry Rules', () => {
  it('moves the exact same distance at 60fps and 30fps (no slow motion on 30fps)', () => {
    const p60 = createNewPlayer('dk');
    const p30 = createNewPlayer('dk');
    p60.x = 980;
    p60.y = 920;
    p30.x = 980;
    p30.y = 920;

    const w60 = new GameWorld(p60);
    const w30 = new GameWorld(p30);
    w60.setMoveTarget(1400, 920);
    w30.setMoveTarget(1400, 920);

    // Simulate 1.0 second at 60fps (60 steps of 1/60s)
    for (let i = 0; i < 60; i++) {
      w60.update(1 / 60);
    }
    // Simulate 1.0 second at 30fps (30 steps of 1/30s)
    for (let i = 0; i < 30; i++) {
      w30.update(1 / 30);
    }

    expect(Math.abs(w60.player.x - w30.player.x)).toBeLessThan(2.5);
    expect(w60.player.x).toBeGreaterThan(1100);
  });

  it('recycles pooled particles without ever exceeding fixed capacity', () => {
    const pool = new ParticlePool(300);
    for (let i = 0; i < 500; i++) {
      pool.spawn('spark', i, i, 10, 10, 4, 0, 1.0, '#fff');
    }
    expect(pool.items.length).toBe(300);
    expect(pool.activeCount).toBeLessThanOrEqual(300);

    pool.update(1.5);
    expect(pool.activeCount).toBe(0);
  });

  it('enforces Atlans Lv.60 walk / Lv.70 warp and Icarus Wings requirement', () => {
    const p = createNewPlayer('dk');
    const world = new GameWorld(p);

    // Lv.1 cannot enter Atlans
    expect(world.canEnterMap('atlans', false).ok).toBe(false);
    expect(world.canEnterMap('atlans', true).ok).toBe(false);

    // Lv.60 can walk to Atlans, but needs Lv.70 to warp
    p.level = 60;
    expect(world.canEnterMap('atlans', false).ok).toBe(true);
    expect(world.canEnterMap('atlans', true).ok).toBe(false);

    // Lv.70 with Zen can warp to Atlans
    p.level = 70;
    p.zen = 50000;
    expect(world.canEnterMap('atlans', true).ok).toBe(true);

    // Icarus requires equipped wings!
    p.level = 150;
    p.zen = 100000;
    expect(world.canEnterMap('icarus', true).ok).toBe(true); // starter wings equipped
    delete p.equipment.wings;
    expect(world.canEnterMap('icarus', true).ok).toBe(false);
  });

  it('slides smoothly around Lorencia house obstacles without getting stuck and keeps player/monsters walkable', () => {
    const p = createNewPlayer('dk');
    const world = new GameWorld(p);
    const house = world.map.obstacles.find((o) => o.kind === 'house');
    expect(house).toBeDefined();

    const houseR = world.getObstacleCollisionRadius(house!);
    world.player.x = house!.x - houseR - 26;
    world.player.y = house!.y;
    const goalX = house!.x + houseR + 75;
    const goalY = house!.y;
    world.setMoveTarget(goalX, goalY);

    for (let i = 0; i < 210; i++) {
      world.update(1 / 60);
      expect(world.isPositionWalkable(world.player.x, world.player.y, 16)).toBe(true);
    }

    expect(world.player.x).toBeGreaterThan(house!.x + houseR);
    expect(Math.hypot(world.player.x - goalX, world.player.y - goalY)).toBeLessThan(35);
  });

  it('prevents monster collision pushback from pushing the player inside a nearby obstacle', () => {
    const p = createNewPlayer('dk');
    const world = new GameWorld(p);
    const house = world.map.obstacles.find((o) => o.kind === 'house')!;
    const houseR = world.getObstacleCollisionRadius(house);

    world.player.x = house.x + houseR + 17;
    world.player.y = house.y;
    const m = world.monsters[0];
    m.alive = true;
    m.sleeping = false;
    m.x = world.player.x + 8;
    m.y = world.player.y;

    for (let i = 0; i < 30; i++) {
      world.update(1 / 60);
      expect(world.isPositionWalkable(world.player.x, world.player.y, 16)).toBe(true);
      expect(world.isPositionWalkable(m.x, m.y, m.template.radius)).toBe(true);
    }
  });
});
