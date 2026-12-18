import * as THREE from 'three';
import type { PetKind, PetMode } from '../../types/game';
import { getGlowSpriteTexture, getRuneRingTexture, getWingFeatherTexture } from './textures';

export interface PetRig3D {
  group: THREE.Group;
  kind: PetKind;
  mode: PetMode;
  riderHeight: number;
  animate: (t: number, isMoving: boolean, animPhase: number, isInIcarus: boolean) => void;
}

export function createPetRig(kind: PetKind): PetRig3D {
  switch (kind) {
    case 'angel':
      return buildGuardianAngelRig();
    case 'imp':
      return buildImpRig();
    case 'uniria':
      return buildUniriaRig();
    case 'dinorant':
      return buildDinorantRig();
    case 'fenrir':
      return buildFenrirRig();
  }
}

function buildGuardianAngelRig(): PetRig3D {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const whiteGoldMat = new THREE.MeshStandardMaterial({
    color: 0xfefce8,
    emissive: 0xfacc15,
    emissiveIntensity: 0.45,
    roughness: 0.25,
    metalness: 0.35,
  });
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.4,
    metalness: 0.9,
    roughness: 0.15,
  });
  const wingMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a,
    map: getWingFeatherTexture(),
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Flowing mini-angel robe + torso + head
  const robe = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 10), whiteGoldMat);
  robe.position.y = -0.05;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 10), whiteGoldMat);
  head.position.y = 0.20;
  const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 18), haloMat);
  haloRing.position.y = 0.35;
  haloRing.rotation.x = Math.PI * 0.5;
  body.add(robe, head, haloRing);

  // Articulated tiny angel wings
  const leftWing = new THREE.Group();
  const rightWing = new THREE.Group();
  leftWing.position.set(-0.06, 0.08, -0.06);
  rightWing.position.set(0.06, 0.08, -0.06);
  const lwPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.28), wingMat);
  lwPlane.position.set(-0.18, 0.04, 0);
  lwPlane.scale.x = -1;
  leftWing.add(lwPlane);
  const rwPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.28), wingMat);
  rwPlane.position.set(0.18, 0.04, 0);
  rightWing.add(rwPlane);
  body.add(leftWing, rightWing);

  // Soft radiant aura sprite
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getGlowSpriteTexture(),
      color: 0xfde047,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  glow.scale.set(0.92, 0.92, 1);
  body.add(glow);

  return {
    group,
    kind: 'angel',
    mode: 'follow',
    riderHeight: 0,
    animate: (t, isMoving) => {
      group.position.set(
        -0.88 + Math.cos(t * 2.4) * 0.14,
        1.98 + Math.sin(t * 3.8) * 0.14,
        -0.15 + Math.sin(t * 2.4) * 0.14
      );
      body.rotation.y = Math.sin(t * 1.8) * 0.35;
      const flap = Math.sin(t * (isMoving ? 14 : 9)) * 0.55;
      leftWing.rotation.y = 0.35 + flap;
      rightWing.rotation.y = -0.35 - flap;
      haloRing.rotation.z = t * 2.2;
    },
  };
}

function buildImpRig(): PetRig3D {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    emissive: 0x991b1b,
    emissiveIntensity: 0.75,
    roughness: 0.35,
    metalness: 0.25,
  });
  const darkHornMat = new THREE.MeshStandardMaterial({
    color: 0x1c1917,
    roughness: 0.4,
    metalness: 0.6,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    emissive: 0xef4444,
    emissiveIntensity: 0.75,
    side: THREE.DoubleSide,
    roughness: 0.4,
  });

  // Muscular miniature demon torso & head
  const torso = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 1), crimsonMat);
  torso.scale.set(1.0, 1.25, 0.9);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 10), crimsonMat);
  head.position.y = 0.21;
  body.add(torso, head);

  // Curved devil horns + glowing eyes
  for (const s of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 6), darkHornMat);
    horn.position.set(s * 0.08, 0.33, 0.01);
    horn.rotation.z = -s * 0.48;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), eyeMat);
    eye.position.set(s * 0.042, 0.22, 0.1);
    body.add(horn, eye);
  }

  // Barbed demon tail
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.28, 5), crimsonMat);
  tail.position.set(0, -0.14, -0.14);
  tail.rotation.x = -0.85;
  body.add(tail);

  // Spiked bat wings
  const leftWing = new THREE.Group();
  const rightWing = new THREE.Group();
  leftWing.position.set(-0.09, 0.09, -0.07);
  rightWing.position.set(0.09, 0.09, -0.07);
  const batShape = new THREE.PlaneGeometry(0.34, 0.24);
  const lw = new THREE.Mesh(batShape, wingMat);
  lw.position.set(-0.17, 0.03, 0);
  lw.rotation.z = 0.25;
  leftWing.add(lw);
  const rw = new THREE.Mesh(batShape, wingMat);
  rw.position.set(0.17, 0.03, 0);
  rw.rotation.z = -0.25;
  rightWing.add(rw);
  body.add(leftWing, rightWing);

  // Fiery glow sprite
  const fireGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getGlowSpriteTexture(),
      color: 0xf97316,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  fireGlow.scale.set(0.88, 0.88, 1);
  body.add(fireGlow);

  return {
    group,
    kind: 'imp',
    mode: 'follow',
    riderHeight: 0,
    animate: (t, isMoving) => {
      group.position.set(
        0.88 + Math.sin(t * 3.1) * 0.16,
        1.92 + Math.cos(t * 4.8) * 0.14,
        -0.08 + Math.cos(t * 3.1) * 0.16
      );
      body.rotation.y = Math.cos(t * 2.5) * 0.4;
      const flap = Math.sin(t * (isMoving ? 18 : 13)) * 0.62;
      leftWing.rotation.y = 0.28 + flap;
      rightWing.rotation.y = -0.28 - flap;
    },
  };
}

function buildUniriaRig(): PetRig3D {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
    roughness: 0.32,
    metalness: 0.25,
  });
  const maneMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.7,
    roughness: 0.35,
  });
  const hornMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    metalness: 0.88,
    roughness: 0.18,
  });

  // Sculpted equine barrel + chest + hindquarters
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.52, 1.38), coatMat);
  torso.position.set(0, 0.86, 0);
  torso.castShadow = true;
  body.add(torso);

  const saddle = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.1, 0.55),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.5, roughness: 0.4 })
  );
  saddle.position.set(0, 1.13, -0.05);
  body.add(saddle);

  // Arched neck & unicorn head + spiraling horn
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.65, 8), coatMat);
  neck.position.set(0, 1.24, 0.62);
  neck.rotation.x = 0.42;
  neck.castShadow = true;
  body.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.46), coatMat);
  head.position.set(0, 1.50, 0.86);
  head.rotation.x = 0.24;
  head.castShadow = true;
  body.add(head);

  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.45, 7), hornMat);
  horn.position.set(0, 1.72, 1.02);
  horn.rotation.x = 0.72;
  body.add(horn);

  // Flowing crystalline mane & tail
  const mane = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.58, 0.18), maneMat);
  mane.position.set(0, 1.32, 0.48);
  mane.rotation.x = 0.42;
  body.add(mane);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.68, 7), maneMat);
  tail.position.set(0, 0.74, -0.84);
  tail.rotation.x = -0.65;
  body.add(tail);

  // 4 Articulated Legs
  const legs: THREE.Group[] = [];
  const legCoords: Array<[number, number]> = [
    [-0.22, 0.5],
    [0.22, 0.5],
    [-0.22, -0.5],
    [0.22, -0.5],
  ];
  for (const [lx, lz] of legCoords) {
    const legPivot = new THREE.Group();
    legPivot.position.set(lx, 0.68, lz);
    const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.68, 7), coatMat);
    legMesh.position.y = -0.34;
    legMesh.castShadow = true;
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.1, 7), hornMat);
    hoof.position.y = -0.65;
    legPivot.add(legMesh, hoof);
    body.add(legPivot);
    legs.push(legPivot);
  }

  // Celestial cloud ring under hooves
  const auraRing = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 2.1),
    new THREE.MeshBasicMaterial({
      map: getRuneRingTexture(),
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  auraRing.rotation.x = -Math.PI * 0.5;
  auraRing.position.y = 0.04;
  group.add(auraRing);

  return {
    group,
    kind: 'uniria',
    mode: 'mount',
    riderHeight: 0.82,
    animate: (t, isMoving, animPhase) => {
      if (isMoving) {
        const g = Math.sin(animPhase * 1.15);
        legs[0].rotation.x = g * 0.65;
        legs[1].rotation.x = -g * 0.65;
        legs[2].rotation.x = -g * 0.65;
        legs[3].rotation.x = g * 0.65;
        body.position.y = Math.abs(Math.cos(animPhase * 1.15)) * 0.12;
        tail.rotation.x = -0.85 + Math.sin(t * 10) * 0.18;
      } else {
        for (const l of legs) l.rotation.x = 0;
        body.position.y = Math.sin(t * 2.8) * 0.03;
        tail.rotation.x = -0.65 + Math.sin(t * 3.5) * 0.1;
      }
      auraRing.rotation.z = t * 1.5;
    },
  };
}

function buildDinorantRig(): PetRig3D {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const scaleMat = new THREE.MeshStandardMaterial({
    color: 0x059669,
    emissive: 0x065f46,
    emissiveIntensity: 0.35,
    roughness: 0.42,
    metalness: 0.45,
  });
  const bellyGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 0.35,
    metalness: 0.78,
    roughness: 0.26,
  });
  const drakeWingMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x047857,
    emissiveIntensity: 0.6,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.9,
    map: getWingFeatherTexture(),
    alphaTest: 0.08,
  });

  // Muscular drake torso & golden breastplate
  const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.46, 1), scaleMat);
  torso.scale.set(0.95, 0.78, 1.55);
  torso.position.set(0, 0.88, 0);
  torso.castShadow = true;
  body.add(torso);

  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.54), bellyGoldMat);
  saddle.position.set(0, 1.18, -0.05);
  body.add(saddle);

  // Crested dragon neck & fierce drake head
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.62, 7), scaleMat);
  neck.position.set(0, 1.24, 0.62);
  neck.rotation.x = 0.5;
  body.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.52), scaleMat);
  head.position.set(0, 1.48, 0.92);
  head.castShadow = true;
  body.add(head);

  for (const s of [-1, 1]) {
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.32, 5), bellyGoldMat);
    crest.position.set(s * 0.12, 1.66, 0.78);
    crest.rotation.x = -0.55;
    crest.rotation.z = -s * 0.3;
    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    eye.position.set(s * 0.14, 1.53, 1.08);
    body.add(crest, eye);
  }

  // Sweeping ridged drake tail
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.85, -0.68);
  const tail1 = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.95, 6), scaleMat);
  tail1.rotation.x = -Math.PI * 0.56;
  tail1.position.set(0, -0.06, -0.45);
  tailGroup.add(tail1);
  body.add(tailGroup);

  // 2 Powerful Drake Hind Legs
  const legs: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(s * 0.32, 0.72, -0.08);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.68, 7), scaleMat);
    thigh.position.y = -0.32;
    thigh.castShadow = true;
    const claw = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.30), bellyGoldMat);
    claw.position.set(0, -0.66, 0.06);
    leg.add(thigh, claw);
    body.add(leg);
    legs.push(leg);
  }

  // Articulated Flying Drake Wings (can fly into Icarus!)
  const leftWing = new THREE.Group();
  const rightWing = new THREE.Group();
  leftWing.position.set(-0.34, 1.08, 0.1);
  rightWing.position.set(0.34, 1.08, 0.1);

  const lw = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.95), drakeWingMat);
  lw.position.set(-0.72, 0.2, -0.1);
  lw.scale.x = -1;
  leftWing.add(lw);

  const rw = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 0.95), drakeWingMat);
  rw.position.set(0.72, 0.2, -0.1);
  rightWing.add(rw);
  body.add(leftWing, rightWing);

  return {
    group,
    kind: 'dinorant',
    mode: 'mount',
    riderHeight: 0.90,
    animate: (t, isMoving, animPhase, isInIcarus) => {
      const hover = isInIcarus ? 0.38 + Math.sin(t * 4.2) * 0.14 : isMoving ? Math.abs(Math.cos(animPhase)) * 0.12 : Math.sin(t * 3.0) * 0.06;
      body.position.y = hover;
      const flapSpeed = isInIcarus ? 7.8 : isMoving ? 8.5 : 4.5;
      const flapAmp = isInIcarus ? 0.42 : 0.26;
      const flap = Math.sin(t * flapSpeed) * flapAmp;
      leftWing.rotation.z = 0.25 + flap;
      rightWing.rotation.z = -0.25 - flap;

      if (isMoving && !isInIcarus) {
        const stride = Math.sin(animPhase);
        legs[0].rotation.x = stride * 0.55;
        legs[1].rotation.x = -stride * 0.55;
      } else {
        legs[0].rotation.x = isInIcarus ? 0.45 : 0;
        legs[1].rotation.x = isInIcarus ? 0.45 : 0;
      }
      tailGroup.rotation.y = Math.sin(t * 5) * 0.22;
    },
  };
}

function buildFenrirRig(): PetRig3D {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const crimsonFurMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.42,
    roughness: 0.5,
    metalness: 0.25,
  });
  const steelBardingMat = new THREE.MeshStandardMaterial({
    color: 0x27272a,
    metalness: 0.88,
    roughness: 0.22,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
    metalness: 0.9,
    roughness: 0.18,
  });
  const flameMat = new THREE.MeshBasicMaterial({
    color: 0xfb923c,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  // Armored War-Wolf Torso + Gilded Battle Barding
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 1.56), crimsonFurMat);
  torso.position.set(0, 0.86, 0);
  torso.castShadow = true;
  body.add(torso);

  const armorBack = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.24, 1.05), steelBardingMat);
  armorBack.position.set(0, 1.05, 0.04);
  body.add(armorBack);

  const goldCrest = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.65), goldTrimMat);
  goldCrest.position.set(0, 1.18, -0.04);
  body.add(goldCrest);

  // Fierce Armored Fenrir Head + Curved Battle Horns + Blazing Eyes
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.56), steelBardingMat);
  head.position.set(0, 1.24, 0.96);
  head.castShadow = true;
  body.add(head);

  const snout = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.36), crimsonFurMat);
  snout.position.set(0, 1.15, 1.28);
  body.add(snout);

  for (const s of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.42, 6), goldTrimMat);
    horn.position.set(s * 0.22, 1.46, 0.84);
    horn.rotation.x = -0.62;
    horn.rotation.z = -s * 0.42;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), flameMat);
    eye.position.set(s * 0.14, 1.28, 1.24);
    body.add(horn, eye);
  }

  // Blazing Shoulder Flame Spikes + Fiery Tail
  for (let i = 0; i < 4; i++) {
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.38, 5), flameMat);
    spike.position.set((i % 2 === 0 ? -1 : 1) * 0.34, 1.22, 0.56 - Math.floor(i / 2) * 0.35);
    spike.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.4;
    spike.rotation.x = -0.3;
    body.add(spike);
  }

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.85, 6), flameMat);
  tail.position.set(0, 0.96, -1.04);
  tail.rotation.x = -0.95;
  body.add(tail);

  // 4 Armored Fast-Running Wolf Legs
  const legs: THREE.Group[] = [];
  const coords: Array<[number, number]> = [
    [-0.28, 0.58],
    [0.28, 0.58],
    [-0.28, -0.58],
    [0.28, -0.58],
  ];
  for (const [lx, lz] of coords) {
    const legPivot = new THREE.Group();
    legPivot.position.set(lx, 0.68, lz);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.68, 7), crimsonFurMat);
    upper.position.y = -0.34;
    upper.castShadow = true;
    const greave = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.22), goldTrimMat);
    greave.position.set(0, -0.56, 0.04);
    legPivot.add(upper, greave);
    body.add(legPivot);
    legs.push(legPivot);
  }

  // Blazing Speed Ring Aura beneath Fenrir
  const speedRing = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 2.55),
    new THREE.MeshBasicMaterial({
      map: getRuneRingTexture(),
      color: 0xf97316,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  speedRing.rotation.x = -Math.PI * 0.5;
  speedRing.position.y = 0.05;
  group.add(speedRing);

  return {
    group,
    kind: 'fenrir',
    mode: 'mount',
    riderHeight: 0.92,
    animate: (t, isMoving, animPhase) => {
      if (isMoving) {
        const sprint = Math.sin(animPhase * 1.45);
        legs[0].rotation.x = sprint * 0.78;
        legs[1].rotation.x = sprint * 0.72;
        legs[2].rotation.x = -sprint * 0.78;
        legs[3].rotation.x = -sprint * 0.72;
        body.position.y = Math.abs(Math.cos(animPhase * 1.45)) * 0.14;
        body.rotation.x = Math.sin(animPhase * 1.45) * 0.07;
      } else {
        for (const l of legs) l.rotation.x = 0;
        body.position.y = Math.sin(t * 3.2) * 0.035;
        body.rotation.x = 0;
      }
      tail.rotation.y = Math.sin(t * 8.5) * 0.24;
      speedRing.rotation.z = -t * 2.6;
    },
  };
}
