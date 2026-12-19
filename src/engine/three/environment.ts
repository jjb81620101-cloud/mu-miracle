import * as THREE from 'three';
import {
  CHAOS_CASTLE_CENTER_X,
  CHAOS_CASTLE_CENTER_Y,
  CHAOS_CASTLE_RING_RADII,
} from '../../systems/chaosCastle';
import {
  BLUE_ALTAR_POS,
  RED_ALTAR_POS,
  RELIC_PEDESTAL_POS,
} from '../../systems/illusionTemple';
import type { MapDef, ObstacleDef } from '../../types/game';
import { createNpcRig } from './heroMesh';
import {
  buildVisualSceneUpgrades,
  type VisualSceneUpgrade,
} from './visualUpgrade';
import {
  getBiomeGroundTextures,
  getCausticsTexture,
  getGlowSpriteTexture,
  getKelpBladeTexture,
  getPlazaTexture,
  getRuneRingTexture,
  getStoneWallTextures,
} from './textures';

export const WORLD_SCALE = 0.036;

export interface ChaosRingVisual {
  ringIndex: 0 | 1 | 2;
  group: THREE.Group;
  segments: Array<{ mesh: THREE.Mesh; baseAngle: number }>;
  material: THREE.MeshStandardMaterial;
}

export interface MapEnvironment {
  group: THREE.Group;
  causticsLayer1?: THREE.Mesh;
  causticsLayer2?: THREE.Mesh;
  godRays: THREE.Mesh[];
  swayProps: Array<{ obj: THREE.Object3D; phase: number; amp: number }>;
  flames: Array<{ sprite: THREE.Sprite; light?: THREE.PointLight; phase: number }>;
  portals: THREE.Object3D[];
  npcRunes: THREE.Object3D[];
  chaosRings?: ChaosRingVisual[];
  chaosSafeRing?: THREE.Mesh;
  templeRelicGroup?: THREE.Group;
  visualUpgrade?: VisualSceneUpgrade;
  dispose: () => void;
}

export function applyBiomeLightingAndFog(
  scene: THREE.Scene,
  dirLight: THREE.DirectionalLight,
  hemiLight: THREE.HemisphereLight,
  map: MapDef
): void {
  switch (map.biome) {
    case 'atlans_sea':
      scene.background = new THREE.Color(0x041d2e);
      scene.fog = new THREE.FogExp2(0x052338, 0.022);
      dirLight.color.setHex(0x7dd3fc);
      dirLight.intensity = 2.0;
      hemiLight.color.setHex(0x38bdf8);
      hemiLight.groundColor.setHex(0x072638);
      hemiLight.intensity = 1.15;
      break;
    case 'snow_village':
      scene.background = new THREE.Color(0x1b3047);
      scene.fog = new THREE.FogExp2(0x1f364f, 0.014);
      dirLight.color.setHex(0xe0f2fe);
      dirLight.intensity = 2.2;
      hemiLight.color.setHex(0xbae6fd);
      hemiLight.groundColor.setHex(0x334155);
      hemiLight.intensity = 1.1;
      break;
    case 'dungeon_crypt':
      scene.background = new THREE.Color(0x0d0a14);
      scene.fog = new THREE.FogExp2(0x120d1c, 0.024);
      dirLight.color.setHex(0xc4b5fd);
      dirLight.intensity = 1.45;
      hemiLight.color.setHex(0x7c3aed);
      hemiLight.groundColor.setHex(0x181320);
      hemiLight.intensity = 0.8;
      break;
    case 'lost_tower':
      scene.background = new THREE.Color(0x110b19);
      scene.fog = new THREE.FogExp2(0x160d20, 0.022);
      dirLight.color.setHex(0xfca5a5);
      dirLight.intensity = 1.6;
      hemiLight.color.setHex(0xa855f7);
      hemiLight.groundColor.setHex(0x1c1018);
      hemiLight.intensity = 0.85;
      break;
    case 'icarus_sky':
      scene.background = new THREE.Color(0x0d2144);
      scene.fog = new THREE.FogExp2(0x102850, 0.012);
      dirLight.color.setHex(0xfef08a);
      dirLight.intensity = 2.4;
      hemiLight.color.setHex(0x7dd3fc);
      hemiLight.groundColor.setHex(0x1e3a5f);
      hemiLight.intensity = 1.2;
      break;
    case 'blood_castle':
      scene.background = new THREE.Color(0x1d070c);
      scene.fog = new THREE.FogExp2(0x280910, 0.018);
      dirLight.color.setHex(0xfda4af);
      dirLight.intensity = 2.05;
      hemiLight.color.setHex(0xf43f5e);
      hemiLight.groundColor.setHex(0x2e0b12);
      hemiLight.intensity = 1.0;
      break;
    case 'devil_square':
      scene.background = new THREE.Color(0x12061c);
      scene.fog = new THREE.FogExp2(0x1b0829, 0.019);
      dirLight.color.setHex(0xe9d5ff);
      dirLight.intensity = 1.95;
      hemiLight.color.setHex(0xc084fc);
      hemiLight.groundColor.setHex(0x280c1c);
      hemiLight.intensity = 1.05;
      break;
    case 'chaos_castle':
      scene.background = new THREE.Color(0x1a070b);
      scene.fog = new THREE.FogExp2(0x26090f, 0.017);
      dirLight.color.setHex(0xfdba74);
      dirLight.intensity = 2.15;
      hemiLight.color.setHex(0xf97316);
      hemiLight.groundColor.setHex(0x3b0910);
      hemiLight.intensity = 1.05;
      break;
    case 'illusion_temple':
      scene.background = new THREE.Color(0x081529);
      scene.fog = new THREE.FogExp2(0x0c1e38, 0.015);
      dirLight.color.setHex(0xe0f2fe);
      dirLight.intensity = 2.2;
      hemiLight.color.setHex(0x38bdf8);
      hemiLight.groundColor.setHex(0x172554);
      hemiLight.intensity = 1.12;
      break;
    default: // Lorencia grass_fortress (rich dark-fantasy twilight!)
      scene.background = new THREE.Color(0x0d1514);
      scene.fog = new THREE.FogExp2(0x111c19, 0.015);
      dirLight.color.setHex(0xffdfa8);
      dirLight.intensity = 2.15;
      hemiLight.color.setHex(0x88b498);
      hemiLight.groundColor.setHex(0x1b2618);
      hemiLight.intensity = 0.95;
      break;
  }
}

export function buildMapEnvironment(map: MapDef): MapEnvironment {
  const group = new THREE.Group();
  const swayProps: MapEnvironment['swayProps'] = [];
  const flames: MapEnvironment['flames'] = [];
  const portals: THREE.Object3D[] = [];
  const npcRunes: THREE.Object3D[] = [];
  const godRays: THREE.Mesh[] = [];

  const w3 = map.width * WORLD_SCALE;
  const h3 = map.height * WORLD_SCALE;

  // 1. Main Procedural PBR Terrain Plane
  const groundTex = getBiomeGroundTextures(map.biome);
  const groundMat = new THREE.MeshStandardMaterial({
    map: groundTex.map,
    bumpMap: groundTex.bumpMap,
    bumpScale: map.biome === 'atlans_sea' ? 0.24 : 0.16,
    roughness: map.biome === 'snow_village' ? 0.62 : map.biome === 'atlans_sea' ? 0.72 : 0.86,
    metalness: map.biome === 'icarus_sky' ? 0.22 : 0.06,
  });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(w3, h3, 1, 1), groundMat);
  ground.rotation.x = -Math.PI * 0.5;
  // In Chaos Castle, drop the base terrain deep into the glowing magma abyss so the collapsing platform floats!
  ground.position.set(w3 * 0.5, map.biome === 'chaos_castle' ? -7.5 : 0, h3 * 0.5);
  ground.receiveShadow = true;
  group.add(ground);

  // 2. Ornate Stone Safe-Zone Plaza + Gothic Battlement Pillars & Flickering Torches
  const szX = map.safeZone.x * WORLD_SCALE;
  const szZ = map.safeZone.y * WORLD_SCALE;
  const szR = map.safeZone.radius * WORLD_SCALE;

  const stoneTex = getStoneWallTextures();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex.map,
    bumpMap: stoneTex.bumpMap,
    bumpScale: 0.12,
    roughness: 0.82,
    metalness: 0.12,
    color:
      map.biome === 'atlans_sea'
        ? 0x3b8ca8
        : map.biome === 'icarus_sky'
          ? 0xe2e8f0
          : map.biome === 'blood_castle'
            ? 0x786066
            : map.biome === 'devil_square'
              ? 0x584966
              : 0x9ca3af,
  });
  const trimGoldMat = new THREE.MeshStandardMaterial({
    color: map.biome === 'atlans_sea' ? 0x38bdf8 : map.biome === 'devil_square' ? 0xc084fc : 0xd4af37,
    metalness: 0.82,
    roughness: 0.25,
  });

  const pillarGeo = new THREE.CylinderGeometry(0.32, 0.38, 2.6, 8);
  const capGeo = new THREE.BoxGeometry(0.86, 0.24, 0.86);
  const glowTex = getGlowSpriteTexture();

  if (szR > 0.5) {
    const plaza = new THREE.Mesh(
      new THREE.CircleGeometry(szR * 1.05, 48),
      new THREE.MeshStandardMaterial({
        map: getPlazaTexture(),
        transparent: true,
        roughness: 0.78,
        metalness: 0.14,
        color: map.biome === 'atlans_sea' ? 0x5ec6e6 : map.biome === 'snow_village' ? 0xcbe4f5 : 0xd6cfc7,
      })
    );
    plaza.rotation.x = -Math.PI * 0.5;
    plaza.position.set(szX, 0.025, szZ);
    plaza.receiveShadow = true;
    group.add(plaza);

    // Fortress ring pillars + warm burning torches around safe zone perimeter
    if (map.biome !== 'blood_castle') {
      for (let i = 0; i < 8; i++) {
        // Leave south & east gateways wide open
        if (i === 2 || i === 0) continue;
        const a = (i / 8) * Math.PI * 2;
        const px = szX + Math.cos(a) * (szR * 0.96);
        const pz = szZ + Math.sin(a) * (szR * 0.96);

        const pMesh = new THREE.Mesh(pillarGeo, stoneMat);
        pMesh.position.set(px, 1.3, pz);
        pMesh.castShadow = true;
        pMesh.receiveShadow = true;
        group.add(pMesh);

        const cap = new THREE.Mesh(capGeo, trimGoldMat);
        cap.position.set(px, 2.68, pz);
        group.add(cap);

        // Torch flame sprite atop pillar (+ real point lights on 2 key pillars for mobile perf!)
        const flameColor = map.biome === 'atlans_sea' ? 0x38bdf8 : map.biome === 'lost_tower' ? 0xf43f5e : 0xff922b;
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: flameColor,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
          })
        );
        sp.position.set(px, 3.05, pz);
        sp.scale.set(1.15, 1.45, 1);
        group.add(sp);

        let ptLight: THREE.PointLight | undefined;
        if (i === 1 || i === 5) {
          ptLight = new THREE.PointLight(flameColor, 4.2, 16, 1.6);
          ptLight.position.set(px, 3.2, pz);
          group.add(ptLight);
        }
        flames.push({ sprite: sp, light: ptLight, phase: i * 1.3 });
      }
    }
  }

  // 2.5. Dedicated Phase 3 3D Architecture: Blood Castle Bridge & Sanctuary / Devil Square Demon Altar!
  if (map.biome === 'blood_castle') {
    const bridgeCenterX = 600 * WORLD_SCALE;
    const bridgeLen = 1380 * WORLD_SCALE;
    const bridgeWidth = 320 * WORLD_SCALE;

    // Crimson abyss glowing magma rivers flanking the Blood Bridge
    const abyssMat = new THREE.MeshBasicMaterial({
      color: 0x991b1b,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (const side of [-1, 1]) {
      const abyss = new THREE.Mesh(new THREE.PlaneGeometry(18, bridgeLen + 14), abyssMat);
      abyss.rotation.x = -Math.PI * 0.5;
      abyss.position.set(bridgeCenterX + side * (bridgeWidth * 0.5 + 9.2), 0.015, 980 * WORLD_SCALE);
      group.add(abyss);
    }

    // Elevated Gothic Bridge Parapets & Glowing Blood-Stone Carpet along center bridge
    const carpet = new THREE.Mesh(
      new THREE.PlaneGeometry(bridgeWidth * 0.36, bridgeLen),
      new THREE.MeshStandardMaterial({
        color: 0x7f1d1d,
        emissive: 0x450a0a,
        emissiveIntensity: 0.45,
        roughness: 0.65,
      })
    );
    carpet.rotation.x = -Math.PI * 0.5;
    carpet.position.set(bridgeCenterX, 0.03, 980 * WORLD_SCALE);
    group.add(carpet);

    // Side stone bridge parapet walls
    const wallGeo = new THREE.BoxGeometry(0.65, 1.1, bridgeLen);
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(wallGeo, stoneMat);
      wall.position.set(bridgeCenterX + side * (bridgeWidth * 0.5 + 0.35), 0.55, 980 * WORLD_SCALE);
      wall.castShadow = true;
      wall.receiveShadow = true;
      group.add(wall);
    }

    // North Crystal Sanctuary Dais at (600, 420)
    const dais = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 4.4, 0.45, 8),
      stoneMat
    );
    dais.position.set(600 * WORLD_SCALE, 0.22, 420 * WORLD_SCALE);
    dais.receiveShadow = true;
    group.add(dais);

    const sanctRune = new THREE.Mesh(
      new THREE.PlaneGeometry(7.6, 7.6),
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sanctRune.rotation.x = -Math.PI * 0.5;
    sanctRune.position.set(600 * WORLD_SCALE, 0.48, 420 * WORLD_SCALE);
    group.add(sanctRune);
    npcRunes.push(sanctRune);
  } else if (map.biome === 'devil_square') {
    const cx = 700 * WORLD_SCALE;
    const cz = 700 * WORLD_SCALE;

    // Octagonal Demonic Arena Floor Border Ring
    const arenaRing = new THREE.Mesh(
      new THREE.RingGeometry(15.2, 16.8, 8),
      new THREE.MeshStandardMaterial({
        color: 0x7e22ce,
        emissive: 0x581c87,
        emissiveIntensity: 0.65,
        roughness: 0.4,
      })
    );
    arenaRing.rotation.x = -Math.PI * 0.5;
    arenaRing.position.set(cx, 0.04, cz);
    group.add(arenaRing);

    // Central 3D Demon Altar (惡魔祭壇) with tiered obsidian base & levitating crystal!
    const altarBase = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.8, 0.55, 8), stoneMat);
    altarBase.position.set(cx, 0.27, cz);
    altarBase.receiveShadow = true;
    group.add(altarBase);

    const altarRune = new THREE.Mesh(
      new THREE.PlaneGeometry(11.5, 11.5),
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: 0xef4444,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    altarRune.rotation.x = -Math.PI * 0.5;
    altarRune.position.set(cx, 0.06, cz);
    group.add(altarRune);
    npcRunes.push(altarRune);

    const altarCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0xef4444,
        emissiveIntensity: 1.4,
        roughness: 0.15,
        metalness: 0.6,
      })
    );
    altarCore.position.set(cx, 2.15, cz);
    group.add(altarCore);
    swayProps.push({ obj: altarCore, phase: 0.5, amp: 0.25 });

    const altarLight = new THREE.PointLight(0xf43f5e, 6.0, 22, 1.5);
    altarLight.position.set(cx, 3.2, cz);
    group.add(altarLight);
  }

  // 2.6. Phase 4 Dedicated 3D Arenas: Chaos Castle (Collapsing Platform Rings) & Illusion Temple (3v3 Dual Altars + Relic)
  let chaosRings: ChaosRingVisual[] | undefined;
  let chaosSafeRing: THREE.Mesh | undefined;
  let templeRelicGroup: THREE.Group | undefined;

  if (map.biome === 'chaos_castle') {
    const cx = CHAOS_CASTLE_CENTER_X * WORLD_SCALE;
    const cz = CHAOS_CASTLE_CENTER_Y * WORLD_SCALE;
    chaosRings = [];

    // Glowing magma abyss mist below the high platform
    const abyssGlow = new THREE.Mesh(
      new THREE.CircleGeometry(28, 32),
      new THREE.MeshBasicMaterial({
        color: 0x991b1b,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    abyssGlow.rotation.x = -Math.PI * 0.5;
    abyssGlow.position.set(cx, -6.2, cz);
    group.add(abyssGlow);

    // Core permanent stone sanctuary (innermost circle, radius 185)
    const coreR = CHAOS_CASTLE_RING_RADII[3] * WORLD_SCALE;
    const coreSlab = new THREE.Mesh(
      new THREE.CylinderGeometry(coreR, coreR * 0.94, 1.4, 16),
      stoneMat
    );
    coreSlab.position.set(cx, -0.7, cz);
    coreSlab.receiveShadow = true;
    group.add(coreSlab);

    const coreRune = new THREE.Mesh(
      new THREE.PlaneGeometry(coreR * 1.7, coreR * 1.7),
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: 0xf97316,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    coreRune.rotation.x = -Math.PI * 0.5;
    coreRune.position.set(cx, 0.04, cz);
    group.add(coreRune);
    npcRunes.push(coreRune);

    // 3 Collapsing Outer Stone Rings (Ring 0: 380..480, Ring 1: 280..380, Ring 2: 185..280)
    const ringBounds: Array<[number, number, 0 | 1 | 2]> = [
      [CHAOS_CASTLE_RING_RADII[1] * WORLD_SCALE, CHAOS_CASTLE_RING_RADII[0] * WORLD_SCALE, 0],
      [CHAOS_CASTLE_RING_RADII[2] * WORLD_SCALE, CHAOS_CASTLE_RING_RADII[1] * WORLD_SCALE, 1],
      [CHAOS_CASTLE_RING_RADII[3] * WORLD_SCALE, CHAOS_CASTLE_RING_RADII[2] * WORLD_SCALE, 2],
    ];

    for (const [innerR, outerR, ringIdx] of ringBounds) {
      const rGroup = new THREE.Group();
      rGroup.position.set(cx, 0, cz);
      const rMat = new THREE.MeshStandardMaterial({
        map: stoneTex.map,
        bumpMap: stoneTex.bumpMap,
        bumpScale: 0.14,
        color: ringIdx === 0 ? 0x6b4f56 : ringIdx === 1 ? 0x7b5d64 : 0x8a6d74,
        roughness: 0.78,
        metalness: 0.18,
        emissive: new THREE.Color(0x000000),
        emissiveIntensity: 0,
      });

      const segCount = 12;
      const midR = (innerR + outerR) * 0.5;
      const radialThick = outerR - innerR - 0.12;
      const arcChord = (2 * Math.PI * midR) / segCount - 0.16;
      const blockGeo = new THREE.BoxGeometry(arcChord, 1.05, radialThick);
      const segments: Array<{ mesh: THREE.Mesh; baseAngle: number }> = [];

      for (let s = 0; s < segCount; s++) {
        const a = (s / segCount) * Math.PI * 2;
        const block = new THREE.Mesh(blockGeo, rMat);
        block.position.set(Math.cos(a) * midR, -0.52, Math.sin(a) * midR);
        block.rotation.y = -a + Math.PI * 0.5;
        block.receiveShadow = true;
        block.castShadow = true;
        rGroup.add(block);
        segments.push({ mesh: block, baseAngle: a });
      }

      group.add(rGroup);
      chaosRings.push({ ringIndex: ringIdx, group: rGroup, segments, material: rMat });
    }

    // Dynamic glowing perimeter ring showing current safe platform radius!
    chaosSafeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.96, 1.02, 48),
      new THREE.MeshBasicMaterial({
        color: 0xf97316,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    chaosSafeRing.rotation.x = -Math.PI * 0.5;
    chaosSafeRing.position.set(cx, 0.08, cz);
    chaosSafeRing.scale.setScalar(CHAOS_CASTLE_RING_RADII[0] * WORLD_SCALE);
    group.add(chaosSafeRing);

    const ccLight = new THREE.PointLight(0xf97316, 5.5, 28, 1.4);
    ccLight.position.set(cx, 6.5, cz);
    group.add(ccLight);
  } else if (map.biome === 'illusion_temple') {
    const midX = RELIC_PEDESTAL_POS.x * WORLD_SCALE;
    const midZ = RELIC_PEDESTAL_POS.y * WORLD_SCALE;

    // Luminous Center Divider Line + Territory Floor Tints (Blue West vs Red East)
    const blueTint = new THREE.Mesh(
      new THREE.PlaneGeometry(w3 * 0.48, h3 * 0.86),
      new THREE.MeshBasicMaterial({
        color: 0x0284c7,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      })
    );
    blueTint.rotation.x = -Math.PI * 0.5;
    blueTint.position.set(w3 * 0.25, 0.02, midZ);
    group.add(blueTint);

    const redTint = new THREE.Mesh(
      new THREE.PlaneGeometry(w3 * 0.48, h3 * 0.86),
      new THREE.MeshBasicMaterial({
        color: 0xdc2626,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      })
    );
    redTint.rotation.x = -Math.PI * 0.5;
    redTint.position.set(w3 * 0.75, 0.02, midZ);
    group.add(redTint);

    const divider = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, h3 * 0.88),
      new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    divider.rotation.x = -Math.PI * 0.5;
    divider.position.set(midX, 0.03, midZ);
    group.add(divider);

    // Helper to build Blue & Red Faction Altars
    const buildFactionAltar = (ax: number, az: number, hexColor: number) => {
      const dais = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 3.3, 0.45, 8), stoneMat);
      dais.position.set(ax, 0.22, az);
      dais.receiveShadow = true;
      group.add(dais);

      const obelisk = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95, 0),
        new THREE.MeshStandardMaterial({
          color: hexColor,
          emissive: hexColor,
          emissiveIntensity: 1.25,
          roughness: 0.2,
          metalness: 0.6,
        })
      );
      obelisk.scale.set(0.85, 1.8, 0.85);
      obelisk.position.set(ax, 2.35, az);
      group.add(obelisk);
      swayProps.push({ obj: obelisk, phase: ax, amp: 0.14 });

      const rune = new THREE.Mesh(
        new THREE.PlaneGeometry(7.2, 7.2),
        new THREE.MeshBasicMaterial({
          map: getRuneRingTexture(),
          color: hexColor,
          transparent: true,
          opacity: 0.78,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      rune.rotation.x = -Math.PI * 0.5;
      rune.position.set(ax, 0.06, az);
      group.add(rune);
      npcRunes.push(rune);

      const light = new THREE.PointLight(hexColor, 5.2, 18, 1.5);
      light.position.set(ax, 3.4, az);
      group.add(light);
    };

    buildFactionAltar(BLUE_ALTAR_POS.x * WORLD_SCALE, BLUE_ALTAR_POS.y * WORLD_SCALE, 0x38bdf8);
    buildFactionAltar(RED_ALTAR_POS.x * WORLD_SCALE, RED_ALTAR_POS.y * WORLD_SCALE, 0xf43f5e);

    // Center Golden Relic Pedestal
    const pedDais = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.5, 0.36, 8), trimGoldMat);
    pedDais.position.set(midX, 0.18, midZ);
    group.add(pedDais);

    const pedRune = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 6.0),
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: 0xfde047,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    pedRune.rotation.x = -Math.PI * 0.5;
    pedRune.position.set(midX, 0.05, midZ);
    group.add(pedRune);
    npcRunes.push(pedRune);

    // Dynamic 3D Sacred Relic Mesh (follows pedestal / carrier / dropped spot!)
    templeRelicGroup = new THREE.Group();
    const relicCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({
        color: 0xfef08a,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.6,
        metalness: 0.85,
        roughness: 0.12,
      })
    );
    const relicHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.055, 8, 28),
      new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const relicBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.45, 7.5, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    relicBeam.position.y = 3.2;
    templeRelicGroup.add(relicCore, relicHalo, relicBeam);
    templeRelicGroup.position.set(midX, 1.6, midZ);
    group.add(templeRelicGroup);
  }

  // 3. Atlans Dual-Layer Animated Water Caustics & Volumetric Sunbeam Shafts!
  let causticsLayer1: THREE.Mesh | undefined;
  let causticsLayer2: THREE.Mesh | undefined;
  if (map.biome === 'atlans_sea') {
    const cTex1 = getCausticsTexture();
    const cTex2 = cTex1.clone();
    cTex2.needsUpdate = true;
    cTex2.repeat.set(9, 7);

    causticsLayer1 = new THREE.Mesh(
      new THREE.PlaneGeometry(w3, h3),
      new THREE.MeshBasicMaterial({
        map: cTex1,
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    causticsLayer1.rotation.x = -Math.PI * 0.5;
    causticsLayer1.position.set(w3 * 0.5, 0.04, h3 * 0.5);
    group.add(causticsLayer1);

    causticsLayer2 = new THREE.Mesh(
      new THREE.PlaneGeometry(w3, h3),
      new THREE.MeshBasicMaterial({
        map: cTex2,
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    causticsLayer2.rotation.x = -Math.PI * 0.5;
    causticsLayer2.position.set(w3 * 0.5, 0.06, h3 * 0.5);
    group.add(causticsLayer2);

    // Diagonal Volumetric Underwater Sunbeams across key areas
    const rayGeo = new THREE.CylinderGeometry(1.1, 3.2, 18, 10, 1, true);
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.085,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const raySpots = [
      { x: szX, z: szZ },
      ...map.spots.map((s) => ({ x: s.x * WORLD_SCALE, z: s.y * WORLD_SCALE })),
    ];
    for (const rs of raySpots) {
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.position.set(rs.x - 1.5, 8.5, rs.z - 1.5);
      ray.rotation.z = -0.28;
      ray.rotation.x = 0.16;
      group.add(ray);
      godRays.push(ray);
    }
  }

  // 4. Monster Spot Subtle Territory Runes
  const runeTex = getRuneRingTexture();
  for (const spot of map.spots) {
    const ring = new THREE.Mesh(
      new THREE.PlaneGeometry(spot.radius * WORLD_SCALE * 1.6, spot.radius * WORLD_SCALE * 1.6),
      new THREE.MeshBasicMaterial({
        map: runeTex,
        color: spot.isBossSpot ? 0xf87171 : 0xfacc15,
        transparent: true,
        opacity: spot.isBossSpot ? 0.20 : 0.08,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI * 0.5;
    ring.position.set(spot.x * WORLD_SCALE, 0.03, spot.y * WORLD_SCALE);
    group.add(ring);
  }

  // 5. 3D Sculpted Obstacles / Props (Gothic Houses, Trees, Corals, Kelp, Ice Pines, Braziers, Crystals)
  const sharedMaterials = {
    stone: stoneMat,
    wood: new THREE.MeshStandardMaterial({ color: 0x452919, roughness: 0.9 }),
    foliageDark: new THREE.MeshStandardMaterial({ color: 0x1d4020, roughness: 0.85 }),
    foliageLight: new THREE.MeshStandardMaterial({ color: 0x2f632b, roughness: 0.82 }),
    pine: new THREE.MeshStandardMaterial({ color: 0x1e4e5f, roughness: 0.8 }),
    snow: new THREE.MeshStandardMaterial({ color: 0xeaf6ff, roughness: 0.55 }),
    roof: new THREE.MeshStandardMaterial({ color: 0x5c1919, roughness: 0.72, metalness: 0.15 }),
    windowGlow: new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5 }),
    rock: new THREE.MeshStandardMaterial({
      color: map.biome === 'atlans_sea' ? 0x164e63 : map.biome === 'snow_village' ? 0x64748b : 0x4b5563,
      roughness: 0.88,
      metalness: 0.1,
    }),
    crystal: new THREE.MeshStandardMaterial({
      color: map.biome === 'icarus_sky' ? 0xfde047 : 0x38bdf8,
      emissive: map.biome === 'icarus_sky' ? 0xf59e0b : 0x0284c7,
      emissiveIntensity: 0.85,
      roughness: 0.15,
      metalness: 0.4,
      transparent: true,
      opacity: 0.88,
    }),
    kelp: new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      map: getKelpBladeTexture(),
      emissive: 0x0d9488,
      emissiveIntensity: 0.28,
      roughness: 0.55,
      transparent: true,
      alphaTest: 0.15,
      side: THREE.DoubleSide,
    }),
    coralPalette: [
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.35, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xc2410c, emissiveIntensity: 0.32, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0xc084fc, emissive: 0x7e22ce, emissiveIntensity: 0.38, roughness: 0.55 }),
      new THREE.MeshStandardMaterial({ color: 0x2dd4bf, emissive: 0x0f766e, emissiveIntensity: 0.40, roughness: 0.5 }),
    ],
  };

  for (const o of map.obstacles) {
    buildProp3D(o, group, sharedMaterials, swayProps, flames, glowTex);
  }

  // 6. 3D Swirling Portals
  for (const p of map.portals) {
    const portalGrp = new THREE.Group();
    portalGrp.position.set(p.x * WORLD_SCALE, 0, p.y * WORLD_SCALE);

    const archRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.35, 0.14, 10, 28),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 1.2,
        metalness: 0.8,
        roughness: 0.2,
      })
    );
    archRing.position.y = 1.65;
    portalGrp.add(archRing);

    const vortex = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.18, 3.1, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.36,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    vortex.position.y = 1.55;
    portalGrp.add(vortex);

    const floorSigil = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({
        map: runeTex,
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    floorSigil.rotation.x = -Math.PI * 0.5;
    floorSigil.position.y = 0.05;
    portalGrp.add(floorSigil);

    group.add(portalGrp);
    portals.push(portalGrp);
  }

  // 7. 3D Articulated NPCs
  for (const npc of map.npcs) {
    const rig = createNpcRig(npc);
    rig.position.set(npc.x * WORLD_SCALE, 0, npc.y * WORLD_SCALE);
    // Face slightly toward south-east camera for welcoming pose
    rig.rotation.y = 0.4;
    group.add(rig);
    const r = rig.getObjectByName('npc_rune');
    if (r) npcRunes.push(r);
  }

  // 8. Phase 1+2 Aesthetic Upgrades (Roads, Classic MU Landmarks, Perimeter Pillars & Weather Particles)
  const visualUpgrade = buildVisualSceneUpgrades(map, stoneMat, trimGoldMat, glowTex);
  group.add(visualUpgrade.group);

  return {
    group,
    causticsLayer1,
    causticsLayer2,
    godRays,
    swayProps,
    flames,
    portals,
    npcRunes,
    chaosRings,
    chaosSafeRing,
    templeRelicGroup,
    visualUpgrade,
    dispose: () => {
      visualUpgrade.dispose();
      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
        }
      });
    },
  };
}

function buildProp3D(
  o: ObstacleDef,
  parent: THREE.Group,
  mats: {
    stone: THREE.MeshStandardMaterial;
    wood: THREE.MeshStandardMaterial;
    foliageDark: THREE.MeshStandardMaterial;
    foliageLight: THREE.MeshStandardMaterial;
    pine: THREE.MeshStandardMaterial;
    snow: THREE.MeshStandardMaterial;
    roof: THREE.MeshStandardMaterial;
    windowGlow: THREE.MeshStandardMaterial;
    rock: THREE.MeshStandardMaterial;
    crystal: THREE.MeshStandardMaterial;
    kelp: THREE.MeshStandardMaterial;
    coralPalette: THREE.MeshStandardMaterial[];
  },
  swayProps: MapEnvironment['swayProps'],
  flames: MapEnvironment['flames'],
  glowTex: THREE.CanvasTexture
): void {
  const px = o.x * WORLD_SCALE;
  const pz = o.y * WORLD_SCALE;
  const s = o.scale;
  const holder = new THREE.Group();
  holder.position.set(px, 0, pz);
  holder.rotation.y = (o.variant * 1.47) % (Math.PI * 2);

  switch (o.kind) {
    case 'house': {
      // Gothic Medieval Stone & Timber Tower House (zero flat triangles!)
      const baseW = 2.6 * s;
      const baseH = 2.4 * s;
      const walls = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseW * 0.9), mats.stone);
      walls.position.y = baseH * 0.5;
      walls.castShadow = true;
      walls.receiveShadow = true;
      holder.add(walls);

      // Steep Gothic hipped/pyramidal slate roof with spire
      const roof = new THREE.Mesh(new THREE.ConeGeometry(baseW * 0.85, 2.1 * s, 4), mats.roof);
      roof.position.y = baseH + 1.05 * s;
      roof.rotation.y = Math.PI * 0.25;
      roof.castShadow = true;
      holder.add(roof);

      // Corner stone turret
      const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.45 * s, 0.52 * s, baseH * 1.35, 8), mats.stone);
      turret.position.set(baseW * 0.45, baseH * 0.67, baseW * 0.35);
      turret.castShadow = true;
      holder.add(turret);

      const turretCap = new THREE.Mesh(new THREE.ConeGeometry(0.58 * s, 1.15 * s, 8), mats.roof);
      turretCap.position.set(baseW * 0.45, baseH * 1.35 + 0.55 * s, baseW * 0.35);
      holder.add(turretCap);

      // Glowing arched medieval windows on front & side
      for (const wx of [-0.55 * s, 0.55 * s]) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.36 * s, 0.56 * s, 0.08), mats.windowGlow);
        win.position.set(wx, baseH * 0.56, baseW * 0.46);
        holder.add(win);
      }
      break;
    }

    case 'tree': {
      // Gnarled Dark-Fantasy Oak with multi-clustered organic foliage
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * s, 0.32 * s, 1.9 * s, 7), mats.wood);
      trunk.position.y = 0.95 * s;
      trunk.castShadow = true;
      holder.add(trunk);

      const crown = new THREE.Group();
      crown.position.y = 2.0 * s;
      const puffs: Array<[number, number, number, number, boolean]> = [
        [0, 0.45, 0, 1.05, false],
        [-0.65, 0.05, 0.3, 0.78, true],
        [0.62, 0.1, -0.25, 0.82, false],
        [0.15, 0.95, 0.15, 0.72, true],
      ];
      for (const [cx, cy, cz, cr, light] of puffs) {
        const leaf = new THREE.Mesh(
          new THREE.DodecahedronGeometry(cr * s, 1),
          light ? mats.foliageLight : mats.foliageDark
        );
        leaf.position.set(cx * s, cy * s, cz * s);
        leaf.castShadow = true;
        crown.add(leaf);
      }
      holder.add(crown);
      swayProps.push({ obj: crown, phase: o.x * 0.05, amp: 0.045 });
      break;
    }

    case 'pine': {
      // Devias Snow-Draped Layered 3D Evergreen
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * s, 0.22 * s, 1.1 * s, 6), mats.wood);
      trunk.position.y = 0.55 * s;
      holder.add(trunk);
      for (let tier = 0; tier < 3; tier++) {
        const y = (1.1 + tier * 0.85) * s;
        const r = (1.15 - tier * 0.26) * s;
        const cone = new THREE.Mesh(new THREE.ConeGeometry(r, 1.35 * s, 7), mats.pine);
        cone.position.y = y;
        cone.castShadow = true;
        holder.add(cone);
        const snowCap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.72, 0.65 * s, 7), mats.snow);
        snowCap.position.y = y + 0.36 * s;
        holder.add(snowCap);
      }
      break;
    }

    case 'coral': {
      // Atlans Organic Multi-Branched Staghorn Coral Reef + Swaying Alpha-Cutout Seaweed Kelp!
      const cMat = mats.coralPalette[o.variant % mats.coralPalette.length];
      const baseRock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72 * s, 1), mats.rock);
      baseRock.scale.set(1.25, 0.5, 1.15);
      baseRock.position.y = 0.22 * s;
      holder.add(baseRock);

      for (let b = 0; b < 6; b++) {
        const a = (b / 6) * Math.PI * 2 + 0.3;
        const h = (0.65 + (b % 3) * 0.28) * s;
        const stem = new THREE.Mesh(new THREE.ConeGeometry(0.14 * s, h, 6), cMat);
        stem.position.set(Math.cos(a) * 0.34 * s, 0.28 * s + h * 0.42, Math.sin(a) * 0.34 * s);
        stem.rotation.z = -Math.cos(a) * 0.46;
        stem.rotation.x = Math.sin(a) * 0.46;
        stem.castShadow = true;
        holder.add(stem);

        // Organic forked coral tip bulb
        const bulb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14 * s, 0), cMat);
        bulb.position.set(Math.cos(a) * 0.55 * s, 0.28 * s + h * 0.82, Math.sin(a) * 0.55 * s);
        holder.add(bulb);
      }

      // Organic wavy sea kelp fronds swaying in underwater currents
      const kelpCluster = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const frond = new THREE.Mesh(new THREE.PlaneGeometry(0.72 * s, (1.9 + (k % 2) * 0.55) * s), mats.kelp);
        frond.position.set((k - 1.5) * 0.24 * s, (0.95 + (k % 2) * 0.25) * s, ((k % 2) - 0.5) * 0.28 * s);
        frond.rotation.y = k * 0.85;
        kelpCluster.add(frond);
      }
      holder.add(kelpCluster);
      swayProps.push({ obj: kelpCluster, phase: o.x * 0.04 + o.y * 0.03, amp: 0.16 });
      break;
    }

    case 'crystal': {
      // Glowing Translucent Crystal Cluster (Atlans / Devias / Icarus)
      for (let c = 0; c < 3; c++) {
        const h = (1.4 + (c === 0 ? 0.9 : 0)) * s;
        const shard = new THREE.Mesh(new THREE.ConeGeometry((0.32 - c * 0.06) * s, h, 5), mats.crystal);
        shard.position.set((c - 1) * 0.28 * s, h * 0.45, (c % 2) * 0.2 * s);
        shard.rotation.z = (c - 1) * 0.26;
        shard.castShadow = true;
        holder.add(shard);
      }
      break;
    }

    case 'brazier': {
      // Iron Gothic Brazier with flickering fire
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42 * s, 0.56 * s, 1.1 * s, 6), mats.stone);
      ped.position.y = 0.55 * s;
      ped.castShadow = true;
      holder.add(ped);
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xff6b2b,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.92,
          depthWrite: false,
        })
      );
      sp.position.y = 1.45 * s;
      sp.scale.set(1.25 * s, 1.55 * s, 1);
      holder.add(sp);
      flames.push({ sprite: sp, phase: o.x * 0.1 });
      break;
    }

    case 'pillar':
    case 'statue': {
      // Sunken / Ruined Gothic Temple Column
      const h = (2.4 + (o.variant % 2) * 0.9) * s;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32 * s, 0.40 * s, h, 8), mats.stone);
      col.position.y = h * 0.5;
      col.castShadow = true;
      col.receiveShadow = true;
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.0 * s, 0.32 * s, 1.0 * s), mats.stone);
      base.position.y = 0.16 * s;
      holder.add(col, base);
      break;
    }

    default: {
      // Craggy sculpted boulder cluster
      const r1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 * s, 1), mats.rock);
      r1.scale.set(1.2, 0.78, 1.0);
      r1.position.y = 0.42 * s;
      r1.castShadow = true;
      r1.receiveShadow = true;
      const r2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46 * s, 0), mats.rock);
      r2.position.set(0.55 * s, 0.25 * s, 0.28 * s);
      holder.add(r1, r2);
      break;
    }
  }

  parent.add(holder);
}
