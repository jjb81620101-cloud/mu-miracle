import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as skeletonClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { ClassId, MonsterTemplate } from '../../types/game';

export const FALLBACK_SOLDIER_GLB_URLS: readonly string[] = [
  'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Soldier.glb',
  'https://threejs.org/examples/models/gltf/Soldier.glb',
];

export const MONSTER_ARCHETYPE_GLB_URLS = {
  heavy: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/RobotExpressive/RobotExpressive.glb',
    'https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb',
  ],
  humanoid: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Xbot.glb',
    'https://threejs.org/examples/models/gltf/Xbot.glb',
  ],
  knight: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Soldier.glb',
    'https://threejs.org/examples/models/gltf/Soldier.glb',
  ],
  prowler: [
    'https://cdn.jsdelivr.net/gh/KhronosGroup/glTF-Sample-Assets@main/Models/Fox/glTF-Binary/Fox.glb',
  ],
  beast: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Horse.glb',
    'https://threejs.org/examples/models/gltf/Horse.glb',
  ],
  winged: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Parrot.glb',
    'https://threejs.org/examples/models/gltf/Parrot.glb',
  ],
  phoenix: [
    'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/models/gltf/Stork.glb',
    'https://threejs.org/examples/models/gltf/Stork.glb',
  ],
} as const;

export type MonsterGlbArchetype = keyof typeof MONSTER_ARCHETYPE_GLB_URLS | 'static';

export interface HeroRigBones {
  rightHand: THREE.Object3D | null;
  leftHand: THREE.Object3D | null;
  spine: THREE.Object3D | null;
  head: THREE.Object3D | null;
}

export interface HeroGlbInstance {
  wrapper: THREE.Group;
  mixer: THREE.AnimationMixer;
  actions: {
    idle: THREE.AnimationAction | null;
    walk: THREE.AnimationAction | null;
    run: THREE.AnimationAction | null;
    attack: THREE.AnimationAction | null;
  };
  bones: HeroRigBones;
  materials: THREE.MeshStandardMaterial[];
  sourceUrl: string;
  isCustomLocal: boolean;
  /** World-to-bone scale compensator so MU weapons/shields/wings keep consistent size */
  boneScaleComp: number;
}

export interface MonsterGlbInstance {
  wrapper: THREE.Group;
  mixer: THREE.AnimationMixer;
  actions: {
    idle: THREE.AnimationAction | null;
    move: THREE.AnimationAction | null;
    death: THREE.AnimationAction | null;
  };
  materials: THREE.MeshStandardMaterial[];
  sourceUrl: string;
  isCustomLocal: boolean;
  isFlying: boolean;
}

interface CachedGlbTemplate {
  scene: THREE.Object3D;
  animations: THREE.AnimationClip[];
  sourceUrl: string;
  isCustomLocal: boolean;
}

const loader = new GLTFLoader();
const urlCache = new Map<string, CachedGlbTemplate | null>();
const urlInFlight = new Map<string, Promise<CachedGlbTemplate | null>>();
const classCache = new Map<ClassId, CachedGlbTemplate | null>();
const classInFlight = new Map<ClassId, Promise<CachedGlbTemplate | null>>();
const monsterCache = new Map<string, CachedGlbTemplate | null>();
const monsterInFlight = new Map<string, Promise<CachedGlbTemplate | null>>();

/**
 * Resolution order for Route A skeletal .glb hero models:
 * 1. Per-class custom local file: ./models/heroes/<classId>.glb
 * 2. Shared custom local fallback: ./models/heroes/default.glb
 * 3. Verified open-source rigged .glb CDN fallbacks (Soldier.glb)
 */
export function getHeroGlbCandidateUrls(classId: ClassId): string[] {
  return [
    `./models/heroes/${classId}.glb`,
    './models/heroes/default.glb',
    ...FALLBACK_SOLDIER_GLB_URLS,
  ];
}

/**
 * Maps each MU monster bodyStyle to an appropriate animated skeletal .glb archetype.
 * Static Blood Castle structures (bc_gate, bc_statue) stay sculptural unless a custom local .glb is provided.
 */
export function getMonsterGlbArchetype(
  bodyStyle: MonsterTemplate['bodyStyle']
): MonsterGlbArchetype {
  switch (bodyStyle) {
    case 'bc_gate':
    case 'bc_statue':
      return 'static';
    case 'phoenix':
      return 'phoenix';
    case 'dragon_bud':
    case 'drakan':
    case 'golden_dragon':
    case 'bahamut':
      return 'winged';
    case 'spider':
    case 'golden_lizard':
      return 'prowler';
    case 'bull':
    case 'hydra':
      return 'beast';
    case 'death_knight':
      return 'knight';
    case 'skeleton':
    case 'ice_queen':
    case 'valkyrie':
    case 'gorgon':
      return 'humanoid';
    case 'yeti':
    case 'ice_golem':
    case 'balrog':
    case 'kundun':
    case 'golden_goblin':
    case 'golden_titan':
    default:
      return 'heavy';
  }
}

/**
 * Resolution order for Route A skeletal .glb monster models:
 * 1. Exact monster ID local file: ./models/monsters/<id>.glb
 * 2. Monster archetype style local file: ./models/monsters/<bodyStyle>.glb (when distinct from id)
 * 3. Verified open-source rigged .glb CDN fallbacks matching the monster's archetype
 */
export function getMonsterGlbCandidateUrls(tpl: Pick<MonsterTemplate, 'id' | 'bodyStyle'>): string[] {
  const urls: string[] = [`./models/monsters/${tpl.id}.glb`];
  if (tpl.bodyStyle !== tpl.id) {
    urls.push(`./models/monsters/${tpl.bodyStyle}.glb`);
  }
  const archetype = getMonsterGlbArchetype(tpl.bodyStyle);
  if (archetype !== 'static') {
    urls.push(...MONSTER_ARCHETYPE_GLB_URLS[archetype]);
  }
  return urls;
}

/**
 * Finds standard humanoid skeletal attachment bones across Mixamo, Unity, Blender, Meshy, and Tripo rigs.
 */
export function findRigBones(root: THREE.Object3D): HeroRigBones {
  let rightHand: THREE.Object3D | null = null;
  let leftHand: THREE.Object3D | null = null;
  let spine: THREE.Object3D | null = null;
  let spineFallback: THREE.Object3D | null = null;
  let head: THREE.Object3D | null = null;

  root.traverse((obj) => {
    const name = obj.name || '';
    if (!name) return;

    if (!rightHand && /(?:RightHand|Hand_R|hand\.R|HandR|R_Hand)$/i.test(name)) {
      rightHand = obj;
    } else if (!leftHand && /(?:LeftHand|Hand_L|hand\.L|HandL|L_Hand)$/i.test(name)) {
      leftHand = obj;
    } else if (!spine && /(?:Spine2|UpperChest|Chest|spine_03)$/i.test(name)) {
      spine = obj;
    } else if (!spineFallback && /(?:Spine1|Spine|spine_02|spine_01)$/i.test(name)) {
      spineFallback = obj;
    } else if (!head && /(?:^|mixamorig|DEF-|Bip01_|ValveBiped_)Head$/i.test(name)) {
      head = obj;
    }
  });

  return {
    rightHand,
    leftHand,
    spine: spine ?? spineFallback,
    head,
  };
}

async function fetchSingleGlb(url: string): Promise<CachedGlbTemplate | null> {
  if (urlCache.has(url)) return urlCache.get(url) ?? null;
  const existing = urlInFlight.get(url);
  if (existing) return existing;

  const isCustomLocal = url.startsWith('./');
  const task = (async (): Promise<CachedGlbTemplate | null> => {
    try {
      // For local relative paths, quickly verify it is actually a binary GLB (not a Vite SPA HTML 200 fallback)
      if (isCustomLocal && typeof fetch === 'function') {
        const headRes = await fetch(url, { method: 'HEAD' });
        if (!headRes.ok) {
          urlCache.set(url, null);
          return null;
        }
        const ct = (headRes.headers.get('content-type') || '').toLowerCase();
        if (ct.includes('text/html')) {
          urlCache.set(url, null);
          return null;
        }
      }

      const gltf = await loader.loadAsync(url);
      const tpl: CachedGlbTemplate = {
        scene: gltf.scene,
        animations: gltf.animations ?? [],
        sourceUrl: url,
        isCustomLocal,
      };
      urlCache.set(url, tpl);
      return tpl;
    } catch {
      urlCache.set(url, null);
      return null;
    } finally {
      urlInFlight.delete(url);
    }
  })();

  urlInFlight.set(url, task);
  return task;
}

export async function loadHeroGlbTemplate(
  classId: ClassId
): Promise<CachedGlbTemplate | null> {
  if (classCache.has(classId)) return classCache.get(classId) ?? null;
  const inflight = classInFlight.get(classId);
  if (inflight) return inflight;

  const task = (async (): Promise<CachedGlbTemplate | null> => {
    const candidates = getHeroGlbCandidateUrls(classId);
    for (const url of candidates) {
      const tpl = await fetchSingleGlb(url);
      if (tpl) {
        classCache.set(classId, tpl);
        return tpl;
      }
    }
    classCache.set(classId, null);
    return null;
  })();

  classInFlight.set(classId, task);
  try {
    return await task;
  } finally {
    classInFlight.delete(classId);
  }
}

export async function loadMonsterGlbTemplate(
  tpl: Pick<MonsterTemplate, 'id' | 'bodyStyle'>
): Promise<CachedGlbTemplate | null> {
  const key = `${tpl.id}|${tpl.bodyStyle}`;
  if (monsterCache.has(key)) return monsterCache.get(key) ?? null;
  const inflight = monsterInFlight.get(key);
  if (inflight) return inflight;

  const task = (async (): Promise<CachedGlbTemplate | null> => {
    const candidates = getMonsterGlbCandidateUrls(tpl);
    for (const url of candidates) {
      const loaded = await fetchSingleGlb(url);
      if (loaded) {
        monsterCache.set(key, loaded);
        return loaded;
      }
    }
    monsterCache.set(key, null);
    return null;
  })();

  monsterInFlight.set(key, task);
  try {
    return await task;
  } finally {
    monsterInFlight.delete(key);
  }
}

/**
 * Instantiates an independent, rigged .glb hero clone with its own AnimationMixer,
 * normalized height (~1.92 units), cloned PBR materials for per-hero MU armor tint & glow,
 * and discovered skeletal attachment bones.
 */
export async function instantiateHeroGlb(
  classId: ClassId
): Promise<HeroGlbInstance | null> {
  const tpl = await loadHeroGlbTemplate(classId);
  if (!tpl) return null;

  const cloned = skeletonClone(tpl.scene);
  const wrapper = new THREE.Group();
  wrapper.name = `glb_hero_${classId}`;

  // Normalize scale to MU HeroRig height (~1.92 units) and ground feet at y = 0
  const rawBox = new THREE.Box3().setFromObject(cloned);
  const rawSize = new THREE.Vector3();
  rawBox.getSize(rawSize);
  const targetHeight = 1.92;
  const scaleFactor = rawSize.y > 0.05 ? targetHeight / rawSize.y : 1.0;
  cloned.scale.multiplyScalar(scaleFactor);

  // Soldier.glb faces -Z by default; flip it so it faces +Z like HeroRig
  if (/Soldier\.glb/i.test(tpl.sourceUrl)) {
    cloned.rotation.y = Math.PI;
  }

  cloned.updateMatrixWorld(true);
  const scaledBox = new THREE.Box3().setFromObject(cloned);
  cloned.position.y -= scaledBox.min.y;

  const materials: THREE.MeshStandardMaterial[] = [];
  cloned.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const nextMats = mats.map((m) => {
        const clonedMat = m.clone();
        if ((clonedMat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          materials.push(clonedMat as THREE.MeshStandardMaterial);
        }
        return clonedMat;
      });
      mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
    }
  });

  wrapper.add(cloned);
  wrapper.updateMatrixWorld(true);

  const bones = findRigBones(cloned);
  // Estimate bone-space scale compensator (Mixamo rigs often have 0.01 armature scale -> boneScaleComp ~ 100)
  let boneScaleComp = 1;
  const refBone = bones.rightHand ?? bones.spine;
  if (refBone) {
    const worldScale = new THREE.Vector3();
    refBone.getWorldScale(worldScale);
    const avg = (Math.abs(worldScale.x) + Math.abs(worldScale.y) + Math.abs(worldScale.z)) / 3;
    if (avg > 0.0001) {
      boneScaleComp = 1 / avg;
    }
  }

  const mixer = new THREE.AnimationMixer(cloned);
  const findClip = (pattern: RegExp) =>
    tpl.animations.find((c) => pattern.test(c.name)) ?? null;

  const idleClip = findClip(/idle|stand|breath/i) ?? tpl.animations[0] ?? null;
  const walkClip = findClip(/walk/i);
  const runClip = findClip(/run|sprint|jog/i) ?? walkClip ?? idleClip;
  const attackClip = findClip(/attack|slash|swing|cast|punch/i);

  const actions = {
    idle: idleClip ? mixer.clipAction(idleClip) : null,
    walk: walkClip ? mixer.clipAction(walkClip) : null,
    run: runClip ? mixer.clipAction(runClip) : null,
    attack: attackClip ? mixer.clipAction(attackClip) : null,
  };

  if (actions.idle) {
    actions.idle.play();
  }

  return {
    wrapper,
    mixer,
    actions,
    bones,
    materials,
    sourceUrl: tpl.sourceUrl,
    isCustomLocal: tpl.isCustomLocal,
    boneScaleComp,
  };
}

/**
 * Instantiates an independent, rigged .glb monster clone sized to the monster's tier/boss stature,
 * tinted with MU biome / golden / boss colors, with its own AnimationMixer.
 */
export async function instantiateMonsterGlb(
  tpl: MonsterTemplate
): Promise<MonsterGlbInstance | null> {
  const loaded = await loadMonsterGlbTemplate(tpl);
  if (!loaded) return null;

  const cloned = skeletonClone(loaded.scene);
  const wrapper = new THREE.Group();
  wrapper.name = `glb_monster_${tpl.id}`;

  const archetype = getMonsterGlbArchetype(tpl.bodyStyle);
  const isFlying = archetype === 'winged' || archetype === 'phoenix';

  let targetHeight = Math.max(1.25, Math.min(2.35, tpl.radius * 0.095));
  if (tpl.isWorldBoss) targetHeight = 3.35;
  else if (tpl.isBoss) targetHeight = 2.65;
  else if (tpl.bodyStyle === 'golden_goblin') targetHeight = 1.35;
  else if (tpl.isGolden) targetHeight = 2.45;
  else if (tpl.bodyStyle === 'spider') targetHeight = 1.15;
  else if (tpl.bodyStyle === 'dragon_bud') targetHeight = 1.35;

  const rawBox = new THREE.Box3().setFromObject(cloned);
  const rawSize = new THREE.Vector3();
  rawBox.getSize(rawSize);
  const scaleFactor = rawSize.y > 0.05 ? targetHeight / rawSize.y : 1.0;
  cloned.scale.multiplyScalar(scaleFactor);

  if (/Soldier\.glb/i.test(loaded.sourceUrl)) {
    cloned.rotation.y = Math.PI;
  }

  cloned.updateMatrixWorld(true);
  const scaledBox = new THREE.Box3().setFromObject(cloned);
  cloned.position.y -= scaledBox.min.y;
  if (isFlying) {
    cloned.position.y += 0.55;
  }

  const isGolden = Boolean(tpl.isGolden);
  const primaryColor = new THREE.Color(isGolden ? '#ffd700' : tpl.colorPrimary);
  const baseEmissive = new THREE.Color(
    isGolden ? '#f59e0b' : tpl.glowColor ?? '#000000'
  );
  const baseEmissiveInt = isGolden
    ? 0.42
    : tpl.isWorldBoss
      ? 0.34
      : tpl.isBoss
        ? 0.24
        : 0.04;

  const materials: THREE.MeshStandardMaterial[] = [];
  cloned.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      const nextMats = mats.map((m) => {
        const clonedMat = m.clone();
        if ((clonedMat as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          const sm = clonedMat as THREE.MeshStandardMaterial;
          // Preserve custom local textures lightly while strongly theming open-source fallback models to MU monster colors
          const tintStrength = loaded.isCustomLocal ? 0.16 : isGolden ? 0.82 : 0.62;
          sm.color.lerp(primaryColor, tintStrength);
          if (isGolden) {
            sm.metalness = 0.9;
            sm.roughness = 0.18;
          } else if (tpl.isBoss || tpl.bodyStyle === 'death_knight') {
            sm.metalness = Math.max(sm.metalness, 0.55);
            sm.roughness = Math.min(sm.roughness, 0.42);
          }
          sm.emissive.copy(baseEmissive);
          sm.emissiveIntensity = baseEmissiveInt;
          materials.push(sm);
        }
        return clonedMat;
      });
      mesh.material = Array.isArray(mesh.material) ? nextMats : nextMats[0];
    }
  });

  wrapper.add(cloned);

  const mixer = new THREE.AnimationMixer(cloned);
  const findClip = (pattern: RegExp) =>
    loaded.animations.find((c) => pattern.test(c.name)) ?? null;

  const idleClip = findClip(/idle|survey|stand|breath/i) ?? loaded.animations[0] ?? null;
  const moveClip =
    findClip(/run|walking|walk|gallop|fly|flight/i) ??
    loaded.animations[1] ??
    idleClip;
  const deathClip = findClip(/death|die|fall/i);

  const actions = {
    idle: idleClip ? mixer.clipAction(idleClip) : null,
    move: moveClip ? mixer.clipAction(moveClip) : null,
    death: deathClip ? mixer.clipAction(deathClip) : null,
  };

  if (actions.idle) {
    actions.idle.play();
  }

  return {
    wrapper,
    mixer,
    actions,
    materials,
    sourceUrl: loaded.sourceUrl,
    isCustomLocal: loaded.isCustomLocal,
    isFlying,
  };
}
