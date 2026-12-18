import { CLASSES } from '../data/classes';
import { getGlowTier } from '../data/enhancement';
import { getItemTemplate } from '../data/items';
import type { ObstacleDef } from '../types/game';
import type { PooledProjectile } from './pools';
import { TerrainCache } from './terrainCache';
import type { GameWorld, GroundDropEntity, MonsterEntity } from './world';

interface SortEntry {
  kind: 0 | 1 | 2 | 3 | 4; // 0=obstacle, 1=drop, 2=npc, 3=monster, 4=player
  y: number;
  idx: number;
}

export class WorldRenderer {
  private readonly terrain = new TerrainCache();
  private readonly drawList: SortEntry[] = [];
  private drawCount = 0;

  constructor() {
    // Pre-allocate sort buffer to avoid per-frame allocations
    for (let i = 0; i < 256; i++) {
      this.drawList.push({ kind: 0, y: 0, idx: 0 });
    }
  }

  private pushDraw(kind: SortEntry['kind'], y: number, idx: number): void {
    if (this.drawCount >= this.drawList.length) {
      this.drawList.push({ kind, y, idx });
    } else {
      const slot = this.drawList[this.drawCount];
      slot.kind = kind;
      slot.y = y;
      slot.idx = idx;
    }
    this.drawCount += 1;
  }

  screenToWorld(
    screenX: number,
    screenY: number,
    viewW: number,
    viewH: number,
    world: GameWorld
  ): { x: number; y: number } {
    return {
      x: world.cameraX + (screenX - viewW * 0.5),
      y: world.cameraY + (screenY - viewH * 0.5),
    };
  }

  render(
    ctx: CanvasRenderingContext2D,
    viewW: number,
    viewH: number,
    world: GameWorld
  ): void {
    const map = world.map;
    this.terrain.buildForMap(map);

    const camLeft = world.cameraX - viewW * 0.5;
    const camTop = world.cameraY - viewH * 0.5;
    const cullMargin = 130;
    const minX = camLeft - cullMargin;
    const maxX = camLeft + viewW + cullMargin;
    const minY = camTop - cullMargin;
    const maxY = camTop + viewH + cullMargin;

    ctx.save();
    ctx.fillStyle = map.palette.groundAlt;
    ctx.fillRect(0, 0, viewW, viewH);

    // World space transform
    ctx.translate(-Math.round(camLeft), -Math.round(camTop));

    // 1. Blit cached terrain (single drawImage call!)
    ctx.drawImage(this.terrain.canvas, 0, 0, map.width, map.height);

    // 2. Live underwater caustics in Atlans (or gentle sky shimmer in Icarus)
    if (map.biome === 'atlans_sea' && world.quality.getProfile().enableCaustics) {
      this.drawAtlansCaustics(ctx, camLeft, camTop, viewW, viewH, world.worldTime);
    } else if (map.biome === 'icarus_sky' && world.quality.getProfile().enableCaustics) {
      this.drawIcarusCloudDrift(ctx, camLeft, camTop, viewW, viewH, world.worldTime);
    }

    // 3. Portals (swirling runic rings)
    for (let i = 0; i < map.portals.length; i++) {
      const p = map.portals[i];
      if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;
      this.drawPortal(ctx, p.x, p.y, p.radius, p.label, world.worldTime);
    }

    // 4. Move target ground marker
    if (world.moveTarget) {
      const pulse = 0.6 + 0.4 * Math.sin(world.worldTime * 8);
      ctx.save();
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(world.moveTarget.x, world.moveTarget.y, 16, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Gather visible entities into reusable depth-sorted drawList
    this.drawCount = 0;
    for (let i = 0; i < map.obstacles.length; i++) {
      const o = map.obstacles[i];
      if (o.x < minX || o.x > maxX || o.y < minY || o.y > maxY) continue;
      this.pushDraw(0, o.y, i);
    }
    for (let i = 0; i < world.drops.length; i++) {
      const d = world.drops[i];
      if (d.x < minX || d.x > maxX || d.y < minY || d.y > maxY) continue;
      this.pushDraw(1, d.y, i);
    }
    for (let i = 0; i < map.npcs.length; i++) {
      const n = map.npcs[i];
      if (n.x < minX || n.x > maxX || n.y < minY || n.y > maxY) continue;
      this.pushDraw(2, n.y, i);
    }
    for (let i = 0; i < world.monsters.length; i++) {
      const m = world.monsters[i];
      if (!m.alive) continue;
      if (m.x < minX || m.x > maxX || m.y < minY || m.y > maxY) continue;
      this.pushDraw(3, m.y, i);
    }
    this.pushDraw(4, world.player.y, 0);

    // Insertion sort (super fast & zero allocation for ~40-90 visible entities)
    for (let i = 1; i < this.drawCount; i++) {
      const curKind = this.drawList[i].kind;
      const curY = this.drawList[i].y;
      const curIdx = this.drawList[i].idx;
      let j = i - 1;
      while (j >= 0 && this.drawList[j].y > curY) {
        this.drawList[j + 1].kind = this.drawList[j].kind;
        this.drawList[j + 1].y = this.drawList[j].y;
        this.drawList[j + 1].idx = this.drawList[j].idx;
        j--;
      }
      this.drawList[j + 1].kind = curKind;
      this.drawList[j + 1].y = curY;
      this.drawList[j + 1].idx = curIdx;
    }

    // 6. Render depth-sorted entities
    for (let i = 0; i < this.drawCount; i++) {
      const e = this.drawList[i];
      if (e.kind === 0) {
        this.drawObstacle(ctx, map.obstacles[e.idx], world.worldTime);
      } else if (e.kind === 1) {
        this.drawGroundDrop(ctx, world.drops[e.idx], world.worldTime);
      } else if (e.kind === 2) {
        this.drawNpc(ctx, map.npcs[e.idx], world.worldTime);
      } else if (e.kind === 3) {
        const m = world.monsters[e.idx];
        this.drawMonster(ctx, m, m.id === world.targetMonsterId, world.worldTime);
      } else {
        this.drawPlayer(ctx, world);
      }
    }

    // 7. Projectiles
    this.drawProjectiles(ctx, world, minX, maxX, minY, maxY);

    // 8. Pooled particles (additive glow)
    this.drawParticles(ctx, world, minX, maxX, minY, maxY);

    // 9. Pooled floating damage numbers
    this.drawFloatingTexts(ctx, world);

    ctx.restore();

    // 10. Screen-space atmospheric biome tint & subtle cinematic vignette
    ctx.save();
    ctx.fillStyle = map.palette.ambientTint;
    ctx.fillRect(0, 0, viewW, viewH);

    // Underwater subtle sunbeam shafts in Atlans
    if (map.biome === 'atlans_sea' && world.quality.getProfile().enableCaustics) {
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 4; i++) {
        const bx = ((i * 190 + world.worldTime * 16) % (viewW + 220)) - 110;
        const grad = ctx.createLinearGradient(bx, 0, bx + 95, viewH * 0.78);
        grad.addColorStop(0, 'rgba(103, 232, 249, 0.13)');
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(bx, 0);
        ctx.lineTo(bx + 62, 0);
        ctx.lineTo(bx + 160, viewH * 0.85);
        ctx.lineTo(bx + 54, viewH * 0.85);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    const vig = ctx.createRadialGradient(
      viewW * 0.5,
      viewH * 0.48,
      Math.min(viewW, viewH) * 0.34,
      viewW * 0.5,
      viewH * 0.5,
      Math.max(viewW, viewH) * 0.75
    );
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, map.palette.fogColor);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewW, viewH);
    ctx.restore();
  }

  private drawAtlansCaustics(
    ctx: CanvasRenderingContext2D,
    left: number,
    top: number,
    w: number,
    h: number,
    t: number
  ): void {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.13)';
    ctx.lineWidth = 2.4;

    const startX = Math.floor(left / 110) * 110 - 110;
    const startY = Math.floor(top / 90) * 90 - 90;
    const endX = left + w + 120;
    const endY = top + h + 120;

    for (let y = startY; y < endY; y += 90) {
      ctx.beginPath();
      for (let x = startX; x <= endX; x += 55) {
        const waveY =
          y +
          Math.sin(x * 0.015 + t * 2.1 + y * 0.01) * 16 +
          Math.cos(x * 0.008 - t * 1.4) * 10;
        if (x === startX) ctx.moveTo(x, waveY);
        else ctx.lineTo(x, waveY);
      }
      ctx.stroke();
    }

    // Soft caustic bright ovals drifting over ocean floor
    for (let i = 0; i < 6; i++) {
      const cx = left + ((i * 213 + t * 28) % (w + 180)) - 90;
      const cy = top + ((i * 157 + Math.sin(t + i) * 40 + h) % h);
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 78);
      grad.addColorStop(0, 'rgba(165, 243, 252, 0.13)');
      grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 78, 42, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawIcarusCloudDrift(
    ctx: CanvasRenderingContext2D,
    left: number,
    top: number,
    w: number,
    h: number,
    t: number
  ): void {
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const cx = left + ((i * 240 + t * 22) % (w + 260)) - 130;
      const cy = top + ((i * 160 + 70) % h);
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 120);
      grad.addColorStop(0, 'rgba(224, 242, 254, 0.18)');
      grad.addColorStop(1, 'rgba(224, 242, 254, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 120, 56, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawPortal(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    label: string,
    t: number
  ): void {
    ctx.save();
    const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
    grad.addColorStop(0, 'rgba(224, 242, 254, 0.92)');
    grad.addColorStop(0.42, 'rgba(56, 189, 248, 0.65)');
    grad.addColorStop(0.8, 'rgba(99, 102, 241, 0.35)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.68, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rotating magic ring
    ctx.translate(x, y);
    ctx.scale(1, 0.68);
    ctx.rotate(t * 1.9);
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([12, 8]);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Label pill
    ctx.save();
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const textW = ctx.measureText(label).width + 16;
    ctx.fillStyle = 'rgba(10, 14, 26, 0.78)';
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - textW * 0.5, y - r - 18, textW, 20, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#bae6fd';
    ctx.fillText(label, x, y - r - 4);
    ctx.restore();
  }

  private drawObstacle(ctx: CanvasRenderingContext2D, o: ObstacleDef, t: number): void {
    const s = o.scale;
    ctx.save();
    ctx.translate(o.x, o.y);

    // Grounded 2.5D shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(6 * s, 6 * s, o.radius * 1.15, o.radius * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();

    switch (o.kind) {
      case 'tree': {
        // Trunk
        ctx.fillStyle = '#4a2e1b';
        ctx.strokeStyle = '#1c110a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-6 * s, -22 * s, 12 * s, 26 * s, 3);
        ctx.fill();
        ctx.stroke();
        // Multi-layered lush canopy
        const sway = Math.sin(t * 1.6 + o.x * 0.02) * 2.2;
        const colors = ['#1e3f1d', '#2b5927', '#3f7836'];
        for (let i = 0; i < 3; i++) {
          ctx.fillStyle = colors[i];
          ctx.beginPath();
          ctx.arc(
            (i - 1) * 9 * s + sway,
            (-30 - i * 8) * s,
            (22 - i * 3) * s,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.strokeStyle = 'rgba(12, 24, 12, 0.65)';
          ctx.stroke();
        }
        break;
      }

      case 'pine': {
        // Devias snow-laden evergreen
        ctx.fillStyle = '#3e2723';
        ctx.fillRect(-4 * s, -14 * s, 8 * s, 18 * s);
        for (let i = 0; i < 3; i++) {
          const yTop = (-56 + i * 14) * s;
          const halfW = (14 + i * 8) * s;
          ctx.fillStyle = i === 0 ? '#e0f2fe' : '#1e4e5f';
          ctx.strokeStyle = '#0f2936';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(0, yTop);
          ctx.lineTo(-halfW, yTop + 20 * s);
          ctx.lineTo(halfW, yTop + 20 * s);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Snow cap
          ctx.fillStyle = '#f0f9ff';
          ctx.beginPath();
          ctx.moveTo(0, yTop);
          ctx.lineTo(-halfW * 0.52, yTop + 9 * s);
          ctx.lineTo(halfW * 0.52, yTop + 9 * s);
          ctx.closePath();
          ctx.fill();
        }
        break;
      }

      case 'coral': {
        // Vibrant Atlans coral reef + swaying underwater kelp!
        const sway = Math.sin(t * 2.6 + o.x * 0.03) * 5;
        // Swaying kelp strands
        ctx.strokeStyle = '#14b8a6';
        ctx.lineWidth = 3.5 * s;
        ctx.lineCap = 'round';
        for (let k = -1; k <= 1; k += 2) {
          ctx.beginPath();
          ctx.moveTo(k * 12 * s, 2);
          ctx.quadraticCurveTo(k * 16 * s + sway, -18 * s, k * 10 * s + sway * 1.4, -38 * s);
          ctx.stroke();
        }
        // Branching luminous coral
        const coralPalette = ['#f43f5e', '#ec4899', '#fb923c', '#2dd4bf'];
        const cCol = coralPalette[o.variant % coralPalette.length];
        ctx.fillStyle = cCol;
        ctx.strokeStyle = '#082f49';
        ctx.lineWidth = 1.6;
        for (let b = -1; b <= 1; b++) {
          ctx.beginPath();
          ctx.ellipse(b * 10 * s, (-14 - (b === 0 ? 8 : 0)) * s, 8 * s, 15 * s, b * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        // Soft coral glow
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(103, 232, 249, 0.16)';
        ctx.beginPath();
        ctx.arc(0, -16 * s, 24 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        break;
      }

      case 'crystal': {
        const pulse = 0.72 + 0.28 * Math.sin(t * 3.2 + o.x);
        ctx.fillStyle = '#0ea5e9';
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -44 * s);
        ctx.lineTo(-14 * s, -12 * s);
        ctx.lineTo(-6 * s, 4 * s);
        ctx.lineTo(12 * s, 2 * s);
        ctx.lineTo(15 * s, -18 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(56, 189, 248, ${0.22 * pulse})`;
        ctx.beginPath();
        ctx.arc(0, -22 * s, 28 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        break;
      }

      case 'brazier': {
        // Gothic stone pedestal + animated flickering MU flame
        ctx.fillStyle = '#3f3f46';
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-12 * s, -22 * s, 24 * s, 26 * s, 4);
        ctx.fill();
        ctx.stroke();
        const flick = Math.sin(t * 14 + o.x) * 3;
        ctx.globalCompositeOperation = 'lighter';
        const fGrad = ctx.createRadialGradient(0, -30 * s, 2, 0, -28 * s, 32 * s);
        fGrad.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
        fGrad.addColorStop(0.45, 'rgba(249, 115, 22, 0.55)');
        fGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(flick * 0.3, -30 * s, 30 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
        break;
      }

      case 'house': {
        // 2.5D stone & timber medieval cottage
        ctx.fillStyle = '#57534e';
        ctx.strokeStyle = '#1c1917';
        ctx.lineWidth = 1.8;
        ctx.fillRect(-30 * s, -34 * s, 60 * s, 36 * s);
        ctx.strokeRect(-30 * s, -34 * s, 60 * s, 36 * s);
        // Pitched slate roof
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.moveTo(-36 * s, -32 * s);
        ctx.lineTo(0, -62 * s);
        ctx.lineTo(36 * s, -32 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Warm glowing window
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-10 * s, -22 * s, 10 * s, 11 * s);
        ctx.fillStyle = '#3b2416';
        ctx.fillRect(8 * s, -20 * s, 11 * s, 22 * s);
        break;
      }

      case 'pillar':
      case 'statue': {
        ctx.fillStyle = '#64748b';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-13 * s, -48 * s, 26 * s, 50 * s, 4);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-16 * s, -52 * s, 32 * s, 7 * s);
        ctx.fillRect(-16 * s, -4 * s, 32 * s, 7 * s);
        break;
      }

      default: {
        // Sculpted boulder
        ctx.fillStyle = '#52525b';
        ctx.strokeStyle = '#18181b';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-18 * s, 2 * s);
        ctx.lineTo(-14 * s, -16 * s);
        ctx.lineTo(4 * s, -22 * s);
        ctx.lineTo(19 * s, -10 * s);
        ctx.lineTo(16 * s, 4 * s);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath();
        ctx.moveTo(-12 * s, -14 * s);
        ctx.lineTo(4 * s, -20 * s);
        ctx.lineTo(6 * s, -8 * s);
        ctx.closePath();
        ctx.fill();
        break;
      }
    }

    ctx.restore();
  }

  private drawGroundDrop(ctx: CanvasRenderingContext2D, d: GroundDropEntity, t: number): void {
    ctx.save();
    ctx.translate(d.x, d.y);

    // Tall volumetric MU loot light pillar for Jewels, Excellent Gear & Quest Tokens!
    if (d.beamStrength > 0.2) {
      const h = 48 + d.beamStrength * 52;
      const w = 7 + d.beamStrength * 6;
      const pulse = 0.75 + 0.25 * Math.sin(t * 6 + d.id);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const grad = ctx.createLinearGradient(0, 0, 0, -h);
      grad.addColorStop(0, d.beamColor);
      grad.addColorStop(0.55, d.beamColor + '66');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.72 * pulse;
      ctx.fillStyle = grad;
      ctx.fillRect(-w * 0.5, -h, w, h);

      // Ground glow ring
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 1.4, w * 0.7, 0, 0, Math.PI * 2);
      ctx.fillStyle = d.beamColor;
      ctx.globalAlpha = 0.45 * pulse;
      ctx.fill();
      ctx.restore();
    }

    // Loot chest / coin / jewel icon
    const bob = Math.sin(t * 4.5 + d.id) * 2.5;
    if (d.zen) {
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#713f12';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, -4 + bob, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = d.beamColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -13 + bob);
      ctx.lineTo(8, -5 + bob);
      ctx.lineTo(0, 2 + bob);
      ctx.lineTo(-8, -5 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Crisp MU drop nameplate
    ctx.font = d.beamStrength >= 2 ? 'bold 11px system-ui, sans-serif' : '10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const textW = ctx.measureText(d.label).width + 10;
    ctx.fillStyle = 'rgba(8, 11, 20, 0.76)';
    ctx.beginPath();
    ctx.roundRect(-textW * 0.5, 6, textW, 16, 4);
    ctx.fill();
    ctx.fillStyle = d.item?.excellentAffixes.length
      ? '#4ade80'
      : d.beamStrength >= 2
        ? '#f5d0fe'
        : d.zen
          ? '#fde047'
          : '#e2e8f0';
    ctx.fillText(d.label, 0, 17);

    ctx.restore();
  }

  private drawNpc(
    ctx: CanvasRenderingContext2D,
    npc: { x: number; y: number; name: string; title: string; color: string; role: string },
    t: number
  ): void {
    ctx.save();
    ctx.translate(npc.x, npc.y);

    // Golden NPC aura ring
    ctx.strokeStyle = npc.color;
    ctx.globalAlpha = 0.5 + 0.25 * Math.sin(t * 3.5);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 4, 22, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 5, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Robed silhouette
    ctx.fillStyle = npc.color;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-13, 3);
    ctx.lineTo(-9, -24);
    ctx.lineTo(9, -24);
    ctx.lineTo(13, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Head + halo
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(0, -32, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Priestess / Goblin emblem above head
    if (npc.role === 'priestess' || npc.role === 'goblin_preview') {
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 14px system-ui';
      ctx.textAlign = 'center';
      ctx.fillText('★', 0, -47 + Math.sin(t * 5) * 3);
    }

    // Name & title
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    ctx.strokeText(npc.name, 0, -56);
    ctx.fillStyle = '#fef08a';
    ctx.fillText(npc.name, 0, -56);

    ctx.font = '10px system-ui, sans-serif';
    ctx.strokeText(npc.title, 0, -44);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(npc.title, 0, -44);

    ctx.restore();
  }

  private drawMonster(
    ctx: CanvasRenderingContext2D,
    m: MonsterEntity,
    isTarget: boolean,
    t: number
  ): void {
    const tpl = m.template;
    const r = tpl.radius;
    const bob = Math.sin(m.animPhase) * 3;

    ctx.save();
    ctx.translate(m.x, m.y);

    // Selected target ring
    if (isTarget) {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 4, r + 10, (r + 10) * 0.56, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Boss radiant floor aura
    if (tpl.isBoss) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = tpl.glowColor ?? '#f97316';
      ctx.lineWidth = 2.6;
      ctx.globalAlpha = 0.55 + 0.3 * Math.sin(t * 5);
      ctx.beginPath();
      ctx.ellipse(0, 4, r + 14, (r + 14) * 0.55, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Grounded drop shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 6, r * 0.95, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();

    const fillMain = m.hitFlash > 0 ? '#ffffff' : tpl.colorPrimary;
    const fillAccent = m.hitFlash > 0 ? '#fecaca' : tpl.colorSecondary;

    // Distinct stylized fantasy silhouettes per bodyStyle
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2.1;

    switch (tpl.bodyStyle) {
      case 'spider': {
        // 6 animated legs
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 2.4;
        for (let side = -1; side <= 1; side += 2) {
          for (let leg = -1; leg <= 1; leg++) {
            const swing = Math.sin(m.animPhase * 2 + leg) * 4;
            ctx.beginPath();
            ctx.moveTo(side * 6, -6);
            ctx.lineTo(side * 16, -12 + leg * 6 + swing);
            ctx.lineTo(side * 22, 2 + leg * 5);
            ctx.stroke();
          }
        }
        ctx.fillStyle = fillMain;
        ctx.strokeStyle = '#090d16';
        ctx.beginPath();
        ctx.ellipse(0, -8 + bob * 0.5, 13, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Glowing venom eyes
        ctx.fillStyle = fillAccent;
        ctx.beginPath();
        ctx.arc(-4, -10 + bob * 0.5, 2.3, 0, Math.PI * 2);
        ctx.arc(4, -10 + bob * 0.5, 2.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'hydra': {
        // Iconic Atlans Sea Demon Hydra / Nine-Headed Hydra! Multiple swaying serpentine heads!
        const heads = tpl.id === 'nine_head_hydra' ? 5 : 3;
        // Scaled sea serpent body
        ctx.fillStyle = fillMain;
        ctx.beginPath();
        ctx.ellipse(0, -10 + bob, r * 0.9, r * 0.65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        for (let h = 0; h < heads; h++) {
          const spread = ((h - (heads - 1) * 0.5) / Math.max(1, heads * 0.5)) * 24;
          const sway = Math.sin(t * 4.2 + h * 1.4) * 7;
          const hx = spread + sway;
          const hy = -34 - (h === Math.floor(heads / 2) ? 10 : 0) + Math.cos(t * 3.5 + h) * 4;

          ctx.strokeStyle = fillMain;
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(spread * 0.35, -12);
          ctx.quadraticCurveTo(spread * 0.8 + sway * 0.6, -24, hx, hy);
          ctx.stroke();

          ctx.fillStyle = fillAccent;
          ctx.strokeStyle = '#082f49';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(hx, hy, 7.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Glowing sea-demon eyes
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(hx - 2.5, hy - 1, 1.8, 0, Math.PI * 2);
          ctx.arc(hx + 2.5, hy - 1, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      }

      case 'dragon_bud':
      case 'drakan':
      case 'phoenix': {
        // Winged flying beast
        const flap = Math.sin(t * 10 + m.id) * 10;
        ctx.fillStyle = fillAccent;
        // Left & right wings
        ctx.beginPath();
        ctx.moveTo(-6, -18 + bob);
        ctx.lineTo(-r * 1.45, -28 - flap + bob);
        ctx.lineTo(-r * 1.0, -6 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(6, -18 + bob);
        ctx.lineTo(r * 1.45, -28 - flap + bob);
        ctx.lineTo(r * 1.0, -6 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Body & crested head
        ctx.fillStyle = fillMain;
        ctx.beginPath();
        ctx.ellipse(0, -16 + bob, r * 0.65, r * 0.78, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(-4, -22 + bob, 2.4, 0, Math.PI * 2);
        ctx.arc(4, -22 + bob, 2.4, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      case 'bahamut':
      case 'valkyrie': {
        // Atlans aquatic beasts (sleek finned body + bioluminescent crest)
        ctx.fillStyle = fillMain;
        ctx.beginPath();
        ctx.ellipse(0, -16 + bob, r * 0.85, r * 0.62, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Fin crest
        ctx.fillStyle = fillAccent;
        ctx.beginPath();
        ctx.moveTo(-14, -22 + bob);
        ctx.lineTo(0, -36 + bob);
        ctx.lineTo(14, -22 + bob);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-5, -17 + bob, 2.5, 0, Math.PI * 2);
        ctx.arc(5, -17 + bob, 2.5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }

      default: {
        // Armored / humanoid / demon silhouette (Skeleton, Bull, Yeti, Ice Queen, Gorgon, Death Knight, Balrog)
        ctx.fillStyle = fillMain;
        ctx.beginPath();
        ctx.roundRect(-r * 0.65, -r * 1.45 + bob, r * 1.3, r * 1.35, 7);
        ctx.fill();
        ctx.stroke();

        // Shoulder armor / horns
        ctx.fillStyle = fillAccent;
        ctx.beginPath();
        ctx.arc(-r * 0.62, -r * 1.15 + bob, r * 0.34, 0, Math.PI * 2);
        ctx.arc(r * 0.62, -r * 1.15 + bob, r * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Head
        ctx.fillStyle = fillMain;
        ctx.beginPath();
        ctx.arc(0, -r * 1.72 + bob, r * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Glowing eyes
        ctx.fillStyle = tpl.isBoss ? '#fef08a' : '#ef4444';
        ctx.beginPath();
        ctx.arc(-4, -r * 1.75 + bob, 2.3, 0, Math.PI * 2);
        ctx.arc(4, -r * 1.75 + bob, 2.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
    }

    // Monster HP bar + level & name
    const barW = tpl.isBoss ? 58 : 38;
    const barY = -r * 2.25 - 12;
    const hpRatio = Math.max(0, Math.min(1, m.hp / m.maxHp));

    ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
    ctx.fillRect(-barW * 0.5, barY, barW, 5);
    ctx.fillStyle = tpl.isBoss ? '#f59e0b' : '#ef4444';
    ctx.fillRect(-barW * 0.5 + 1, barY + 1, (barW - 2) * hpRatio, 3);

    if (isTarget || tpl.isBoss || m.aggroed) {
      ctx.font = tpl.isBoss ? 'bold 11px system-ui, sans-serif' : '10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 3;
      const label = `${tpl.isBoss ? '👑 ' : ''}${tpl.name} Lv.${tpl.level}`;
      ctx.strokeText(label, 0, barY - 4);
      ctx.fillStyle = tpl.isBoss ? '#fde047' : '#f8fafc';
      ctx.fillText(label, 0, barY - 4);
    }

    ctx.restore();
  }

  private drawPlayer(ctx: CanvasRenderingContext2D, world: GameWorld): void {
    const p = world.player;
    const cls = CLASSES[p.classId];
    const t = world.worldTime;
    const bob = world.playerMoving ? Math.sin(world.playerAnimPhase) * 2.8 : Math.sin(t * 3.2) * 1.4;

    const armorItem = p.equipment.armor;
    const weaponItem = p.equipment.mainHand;
    const wingsItem = p.equipment.wings;
    const shieldItem = p.equipment.offHand;

    const armorColor = armorItem ? getItemTemplate(armorItem.templateId).color : cls.primaryColor;
    const armorAccent = armorItem ? getItemTemplate(armorItem.templateId).accentColor : cls.secondaryColor;
    const weaponColor = weaponItem ? getItemTemplate(weaponItem.templateId).color : '#e2e8f0';
    const weaponAccent = weaponItem ? getItemTemplate(weaponItem.templateId).accentColor : '#ffffff';

    const maxEnh = Math.max(
      armorItem?.enhanceLevel ?? 0,
      weaponItem?.enhanceLevel ?? 0,
      p.equipment.helm?.enhanceLevel ?? 0
    );
    const glow = getGlowTier(maxEnh);
    const glowDetail = world.quality.getProfile().glowDetail;

    ctx.save();
    ctx.translate(p.x, p.y);

    // 1. Grounded shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Active Buff floor rune ring
    if (world.activeBuffs.length > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 5, 28, 15, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Authentic MU Enhancement Aura (+7~+15 radiant halos & orbiting light motes!)
    if (glow.intensity > 0) {
      this.drawEnhancementAura(ctx, glow, t, glowDetail, bob);
    }

    // 4. Flowing Animated Wings (iconic MU visual!)
    if (wingsItem) {
      const wingTpl = getItemTemplate(wingsItem.templateId);
      const wingGlow = getGlowTier(wingsItem.enhanceLevel);
      this.drawPlayerWings(
        ctx,
        cls.wingStyle,
        wingTpl.color,
        wingTpl.accentColor,
        wingTpl.tier,
        wingGlow.intensity,
        t,
        bob
      );
    }

    // 5. Articulated Hero Body with crisp outline
    const hitTint = world.playerHitFlash > 0;
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 2.2;

    // Legs / Greaves
    const legStride = world.playerMoving ? Math.sin(world.playerAnimPhase) * 5 : 0;
    ctx.fillStyle = hitTint ? '#fecaca' : armorColor;
    ctx.beginPath();
    ctx.roundRect(-9, -11 + legStride * 0.4, 7, 14, 3);
    ctx.roundRect(2, -11 - legStride * 0.4, 7, 14, 3);
    ctx.fill();
    ctx.stroke();

    // Torso Cuirass
    ctx.fillStyle = hitTint ? '#ffffff' : armorColor;
    ctx.beginPath();
    ctx.moveTo(-13, -31 + bob);
    ctx.lineTo(13, -31 + bob);
    ctx.lineTo(10, -10 + bob);
    ctx.lineTo(-10, -10 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Metallic chest trim & +3~+15 sheen overlay
    ctx.fillStyle = armorAccent;
    ctx.beginPath();
    ctx.moveTo(-5, -29 + bob);
    ctx.lineTo(5, -29 + bob);
    ctx.lineTo(0, -16 + bob);
    ctx.closePath();
    ctx.fill();

    // Pauldrons (bold fantasy MU shoulders)
    ctx.fillStyle = armorAccent;
    ctx.beginPath();
    ctx.ellipse(-14, -27 + bob, 7.5, 6, -0.35, 0, Math.PI * 2);
    ctx.ellipse(14, -27 + bob, 7.5, 6, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Helm / Head
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(0, -39 + bob, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Class helmet / crown crest
    ctx.fillStyle = armorColor;
    ctx.beginPath();
    ctx.arc(0, -41 + bob, 9.2, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = armorAccent;
    ctx.beginPath();
    ctx.moveTo(0, -55 + bob);
    ctx.lineTo(-4, -44 + bob);
    ctx.lineTo(4, -44 + bob);
    ctx.closePath();
    ctx.fill();

    // Armor enhancement metallic tint sheen (+3..+15)
    if (glow.intensity > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.28 + glow.intensity * 0.38;
      ctx.fillStyle = glow.tintColor;
      ctx.beginPath();
      ctx.ellipse(0, -24 + bob, 16, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 6. Shield (left hand)
    if (shieldItem) {
      const shTpl = getItemTemplate(shieldItem.templateId);
      ctx.fillStyle = shTpl.color;
      ctx.strokeStyle = shTpl.accentColor;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-20, -28 + bob);
      ctx.lineTo(-10, -28 + bob);
      ctx.lineTo(-11, -14 + bob);
      ctx.lineTo(-15, -9 + bob);
      ctx.lineTo(-19, -14 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 7. Weapon (right hand) with swing animation & +3~+15 blade glow!
    const swing = world.playerAttackAnim > 0 ? Math.sin(world.playerAttackAnim * 22) * 1.15 : 0;
    const wpnGlow = getGlowTier(weaponItem?.enhanceLevel ?? 0);
    ctx.save();
    ctx.translate(15, -22 + bob);
    ctx.rotate(-0.55 + swing + Math.sin(t * 3) * 0.06);

    if (wpnGlow.intensity > 0) {
      ctx.shadowColor = wpnGlow.auraColor;
      ctx.shadowBlur = 8 + wpnGlow.intensity * 18;
    }

    if (p.classId === 'fe') {
      // Radiant Bow
      ctx.strokeStyle = weaponAccent;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 18, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(3, -17);
      ctx.lineTo(3, 17);
      ctx.stroke();
    } else if (p.classId === 'dw') {
      // Crystal Staff
      ctx.strokeStyle = weaponColor;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(0, 12);
      ctx.lineTo(0, -26);
      ctx.stroke();
      ctx.fillStyle = weaponAccent;
      ctx.beginPath();
      ctx.arc(0, -29, 6.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Sword / Greatsword / Scepter
      ctx.fillStyle = wpnGlow.intensity >= 0.7 ? wpnGlow.auraColor : weaponAccent;
      ctx.strokeStyle = weaponColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(4.5, -6);
      ctx.lineTo(-4.5, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Crossguard
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-7, -7, 14, 3.5);
    }
    ctx.restore();

    // 8. Guardian Pet preview hovering next to player
    if (p.equipment.pet) {
      const px = -24 + Math.cos(t * 2.8) * 5;
      const py = -44 + Math.sin(t * 4.2) * 5;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const pGrad = ctx.createRadialGradient(px, py, 1, px, py, 12);
      pGrad.addColorStop(0, '#ffffff');
      pGrad.addColorStop(0.5, '#fde047');
      pGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, py, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 9. Player Nameplate + Enhancement Badge
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    const badge = maxEnh >= 7 ? ` [+${maxEnh}]` : '';
    const title = `${p.name} Lv.${p.level}${badge}`;
    ctx.strokeText(title, 0, -61 + bob);
    ctx.fillStyle = maxEnh >= 10 ? '#fde047' : '#ffffff';
    ctx.fillText(title, 0, -61 + bob);

    ctx.restore();
  }

  private drawPlayerWings(
    ctx: CanvasRenderingContext2D,
    style: string,
    primary: string,
    accent: string,
    tier: number,
    glowIntensity: number,
    t: number,
    bob: number
  ): void {
    const flap = Math.sin(t * 5.2) * 0.16;
    const span = 28 + tier * 3.5;

    ctx.save();
    ctx.translate(0, -26 + bob);

    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(-0.22 + flap);

      // Luminous outer feather membrane
      const grad = ctx.createLinearGradient(0, 0, span, -24);
      grad.addColorStop(0, primary);
      grad.addColorStop(0.7, accent);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');

      ctx.globalAlpha = 0.86;
      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.7)';
      ctx.lineWidth = 1.4;

      ctx.beginPath();
      ctx.moveTo(4, 2);
      ctx.quadraticCurveTo(span * 0.55, -28, span * 1.15, -18);
      ctx.quadraticCurveTo(span * 0.92, -4, span * 0.85, 6);
      ctx.quadraticCurveTo(span * 0.52, 12, 5, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Secondary lower feather plume for richer MU wing silhouette
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.moveTo(4, 6);
      ctx.quadraticCurveTo(span * 0.55, 4, span * 0.92, 16);
      ctx.quadraticCurveTo(span * 0.45, 22, 4, 14);
      ctx.closePath();
      ctx.fill();

      // Additive energy shimmer on wingtips
      if (glowIntensity > 0 || style !== 'cape') {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.32 + glowIntensity * 0.35;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.ellipse(span * 0.65, -6, span * 0.45, 10, -0.25, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  private drawEnhancementAura(
    ctx: CanvasRenderingContext2D,
    glow: ReturnType<typeof getGlowTier>,
    t: number,
    detail: number,
    bob: number
  ): void {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Radiant body halo
    const pulse = 0.82 + 0.18 * Math.sin(t * 6.5);
    const radius = (26 + glow.intensity * 26) * pulse;
    const grad = ctx.createRadialGradient(0, -24 + bob, 4, 0, -24 + bob, radius);
    grad.addColorStop(0, glow.auraColor);
    grad.addColorStop(0.5, glow.tintColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = glow.intensity * 0.48;
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, -24 + bob, radius, 0, Math.PI * 2);
    ctx.fill();

    // Concentric rotating energy rings (+7..+15)
    for (let r = 0; r < glow.ringCount; r++) {
      ctx.save();
      ctx.translate(0, 4);
      ctx.scale(1, 0.52);
      ctx.rotate(t * (r % 2 === 0 ? 2.4 : -3.1) + r);
      ctx.strokeStyle = r === 0 ? glow.auraColor : glow.tintColor;
      ctx.globalAlpha = glow.intensity * 0.65;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 24 + r * 8, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Orbiting sparks (+5..+15)
    const count = Math.max(0, Math.round(glow.particleCount * detail));
    for (let i = 0; i < count; i++) {
      const a = t * 3.4 + (i / Math.max(1, count)) * Math.PI * 2;
      const ox = Math.cos(a) * (20 + (i % 3) * 6);
      const oy = -22 + bob + Math.sin(a * 1.5) * 18;
      ctx.fillStyle = i % 2 === 0 ? glow.auraColor : glow.tintColor;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(ox, oy, 2.2 + glow.intensity * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  private drawProjectiles(
    ctx: CanvasRenderingContext2D,
    world: GameWorld,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number
  ): void {
    const list = world.projectiles.items;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < list.length; i++) {
      const p: PooledProjectile = list[i];
      if (!p.active) continue;
      if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);

      if (p.style === 'arrow') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(12, 0);
        ctx.stroke();
        ctx.fillStyle = p.accentColor;
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(6, -5);
        ctx.lineTo(6, 5);
        ctx.closePath();
        ctx.fill();
      } else if (p.style === 'crescent') {
        // MG Power Slash glowing purple moon wave
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(-8, 0, 22, -Math.PI * 0.42, Math.PI * 0.42);
        ctx.stroke();
        ctx.strokeStyle = p.accentColor;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      } else if (p.style === 'evil_spirit') {
        // DW Evil Spirits dark spectral dragon body segments + glowing eyes
        for (let seg = 3; seg >= 0; seg--) {
          const sx = -seg * 11;
          const sy = Math.sin(p.age * 24 + seg) * 4;
          const sr = 10 - seg * 1.8;
          ctx.fillStyle = seg === 0 ? p.accentColor : p.color;
          ctx.globalAlpha = 0.85 - seg * 0.16;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(4, -3, 2, 0, Math.PI * 2);
        ctx.arc(4, 3, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Fire Chain / Monster Orb
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, p.radius);
        grad.addColorStop(0, p.accentColor);
        grad.addColorStop(0.55, p.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    ctx.restore();
  }

  private drawParticles(
    ctx: CanvasRenderingContext2D,
    world: GameWorld,
    minX: number,
    maxX: number,
    minY: number,
    maxY: number
  ): void {
    const items = world.particles.items;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (let i = 0; i < items.length; i++) {
      const p = items[i];
      if (!p.active) continue;
      if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;

      const t = p.age / p.maxAge;
      const size = p.size + (p.endSize - p.size) * t;
      ctx.globalAlpha = Math.max(0, p.alpha);

      if (p.kind === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1.5, 4 * (1 - t));
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, Math.max(1, size), Math.max(1, size * 0.6), 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'slash_arc') {
        ctx.save();
        ctx.translate(p.x, p.y - 16);
        ctx.scale(1, 0.68);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(2, 7 * (1 - t));
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(4, size), p.angle, p.angle + Math.PI * 0.95);
        ctx.stroke();
        ctx.strokeStyle = p.secondaryColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      } else if (p.kind === 'pillar') {
        const grad = ctx.createLinearGradient(p.x, p.y + 8, p.x, p.y - 135);
        grad.addColorStop(0, p.color);
        grad.addColorStop(0.6, p.secondaryColor);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(p.x - size * 0.5, p.y - 135, size, 140);
      } else if (p.kind === 'bubble') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.5, size), 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'shard') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y + size);
        ctx.lineTo(p.x - size * 0.4, p.y - size);
        ctx.lineTo(p.x + size * 0.4, p.y - size);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, size), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  private drawFloatingTexts(ctx: CanvasRenderingContext2D, world: GameWorld): void {
    const items = world.floatingTexts.items;
    ctx.save();
    ctx.textAlign = 'center';

    for (let i = 0; i < items.length; i++) {
      const f = items[i];
      if (!f.active) continue;
      const t = f.age / f.maxAge;
      const alpha = t > 0.7 ? (1 - t) / 0.3 : 1;
      const fontSize = Math.round(14 * f.scale);

      ctx.globalAlpha = Math.max(0, alpha);
      ctx.font = `900 ${fontSize}px system-ui, sans-serif`;
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#05070e';

      let fill = '#f8fafc';
      if (f.style === 'excellent') fill = '#22c55e'; // Iconic MU green Excellent Damage!
      else if (f.style === 'crit') fill = '#facc15';
      else if (f.style === 'heal') fill = '#4ade80';
      else if (f.style === 'exp') fill = '#c084fc';
      else if (f.style === 'player_hit') fill = '#f87171';
      else if (f.style === 'loot') fill = '#fde047';
      else if (f.style === 'miss') fill = '#94a3b8';

      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = fill;
      ctx.fillText(f.text, f.x, f.y);
    }

    ctx.restore();
  }
}
