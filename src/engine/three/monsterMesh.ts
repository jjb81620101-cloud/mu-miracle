import * as THREE from 'three';
import type { MonsterTemplate } from '../../types/game';
import {
  getGlowSpriteTexture,
  getMonsterScaleTextures,
  getRuneRingTexture,
  getWingFeatherTexture,
} from './textures';

export interface MonsterRig {
  group: THREE.Group;
  body: THREE.Group;
  primaryMat: THREE.MeshStandardMaterial;
  secondaryMat: THREE.MeshStandardMaterial;
  baseEmissiveHex: number;
  baseEmissiveInt: number;
  animParts: {
    legs?: THREE.Group[];
    leftWing?: THREE.Group;
    rightWing?: THREE.Group;
    tailSegs?: THREE.Group[];
    hydraNecks?: Array<{ base: THREE.Group; mid: THREE.Group; head: THREE.Group; phase: number }>;
    weaponArm?: THREE.Group;
    bossRune?: THREE.Mesh;
    targetRing?: THREE.Mesh;
    beamGroup?: THREE.Group;
  };
  heightOffset: number; // for projecting HP bar cleanly above head
}

export function createMonsterRig(tpl: MonsterTemplate): MonsterRig {
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const useScales =
    tpl.bodyStyle === 'hydra' ||
    tpl.bodyStyle === 'bahamut' ||
    tpl.bodyStyle === 'dragon_bud' ||
    tpl.bodyStyle === 'drakan' ||
    tpl.bodyStyle === 'phoenix';
  const scaleTex = useScales ? getMonsterScaleTextures() : null;

  const primaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(tpl.colorPrimary),
    map: scaleTex?.map ?? null,
    bumpMap: scaleTex?.bumpMap ?? null,
    bumpScale: useScales ? 0.12 : 0,
    roughness: useScales ? 0.30 : tpl.isBoss ? 0.36 : 0.52,
    metalness: tpl.bodyStyle === 'death_knight' || tpl.bodyStyle === 'skeleton' ? 0.72 : useScales ? 0.38 : 0.25,
    emissive: new THREE.Color(tpl.glowColor ?? '#000000'),
    emissiveIntensity: tpl.isBoss ? 0.18 : 0.05,
  });

  const secondaryMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(tpl.colorSecondary),
    roughness: 0.30,
    metalness: 0.62,
    emissive: new THREE.Color(tpl.glowColor ?? tpl.colorSecondary),
    emissiveIntensity: tpl.isBoss ? 0.38 : 0.16,
  });

  const eyeMat = new THREE.MeshBasicMaterial({
    color: tpl.isBoss ? 0xfef08a : 0xff3b30,
  });

  const animParts: MonsterRig['animParts'] = {};
  let heightOffset = 2.0;

  // Target selection ring (shown when targeted)
  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.68, 0.84, 28),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  targetRing.rotation.x = -Math.PI * 0.5;
  targetRing.position.y = 0.05;
  targetRing.visible = false;
  group.add(targetRing);
  animParts.targetRing = targetRing;

  // Boss glowing floor rune circle
  if (tpl.isBoss) {
    const bossRune = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({
        map: getRuneRingTexture(),
        color: new THREE.Color(tpl.glowColor ?? '#f97316'),
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    bossRune.rotation.x = -Math.PI * 0.5;
    bossRune.position.y = 0.04;
    group.add(bossRune);
    animParts.bossRune = bossRune;
  }

  switch (tpl.bodyStyle) {
    case 'spider': {
      heightOffset = 1.25;
      // Cephalothorax + large veined abdomen
      const abdomen = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), primaryMat);
      abdomen.position.set(0, 0.48, -0.34);
      abdomen.scale.set(0.95, 0.82, 1.28);
      abdomen.castShadow = true;
      body.add(abdomen);

      // Venom stripes on abdomen
      const stripe = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), secondaryMat);
      stripe.position.set(0, 0.78, -0.34);
      stripe.scale.set(0.7, 0.35, 1.3);
      body.add(stripe);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), primaryMat);
      head.position.set(0, 0.42, 0.22);
      head.castShadow = true;
      body.add(head);

      // Eyes & fangs
      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat);
        eye.position.set(s * 0.11, 0.49, 0.44);
        const fang = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.19, 5), secondaryMat);
        fang.position.set(s * 0.09, 0.28, 0.48);
        fang.rotation.x = 2.6;
        body.add(eye, fang);
      }

      // 8 Articulated 2-segment spider legs!
      const legs: THREE.Group[] = [];
      for (let side of [-1, 1]) {
        for (let idx = 0; idx < 4; idx++) {
          const legPivot = new THREE.Group();
          legPivot.position.set(side * 0.24, 0.42, 0.18 - idx * 0.18);
          legPivot.rotation.y = side * (0.45 - idx * 0.32);

          const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.56, 6), primaryMat);
          femur.position.set(side * 0.22, 0.14, 0);
          femur.rotation.z = -side * 1.05;
          femur.castShadow = true;

          const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.015, 0.68, 6), primaryMat);
          tibia.position.set(side * 0.56, -0.14, 0);
          tibia.rotation.z = side * 0.34;
          tibia.castShadow = true;

          legPivot.add(femur, tibia);
          body.add(legPivot);
          legs.push(legPivot);
        }
      }
      animParts.legs = legs;
      break;
    }

    case 'hydra': {
      // COLOSSAL DEEP-SEA HYDRA / NINE-HEADED HYDRA BOSS (Mu_sea.wmv tribute!)
      const isNine = tpl.id === 'nine_head_hydra';
      const scale = isNine ? 1.25 : 1.08;
      heightOffset = 4.2 * scale;
      body.scale.setScalar(scale);

      // Sculpted organic sea-monster hull with undulating fins & jagged tentacle-skirt
      const baseBody = new THREE.Mesh(new THREE.DodecahedronGeometry(1.08, 1), primaryMat);
      baseBody.position.y = 0.72;
      baseBody.scale.set(1.18, 0.85, 1.05);
      baseBody.castShadow = true;
      body.add(baseBody);

      // Glowing bioluminescent under-fins & spiky kraken tendrils around base
      for (let f = 0; f < 8; f++) {
        const a = (f / 8) * Math.PI * 2;
        const tendril = new THREE.Mesh(new THREE.ConeGeometry(0.24, 1.15, 5), primaryMat);
        tendril.position.set(Math.cos(a) * 1.15, 0.38, Math.sin(a) * 1.05);
        tendril.rotation.z = -Math.cos(a) * 1.12;
        tendril.rotation.x = Math.sin(a) * 1.12;
        tendril.castShadow = true;
        body.add(tendril);

        const spine = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.68, 4), secondaryMat);
        spine.position.set(Math.cos(a) * 0.96, 1.12, Math.sin(a) * 0.88);
        spine.rotation.z = -Math.cos(a) * 0.62;
        spine.rotation.x = Math.sin(a) * 0.62;
        body.add(spine);
      }

      // 3 (Sea Demon Hydra) or 5 (Nine-Headed Hydra) articulated multi-segment serpentine dragon necks!
      const headCount = isNine ? 5 : 3;
      const necks: NonNullable<MonsterRig['animParts']['hydraNecks']> = [];

      for (let h = 0; h < headCount; h++) {
        const spread = (h - (headCount - 1) * 0.5) / Math.max(1, (headCount - 1) * 0.5);
        const isCenter = h === Math.floor(headCount / 2);

        const base = new THREE.Group();
        base.position.set(spread * 0.78, 1.24, isCenter ? 0.24 : -0.05);
        base.rotation.z = -spread * 0.34;
        base.rotation.x = 0.22;

        const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.95, 8), primaryMat);
        seg1.position.y = 0.45;
        seg1.castShadow = true;
        base.add(seg1);

        const mid = new THREE.Group();
        mid.position.set(0, 0.88, 0);
        const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.88, 8), primaryMat);
        seg2.position.y = 0.42;
        seg2.castShadow = true;
        // Glowing dorsal fin along neck
        const neckFin = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45, 4), secondaryMat);
        neckFin.position.set(0, 0.42, -0.22);
        neckFin.rotation.x = -0.9;
        mid.add(seg2, neckFin);
        base.add(mid);

        const headGrp = new THREE.Group();
        headGrp.position.set(0, 0.86, 0.08);
        // Sculpted tapered dragon-serpent snout, flared sea-frill crest & fanged jaw
        const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 1), primaryMat);
        cranium.position.set(0, 0.14, 0.08);
        cranium.scale.set(0.95, 0.78, 1.2);
        cranium.castShadow = true;
        const snout = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.56, 6), primaryMat);
        snout.position.set(0, 0.12, 0.42);
        snout.rotation.x = Math.PI * 0.5;
        snout.scale.set(1.0, 1.0, 0.65);
        const lowerJaw = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.48, 5), primaryMat);
        lowerJaw.position.set(0, -0.06, 0.36);
        lowerJaw.rotation.x = Math.PI * 0.58;
        // Flared bioluminescent dragon neck-frills!
        const frill = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.58), secondaryMat);
        frill.material = new THREE.MeshStandardMaterial({
          color: new THREE.Color(tpl.colorSecondary),
          emissive: new THREE.Color(tpl.glowColor ?? tpl.colorSecondary),
          emissiveIntensity: 0.45,
          map: getWingFeatherTexture(),
          alphaTest: 0.1,
          transparent: true,
          side: THREE.DoubleSide,
        });
        frill.position.set(0, 0.2, -0.14);
        // Glowing beam charge orb inside dragon mouth!
        const mawGlow = new THREE.Mesh(
          new THREE.SphereGeometry(0.12, 8, 8),
          new THREE.MeshBasicMaterial({ color: isNine ? 0x38bdf8 : 0xff5252 })
        );
        mawGlow.position.set(0, 0.03, 0.44);
        headGrp.add(cranium, snout, lowerJaw, frill, mawGlow);

        for (const s of [-1, 1]) {
          const horn = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.46, 5), secondaryMat);
          horn.position.set(s * 0.2, 0.34, -0.04);
          horn.rotation.x = -0.65;
          horn.rotation.z = -s * 0.35;
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), eyeMat);
          eye.position.set(s * 0.19, 0.22, 0.34);
          headGrp.add(horn, eye);
        }

        mid.add(headGrp);
        body.add(base);
        necks.push({ base, mid, head: headGrp, phase: h * 1.35 });
      }
      animParts.hydraNecks = necks;

      // 3D Hydro-Laser / Crimson Beam mesh (activated when Hydra attacks!)
      const beamGroup = new THREE.Group();
      beamGroup.position.set(0, 2.75 * scale, 0.65);
      const outerBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.34, 1, 10, 1, true),
        new THREE.MeshBasicMaterial({
          color: isNine ? 0x22d3ee : 0xef4444,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      outerBeam.rotation.x = Math.PI * 0.5;
      outerBeam.position.z = 0.5;

      const coreBeam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.10, 0.12, 1, 8, 1, true),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      coreBeam.rotation.x = Math.PI * 0.5;
      coreBeam.position.z = 0.5;
      beamGroup.add(outerBeam, coreBeam);
      beamGroup.visible = false;
      group.add(beamGroup);
      animParts.beamGroup = beamGroup;
      break;
    }

    case 'valkyrie': {
      // ATLANS SILVER VALKYRIE (小銀弓): Siren/Mermaid Archer with iridescent fish tail & silver bow!
      heightOffset = 2.45;
      const skinMat = new THREE.MeshStandardMaterial({ color: 0xcbe8f6, roughness: 0.42, metalness: 0.15 });

      // Flowing articulated iridescent mermaid fish tail curving behind!
      const tailSegs: THREE.Group[] = [];
      let parent: THREE.Object3D = body;
      let y = 0.96;
      let z = 0;
      for (let i = 0; i < 4; i++) {
        const seg = new THREE.Group();
        seg.position.set(0, i === 0 ? y : -0.34, i === 0 ? z : -0.14);
        const rTop = 0.24 - i * 0.04;
        const rBot = 0.20 - i * 0.04;
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, 0.42, 8), primaryMat);
        mesh.position.y = -0.18;
        mesh.rotation.x = 0.42;
        mesh.castShadow = true;
        seg.add(mesh);

        if (i === 3) {
          // Wide glowing translucent caudal mermaid tail fin!
          const fin = new THREE.Mesh(
            new THREE.ConeGeometry(0.46, 0.52, 4),
            secondaryMat
          );
          fin.position.set(0, -0.42, -0.18);
          fin.rotation.x = 1.25;
          fin.scale.set(1.25, 1.0, 0.24);
          seg.add(fin);
        }

        parent.add(seg);
        parent = seg;
        tailSegs.push(seg);
      }
      animParts.tailSegs = tailSegs;

      // Armored Siren upper torso
      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.56, 8), secondaryMat);
      torso.position.y = 1.26;
      torso.castShadow = true;
      body.add(torso);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), skinMat);
      head.position.y = 1.72;
      body.add(head);

      // Sea-fin headdress crest
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.36, 5), secondaryMat);
      crest.position.set(0, 1.92, -0.05);
      crest.rotation.x = -0.35;
      body.add(crest);

      // Luminous Silver Sea Bow held forward
      const arm = new THREE.Group();
      arm.position.set(0.28, 1.38, 0.16);
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.032, 6, 16, Math.PI * 1.05), secondaryMat);
      bow.rotation.y = Math.PI * 0.5;
      bow.rotation.z = -Math.PI * 0.52;
      arm.add(bow);
      body.add(arm);
      animParts.weaponArm = arm;
      break;
    }

    case 'bahamut': {
      // Armored Atlans deep-sea predatory drake-fish
      heightOffset = 1.95;
      const hull = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), primaryMat);
      hull.position.set(0, 0.92, 0.05);
      hull.scale.set(0.86, 0.72, 1.55);
      hull.castShadow = true;
      body.add(hull);

      // Bioluminescent dorsal crest spines
      for (let i = 0; i < 4; i++) {
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.45 - i * 0.05, 4), secondaryMat);
        fin.position.set(0, 1.32 - i * 0.05, 0.35 - i * 0.28);
        fin.rotation.x = -0.4;
        body.add(fin);
      }

      // Sweeping tail fin
      const tailPivot = new THREE.Group();
      tailPivot.position.set(0, 0.92, -0.72);
      const tailBlade = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 4), secondaryMat);
      tailBlade.rotation.x = -Math.PI * 0.5;
      tailBlade.scale.set(0.24, 1.0, 1.15);
      tailBlade.position.z = -0.32;
      tailPivot.add(tailBlade);
      body.add(tailPivot);
      animParts.tailSegs = [tailPivot];

      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 6), eyeMat);
        eye.position.set(s * 0.26, 1.02, 0.65);
        body.add(eye);
      }
      break;
    }

    case 'dragon_bud':
    case 'drakan':
    case 'phoenix': {
      const scale = tpl.bodyStyle === 'phoenix' ? 1.55 : tpl.bodyStyle === 'drakan' ? 1.25 : 0.78;
      heightOffset = 2.6 * scale;
      body.scale.setScalar(scale);

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.95, 8), primaryMat);
      torso.position.set(0, 1.15, 0);
      torso.rotation.x = 0.75;
      torso.castShadow = true;
      body.add(torso);

      const head = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 6), primaryMat);
      head.position.set(0, 1.62, 0.56);
      head.rotation.x = Math.PI * 0.48;
      body.add(head);

      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), eyeMat);
        eye.position.set(s * 0.14, 1.68, 0.66);
        body.add(eye);
      }

      // Flapping 3D sculpted membrane wings!
      const makeWing = (side: -1 | 1) => {
        const pivot = new THREE.Group();
        pivot.position.set(side * 0.28, 1.38, 0.1);
        const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.25, 6), secondaryMat);
        spar.position.set(side * 0.56, 0.22, -0.08);
        spar.rotation.z = -side * 1.18;
        const membrane = new THREE.Mesh(
          new THREE.ConeGeometry(0.76, 1.35, 3),
          new THREE.MeshStandardMaterial({
            color: new THREE.Color(tpl.colorSecondary),
            emissive: new THREE.Color(tpl.glowColor ?? tpl.colorSecondary),
            emissiveIntensity: tpl.bodyStyle === 'phoenix' ? 1.0 : 0.32,
            roughness: 0.35,
            side: THREE.DoubleSide,
          })
        );
        membrane.position.set(side * 0.68, 0.05, -0.14);
        membrane.rotation.z = -side * 1.45;
        membrane.scale.set(0.95, 1.0, 0.12);
        membrane.castShadow = true;
        pivot.add(spar, membrane);
        body.add(pivot);
        return pivot;
      };
      animParts.leftWing = makeWing(-1);
      animParts.rightWing = makeWing(1);

      const tail = new THREE.Group();
      tail.position.set(0, 0.85, -0.45);
      const tMesh = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.1, 6), primaryMat);
      tMesh.rotation.x = -1.25;
      tMesh.position.set(0, -0.12, -0.48);
      tail.add(tMesh);
      body.add(tail);
      animParts.tailSegs = [tail];
      break;
    }

    default: {
      // Humanoid / Armored Demon / Skeleton / Bull / Yeti / Ice Queen / Gorgon / Death Knight / Balrog
      const scale = tpl.isBoss ? 1.42 : tpl.bodyStyle === 'death_knight' || tpl.bodyStyle === 'yeti' ? 1.15 : 0.96;
      heightOffset = 2.45 * scale;
      body.scale.setScalar(scale);

      const legs: THREE.Group[] = [];
      for (const s of [-1, 1]) {
        const leg = new THREE.Group();
        leg.position.set(s * 0.20, 0.85, 0);
        const lMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.82, 7), primaryMat);
        lMesh.position.y = -0.41;
        lMesh.castShadow = true;
        leg.add(lMesh);
        body.add(leg);
        legs.push(leg);
      }
      animParts.legs = legs;

      const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.25, 0.72, 8), primaryMat);
      torso.position.y = 1.24;
      torso.scale.set(1.12, 1.0, 0.82);
      torso.castShadow = true;
      body.add(torso);

      // Spiked shoulder pauldrons
      for (const s of [-1, 1]) {
        const sh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), secondaryMat);
        sh.position.set(s * 0.46, 1.50, 0);
        sh.castShadow = true;
        body.add(sh);
      }

      // Head + Horns / Crown
      const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 1), primaryMat);
      head.position.y = 1.82;
      head.castShadow = true;
      body.add(head);

      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), eyeMat);
        eye.position.set(s * 0.09, 1.85, 0.19);
        body.add(eye);
        if (tpl.bodyStyle === 'bull' || tpl.bodyStyle === 'balrog' || tpl.bodyStyle === 'gorgon' || tpl.bodyStyle === 'death_knight') {
          const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.38, 5), secondaryMat);
          horn.position.set(s * 0.20, 2.02, 0.04);
          horn.rotation.z = -s * 0.55;
          horn.rotation.x = 0.25;
          body.add(horn);
        }
      }

      // Weapon arm (Battle Axe / Dark Greatsword / Frost Scepter)
      const wArm = new THREE.Group();
      wArm.position.set(0.48, 1.44, 0.08);
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.042, 1.35, 6), secondaryMat);
      shaft.position.set(0, -0.15, 0.28);
      shaft.rotation.x = 0.95;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.54, 0.06), secondaryMat);
      blade.position.set(0, 0.28, 0.72);
      blade.rotation.x = 0.95;
      wArm.add(shaft, blade);
      body.add(wArm);
      animParts.weaponArm = wArm;
      break;
    }
  }

  // Boss glowing aura sprite behind torso
  if (tpl.isBoss) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: getGlowSpriteTexture(),
        color: new THREE.Color(tpl.glowColor ?? '#f97316'),
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    aura.position.y = heightOffset * 0.48;
    aura.scale.set(3.2, 3.2, 1);
    body.add(aura);
  }

  return {
    group,
    body,
    primaryMat,
    secondaryMat,
    baseEmissiveHex: new THREE.Color(tpl.glowColor ?? '#000000').getHex(),
    baseEmissiveInt: tpl.isBoss ? 0.28 : 0.06,
    animParts,
    heightOffset,
  };
}

export function animateMonsterRig(
  rig: MonsterRig,
  t: number,
  animPhase: number,
  isMoving: boolean,
  hitFlash: number,
  deathAnim: number,
  isTarget: boolean,
  beamTimer: number,
  beamDx: number,
  beamDz: number
): void {
  if (rig.animParts.targetRing) {
    rig.animParts.targetRing.visible = isTarget && deathAnim === 0;
  }
  if (rig.animParts.bossRune) {
    rig.animParts.bossRune.rotation.z = -t * 1.1;
  }

  // Controlled crimson-amber hit flash (preserves 3D scale shading instead of flat whiteout!)
  if (hitFlash > 0) {
    rig.primaryMat.emissive.setHex(0xf97316);
    rig.primaryMat.emissiveIntensity = 0.72;
    rig.body.position.z = -0.18 * (hitFlash / 0.16);
  } else {
    rig.primaryMat.emissive.setHex(rig.baseEmissiveHex);
    rig.primaryMat.emissiveIntensity = rig.baseEmissiveInt;
    rig.body.position.z = 0;
  }

  // Smooth 3D Death collapse / dissolve
  if (deathAnim > 0) {
    rig.body.rotation.x = -deathAnim * 1.45;
    rig.body.position.y = -deathAnim * 0.45;
    const shrink = Math.max(0.01, 1 - Math.max(0, (deathAnim - 0.55) / 0.45));
    rig.body.scale.y = shrink;
    if (rig.animParts.beamGroup) rig.animParts.beamGroup.visible = false;
    return;
  } else {
    rig.body.rotation.x = 0;
    rig.body.position.y = 0;
  }

  // Legs gait
  if (rig.animParts.legs) {
    const amp = isMoving ? 0.58 : 0.08;
    for (let i = 0; i < rig.animParts.legs.length; i++) {
      rig.animParts.legs[i].rotation.x = Math.sin(animPhase + i * Math.PI * 0.5) * amp;
    }
  }

  // Flapping wings
  if (rig.animParts.leftWing && rig.animParts.rightWing) {
    const flap = Math.sin(t * 8.5 + animPhase * 0.3) * 0.52;
    rig.animParts.leftWing.rotation.z = flap;
    rig.animParts.rightWing.rotation.z = -flap;
    rig.body.position.y = 0.25 + Math.sin(t * 4.5) * 0.18;
  }

  // Swimming mermaid tail / drake tail sway
  if (rig.animParts.tailSegs) {
    for (let i = 0; i < rig.animParts.tailSegs.length; i++) {
      rig.animParts.tailSegs[i].rotation.y = Math.sin(t * 5.2 - i * 0.8) * 0.28;
    }
  }

  // Hydra serpentine multi-neck swaying & beam strike!
  if (rig.animParts.hydraNecks) {
    for (const neck of rig.animParts.hydraNecks) {
      neck.base.rotation.x = 0.22 + Math.sin(t * 2.6 + neck.phase) * 0.16;
      neck.mid.rotation.x = Math.sin(t * 3.2 + neck.phase) * 0.22;
      neck.mid.rotation.z = Math.cos(t * 2.4 + neck.phase) * 0.18;
      neck.head.rotation.x = beamTimer > 0 ? -0.15 : Math.sin(t * 3.8 + neck.phase) * 0.14;
    }
  }

  if (rig.animParts.weaponArm) {
    rig.animParts.weaponArm.rotation.x = isMoving ? Math.sin(animPhase) * 0.45 : Math.sin(t * 2.5) * 0.12;
  }

  // 3D Hydra Hydro-Laser Beam visual!
  if (rig.animParts.beamGroup) {
    if (beamTimer > 0) {
      const len = Math.max(1.2, Math.hypot(beamDx, beamDz));
      rig.animParts.beamGroup.visible = true;
      rig.animParts.beamGroup.scale.set(
        0.75 + Math.sin(t * 45) * 0.25,
        0.75 + Math.sin(t * 45) * 0.25,
        len
      );
      // Point beam downward slightly toward player chest height
      rig.animParts.beamGroup.rotation.set(0.28, 0, 0);
    } else {
      rig.animParts.beamGroup.visible = false;
    }
  }
}
