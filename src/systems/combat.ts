import type {
  ActiveBuff,
  DerivedStats,
  MonsterTemplate,
  PlayerSaveData,
  SkillDef,
} from '../types/game';

export type HitKind = 'miss' | 'normal' | 'crit' | 'excellent';

export interface DamageRollResult {
  amount: number;
  kind: HitKind;
}

/**
 * Compute player hit against a monster:
 * - Excellent Hit (green floating text!) = max * 1.2 * 1.25 (iconic MU green damage spike)
 * - Critical Hit (blue/gold) = max * 1.2
 * - Normal Hit = random(min..max)
 * - Wings damage bonus applied on top
 */
export function computePlayerAttackDamage(
  stats: DerivedStats,
  skill: SkillDef,
  monster: MonsterTemplate,
  rng: () => number = Math.random
): DamageRollResult {
  const atkMin = skill.useMagic ? stats.magicAtkMin : stats.physAtkMin;
  const atkMax = skill.useMagic ? stats.magicAtkMax : stats.physAtkMax;

  // Hit check (high hit rate, slight miss chance if severely under-leveled)
  const levelPenalty = Math.max(0, (monster.level - 15) * 0.002);
  const missChance = Math.min(0.18, Math.max(0.02, 0.03 + levelPenalty - stats.defenseRate * 0.0002));
  if (rng() < missChance) {
    return { amount: 0, kind: 'miss' };
  }

  let kind: HitKind = 'normal';
  let rawAtk: number;

  const excRoll = rng();
  const critRoll = rng();

  if (excRoll < stats.excRate) {
    kind = 'excellent';
    rawAtk = atkMax * 1.48;
  } else if (critRoll < stats.critRate) {
    kind = 'crit';
    rawAtk = atkMax * 1.22;
  } else {
    rawAtk = atkMin + rng() * Math.max(1, atkMax - atkMin);
  }

  const mitigated = Math.max(rawAtk * 0.22, rawAtk - monster.defense * 0.45);
  const withSkill = mitigated * Math.max(0.5, skill.dmgMultiplier);
  const withBonuses = withSkill * (1 + stats.wingDmgBonus + stats.petDmgBonus);

  return {
    amount: Math.max(1, Math.round(withBonuses)),
    kind,
  };
}

export function computeMonsterAttackDamage(
  monster: MonsterTemplate,
  stats: DerivedStats,
  rng: () => number = Math.random
): { damage: number; reflected: number; dodged: boolean } {
  // Defense rate dodge chance
  const dodgeChance = Math.min(
    0.45,
    Math.max(0.04, stats.defenseRate / (stats.defenseRate + monster.level * 12 + 80))
  );
  if (rng() < dodgeChance) {
    return { damage: 0, reflected: 0, dodged: true };
  }

  const raw = monster.atkMin + rng() * Math.max(1, monster.atkMax - monster.atkMin);
  const afterDef = Math.max(raw * 0.14, raw - stats.defense * 0.52);
  const finalDmg = Math.max(1, Math.round(afterDef * (1 - stats.damageReduction)));
  const reflected =
    stats.damageReflect > 0 ? Math.max(1, Math.round(finalDmg * stats.damageReflect)) : 0;

  return { damage: finalDmg, reflected, dodged: false };
}

export function buildBuffFromSkill(player: PlayerSaveData, skill: SkillDef): ActiveBuff | null {
  if (!skill.isBuff || !skill.buffType) return null;
  const ene = player.stats.ene;
  const cmd = player.stats.cmd;
  const duration = skill.buffDuration ?? 60;

  switch (skill.buffType) {
    case 'atk':
      return {
        type: 'atk',
        value: Math.round(14 + ene * 0.38),
        remaining: duration,
        duration,
        sourceName: skill.name,
      };
    case 'def':
      return {
        type: 'def',
        value: Math.round(16 + ene * 0.34),
        remaining: duration,
        duration,
        sourceName: skill.name,
      };
    case 'life':
      return {
        type: 'life',
        value: Math.min(0.6, 0.18 + player.stats.vit * 0.001 + ene * 0.0008),
        remaining: duration,
        duration,
        sourceName: skill.name,
      };
    case 'barrier':
      return {
        type: 'barrier',
        value: Math.min(0.28, 0.12 + ene * 0.0005),
        remaining: duration,
        duration,
        sourceName: skill.name,
      };
    case 'crit':
      return {
        type: 'crit',
        value: Math.min(0.25, 0.08 + (cmd + ene) * 0.0004),
        remaining: duration,
        duration,
        sourceName: skill.name,
      };
  }
}

export function computeHealAmount(player: PlayerSaveData, stats: DerivedStats): number {
  return Math.round(stats.maxHp * 0.28 + player.stats.ene * 1.45);
}
