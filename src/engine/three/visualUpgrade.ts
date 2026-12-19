import * as THREE from 'three';
import type { BiomeType, MapDef } from '../../types/game';
import { getRuneRingTexture } from './textures';

const WORLD_SCALE = 0.036;

export interface VisualSceneUpgrade {
  group: THREE.Group;
  weatherPoints?: THREE.Points;
  weatherMode: 'fireflies' | 'snow' | 'embers' | 'sparks' | 'feathers' | 'bubbles' | 'none';
  weatherBounds: { minX: number; maxX: number; minZ: number; maxZ: number; maxY: number };
  weatherSeeds: Float32Array;
  animatedMeshes: Array<{ obj: THREE.Object3D; kind: 'water' | 'cloud' | 'spin' | 'float'; phase: number }>;
  godRays: THREE.Mesh[];
  dispose: () => void;
}

const roadTextureCache = new Map<string, THREE.CanvasTexture>();

function hash2(n: number, seed: number): number {
  let x = Math.imul(n, 374761393) + Math.imul(seed, 668265263);
  x = (x ^ (x >>> 13)) >>> 0;
  x = Math.imul(x, 1274126177) >>> 0;
  return ((x ^ (x >>> 16)) >>> 0) / 0xffffffff;
}

function getCobbleRoadTexture(biome: BiomeType): THREE.CanvasTexture {
  const key = biome;
  const cached = roadTextureCache.get(key);
  if (cached) return cached;

  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, w, h);

  // Soft feathered road bed so edges blend seamlessly into grass/snow/stone
  const grad = ctx.createLinearGradient(0, 0, w, 0);
  const edgeCol =
    biome === 'snow_village'
      ? 'rgba(186, 214, 232, 0)'
      : biome === 'icarus_sky'
        ? 'rgba(226, 232, 240, 0)'
        : biome === 'dungeon_crypt' || biome === 'lost_tower'
          ? 'rgba(42, 34, 52, 0)'
          : 'rgba(82, 72, 58, 0)';
  const midCol =
    biome === 'snow_village'
      ? 'rgba(130, 152, 174, 0.72)'
      : biome === 'icarus_sky'
        ? 'rgba(218, 228, 244, 0.85)'
        : biome === 'dungeon_crypt' || biome === 'lost_tower'
          ? 'rgba(54, 45, 66, 0.78)'
          : 'rgba(92, 82, 68, 0.78)';

  grad.addColorStop(0, edgeCol);
  grad.addColorStop(0.18, midCol);
  grad.addColorStop(0.82, midCol);
  grad.addColorStop(1, edgeCol);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Individual weathered flagstones down the center of the path
  const seed = biome.charCodeAt(0) * 97 + 13;
  const rows = 8;
  const rowH = h / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 4;
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c;
      const sx = 34 + c * 46 + (r % 2) * 10 + (hash2(idx, seed) - 0.5) * 6;
      const sy = r * rowH + 4;
      const sw = 38 + (hash2(idx + 31, seed) - 0.5) * 8;
      const sh = rowH - 8;
      const shade = hash2(idx + 71, seed);
      if (biome === 'icarus_sky') {
        ctx.fillStyle = `rgba(${220 + Math.round(shade * 30)}, ${228 + Math.round(shade * 22)}, ${245}, 0.88)`;
      } else if (biome === 'snow_village') {
        ctx.fillStyle = `rgba(${145 + Math.round(shade * 45)}, ${168 + Math.round(shade * 40)}, ${192 + Math.round(shade * 30)}, 0.78)`;
      } else if (biome === 'dungeon_crypt' || biome === 'lost_tower') {
        ctx.fillStyle = `rgba(${68 + Math.round(shade * 26)}, ${58 + Math.round(shade * 22)}, ${82 + Math.round(shade * 28)}, 0.82)`;
      } else {
        ctx.fillStyle = `rgba(${108 + Math.round(shade * 34)}, ${98 + Math.round(shade * 30)}, ${82 + Math.round(shade * 26)}, 0.84)`;
      }
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(12, 14, 20, 0.38)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  roadTextureCache.set(key, tex);
  return tex;
}

/**
 * Generates a lightweight PMREM Image-Based Lighting (IBL) environment texture per biome.
 * Gives high-metalness MU armor, weapons, gold trims, and gems authentic gleaming reflections!
 */
export function createBiomeEnvironmentMap(
  renderer: THREE.WebGLRenderer,
  pmremGen: THREE.PMREMGenerator,
  biome: BiomeType
): THREE.WebGLRenderTarget {
  const envScene = new THREE.Scene();

  const palette: Record<
    BiomeType,
    { sky: number; horizon: number; ground: number; key: number; accent: number }
  > = {
    grass_fortress: { sky: 0x3b596a, horizon: 0xd99b52, ground: 0x1a2618, key: 0xffe4b5, accent: 0x60a5fa },
    snow_village: { sky: 0x7dd3fc, horizon: 0xe0f2fe, ground: 0x334155, key: 0xf8fafc, accent: 0x38bdf8 },
    dungeon_crypt: { sky: 0x2e1065, horizon: 0x581c87, ground: 0x110c18, key: 0xc4b5fd, accent: 0x22c55e },
    atlans_sea: { sky: 0x0e7490, horizon: 0x22d3ee, ground: 0x041d2e, key: 0x67e8f9, accent: 0x38bdf8 },
    lost_tower: { sky: 0x3b0764, horizon: 0x9f1239, ground: 0x160b18, key: 0xfda4af, accent: 0xc084fc },
    icarus_sky: { sky: 0x1d4ed8, horizon: 0xfef08a, ground: 0x1e3a8a, key: 0xfef9c3, accent: 0x7dd3fc },
    blood_castle: { sky: 0x4c0519, horizon: 0xe11d48, ground: 0x1c060a, key: 0xfda4af, accent: 0xf97316 },
    devil_square: { sky: 0x3b0764, horizon: 0x9333ea, ground: 0x12061c, key: 0xe9d5ff, accent: 0xf43f5e },
    chaos_castle: { sky: 0x450a0a, horizon: 0xea580c, ground: 0x1a070b, key: 0xfdba74, accent: 0xef4444 },
    illusion_temple: { sky: 0x0c4a6e, horizon: 0x38bdf8, ground: 0x081529, key: 0xe0f2fe, accent: 0xf43f5e },
  };
  const pal = palette[biome] ?? palette.grass_fortress;

  // Dome shell with top sky & bottom ground bounce
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(18, 16, 12),
    new THREE.MeshBasicMaterial({ color: pal.sky, side: THREE.BackSide })
  );
  envScene.add(skyDome);

  const groundPlane = new THREE.Mesh(
    new THREE.CircleGeometry(18, 16),
    new THREE.MeshBasicMaterial({ color: pal.ground, side: THREE.DoubleSide })
  );
  groundPlane.rotation.x = -Math.PI * 0.5;
  groundPlane.position.y = -4;
  envScene.add(groundPlane);

  // Key & Rim light studio panels so metallic armor catches crisp specular highlights!
  const keyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: pal.key, side: THREE.DoubleSide })
  );
  keyPanel.position.set(8, 9, 7);
  keyPanel.lookAt(0, 0, 0);
  envScene.add(keyPanel);

  const rimPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 5),
    new THREE.MeshBasicMaterial({ color: pal.accent, side: THREE.DoubleSide })
  );
  rimPanel.position.set(-9, 6, -8);
  rimPanel.lookAt(0, 0, 0);
  envScene.add(rimPanel);

  const horizonBand = new THREE.Mesh(
    new THREE.CylinderGeometry(15, 15, 3.2, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: pal.horizon, side: THREE.BackSide })
  );
  horizonBand.position.y = 0.5;
  envScene.add(horizonBand);

  const rt = pmremGen.fromScene(envScene, 0.04);

  // Clean up temporary studio meshes immediately
  envScene.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry.dispose();
      (obj.material as THREE.Material).dispose();
    }
  });
  void renderer;
  return rt;
}

/**
 * Builds Phase 1 + Phase 2 3D visual upgrades:
 * - Scenic cobblestone / marble pathways from safe zone to spots & portals
 * - Perimeter boundary monoliths
 * - Signature classic MU landmarks (Lorencia Fountain, Devias Ice Arch, Icarus Cloud Sea,
 *   Lost Tower Lava Cracks, Devil Square Summoning Obelisks, Blood Castle Bridge Braziers)
 * - Biome-specific GPU atmospheric weather particles (snow, fireflies, embers, feathers, bubbles)
 */
export function buildVisualSceneUpgrades(
  map: MapDef,
  stoneMat: THREE.MeshStandardMaterial,
  trimGoldMat: THREE.MeshStandardMaterial,
  glowTex: THREE.CanvasTexture
): VisualSceneUpgrade {
  const group = new THREE.Group();
  const animatedMeshes: VisualSceneUpgrade['animatedMeshes'] = [];
  const godRays: THREE.Mesh[] = [];

  const w3 = map.width * WORLD_SCALE;
  const h3 = map.height * WORLD_SCALE;
  const szX = map.safeZone.x * WORLD_SCALE;
  const szZ = map.safeZone.y * WORLD_SCALE;
  const szR = map.safeZone.radius * WORLD_SCALE;

  const isOpenWorld =
    map.biome === 'grass_fortress' ||
    map.biome === 'snow_village' ||
    map.biome === 'dungeon_crypt' ||
    map.biome === 'lost_tower' ||
    map.biome === 'icarus_sky';

  // 1. Scenic Roads connecting Safe Zone -> Hunting Spots & Portals
  if (isOpenWorld && szR > 0.5) {
    const baseRoadTex = getCobbleRoadTexture(map.biome);
    const roadTargets: Array<{ x: number; z: number }> = [
      ...map.spots.map((s) => ({ x: s.x * WORLD_SCALE, z: s.y * WORLD_SCALE })),
      ...map.portals.map((p) => ({ x: p.x * WORLD_SCALE, z: p.y * WORLD_SCALE })),
    ];

    for (const target of roadTargets) {
      const dx = target.x - szX;
      const dz = target.z - szZ;
      const dist = Math.hypot(dx, dz);
      if (dist < szR + 2.5) continue;

      const roadLen = Math.max(2, dist - szR * 0.82 - 1.4);
      const midDist = szR * 0.82 + roadLen * 0.5;
      const ux = dx / dist;
      const uz = dz / dist;

      const tex = baseRoadTex.clone();
      tex.repeat.set(1, Math.max(1, Math.round(roadLen / 3.4)));
      tex.needsUpdate = true;

      const roadMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.35, roadLen),
        new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          opacity: map.biome === 'icarus_sky' ? 0.92 : 0.84,
          roughness: map.biome === 'icarus_sky' ? 0.42 : 0.86,
          metalness: map.biome === 'icarus_sky' ? 0.25 : 0.08,
          depthWrite: false,
        })
      );
      roadMesh.rotation.x = -Math.PI * 0.5;
      roadMesh.rotation.z = -Math.atan2(dx, dz);
      roadMesh.position.set(szX + ux * midDist, 0.022, szZ + uz * midDist);
      roadMesh.receiveShadow = true;
      group.add(roadMesh);
    }

    // Perimeter Boundary Monoliths so edges feel framed instead of abruptly ending
    const edgeStep = 14;
    const edgePillarGeo = new THREE.CylinderGeometry(0.42, 0.58, 3.6, 6);
    for (let x = 3; x <= w3 - 3; x += edgeStep) {
      for (const z of [1.6, h3 - 1.6]) {
        const m = new THREE.Mesh(edgePillarGeo, stoneMat);
        m.position.set(x, 1.8, z);
        group.add(m);
      }
    }
    for (let z = edgeStep; z <= h3 - edgeStep; z += edgeStep) {
      for (const x of [1.6, w3 - 1.6]) {
        const m = new THREE.Mesh(edgePillarGeo, stoneMat);
        m.position.set(x, 1.8, z);
        group.add(m);
      }
    }
  }

  // 2. Signature Classic MU Landmarks per Biome
  if (map.biome === 'grass_fortress') {
    // Lorencia Central Safe-Zone Fountain (offset slightly north of spawn so player doesn't spawn inside it)
    const fx = szX;
    const fz = szZ - szR * 0.34;
    const fountain = new THREE.Group();
    fountain.position.set(fx, 0, fz);

    const outerBasin = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.35, 0.55, 10), stoneMat);
    outerBasin.position.y = 0.28;
    outerBasin.castShadow = true;
    outerBasin.receiveShadow = true;
    fountain.add(outerBasin);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.14, 8, 20), trimGoldMat);
    rim.rotation.x = Math.PI * 0.5;
    rim.position.y = 0.56;
    fountain.add(rim);

    const waterDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.9, 20),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.42,
        roughness: 0.12,
        metalness: 0.55,
      })
    );
    waterDisc.rotation.x = -Math.PI * 0.5;
    waterDisc.position.y = 0.52;
    fountain.add(waterDisc);
    animatedMeshes.push({ obj: waterDisc, kind: 'water', phase: 0 });

    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 2.1, 8), stoneMat);
    spire.position.y = 1.25;
    spire.castShadow = true;
    fountain.add(spire);

    const topBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.32, 0.36, 10), trimGoldMat);
    topBowl.position.y = 2.25;
    fountain.add(topBowl);

    const spout = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0x7dd3fc,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      })
    );
    spout.position.y = 2.75;
    spout.scale.set(1.4, 1.8, 1);
    fountain.add(spout);
    animatedMeshes.push({ obj: spout, kind: 'float', phase: 1.2 });

    group.add(fountain);

    // Golden Twilight Diagonal Sunbeams over Lorencia Plaza
    const rayGeo = new THREE.CylinderGeometry(0.9, 2.8, 18, 10, 1, true);
    const rayMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (const offset of [
      { ox: -3.5, oz: -2.0 },
      { ox: 4.5, oz: 3.0 },
    ]) {
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.position.set(szX + offset.ox, 8.5, szZ + offset.oz);
      ray.rotation.z = -0.32;
      ray.rotation.x = 0.18;
      group.add(ray);
      godRays.push(ray);
    }
  } else if (map.biome === 'snow_village') {
    // Devias Ice Crystal Archway + Frozen Shimmering Pond
    const iceMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.1,
      metalness: 0.45,
      transparent: true,
      opacity: 0.86,
    });
    const pond = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), iceMat);
    pond.rotation.x = -Math.PI * 0.5;
    pond.position.set(szX + szR * 0.35, 0.032, szZ - szR * 0.32);
    group.add(pond);

    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.28, 8, 20, Math.PI), iceMat);
    arch.position.set(szX, 0.4, szZ + szR * 0.96);
    group.add(arch);
  } else if (map.biome === 'dungeon_crypt' || map.biome === 'lost_tower') {
    // Glowing Lava / Soul-Fire Cracks across floor
    const crackColor = map.biome === 'lost_tower' ? 0xf43f5e : 0x22c55e;
    const crackMat = new THREE.MeshBasicMaterial({
      color: crackColor,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    for (let i = 0; i < 10; i++) {
      const len = 3.5 + hash2(i, 41) * 6.5;
      const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.24, len), crackMat);
      crack.rotation.x = -Math.PI * 0.5;
      crack.rotation.z = hash2(i, 42) * Math.PI;
      crack.position.set(
        4 + hash2(i, 43) * (w3 - 8),
        0.035,
        4 + hash2(i, 44) * (h3 - 8)
      );
      group.add(crack);
    }
  } else if (map.biome === 'icarus_sky') {
    // Layered Drifting Cloud Sea beneath Icarus + Hovering Golden Halo Ring
    for (let layer = 0; layer < 2; layer++) {
      const cloudMat = new THREE.MeshBasicMaterial({
        color: layer === 0 ? 0xbae6fd : 0xe0f2fe,
        transparent: true,
        opacity: layer === 0 ? 0.14 : 0.09,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const cloud = new THREE.Mesh(new THREE.PlaneGeometry(w3 * 1.2, h3 * 1.2), cloudMat);
      cloud.rotation.x = -Math.PI * 0.5;
      cloud.position.set(w3 * 0.5, -1.6 - layer * 1.4, h3 * 0.5);
      group.add(cloud);
      animatedMeshes.push({ obj: cloud, kind: 'cloud', phase: layer * 2.1 });
    }

    const skyHalo = new THREE.Mesh(
      new THREE.TorusGeometry(szR * 0.92, 0.12, 8, 36),
      new THREE.MeshStandardMaterial({
        color: 0xfde047,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.9,
        metalness: 0.88,
        roughness: 0.18,
      })
    );
    skyHalo.rotation.x = Math.PI * 0.5;
    skyHalo.position.set(szX, 3.8, szZ);
    group.add(skyHalo);
    animatedMeshes.push({ obj: skyHalo, kind: 'spin', phase: 0 });
  } else if (map.biome === 'devil_square') {
    // 4 Corner Obsidian Summoning Obelisks + Glowing Violet-Crimson Sigils
    const runeTex = getRuneRingTexture();
    const obMat = new THREE.MeshStandardMaterial({
      color: 0x2e1065,
      emissive: 0x9333ea,
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.6,
    });
    const corners = [
      { x: w3 * 0.22, z: h3 * 0.24 },
      { x: w3 * 0.78, z: h3 * 0.24 },
      { x: w3 * 0.22, z: h3 * 0.76 },
      { x: w3 * 0.78, z: h3 * 0.76 },
    ];
    for (let i = 0; i < corners.length; i++) {
      const c = corners[i];
      const ob = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), obMat);
      ob.scale.set(0.8, 2.4, 0.8);
      ob.position.set(c.x, 2.3, c.z);
      group.add(ob);
      animatedMeshes.push({ obj: ob, kind: 'float', phase: i * 1.5 });

      const sigil = new THREE.Mesh(
        new THREE.PlaneGeometry(4.4, 4.4),
        new THREE.MeshBasicMaterial({
          map: runeTex,
          color: 0xc084fc,
          transparent: true,
          opacity: 0.5,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sigil.rotation.x = -Math.PI * 0.5;
      sigil.position.set(c.x, 0.04, c.z);
      group.add(sigil);
      animatedMeshes.push({ obj: sigil, kind: 'spin', phase: i });
    }
  } else if (map.biome === 'blood_castle') {
    // Crimson Bridge Braziers flanking the Blood Castle Bridge
    const brazierMat = new THREE.MeshStandardMaterial({
      color: 0x450a0a,
      emissive: 0xe11d48,
      emissiveIntensity: 0.65,
      metalness: 0.7,
      roughness: 0.35,
    });
    for (let step = 0; step < 5; step++) {
      const bx = w3 * (0.26 + step * 0.12);
      for (const bz of [h3 * 0.36, h3 * 0.64]) {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 1.35, 8), brazierMat);
        bowl.position.set(bx, 0.68, bz);
        group.add(bowl);

        const flame = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xfb7185,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.88,
            depthWrite: false,
          })
        );
        flame.position.set(bx, 1.75, bz);
        flame.scale.set(1.25, 1.65, 1);
        group.add(flame);
        animatedMeshes.push({ obj: flame, kind: 'float', phase: step + bz });
      }
    }
  }

  // 3. Biome Atmospheric Weather Particle System (GPU THREE.Points)
  let weatherMode: VisualSceneUpgrade['weatherMode'] = 'none';
  let pColor = 0xffffff;
  let pSize = 0.28;
  let pOpacity = 0.75;
  let pCount = 220;

  switch (map.biome) {
    case 'grass_fortress':
      weatherMode = 'fireflies';
      pColor = 0xfef08a;
      pSize = 0.24;
      pOpacity = 0.72;
      pCount = 170;
      break;
    case 'snow_village':
      weatherMode = 'snow';
      pColor = 0xf0f9ff;
      pSize = 0.26;
      pOpacity = 0.86;
      pCount = 260;
      break;
    case 'dungeon_crypt':
      weatherMode = 'embers';
      pColor = 0x4ade80;
      pSize = 0.22;
      pOpacity = 0.65;
      pCount = 160;
      break;
    case 'lost_tower':
    case 'blood_castle':
    case 'chaos_castle':
      weatherMode = 'embers';
      pColor = 0xfb923c;
      pSize = 0.26;
      pOpacity = 0.82;
      pCount = 220;
      break;
    case 'devil_square':
      weatherMode = 'sparks';
      pColor = 0xd8b4fe;
      pSize = 0.28;
      pOpacity = 0.8;
      pCount = 210;
      break;
    case 'icarus_sky':
      weatherMode = 'feathers';
      pColor = 0xfef9c3;
      pSize = 0.3;
      pOpacity = 0.78;
      pCount = 190;
      break;
    case 'atlans_sea':
      weatherMode = 'bubbles';
      pColor = 0x7dd3fc;
      pSize = 0.22;
      pOpacity = 0.62;
      pCount = 180;
      break;
    default:
      weatherMode = 'sparks';
      pColor = 0x38bdf8;
      pSize = 0.22;
      pOpacity = 0.65;
      pCount = 150;
      break;
  }

  const weatherBounds = { minX: 0, maxX: w3, minZ: 0, maxZ: h3, maxY: 11 };
  const positions = new Float32Array(pCount * 3);
  const weatherSeeds = new Float32Array(pCount * 3);

  for (let i = 0; i < pCount; i++) {
    positions[i * 3] = hash2(i, 101) * w3;
    positions[i * 3 + 1] = 0.4 + hash2(i, 102) * weatherBounds.maxY;
    positions[i * 3 + 2] = hash2(i, 103) * h3;
    weatherSeeds[i * 3] = hash2(i, 104) * Math.PI * 2;
    weatherSeeds[i * 3 + 1] = 0.6 + hash2(i, 105) * 1.1;
    weatherSeeds[i * 3 + 2] = 0.4 + hash2(i, 106) * 0.9;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    map: glowTex,
    color: pColor,
    size: pSize,
    transparent: true,
    opacity: pOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const weatherPoints = new THREE.Points(pGeo, pMat);
  group.add(weatherPoints);

  return {
    group,
    weatherPoints,
    weatherMode,
    weatherBounds,
    weatherSeeds,
    animatedMeshes,
    godRays,
    dispose: () => {
      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
        }
      });
    },
  };
}

export function updateVisualSceneUpgrades(
  upgrade: VisualSceneUpgrade,
  t: number,
  dt: number,
  enableAmbient: boolean,
  enableCaustics: boolean
): void {
  const stepDt = Math.min(0.05, Math.max(0.001, dt));

  for (let i = 0; i < upgrade.godRays.length; i++) {
    const ray = upgrade.godRays[i];
    ray.visible = enableCaustics;
    if (enableCaustics) {
      (ray.material as THREE.MeshBasicMaterial).opacity =
        0.05 + Math.sin(t * 1.1 + i * 1.7) * 0.02;
    }
  }

  for (let i = 0; i < upgrade.animatedMeshes.length; i++) {
    const am = upgrade.animatedMeshes[i];
    if (am.kind === 'spin') {
      am.obj.rotation.z = t * 0.65 + am.phase;
    } else if (am.kind === 'float') {
      am.obj.position.y += Math.sin(t * 2.8 + am.phase) * 0.004;
    } else if (am.kind === 'water') {
      const m = (am.obj as THREE.Mesh).material as THREE.MeshStandardMaterial;
      m.emissiveIntensity = 0.36 + Math.sin(t * 3.4) * 0.14;
    } else if (am.kind === 'cloud') {
      am.obj.position.x += Math.sin(t * 0.18 + am.phase) * 0.006;
    }
  }

  if (!upgrade.weatherPoints) return;
  upgrade.weatherPoints.visible = enableAmbient;
  if (!enableAmbient) return;

  const posAttr = upgrade.weatherPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
  const arr = posAttr.array as Float32Array;
  const seeds = upgrade.weatherSeeds;
  const b = upgrade.weatherBounds;
  const count = arr.length / 3;

  for (let i = 0; i < count; i++) {
    const ix = i * 3;
    const phase = seeds[ix];
    const spd = seeds[ix + 1];

    if (upgrade.weatherMode === 'snow') {
      arr[ix] += Math.sin(t * 0.9 + phase) * 0.35 * stepDt;
      arr[ix + 1] -= 1.35 * spd * stepDt;
      arr[ix + 2] += 0.42 * stepDt;
      if (arr[ix + 1] < 0.15) arr[ix + 1] = b.maxY;
    } else if (upgrade.weatherMode === 'embers' || upgrade.weatherMode === 'bubbles') {
      arr[ix] += Math.sin(t * 1.8 + phase) * 0.45 * stepDt;
      arr[ix + 1] += (upgrade.weatherMode === 'embers' ? 1.15 : 0.85) * spd * stepDt;
      if (arr[ix + 1] > b.maxY) arr[ix + 1] = 0.25;
    } else if (upgrade.weatherMode === 'fireflies') {
      arr[ix] += Math.cos(t * 0.8 + phase) * 0.55 * stepDt;
      arr[ix + 1] += Math.sin(t * 1.4 + phase) * 0.25 * stepDt;
      arr[ix + 2] += Math.sin(t * 0.7 + phase) * 0.55 * stepDt;
      if (arr[ix + 1] < 0.4) arr[ix + 1] = 0.4;
      if (arr[ix + 1] > 4.2) arr[ix + 1] = 4.2;
    } else {
      // feathers / arcane sparks
      arr[ix] += Math.sin(t * 1.1 + phase) * 0.5 * stepDt;
      arr[ix + 1] += Math.cos(t * 0.9 + phase) * 0.4 * stepDt;
      arr[ix + 2] += Math.cos(t * 1.0 + phase) * 0.5 * stepDt;
      if (arr[ix + 1] < 0.5) arr[ix + 1] = b.maxY * 0.8;
      if (arr[ix + 1] > b.maxY) arr[ix + 1] = 1.0;
    }

    if (arr[ix] < b.minX) arr[ix] = b.maxX;
    if (arr[ix] > b.maxX) arr[ix] = b.minX;
    if (arr[ix + 2] < b.minZ) arr[ix + 2] = b.maxZ;
    if (arr[ix + 2] > b.maxZ) arr[ix + 2] = b.minZ;
  }

  posAttr.needsUpdate = true;
}
