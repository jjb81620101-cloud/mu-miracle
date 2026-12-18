export type QualityTier = 'high' | 'medium' | 'low';

export interface QualityProfile {
  tier: QualityTier;
  maxDpr: number;
  particleBudgetRatio: number;
  enableCaustics: boolean;
  enableAmbientParticles: boolean;
  glowDetail: number; // 1 = full, 0.6 = medium, 0.35 = low
}

const PROFILES: Record<QualityTier, QualityProfile> = {
  high: {
    tier: 'high',
    maxDpr: 1.75, // Capped strictly in 1.5–2 range per performance spec
    particleBudgetRatio: 1.0,
    enableCaustics: true,
    enableAmbientParticles: true,
    glowDetail: 1.0,
  },
  medium: {
    tier: 'medium',
    maxDpr: 1.35,
    particleBudgetRatio: 0.62,
    enableCaustics: true,
    enableAmbientParticles: true,
    glowDetail: 0.65,
  },
  low: {
    tier: 'low',
    maxDpr: 1.0,
    particleBudgetRatio: 0.32,
    enableCaustics: false,
    enableAmbientParticles: false,
    glowDetail: 0.35,
  },
};

/**
 * Monitors rolling FPS and automatically degrades particle budget and canvas DPR
 * when framerate dips, guaranteeing smooth mobile gameplay.
 */
export class AdaptiveQualityController {
  private tier: QualityTier = 'high';
  private frameAccum = 0;
  private timeAccum = 0;
  private lowStreak = 0;
  private highStreak = 0;
  fps = 60;
  private onTierChanged?: (profile: QualityProfile) => void;

  constructor(onTierChanged?: (profile: QualityProfile) => void) {
    this.onTierChanged = onTierChanged;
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
    if (realDtSeconds <= 0 || realDtSeconds > 0.16) return false;
    this.frameAccum += 1;
    this.timeAccum += realDtSeconds;

    if (this.timeAccum < 1.0) return false;

    this.fps = Math.round(this.frameAccum / this.timeAccum);
    this.frameAccum = 0;
    this.timeAccum = 0;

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
      this.onTierChanged?.(PROFILES[this.tier]);
    }
    return changed;
  }
}
