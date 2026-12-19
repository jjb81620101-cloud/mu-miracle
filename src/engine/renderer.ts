import * as THREE from 'three';
import { BLUE_ALTAR_POS, RED_ALTAR_POS } from '../systems/illusionTemple';
import { getPkStageSpec } from '../systems/pkSim';
import type { MapId } from '../types/game';
import {
  applyBiomeLightingAndFog,
  buildMapEnvironment,
  WORLD_SCALE,
  type MapEnvironment,
} from './three/environment';
import { HeroRig } from './three/heroMesh';
import { animateMonsterRig, createMonsterRig, setMonsterRigUseGlb, type MonsterRig } from './three/monsterMesh';
import { VfxManager3D } from './three/vfx';
import {
  createBiomeEnvironmentMap,
  updateVisualSceneUpgrades,
} from './three/visualUpgrade';
import type { GameWorld } from './world';

/**
 * Full Three.js WebGL 3D Isometric 45° Dark-Fantasy Renderer for MU奇蹟.
 * Renders 100% of terrain, Gothic architecture, Atlans underwater caustics/coral/kelp,
 * articulated PBR heroes with +3..+15 glow & wings, detailed 3D monsters/Hydra beams,
 * and 3D skill VFX + volumetric loot beams, paired with a crisp projected 2D overlay
 * for readable HP bars, loot names, and glowing green Excellent Damage numbers.
 */
export class WorldRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;

  private readonly dirLight = new THREE.DirectionalLight(0xffdfa8, 2.15);
  private readonly rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
  private readonly hemiLight = new THREE.HemisphereLight(0x88b498, 0x1b2618, 0.95);
  private readonly pmremGen: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private lastRenderTime = 0;
  private readonly heroRig = new HeroRig();
  private readonly vfx = new VfxManager3D();
  private readonly monsterRigs = new Map<number, MonsterRig>();
  private readonly simHeroRigs = new Map<string, HeroRig>();
  private readonly moveMarker: THREE.Mesh;

  private readonly raycaster = new THREE.Raycaster();
  private readonly groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly ndc = new THREE.Vector2();
  private readonly hitPoint = new THREE.Vector3();
  private readonly projVec = new THREE.Vector3();

  private env: MapEnvironment | null = null;
  private currentMapId: MapId | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // 45° Isometric-Perspective Camera
    this.camera = new THREE.PerspectiveCamera(40, 390 / 844, 0.5, 160);

    // Directional Sun / Ocean-Surface Light with tracking shadow frustum
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 2;
    this.dirLight.shadow.camera.far = 65;
    const d = 20;
    this.dirLight.shadow.camera.left = -d;
    this.dirLight.shadow.camera.right = d;
    this.dirLight.shadow.camera.top = d;
    this.dirLight.shadow.camera.bottom = -d;
    this.dirLight.shadow.bias = -0.0008;

    this.pmremGen = new THREE.PMREMGenerator(this.renderer);
    this.pmremGen.compileEquirectangularShader();

    this.scene.add(this.hemiLight);
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);
    this.scene.add(this.rimLight);
    this.scene.add(this.rimLight.target);
    this.scene.add(this.heroRig.group);
    this.scene.add(this.vfx.group);

    // Tap-to-move golden ground ring
    this.moveMarker = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.62, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    this.moveMarker.rotation.x = -Math.PI * 0.5;
    this.moveMarker.position.y = 0.06;
    this.moveMarker.visible = false;
    this.scene.add(this.moveMarker);
  }

  resize(viewW: number, viewH: number, dpr: number): void {
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(viewW, viewH, false);
    this.camera.aspect = Math.max(0.2, viewW / Math.max(1, viewH));
    this.camera.updateProjectionMatrix();
  }

  screenToWorld(
    screenX: number,
    screenY: number,
    viewW: number,
    viewH: number
  ): { x: number; y: number } | null {
    this.ndc.set((screenX / viewW) * 2 - 1, -(screenY / viewH) * 2 + 1);
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hit = this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPoint);
    if (!hit) return null;
    return {
      x: this.hitPoint.x / WORLD_SCALE,
      y: this.hitPoint.z / WORLD_SCALE,
    };
  }

  private ensureMapScene(world: GameWorld): void {
    if (this.currentMapId === world.map.id && this.env) return;

    if (this.env) {
      this.scene.remove(this.env.group);
      this.env.dispose();
    }
    for (const rig of this.monsterRigs.values()) {
      this.scene.remove(rig.group);
    }
    this.monsterRigs.clear();
    this.vfx.clearDrops();

    this.currentMapId = world.map.id;
    applyBiomeLightingAndFog(this.scene, this.dirLight, this.hemiLight, world.map);
    // Rebuild per-biome PMREM IBL environment reflection map for gleaming metallic MU armor
    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    }
    this.envRT = createBiomeEnvironmentMap(this.renderer, this.pmremGen, world.map.biome);
    this.scene.environment = this.envRT.texture;
    // Tune contrasting rim light color per biome so heroes/monsters pop from dark backgrounds
    this.rimLight.color.setHex(
      world.map.biome === 'blood_castle' || world.map.biome === 'lost_tower'
        ? 0xfca5a5
        : world.map.biome === 'devil_square'
          ? 0xd8b4fe
          : world.map.biome === 'icarus_sky'
            ? 0xfef08a
            : 0x93c5fd
    );
    this.env = buildMapEnvironment(world.map);
    this.scene.add(this.env.group);
  }

  render(
    overlayCtx: CanvasRenderingContext2D | null,
    viewW: number,
    viewH: number,
    world: GameWorld
  ): void {
    this.ensureMapScene(world);

    const profile = world.quality.getProfile();
    this.renderer.shadowMap.enabled = profile.tier !== 'low';

    const t = world.worldTime;
    const px3 = world.player.x * WORLD_SCALE;
    const pz3 = world.player.y * WORLD_SCALE;
    const cx3 = world.cameraX * WORLD_SCALE;
    const cz3 = world.cameraY * WORLD_SCALE;

    // 1. Update 45° Isometric Tracking Camera (slightly pulled back on portrait mobile for spacious view)
    const isPortrait = viewH > viewW;
    const camOffX = isPortrait ? 10.5 : 12.2;
    const camOffY = isPortrait ? 15.8 : 14.2;
    const camOffZ = isPortrait ? 13.8 : 13.2;

    // Subtle impact micro-shake on heavy swings/skills (disabled in Power Saver mode)
    let shakeX = 0;
    let shakeZ = 0;
    if (profile.tier !== 'low' && world.playerAttackAnim > 0.72) {
      const mag = (world.playerAttackAnim - 0.72) * 0.28;
      shakeX = Math.sin(t * 78) * mag;
      shakeZ = Math.cos(t * 64) * mag;
    }

    this.camera.position.set(cx3 + camOffX + shakeX, camOffY, cz3 + camOffZ + shakeZ);
    this.camera.lookAt(cx3, 0.95, cz3 + (isPortrait ? 0.8 : 0.2));

    // Track directional shadow frustum & contrasting Rim Light around hero
    this.dirLight.position.set(cx3 + 12, 24, cz3 + 10);
    this.dirLight.target.position.set(cx3, 0, cz3);
    this.dirLight.target.updateMatrixWorld();

    this.rimLight.position.set(cx3 - 14, 14, cz3 - 12);
    this.rimLight.target.position.set(cx3, 0.8, cz3);
    this.rimLight.target.updateMatrixWorld();

    // 2. Sync & Animate Articulated 3D Hero
    const useGlbModels = world.player.autoSettings.useGlbModels !== false;
    this.heroRig.setUseGlbModel(useGlbModels);
    this.heroRig.syncAppearance(world.player);
    this.heroRig.group.position.set(px3, 0, pz3);
    // Convert 2D facing atan2(dy, dx) -> Three.js Y rotation (facing +Z at rotY=0)
    this.heroRig.group.rotation.y = Math.PI * 0.5 - world.playerFacing;
    this.heroRig.animate(
      t,
      world.playerMoving,
      world.playerAnimPhase,
      world.playerAttackAnim,
      world.playerHitFlash,
      world.activeBuffs.length > 0,
      world.map.id === 'icarus'
    );

    // Move target marker
    if (world.moveTarget) {
      this.moveMarker.visible = true;
      this.moveMarker.position.set(
        world.moveTarget.x * WORLD_SCALE,
        0.07,
        world.moveTarget.y * WORLD_SCALE
      );
      const s = 0.85 + Math.sin(t * 9) * 0.15;
      this.moveMarker.scale.setScalar(s);
    } else {
      this.moveMarker.visible = false;
    }

    // 3. Animate Environment (Atlans Caustics UV scrolling, kelp/tree sway, torches, portals)
    const frameDt = this.lastRenderTime > 0 ? Math.min(0.05, Math.max(0.001, t - this.lastRenderTime)) : 0.016;
    this.lastRenderTime = t;
    if (this.env) {
      if (this.env.visualUpgrade) {
        updateVisualSceneUpgrades(
          this.env.visualUpgrade,
          t,
          frameDt,
          profile.enableAmbientParticles,
          profile.enableCaustics
        );
      }
      if (this.env.causticsLayer1 && this.env.causticsLayer2) {
        const showCaustics = profile.enableCaustics;
        this.env.causticsLayer1.visible = showCaustics;
        this.env.causticsLayer2.visible = showCaustics;
        if (showCaustics) {
          const m1 = this.env.causticsLayer1.material as THREE.MeshBasicMaterial;
          const m2 = this.env.causticsLayer2.material as THREE.MeshBasicMaterial;
          if (m1.map) {
            m1.map.offset.x = (t * 0.045) % 1;
            m1.map.offset.y = (t * 0.032) % 1;
          }
          if (m2.map) {
            m2.map.offset.x = (-t * 0.035) % 1;
            m2.map.offset.y = (t * 0.048) % 1;
          }
        }
      }

      for (let i = 0; i < this.env.godRays.length; i++) {
        const ray = this.env.godRays[i];
        ray.visible = profile.enableCaustics;
        (ray.material as THREE.MeshBasicMaterial).opacity = 0.075 + Math.sin(t * 1.4 + i) * 0.025;
      }

      for (let i = 0; i < this.env.swayProps.length; i++) {
        const sp = this.env.swayProps[i];
        sp.obj.rotation.z = Math.sin(t * 2.2 + sp.phase) * sp.amp;
      }

      for (let i = 0; i < this.env.flames.length; i++) {
        const fl = this.env.flames[i];
        const flick = 0.88 + Math.sin(t * 15 + fl.phase) * 0.14;
        fl.sprite.scale.set(1.15 * flick, 1.45 * flick, 1);
        if (fl.light) fl.light.intensity = 3.8 * flick;
      }

      for (let i = 0; i < this.env.portals.length; i++) {
        const portal = this.env.portals[i];
        portal.children[0].rotation.z = t * 1.6;
        portal.children[2].rotation.z = -t * 1.4;
      }

      for (let i = 0; i < this.env.npcRunes.length; i++) {
        this.env.npcRunes[i].rotation.z = t * 0.9;
      }

      // Phase 4 Chaos Castle 3D Collapsing Floor Rings Animation!
      if (this.env.chaosRings && world.chaosCastle) {
        const cc = world.chaosCastle;
        const warnPulse = 0.5 + 0.5 * Math.sin(t * 14);
        for (const ring of this.env.chaosRings) {
          const st = cc.ringStates[ring.ringIndex];
          const fall = cc.ringFallProgress[ring.ringIndex];
          if (st === 'warning') {
            ring.material.emissive.setHex(0xef4444);
            ring.material.emissiveIntensity = 0.45 + warnPulse * 1.15;
            ring.group.position.y = Math.sin(t * 32) * 0.04; // trembling before collapse!
          } else if (st === 'collapsed') {
            ring.material.emissive.setHex(0x991b1b);
            ring.material.emissiveIntensity = Math.max(0, 0.7 * (1 - fall));
            ring.group.visible = fall < 0.99;
            ring.group.position.y = -fall * fall * 11.5;
            for (let s = 0; s < ring.segments.length; s++) {
              const seg = ring.segments[s];
              seg.mesh.rotation.x = fall * (s % 2 === 0 ? 0.85 : -0.65);
            }
          } else {
            ring.material.emissive.setHex(0x000000);
            ring.material.emissiveIntensity = 0;
            ring.group.position.y = 0;
            ring.group.visible = true;
          }
        }
        if (this.env.chaosSafeRing) {
          this.env.chaosSafeRing.scale.setScalar(cc.safeRadius * WORLD_SCALE);
          const safeMat = this.env.chaosSafeRing.material as THREE.MeshBasicMaterial;
          if (cc.warningRingIndex !== null) {
            safeMat.color.setHex(0xef4444);
            safeMat.opacity = 0.55 + warnPulse * 0.45;
          } else {
            safeMat.color.setHex(0xf97316);
            safeMat.opacity = 0.72;
          }
        }
      }

      // Phase 4 Illusion Temple 3D Sacred Relic Animation!
      if (this.env.templeRelicGroup && world.illusionTemple) {
        const relic = world.illusionTemple.relic;
        this.env.templeRelicGroup.visible = relic.status !== 'respawning';
        if (this.env.templeRelicGroup.visible) {
          const yHover = relic.status === 'carried' ? 3.15 : 1.45 + Math.sin(t * 4) * 0.28;
          this.env.templeRelicGroup.position.set(
            relic.x * WORLD_SCALE,
            yHover,
            relic.y * WORLD_SCALE
          );
          this.env.templeRelicGroup.rotation.y = t * 2.2;
        }
      }
    }

    // 3.5. Sync & Animate Phase 4 3D Simulated Heroes (AI Party + Chaos Castle + Illusion Temple 3v3)
    const activeSimIds = new Set<string>();
    const syncSimActor = (opts: {
      id: string;
      classId: 'dk' | 'dw' | 'fe' | 'mg' | 'dl';
      enhanceLevel: number;
      hasWings: boolean;
      teamRingColor?: string;
      armorTint?: string;
      x: number;
      y: number;
      yOffset?: number;
      facing: number;
      moving: boolean;
      animPhase: number;
      attackAnim: number;
      hitFlash: number;
    }) => {
      activeSimIds.add(opts.id);
      let rig = this.simHeroRigs.get(opts.id);
      if (!rig) {
        rig = new HeroRig();
        this.simHeroRigs.set(opts.id, rig);
        this.scene.add(rig.group);
      }
      rig.group.visible = true;
      rig.setUseGlbModel(useGlbModels);
      rig.syncSimulatedHero({
        classId: opts.classId,
        enhanceLevel: opts.enhanceLevel,
        hasWings: opts.hasWings,
        teamRingColor: opts.teamRingColor,
        armorTint: opts.armorTint,
      });
      rig.group.position.set(opts.x * WORLD_SCALE, opts.yOffset ?? 0, opts.y * WORLD_SCALE);
      rig.group.rotation.y = Math.PI * 0.5 - opts.facing;
      rig.animate(
        t,
        opts.moving,
        opts.animPhase,
        opts.attackAnim,
        opts.hitFlash,
        false,
        world.map.id === 'icarus'
      );
    };

    // AI Party Teammates (in open world & PvE dungeons)
    for (const mate of world.aiParty) {
      syncSimActor({
        id: `party_${mate.id}`,
        classId: mate.classId,
        enhanceLevel: mate.enhanceVisual,
        hasWings: mate.hasWings,
        teamRingColor: '#38bdf8',
        x: mate.x,
        y: mate.y,
        facing: mate.facing,
        moving: mate.moving,
        animPhase: mate.animPhase,
        attackAnim: mate.attackAnim,
        hitFlash: mate.hitFlash,
      });
    }

    // Chaos Castle FFA AI Fighters
    if (world.chaosCastle) {
      for (const ai of world.chaosCastle.aiFighters) {
        if (!ai.alive && (!ai.eliminatedByFall || ai.fallDepth >= 13)) continue;
        syncSimActor({
          id: `cc_${ai.id}`,
          classId: ai.classId,
          enhanceLevel: 9,
          hasWings: true,
          teamRingColor: '#f97316',
          x: ai.x,
          y: ai.y,
          yOffset: -ai.fallDepth,
          facing: ai.facing,
          moving: ai.moving,
          animPhase: ai.animPhase,
          attackAnim: ai.attackAnim,
          hitFlash: ai.hitFlash,
        });
      }
    }

    // Illusion Temple 3v3 AI Fighters (2 Blue Allied AI + 3 Red Enemy AI)
    if (world.illusionTemple) {
      for (const f of world.illusionTemple.fighters) {
        if (f.isPlayerControlled || !f.alive) continue;
        syncSimActor({
          id: `it_${f.id}`,
          classId: f.classId,
          enhanceLevel: 9,
          hasWings: true,
          teamRingColor: f.team === 'blue' ? '#38bdf8' : '#ef4444',
          armorTint: f.team === 'blue' ? '#1d4ed8' : '#b91c1c',
          x: f.x,
          y: f.y,
          facing: f.facing,
          moving: f.moving,
          animPhase: f.animPhase,
          attackAnim: f.attackAnim,
          hitFlash: f.hitFlash,
        });
      }
    }

    // Live Online Multiplayer Remote Players on the same map (Supabase Realtime)
    if (world.online) {
      for (const rp of world.online.getRemotePlayersOnMap(world.map.id)) {
        syncSimActor({
          id: `online_${rp.id}`,
          classId: rp.classId,
          enhanceLevel: rp.enhanceLevel,
          hasWings: rp.hasWings,
          teamRingColor: '#22c55e',
          x: rp.x,
          y: rp.y,
          facing: rp.facing,
          moving: rp.moving,
          animPhase: rp.animPhase,
          attackAnim: rp.attackAnim,
          hitFlash: 0,
        });
      }
    }

    // Hide/cleanup inactive simulated hero rigs
    for (const [id, rig] of this.simHeroRigs) {
      if (!activeSimIds.has(id)) {
        rig.group.visible = false;
      }
    }

    // 4. Sync & Animate 3D Monsters (with viewport distance culling & stale rig cleanup!)
    const cullSq = 980 * 980;
    const activeIds = new Set<number>();
    for (let i = 0; i < world.monsters.length; i++) {
      const m = world.monsters[i];
      activeIds.add(m.id);
      let rig = this.monsterRigs.get(m.id);
      if (!rig) {
        rig = createMonsterRig(m.template);
        this.monsterRigs.set(m.id, rig);
        this.scene.add(rig.group);
      }

      const dx = m.x - world.cameraX;
      const dy = m.y - world.cameraY;
      const visible = (m.alive || (m.deathAnim > 0 && m.deathAnim < 1)) && dx * dx + dy * dy < cullSq;
      rig.group.visible = visible;
      if (!visible) continue;
      setMonsterRigUseGlb(rig, useGlbModels);

      rig.group.position.set(m.x * WORLD_SCALE, 0, m.y * WORLD_SCALE);
      rig.group.rotation.y = Math.PI * 0.5 - m.facing;

      const moving = Math.hypot(m.vx, m.vy) > 2;
      const beamDx = (m.beamTargetX - m.x) * WORLD_SCALE;
      const beamDz = (m.beamTargetY - m.y) * WORLD_SCALE;

      animateMonsterRig(
        rig,
        t,
        m.animPhase,
        moving,
        m.hitFlash,
        m.deathAnim,
        m.id === world.targetMonsterId,
        m.beamTimer,
        beamDx,
        beamDz
      );
    }

    if (this.monsterRigs.size > activeIds.size) {
      for (const [id, rig] of this.monsterRigs) {
        if (!activeIds.has(id)) {
          this.scene.remove(rig.group);
          this.monsterRigs.delete(id);
        }
      }
    }

    // 5. Sync 3D VFX (Skill Meshes, Projectiles, Volumetric Loot Light Pillars)
    this.vfx.sync(world);

    // 6. Render WebGL 3D Scene!
    this.renderer.render(this.scene, this.camera);

    // 7. Crisp Screen-Space Projected Overlay (HP bars, NPC/Boss/Loot labels, Green Excellent Damage!)
    if (overlayCtx) {
      this.renderProjectedOverlay(overlayCtx, viewW, viewH, world);
    }
  }

  private projectToScreen(
    wx: number,
    wy: number,
    wz: number,
    viewW: number,
    viewH: number
  ): { x: number; y: number } | null {
    this.projVec.set(wx, wy, wz).project(this.camera);
    if (this.projVec.z < -1 || this.projVec.z > 1) return null;
    const x = (this.projVec.x * 0.5 + 0.5) * viewW;
    const y = (-this.projVec.y * 0.5 + 0.5) * viewH;
    if (x < -80 || x > viewW + 80 || y < -60 || y > viewH + 60) return null;
    return { x, y };
  }

  private renderProjectedOverlay(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    viewH: number,
    world: GameWorld
  ): void {
    ctx.clearRect(0, 0, viewW, viewH);
    ctx.textAlign = 'center';

    // 1. Player Nameplate + [+Enh] badge + Simulated PK Nameplate Color!
    const p = world.player;
    const pkStage = getPkStageSpec(world.phase4.pkSim.pkScore);
    const maxEnh = Math.max(
      p.equipment.armor?.enhanceLevel ?? 0,
      p.equipment.mainHand?.enhanceLevel ?? 0,
      p.equipment.helm?.enhanceLevel ?? 0
    );
    const pPos = this.projectToScreen(p.x * WORLD_SCALE, 2.55, p.y * WORLD_SCALE, viewW, viewH);
    if (pPos) {
      const badge = maxEnh >= 7 ? ` [+${maxEnh}]` : '';
      const pkTag = pkStage.score !== 0 ? `[${pkStage.shortTag}] ` : '';
      const guildTag = world.phase4.guild ? `<${world.phase4.guild.name}> ` : '';
      const label = `${pkTag}${guildTag}${p.name} Lv.${p.level}${badge}`;
      ctx.font = 'bold 11.5px system-ui, sans-serif';
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.9)';
      ctx.strokeText(label, pPos.x, pPos.y);
      ctx.fillStyle =
        pkStage.score !== 0
          ? pkStage.nameColor
          : maxEnh >= 10
            ? '#fde047'
            : '#f8fafc';
      ctx.fillText(label, pPos.x, pPos.y);
    }

    // 1.5. Phase 4 AI Party Teammates Nameplates (Clearly marked as Local Simulated AI!)
    for (const mate of world.aiParty) {
      const pos = this.projectToScreen(mate.x * WORLD_SCALE, 2.55, mate.y * WORLD_SCALE, viewW, viewH);
      if (!pos) continue;
      ctx.font = 'bold 10.5px system-ui, sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.92)';
      const lbl = `[AI隊友] ${mate.name}`;
      ctx.strokeText(lbl, pos.x, pos.y);
      ctx.fillStyle = '#7dd3fc';
      ctx.fillText(lbl, pos.x, pos.y);
    }

    // 1.55. Live Online Multiplayer Remote Player Nameplates (Supabase Realtime)
    if (world.online) {
      for (const rp of world.online.getRemotePlayersOnMap(world.map.id)) {
        const pos = this.projectToScreen(rp.x * WORLD_SCALE, 2.75, rp.y * WORLD_SCALE, viewW, viewH);
        if (!pos) continue;
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.92)';
        const lbl = `🟢 ${rp.name} (Lv.${rp.level})`;
        ctx.strokeText(lbl, pos.x, pos.y);
        ctx.fillStyle = '#86efac';
        ctx.fillText(lbl, pos.x, pos.y);
      }
    }

    // 1.6. Phase 4 Chaos Castle AI Fighters HP Bars & Labels
    if (world.chaosCastle) {
      for (const ai of world.chaosCastle.aiFighters) {
        if (!ai.alive) continue;
        const pos = this.projectToScreen(ai.x * WORLD_SCALE, 2.65, ai.y * WORLD_SCALE, viewW, viewH);
        if (!pos) continue;
        const ratio = Math.max(0, Math.min(1, ai.hp / ai.maxHp));
        ctx.fillStyle = 'rgba(4, 6, 12, 0.86)';
        ctx.fillRect(pos.x - 24, pos.y, 48, 5);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(pos.x - 23, pos.y + 1, 46 * ratio, 3);
        ctx.font = 'bold 10.5px system-ui, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(0,0,0,0.92)';
        ctx.strokeText(ai.name, pos.x, pos.y - 5);
        ctx.fillStyle = '#fdba74';
        ctx.fillText(ai.name, pos.x, pos.y - 5);
      }
    }

    // 1.7. Phase 4 Illusion Temple 3v3 Fighters, Altars & Relic Labels
    if (world.illusionTemple) {
      const it = world.illusionTemple;
      const drawAltarTag = (ax: number, ay: number, title: string, color: string) => {
        const pos = this.projectToScreen(ax * WORLD_SCALE, 3.6, ay * WORLD_SCALE, viewW, viewH);
        if (!pos) return;
        ctx.font = 'bold 11.5px system-ui, sans-serif';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = 'rgba(0,0,0,0.92)';
        ctx.strokeText(title, pos.x, pos.y);
        ctx.fillStyle = color;
        ctx.fillText(title, pos.x, pos.y);
      };
      drawAltarTag(BLUE_ALTAR_POS.x, BLUE_ALTAR_POS.y, `🛡️ 聖光藍方祭壇 (${it.blueScore}分)`, '#7dd3fc');
      drawAltarTag(RED_ALTAR_POS.x, RED_ALTAR_POS.y, `🔥 暗影紅方祭壇 (${it.redScore}分)`, '#fda4af');

      if (it.relic.status !== 'respawning') {
        const rPos = this.projectToScreen(
          it.relic.x * WORLD_SCALE,
          it.relic.status === 'carried' ? 4.1 : 2.5,
          it.relic.y * WORLD_SCALE,
          viewW,
          viewH
        );
        if (rPos) {
          ctx.font = 'bold 12px system-ui, sans-serif';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(0,0,0,0.95)';
          const rLbl = it.relic.status === 'carried' ? '👑 持有聖物中！' : '👑 黃金聖物（搶奪！）';
          ctx.strokeText(rLbl, rPos.x, rPos.y);
          ctx.fillStyle = '#fde047';
          ctx.fillText(rLbl, rPos.x, rPos.y);
        }
      }

      for (const f of it.fighters) {
        if (f.isPlayerControlled || !f.alive) continue;
        const pos = this.projectToScreen(f.x * WORLD_SCALE, 2.65, f.y * WORLD_SCALE, viewW, viewH);
        if (!pos) continue;
        const ratio = Math.max(0, Math.min(1, f.hp / f.maxHp));
        ctx.fillStyle = 'rgba(4, 6, 12, 0.86)';
        ctx.fillRect(pos.x - 24, pos.y, 48, 5);
        ctx.fillStyle = f.team === 'blue' ? '#38bdf8' : '#ef4444';
        ctx.fillRect(pos.x - 23, pos.y + 1, 46 * ratio, 3);
        ctx.font = 'bold 10.5px system-ui, sans-serif';
        ctx.lineWidth = 3;
        ctx.strokeStyle = 'rgba(0,0,0,0.92)';
        const tag = f.team === 'blue' ? '[藍方AI] ' : '[紅方AI] ';
        const lbl = `${tag}${f.name.replace(' [本機模擬]', '')}`;
        ctx.strokeText(lbl, pos.x, pos.y - 5);
        ctx.fillStyle = f.team === 'blue' ? '#bae6fd' : '#fecaca';
        ctx.fillText(lbl, pos.x, pos.y - 5);
      }
    }

    // 2. NPC Titles
    for (const npc of world.map.npcs) {
      const pos = this.projectToScreen(npc.x * WORLD_SCALE, 2.5, npc.y * WORLD_SCALE, viewW, viewH);
      if (!pos) continue;
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.9)';
      ctx.strokeText(npc.name, pos.x, pos.y - 12);
      ctx.fillStyle = '#fef08a';
      ctx.fillText(npc.name, pos.x, pos.y - 12);
      ctx.font = '10px system-ui, sans-serif';
      ctx.strokeText(npc.title, pos.x, pos.y);
      ctx.fillStyle = '#cbd5e1';
      ctx.fillText(npc.title, pos.x, pos.y);
    }

    // 3. Portal Labels
    for (const portal of world.map.portals) {
      const pos = this.projectToScreen(portal.x * WORLD_SCALE, 3.2, portal.y * WORLD_SCALE, viewW, viewH);
      if (!pos) continue;
      ctx.font = 'bold 11px system-ui, sans-serif';
      const w = ctx.measureText(portal.label).width + 14;
      ctx.fillStyle = 'rgba(6, 12, 24, 0.8)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pos.x - w * 0.5, pos.y - 14, w, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#bae6fd';
      ctx.fillText(portal.label, pos.x, pos.y - 1);
    }

    // 4. Monster HP Bars & Boss Nameplates
    for (let i = 0; i < world.monsters.length; i++) {
      const m = world.monsters[i];
      if (!m.alive) continue;
      const rig = this.monsterRigs.get(m.id);
      if (!rig || !rig.group.visible) continue;

      const pos = this.projectToScreen(
        m.x * WORLD_SCALE,
        rig.heightOffset + 0.3,
        m.y * WORLD_SCALE,
        viewW,
        viewH
      );
      if (!pos) continue;

      const isTarget = m.id === world.targetMonsterId;
      const isSpecial = Boolean(
        m.template.isBoss || m.template.isGolden || m.template.isWorldBoss || m.template.isObjective
      );
      const showLabel = isTarget || isSpecial || m.aggroed;
      const barW = m.template.isWorldBoss || m.template.isObjective ? 88 : m.template.isBoss ? 68 : 40;
      const ratio = Math.max(0, Math.min(1, m.hp / m.maxHp));

      ctx.fillStyle = 'rgba(4, 6, 12, 0.86)';
      ctx.fillRect(pos.x - barW * 0.5, pos.y, barW, isSpecial ? 6 : 5);
      ctx.fillStyle = m.template.isGolden
        ? '#facc15'
        : m.template.isWorldBoss
          ? '#f43f5e'
          : m.template.isObjective === 'bc_statue'
            ? '#38bdf8'
            : m.template.isBoss
              ? '#f59e0b'
              : '#ef4444';
      ctx.fillRect(pos.x - barW * 0.5 + 1, pos.y + 1, (barW - 2) * ratio, isSpecial ? 4 : 3);

      if (showLabel) {
        ctx.font = isSpecial ? 'bold 12px system-ui, sans-serif' : '10.5px system-ui, sans-serif';
        ctx.lineWidth = 3.2;
        ctx.strokeStyle = 'rgba(0,0,0,0.92)';
        const prefix = m.template.isWorldBoss
          ? '☠ 世界BOSS '
          : m.template.isGolden
            ? '★ '
            : m.template.isObjective === 'bc_gate'
              ? '🛡 '
              : m.template.isObjective === 'bc_statue'
                ? '💎 '
                : m.template.isBoss
                  ? '👑 '
                  : '';
        const sealTag = m.invulnerable ? ' [封印中]' : '';
        const lvTag = m.template.isObjective ? '' : ` Lv.${m.template.level}`;
        const label = `${prefix}${m.template.name}${lvTag}${sealTag}`;
        ctx.strokeText(label, pos.x, pos.y - 6);
        ctx.fillStyle = m.template.isGolden
          ? '#fef08a'
          : m.template.isWorldBoss
            ? '#fda4af'
            : m.template.isObjective === 'bc_statue'
              ? '#7dd3fc'
              : m.template.isBoss
                ? '#fde047'
                : '#f8fafc';
        ctx.fillText(label, pos.x, pos.y - 6);
      }
    }

    // 5. Loot Drop Labels
    for (let i = 0; i < world.drops.length; i++) {
      const d = world.drops[i];
      const pos = this.projectToScreen(d.x * WORLD_SCALE, 0.85, d.y * WORLD_SCALE, viewW, viewH);
      if (!pos) continue;
      ctx.font = d.beamStrength >= 2 ? 'bold 11px system-ui, sans-serif' : '10px system-ui, sans-serif';
      const w = ctx.measureText(d.label).width + 10;
      ctx.fillStyle = 'rgba(6, 9, 18, 0.82)';
      ctx.beginPath();
      ctx.roundRect(pos.x - w * 0.5, pos.y - 11, w, 16, 4);
      ctx.fill();
      ctx.fillStyle = d.item?.excellentAffixes.length
        ? '#4ade80'
        : d.beamStrength >= 2
          ? '#f5d0fe'
          : d.zen
            ? '#fde047'
            : '#e2e8f0';
      ctx.fillText(d.label, pos.x, pos.y + 1);
    }

    // 6. Floating Damage Numbers (Vibrant glowing Green for Excellent Damage!)
    const texts = world.floatingTexts.items;
    for (let i = 0; i < texts.length; i++) {
      const f = texts[i];
      if (!f.active) continue;
      const t = f.age / f.maxAge;
      const alpha = t > 0.7 ? (1 - t) / 0.3 : 1;
      const rise = 1.65 + t * 1.45;
      const pos = this.projectToScreen(f.x * WORLD_SCALE, rise, f.y * WORLD_SCALE, viewW, viewH);
      if (!pos) continue;

      const fontSize = Math.round(14.5 * f.scale);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = `900 ${fontSize}px system-ui, sans-serif`;
      ctx.lineWidth = 3.8;
      ctx.strokeStyle = '#04060c';

      let fill = '#f8fafc';
      if (f.style === 'excellent') {
        fill = '#22c55e';
        ctx.shadowColor = '#22c55e';
        ctx.shadowBlur = 10;
      } else if (f.style === 'crit') {
        fill = '#facc15';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 8;
      } else if (f.style === 'heal') {
        fill = '#4ade80';
      } else if (f.style === 'exp') {
        fill = '#c084fc';
      } else if (f.style === 'player_hit') {
        fill = '#f87171';
      } else if (f.style === 'loot') {
        fill = '#fde047';
      } else if (f.style === 'miss') {
        fill = '#94a3b8';
      }

      ctx.strokeText(f.text, pos.x, pos.y);
      ctx.fillStyle = fill;
      ctx.fillText(f.text, pos.x, pos.y);
      ctx.restore();
    }
  }
}
