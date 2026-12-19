import './styles/main.css';
import { AdaptiveQualityController } from './engine/quality';
import { WorldRenderer } from './engine/renderer';
import { GameWorld } from './engine/world';
import { settleOfflineAutoHunt } from './systems/offlineHunt';
import { createNewPlayer, ThrottledSaveManager } from './systems/save';
import { SupabaseOnlineService } from './systems/supabaseOnline';
import type { ClassId, MapId, NpcDef } from './types/game';
import { GameHud } from './ui/hud';
import { mountLoginScreen } from './ui/loginScreen';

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
  const overlayCanvas = document.getElementById('overlay-canvas') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root');
  if (!canvas || !overlayCanvas || !uiRoot) {
    throw new Error('Missing #game-canvas, #overlay-canvas or #ui-root');
  }
  const overlayCtx = overlayCanvas.getContext('2d');

  const saveManager = new ThrottledSaveManager(window.localStorage);
  const loaded = saveManager.load();
  let awaitingCharacterCreate = !loaded;
  const initialPlayer = loaded ? loaded.player : createNewPlayer('dk', '奇蹟劍士');

  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let currentDpr = 1;

  const quality = new AdaptiveQualityController((profile, isManual) => {
    resizeCanvas();
    if (!isManual) {
      hud?.showToast(
        `畫質自動調整：${profile.tier === 'high' ? '高畫質' : profile.tier === 'medium' ? '平衡流暢' : '極速省電'}`,
        'info'
      );
    }
  });
  quality.setMode(initialPlayer.autoSettings.performanceMode ?? 'auto', false);

  const renderer = new WorldRenderer(canvas);

  function resizeCanvas(): void {
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    currentDpr = quality.getEffectiveDpr(window.devicePixelRatio || 1);
    renderer.resize(viewW, viewH, currentDpr);

    overlayCanvas!.width = Math.max(1, Math.round(viewW * currentDpr));
    overlayCanvas!.height = Math.max(1, Math.round(viewH * currentDpr));
    overlayCanvas!.style.width = `${viewW}px`;
    overlayCanvas!.style.height = `${viewH}px`;
  }

  const onlineService = new SupabaseOnlineService();
  let hud: GameHud;
  let world = buildWorld(initialPlayer, loaded?.extensions?.phase3, loaded?.extensions?.phase4);

  function buildWorld(
    playerData: typeof initialPlayer,
    phase3State?: NonNullable<typeof loaded>['extensions']['phase3'],
    phase4?: NonNullable<typeof loaded>['extensions']['phase4']
  ): GameWorld {
    const w = new GameWorld(
      playerData,
      saveManager,
      {
        onToast: (msg, tone) => hud?.showToast(msg, tone),
        onAnnouncement: (ann) => hud?.showAnnouncement(ann),
        onInstanceSettled: (summary) => {
          hud?.panels.openInstanceResult(summary);
          hud?.syncNow();
        },
        onNpcInteract: (npc: NpcDef) => {
          if (npc.role === 'priestess') {
            hud.panels.open('priestess');
          } else if (npc.role === 'chaos_goblin' || npc.role === 'goblin_preview') {
            hud.panels.open('chaos_goblin');
          } else if (npc.role === 'archangel') {
            if (!world.deliverBloodCastleWeapon()) {
              hud.showToast('請先破城門 → 清怪 → 碎水晶雕像並取回大天使武器！', 'gold');
            }
          } else {
            hud.panels.open('shop');
          }
        },
        onMapChanged: () => {
          hud?.syncNow();
        },
      },
      quality,
      phase3State,
      phase4
    );
    w.online = onlineService;
    return w;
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

  if (awaitingCharacterCreate) {
    mountLoginScreen({
      container: uiRoot,
      initialClassId: 'dk',
      onPreviewClass: (classId) => {
        if (!awaitingCharacterCreate) return;
        world = buildWorld(createNewPlayer(classId));
        bindDebugHandle();
      },
      onConfirm: (classId, playerName) => {
        const fresh = createNewPlayer(classId, playerName);
        world = buildWorld(fresh);
        awaitingCharacterCreate = false;
        saveManager.flushNow(world.player);
        hud = new GameHud(uiRoot!, world, handleSwitchClass);
        bindDebugHandle();
        onlineService.connectRealtime();
        world.syncOnlineScore(true);
        hud.showToast(`⚔️ 歡迎【${fresh.name}】降臨勇者大陸！`, 'gold');
      },
    });
  } else {
    const offlineSummary = loaded
      ? settleOfflineAutoHunt(
          world.player,
          loaded.savedAt,
          Date.now(),
          world.phase4.aiPartyMembers
        )
      : null;
    if (offlineSummary) {
      world.recomputeStats();
      saveManager.flushNow(world.player);
      hud.syncNow();
      hud.panels.openOfflineReward(offlineSummary);
    }
    onlineService.connectRealtime();
    world.syncOnlineScore(true);
  }

  // Periodically sync hero level, combat power & dungeon records to Supabase global leaderboard
  window.setInterval(() => {
    if (!awaitingCharacterCreate) {
      world.syncOnlineScore(false);
    }
  }, 35000);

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

  window.addEventListener('beforeunload', () => {
    if (!awaitingCharacterCreate) saveManager.flushNow(world.player);
    onlineService.disconnect();
  });
  let hiddenAtMs: number | null = null;
  document.addEventListener('visibilitychange', () => {
    if (awaitingCharacterCreate) return;
    if (document.visibilityState === 'hidden') {
      hiddenAtMs = Date.now();
      saveManager.flushNow(world.player);
    } else if (document.visibilityState === 'visible' && hiddenAtMs !== null) {
      const awaySince = hiddenAtMs;
      hiddenAtMs = null;
      const offlineSummary = settleOfflineAutoHunt(
        world.player,
        awaySince,
        Date.now(),
        world.phase4.aiPartyMembers
      );
      if (offlineSummary) {
        world.recomputeStats();
        saveManager.flushNow(world.player);
        world.syncOnlineScore(true);
        hud.syncNow();
        hud.panels.openOfflineReward(offlineSummary);
      }
    }
  });

  // Pointer / Touch input on WebGL Canvas (tap raycast onto 3D ground, drag for isometric steering)
  let pointerDown = false;
  let pointerMoved = false;
  let pointerStartX = 0;
  let pointerStartY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    if (awaitingCharacterCreate || hud.panels.activeModal) return;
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
      // Rotate screen drag vector by 45° to align naturally with isometric camera orientation
      const sx = dx / len;
      const sy = dy / len;
      const cos = 0.78;
      const sin = 0.62;
      world.joystickVec.x = sx * cos - sy * sin;
      world.joystickVec.y = sx * sin + sy * cos;
    }
  });

  const endPointer = (e: PointerEvent) => {
    if (!pointerDown) return;
    pointerDown = false;
    world.joystickVec.x = 0;
    world.joystickVec.y = 0;
    if (!pointerMoved) {
      const pos = renderer.screenToWorld(e.clientX, e.clientY, viewW, viewH);
      if (pos) world.handleWorldTap(pos.x, pos.y);
    }
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', endPointer);

  // Keyboard support (WASD / Arrows rotated to match 45° isometric view, 1-5 skills, Q/E potions, M minimap)
  const keys = new Set<string>();
  const syncKeys = () => {
    let sx = 0;
    let sy = 0;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) sx -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) sx += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) sy -= 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) sy += 1;
    if (sx !== 0 || sy !== 0) {
      const len = Math.hypot(sx, sy);
      const nx = sx / len;
      const ny = sy / len;
      const cos = 0.78;
      const sin = 0.62;
      world.joystickVec.x = nx * cos - ny * sin;
      world.joystickVec.y = nx * sin + ny * cos;
    } else {
      world.joystickVec.x = 0;
      world.joystickVec.y = 0;
    }
  };

  window.addEventListener('keydown', (e) => {
    if (awaitingCharacterCreate) return;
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

  // Main Delta-Time Loop (respects 30 FPS Power Saver cap or 60 FPS High Performance)
  let lastTime = performance.now();

  function frame(now: number): void {
    const elapsedMs = now - lastTime;
    const targetFps = quality.getProfile().targetFps;
    if (targetFps <= 30 && elapsedMs < 31) {
      requestAnimationFrame(frame);
      return;
    }

    const realDt = elapsedMs / 1000;
    lastTime = now;

    quality.recordFrame(realDt);
    if (!awaitingCharacterCreate) {
      world.update(realDt);
    }

    if (overlayCtx) {
      overlayCtx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0);
    }
    renderer.render(overlayCtx, viewW, viewH, world);
    hud.update(Math.min(0.05, Math.max(0.001, realDt)));

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

bootstrap();
