import type { MapDef } from '../types/game';

function hash2D(x: number, y: number, seed: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 0xffffffff;
}

/**
 * Offscreen prerendered terrain cache for each MU map.
 * Drawn once on map load, then blitted in a single GPU drawImage call per frame!
 */
export class TerrainCache {
  canvas: HTMLCanvasElement;
  scale = 0.75; // 1650x1275 backing store for 2200x1700 world: crisp + low memory on mobile
  mapId: string = '';

  constructor() {
    this.canvas = document.createElement('canvas');
  }

  buildForMap(map: MapDef): void {
    if (this.mapId === map.id && this.canvas.width > 0) return;
    this.mapId = map.id;

    const w = Math.round(map.width * this.scale);
    const h = Math.round(map.height * this.scale);
    this.canvas.width = w;
    this.canvas.height = h;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(this.scale, this.scale);

    // 1. Base ground gradient
    const bgGrad = ctx.createRadialGradient(
      map.safeZone.x,
      map.safeZone.y,
      100,
      map.width * 0.5,
      map.height * 0.5,
      map.width * 0.78
    );
    bgGrad.addColorStop(0, map.palette.groundAccent);
    bgGrad.addColorStop(0.5, map.palette.groundBase);
    bgGrad.addColorStop(1, map.palette.groundAlt);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, map.width, map.height);

    // 2. Biome-specific textured ground tiles & organic noise patches
    this.drawBiomeSurface(ctx, map);

    // 3. Connecting stone / sand roads from safeZone to portals & farming spots
    this.drawRoads(ctx, map);

    // 4. Safe Zone ornate citadel plaza
    this.drawSafeZonePlaza(ctx, map);

    // 5. Farming Spot subtle territory rings & ground runes
    for (const spot of map.spots) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, spot.radius * 0.85, 0, Math.PI * 2);
      ctx.strokeStyle = spot.isBossSpot
        ? 'rgba(248, 113, 113, 0.18)'
        : 'rgba(250, 204, 21, 0.10)';
      ctx.lineWidth = spot.isBossSpot ? 3 : 2;
      ctx.setLineDash([12, 10]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Subtle dark scorched/trodden center of spot
      const spotGrad = ctx.createRadialGradient(spot.x, spot.y, 10, spot.x, spot.y, spot.radius * 0.85);
      spotGrad.addColorStop(0, spot.isBossSpot ? 'rgba(185, 28, 28, 0.16)' : 'rgba(0, 0, 0, 0.14)');
      spotGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spotGrad;
      ctx.fill();
      ctx.restore();
    }

    // 6. Map border vignette wall
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.lineWidth = 42;
    ctx.strokeRect(21, 21, map.width - 42, map.height - 42);

    ctx.restore();
  }

  private drawBiomeSurface(ctx: CanvasRenderingContext2D, map: MapDef): void {
    const seed = map.id.charCodeAt(0) * 97 + map.id.charCodeAt(1) * 31;

    if (map.biome === 'grass_fortress') {
      // Layered grass patches, tufts, pebbles, wildflower flecks
      for (let i = 0; i < 420; i++) {
        const rx = hash2D(i, 1, seed) * map.width;
        const ry = hash2D(i, 2, seed) * map.height;
        const r = 30 + hash2D(i, 3, seed) * 95;
        ctx.fillStyle =
          i % 3 === 0
            ? 'rgba(72, 112, 54, 0.22)'
            : i % 3 === 1
              ? 'rgba(26, 46, 22, 0.25)'
              : 'rgba(104, 88, 56, 0.14)';
        ctx.beginPath();
        ctx.ellipse(rx, ry, r, r * 0.65, hash2D(i, 4, seed) * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
      // Crisp grass blade clusters
      ctx.strokeStyle = 'rgba(116, 166, 82, 0.35)';
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 520; i++) {
        const gx = hash2D(i, 10, seed) * map.width;
        const gy = hash2D(i, 11, seed) * map.height;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx - 3, gy - 8);
        ctx.moveTo(gx + 3, gy);
        ctx.lineTo(gx + 6, gy - 9);
        ctx.stroke();
      }
    } else if (map.biome === 'snow_village') {
      // Soft snowdrifts & ice crystals
      for (let i = 0; i < 360; i++) {
        const rx = hash2D(i, 1, seed) * map.width;
        const ry = hash2D(i, 2, seed) * map.height;
        const r = 40 + hash2D(i, 3, seed) * 110;
        ctx.fillStyle =
          i % 2 === 0 ? 'rgba(240, 249, 255, 0.26)' : 'rgba(125, 180, 212, 0.22)';
        ctx.beginPath();
        ctx.ellipse(rx, ry, r, r * 0.55, hash2D(i, 4, seed) * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // Frozen cracks
      ctx.strokeStyle = 'rgba(56, 130, 178, 0.28)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 120; i++) {
        const cx = hash2D(i, 6, seed) * map.width;
        const cy = hash2D(i, 7, seed) * map.height;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 22, cy + 9);
        ctx.lineTo(cx + 38, cy - 6);
        ctx.stroke();
      }
    } else if (map.biome === 'dungeon_crypt' || map.biome === 'lost_tower') {
      // Isometric / gothic stone block floor grid
      const tileSize = 68;
      ctx.strokeStyle =
        map.biome === 'lost_tower'
          ? 'rgba(120, 82, 165, 0.20)'
          : 'rgba(10, 8, 16, 0.42)';
      ctx.lineWidth = 1.5;
      for (let y = 0; y < map.height; y += tileSize) {
        for (let x = 0; x < map.width; x += tileSize) {
          const h = hash2D(x, y, seed);
          if (h > 0.62) {
            ctx.fillStyle =
              map.biome === 'lost_tower'
                ? 'rgba(65, 45, 92, 0.26)'
                : 'rgba(64, 58, 76, 0.22)';
            ctx.fillRect(x + 2, y + 2, tileSize - 4, tileSize - 4);
          } else if (h < 0.14) {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
            ctx.fillRect(x + 2, y + 2, tileSize - 4, tileSize - 4);
          }
          ctx.strokeRect(x, y, tileSize, tileSize);
        }
      }
      // Eerie crimson/violet runic fissures
      ctx.strokeStyle =
        map.biome === 'lost_tower'
          ? 'rgba(239, 68, 68, 0.22)'
          : 'rgba(168, 85, 247, 0.18)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 65; i++) {
        const fx = hash2D(i, 21, seed) * map.width;
        const fy = hash2D(i, 22, seed) * map.height;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.lineTo(fx + 35, fy + 16);
        ctx.lineTo(fx + 55, fy + 38);
        ctx.stroke();
      }
    } else if (map.biome === 'atlans_sea') {
      // Rich underwater ocean floor: sandy ripples + sunken Atlantean temple flagstones + bioluminescent beds
      for (let i = 0; i < 420; i++) {
        const rx = hash2D(i, 1, seed) * map.width;
        const ry = hash2D(i, 2, seed) * map.height;
        const r = 45 + hash2D(i, 3, seed) * 120;
        ctx.fillStyle =
          i % 3 === 0
            ? 'rgba(20, 118, 148, 0.24)'
            : i % 3 === 1
              ? 'rgba(6, 44, 66, 0.30)'
              : 'rgba(45, 212, 191, 0.10)';
        ctx.beginPath();
        ctx.ellipse(rx, ry, r, r * 0.42, -0.25, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sand wave ripples across seabed
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.14)';
      ctx.lineWidth = 2;
      for (let y = 40; y < map.height; y += 54) {
        ctx.beginPath();
        for (let x = 0; x <= map.width; x += 80) {
          const wy = y + Math.sin(x * 0.012 + y * 0.03) * 11;
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.stroke();
      }
      // Sunken mosaic ruins patches
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.18)';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 40; i++) {
        const mx = hash2D(i, 33, seed) * map.width;
        const my = hash2D(i, 34, seed) * map.height;
        ctx.strokeRect(mx, my, 46, 46);
        ctx.strokeRect(mx + 10, my + 10, 26, 26);
      }
    } else if (map.biome === 'icarus_sky') {
      // Celestial sky sea with glowing golden starfield & puffy cloud banks
      for (let i = 0; i < 240; i++) {
        const sx = hash2D(i, 1, seed) * map.width;
        const sy = hash2D(i, 2, seed) * map.height;
        const sr = 1.2 + hash2D(i, 3, seed) * 2.2;
        ctx.fillStyle = i % 4 === 0 ? 'rgba(253, 224, 71, 0.6)' : 'rgba(224, 242, 254, 0.45)';
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 160; i++) {
        const cx = hash2D(i, 14, seed) * map.width;
        const cy = hash2D(i, 15, seed) * map.height;
        const cr = 65 + hash2D(i, 16, seed) * 130;
        const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, cr);
        grad.addColorStop(0, 'rgba(224, 242, 254, 0.24)');
        grad.addColorStop(0.55, 'rgba(125, 211, 252, 0.10)');
        grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, cr, cr * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  private drawRoads(ctx: CanvasRenderingContext2D, map: MapDef): void {
    const targets = [
      ...map.portals.map((p) => ({ x: p.x, y: p.y })),
      ...map.spots.map((s) => ({ x: s.x, y: s.y })),
    ];
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const t of targets) {
      // Outer soft edge
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.lineWidth = 68;
      ctx.beginPath();
      ctx.moveTo(map.safeZone.x, map.safeZone.y);
      ctx.quadraticCurveTo(
        (map.safeZone.x + t.x) * 0.5,
        map.safeZone.y * 0.45 + t.y * 0.55,
        t.x,
        t.y
      );
      ctx.stroke();

      // Inner path
      ctx.strokeStyle = map.palette.pathColor;
      ctx.globalAlpha = map.biome === 'icarus_sky' ? 0.35 : 0.46;
      ctx.lineWidth = 48;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  private drawSafeZonePlaza(ctx: CanvasRenderingContext2D, map: MapDef): void {
    const { x, y, radius } = map.safeZone;
    ctx.save();

    // Stone circular fortress floor
    const grad = ctx.createRadialGradient(x, y, 20, x, y, radius);
    grad.addColorStop(0, map.biome === 'atlans_sea' ? '#1e6e8c' : map.biome === 'snow_village' ? '#cbd5e1' : '#57534e');
    grad.addColorStop(0.78, map.biome === 'atlans_sea' ? '#0e4963' : map.biome === 'snow_village' ? '#94a3b8' : '#3f3a36');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Concentric stone rings & MU emblem star
    ctx.strokeStyle = map.biome === 'atlans_sea' ? 'rgba(103, 232, 249, 0.45)' : 'rgba(250, 204, 21, 0.38)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.88, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.52, 0, Math.PI * 2);
    ctx.stroke();

    // Decorative 8-point compass rune in plaza center
    ctx.strokeStyle = map.biome === 'atlans_sea' ? 'rgba(56, 189, 248, 0.32)' : 'rgba(251, 191, 36, 0.28)';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26);
      ctx.lineTo(x + Math.cos(a) * (radius * 0.84), y + Math.sin(a) * (radius * 0.84));
      ctx.stroke();
    }

    ctx.restore();
  }
}
