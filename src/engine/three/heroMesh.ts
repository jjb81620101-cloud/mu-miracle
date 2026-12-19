import * as THREE from 'three';
import { CLASSES } from '../../data/classes';
import { getGlowTier } from '../../data/enhancement';
import { getItemTemplate } from '../../data/items';
import type { ClassId, NpcDef, PetKind, PlayerSaveData } from '../../types/game';
import { createPetRig, type PetRig3D } from './petMesh';
import { instantiateHeroGlb, type HeroGlbInstance } from './glbModelManager';
import {
  getForgedArmorTextures,
  getGlowSpriteTexture,
  getRuneRingTexture,
  getWingFeatherTexture,
} from './textures';

export class HeroRig {
  readonly group = new THREE.Group();
  private readonly bodyPivot = new THREE.Group();
  private readonly torsoGroup = new THREE.Group();
  private readonly headGroup = new THREE.Group();
  private readonly leftArm = new THREE.Group();
  private readonly rightArm = new THREE.Group();
  private readonly leftLeg = new THREE.Group();
  private readonly rightLeg = new THREE.Group();
  private readonly weaponSocket = new THREE.Group();
  private readonly shieldSocket = new THREE.Group();
  private readonly headDetailGroup = new THREE.Group();
  private readonly leftPauldronGroup = new THREE.Group();
  private readonly rightPauldronGroup = new THREE.Group();
  private readonly chestDetailGroup = new THREE.Group();
  private readonly wingsGroup = new THREE.Group();
  private readonly leftWingPivot = new THREE.Group();
  private readonly rightWingPivot = new THREE.Group();
  private readonly auraGroup = new THREE.Group();
  private readonly auraRings: THREE.Mesh[] = [];
  private readonly auraMotes: THREE.Sprite[] = [];
  private readonly petSlotGroup = new THREE.Group();
  private activePetRig: PetRig3D | null = null;
  private activePetKind: PetKind | null = null;
  private activeWingGen: 0 | 1 | 2 | 3 = 0;
  private wingHaloRing: THREE.Mesh | null = null;
  private readonly heroLight = new THREE.PointLight(0xffd27a, 0, 8.5, 1.6);

  private armorMat: THREE.MeshStandardMaterial;
  private trimMat: THREE.MeshStandardMaterial;
  private capeMat: THREE.MeshStandardMaterial;
  private weaponMat: THREE.MeshStandardMaterial;
  private weaponGlowMat: THREE.MeshStandardMaterial;
  private wingMat: THREE.MeshStandardMaterial;
  private wingGlowMat: THREE.MeshBasicMaterial;
  private floorRuneMesh: THREE.Mesh;
  private buffRingMesh: THREE.Mesh;

  private lastAppearanceKey = '';
  private baseArmorEmissive = new THREE.Color(0x000000);
  private baseArmorEmissiveInt = 0;

  // Route A: Real skeletal .glb 3D model integration (with seamless procedural fallback)
  private readonly glbRoot = new THREE.Group();
  private glbEnabled = true;
  private glbInstance: HeroGlbInstance | null = null;
  private glbRequestedClass: ClassId | null = null;
  private glbLoadToken = 0;
  private glbMovingState = false;
  private lastAnimTime = 0;
  private glbTintColor = new THREE.Color(0x8a3014);
  private glbHasSpecialGlow = false;

  constructor() {
    const armorTex = getForgedArmorTextures();
    this.armorMat = new THREE.MeshStandardMaterial({
      color: 0x8a3014,
      map: armorTex.map,
      bumpMap: armorTex.bumpMap,
      bumpScale: 0.06,
      metalness: 0.72,
      roughness: 0.30,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    });
    this.trimMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.86,
      roughness: 0.24,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    });
    this.capeMat = new THREE.MeshStandardMaterial({
      color: 0x7f1d1d,
      roughness: 0.72,
      metalness: 0.12,
      side: THREE.DoubleSide,
    });
    this.weaponMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.92,
      roughness: 0.16,
      emissive: new THREE.Color(0x000000),
      emissiveIntensity: 0,
    });
    this.weaponGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: new THREE.Color(0xf59e0b),
      emissiveIntensity: 0.8,
      metalness: 0.6,
      roughness: 0.2,
    });
    this.wingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: new THREE.Color(0x0ea5e9),
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.86,
      map: getWingFeatherTexture(),
      alphaTest: 0.08,
      side: THREE.DoubleSide,
      roughness: 0.25,
      metalness: 0.4,
    });
    this.wingGlowMat = new THREE.MeshBasicMaterial({
      color: 0xbae6fd,
      map: getWingFeatherTexture(),
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6b89c, roughness: 0.55, metalness: 0.05 });
    const darkClothMat = new THREE.MeshStandardMaterial({ color: 0x1a1e2e, roughness: 0.78, metalness: 0.15 });

    this.group.add(this.bodyPivot);
    this.glbRoot.visible = false;
    this.group.add(this.glbRoot);

    // === LEGS (Proportioned Thighs + Armored Greaves + Sabatons) ===
    const buildLeg = (pivot: THREE.Group, xOff: number) => {
      pivot.position.set(xOff, 0.92, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.095, 0.44, 8), darkClothMat);
      thigh.position.y = -0.22;
      thigh.castShadow = true;
      pivot.add(thigh);

      const knee = new THREE.Mesh(new THREE.OctahedronGeometry(0.105, 1), this.trimMat);
      knee.position.set(0, -0.44, 0.05);
      knee.scale.set(0.95, 1.0, 0.75);
      pivot.add(knee);

      const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.085, 0.44, 8), this.armorMat);
      shin.position.y = -0.66;
      shin.castShadow = true;
      pivot.add(shin);

      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.14, 0.30), this.armorMat);
      boot.position.set(0, -0.86, 0.05);
      boot.castShadow = true;
      pivot.add(boot);

      this.bodyPivot.add(pivot);
    };
    buildLeg(this.leftLeg, -0.17);
    buildLeg(this.rightLeg, 0.17);

    // === PELVIS / ARMORED BELT & TASSETS ===
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, 0.24, 8), this.armorMat);
    pelvis.position.y = 0.96;
    pelvis.castShadow = true;
    this.bodyPivot.add(pelvis);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.09, 10), this.trimMat);
    belt.position.y = 1.05;
    this.bodyPivot.add(belt);

    // Front & side armored war-skirt tassets
    for (const [tx, tz, ry] of [
      [0, 0.22, 0],
      [-0.22, 0.06, -0.5],
      [0.22, 0.06, 0.5],
      [0, -0.22, Math.PI],
    ]) {
      const tasset = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.34, 0.06), this.armorMat);
      tasset.position.set(tx, 0.84, tz);
      tasset.rotation.y = ry;
      tasset.rotation.x = -0.14;
      tasset.castShadow = true;
      this.bodyPivot.add(tasset);
    }

    // === TORSO CUIRASS & PAULDRONS ===
    this.torsoGroup.position.set(0, 1.08, 0);
    this.bodyPivot.add(this.torsoGroup);

    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.23, 0.58, 8), this.armorMat);
    chest.position.y = 0.29;
    chest.scale.set(1.08, 1.0, 0.78);
    chest.castShadow = true;
    this.torsoGroup.add(chest);

    // Dynamic tiered chest plate filigree, collar & core gem
    this.torsoGroup.add(this.chestDetailGroup);

    // Flowing royal back cape
    const cape = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.02, 2, 4), this.capeMat);
    cape.position.set(0, 0.08, -0.27);
    cape.rotation.x = 0.16;
    cape.castShadow = true;
    this.torsoGroup.add(cape);

    // === HEAD & SCULPTED HELM ===
    this.headGroup.position.set(0, 0.64, 0);
    this.torsoGroup.add(this.headGroup);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 8), darkClothMat);
    neck.position.y = 0.04;
    this.headGroup.add(neck);

    // Sculpted Head + Jawline + Luminous Eyes + Class-Specific Hair/Helm Host
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 12), skinMat);
    face.position.y = 0.20;
    face.scale.set(0.90, 1.08, 0.95);
    face.castShadow = true;
    this.headGroup.add(face);

    // Subtle sculpted jaw & nose bridge for clearer close-up silhouette
    const jaw = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.14, 8), skinMat);
    jaw.rotation.x = Math.PI;
    jaw.position.set(0, 0.09, 0.03);
    jaw.scale.set(0.95, 0.85, 0.72);
    this.headGroup.add(jaw);

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), eyeMat);
      eye.position.set(side * 0.062, 0.215, 0.148);
      eye.scale.set(1.25, 0.75, 0.65);
      this.headGroup.add(eye);
    }

    this.headGroup.add(this.headDetailGroup);

    // === ARMS & BOLD MU PAULDRONS ===
    const buildArm = (pivot: THREE.Group, side: -1 | 1, socket: THREE.Group) => {
      pivot.position.set(side * 0.40, 0.50, 0);
      // Dynamic class & tier sculpted MU pauldron host
      const pHost = side === -1 ? this.leftPauldronGroup : this.rightPauldronGroup;
      pivot.add(pHost);

      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.34, 8), darkClothMat);
      upperArm.position.y = -0.17;
      upperArm.castShadow = true;
      pivot.add(upperArm);

      const gauntlet = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.34, 8), this.armorMat);
      gauntlet.position.y = -0.46;
      gauntlet.castShadow = true;
      pivot.add(gauntlet);

      socket.position.set(0, -0.60, 0.10);
      pivot.add(socket);

      this.torsoGroup.add(pivot);
    };
    buildArm(this.leftArm, -1, this.shieldSocket);
    buildArm(this.rightArm, 1, this.weaponSocket);

    // === 3D SCULPTED LUMINOUS WINGS (Rebuilt dynamically per Gen 1 / Gen 2 / Gen 3!) ===
    this.wingsGroup.position.set(0, 0.44, -0.22);
    this.torsoGroup.add(this.wingsGroup);
    this.wingsGroup.add(this.leftWingPivot, this.rightWingPivot);
    this.rebuildWingGeometry(1);

    // === +7..+15 AURA RINGS, FLOOR RUNE & ORBITING MOTES ===
    const runeGeo = new THREE.PlaneGeometry(2.3, 2.3);
    this.floorRuneMesh = new THREE.Mesh(
      runeGeo,
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: 0xfde047,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.floorRuneMesh.rotation.x = -Math.PI * 0.5;
    this.floorRuneMesh.position.y = 0.04;
    this.group.add(this.floorRuneMesh);

    this.buffRingMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.92, 1.05, 32),
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    this.buffRingMesh.rotation.x = -Math.PI * 0.5;
    this.buffRingMesh.position.y = 0.07;
    this.group.add(this.buffRingMesh);

    this.group.add(this.auraGroup);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.88 + i * 0.16, 0.025, 6, 36),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      ring.position.y = 1.05;
      ring.visible = false;
      this.auraRings.push(ring);
      this.auraGroup.add(ring);
    }

    const glowTex = getGlowSpriteTexture();
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xfef08a,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.scale.set(0.28, 0.28, 1);
      sp.visible = false;
      this.auraMotes.push(sp);
      this.auraGroup.add(sp);
    }

    // Dynamic point light for +9..+15 heroes
    this.heroLight.position.set(0, 1.5, 0.3);
    this.group.add(this.heroLight);

    // 5-Pet / Mount 3D rig host (Angel, Imp, Uniria, Dinorant, Fenrir)
    this.group.add(this.petSlotGroup);
  }

  private rebuildWingGeometry(gen: 1 | 2 | 3): void {
    if (this.activeWingGen === gen) return;
    this.activeWingGen = gen;
    this.leftWingPivot.clear();
    this.rightWingPivot.clear();
    if (this.wingHaloRing) {
      this.wingsGroup.remove(this.wingHaloRing);
      this.wingHaloRing = null;
    }

    this.buildWingSide(this.leftWingPivot, -1, gen);
    this.buildWingSide(this.rightWingPivot, 1, gen);

    if (gen === 3) {
      // Sovereign Gen-3 Sacred Energy Halo Ring behind back!
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.032, 6, 32),
        new THREE.MeshBasicMaterial({
          color: 0xfef08a,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.set(0, 0.38, -0.18);
      this.wingsGroup.add(halo);
      this.wingHaloRing = halo;
    }
  }

  private buildWingSide(pivot: THREE.Group, side: -1 | 1, gen: 1 | 2 | 3): void {
    const boneLen = gen === 3 ? 1.55 : gen === 2 ? 1.32 : 1.08;
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.044, boneLen, 6), this.trimMat);
    bone.position.set(side * (boneLen * 0.42), 0.32, -0.06);
    bone.rotation.z = -side * 1.05;
    pivot.add(bone);

    // Primary upper feathered wing blade
    const w1 = gen === 3 ? 1.85 : gen === 2 ? 1.62 : 1.35;
    const h1 = gen === 3 ? 1.45 : gen === 2 ? 1.25 : 1.05;
    const upperPlane = new THREE.Mesh(new THREE.PlaneGeometry(w1, h1), this.wingMat);
    upperPlane.position.set(side * (w1 * 0.52), 0.38, -0.08);
    upperPlane.scale.x = side;
    upperPlane.rotation.y = -side * 0.32;
    pivot.add(upperPlane);

    const glowLayer = new THREE.Mesh(new THREE.PlaneGeometry(w1 * 1.08, h1 * 1.08), this.wingGlowMat);
    glowLayer.position.set(side * (w1 * 0.55), 0.40, -0.10);
    glowLayer.scale.x = side;
    glowLayer.rotation.y = -side * 0.32;
    pivot.add(glowLayer);

    // Secondary lower plume (Gen 1/2/3)
    const lowerPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(w1 * 0.72, h1 * 0.65),
      this.wingMat
    );
    lowerPlane.position.set(side * (w1 * 0.36), -0.18, -0.06);
    lowerPlane.scale.x = side;
    lowerPlane.rotation.z = -side * 0.44;
    lowerPlane.rotation.y = -side * 0.25;
    pivot.add(lowerPlane);

    // Gen 2+: Swept mid-tier luminous fan + gilded wing-tip crystal
    if (gen >= 2) {
      const midPlane = new THREE.Mesh(new THREE.PlaneGeometry(w1 * 0.88, h1 * 0.72), this.wingGlowMat);
      midPlane.position.set(side * (w1 * 0.62), 0.12, -0.12);
      midPlane.scale.x = side;
      midPlane.rotation.z = -side * 0.22;
      midPlane.rotation.y = -side * 0.42;
      pivot.add(midPlane);

      const tipGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), this.weaponGlowMat);
      tipGem.position.set(side * (w1 * 0.88), 0.68, -0.14);
      pivot.add(tipGem);
    }

    // Gen 3: Sovereign arching upper crown plume + glowing radiant tip sprites!
    if (gen === 3) {
      const crownPlane = new THREE.Mesh(new THREE.PlaneGeometry(w1 * 0.95, h1 * 0.78), this.wingGlowMat);
      crownPlane.position.set(side * (w1 * 0.68), 0.82, -0.14);
      crownPlane.scale.x = side;
      crownPlane.rotation.z = side * 0.28;
      crownPlane.rotation.y = -side * 0.36;
      pivot.add(crownPlane);

      const glowTex = getGlowSpriteTexture();
      for (let s = 0; s < 2; s++) {
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex,
            color: 0xfef08a,
            transparent: true,
            opacity: 0.88,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        sp.position.set(side * (1.1 + s * 0.55), 0.85 - s * 0.35, -0.16);
        sp.scale.set(0.55, 0.55, 1);
        pivot.add(sp);
      }
    }
  }

  private rebuildClassAndTierArmor(
    classId: ClassId,
    armorTier: number,
    isSpecialGear: boolean
  ): void {
    this.headDetailGroup.clear();
    this.leftPauldronGroup.clear();
    this.rightPauldronGroup.clear();
    this.chestDetailGroup.clear();

    const tier = Math.max(1, Math.min(8, armorTier));
    const isMid = tier >= 4;
    const isHigh = tier >= 6;

    // 1. Class-specific body silhouette proportions
    if (classId === 'fe') {
      this.torsoGroup.scale.set(0.88, 1.02, 0.88);
    } else if (classId === 'dw') {
      this.torsoGroup.scale.set(0.94, 1.03, 0.94);
    } else if (classId === 'dk' || classId === 'dl') {
      this.torsoGroup.scale.set(1.06, 1.0, 1.04);
    } else {
      this.torsoGroup.scale.set(1.0, 1.02, 1.0);
    }

    // 2. Sculpted Chestplate Emblem, Collar & Core Crystal
    const breastTrim = new THREE.Mesh(new THREE.OctahedronGeometry(isHigh ? 0.21 : 0.17, 0), this.trimMat);
    breastTrim.position.set(0, 0.36, 0.21);
    breastTrim.scale.set(isHigh ? 1.25 : 1.1, isHigh ? 1.45 : 1.25, 0.38);
    this.chestDetailGroup.add(breastTrim);

    // Armored collar gorget
    const gorget = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.038, 6, 14), this.trimMat);
    gorget.rotation.x = Math.PI * 0.5;
    gorget.position.set(0, 0.58, 0.01);
    this.chestDetailGroup.add(gorget);

    if (isMid || isSpecialGear) {
      const coreGem = new THREE.Mesh(
        new THREE.OctahedronGeometry(isHigh ? 0.095 : 0.072, 0),
        isSpecialGear ? this.weaponGlowMat : this.trimMat
      );
      coreGem.position.set(0, 0.38, 0.28);
      this.chestDetailGroup.add(coreGem);
    }

    if (isHigh) {
      // Twin diagonal rib-guards on high-tier armor (Black Dragon / Legendary / Goddess / Dark Master)
      for (const side of [-1, 1]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.08), this.trimMat);
        rib.position.set(side * 0.15, 0.24, 0.21);
        rib.rotation.z = side * 0.32;
        this.chestDetailGroup.add(rib);
      }
    }

    // 3. Dynamic Multi-Layered Pauldrons (Evolve from Tier 1 -> Tier 8)
    const buildPauldronSide = (host: THREE.Group, side: -1 | 1) => {
      const pScale = classId === 'fe' ? 0.82 : classId === 'dw' ? 0.9 : 1.06;
      const baseDome = new THREE.Mesh(new THREE.SphereGeometry(0.185 * pScale, 12, 10), this.armorMat);
      baseDome.scale.set(1.22, 0.86, 1.08);
      baseDome.position.set(side * 0.05, 0.05, 0);
      baseDome.castShadow = true;
      host.add(baseDome);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165 * pScale, 0.032, 6, 14), this.trimMat);
      rim.position.set(side * 0.05, 0.015, 0);
      rim.rotation.x = Math.PI * 0.5;
      host.add(rim);

      if (isMid) {
        // Tier 4+: Secondary layered shoulder plate + primary horn spike
        const layer2 = new THREE.Mesh(new THREE.SphereGeometry(0.155 * pScale, 10, 8), this.armorMat);
        layer2.scale.set(1.28, 0.65, 1.12);
        layer2.position.set(side * 0.11, 0.12, 0);
        layer2.rotation.z = -side * 0.28;
        host.add(layer2);

        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045 * pScale, 0.22 * pScale, 6), this.trimMat);
        spike.position.set(side * 0.16, 0.22, 0);
        spike.rotation.z = -side * 0.68;
        host.add(spike);
      }

      if (isHigh) {
        // Tier 6+: Iconic sweeping MU Dragon-Wing shoulder blades + glowing shoulder gem
        for (const zOff of [-0.08, 0.08]) {
          const blade = new THREE.Mesh(new THREE.ConeGeometry(0.052 * pScale, 0.30 * pScale, 5), this.trimMat);
          blade.position.set(side * 0.21, 0.25, zOff);
          blade.rotation.z = -side * 0.82;
          blade.rotation.x = zOff * 1.4;
          host.add(blade);
        }
        if (isSpecialGear) {
          const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.058, 0), this.weaponGlowMat);
          gem.position.set(side * 0.14, 0.10, 0.14);
          host.add(gem);
        }
      }
    };
    buildPauldronSide(this.leftPauldronGroup, -1);
    buildPauldronSide(this.rightPauldronGroup, 1);

    // 4. Five-Class Iconic Headgear & Hair Sculpting
    const hairMat = new THREE.MeshStandardMaterial({
      color:
        classId === 'fe'
          ? 0xfde047
          : classId === 'mg'
            ? 0xdc2626
            : classId === 'dw'
              ? 0xe2e8f0
              : 0x1e293b,
      roughness: 0.55,
      metalness: 0.18,
    });

    if (classId === 'dk') {
      // Dark Knight: Great Dragon-Horned Full Helm + Plume Crest
      const helm = new THREE.Mesh(
        new THREE.SphereGeometry(0.20, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.66),
        this.armorMat
      );
      helm.position.y = 0.22;
      helm.castShadow = true;
      this.headDetailGroup.add(helm);

      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.085, 0.15), this.trimMat);
      visor.position.set(0, 0.24, 0.13);
      this.headDetailGroup.add(visor);

      const crest = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.28), this.capeMat);
      crest.position.set(0, 0.42, -0.02);
      this.headDetailGroup.add(crest);

      const hornCount = isHigh ? 2 : 1;
      for (const side of [-1, 1]) {
        for (let h = 0; h < hornCount; h++) {
          const horn = new THREE.Mesh(
            new THREE.ConeGeometry(0.048 - h * 0.01, (isHigh ? 0.30 : 0.24) - h * 0.05, 6),
            this.trimMat
          );
          horn.position.set(side * (0.16 + h * 0.04), 0.37 - h * 0.07, -0.02 - h * 0.06);
          horn.rotation.z = -side * (0.52 + h * 0.25);
          horn.rotation.x = -0.25;
          this.headDetailGroup.add(horn);
        }
      }
    } else if (classId === 'dw') {
      // Dark Wizard: Mystic Silver Hair + Pointed Archmage Hat / Crowned Hood
      const backHair = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.26, 10), hairMat);
      backHair.position.set(0, 0.12, -0.06);
      this.headDetailGroup.add(backHair);

      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.04, 14), this.armorMat);
      brim.position.set(0, 0.33, 0);
      brim.rotation.x = -0.12;
      this.headDetailGroup.add(brim);

      const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.46, 10), this.armorMat);
      hatCone.position.set(0, 0.54, -0.04);
      hatCone.rotation.x = -0.22;
      this.headDetailGroup.add(hatCone);

      const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.028, 6, 16), this.trimMat);
      hatBand.rotation.x = Math.PI * 0.5;
      hatBand.position.set(0, 0.36, -0.01);
      this.headDetailGroup.add(hatBand);

      if (isMid) {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), this.weaponGlowMat);
        star.position.set(0, 0.40, 0.18);
        this.headDetailGroup.add(star);
      }
    } else if (classId === 'fe') {
      // Fairy Elf: Long Golden Ponytail + Pointed Elf Ears + Winged Laurel Tiara
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
        hairMat
      );
      hairCap.position.y = 0.22;
      this.headDetailGroup.add(hairCap);

      const ponytail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.52, 8), hairMat);
      ponytail.position.set(0, 0.05, -0.22);
      ponytail.rotation.x = 0.35;
      this.headDetailGroup.add(ponytail);

      for (const side of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 5), this.trimMat);
        ear.position.set(side * 0.18, 0.21, -0.01);
        ear.rotation.z = -side * 1.15;
        this.headDetailGroup.add(ear);

        const tiaraWing = new THREE.Mesh(new THREE.ConeGeometry(0.036, isHigh ? 0.26 : 0.18, 5), this.trimMat);
        tiaraWing.position.set(side * 0.14, 0.36, 0.06);
        tiaraWing.rotation.z = -side * 0.65;
        this.headDetailGroup.add(tiaraWing);
      }

      const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 6, 16), this.trimMat);
      circlet.rotation.x = Math.PI * 0.5;
      circlet.position.set(0, 0.29, 0.01);
      this.headDetailGroup.add(circlet);
    } else if (classId === 'mg') {
      // Magic Gladiator: Iconic Helmetless Flowing Crimson Mane + Runic Headband
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.195, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
        hairMat
      );
      hairCap.position.y = 0.22;
      this.headDetailGroup.add(hairCap);

      for (const [hx, hz, rz] of [
        [0, -0.18, 0],
        [-0.12, -0.14, 0.32],
        [0.12, -0.14, -0.32],
      ]) {
        const spikeHair = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.42, 6), hairMat);
        spikeHair.position.set(hx, 0.12, hz);
        spikeHair.rotation.x = 0.45;
        spikeHair.rotation.z = rz;
        this.headDetailGroup.add(spikeHair);
      }

      const band = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.026, 6, 16), this.trimMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(0, 0.27, 0.01);
      this.headDetailGroup.add(band);
    } else {
      // Dark Lord: Sovereign Royal Golden Crown + Sapphire Crest
      const helmBase = new THREE.Mesh(
        new THREE.SphereGeometry(0.195, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
        this.armorMat
      );
      helmBase.position.y = 0.22;
      this.headDetailGroup.add(helmBase);

      const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.18, 0.09, 10), this.trimMat);
      crownBand.position.set(0, 0.34, 0);
      this.headDetailGroup.add(crownBand);

      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const prong = new THREE.Mesh(new THREE.ConeGeometry(0.036, i === 0 ? 0.22 : 0.15, 5), this.trimMat);
        prong.position.set(Math.sin(a) * 0.17, 0.43 + (i === 0 ? 0.03 : 0), Math.cos(a) * 0.17);
        this.headDetailGroup.add(prong);
      }
      const crownGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), this.weaponGlowMat);
      crownGem.position.set(0, 0.36, 0.19);
      this.headDetailGroup.add(crownGem);
    }
  }

  private rebuildWeaponMesh(
    classId: ClassId,
    tier = 1,
    isSpecialWeapon = false
  ): void {
    this.weaponSocket.clear();
    const t = Math.max(1, Math.min(8, tier));
    const scaleBoost = 1 + (t - 1) * 0.045;
    const isHigh = t >= 5 || isSpecialWeapon;

    if (classId === 'dw') {
      // Ornate Crystal Staff (evolves with floating crystal rings & double prongs)
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.044, 1.75 * scaleBoost, 8), this.trimMat);
      shaft.position.set(0, 0.42, 0.08);
      shaft.rotation.x = 0.22;
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(isHigh ? 0.21 : 0.16, 1),
        isSpecialWeapon ? this.weaponGlowMat : this.weaponMat
      );
      orb.position.set(0, 1.30 * scaleBoost, 0.27);
      this.weaponSocket.add(shaft, orb);

      if (t >= 3) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 6, 18), this.trimMat);
        ring.position.copy(orb.position);
        ring.rotation.x = 0.5;
        this.weaponSocket.add(ring);
      }
      if (isSpecialWeapon) {
        const halo = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: getGlowSpriteTexture(),
            color: 0x38bdf8,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        halo.position.copy(orb.position);
        halo.scale.set(0.95, 0.95, 1);
        this.weaponSocket.add(halo);
      }
    } else if (classId === 'fe') {
      // Curved Luminous Elf Bow (evolves into winged recurve bow at higher tiers)
      const bow = new THREE.Mesh(
        new THREE.TorusGeometry(0.56 * scaleBoost, isHigh ? 0.044 : 0.034, 8, 20, Math.PI * 1.12),
        this.trimMat
      );
      bow.position.set(0, 0.1, 0.22);
      bow.rotation.y = Math.PI * 0.5;
      bow.rotation.z = -Math.PI * 0.55;
      const arrow = new THREE.Mesh(
        new THREE.CylinderGeometry(0.016, 0.016, 0.98 * scaleBoost, 6),
        isSpecialWeapon ? this.weaponGlowMat : this.weaponMat
      );
      arrow.position.set(0, 0.1, 0.36);
      arrow.rotation.x = Math.PI * 0.5;
      this.weaponSocket.add(bow, arrow);

      if (isHigh) {
        for (const ySign of [-1, 1]) {
          const wingTip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.32, 5), this.weaponMat);
          wingTip.position.set(0, 0.1 + ySign * 0.58 * scaleBoost, 0.16);
          wingTip.rotation.x = -ySign * 0.65;
          this.weaponSocket.add(wingTip);
        }
      }
    } else if (classId === 'dl') {
      // Royal Golden Scepter (evolves with triple-crown head & energy ring)
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.046, 1.18 * scaleBoost, 8), this.trimMat);
      shaft.position.set(0, 0.35, 0.14);
      shaft.rotation.x = 0.45;
      const head = new THREE.Mesh(
        new THREE.OctahedronGeometry(isHigh ? 0.24 : 0.19, 0),
        isSpecialWeapon ? this.weaponGlowMat : this.weaponMat
      );
      head.position.set(0, 0.88 * scaleBoost, 0.38);
      this.weaponSocket.add(shaft, head);

      if (isHigh) {
        const crown = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.03, 6, 16), this.trimMat);
        crown.position.copy(head.position);
        crown.rotation.x = Math.PI * 0.5;
        this.weaponSocket.add(crown);
      }
    } else {
      // DK / MG Broad Fantasy Greatsword (scales in width, winged crossguard & glowing fuller by tier)
      const isMg = classId === 'mg';
      const bladeLen = (isMg ? 1.52 : 1.32) * scaleBoost;
      const bladeW = (isHigh ? 0.18 : 0.135);
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.034, 0.34, 8), this.trimMat);
      const pommel = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), this.trimMat);
      pommel.position.y = -0.18;
      const guard = new THREE.Mesh(new THREE.BoxGeometry(isHigh ? 0.56 : 0.44, 0.08, 0.095), this.trimMat);
      guard.position.y = 0.16;

      const blade = new THREE.Mesh(new THREE.BoxGeometry(bladeW, bladeLen, 0.042), this.weaponMat);
      blade.position.y = 0.18 + bladeLen * 0.5;
      blade.castShadow = true;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(bladeW * 0.72, 0.30, 4), this.weaponMat);
      tip.position.y = 0.18 + bladeLen + 0.15;
      tip.rotation.y = Math.PI * 0.25;

      const sword = new THREE.Group();
      sword.add(hilt, pommel, guard, blade, tip);

      if (isHigh) {
        // Winged guard prongs on high-tier / special greatswords
        for (const side of [-1, 1]) {
          const prong = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.26, 5), this.trimMat);
          prong.position.set(side * 0.28, 0.24, 0);
          prong.rotation.z = -side * 0.58;
          sword.add(prong);
        }
      }

      if (isSpecialWeapon) {
        const edgeGlow = new THREE.Mesh(
          new THREE.BoxGeometry(0.055, bladeLen * 0.94, 0.058),
          this.weaponGlowMat
        );
        edgeGlow.position.y = blade.position.y;
        sword.add(edgeGlow);
      }

      sword.rotation.x = 1.02; // Held forward heroically
      this.weaponSocket.add(sword);
    }
  }

  private rebuildShieldMesh(
    hasShield: boolean,
    colorHex: string,
    accentHex: string,
    isSpecialShield = false
  ): void {
    this.shieldSocket.clear();
    if (!hasShield) return;
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      metalness: 0.84,
      roughness: 0.22,
      emissive: new THREE.Color(isSpecialShield ? accentHex : '#000000'),
      emissiveIntensity: isSpecialShield ? 0.22 : 0,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      metalness: 0.92,
      roughness: 0.18,
    });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.24, 0.075, 6), mat);
    plate.rotation.x = Math.PI * 0.5;
    plate.scale.set(0.84, 1.0, 1.28);
    plate.position.set(-0.08, 0.12, 0.08);
    plate.castShadow = true;

    // Ornate golden cross emblem + central boss gem
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.58, 0.03), rimMat);
    crossV.position.set(-0.08, 0.12, 0.125);
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.07, 0.03), rimMat);
    crossH.position.set(-0.08, 0.18, 0.125);
    const boss = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.105, 0),
      isSpecialShield ? this.weaponGlowMat : rimMat
    );
    boss.position.set(-0.08, 0.16, 0.15);
    this.shieldSocket.add(plate, crossV, crossH, boss);
  }

  setUseGlbModel(enabled: boolean): void {
    if (this.glbEnabled === enabled) return;
    this.glbEnabled = enabled;
    if (!enabled) {
      this.glbLoadToken++;
      this.glbRoot.visible = false;
      this.bodyPivot.visible = true;
      this.restoreSocketsToProcedural();
    } else if (this.glbInstance) {
      this.glbRoot.visible = true;
      this.bodyPivot.visible = false;
      this.attachSocketsToGlb(this.glbInstance);
      this.syncGlbMaterials();
    } else if (this.glbRequestedClass) {
      this.requestGlbModel(this.glbRequestedClass);
    }
  }

  private requestGlbModel(classId: ClassId): void {
    if (!this.glbEnabled) return;
    if (this.glbRequestedClass === classId && this.glbInstance) {
      this.syncGlbMaterials();
      return;
    }
    this.glbRequestedClass = classId;
    const token = ++this.glbLoadToken;

    void instantiateHeroGlb(classId).then((inst) => {
      if (token !== this.glbLoadToken || !this.glbEnabled) return;
      if (!inst) {
        // Offline or load failed: stay cleanly on upgraded procedural MU hero
        this.glbRoot.visible = false;
        this.bodyPivot.visible = true;
        return;
      }
      this.glbRoot.clear();
      this.glbInstance = inst;
      this.glbRoot.add(inst.wrapper);
      this.glbRoot.visible = true;
      this.bodyPivot.visible = false;
      this.glbMovingState = false;
      this.attachSocketsToGlb(inst);
      this.syncGlbMaterials();
    });
  }

  private attachSocketsToGlb(inst: HeroGlbInstance): void {
    const s = inst.boneScaleComp;

    if (inst.bones.rightHand) {
      inst.bones.rightHand.add(this.weaponSocket);
      this.weaponSocket.scale.setScalar(s * 0.92);
      this.weaponSocket.position.set(0, 0.08 * s, 0.02 * s);
      this.weaponSocket.rotation.set(Math.PI * 0.45, 0, -Math.PI * 0.12);
    } else {
      this.glbRoot.add(this.weaponSocket);
      this.weaponSocket.scale.setScalar(1);
      this.weaponSocket.position.set(0.38, 0.96, 0.2);
      this.weaponSocket.rotation.set(0, 0, 0);
    }

    if (inst.bones.leftHand) {
      inst.bones.leftHand.add(this.shieldSocket);
      this.shieldSocket.scale.setScalar(s * 0.88);
      this.shieldSocket.position.set(0, 0.04 * s, 0.04 * s);
      this.shieldSocket.rotation.set(0, Math.PI * 0.5, 0);
    } else {
      this.glbRoot.add(this.shieldSocket);
      this.shieldSocket.scale.setScalar(1);
      this.shieldSocket.position.set(-0.38, 0.98, 0.14);
      this.shieldSocket.rotation.set(0, 0, 0);
    }

    if (inst.bones.spine) {
      inst.bones.spine.add(this.wingsGroup);
      this.wingsGroup.position.set(0, 0.12 * s, -0.18 * s);
      this.wingsGroup.rotation.set(0, 0, 0);
    } else {
      this.glbRoot.add(this.wingsGroup);
      this.wingsGroup.position.set(0, 1.44, -0.22);
      this.wingsGroup.rotation.set(0, 0, 0);
    }
  }

  private restoreSocketsToProcedural(): void {
    this.rightArm.add(this.weaponSocket);
    this.weaponSocket.position.set(0, -0.60, 0.10);
    this.weaponSocket.rotation.set(0, 0, 0);
    this.weaponSocket.scale.setScalar(1);

    this.leftArm.add(this.shieldSocket);
    this.shieldSocket.position.set(0, -0.60, 0.10);
    this.shieldSocket.rotation.set(0, 0, 0);
    this.shieldSocket.scale.setScalar(1);

    this.torsoGroup.add(this.wingsGroup);
    this.wingsGroup.position.set(0, 0.44, -0.22);
    this.wingsGroup.rotation.set(0, 0, 0);
  }

  private syncGlbMaterials(): void {
    const inst = this.glbInstance;
    if (!inst) return;
    // Blend equipped MU armor hue subtly into PBR texture so custom/fallback .glb reflects class & gear tier
    const tint = new THREE.Color(0xffffff).lerp(
      this.glbTintColor,
      inst.isCustomLocal ? 0.18 : 0.48
    );
    for (const mat of inst.materials) {
      mat.color.copy(tint);
      if (this.glbHasSpecialGlow && this.baseArmorEmissiveInt > 0) {
        mat.emissive.copy(this.baseArmorEmissive);
        mat.emissiveIntensity = this.baseArmorEmissiveInt * 0.72;
        mat.metalness = Math.max(mat.metalness, 0.55);
      } else {
        // White gear stays crisp without emissive glow
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
      }
    }
  }

  syncAppearance(player: PlayerSaveData): void {
    const armor = player.equipment.armor;
    const weapon = player.equipment.mainHand;
    const wings = player.equipment.wings;
    const shield = player.equipment.offHand;
    const maxEnh = Math.max(
      armor?.enhanceLevel ?? 0,
      weapon?.enhanceLevel ?? 0,
      player.equipment.helm?.enhanceLevel ?? 0
    );

    const key = [
      player.classId,
      armor?.templateId ?? '',
      weapon?.templateId ?? '',
      wings?.templateId ?? '',
      shield?.templateId ?? '',
      player.equipment.pet?.templateId ?? '',
      maxEnh,
      weapon?.enhanceLevel ?? 0,
      wings?.enhanceLevel ?? 0,
      armor?.excellentAffixes?.length ?? 0,
      weapon?.excellentAffixes?.length ?? 0,
      shield?.excellentAffixes?.length ?? 0,
    ].join('|');

    if (key === this.lastAppearanceKey) return;
    this.lastAppearanceKey = key;

    const cls = CLASSES[player.classId];
    const armorTpl = armor ? getItemTemplate(armor.templateId) : null;
    const weaponTpl = weapon ? getItemTemplate(weapon.templateId) : null;
    const wingsTpl = wings ? getItemTemplate(wings.templateId) : null;
    const shieldTpl = shield ? getItemTemplate(shield.templateId) : null;

    this.armorMat.color.set(armorTpl?.color ?? cls.primaryColor);
    this.trimMat.color.set(armorTpl?.accentColor ?? cls.secondaryColor);
    this.capeMat.color.set(cls.primaryColor);
    this.weaponMat.color.set(weaponTpl?.accentColor ?? '#e2e8f0');

    // White gear (+0..+6 without excellent affixes or Chaos/Wing status) stays crisp matte/metallic WITHOUT fake glow;
    // Only Excellent gear, Chaos weapons, or high-tier +7..+15 divine gear emit luminous MU glow!
    const hasSpecialArmor = Boolean(
      (armor && armor.excellentAffixes.length > 0) ||
      (player.equipment.helm && player.equipment.helm.excellentAffixes.length > 0) ||
      maxEnh >= 7
    );
    const hasSpecialWeapon = Boolean(
      (weapon && weapon.excellentAffixes.length > 0) ||
      weaponTpl?.isChaosWeapon ||
      (weapon?.enhanceLevel ?? 0) >= 7
    );
    const hasSpecialShield = Boolean(
      (shield && shield.excellentAffixes.length > 0) ||
      (shield?.enhanceLevel ?? 0) >= 7
    );
    const armorTier = Math.max(armorTpl?.tier ?? 1, weaponTpl?.tier ?? 1);

    const glow = hasSpecialArmor ? getGlowTier(Math.max(maxEnh, 3)) : getGlowTier(0);
    const wpnGlow = hasSpecialWeapon ? getGlowTier(Math.max(weapon?.enhanceLevel ?? 0, 3)) : getGlowTier(0);

    if (glow.intensity > 0) {
      this.baseArmorEmissive.set(glow.tintColor);
      this.baseArmorEmissiveInt = 0.14 + glow.intensity * 0.42;
      this.armorMat.emissive.copy(this.baseArmorEmissive);
      this.armorMat.emissiveIntensity = this.baseArmorEmissiveInt;
      this.armorMat.metalness = 0.74 + glow.intensity * 0.18;
      this.armorMat.roughness = Math.max(0.16, 0.34 - glow.intensity * 0.16);

      this.trimMat.emissive.set(glow.tintColor);
      this.trimMat.emissiveIntensity = 0.16 + glow.intensity * 0.45;
    } else {
      this.baseArmorEmissive.setHex(0x000000);
      this.baseArmorEmissiveInt = 0;
      this.armorMat.emissive.setHex(0x000000);
      this.armorMat.emissiveIntensity = 0;
      this.trimMat.emissive.setHex(0x000000);
      this.trimMat.emissiveIntensity = 0;
    }

    if (wpnGlow.intensity > 0) {
      this.weaponMat.emissive.set(wpnGlow.tintColor);
      this.weaponMat.emissiveIntensity = 0.22 + wpnGlow.intensity * 0.55;
      this.weaponGlowMat.color.set(wpnGlow.auraColor);
      this.weaponGlowMat.emissive.set(wpnGlow.tintColor);
      this.weaponGlowMat.emissiveIntensity = 0.6 + wpnGlow.intensity * 0.9;
    } else {
      this.weaponMat.emissive.setHex(0x000000);
      this.weaponMat.emissiveIntensity = 0;
      this.weaponGlowMat.color.set(cls.accentColor);
      this.weaponGlowMat.emissive.set(cls.secondaryColor);
      this.weaponGlowMat.emissiveIntensity = 0.55;
    }

    this.rebuildClassAndTierArmor(player.classId, armorTier, hasSpecialArmor);
    this.rebuildWeaponMesh(player.classId, weaponTpl?.tier ?? 1, hasSpecialWeapon);
    this.rebuildShieldMesh(
      Boolean(shieldTpl),
      shieldTpl?.color ?? '#64748b',
      shieldTpl?.accentColor ?? '#e2e8f0',
      hasSpecialShield
    );

    // Wings visual geometry, splendor & glow by Generation (Gen 1 / Gen 2 / Gen 3)
    if (wingsTpl) {
      const gen: 1 | 2 | 3 = wingsTpl.wingGen ?? (wingsTpl.tier >= 7 ? 3 : wingsTpl.tier >= 5 ? 2 : 1);
      this.rebuildWingGeometry(gen);
      this.wingsGroup.visible = true;
      const baseScale = gen === 3 ? 1.18 : gen === 2 ? 1.08 : 0.96;
      const boneMult =
        this.glbEnabled && this.glbInstance?.bones.spine
          ? this.glbInstance.boneScaleComp
          : 1;
      this.wingsGroup.scale.setScalar(baseScale * boneMult);
      this.wingMat.color.set(wingsTpl.color);
      this.wingMat.emissive.set(wingsTpl.color);
      this.wingMat.emissiveIntensity = (gen === 3 ? 0.95 : gen === 2 ? 0.78 : 0.62) + (wings?.enhanceLevel ?? 0) * 0.08;
      this.wingGlowMat.color.set(wingsTpl.accentColor);
      this.wingGlowMat.opacity = gen === 3 ? 0.75 : gen === 2 ? 0.62 : 0.48;
      if (this.wingHaloRing) {
        (this.wingHaloRing.material as THREE.MeshBasicMaterial).color.set(wingsTpl.accentColor);
      }
    } else {
      this.wingsGroup.visible = false;
    }

    // Aura rings, floor rune & orbiting motes for +7..+15
    const runeMat = this.floorRuneMesh.material as THREE.MeshBasicMaterial;
    if (glow.intensity >= 0.5) {
      runeMat.color.set(glow.auraColor);
      runeMat.opacity = 0.35 + glow.intensity * 0.5;
    } else {
      runeMat.opacity = 0;
    }

    for (let i = 0; i < this.auraRings.length; i++) {
      const r = this.auraRings[i];
      r.visible = i < glow.ringCount;
      (r.material as THREE.MeshBasicMaterial).color.set(i === 0 ? glow.auraColor : glow.tintColor);
    }

    const activeMotes = Math.min(this.auraMotes.length, glow.particleCount);
    for (let i = 0; i < this.auraMotes.length; i++) {
      const m = this.auraMotes[i];
      m.visible = i < activeMotes;
      (m.material as THREE.SpriteMaterial).color.set(i % 2 === 0 ? glow.auraColor : glow.tintColor);
    }

    this.heroLight.color.set(glow.auraColor === 'transparent' ? '#ffd27a' : glow.auraColor);
    this.heroLight.intensity = glow.intensity >= 0.7 ? glow.intensity * 3.8 : 0.65;

    // Sync 5-Pet / Mount 3D Model
    const petTpl = player.equipment.pet ? getItemTemplate(player.equipment.pet.templateId) : null;
    const desiredPetKind = petTpl?.petKind ?? null;
    if (desiredPetKind !== this.activePetKind) {
      this.petSlotGroup.clear();
      this.activePetRig = null;
      this.activePetKind = desiredPetKind;
      if (desiredPetKind) {
        this.activePetRig = createPetRig(desiredPetKind);
        this.petSlotGroup.add(this.activePetRig.group);
      }
    }

    this.glbTintColor.set(armorTpl?.color ?? cls.primaryColor);
    this.glbHasSpecialGlow = hasSpecialArmor;
    this.requestGlbModel(player.classId);
    this.syncGlbMaterials();
  }

  /**
   * Syncs a simulated 3D hero rig (AI Party teammates, Chaos Castle rivals, or Illusion Temple 3v3 fighters)
   * with full class armor, weapons, luminous wings, +glow, and optional faction floor ring color.
   */
  syncSimulatedHero(opts: {
    classId: ClassId;
    enhanceLevel: number;
    hasWings: boolean;
    teamRingColor?: string;
    armorTint?: string;
  }): void {
    const key = `sim|${opts.classId}|${opts.enhanceLevel}|${opts.hasWings ? 1 : 0}|${opts.teamRingColor ?? ''}|${opts.armorTint ?? ''}`;
    if (key === this.lastAppearanceKey) return;
    this.lastAppearanceKey = key;

    const cls = CLASSES[opts.classId];
    this.armorMat.color.set(opts.armorTint ?? cls.primaryColor);
    this.trimMat.color.set(cls.secondaryColor);
    this.capeMat.color.set(opts.teamRingColor ?? cls.primaryColor);
    this.weaponMat.color.set('#e2e8f0');

    const glow = getGlowTier(opts.enhanceLevel);
    if (glow.intensity > 0) {
      this.baseArmorEmissive.set(glow.tintColor);
      this.baseArmorEmissiveInt = 0.14 + glow.intensity * 0.34;
      this.armorMat.emissive.copy(this.baseArmorEmissive);
      this.armorMat.emissiveIntensity = this.baseArmorEmissiveInt;
      this.trimMat.emissive.set(glow.tintColor);
      this.trimMat.emissiveIntensity = 0.16 + glow.intensity * 0.36;
    } else {
      this.baseArmorEmissive.setHex(0x000000);
      this.baseArmorEmissiveInt = 0;
      this.armorMat.emissive.setHex(0x000000);
      this.armorMat.emissiveIntensity = 0;
      this.trimMat.emissive.setHex(0x000000);
      this.trimMat.emissiveIntensity = 0;
    }

    this.weaponGlowMat.color.set(cls.accentColor);
    this.weaponGlowMat.emissive.set(cls.secondaryColor);
    this.weaponGlowMat.emissiveIntensity = 0.65;

    const simTier = opts.enhanceLevel >= 11 ? 7 : opts.enhanceLevel >= 7 ? 5 : 3;
    const simSpecial = opts.enhanceLevel >= 7;
    this.rebuildClassAndTierArmor(opts.classId, simTier, simSpecial);
    this.rebuildWeaponMesh(opts.classId, simTier, simSpecial);
    this.rebuildShieldMesh(opts.classId === 'dk', cls.primaryColor, cls.secondaryColor, simSpecial);

    if (opts.hasWings) {
      this.rebuildWingGeometry(opts.enhanceLevel >= 11 ? 2 : 1);
      this.wingsGroup.visible = true;
      const boneMult =
        this.glbEnabled && this.glbInstance?.bones.spine
          ? this.glbInstance.boneScaleComp
          : 1;
      this.wingsGroup.scale.setScalar(0.92 * boneMult);
      this.wingMat.color.set(cls.secondaryColor);
      this.wingMat.emissive.set(cls.primaryColor);
      this.wingMat.emissiveIntensity = 0.68;
      this.wingGlowMat.color.set(cls.accentColor);
      this.wingGlowMat.opacity = 0.5;
    } else {
      this.wingsGroup.visible = false;
    }

    // Faction / AI teammate floor ring
    const runeMat = this.floorRuneMesh.material as THREE.MeshBasicMaterial;
    if (opts.teamRingColor) {
      runeMat.color.set(opts.teamRingColor);
      runeMat.opacity = 0.72;
    } else {
      runeMat.opacity = 0.32;
      runeMat.color.set(cls.secondaryColor);
    }

    for (let i = 0; i < this.auraRings.length; i++) {
      this.auraRings[i].visible = false;
    }
    for (let i = 0; i < this.auraMotes.length; i++) {
      this.auraMotes[i].visible = false;
    }
    this.heroLight.intensity = 0; // Keep mobile WebGL light count lean!

    this.glbTintColor.set(opts.armorTint ?? cls.primaryColor);
    this.glbHasSpecialGlow = simSpecial;
    this.requestGlbModel(opts.classId);
    this.syncGlbMaterials();
  }

  animate(
    t: number,
    isMoving: boolean,
    animPhase: number,
    attackAnim: number,
    hitFlash: number,
    hasBuffs: boolean,
    isInIcarus = false
  ): void {
    // Controlled crimson hit-flash (restores cleanly to metallic armor emissive immediately!)
    const dt =
      this.lastAnimTime > 0
        ? Math.min(0.05, Math.max(0.001, t - this.lastAnimTime))
        : 0.016;
    this.lastAnimTime = t;

    if (hitFlash > 0) {
      this.armorMat.emissive.setHex(0xef4444);
      this.armorMat.emissiveIntensity = 0.65;
    } else {
      this.armorMat.emissive.copy(this.baseArmorEmissive);
      this.armorMat.emissiveIntensity = this.baseArmorEmissiveInt;
    }

    if (this.glbEnabled && this.glbInstance) {
      for (const mat of this.glbInstance.materials) {
        if (hitFlash > 0) {
          mat.emissive.setHex(0xef4444);
          mat.emissiveIntensity = 0.65;
        } else if (this.glbHasSpecialGlow && this.baseArmorEmissiveInt > 0) {
          mat.emissive.copy(this.baseArmorEmissive);
          mat.emissiveIntensity = this.baseArmorEmissiveInt * 0.72;
        } else {
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
        }
      }
    }

    const isMounted = this.activePetRig?.mode === 'mount';
    const isFlyingWithWings = this.wingsGroup.visible && !isMounted && (isInIcarus || isMoving);

    // 1. Posture & Leg/Torso Animation: Mounted vs Flying vs Ground Stride
    if (isMounted && this.activePetRig) {
      const isDinoHover = this.activePetRig.kind === 'dinorant' && isInIcarus;
      const mountBounce = isDinoHover
        ? 0.38 + Math.sin(t * 4.2) * 0.14
        : isMoving
          ? Math.abs(Math.cos(animPhase * 1.2)) * 0.12
          : Math.sin(t * 3.0) * 0.03;
      this.bodyPivot.position.y = this.activePetRig.riderHeight + mountBounce;
      this.leftLeg.rotation.x = -0.58;
      this.rightLeg.rotation.x = -0.58;
      this.leftLeg.rotation.z = 0.28;
      this.rightLeg.rotation.z = -0.28;
      this.leftArm.rotation.x = -0.45;
      this.rightArm.rotation.x = -0.35;
      this.torsoGroup.rotation.x = isMoving ? 0.16 : 0.04;
      this.torsoGroup.rotation.y = Math.sin(t * 2.2) * 0.05;
    } else if (isFlyingWithWings) {
      // Authentic MU Flying Hover Posture! (Dramatic high hover in Icarus, sleek glide on land)
      const baseHover = isInIcarus ? 0.56 : 0.22;
      const floatWave = Math.sin(t * (isInIcarus ? 3.8 : 5.2)) * (isInIcarus ? 0.14 : 0.07);
      this.bodyPivot.position.y = baseHover + floatWave;
      this.leftLeg.rotation.z = 0;
      this.rightLeg.rotation.z = 0;
      this.leftLeg.rotation.x = isMoving ? 0.42 : 0.18 + Math.sin(t * 3.2) * 0.08;
      this.rightLeg.rotation.x = isMoving ? 0.28 : 0.10 - Math.sin(t * 3.2) * 0.08;
      this.leftArm.rotation.x = isMoving ? 0.22 : Math.sin(t * 3.0) * 0.08;
      this.rightArm.rotation.x = -0.24 - Math.sin(t * 3.0) * 0.08;
      this.torsoGroup.rotation.x = isMoving ? 0.24 : 0.08;
      this.torsoGroup.rotation.y = Math.sin(t * 1.8) * 0.06;
    } else if (isMoving) {
      const stride = Math.sin(animPhase);
      this.leftLeg.rotation.z = 0;
      this.rightLeg.rotation.z = 0;
      this.leftLeg.rotation.x = stride * 0.72;
      this.rightLeg.rotation.x = -stride * 0.72;
      this.leftArm.rotation.x = -stride * 0.52;
      this.rightArm.rotation.x = stride * 0.45 - 0.25;
      this.bodyPivot.position.y = Math.abs(Math.cos(animPhase)) * 0.09;
      this.torsoGroup.rotation.x = 0.14;
      this.torsoGroup.rotation.y = Math.sin(animPhase) * 0.1;
    } else {
      const breathe = Math.sin(t * 3.0);
      this.leftLeg.rotation.z = 0;
      this.rightLeg.rotation.z = 0;
      this.leftLeg.rotation.x = 0;
      this.rightLeg.rotation.x = 0;
      this.leftArm.rotation.x = breathe * 0.06;
      this.rightArm.rotation.x = -0.22 - breathe * 0.06;
      this.bodyPivot.position.y = breathe * 0.03;
      this.torsoGroup.rotation.x = 0;
      this.torsoGroup.rotation.y = Math.sin(t * 1.4) * 0.05;
    }

    // Dynamic Attack / Skill Cast swing
    if (attackAnim > 0) {
      const p = 1 - attackAnim / 0.28;
      const swing = Math.sin(p * Math.PI);
      this.rightArm.rotation.x = -1.65 + swing * 2.45;
      this.rightArm.rotation.z = -0.3 + swing * 0.55;
      this.torsoGroup.rotation.y = -0.45 + swing * 0.95;
    } else {
      this.rightArm.rotation.z = 0;
    }

    // Route A: Drive skeletal GLB AnimationMixer + dynamic hover/mount & attack slash
    if (this.glbEnabled && this.glbInstance) {
      const inst = this.glbInstance;
      // Mirror mounted / flying vertical offset onto GLB root
      if (isMounted && this.activePetRig) {
        this.glbRoot.position.y = this.bodyPivot.position.y;
      } else if (isFlyingWithWings) {
        this.glbRoot.position.y = this.bodyPivot.position.y;
      } else {
        this.glbRoot.position.y = 0;
      }

      const wantMove = isMoving && !isMounted && !isFlyingWithWings;
      if (wantMove !== this.glbMovingState) {
        this.glbMovingState = wantMove;
        const fromAct = wantMove ? inst.actions.idle : inst.actions.run;
        const toAct = wantMove ? inst.actions.run : inst.actions.idle;
        if (toAct && toAct !== fromAct) {
          toAct.reset().fadeIn(0.16).play();
          if (fromAct) fromAct.fadeOut(0.16);
        }
      }

      inst.mixer.update(dt);

      // Dynamic combat slash twist on GLB wrapper + weapon socket so hits always feel weighty
      if (attackAnim > 0) {
        const p = 1 - attackAnim / 0.28;
        const swing = Math.sin(p * Math.PI);
        inst.wrapper.rotation.y = -0.35 + swing * 0.85;
        inst.wrapper.rotation.x = swing * 0.14;
      } else {
        inst.wrapper.rotation.y = 0;
        inst.wrapper.rotation.x = isFlyingWithWings && isMoving ? 0.16 : 0;
      }

      // Keep wing scale synced if boneScaleComp changed after async load
      if (this.wingsGroup.visible && inst.bones.spine) {
        const baseScale =
          this.activeWingGen === 3 ? 1.18 : this.activeWingGen === 2 ? 1.08 : 0.96;
        this.wingsGroup.scale.setScalar(baseScale * inst.boneScaleComp);
      }
    }

    // Wing flap animation (stronger majestic flaps in flight & higher wing generations)
    if (this.wingsGroup.visible) {
      const flapSpeed = isInIcarus ? 6.8 : isMoving ? 7.8 : 4.2;
      const flapAmp = this.activeWingGen === 3 ? 0.32 : this.activeWingGen === 2 ? 0.28 : 0.22;
      const flap = Math.sin(t * flapSpeed) * flapAmp;
      this.leftWingPivot.rotation.y = 0.24 + flap;
      this.rightWingPivot.rotation.y = -0.24 - flap;
      if (this.wingHaloRing) {
        this.wingHaloRing.rotation.z = t * 1.6;
      }
    }

    // Aura rings, floor rune & orbiting sparks
    this.floorRuneMesh.rotation.z = t * 1.2;
    (this.buffRingMesh.material as THREE.MeshBasicMaterial).opacity = hasBuffs
      ? 0.45 + 0.25 * Math.sin(t * 5)
      : 0;

    for (let i = 0; i < this.auraRings.length; i++) {
      const r = this.auraRings[i];
      if (!r.visible) continue;
      r.rotation.x = Math.PI * 0.35 + Math.sin(t * 1.7 + i * 1.4) * 0.55;
      r.rotation.y = t * (i % 2 === 0 ? 2.4 : -2.9) + i;
    }

    for (let i = 0; i < this.auraMotes.length; i++) {
      const m = this.auraMotes[i];
      if (!m.visible) continue;
      const a = t * 2.8 + (i / this.auraMotes.length) * Math.PI * 2;
      const rad = 0.78 + (i % 3) * 0.16;
      m.position.set(
        Math.cos(a) * rad,
        0.5 + ((t * 0.9 + i * 0.37) % 1.65),
        Math.sin(a) * rad
      );
    }

    // Animate active 3D Pet / Mount
    if (this.activePetRig) {
      this.activePetRig.animate(t, isMoving, animPhase, isInIcarus);
    }
  }
}

/**
 * Creates a proportioned, articulated 3D fantasy NPC (arms, pauldrons, cloak, robes, tools — zero chess-pawn cones!)
 */
export function createNpcRig(npc: NpcDef): THREE.Group {
  const g = new THREE.Group();
  const armorTex = getForgedArmorTextures();
  const robeMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(npc.color),
    map: armorTex.map,
    bumpMap: armorTex.bumpMap,
    bumpScale: 0.04,
    roughness: 0.55,
    metalness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e2230, roughness: 0.72, metalness: 0.2 });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xd4af37,
    metalness: 0.85,
    roughness: 0.24,
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe4b698, roughness: 0.55 });

  // Boots & lower robe / trousers
  for (const s of [-1, 1]) {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.26), darkMat);
    boot.position.set(s * 0.14, 0.11, 0.04);
    boot.castShadow = true;
    g.add(boot);
  }
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 0.86, 10), robeMat);
  lower.position.y = 0.56;
  lower.castShadow = true;
  g.add(lower);

  // Sculpted belt & sash
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.10, 10), trimMat);
  belt.position.y = 0.98;
  g.add(belt);

  // Torso tunic / blacksmith armor
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.23, 0.58, 10), robeMat);
  torso.position.y = 1.28;
  torso.scale.set(1.06, 1.0, 0.8);
  torso.castShadow = true;
  g.add(torso);

  // Flowing cloak behind back
  const cloak = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 1.15, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x1b1f2e, roughness: 0.8 })
  );
  cloak.position.set(0, 0.95, -0.24);
  cloak.rotation.x = 0.1;
  cloak.castShadow = true;
  g.add(cloak);

  // Articulated shoulders, arms & hands!
  for (const s of [-1, 1]) {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), trimMat);
    shoulder.position.set(s * 0.34, 1.48, 0);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.52, 8), robeMat);
    arm.position.set(s * 0.38, 1.22, 0.06);
    arm.rotation.z = s * 0.16;
    arm.rotation.x = -0.25;
    arm.castShadow = true;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), skinMat);
    hand.position.set(s * 0.41, 0.96, 0.14);
    g.add(shoulder, arm, hand);
  }

  // Sculpted head + hair/helm
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 10), skinMat);
  head.position.y = 1.76;
  head.scale.set(0.92, 1.06, 0.96);
  head.castShadow = true;
  g.add(head);

  if (npc.role === 'priestess') {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.19, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.45 })
    );
    hair.position.y = 1.78;
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 14), trimMat);
    crown.position.y = 1.92;
    crown.rotation.x = Math.PI * 0.5;
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 2.05, 8), trimMat);
    staff.position.set(0.42, 1.05, 0.16);
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 1),
      new THREE.MeshStandardMaterial({ color: 0xe9d5ff, emissive: 0xa855f7, emissiveIntensity: 1.2 })
    );
    orb.position.set(0.42, 2.12, 0.16);
    g.add(hair, crown, staff, orb);
  } else if (npc.role === 'blacksmith') {
    // Blacksmith Hans: bearded head + forged blacksmith warhammer!
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.20, 6), darkMat);
    beard.position.set(0, 1.62, 0.12);
    beard.rotation.x = Math.PI;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 6), darkMat);
    handle.position.set(0.44, 1.18, 0.28);
    handle.rotation.x = 0.75;
    const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.20, 0.36), trimMat);
    hammerHead.position.set(0.44, 1.48, 0.56);
    g.add(beard, handle, hammerHead);
  } else if (npc.role === 'goblin_preview' || npc.role === 'chaos_goblin') {
    // Chaos Goblin artisan: ornate gilded helm + glowing Chaos Forge crystal + pedestal
    const helm = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 6), trimMat);
    helm.position.y = 2.04;
    const forgeOrb = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf97316, emissiveIntensity: 1.35 })
    );
    forgeOrb.position.set(0.42, 1.16, 0.24);
    const chaosCauldron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.24, 0.55, 8),
      new THREE.MeshStandardMaterial({ color: 0x3b0764, emissive: 0x9333ea, emissiveIntensity: 0.65, metalness: 0.75, roughness: 0.25 })
    );
    chaosCauldron.position.set(-0.68, 0.28, 0.32);
    g.add(helm, forgeOrb, chaosCauldron);
  } else {
    // Merchant / Sea Priest: hooded cowl + glowing lantern
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(0.205, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.65),
      robeMat
    );
    hood.position.y = 1.79;
    const lantern = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.12, 0),
      new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0x38bdf8, emissiveIntensity: 1.2 })
    );
    lantern.position.set(0.42, 0.98, 0.24);
    g.add(hood, lantern);
  }

  // Ground golden NPC rune circle
  const rune = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 2.1),
    new THREE.MeshBasicMaterial({
      map: getRuneRingTexture(),
      color: new THREE.Color(npc.color),
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  rune.rotation.x = -Math.PI * 0.5;
  rune.position.y = 0.05;
  rune.name = 'npc_rune';
  g.add(rune);

  return g;
}
