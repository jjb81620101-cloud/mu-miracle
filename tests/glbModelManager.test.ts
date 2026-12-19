import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  FALLBACK_SOLDIER_GLB_URLS,
  MONSTER_ARCHETYPE_GLB_URLS,
  findRigBones,
  getHeroGlbCandidateUrls,
  getMonsterGlbArchetype,
  getMonsterGlbCandidateUrls,
} from '../src/engine/three/glbModelManager';
import {
  createDefaultAutoSettings,
  normalizeAutoSettings,
} from '../src/systems/autoLoot';

describe('Route A GLB Skeletal Model Manager', () => {
  it('resolves local per-class .glb before default local and CDN fallbacks', () => {
    const urls = getHeroGlbCandidateUrls('dk');
    expect(urls[0]).toBe('./models/heroes/dk.glb');
    expect(urls[1]).toBe('./models/heroes/default.glb');
    expect(urls.slice(2)).toEqual([...FALLBACK_SOLDIER_GLB_URLS]);

    const dwUrls = getHeroGlbCandidateUrls('dw');
    expect(dwUrls[0]).toBe('./models/heroes/dw.glb');
  });

  it('maps monster bodyStyles to distinct skeletal archetypes and resolves local-first URLs', () => {
    expect(getMonsterGlbArchetype('dragon_bud')).toBe('winged');
    expect(getMonsterGlbArchetype('phoenix')).toBe('phoenix');
    expect(getMonsterGlbArchetype('spider')).toBe('prowler');
    expect(getMonsterGlbArchetype('bull')).toBe('beast');
    expect(getMonsterGlbArchetype('death_knight')).toBe('knight');
    expect(getMonsterGlbArchetype('ice_queen')).toBe('humanoid');
    expect(getMonsterGlbArchetype('kundun')).toBe('heavy');
    expect(getMonsterGlbArchetype('bc_gate')).toBe('static');

    const kundunUrls = getMonsterGlbCandidateUrls({
      id: 'wb_kundun',
      bodyStyle: 'kundun',
    });
    expect(kundunUrls[0]).toBe('./models/monsters/wb_kundun.glb');
    expect(kundunUrls[1]).toBe('./models/monsters/kundun.glb');
    expect(kundunUrls.slice(2)).toEqual([...MONSTER_ARCHETYPE_GLB_URLS.heavy]);

    // Static Blood Castle structures only check local custom overrides (never turned into walking mobs)
    const gateUrls = getMonsterGlbCandidateUrls({
      id: 'bc_castle_gate',
      bodyStyle: 'bc_gate',
    });
    expect(gateUrls).toEqual([
      './models/monsters/bc_castle_gate.glb',
      './models/monsters/bc_gate.glb',
    ]);
  });

  it('finds Mixamo and Blender humanoid attachment bones cleanly', () => {
    const mixamoRoot = new THREE.Group();
    const rHand = new THREE.Bone();
    rHand.name = 'mixamorigRightHand';
    const lHand = new THREE.Bone();
    lHand.name = 'mixamorigLeftHand';
    const spine = new THREE.Bone();
    spine.name = 'mixamorigSpine2';
    const head = new THREE.Bone();
    head.name = 'mixamorigHead';
    mixamoRoot.add(rHand, lHand, spine, head);

    const foundMixamo = findRigBones(mixamoRoot);
    expect(foundMixamo.rightHand).toBe(rHand);
    expect(foundMixamo.leftHand).toBe(lHand);
    expect(foundMixamo.spine).toBe(spine);
    expect(foundMixamo.head).toBe(head);

    const blenderRoot = new THREE.Group();
    const bR = new THREE.Bone();
    bR.name = 'Hand_R';
    const bL = new THREE.Bone();
    bL.name = 'Hand_L';
    const bChest = new THREE.Bone();
    bChest.name = 'Chest';
    blenderRoot.add(bR, bL, bChest);

    const foundBlender = findRigBones(blenderRoot);
    expect(foundBlender.rightHand).toBe(bR);
    expect(foundBlender.leftHand).toBe(bL);
    expect(foundBlender.spine).toBe(bChest);
  });

  it('defaults useGlbModels to true and preserves explicit false in AutoSettings', () => {
    expect(createDefaultAutoSettings().useGlbModels).toBe(true);
    expect(normalizeAutoSettings({}).useGlbModels).toBe(true);
    expect(normalizeAutoSettings({ useGlbModels: false }).useGlbModels).toBe(
      false
    );
  });
});
