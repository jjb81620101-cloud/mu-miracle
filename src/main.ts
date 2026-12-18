import './styles/main.css';
import { AdaptiveQualityController } from './engine/quality';
import { WorldRenderer } from './engine/renderer';
import { GameWorld } from './engine/world';
import { createNewPlayer, ThrottledSaveManager } from './systems/save';
import type { ClassId, MapId, NpcDef } from './types/game';
import { GameHud } from './ui/hud';

declare global {
  interface Window {
    __MU_APP__?: {
      world: GameWorld;
      hud: GameHud;
      saveManager: ThrottledSaveManager;
      warpTo: (mapId: MapId, bypass?: boolean) => void;
    };
  }
}

function bootstrap(): void {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root');
  if (!canvas || !uiRoot) {
    throw new Error('Missing #game-canvas or #ui-root');
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context');
  }

  const saveManager = new ThrottledSaveManager(window.localStorage);
  const loaded = saveManager.load();
  const initialPlayer = loaded ? loaded.player : createNewPlayer('dk', '奇蹟勇者');
  if (!loaded) {
    saveManager.flushNow(initialPlayer);
  }

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let currentDpr = 1;

  const quality = new AdaptiveQualityController((profile) => {
    resizeCanvas();
    hud?.showToast(
      `畫質自動調整：${profile.tier === 'high' ? '高畫質' : profile.tier === 'medium' ? '平衡流暢' : '極速省電'}`,
      'info'
    );
  });

  function resizeCanvas(): void {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    currentDpr = quality.getEffectiveDpr(window.devicePixelRatio || 1);
    canvas!.width = Math.max(1, Math.round(viewW * currentDpr));
    canvas!.height = Math.max(1, Math.round(viewH * currentDpr));
    canvas!.style.width = `${viewW}px`;
    canvas!.style.height = `${viewH}px`;
  }

  let hud: GameHud;
  const renderer = new WorldRenderer();

  let world = buildWorld(initialPlayer);

  function buildWorld(playerData: typeof initialPlayer): GameWorld {
    return new GameWorld(
      playerData,
      saveManager,
      {
        onToast: (msg, tone) => hud?.showToast(msg, tone),
        onNpcInteract: (npc: NpcDef) => {
          if (npc.role === 'priestess') {
            hud.panels.open('priestess');
          } else if (npc.role === 'goblin_preview') {
            hud.panels.open('enhance');
          } else {
            hud.panels.open('shop');
          }
        },
        onMapChanged: () => {
          hud?.syncNow();
        },
      },
      quality
    );
  }

  function handleSwitchClass(classId: ClassId): void {
    const fresh = createNewPlayer(classId);
    world = buildWorld(fresh);
    saveManager.flushNow(world.player);
    hud = new GameHud(uiRoot!, world, handleSwitchClass);
    bindDebugHandle();
    hud.showToast(`已建立新職業角色：${fresh.name}！`, 'gold');
  }

  hud = new GameHud(uiRoot, world, handleSwitchClass);

  function bindDebugHandle(): void {
    window.__MU_APP__ = {
      world,
      hud,
      saveManager,
      warpTo: (mapId: MapId, bypass = false) => {
        world.changeMap(mapId, { viaWarp: true, bypassChecks: bypass });
      },
    };
  }
  bindDebugHandle();

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Flush save cleanly on tab hide or unload
  window.addEventListener('beforeunload', () => saveManager.flushNow(world.player));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      saveManager.flushNow(world.player);
    }
  });

  // Pointer / Touch input on Canvas (tap to move/attack/interact, drag to steer continuously)
  let pointerDown = false;
  let pointerMoved = false;
  let pointerStartX = 0;
  let pointerStartY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (hud.panels.activeModal) return;
    pointerDown = true;
    pointerMoved = false;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!pointerDown) return;
    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;
    if (dx * dx + dy * dy > 16 * 16) {
      pointerMoved = true;
      const len = Math.hypot(dx, dy);
      world.joystickVec.x = dx / len;
      world.joystickVec.y = dy / len;
    }
  });

  const endPointer = (e: PointerEvent) => {
    if (!pointerDown) return;
    pointerDown = false;
    world.joystickVec.x = 0;
    world.joystickVec.y = 0;
    if (!pointerMoved) {
      const pos = renderer.screenToWorld(e.clientX, e.clientY, viewW, viewH, world);
      world.handleWorldTap(pos.x, pos.y);
    }
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // Keyboard support (WASD / Arrows, 1-5 skills, Q/E potions, M minimap, Space auto-hunt)
  const keys = new Set<string>();
  const syncKeys = () => {
    let kx = 0;
    let ky = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) kx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) kx += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) ky -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) ky += 1;
    world.joystickVec.x = kx;
    world.joystickVec.y = ky;
  };

  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    keys.add(e.code);
    syncKeys();

    if (e.code >= 'Digit1' && e.code <= 'Digit5') {
      const idx = Number(e.code.replace('Digit', '')) - 1;
      const slots = world.getActiveSkillSlots();
      if (slots[idx]) world.castSkill(slots[idx]);
    } else if (e.code === 'KeyQ') {
      world.drinkPotion('hp');
    } else if (e.code === 'KeyE') {
      world.drinkPotion('mp');
    } else if (e.code === 'KeyM') {
      hud.toggleModal('minimap');
    } else if (e.code === 'Space') {
      e.preventDefault();
      world.player.autoSettings.autoHunt = !world.player.autoSettings.autoHunt;
      world.markDirty();
      hud.syncNow();
    } else if (e.code === 'Escape') {
      hud.panels.close();
    }
  });

  window.addEventListener('keyup', (e) => {
    keys.delete(e.code);
    syncKeys();
  });

  // Main 60fps Delta-Time Loop
  let lastTime = performance.now();

  function frame(now: number): void {
    const realDt = (now - lastTime) / 1000;
    lastTime = now;

    quality.recordFrame(realDt);
    world.update(realDt);

    ctx!.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    renderer.render(ctx!, viewW, viewH, world);
    hud.update(Math.min(0.05, Math.max(0.001, realDt)));

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

bootstrap();
