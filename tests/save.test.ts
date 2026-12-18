import { describe, expect, it } from 'vitest';
import {
  createNewPlayer,
  createSaveEnvelope,
  deserializeSave,
  serializeSave,
  ThrottledSaveManager,
  type StorageLike,
} from '../src/systems/save';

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

describe('Save Serialization & Throttled Persistence', () => {
  it('roundtrips full player state including equipment, affixes, and phase 2-4 extension slots', () => {
    const player = createNewPlayer('fe', '聖弓測試員');
    player.level = 78;
    player.zen = 123456;
    player.mapId = 'atlans';
    player.equipment.mainHand!.enhanceLevel = 11;
    player.equipment.mainHand!.excellentAffixes = ['exc_rate_10', 'atk_spd_7'];

    const raw = serializeSave(createSaveEnvelope(player, 10000));
    const parsed = deserializeSave(raw);
    expect(parsed).not.toBeNull();
    expect(parsed!.player.name).toBe('聖弓測試員');
    expect(parsed!.player.classId).toBe('fe');
    expect(parsed!.player.level).toBe(78);
    expect(parsed!.player.mapId).toBe('atlans');
    expect(parsed!.player.equipment.mainHand!.enhanceLevel).toBe(11);
    expect(parsed!.player.equipment.mainHand!.excellentAffixes).toEqual(['exc_rate_10', 'atk_spd_7']);
    expect(parsed!.extensions.phase2).toBeDefined();
    expect(parsed!.extensions.phase3).toBeDefined();
    expect(parsed!.extensions.phase4).toBeDefined();
  });

  it('safely handles corrupt or empty save payloads', () => {
    expect(deserializeSave(null)).toBeNull();
    expect(deserializeSave('{broken json')).toBeNull();
    expect(deserializeSave('{"version":1}')).toBeNull();
  });

  it('throttles writes so dirty mutations do NOT write every frame', () => {
    const storage = new MemoryStorage();
    const mgr = new ThrottledSaveManager(storage, 'test_key', 3000);
    const player = createNewPlayer('dw');

    // Simulate 180 frames (3 seconds at 60fps) with constant mutations
    for (let f = 0; f < 180; f++) {
      mgr.markDirty();
      mgr.tick(player, 1000 + f * 16);
    }
    // Should only have written ONCE (at t=1000 since lastSavedAt=0), not 180 times!
    expect(mgr.getWriteCount()).toBe(1);

    // After throttle window passes (t = 4500), next dirty tick writes once more
    mgr.markDirty();
    expect(mgr.tick(player, 4500)).toBe(true);
    expect(mgr.getWriteCount()).toBe(2);
    expect(mgr.load()?.player.classId).toBe('dw');
  });
});
