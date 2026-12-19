import * as THREE from 'three';
import type { GameWorld, GroundDropEntity } from '../world';
import { WORLD_SCALE } from './environment';
import { getGlowSpriteTexture, getRuneRingTexture, getSlashArcTexture } from './textures';

interface DropVisual {
  group: THREE.Group;
  crystal: THREE.Mesh;
  beam?: THREE.Mesh;
  rune?: THREE.Mesh;
}

/**
 * High-performance 3D VFX & Loot Pillar renderer using pre-allocated pools
 * (Zero GC allocations per frame for particles & projectiles!)
 */
export class VfxManager3D {
  readonly group = new THREE.Group();

  private readonly dropMap = new Map<number, DropVisual>();
  private readonly projectileMeshes: THREE.Group[] = [];
  private readonly particleSprites: THREE.Sprite[] = [];
  private readonly slashArcs: THREE.Mesh[] = [];
  private readonly ringMeshes: THREE.Mesh[] = [];
  private readonly pillarMeshes: THREE.Mesh[] = [];
  private readonly shardMeshes: THREE.Mesh[] = [];

  private readonly dropCrystalGeo = new THREE.OctahedronGeometry(0.24, 0);
  private readonly dropCoinGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.08, 10);
  private readonly dropBeamGeo = new THREE.CylinderGeometry(0.18, 0.32, 6.2, 10, 1, true);
  private readonly dropRuneGeo = new THREE.PlaneGeometry(1.4, 1.4);

  constructor() {
    const glowTex = getGlowSpriteTexture();
    const runeTex = getRuneRingTexture();

    // 1. Pre-allocate 60 Projectile 3D Groups
    const orbGeo = new THREE.SphereGeometry(0.22, 8, 8);
    const trailGeo = new THREE.SphereGeometry(0.14, 6, 6);
    const crescentGeo = new THREE.TorusGeometry(0.75, 0.11, 6, 16, Math.PI * 0.85);
    const arrowGeo = new THREE.ConeGeometry(0.11, 0.95, 5);

    for (let i = 0; i < 60; i++) {
      const g = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const orb = new THREE.Mesh(orbGeo, mat);
      orb.name = 'orb';
      const tail1 = new THREE.Mesh(trailGeo, mat);
      tail1.position.z = -0.35;
      tail1.name = 'tail1';
      const tail2 = new THREE.Mesh(trailGeo, mat);
      tail2.position.z = -0.68;
      tail2.scale.setScalar(0.7);
      tail2.name = 'tail2';

      const crescent = new THREE.Mesh(crescentGeo, mat);
      crescent.rotation.x = Math.PI * 0.5;
      crescent.rotation.z = -Math.PI * 0.42;
      crescent.name = 'crescent';

      const arrow = new THREE.Mesh(arrowGeo, mat);
      arrow.rotation.x = Math.PI * 0.5;
      arrow.name = 'arrow';

      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xffffff,
          blending: THREE.AdditiveBlending,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      glow.scale.set(0.9, 0.9, 1);
      glow.name = 'glow';

      g.add(orb, tail1, tail2, crescent, arrow, glow);
      g.visible = false;
      this.projectileMeshes.push(g);
      this.group.add(g);
    }

    // 2. Pre-allocate 180 Sprite Particles (sparks, glows, Atlans bubbles)
    for (let i = 0; i < 180; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color: 0xffffff,
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.visible = false;
      this.particleSprites.push(sp);
      this.group.add(sp);
    }

    // 3. Pre-allocate 18 Feathered Luminous Sword-Wind Slash Arcs (Twisting Slash!)
    const slashTex = getSlashArcTexture();
    const slashGeo = new THREE.PlaneGeometry(2.4, 2.4);
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(
        slashGeo,
        new THREE.MeshBasicMaterial({
          map: slashTex,
          color: 0xf97316,
          transparent: true,
          opacity: 0.92,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      m.rotation.x = -Math.PI * 0.5;
      m.visible = false;
      this.slashArcs.push(m);
      this.group.add(m);
    }

    // 4. Pre-allocate 20 3D Expanding Magic Rings
    const ringGeo = new THREE.PlaneGeometry(2.0, 2.0);
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          map: runeTex,
          color: 0xfde047,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      m.rotation.x = -Math.PI * 0.5;
      m.visible = false;
      this.ringMeshes.push(m);
      this.group.add(m);
    }

    // 5. Pre-allocate 8 Sacred Buff / Level-Up Light Pillars
    const pillarGeo = new THREE.CylinderGeometry(0.65, 0.85, 7.5, 16, 1, true);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(
        pillarGeo,
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      m.visible = false;
      this.pillarMeshes.push(m);
      this.group.add(m);
    }

    // 6. Pre-allocate 28 Ice Storm 3D Crystalline Shards
    const shardGeo = new THREE.ConeGeometry(0.18, 1.05, 5);
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(
        shardGeo,
        new THREE.MeshBasicMaterial({
          color: 0x7dd3fc,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      m.rotation.x = Math.PI; // pointing downward!
      m.visible = false;
      this.shardMeshes.push(m);
      this.group.add(m);
    }
  }

  sync(world: GameWorld): void {
    this.syncDrops(world.drops, world.worldTime);
    this.syncProjectiles(world);
    this.syncParticles(world);
  }

  private syncDrops(drops: GroundDropEntity[], t: number): void {
    const aliveIds = new Set<number>();
    const runeTex = getRuneRingTexture();

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      aliveIds.add(d.id);
      let vis = this.dropMap.get(d.id);

      if (!vis) {
        const g = new THREE.Group();
        const isZen = Boolean(d.zen);
        const hasGlow = d.beamStrength > 0.25;
        const crystal = new THREE.Mesh(
          isZen ? this.dropCoinGeo : this.dropCrystalGeo,
          new THREE.MeshStandardMaterial({
            color: new THREE.Color(d.beamColor),
            emissive: new THREE.Color(hasGlow || isZen ? d.beamColor : '#000000'),
            emissiveIntensity: isZen ? 0.45 : hasGlow ? 1.15 : 0.0,
            metalness: hasGlow || isZen ? 0.85 : 0.25,
            roughness: hasGlow || isZen ? 0.18 : 0.72,
          })
        );
        crystal.position.y = 0.32;
        g.add(crystal);

        let beam: THREE.Mesh | undefined;
        let rune: THREE.Mesh | undefined;
        if (d.beamStrength > 0.25) {
          beam = new THREE.Mesh(
            this.dropBeamGeo,
            new THREE.MeshBasicMaterial({
              color: new THREE.Color(d.beamColor),
              transparent: true,
              opacity: Math.min(0.62, 0.24 + d.beamStrength * 0.18),
              blending: THREE.AdditiveBlending,
              side: THREE.DoubleSide,
              depthWrite: false,
            })
          );
          beam.position.y = 3.1;
          beam.scale.set(0.65 + d.beamStrength * 0.25, 0.6 + d.beamStrength * 0.35, 0.65 + d.beamStrength * 0.25);
          g.add(beam);

          rune = new THREE.Mesh(
            this.dropRuneGeo,
            new THREE.MeshBasicMaterial({
              map: runeTex,
              color: new THREE.Color(d.beamColor),
              transparent: true,
              opacity: 0.65,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          rune.rotation.x = -Math.PI * 0.5;
          rune.position.y = 0.05;
          g.add(rune);
        }

        g.position.set(d.x * WORLD_SCALE, 0, d.y * WORLD_SCALE);
        this.group.add(g);
        vis = { group: g, crystal, beam, rune };
        this.dropMap.set(d.id, vis);
      }

      vis.crystal.rotation.y = t * 2.6 + d.id;
      vis.crystal.position.y = 0.32 + Math.sin(t * 4.5 + d.id) * 0.1;
      if (vis.rune) vis.rune.rotation.z = t * 1.8;
      if (vis.beam) {
        const pulse = 0.85 + 0.2 * Math.sin(t * 6 + d.id);
        (vis.beam.material as THREE.MeshBasicMaterial).opacity =
          Math.min(0.65, 0.24 + d.beamStrength * 0.18) * pulse;
      }
    }

    for (const [id, vis] of this.dropMap.entries()) {
      if (!aliveIds.has(id)) {
        this.group.remove(vis.group);
        this.dropMap.delete(id);
      }
    }
  }

  private syncProjectiles(world: GameWorld): void {
    const list = world.projectiles.items;
    for (let i = 0; i < this.projectileMeshes.length; i++) {
      const p = list[i];
      const g = this.projectileMeshes[i];
      if (!p || !p.active) {
        g.visible = false;
        continue;
      }

      g.visible = true;
      g.position.set(p.x * WORLD_SCALE, 1.15, p.y * WORLD_SCALE);
      // Map 2D angle (atan2(dy, dx)) to Three.js Y rotation where +Z is forward
      g.rotation.y = Math.PI * 0.5 - p.angle;

      const orb = g.getObjectByName('orb') as THREE.Mesh;
      const tail1 = g.getObjectByName('tail1') as THREE.Mesh;
      const tail2 = g.getObjectByName('tail2') as THREE.Mesh;
      const crescent = g.getObjectByName('crescent') as THREE.Mesh;
      const arrow = g.getObjectByName('arrow') as THREE.Mesh;
      const glow = g.getObjectByName('glow') as THREE.Sprite;

      const mat = orb.material as THREE.MeshBasicMaterial;
      mat.color.set(p.color);
      (glow.material as THREE.SpriteMaterial).color.set(p.accentColor);

      const isCrescent = p.style === 'crescent';
      const isArrow = p.style === 'arrow';
      const isDragon = p.style === 'evil_spirit';

      crescent.visible = isCrescent;
      arrow.visible = isArrow;
      orb.visible = !isCrescent && !isArrow;
      tail1.visible = isDragon || p.style === 'fire_chain';
      tail2.visible = isDragon;
      if (isDragon) {
        tail1.position.x = Math.sin(p.age * 24) * 0.18;
        tail2.position.x = Math.sin(p.age * 24 - 1.2) * 0.24;
      }
    }
  }

  private syncParticles(world: GameWorld): void {
    const items = world.particles.items;
    let spIdx = 0;
    let slashIdx = 0;
    let ringIdx = 0;
    let pillarIdx = 0;
    let shardIdx = 0;

    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      if (!p.active) continue;
      const progress = p.age / p.maxAge;
      const sizePx = p.size + (p.endSize - p.size) * progress;
      const wx = p.x * WORLD_SCALE;
      const wz = p.y * WORLD_SCALE;

      if (p.kind === 'slash_arc' && slashIdx < this.slashArcs.length) {
        const m = this.slashArcs[slashIdx++];
        m.visible = true;
        m.position.set(wx, 1.05, wz);
        const rad = Math.max(0.4, sizePx * WORLD_SCALE);
        m.scale.set(rad, rad, 1);
        m.rotation.z = p.angle;
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.set(p.color);
        mat.opacity = Math.max(0, p.alpha * 0.92);
      } else if (p.kind === 'ring' && ringIdx < this.ringMeshes.length) {
        const m = this.ringMeshes[ringIdx++];
        m.visible = true;
        m.position.set(wx, 0.08, wz);
        const rad = Math.max(0.3, sizePx * WORLD_SCALE);
        m.scale.set(rad, rad, 1);
        m.rotation.z = p.age * 3.2;
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.set(p.color);
        mat.opacity = Math.max(0, p.alpha * 0.85);
      } else if (p.kind === 'pillar' && pillarIdx < this.pillarMeshes.length) {
        const m = this.pillarMeshes[pillarIdx++];
        m.visible = true;
        m.position.set(wx, 3.6, wz);
        const rScale = Math.max(0.4, sizePx * WORLD_SCALE * 0.7);
        m.scale.set(rScale, 1, rScale);
        m.rotation.y = p.age * 3;
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.set(p.color);
        mat.opacity = Math.max(0, p.alpha * 0.62);
      } else if (p.kind === 'shard' && shardIdx < this.shardMeshes.length) {
        const m = this.shardMeshes[shardIdx++];
        m.visible = true;
        const heightY = Math.max(0.3, (1 - progress) * 5.2);
        m.position.set(wx, heightY, wz);
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.color.set(p.color);
        mat.opacity = Math.max(0, p.alpha * 0.92);
      } else if (spIdx < this.particleSprites.length) {
        const sp = this.particleSprites[spIdx++];
        sp.visible = true;
        const yPos = p.kind === 'bubble' ? 0.35 + progress * 3.8 : 0.95 + (1 - progress) * 0.55;
        sp.position.set(wx, yPos, wz);
        const sc = Math.max(0.14, sizePx * WORLD_SCALE * 2.4);
        sp.scale.set(sc, sc, 1);
        const mat = sp.material as THREE.SpriteMaterial;
        mat.color.set(p.color.startsWith('rgba') ? '#a5f3fc' : p.color);
        mat.opacity = Math.max(0, p.alpha * (p.kind === 'bubble' ? 0.65 : 0.92));
      }
    }

    for (let i = spIdx; i < this.particleSprites.length; i++) this.particleSprites[i].visible = false;
    for (let i = slashIdx; i < this.slashArcs.length; i++) this.slashArcs[i].visible = false;
    for (let i = ringIdx; i < this.ringMeshes.length; i++) this.ringMeshes[i].visible = false;
    for (let i = pillarIdx; i < this.pillarMeshes.length; i++) this.pillarMeshes[i].visible = false;
    for (let i = shardIdx; i < this.shardMeshes.length; i++) this.shardMeshes[i].visible = false;
  }

  clearDrops(): void {
    for (const vis of this.dropMap.values()) {
      this.group.remove(vis.group);
    }
    this.dropMap.clear();
  }
}
