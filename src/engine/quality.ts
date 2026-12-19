import type { PerformanceMode } from '../types/game';

export type QualityTier = 'high' | 'medium' | 'low';

export interface QualityProfile {
  tier: QualityTier;
  maxDpr: number;
  targetFps: number;
  particleBudgetRatio: number;
  enableCaustics: boolean;
  enableAmbientParticles: boolean;
  glowDetail: number; // 1 = full, 0.6 = medium, 0.35 = low
}

const PROFILES: Record<QualityTier, QualityProfile> = {
  high: {
    tier: 'high',
    maxDpr: 1.75, // Capped strictly in 1.5–2 range per performance spec
    targetFps: 60,
    particleBudgetRatio: 1.0,
    enableCaustics: true,
    enableAmbientParticles: true,
    glowDetail: 1.0,
  },
  medium: {
    tier: 'medium',
    maxDpr: 1.35,
    targetFps: 60,
    particleBudgetRatio: 0.62,
    enableCaustics: true,
    enableAmbientParticles: true,
    glowDetail: 0.65,
  },
  low: {
    tier: 'low',
    maxDpr: 1.0,
    targetFps: 30,
    particleBudgetRatio: 0.25,
    enableCaustics: false,
    enableAmbientParticles: false,
    glowDetail: 0.3,
  },
};

/**
 * Monitors rolling FPS and supports manual Power Saver (30 FPS / 1.0x DPR / low FX),
 * High Performance (60 FPS / 1.75x DPR / full FX), or Automatic adaptive scaling.
 */
export class AdaptiveQualityController {
  private tier: QualityTier = 'high';
  private mode: PerformanceMode = 'auto';
  private frameAccum = 0;
  private timeAccum = 0;
  private lowStreak = 0;
  private highStreak = 0;
  fps = 60;
  private onTierChanged?: (profile: QualityProfile, isManual: boolean) => void;

  constructor(onTierChanged?: (profile: QualityProfile, isManual: boolean) => void) {
    this.onTierChanged = onTierChanged;
  }

  getMode(): PerformanceMode {
    return this.mode;
  }

  setMode(mode: PerformanceMode, notify = true): void {
    this.mode = mode;
    this.lowStreak = 0;
    this.highStreak = 0;
    if (mode === 'power_saver') {
      this.tier = 'low';
    } else if (mode === 'high') {
      this.tier = 'high';
    }
    if (notify) {
      this.onTierChanged?.(PROFILES[this.tier], true);
    }
  }

  getProfile(): QualityProfile {
    return PROFILES[this.tier];
  }

  getEffectiveDpr(devicePixelRatio: number): number {
    const raw = Math.max(1, devicePixelRatio || 1);
    return Math.min(raw, PROFILES[this.tier].maxDpr);
  }

  recordFrame(realDtSeconds: number): boolean {
    // Ignore one-off stall frames (tab switch / map terrain cache build)
    if (realDtSeconds <= 0 || realDtSeconds > 0.2) return false;
    this.frameAccum += 1;
    this.timeAccum += realDtSeconds;

    if (this.timeAccum < 1.0) return false;

    this.fps = Math.round(this.frameAccum / this.timeAccum);
    this.frameAccum = 0;
    this.timeAccum = 0;

    // When manually locked to Power Saver or High Performance, never override user's choice
    if (this.mode !== 'auto') {
      return false;
    }

    let changed = false;
    if (this.fps < 36) {
      this.lowStreak += 1;
      this.highStreak = 0;
      if (this.lowStreak >= 2) {
        this.lowStreak = 0;
        if (this.tier === 'high') {
          this.tier = 'medium';
          changed = true;
        } else if (this.tier === 'medium') {
          this.tier = 'low';
          changed = true;
        }
      }
    } else if (this.fps >= 56) {
      this.highStreak += 1;
      this.lowStreak = 0;
      if (this.highStreak >= 5) {
        this.highStreak = 0;
        if (this.tier === 'low') {
          this.tier = 'medium';
          changed = true;
        } else if (this.tier === 'medium') {
          this.tier = 'high';
          changed = true;
        }
      }
    } else {
      this.lowStreak = 0;
      this.highStreak = 0;
    }

    if (changed) {
      this.onTierChanged?.(PROFILES[this.tier], false);
    }
    return changed;
  }
}
