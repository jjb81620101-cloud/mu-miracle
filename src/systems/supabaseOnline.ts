import { getClassDisplayName } from '../data/classes';
import type {
  ClassId,
  DerivedStats,
  MapId,
  Phase3ExtensionState,
  PlayerSaveData,
} from '../types/game';

export const SUPABASE_URL: string =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_SUPABASE_URL || 'https://qcutokrdoyeuddtnbhvy.supabase.co';

export const SUPABASE_PUBLISHABLE_KEY: string =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_cq3jUPoiXibNyu2wXztzfA_V41BMyfq';

export const ONLINE_CLIENT_ID_KEY = 'mu_miracle_online_client_id_v1';

export type LeaderboardSortMode = 'devil_square' | 'blood_castle' | 'power';

export interface LeaderboardEntry {
  player_id: string;
  player_name: string;
  class_id: ClassId;
  class_label: string;
  level: number;
  combat_power: number;
  ds_best_wave: number;
  ds_best_score: number;
  bc_best_tier: number;
  bc_best_sec: number | null;
  map_id: MapId;
  updated_at?: string;
}

export interface RemotePlayerState {
  id: string;
  name: string;
  classId: ClassId;
  classLabel: string;
  level: number;
  mapId: MapId;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  facing: number;
  moving: boolean;
  animPhase: number;
  attackAnim: number;
  hasWings: boolean;
  enhanceLevel: number;
  lastSeenAt: number;
}

interface BroadcastPosPayload {
  id: string;
  name: string;
  classId: ClassId;
  classLabel: string;
  level: number;
  mapId: MapId;
  x: number;
  y: number;
  facing: number;
  moving: boolean;
  attackAnim: number;
  hasWings: boolean;
  enhanceLevel: number;
}

/**
 * Computes a consistent, transparent Hero Combat Power rating for global leaderboards.
 */
export function computeHeroCombatPower(
  player: PlayerSaveData,
  derived: DerivedStats
): number {
  const avgPhys = (derived.physAtkMin + derived.physAtkMax) * 0.5;
  const avgMagic = (derived.magicAtkMin + derived.magicAtkMax) * 0.5;
  const mainAtk = Math.max(avgPhys, avgMagic);
  const power =
    mainAtk * 2.2 +
    Math.min(avgPhys, avgMagic) * 0.4 +
    derived.defense * 1.8 +
    derived.maxHp * 0.16 +
    derived.critRate * 420 +
    derived.excRate * 520 +
    player.level * 6;
  return Math.max(10, Math.round(power));
}

export function buildLeaderboardPayload(
  clientId: string,
  player: PlayerSaveData,
  derived: DerivedStats,
  phase3: Phase3ExtensionState,
  currentMapId: MapId
): LeaderboardEntry {
  return {
    player_id: clientId,
    player_name: (player.name || '奇蹟勇者').slice(0, 24),
    class_id: player.classId,
    class_label: getClassDisplayName(player.classId, player.jobTier),
    level: Math.max(1, Math.floor(player.level)),
    combat_power: computeHeroCombatPower(player, derived),
    ds_best_wave: Math.max(0, Math.floor(phase3.devilSquareBestWave ?? 0)),
    ds_best_score: Math.max(0, Math.floor(phase3.devilSquareBestScore ?? 0)),
    bc_best_tier: Math.max(0, Math.floor(phase3.bloodCastleTierCleared ?? 0)),
    bc_best_sec:
      typeof phase3.bloodCastleBestSec === 'number' && phase3.bloodCastleBestSec > 0
        ? Math.round(phase3.bloodCastleBestSec)
        : null,
    map_id: currentMapId,
    updated_at: new Date().toISOString(),
  };
}

export function sortLeaderboardRows(
  rows: LeaderboardEntry[],
  mode: LeaderboardSortMode
): LeaderboardEntry[] {
  const copy = [...rows];
  if (mode === 'devil_square') {
    copy.sort((a, b) => {
      if (b.ds_best_wave !== a.ds_best_wave) return b.ds_best_wave - a.ds_best_wave;
      if (b.ds_best_score !== a.ds_best_score) return b.ds_best_score - a.ds_best_score;
      return b.combat_power - a.combat_power;
    });
  } else if (mode === 'blood_castle') {
    copy.sort((a, b) => {
      if (b.bc_best_tier !== a.bc_best_tier) return b.bc_best_tier - a.bc_best_tier;
      const secA = a.bc_best_sec ?? 999999;
      const secB = b.bc_best_sec ?? 999999;
      if (secA !== secB) return secA - secB;
      return b.combat_power - a.combat_power;
    });
  } else {
    copy.sort((a, b) => {
      if (b.combat_power !== a.combat_power) return b.combat_power - a.combat_power;
      return b.level - a.level;
    });
  }
  return copy;
}

export function getOrCreateClientId(storage?: Storage | null): string {
  try {
    const existing = storage?.getItem(ONLINE_CLIENT_ID_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `mu_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
    storage?.setItem(ONLINE_CLIENT_ID_KEY, generated);
    return generated;
  } catch {
    return `mu_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }
}

/**
 * Lightweight zero-dependency Supabase Online Service:
 * 1) PostgREST global leaderboard upsert & query (Devil Square, Blood Castle, Combat Power)
 * 2) Supabase Realtime WebSocket (Phoenix v1 broadcast) for live multiplayer 3D presence on the same map
 */
export class SupabaseOnlineService {
  readonly url: string;
  readonly apiKey: string;
  readonly clientId: string;

  private ws: WebSocket | null = null;
  private connected = false;
  private joined = false;
  private disposed = false;
  private refCounter = 1;
  private heartbeatTimer: ReturnType<typeof setInterval> | null = null;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private reconnectAttempt = 0;

  private remotePlayers = new Map<string, RemotePlayerState>();
  private lastBroadcastAt = 0;
  private lastBroadcastKey = '';
  private lastSyncAt = 0;
  private cachedLeaderboard: LeaderboardEntry[] = [];
  private lastLeaderboardError: string | null = null;

  constructor(
    url: string = SUPABASE_URL,
    apiKey: string = SUPABASE_PUBLISHABLE_KEY,
    storage?: Storage | null
  ) {
    this.url = url.replace(/\/+$/, '');
    this.apiKey = apiKey;
    this.clientId = getOrCreateClientId(
      storage ?? (typeof window !== 'undefined' ? window.localStorage : null)
    );
  }

  get isRealtimeConnected(): boolean {
    return this.connected && this.joined;
  }

  get lastError(): string | null {
    return this.lastLeaderboardError;
  }

  getCachedLeaderboard(): LeaderboardEntry[] {
    return this.cachedLeaderboard;
  }

  getOnlinePlayers(): RemotePlayerState[] {
    return Array.from(this.remotePlayers.values());
  }

  getRemotePlayersOnMap(mapId: MapId): RemotePlayerState[] {
    const out: RemotePlayerState[] = [];
    for (const rp of this.remotePlayers.values()) {
      if (rp.mapId === mapId) out.push(rp);
    }
    return out;
  }

  /** Total online count including local player */
  getOnlineCount(): number {
    return 1 + this.remotePlayers.size;
  }

  /** Smoothly interpolates remote players' 3D positions & prunes stale peers (>12s silent) */
  tick(dt: number, now: number = Date.now()): void {
    const lerpFactor = 1 - Math.exp(-10 * Math.min(0.1, dt));
    for (const [id, rp] of this.remotePlayers) {
      if (now - rp.lastSeenAt > 12000) {
        this.remotePlayers.delete(id);
        continue;
      }
      const dx = rp.targetX - rp.x;
      const dy = rp.targetY - rp.y;
      const distSq = dx * dx + dy * dy;
      if (distSq > 260 * 260) {
        rp.x = rp.targetX;
        rp.y = rp.targetY;
      } else {
        rp.x += dx * lerpFactor;
        rp.y += dy * lerpFactor;
      }
      if (rp.moving || distSq > 4) {
        rp.animPhase += dt * 9;
      }
      if (rp.attackAnim > 0) {
        rp.attackAnim = Math.max(0, rp.attackAnim - dt * 2.4);
      }
    }
  }

  connectRealtime(): void {
    if (this.disposed || typeof WebSocket === 'undefined') return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    const wsBase = this.url.replace(/^http/i, 'ws');
    const wsUrl = `${wsBase}/realtime/v1/websocket?apikey=${encodeURIComponent(this.apiKey)}&vsn=1.0.0`;

    try {
      const ws = new WebSocket(wsUrl);
      this.ws = ws;

      ws.onopen = () => {
        if (this.disposed) {
          ws.close();
          return;
        }
        this.connected = true;
        this.reconnectAttempt = 0;
        // Join shared MU Miracle world broadcast channel
        this.sendFrame({
          topic: 'realtime:mu-miracle-world',
          event: 'phx_join',
          payload: {
            config: {
              broadcast: { self: false, ack: false },
              presence: { key: this.clientId },
            },
          },
          ref: String(this.refCounter++),
        });
        this.startHeartbeat();
      };

      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data)) as {
            topic?: string;
            event?: string;
            payload?: Record<string, unknown>;
          };
          if (msg.event === 'phx_reply' && msg.topic === 'realtime:mu-miracle-world') {
            if ((msg.payload as { status?: string })?.status === 'ok') {
              this.joined = true;
            }
          } else if (msg.event === 'broadcast' && msg.payload) {
            const innerEvent = msg.payload.event as string | undefined;
            const innerPayload = msg.payload.payload as Partial<BroadcastPosPayload> | undefined;
            if (innerEvent === 'pos' && innerPayload) {
              this.handleRemotePos(innerPayload);
            }
          }
        } catch {
          // Ignore malformed realtime frames
        }
      };

      ws.onclose = () => {
        this.connected = false;
        this.joined = false;
        this.stopHeartbeat();
        this.scheduleReconnect();
      };

      ws.onerror = () => {
        // onclose will trigger reconnect
      };
    } catch {
      this.scheduleReconnect();
    }
  }

  disconnect(): void {
    this.disposed = true;
    this.stopHeartbeat();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.connected = false;
    this.joined = false;
  }

  broadcastPlayerState(
    player: PlayerSaveData,
    mapId: MapId,
    facing: number,
    moving: boolean,
    attackAnim: number,
    force = false
  ): void {
    if (!this.isRealtimeConnected || !this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return;
    }
    const now = Date.now();
    const minInterval = moving || attackAnim > 0.1 ? 180 : 2800;
    const key = `${mapId}:${Math.round(player.x / 6)}:${Math.round(player.y / 6)}:${moving ? 1 : 0}:${attackAnim > 0.2 ? 1 : 0}:${player.level}:${player.name}`;
    if (!force && now - this.lastBroadcastAt < minInterval) return;
    if (!force && key === this.lastBroadcastKey && now - this.lastBroadcastAt < 3500) return;

    this.lastBroadcastAt = now;
    this.lastBroadcastKey = key;

    const enhanceLevel = Math.max(
      player.equipment.mainHand?.enhanceLevel ?? 0,
      player.equipment.armor?.enhanceLevel ?? 0
    );

    const payload: BroadcastPosPayload = {
      id: this.clientId,
      name: (player.name || '奇蹟勇者').slice(0, 20),
      classId: player.classId,
      classLabel: getClassDisplayName(player.classId, player.jobTier),
      level: player.level,
      mapId,
      x: Math.round(player.x),
      y: Math.round(player.y),
      facing: Number(facing.toFixed(2)),
      moving,
      attackAnim: Number(attackAnim.toFixed(2)),
      hasWings: Boolean(player.equipment.wings),
      enhanceLevel,
    };

    this.sendFrame({
      topic: 'realtime:mu-miracle-world',
      event: 'broadcast',
      payload: {
        type: 'broadcast',
        event: 'pos',
        payload,
      },
      ref: String(this.refCounter++),
    });
  }

  /** Upserts the player's latest stats & dungeon records to Supabase `mu_leaderboard` */
  async syncScore(
    player: PlayerSaveData,
    derived: DerivedStats,
    phase3: Phase3ExtensionState,
    mapId: MapId,
    force = false
  ): Promise<{ ok: boolean; error?: string }> {
    if (typeof fetch === 'undefined') return { ok: false, error: 'no_fetch' };
    const now = Date.now();
    if (!force && now - this.lastSyncAt < 15000) {
      return { ok: true };
    }
    this.lastSyncAt = now;

    const row = buildLeaderboardPayload(this.clientId, player, derived, phase3, mapId);
    try {
      const res = await fetch(`${this.url}/rest/v1/mu_leaderboard`, {
        method: 'POST',
        headers: {
          apikey: this.apiKey,
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates,return=minimal',
        },
        body: JSON.stringify(row),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        this.lastLeaderboardError = `HTTP ${res.status}${text ? `: ${text.slice(0, 80)}` : ''}`;
        return { ok: false, error: this.lastLeaderboardError };
      }
      this.lastLeaderboardError = null;
      return { ok: true };
    } catch (err) {
      this.lastLeaderboardError = err instanceof Error ? err.message : '網路連線失敗';
      return { ok: false, error: this.lastLeaderboardError };
    }
  }

  /** Fetches the top 50 global leaderboard entries from Supabase */
  async fetchLeaderboard(
    mode: LeaderboardSortMode = 'devil_square',
    limit = 50
  ): Promise<{ ok: boolean; rows: LeaderboardEntry[]; error?: string }> {
    if (typeof fetch === 'undefined') {
      return { ok: false, rows: this.cachedLeaderboard, error: 'no_fetch' };
    }
    const orderParam =
      mode === 'devil_square'
        ? 'ds_best_wave.desc,ds_best_score.desc,combat_power.desc'
        : mode === 'blood_castle'
          ? 'bc_best_tier.desc,bc_best_sec.asc.nullslast,combat_power.desc'
          : 'combat_power.desc,level.desc';

    try {
      const res = await fetch(
        `${this.url}/rest/v1/mu_leaderboard?select=*&order=${encodeURIComponent(orderParam)}&limit=${limit}`,
        {
          method: 'GET',
          headers: {
            apikey: this.apiKey,
            Authorization: `Bearer ${this.apiKey}`,
            Accept: 'application/json',
          },
        }
      );
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        this.lastLeaderboardError = `HTTP ${res.status}${text ? `: ${text.slice(0, 80)}` : ''}`;
        return { ok: false, rows: this.cachedLeaderboard, error: this.lastLeaderboardError };
      }
      const rows = (await res.json()) as LeaderboardEntry[];
      this.cachedLeaderboard = Array.isArray(rows) ? rows : [];
      this.lastLeaderboardError = null;
      return { ok: true, rows: sortLeaderboardRows(this.cachedLeaderboard, mode) };
    } catch (err) {
      this.lastLeaderboardError = err instanceof Error ? err.message : '網路連線失敗';
      return { ok: false, rows: this.cachedLeaderboard, error: this.lastLeaderboardError };
    }
  }

  private handleRemotePos(p: Partial<BroadcastPosPayload>): void {
    if (!p.id || p.id === this.clientId) return;
    if (typeof p.x !== 'number' || typeof p.y !== 'number') return;

    const existing = this.remotePlayers.get(p.id);
    const now = Date.now();
    if (existing) {
      const changedMap = existing.mapId !== (p.mapId ?? existing.mapId);
      existing.name = p.name ?? existing.name;
      existing.classId = p.classId ?? existing.classId;
      existing.classLabel = p.classLabel ?? existing.classLabel;
      existing.level = p.level ?? existing.level;
      existing.mapId = p.mapId ?? existing.mapId;
      existing.targetX = p.x;
      existing.targetY = p.y;
      if (changedMap) {
        existing.x = p.x;
        existing.y = p.y;
      }
      existing.facing = p.facing ?? existing.facing;
      existing.moving = Boolean(p.moving);
      if (typeof p.attackAnim === 'number' && p.attackAnim > existing.attackAnim) {
        existing.attackAnim = p.attackAnim;
      }
      existing.hasWings = Boolean(p.hasWings);
      existing.enhanceLevel = p.enhanceLevel ?? existing.enhanceLevel;
      existing.lastSeenAt = now;
    } else {
      this.remotePlayers.set(p.id, {
        id: p.id,
        name: p.name ?? '冒險者',
        classId: p.classId ?? 'dk',
        classLabel: p.classLabel ?? '劍士',
        level: p.level ?? 1,
        mapId: p.mapId ?? 'lorencia',
        x: p.x,
        y: p.y,
        targetX: p.x,
        targetY: p.y,
        facing: p.facing ?? 0,
        moving: Boolean(p.moving),
        animPhase: 0,
        attackAnim: p.attackAnim ?? 0,
        hasWings: Boolean(p.hasWings),
        enhanceLevel: p.enhanceLevel ?? 0,
        lastSeenAt: now,
      });
    }
  }

  private sendFrame(frame: Record<string, unknown>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(frame));
    } catch {
      // ignore send failures
    }
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    this.heartbeatTimer = setInterval(() => {
      this.sendFrame({
        topic: 'phoenix',
        event: 'heartbeat',
        payload: {},
        ref: String(this.refCounter++),
      });
    }, 25000);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private scheduleReconnect(): void {
    if (this.disposed || this.reconnectTimer) return;
    const delayMs = Math.min(15000, 2000 * Math.pow(1.6, this.reconnectAttempt));
    this.reconnectAttempt += 1;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connectRealtime();
    }, delayMs);
  }
}
