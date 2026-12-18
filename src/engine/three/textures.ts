import * as THREE from 'three';
import type { BiomeType } from '../../types/game';

function hash(x: number, y: number, seed: number): number {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 0xffffffff;
}

export interface GroundTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

const groundCache = new Map<BiomeType, GroundTextureSet>();
let plazaTexCache: THREE.CanvasTexture | null = null;
let stoneWallCache: GroundTextureSet | null = null;
let causticsCache: THREE.CanvasTexture | null = null;
let glowSpriteCache: THREE.CanvasTexture | null = null;
let runeRingCache: THREE.CanvasTexture | null = null;
let featherCache: THREE.CanvasTexture | null = null;
let armorTexCache: GroundTextureSet | null = null;
let scaleTexCache: GroundTextureSet | null = null;
let kelpTexCache: THREE.CanvasTexture | null = null;
let slashArcTexCache: THREE.CanvasTexture | null = null;

function configureRepeat(tex: THREE.CanvasTexture, repeatX: number, repeatY: number): THREE.CanvasTexture {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates seamless high-detail procedural Albedo + Bump textures for each MU biome.
 */
export function getBiomeGroundTextures(biome: BiomeType): GroundTextureSet {
  const existing = groundCache.get(biome);
  if (existing) return existing;

  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  const seed = biome.charCodeAt(0) * 131 + biome.length * 17;

  if (biome === 'grass_fortress') {
    ctx.fillStyle = '#24351c';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 650; i++) {
      const x = hash(i, 1, seed) * size;
      const y = hash(i, 2, seed) * size;
      const r = 10 + hash(i, 3, seed) * 34;
      const tone = hash(i, 4, seed);
      ctx.fillStyle =
        tone < 0.35
          ? 'rgba(48, 72, 34, 0.38)'
          : tone < 0.68
            ? 'rgba(28, 44, 21, 0.42)'
            : 'rgba(68, 56, 38, 0.28)';
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          if (x + ox + r < 0 || x + ox - r > size || y + oy + r < 0 || y + oy - r > size) continue;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      bctx.fillStyle = tone > 0.5 ? 'rgba(175,175,175,0.22)' : 'rgba(85,85,85,0.22)';
      bctx.beginPath();
      bctx.arc(x, y, r * 0.7, 0, Math.PI * 2);
      bctx.fill();
    }
    for (let i = 0; i < 1600; i++) {
      const x = hash(i, 9, seed) * size;
      const y = hash(i, 10, seed) * size;
      const len = 4 + hash(i, 11, seed) * 7;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(98, 134, 62, 0.5)' : 'rgba(42, 64, 28, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (hash(i, 12, seed) - 0.5) * 4, y - len);
      ctx.stroke();
      bctx.fillStyle = i % 2 === 0 ? 'rgba(210,210,210,0.35)' : 'rgba(60,60,60,0.35)';
      bctx.fillRect(x, y, 2, 2);
    }
  } else if (biome === 'atlans_sea') {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#07273a');
    grad.addColorStop(0.5, '#0b384f');
    grad.addColorStop(1, '#062233');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 2) {
      for (let x = 0; x < size; x += 8) {
        const wave =
          Math.sin((x / size) * Math.PI * 6 + Math.sin((y / size) * Math.PI * 4) * 1.4) * 0.5 + 0.5;
        const bright = Math.round(90 + wave * 125);
        bctx.fillStyle = `rgb(${bright},${bright},${bright})`;
        bctx.fillRect(x, y, 8, 2);
        if (wave > 0.62) {
          ctx.fillStyle = `rgba(38, 136, 168, ${(wave - 0.62) * 0.34})`;
          ctx.fillRect(x, y, 8, 2);
        } else if (wave < 0.32) {
          ctx.fillStyle = `rgba(3, 18, 30, ${(0.32 - wave) * 0.44})`;
          ctx.fillRect(x, y, 8, 2);
        }
      }
    }
    ctx.strokeStyle = 'rgba(72, 186, 214, 0.16)';
    ctx.lineWidth = 2;
    const step = 128;
    for (let gx = 0; gx < size; gx += step) {
      for (let gy = 0; gy < size; gy += step) {
        if (hash(gx, gy, seed) > 0.45) {
          ctx.strokeRect(gx + 6, gy + 6, step - 12, step - 12);
          bctx.strokeStyle = '#383838';
          bctx.lineWidth = 3;
          bctx.strokeRect(gx + 6, gy + 6, step - 12, step - 12);
        }
      }
    }
  } else if (biome === 'snow_village') {
    ctx.fillStyle = '#9bbad0';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 480; i++) {
      const x = hash(i, 1, seed) * size;
      const y = hash(i, 2, seed) * size;
      const r = 16 + hash(i, 3, seed) * 44;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(232, 244, 252, 0.36)' : 'rgba(118, 160, 188, 0.30)';
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.55, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (biome === 'dungeon_crypt' || biome === 'lost_tower') {
    const isTower = biome === 'lost_tower';
    ctx.fillStyle = isTower ? '#181424' : '#1f1c26';
    ctx.fillRect(0, 0, size, size);
    const tile = 64;
    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const h = hash(x, y, seed);
        const shade = isTower
          ? `rgb(${28 + Math.round(h * 22)}, ${22 + Math.round(h * 18)}, ${44 + Math.round(h * 30)})`
          : `rgb(${36 + Math.round(h * 24)}, ${33 + Math.round(h * 20)}, ${42 + Math.round(h * 22)})`;
        ctx.fillStyle = shade;
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = '#09070d';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
        bctx.fillStyle = `rgb(${120 + Math.round(h * 75)},${120 + Math.round(h * 75)},${120 + Math.round(h * 75)})`;
        bctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      }
    }
  } else if (biome === 'blood_castle') {
    // Crimson-stained Gothic Blood Castle stone tiles
    ctx.fillStyle = '#241015';
    ctx.fillRect(0, 0, size, size);
    const tile = 64;
    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const h = hash(x, y, seed);
        ctx.fillStyle = `rgb(${56 + Math.round(h * 26)}, ${24 + Math.round(h * 14)}, ${28 + Math.round(h * 14)})`;
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = '#140609';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
        bctx.fillStyle = `rgb(${125 + Math.round(h * 75)},${125 + Math.round(h * 75)},${125 + Math.round(h * 75)})`;
        bctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      }
    }
    // Glowing crimson vein accents
    ctx.strokeStyle = 'rgba(225, 29, 72, 0.28)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      const x = hash(i, 7, seed) * size;
      const y = hash(i, 8, seed) * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (hash(i, 9, seed) - 0.5) * 90, y + (hash(i, 10, seed) - 0.5) * 90);
      ctx.stroke();
    }
  } else if (biome === 'devil_square') {
    // Dark obsidian volcanic floor with glowing violet-crimson demonic cracks
    ctx.fillStyle = '#140b1c';
    ctx.fillRect(0, 0, size, size);
    const tile = 64;
    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const h = hash(x, y, seed);
        ctx.fillStyle = `rgb(${30 + Math.round(h * 22)}, ${16 + Math.round(h * 12)}, ${42 + Math.round(h * 26)})`;
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = '#09040d';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
        bctx.fillStyle = `rgb(${115 + Math.round(h * 80)},${115 + Math.round(h * 80)},${115 + Math.round(h * 80)})`;
        bctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      }
    }
    ctx.strokeStyle = 'rgba(192, 132, 252, 0.30)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 32; i++) {
      const x = hash(i, 3, seed) * size;
      const y = hash(i, 4, seed) * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (hash(i, 5, seed) - 0.5) * 110, y + (hash(i, 6, seed) - 0.5) * 110);
      ctx.stroke();
    }
  } else if (biome === 'chaos_castle') {
    // Scorched dark basalt & fiery magma abyss texture for Chaos Castle
    ctx.fillStyle = '#190c10';
    ctx.fillRect(0, 0, size, size);
    const tile = 64;
    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const h = hash(x, y, seed);
        ctx.fillStyle = `rgb(${44 + Math.round(h * 26)}, ${22 + Math.round(h * 14)}, ${26 + Math.round(h * 14)})`;
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = '#0d0407';
        ctx.lineWidth = 3;
        ctx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
        bctx.fillStyle = `rgb(${120 + Math.round(h * 80)},${120 + Math.round(h * 80)},${120 + Math.round(h * 80)})`;
        bctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      }
    }
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.32)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 28; i++) {
      const x = hash(i, 11, seed) * size;
      const y = hash(i, 12, seed) * size;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (hash(i, 13, seed) - 0.5) * 100, y + (hash(i, 14, seed) - 0.5) * 100);
      ctx.stroke();
    }
  } else if (biome === 'illusion_temple') {
    // Luminous mystic azure-slate sanctuary tiles for Illusion Temple 3v3
    ctx.fillStyle = '#0c1b2e';
    ctx.fillRect(0, 0, size, size);
    const tile = 64;
    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const h = hash(x, y, seed);
        ctx.fillStyle = `rgb(${18 + Math.round(h * 18)}, ${38 + Math.round(h * 24)}, ${62 + Math.round(h * 30)})`;
        ctx.fillRect(x + 2, y + 2, tile - 4, tile - 4);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 1, y + 1, tile - 2, tile - 2);
        bctx.fillStyle = `rgb(${130 + Math.round(h * 65)},${130 + Math.round(h * 65)},${130 + Math.round(h * 65)})`;
        bctx.fillRect(x + 3, y + 3, tile - 6, tile - 6);
      }
    }
  } else {
    ctx.fillStyle = '#132a4f';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 240; i++) {
      const x = hash(i, 1, seed) * size;
      const y = hash(i, 2, seed) * size;
      const r = 24 + hash(i, 3, seed) * 65;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(186, 230, 253, 0.25)');
      g.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const map = configureRepeat(new THREE.CanvasTexture(albedoCanvas), 14, 11);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bumpCanvas), 14, 11);
  const res = { map, bumpMap };
  groundCache.set(biome, res);
  return res;
}

/**
 * Forged Metallic Engraved Armor Texture + Bump Map (gives Hero & Knight armor real surface detail!)
 */
export function getForgedArmorTextures(): GroundTextureSet {
  if (armorTexCache) return armorTexCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d')!;

  ctx.fillStyle = '#d4d4d8';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#909090';
  bctx.fillRect(0, 0, size, size);

  // Brushed hammered steel grain + beveled armor plate seams & rivets
  for (let i = 0; i < 900; i++) {
    const x = hash(i, 1, 31) * size;
    const y = hash(i, 2, 31) * size;
    const v = 175 + Math.round(hash(i, 3, 31) * 70);
    ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.fillRect(x, y, 10, 2);
    bctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
    bctx.fillRect(x, y, 8, 2);
  }

  // Engraved gothic plate border lines & rivets
  ctx.strokeStyle = 'rgba(40, 40, 50, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, size - 16, size - 16);
  ctx.beginPath();
  ctx.moveTo(8, size / 2);
  ctx.lineTo(size - 8, size / 2);
  ctx.stroke();

  bctx.strokeStyle = '#252525';
  bctx.lineWidth = 5;
  bctx.strokeRect(8, 8, size - 16, size - 16);
  bctx.beginPath();
  bctx.moveTo(8, size / 2);
  bctx.lineTo(size - 8, size / 2);
  bctx.stroke();

  for (let r = 24; r < size; r += 48) {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(r, 20, 4, 0, Math.PI * 2);
    ctx.arc(r, size - 20, 4, 0, Math.PI * 2);
    ctx.fill();
    bctx.fillStyle = '#ffffff';
    bctx.beginPath();
    bctx.arc(r, 20, 4.5, 0, Math.PI * 2);
    bctx.arc(r, size - 20, 4.5, 0, Math.PI * 2);
    bctx.fill();
  }

  const map = configureRepeat(new THREE.CanvasTexture(c), 1, 1);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bc), 1, 1);
  armorTexCache = { map, bumpMap };
  return armorTexCache;
}

/**
 * Organic Reptilian / Deep-Sea Monster Scales Texture + Bump Map (for Hydra, Bahamut, Dragons!)
 */
export function getMonsterScaleTextures(): GroundTextureSet {
  if (scaleTexCache) return scaleTexCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d')!;

  ctx.fillStyle = '#9ea8b0';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#303030';
  bctx.fillRect(0, 0, size, size);

  const rowH = 22;
  const colW = 28;
  for (let row = 0; row <= size / rowH + 1; row++) {
    const offX = (row % 2) * (colW * 0.5);
    for (let col = -1; col <= size / colW + 1; col++) {
      const cx = col * colW + offX;
      const cy = row * rowH;
      const shade = 155 + Math.round(hash(col + 20, row + 20, 55) * 75);

      const g = ctx.createRadialGradient(cx, cy - 4, 2, cx, cy, colW * 0.6);
      g.addColorStop(0, `rgb(${Math.min(255, shade + 35)}, ${Math.min(255, shade + 40)}, ${Math.min(255, shade + 35)})`);
      g.addColorStop(0.75, `rgb(${shade}, ${shade}, ${shade})`);
      g.addColorStop(1, '#323a42');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, colW * 0.54, 0, Math.PI * 2);
      ctx.fill();

      const bg = bctx.createRadialGradient(cx, cy - 3, 2, cx, cy, colW * 0.54);
      bg.addColorStop(0, '#f5f5f5');
      bg.addColorStop(0.7, '#a8a8a8');
      bg.addColorStop(1, '#181818');
      bctx.fillStyle = bg;
      bctx.beginPath();
      bctx.arc(cx, cy, colW * 0.54, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  const map = configureRepeat(new THREE.CanvasTexture(c), 2, 2);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bc), 2, 2);
  scaleTexCache = { map, bumpMap };
  return scaleTexCache;
}

/**
 * Organic Wavy Translucent Seaweed / Kelp Blade Alpha Texture for Atlans!
 */
export function getKelpBladeTexture(): THREE.CanvasTexture {
  if (kelpTexCache) return kelpTexCache;
  const w = 128;
  const h = 256;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, w, h);

  const grad = ctx.createLinearGradient(0, h, 0, 0);
  grad.addColorStop(0, 'rgba(13, 108, 102, 0.95)');
  grad.addColorStop(0.55, 'rgba(20, 184, 166, 0.88)');
  grad.addColorStop(1, 'rgba(94, 234, 212, 0.55)');
  ctx.fillStyle = grad;

  // Wavy central kelp stalk + serrated ocean fronds
  ctx.beginPath();
  ctx.moveTo(w * 0.48, h);
  for (let y = h; y >= 8; y -= 12) {
    const t = 1 - y / h;
    const wave = Math.sin(t * Math.PI * 3.2) * 14;
    const width = (1 - t * 0.8) * 28 + Math.sin(t * 24) * 6;
    ctx.lineTo(w * 0.5 + wave - width, y);
  }
  ctx.lineTo(w * 0.5, 4);
  for (let y = 8; y <= h; y += 12) {
    const t = 1 - y / h;
    const wave = Math.sin(t * Math.PI * 3.2) * 14;
    const width = (1 - t * 0.8) * 28 + Math.sin(t * 24 + 1.5) * 6;
    ctx.lineTo(w * 0.5 + wave + width, y);
  }
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  kelpTexCache = tex;
  return tex;
}

/**
 * Feathered Sweeping Sword-Wind Slash Arc Texture (looks like glowing plasma blade trails!)
 */
export function getSlashArcTexture(): THREE.CanvasTexture {
  if (slashArcTexCache) return slashArcTexCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const cx = size * 0.5;
  const cy = size * 0.5;
  for (let i = 0; i < 90; i++) {
    const frac = i / 90;
    const a0 = frac * Math.PI * 1.45;
    const a1 = a0 + 0.08;
    const alpha = Math.pow(frac, 1.4) * (1 - Math.max(0, (frac - 0.86) / 0.14));
    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
    ctx.lineWidth = 4 + frac * 22;
    ctx.beginPath();
    ctx.arc(cx, cy, 92, a0, a1);
    ctx.stroke();

    ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.45})`;
    ctx.lineWidth = 2 + frac * 10;
    ctx.beginPath();
    ctx.arc(cx, cy, 74, a0, a1);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  slashArcTexCache = tex;
  return tex;
}

export function getPlazaTexture(): THREE.CanvasTexture {
  if (plazaTexCache) return plazaTexCache;
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);
  const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, size * 0.48);
  grad.addColorStop(0, '#5a534c');
  grad.addColorStop(0.7, '#3f3a36');
  grad.addColorStop(0.92, '#2a2624');
  grad.addColorStop(1, 'rgba(30,26,24,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(18, 15, 13, 0.65)';
  ctx.lineWidth = 2.5;
  for (let r = 46; r < size * 0.46; r += 34) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    const segs = Math.max(8, Math.round((r * Math.PI * 2) / 36));
    for (let s = 0; s < segs; s++) {
      const a = (s / segs) * Math.PI * 2 + (r % 68 === 0 ? 0.15 : 0);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(a) * (r + 34), cy + Math.sin(a) * (r + 34));
      ctx.stroke();
    }
  }

  ctx.strokeStyle = 'rgba(218, 175, 72, 0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.43, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.24, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 28, cy + Math.sin(a) * 28);
    ctx.lineTo(cx + Math.cos(a) * (size * 0.42), cy + Math.sin(a) * (size * 0.42));
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  plazaTexCache = tex;
  return tex;
}

export function getStoneWallTextures(): GroundTextureSet {
  if (stoneWallCache) return stoneWallCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const bc = document.createElement('canvas');
  bc.width = size;
  bc.height = size;
  const bctx = bc.getContext('2d')!;

  ctx.fillStyle = '#2e2b29';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, size, size);

  const rows = 8;
  const cols = 4;
  const bh = size / rows;
  const bw = size / cols;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (bw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const h = hash(col + 10, r + 10, 77);
      const bx = col * bw + offset;
      const by = r * bh;
      const v = 64 + Math.round(h * 34);
      ctx.fillStyle = `rgb(${v + 4}, ${v}, ${v - 4})`;
      ctx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
      const bv = 140 + Math.round(h * 75);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
    }
  }

  const map = configureRepeat(new THREE.CanvasTexture(c), 2, 2);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = configureRepeat(new THREE.CanvasTexture(bc), 2, 2);
  stoneWallCache = { map, bumpMap };
  return stoneWallCache;
}

export function getCausticsTexture(): THREE.CanvasTexture {
  if (causticsCache) return causticsCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 24; i++) {
    pts.push({ x: hash(i, 1, 909) * size, y: hash(i, 2, 909) * size });
  }

  const img = ctx.createImageData(size, size);
  const data = img.data;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let d1 = 1e9;
      let d2 = 1e9;
      for (let i = 0; i < pts.length; i++) {
        let dx = Math.abs(x - pts[i].x);
        let dy = Math.abs(y - pts[i].y);
        if (dx > size * 0.5) dx = size - dx;
        if (dy > size * 0.5) dy = size - dy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < d1) {
          d2 = d1;
          d1 = d;
        } else if (d < d2) {
          d2 = d;
        }
      }
      const edge = Math.max(0, 1 - (d2 - d1) / 11);
      const ridge = Math.pow(edge, 2.2);
      const idx = (y * size + x) * 4;
      data[idx] = Math.round(80 * ridge);
      data[idx + 1] = Math.round(230 * ridge);
      data[idx + 2] = Math.round(255 * ridge);
      data[idx + 3] = Math.round(215 * ridge);
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = configureRepeat(new THREE.CanvasTexture(c), 12, 9);
  causticsCache = tex;
  return tex;
}

export function getGlowSpriteTexture(): THREE.CanvasTexture {
  if (glowSpriteCache) return glowSpriteCache;
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.75)');
  grad.addColorStop(0.62, 'rgba(255,255,255,0.22)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  glowSpriteCache = tex;
  return tex;
}

export function getRuneRingTexture(): THREE.CanvasTexture {
  if (runeRingCache) return runeRingCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);
  const cx = 128;
  const cy = 128;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 92, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 94, cy + Math.sin(a) * 94);
    ctx.lineTo(cx + Math.cos(a) * 110, cy + Math.sin(a) * 110);
    ctx.stroke();
  }

  ctx.lineWidth = 2.2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  for (let tri = 0; tri < 2; tri++) {
    ctx.beginPath();
    for (let k = 0; k <= 3; k++) {
      const a = (k / 3) * Math.PI * 2 + (tri * Math.PI) / 3;
      const px = cx + Math.cos(a) * 86;
      const py = cy + Math.sin(a) * 86;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  runeRingCache = tex;
  return tex;
}

export function getWingFeatherTexture(): THREE.CanvasTexture {
  if (featherCache) return featherCache;
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, size * 0.5, size, size * 0.2);
  grad.addColorStop(0, 'rgba(255,255,255,0.96)');
  grad.addColorStop(0.55, 'rgba(220,240,255,0.84)');
  grad.addColorStop(1, 'rgba(255,255,255,0.14)');
  ctx.fillStyle = grad;

  for (let f = 0; f < 7; f++) {
    const len = size * (0.94 - f * 0.08);
    const angle = -0.35 + f * 0.14;
    ctx.save();
    ctx.translate(14, size * 0.52);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(len * 0.55, -24, len, -2);
    ctx.quadraticCurveTo(len * 0.55, 16, 0, 8);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  featherCache = tex;
  return tex;
}
