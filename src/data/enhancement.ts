import type { GlowTierSpec, JewelType } from '../types/game';

export interface EnhanceRule {
  targetLevel: number; // 1..15
  baseSuccessRate: number; // 0..1 (without Luck)
  luckBonus: number; // +0.25 with Luck (for +7..+15)
  maxSuccessRate: number; // cap e.g. 0.95 or 1.0
  jewelsRequired: Partial<Record<JewelType, number>>;
  zenCost: number;
  requiresGoblinForge: boolean; // +10..+15
  failPenalty: 'none' | 'downgrade_1'; // Owner decision: downgrade on fail!
}

export const MAX_ENHANCE_LEVEL = 15;
export const MAX_OPTION_LEVEL = 16; // +4, +8, +12, +16 via Jewel of Life
export const OPTION_STEP = 4;

/**
 * Enhancement table strictly following owner decisions & MU requirements:
 * - +1~+6: Jewel of Bless, 100% success
 * - +7~+9: Jewel of Soul, 50% base / 75% with Luck, fail -> downgrade -1
 * - +10~+15: Chaos Forge tier, escalating Bless/Soul/Chaos + Zen,
 *            disclosed descending rates + Luck 25%, fail -> downgrade -1 (NEVER destroy)
 */
export const ENHANCE_RULES: Record<number, EnhanceRule> = {
  1: { targetLevel: 1, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 500, requiresGoblinForge: false, failPenalty: 'none' },
  2: { targetLevel: 2, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 1000, requiresGoblinForge: false, failPenalty: 'none' },
  3: { targetLevel: 3, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 1800, requiresGoblinForge: false, failPenalty: 'none' },
  4: { targetLevel: 4, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 3000, requiresGoblinForge: false, failPenalty: 'none' },
  5: { targetLevel: 5, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 5000, requiresGoblinForge: false, failPenalty: 'none' },
  6: { targetLevel: 6, baseSuccessRate: 1.0, luckBonus: 0, maxSuccessRate: 1.0, jewelsRequired: { bless: 1 }, zenCost: 8000, requiresGoblinForge: false, failPenalty: 'none' },

  7: { targetLevel: 7, baseSuccessRate: 0.5, luckBonus: 0.25, maxSuccessRate: 0.75, jewelsRequired: { soul: 1 }, zenCost: 15000, requiresGoblinForge: false, failPenalty: 'downgrade_1' },
  8: { targetLevel: 8, baseSuccessRate: 0.5, luckBonus: 0.25, maxSuccessRate: 0.75, jewelsRequired: { soul: 1 }, zenCost: 22000, requiresGoblinForge: false, failPenalty: 'downgrade_1' },
  9: { targetLevel: 9, baseSuccessRate: 0.5, luckBonus: 0.25, maxSuccessRate: 0.75, jewelsRequired: { soul: 1 }, zenCost: 32000, requiresGoblinForge: false, failPenalty: 'downgrade_1' },

  10: { targetLevel: 10, baseSuccessRate: 0.55, luckBonus: 0.25, maxSuccessRate: 0.85, jewelsRequired: { bless: 1, soul: 1, chaos: 1 }, zenCost: 60000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
  11: { targetLevel: 11, baseSuccessRate: 0.50, luckBonus: 0.25, maxSuccessRate: 0.80, jewelsRequired: { bless: 2, soul: 2, chaos: 1 }, zenCost: 100000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
  12: { targetLevel: 12, baseSuccessRate: 0.45, luckBonus: 0.25, maxSuccessRate: 0.75, jewelsRequired: { bless: 3, soul: 3, chaos: 1 }, zenCost: 160000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
  13: { targetLevel: 13, baseSuccessRate: 0.40, luckBonus: 0.25, maxSuccessRate: 0.70, jewelsRequired: { bless: 4, soul: 4, chaos: 1 }, zenCost: 250000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
  14: { targetLevel: 14, baseSuccessRate: 0.35, luckBonus: 0.25, maxSuccessRate: 0.65, jewelsRequired: { bless: 5, soul: 5, chaos: 2 }, zenCost: 380000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
  15: { targetLevel: 15, baseSuccessRate: 0.30, luckBonus: 0.25, maxSuccessRate: 0.60, jewelsRequired: { bless: 6, soul: 6, chaos: 2 }, zenCost: 550000, requiresGoblinForge: true, failPenalty: 'downgrade_1' },
};

/** Authentic MU Glow Ladder: +3~4 dark red, +5~6 dark blue, +7~8 soft glint, +9 strong glow, +10~15 every 2 levels richer */
export const GLOW_TIERS: GlowTierSpec[] = [
  { tier: 0, label: '無光澤', minLevel: 0, maxLevel: 2, tintColor: 'transparent', auraColor: 'transparent', intensity: 0, particleCount: 0, ringCount: 0 },
  { tier: 1, label: '暗紅光澤', minLevel: 3, maxLevel: 4, tintColor: '#7f1d1d', auraColor: '#b91c1c', intensity: 0.28, particleCount: 0, ringCount: 0 },
  { tier: 2, label: '暗藍光澤', minLevel: 5, maxLevel: 6, tintColor: '#1e3a8a', auraColor: '#2563eb', intensity: 0.38, particleCount: 1, ringCount: 0 },
  { tier: 3, label: '微光流轉', minLevel: 7, maxLevel: 8, tintColor: '#ca8a04', auraColor: '#fde047', intensity: 0.55, particleCount: 3, ringCount: 1 },
  { tier: 4, label: '強光耀世', minLevel: 9, maxLevel: 9, tintColor: '#f59e0b', auraColor: '#fef08a', intensity: 0.72, particleCount: 5, ringCount: 1 },
  { tier: 5, label: '烈焰流光', minLevel: 10, maxLevel: 11, tintColor: '#fb923c', auraColor: '#ffedd5', intensity: 0.84, particleCount: 8, ringCount: 2 },
  { tier: 6, label: '璀璨星芒', minLevel: 12, maxLevel: 13, tintColor: '#38bdf8', auraColor: '#e0f2fe', intensity: 0.93, particleCount: 11, ringCount: 2 },
  { tier: 7, label: '神聖極光', minLevel: 14, maxLevel: 15, tintColor: '#fcd34d', auraColor: '#ffffff', intensity: 1.0, particleCount: 15, ringCount: 3 },
];

export function getGlowTier(enhanceLevel: number): GlowTierSpec {
  const clamped = Math.max(0, Math.min(MAX_ENHANCE_LEVEL, Math.floor(enhanceLevel)));
  for (let i = GLOW_TIERS.length - 1; i >= 0; i--) {
    const t = GLOW_TIERS[i];
    if (clamped >= t.minLevel && clamped <= t.maxLevel) return t;
  }
  return GLOW_TIERS[0];
}
