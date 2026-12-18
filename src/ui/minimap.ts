import type { GameWorld } from '../engine/world';
import {
  CHAOS_CASTLE_CENTER_X,
  CHAOS_CASTLE_CENTER_Y,
} from '../systems/chaosCastle';
import { BLUE_ALTAR_POS, RED_ALTAR_POS } from '../systems/illusionTemple';

/**
 * Renders both the compact corner minimap and the expanded interactive minimap
 * (monsters, farming spots, NPCs, portals, player, tap-to-pathfind).
 */
export function renderMinimapCanvas(
  canvas: HTMLCanvasElement,
  world: GameWorld,
  detailed: boolean
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const map = world.map;
  const sx = w / map.width;
  const sy = h / map.height;

  // Base biome fill
  ctx.fillStyle = map.palette.groundAlt;
  ctx.fillRect(0, 0, w, h);

  // Safe zone circle
  ctx.fillStyle = 'rgba(250, 204, 21, 0.16)';
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.55)';
  ctx.lineWidth = detailed ? 1.5 : 1;
  ctx.beginPath();
  ctx.arc(map.safeZone.x * sx, map.safeZone.y * sy, map.safeZone.radius * sx, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Farming spots
  for (const spot of map.spots) {
    ctx.fillStyle = spot.isBossSpot ? 'rgba(239, 68, 68, 0.24)' : 'rgba(251, 146, 60, 0.14)';
    ctx.strokeStyle = spot.isBossSpot ? 'rgba(248, 113, 113, 0.7)' : 'rgba(251, 191, 36, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(spot.x * sx, spot.y * sy, spot.radius * sx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (detailed) {
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = spot.isBossSpot ? '#fca5a5' : '#fde68a';
      ctx.fillText(spot.name, spot.x * sx, spot.y * sy - spot.radius * sy - 3);
    }
  }

  // Portals (cyan diamonds)
  for (const p of map.portals) {
    const px = p.x * sx;
    const py = p.y * sy;
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(px, py - (detailed ? 6 : 4));
    ctx.lineTo(px + (detailed ? 6 : 4), py);
    ctx.lineTo(px, py + (detailed ? 6 : 4));
    ctx.lineTo(px - (detailed ? 6 : 4), py);
    ctx.closePath();
    ctx.fill();
    if (detailed) {
      ctx.font = 'bold 10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#bae6fd';
      ctx.fillText(p.label, px, py + 15);
    }
  }

  // NPCs (gold squares)
  for (const npc of map.npcs) {
    const nx = npc.x * sx;
    const ny = npc.y * sy;
    ctx.fillStyle = '#fde047';
    ctx.fillRect(nx - (detailed ? 3.5 : 2), ny - (detailed ? 3.5 : 2), detailed ? 7 : 4, detailed ? 7 : 4);
    if (detailed) {
      ctx.font = '10px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef08a';
      ctx.fillText(npc.name, nx, ny - 6);
    }
  }

  // Alive Monsters (normal red, boss orange, Golden Monster pulsing gold ring, World Boss crimson skull ring!)
  const pulse = 0.65 + 0.35 * Math.sin(world.worldTime * 7);
  for (let i = 0; i < world.monsters.length; i++) {
    const m = world.monsters[i];
    if (!m.alive) continue;
    const mx = m.x * sx;
    const my = m.y * sy;

    if (m.template.isGolden) {
      ctx.strokeStyle = `rgba(250, 204, 21, ${pulse.toFixed(2)})`;
      ctx.lineWidth = detailed ? 2 : 1.3;
      ctx.beginPath();
      ctx.arc(mx, my, (detailed ? 9 : 5) * (0.85 + pulse * 0.25), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(mx, my, detailed ? 4.5 : 2.8, 0, Math.PI * 2);
      ctx.fill();
      if (detailed) {
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fef08a';
        ctx.fillText(`★ ${m.template.name}`, mx, my - 10);
      }
      continue;
    }

    if (m.template.isWorldBoss) {
      ctx.strokeStyle = `rgba(244, 63, 94, ${pulse.toFixed(2)})`;
      ctx.lineWidth = detailed ? 2.2 : 1.5;
      ctx.beginPath();
      ctx.arc(mx, my, (detailed ? 11 : 6) * (0.85 + pulse * 0.25), 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(mx, my, detailed ? 5.2 : 3.2, 0, Math.PI * 2);
      ctx.fill();
      if (detailed) {
        ctx.font = 'bold 10.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fda4af';
        ctx.fillText(`☠ ${m.template.name}`, mx, my - 12);
      }
      continue;
    }

    if (m.template.isObjective) {
      ctx.fillStyle = m.template.isObjective === 'bc_statue' ? '#38bdf8' : '#f97316';
      const sz = detailed ? 8 : 5;
      ctx.fillRect(mx - sz * 0.5, my - sz * 0.5, sz, sz);
      if (detailed) {
        ctx.font = 'bold 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = m.template.isObjective === 'bc_statue' ? '#7dd3fc' : '#fdba74';
        ctx.fillText(m.template.name, mx, my - 8);
      }
      continue;
    }

    ctx.fillStyle = m.template.isBoss ? '#f97316' : '#ef4444';
    ctx.beginPath();
    ctx.arc(mx, my, m.template.isBoss ? (detailed ? 4 : 2.5) : (detailed ? 2.2 : 1.4), 0, Math.PI * 2);
    ctx.fill();
  }

  // Phase 4: Chaos Castle shrinking safe circle & AI rivals
  if (world.chaosCastle) {
    const cc = world.chaosCastle;
    ctx.strokeStyle = cc.warningRingIndex !== null ? '#ef4444' : '#f97316';
    ctx.fillStyle = 'rgba(249, 115, 22, 0.14)';
    ctx.lineWidth = detailed ? 2 : 1.3;
    ctx.beginPath();
    ctx.arc(CHAOS_CASTLE_CENTER_X * sx, CHAOS_CASTLE_CENTER_Y * sy, cc.safeRadius * sx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    for (const ai of cc.aiFighters) {
      if (!ai.alive) continue;
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.arc(ai.x * sx, ai.y * sy, detailed ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Phase 4: Illusion Temple 3v3 Altars, Relic & Blue/Red Fighters
  if (world.illusionTemple) {
    const it = world.illusionTemple;
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(BLUE_ALTAR_POS.x * sx - 5, BLUE_ALTAR_POS.y * sy - 5, 10, 10);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(RED_ALTAR_POS.x * sx - 5, RED_ALTAR_POS.y * sy - 5, 10, 10);

    for (const f of it.fighters) {
      if (f.isPlayerControlled || !f.alive) continue;
      ctx.fillStyle = f.team === 'blue' ? '#60a5fa' : '#f87171';
      ctx.beginPath();
      ctx.arc(f.x * sx, f.y * sy, detailed ? 4.2 : 2.6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (it.relic.status !== 'respawning') {
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(it.relic.x * sx, it.relic.y * sy, detailed ? 5 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Phase 4: AI Party Teammates (bright sky-blue dots)
  for (const mate of world.aiParty) {
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(mate.x * sx, mate.y * sy, detailed ? 3.8 : 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Move target line if active
  if (world.moveTarget) {
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.75)';
    ctx.lineWidth = detailed ? 1.8 : 1;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(world.player.x * sx, world.player.y * sy);
    ctx.lineTo(world.moveTarget.x * sx, world.moveTarget.y * sy);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Player dot (bright emerald/white)
  const plX = world.player.x * sx;
  const plY = world.player.y * sy;
  ctx.fillStyle = '#4ade80';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = detailed ? 2 : 1.3;
  ctx.beginPath();
  ctx.arc(plX, plY, detailed ? 5 : 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
