import * as THREE from 'three';
import { CLASSES } from '../../data/classes';
import { getGlowTier } from '../../data/enhancement';
import { getItemTemplate } from '../../data/items';
import type { ClassId, NpcDef, PetKind, PlayerSaveData } from '../../types/game';
import { createPetRig, type PetRig3D } from './petMesh';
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

    // Ornate chest plate chevron + glowing core gem
    const breastTrim = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), this.trimMat);
    breastTrim.position.set(0, 0.36, 0.21);
    breastTrim.scale.set(1.15, 1.35, 0.38);
    this.torsoGroup.add(breastTrim);

    const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), this.weaponGlowMat);
    coreGem.position.set(0, 0.38, 0.27);
    this.torsoGroup.add(coreGem);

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

    const face = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 10), skinMat);
    face.position.y = 0.20;
    face.scale.set(0.92, 1.08, 0.96);
    face.castShadow = true;
    this.headGroup.add(face);

    // Armored Helm Dome + Visor Guard + Crest
    const helm = new THREE.Mesh(
      new THREE.SphereGeometry(0.195, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
      this.armorMat
    );
    helm.position.y = 0.22;
    helm.castShadow = true;
    this.headGroup.add(helm);

    const visor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), this.trimMat);
    visor.position.set(0, 0.24, 0.13);
    this.headGroup.add(visor);

    // Swept knight horns / crest plumes on helmet
    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.24, 6), this.trimMat);
      horn.position.set(side * 0.16, 0.36, -0.02);
      horn.rotation.z = -side * 0.55;
      horn.rotation.x = -0.25;
      this.headGroup.add(horn);
    }

    // === ARMS & BOLD MU PAULDRONS ===
    const buildArm = (pivot: THREE.Group, side: -1 | 1, socket: THREE.Group) => {
      pivot.position.set(side * 0.40, 0.50, 0);
      // Multi-layered spiked MU pauldron
      const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), this.armorMat);
      pauldron.scale.set(1.18, 0.88, 1.05);
      pauldron.position.set(side * 0.04, 0.05, 0);
      pauldron.castShadow = true;
      pivot.add(pauldron);

      const pauldronRim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 6, 12), this.trimMat);
      pauldronRim.position.set(side * 0.04, 0.02, 0);
      pauldronRim.rotation.x = Math.PI * 0.5;
      pivot.add(pauldronRim);

      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.19, 5), this.trimMat);
      spike.position.set(side * 0.14, 0.19, 0);
      spike.rotation.z = -side * 0.65;
      pivot.add(spike);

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

  private rebuildWeaponMesh(classId: ClassId): void {
    this.weaponSocket.clear();
    if (classId === 'dw') {
      // Ornate Crystal Staff
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.042, 1.75, 8), this.trimMat);
      shaft.position.set(0, 0.42, 0.08);
      shaft.rotation.x = 0.22;
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 1), this.weaponGlowMat);
      orb.position.set(0, 1.32, 0.27);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: getGlowSpriteTexture(),
          color: 0x38bdf8,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.copy(orb.position);
      halo.scale.set(0.85, 0.85, 1);
      this.weaponSocket.add(shaft, orb, halo);
    } else if (classId === 'fe') {
      // Curved Luminous Elf Bow
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.036, 8, 18, Math.PI * 1.05), this.trimMat);
      bow.position.set(0, 0.1, 0.22);
      bow.rotation.y = Math.PI * 0.5;
      bow.rotation.z = -Math.PI * 0.52;
      const arrow = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.95, 6), this.weaponGlowMat);
      arrow.position.set(0, 0.1, 0.36);
      arrow.rotation.x = Math.PI * 0.5;
      this.weaponSocket.add(bow, arrow);
    } else if (classId === 'dl') {
      // Royal Golden Scepter
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.15, 8), this.trimMat);
      shaft.position.set(0, 0.35, 0.14);
      shaft.rotation.x = 0.45;
      const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), this.weaponGlowMat);
      head.position.set(0, 0.88, 0.38);
      this.weaponSocket.add(shaft, head);
    } else {
      // DK / MG Broad Fantasy Greatsword
      const isMg = classId === 'mg';
      const bladeLen = isMg ? 1.52 : 1.32;
      const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.32, 8), this.trimMat);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.075, 0.09), this.trimMat);
      guard.position.y = 0.16;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.14, bladeLen, 0.04), this.weaponMat);
      blade.position.y = 0.18 + bladeLen * 0.5;
      blade.castShadow = true;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.098, 0.28, 4), this.weaponMat);
      tip.position.y = 0.18 + bladeLen + 0.14;
      tip.rotation.y = Math.PI * 0.25;
      const edgeGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.045, bladeLen * 0.94, 0.055),
        this.weaponGlowMat
      );
      edgeGlow.position.y = blade.position.y;

      const sword = new THREE.Group();
      sword.add(hilt, guard, blade, tip, edgeGlow);
      sword.rotation.x = 1.02; // Held forward heroically
      this.weaponSocket.add(sword);
    }
  }

  private rebuildShieldMesh(hasShield: boolean, colorHex: string, accentHex: string): void {
    this.shieldSocket.clear();
    if (!hasShield) return;
    const mat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      metalness: 0.82,
      roughness: 0.24,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accentHex),
      metalness: 0.9,
      roughness: 0.2,
    });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.24, 0.07, 6), mat);
    plate.rotation.x = Math.PI * 0.5;
    plate.scale.set(0.82, 1.0, 1.25);
    plate.position.set(-0.08, 0.12, 0.08);
    plate.castShadow = true;
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), rimMat);
    boss.position.set(-0.08, 0.12, 0.14);
    this.shieldSocket.add(plate, boss);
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

    // Authentic +3..+15 Glow Ladder on Armor & Weapon PBR Materials (rich metallic sheen, NEVER flat whiteout!)
    const glow = getGlowTier(maxEnh);
    const wpnGlow = getGlowTier(weapon?.enhanceLevel ?? 0);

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

    this.rebuildWeaponMesh(player.classId);
    this.rebuildShieldMesh(Boolean(shieldTpl), shieldTpl?.color ?? '#64748b', shieldTpl?.accentColor ?? '#e2e8f0');

    // Wings visual geometry, splendor & glow by Generation (Gen 1 / Gen 2 / Gen 3)
    if (wingsTpl) {
      const gen: 1 | 2 | 3 = wingsTpl.wingGen ?? (wingsTpl.tier >= 7 ? 3 : wingsTpl.tier >= 5 ? 2 : 1);
      this.rebuildWingGeometry(gen);
      this.wingsGroup.visible = true;
      const scale = gen === 3 ? 1.18 : gen === 2 ? 1.08 : 0.96;
      this.wingsGroup.scale.setScalar(scale);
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

    this.rebuildWeaponMesh(opts.classId);
    this.rebuildShieldMesh(opts.classId === 'dk', cls.primaryColor, cls.secondaryColor);

    if (opts.hasWings) {
      this.rebuildWingGeometry(opts.enhanceLevel >= 11 ? 2 : 1);
      this.wingsGroup.visible = true;
      this.wingsGroup.scale.setScalar(0.92);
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
    if (hitFlash > 0) {
      this.armorMat.emissive.setHex(0xef4444);
      this.armorMat.emissiveIntensity = 0.65;
    } else {
      this.armorMat.emissive.copy(this.baseArmorEmissive);
      this.armorMat.emissiveIntensity = this.baseArmorEmissiveInt;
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
