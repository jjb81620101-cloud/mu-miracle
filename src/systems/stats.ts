import { CLASSES } from '../data/classes';
import { getItemTemplate } from '../data/items';
import type {
  ActiveBuff,
  DerivedStats,
  EquipSlot,
  ItemInstance,
  ItemTemplate,
  PlayerSaveData,
  SkillDef,
} from '../types/game';

export interface RequirementCheck {
  met: boolean;
  missing: string[];
}

export function checkItemRequirements(player: PlayerSaveData, tpl: ItemTemplate): RequirementCheck {
  const missing: string[] = [];
  const r = tpl.req;
  if (r.classes && !r.classes.includes(player.classId)) {
    missing.push('職業不符');
  }
  if (player.level < r.level) {
    missing.push(`等級需 ${r.level}`);
  }
  if (r.str && player.stats.str < r.str) {
    missing.push(`力量需 ${r.str}`);
  }
  if (r.agi && player.stats.agi < r.agi) {
    missing.push(`敏捷需 ${r.agi}`);
  }
  if (r.ene && player.stats.ene < r.ene) {
    missing.push(`智力需 ${r.ene}`);
  }
  if (r.cmd && player.stats.cmd < r.cmd) {
    missing.push(`統率需 ${r.cmd}`);
  }
  return { met: missing.length === 0, missing };
}

export function checkSkillRequirements(player: PlayerSaveData, skill: SkillDef): RequirementCheck {
  const missing: string[] = [];
  if (!skill.classes.includes(player.classId)) {
    missing.push('非本職業技能');
  }
  if (player.level < skill.reqLevel) {
    missing.push(`等級需 ${skill.reqLevel}`);
  }
  if (skill.reqStr && player.stats.str < skill.reqStr) {
    missing.push(`力量需 ${skill.reqStr}`);
  }
  if (skill.reqAgi && player.stats.agi < skill.reqAgi) {
    missing.push(`敏捷需 ${skill.reqAgi}`);
  }
  if (skill.reqEne && player.stats.ene < skill.reqEne) {
    missing.push(`智力需 ${skill.reqEne}`);
  }
  if (skill.reqCmd && player.stats.cmd < skill.reqCmd) {
    missing.push(`統率需 ${skill.reqCmd}`);
  }
  return { met: missing.length === 0, missing };
}

/** Enhancement scaling: classic MU accelerates strongly from +10 to +15 */
export function getEnhanceBonusValue(enhanceLevel: number, isWeapon: boolean): number {
  let bonus = 0;
  for (let lv = 1; lv <= enhanceLevel; lv++) {
    if (lv <= 9) {
      bonus += isWeapon ? 3 : 2;
    } else {
      bonus += isWeapon ? 4 + (lv - 9) * 2 : 3 + (lv - 9);
    }
  }
  return bonus;
}

export function getItemEffectiveStats(item: ItemInstance): {
  atkMin: number;
  atkMax: number;
  magicPct: number;
  defense: number;
} {
  const tpl = getItemTemplate(item.templateId);
  const excMult = item.excellentAffixes.length > 0 ? 1.15 : 1.0;
  const wpnEnh = getEnhanceBonusValue(item.enhanceLevel, true);
  const armEnh = getEnhanceBonusValue(item.enhanceLevel, false);

  const atkMin = tpl.baseAtkMin
    ? Math.round(tpl.baseAtkMin * excMult) + wpnEnh + item.optionLevel
    : 0;
  const atkMax = tpl.baseAtkMax
    ? Math.round(tpl.baseAtkMax * excMult) + wpnEnh + item.optionLevel
    : 0;
  const magicPct = tpl.baseMagicPct
    ? Math.round(tpl.baseMagicPct * excMult) + item.enhanceLevel * 4 + item.optionLevel
    : 0;
  const defense = tpl.baseDef
    ? Math.round(tpl.baseDef * excMult) + armEnh + Math.round(item.optionLevel * 0.75)
    : 0;

  return { atkMin, atkMax, magicPct, defense };
}

export function getEquippedWeaponSkillId(player: PlayerSaveData): string | null {
  const wpn = player.equipment.mainHand;
  if (!wpn || !wpn.hasSkill) return null;
  const tpl = getItemTemplate(wpn.templateId);
  return tpl.weaponSkillId ?? null;
}

export function hasEquippedWings(player: PlayerSaveData): boolean {
  return Boolean(player.equipment.wings);
}

export function getEquippedPetTemplate(player: PlayerSaveData): ItemTemplate | null {
  const pet = player.equipment.pet;
  if (!pet) return null;
  return getItemTemplate(pet.templateId);
}

/** True when player has any Wings OR a flying mount (Dinorant) equipped */
export function canFlyToIcarus(player: PlayerSaveData): boolean {
  if (hasEquippedWings(player)) return true;
  const petTpl = getEquippedPetTemplate(player);
  return Boolean(petTpl?.petCanFlyIcarus);
}

export function computeDerivedStats(
  player: PlayerSaveData,
  activeBuffs: ActiveBuff[] = []
): DerivedStats {
  const cls = CLASSES[player.classId];
  const { str, agi, vit, ene, cmd } = player.stats;
  const lv = player.level;

  // Base class formulas (authentic MU build distinctions: Agi Elf vs Ene Elf, Str MG vs Ene MG, Cmd DL)
  let physAtkMin = 0;
  let physAtkMax = 0;
  let magicAtkMin = 0;
  let magicAtkMax = 0;
  let defense = 0;
  let defenseRate = 0;
  let speedRating = 20;

  switch (player.classId) {
    case 'dk':
      physAtkMin = Math.floor(str / 5.5);
      physAtkMax = Math.floor(str / 3.8);
      magicAtkMin = Math.floor(ene / 9);
      magicAtkMax = Math.floor(ene / 6);
      defense = Math.floor(agi / 3);
      defenseRate = Math.floor(agi / 3);
      speedRating += Math.floor(agi / 14);
      break;
    case 'dw':
      physAtkMin = Math.floor(str / 8);
      physAtkMax = Math.floor(str / 5.5);
      magicAtkMin = Math.floor(ene / 4.8);
      magicAtkMax = Math.floor(ene / 3.2);
      defense = Math.floor(agi / 4);
      defenseRate = Math.floor(agi / 3);
      speedRating += Math.floor(agi / 16);
      break;
    case 'fe':
      physAtkMin = Math.floor(agi / 5.2 + str / 12);
      physAtkMax = Math.floor(agi / 3.6 + str / 8);
      magicAtkMin = Math.floor(ene / 6);
      magicAtkMax = Math.floor(ene / 4);
      defense = Math.floor(agi / 4.2);
      defenseRate = Math.floor(agi / 2.5);
      speedRating += Math.floor(agi / 12);
      break;
    case 'mg':
      physAtkMin = Math.floor(str / 5.2 + ene / 11);
      physAtkMax = Math.floor(str / 3.6 + ene / 7.5);
      magicAtkMin = Math.floor(ene / 5.0);
      magicAtkMax = Math.floor(ene / 3.4);
      defense = Math.floor(agi / 3.5);
      defenseRate = Math.floor(agi / 3);
      speedRating += Math.floor(agi / 13);
      break;
    case 'dl':
      physAtkMin = Math.floor(str / 5.6 + ene / 12 + cmd / 14);
      physAtkMax = Math.floor(str / 3.9 + ene / 8 + cmd / 10);
      magicAtkMin = Math.floor(ene / 6 + cmd / 10);
      magicAtkMax = Math.floor(ene / 4 + cmd / 7);
      defense = Math.floor(agi / 3.8);
      defenseRate = Math.floor(agi / 3);
      speedRating += Math.floor(agi / 14);
      break;
  }

  let maxHp = Math.round(cls.baseHp + (lv - 1) * cls.hpPerLevel + vit * cls.hpPerVit);
  let maxMp = Math.round(cls.baseMp + (lv - 1) * cls.mpPerLevel + ene * cls.mpPerEne);

  // Job tier stat bonuses
  if (player.jobTier >= 1) {
    maxHp = Math.round(maxHp * 1.12);
    physAtkMin = Math.round(physAtkMin * 1.08);
    physAtkMax = Math.round(physAtkMax * 1.08);
    magicAtkMin = Math.round(magicAtkMin * 1.08);
    magicAtkMax = Math.round(magicAtkMax * 1.08);
  }
  if (player.jobTier >= 2) {
    maxHp = Math.round(maxHp * 1.18);
    physAtkMin = Math.round(physAtkMin * 1.14);
    physAtkMax = Math.round(physAtkMax * 1.14);
    magicAtkMin = Math.round(magicAtkMin * 1.14);
    magicAtkMax = Math.round(magicAtkMax * 1.14);
  }

  // Equipment aggregation + Excellent affixes + Set bonus counts
  let critRate = 0.05 + (player.classId === 'dl' ? Math.min(0.15, cmd * 0.0005) : 0);
  let excRate = 0.02;
  let atkPctBonus = 0;
  let atkFlatFromLvl = 0;
  let hpPctBonus = 0;
  let mpPctBonus = 0;
  let damageReduction = 0;
  let damageReflect = 0;
  let defRatePct = 0;
  let hpOnKillRatio = 0;
  let mpOnKillRatio = 0;
  let zenBonusRatio = 0;
  let wingDmgBonus = 0;
  let wingDmgAbsorb = 0;
  let petDmgBonus = 0;
  let petDmgAbsorb = 0;
  let petMoveSpeedBonus = 0;
  let magicStaffPct = 0;

  const setCounts: Record<string, { name: string; count: number }> = {};

  const slots = Object.keys(player.equipment) as EquipSlot[];
  for (const slot of slots) {
    const item = player.equipment[slot];
    if (!item) continue;
    const tpl = getItemTemplate(item.templateId);
    const eff = getItemEffectiveStats(item);

    physAtkMin += eff.atkMin;
    physAtkMax += eff.atkMax;
    magicStaffPct += eff.magicPct;
    defense += eff.defense;

    if (tpl.baseSpeed) speedRating += Math.floor(tpl.baseSpeed * 0.4);
    if (item.hasLuck) critRate += 0.05; // Authentic MU Luck: +5% crit!

    if (tpl.wingDmgPct) {
      wingDmgBonus += (tpl.wingDmgPct + item.enhanceLevel * 2) / 100;
    }
    if (tpl.wingAbsorbPct) {
      wingDmgAbsorb += (tpl.wingAbsorbPct + item.enhanceLevel * 1.5) / 100;
    }
    if (tpl.petDmgPct) {
      petDmgBonus += tpl.petDmgPct / 100;
    }
    if (tpl.petAbsorbPct) {
      petDmgAbsorb += tpl.petAbsorbPct / 100;
    }
    if (tpl.petMoveSpeedBonus) {
      petMoveSpeedBonus += tpl.petMoveSpeedBonus;
    }

    if (tpl.setId && tpl.setName) {
      if (!setCounts[tpl.setId]) {
        setCounts[tpl.setId] = { name: tpl.setName, count: 0 };
      }
      setCounts[tpl.setId].count += 1;
    }

    for (const exc of item.excellentAffixes) {
      switch (exc) {
        case 'exc_rate_10':
          excRate += 0.1;
          break;
        case 'atk_lvl_20':
          atkFlatFromLvl += Math.floor(lv / 20);
          break;
        case 'atk_pct_2':
          atkPctBonus += 0.02;
          break;
        case 'atk_spd_7':
          speedRating += 7;
          break;
        case 'kill_hp':
          hpOnKillRatio += 1 / 8;
          break;
        case 'kill_mp':
          mpOnKillRatio += 1 / 8;
          break;
        case 'hp_pct_4':
          hpPctBonus += 0.04;
          break;
        case 'mp_pct_4':
          mpPctBonus += 0.04;
          break;
        case 'dmg_dec_4':
          damageReduction += 0.04;
          break;
        case 'reflect_5':
          damageReflect += 0.05;
          break;
        case 'def_rate_10':
          defRatePct += 0.1;
          break;
        case 'zen_40':
          zenBonusRatio += 0.4;
          break;
      }
    }
  }

  // Simplified Ancient/Set bonuses: 2 / 4 / 5 pieces
  const setBonusDesc: string[] = [];
  for (const s of Object.values(setCounts)) {
    if (s.count >= 2) {
      defense += 14;
      setBonusDesc.push(`${s.name} (2件): 防禦 +14`);
    }
    if (s.count >= 4) {
      atkPctBonus += 0.08;
      hpPctBonus += 0.08;
      setBonusDesc.push(`${s.name} (4件): 攻擊 +8%, 生命 +8%`);
    }
    if (s.count >= 5) {
      excRate += 0.06;
      damageReduction += 0.06;
      setBonusDesc.push(`${s.name} (5件): 卓越一擊 +6%, 減傷 +6%`);
    }
  }

  // Apply 3rd Master skill-tree branch bonuses (defense / skill / attack)
  if (player.masterBranches) {
    const mb = player.masterBranches;
    if (mb.defense > 0) {
      defense = Math.round(defense * (1 + mb.defense * 0.04));
      hpPctBonus += mb.defense * 0.03;
    }
    if (mb.skill > 0) {
      critRate += mb.skill * 0.02;
      excRate += mb.skill * 0.015;
    }
    if (mb.attack > 0) {
      atkPctBonus += mb.attack * 0.04;
    }
  }

  // Apply staff magic % and flat +lvl/20 and % attack bonuses
  magicAtkMin = Math.round((magicAtkMin * (1 + magicStaffPct / 100) + atkFlatFromLvl) * (1 + atkPctBonus));
  magicAtkMax = Math.round((magicAtkMax * (1 + magicStaffPct / 100) + atkFlatFromLvl) * (1 + atkPctBonus));
  physAtkMin = Math.round((physAtkMin + atkFlatFromLvl) * (1 + atkPctBonus));
  physAtkMax = Math.round((physAtkMax + atkFlatFromLvl) * (1 + atkPctBonus));

  // Apply active buffs (Elf ATK/DEF, DK Swell Life, DW Soul Barrier, DL Critical Command)
  for (const buff of activeBuffs) {
    if (buff.remaining <= 0) continue;
    switch (buff.type) {
      case 'atk':
        physAtkMin += Math.round(buff.value);
        physAtkMax += Math.round(buff.value * 1.2);
        magicAtkMin += Math.round(buff.value);
        magicAtkMax += Math.round(buff.value * 1.2);
        break;
      case 'def':
        defense += Math.round(buff.value);
        break;
      case 'life':
        hpPctBonus += buff.value;
        break;
      case 'barrier':
        damageReduction += buff.value;
        break;
      case 'crit':
        critRate += buff.value;
        physAtkMax += Math.round(buff.value * 180);
        break;
    }
  }

  maxHp = Math.max(50, Math.round(maxHp * (1 + hpPctBonus)));
  maxMp = Math.max(20, Math.round(maxMp * (1 + mpPctBonus)));
  defenseRate = Math.round(defenseRate * (1 + defRatePct));

  const attackSpeed = Math.min(2.6, Math.max(0.85, 0.85 + speedRating * 0.015));
  const moveSpeed =
    165 +
    (hasEquippedWings(player) ? 34 : 0) +
    petMoveSpeedBonus +
    Math.min(30, agi * 0.08);

  return {
    maxHp,
    maxMp,
    physAtkMin: Math.max(4, physAtkMin),
    physAtkMax: Math.max(8, physAtkMax),
    magicAtkMin: Math.max(4, magicAtkMin),
    magicAtkMax: Math.max(8, magicAtkMax),
    defense: Math.max(2, defense),
    defenseRate: Math.max(5, defenseRate),
    attackSpeed,
    moveSpeed,
    critRate: Math.min(0.75, critRate),
    excRate: Math.min(0.75, excRate),
    damageReduction: Math.min(0.75, damageReduction + wingDmgAbsorb * 0.65 + petDmgAbsorb),
    damageReflect: Math.min(0.5, damageReflect),
    hpOnKillRatio: Math.min(0.5, hpOnKillRatio),
    mpOnKillRatio: Math.min(0.5, mpOnKillRatio),
    zenBonusRatio,
    wingDmgBonus,
    wingDmgAbsorb,
    petDmgBonus,
    petDmgAbsorb,
    petMoveSpeedBonus,
    canFlyIcarus: canFlyToIcarus(player),
    setBonusDesc,
  };
}


export interface EquipmentComparisonMetric {
  key: string;
  label: string;
  candidateDisplay: string;
  equippedDisplay: string;
  delta: number;
  deltaText: string;
}

export interface EquipmentComparisonResult {
  slot: EquipSlot;
  candidate: ItemInstance;
  equipped: ItemInstance | null;
  candidatePower: number;
  equippedPower: number;
  powerDelta: number;
  atkMinDelta: number;
  atkMaxDelta: number;
  atkAvgDelta: number;
  magicPctDelta: number;
  defenseDelta: number;
  critPctDelta: number;
  optionDelta: number;
  excellentCountDelta: number;
  enhanceDelta: number;
  metrics: EquipmentComparisonMetric[];
}

/**
 * Computes a deterministic estimated Combat Power score for a single piece of equipment
 * so players can tell at a glance whether a bag item is an upgrade over equipped gear.
 */
export function estimateEquipmentPower(item: ItemInstance, playerLevel = 1): number {
  const tpl = getItemTemplate(item.templateId);
  const eff = getItemEffectiveStats(item);
  const atkAvg = (eff.atkMin + eff.atkMax) * 0.5;

  let score = 0;
  score += atkAvg * 4.2;
  score += eff.magicPct * 3.6;
  score += eff.defense * 3.4;

  if (tpl.baseSpeed) {
    score += tpl.baseSpeed * 1.2;
  }
  if (tpl.wingDmgPct) {
    score += (tpl.wingDmgPct + item.enhanceLevel * 2) * 6.5;
  }
  if (tpl.wingAbsorbPct) {
    score += (tpl.wingAbsorbPct + item.enhanceLevel * 1.5) * 6.0;
  }
  if (tpl.petDmgPct) {
    score += tpl.petDmgPct * 6.0;
  }
  if (tpl.petAbsorbPct) {
    score += tpl.petAbsorbPct * 5.5;
  }
  if (tpl.petMoveSpeedBonus) {
    score += tpl.petMoveSpeedBonus * 1.8;
  }

  if (item.hasLuck) score += 38;
  if (item.hasSkill) score += 22;
  score += item.optionLevel * 3.5;
  score += item.enhanceLevel * 8;

  for (const exc of item.excellentAffixes) {
    switch (exc) {
      case 'exc_rate_10':
        score += 85;
        break;
      case 'atk_lvl_20':
        score += 45 + Math.floor(Math.max(1, playerLevel) / 20) * 4;
        break;
      case 'atk_pct_2':
        score += 65;
        break;
      case 'atk_spd_7':
        score += 60;
        break;
      case 'dmg_dec_4':
        score += 75;
        break;
      case 'hp_pct_4':
      case 'def_rate_10':
        score += 65;
        break;
      case 'reflect_5':
        score += 55;
        break;
      default:
        score += 48;
        break;
    }
  }

  return Math.round(score);
}

/**
 * Resolves the default equipped slot to compare a bag item against.
 * For rings: compares against the empty ring slot if one is free, or the weaker equipped ring when both are filled.
 */
export function resolveDefaultComparisonSlot(
  player: PlayerSaveData,
  candidate: ItemInstance
): EquipSlot | null {
  const tpl = getItemTemplate(candidate.templateId);
  if (!tpl.slot) return null;

  if (tpl.slot === 'ring1' || tpl.slot === 'ring2') {
    const r1 = player.equipment.ring1;
    const r2 = player.equipment.ring2;
    if (r1 && r2) {
      const p1 = estimateEquipmentPower(r1, player.level);
      const p2 = estimateEquipmentPower(r2, player.level);
      return p1 <= p2 ? 'ring1' : 'ring2';
    }
    if (r1 && !r2) return 'ring2';
    return 'ring1';
  }

  return tpl.slot;
}

function fmtSigned(delta: number, suffix = ''): string {
  if (delta > 0) return `+${delta}${suffix}`;
  if (delta < 0) return `${delta}${suffix}`;
  return `0${suffix}`;
}

/**
 * Compares a candidate bag equipment item against the currently equipped item in the target slot.
 */
export function compareEquipmentItems(
  candidate: ItemInstance,
  equipped: ItemInstance | null,
  slot: EquipSlot,
  playerLevel = 1
): EquipmentComparisonResult {
  const cTpl = getItemTemplate(candidate.templateId);
  const cEff = getItemEffectiveStats(candidate);
  const eTpl = equipped ? getItemTemplate(equipped.templateId) : null;
  const eEff = equipped
    ? getItemEffectiveStats(equipped)
    : { atkMin: 0, atkMax: 0, magicPct: 0, defense: 0 };

  const candidatePower = estimateEquipmentPower(candidate, playerLevel);
  const equippedPower = equipped ? estimateEquipmentPower(equipped, playerLevel) : 0;
  const powerDelta = candidatePower - equippedPower;

  const atkMinDelta = cEff.atkMin - eEff.atkMin;
  const atkMaxDelta = cEff.atkMax - eEff.atkMax;
  const atkAvgDelta = Math.round((cEff.atkMin + cEff.atkMax) / 2 - (eEff.atkMin + eEff.atkMax) / 2);
  const magicPctDelta = cEff.magicPct - eEff.magicPct;
  const defenseDelta = cEff.defense - eEff.defense;
  const critPctDelta = (candidate.hasLuck ? 5 : 0) - (equipped?.hasLuck ? 5 : 0);
  const optionDelta = candidate.optionLevel - (equipped?.optionLevel ?? 0);
  const excellentCountDelta =
    candidate.excellentAffixes.length - (equipped?.excellentAffixes.length ?? 0);
  const enhanceDelta = candidate.enhanceLevel - (equipped?.enhanceLevel ?? 0);

  const metrics: EquipmentComparisonMetric[] = [];

  if (cEff.atkMax > 0 || eEff.atkMax > 0) {
    const atkDeltaText =
      atkMinDelta === atkMaxDelta
        ? fmtSigned(atkMaxDelta)
        : `${fmtSigned(atkMinDelta)}~${fmtSigned(atkMaxDelta)}`;
    metrics.push({
      key: 'atk',
      label: '攻擊力',
      candidateDisplay: `${cEff.atkMin}~${cEff.atkMax}`,
      equippedDisplay: equipped ? `${eEff.atkMin}~${eEff.atkMax}` : '0',
      delta: atkAvgDelta !== 0 ? atkAvgDelta : atkMaxDelta,
      deltaText: atkDeltaText,
    });
  }

  if (cEff.magicPct > 0 || eEff.magicPct > 0) {
    metrics.push({
      key: 'magic',
      label: '魔力增幅',
      candidateDisplay: `+${cEff.magicPct}%`,
      equippedDisplay: `+${eEff.magicPct}%`,
      delta: magicPctDelta,
      deltaText: fmtSigned(magicPctDelta, '%'),
    });
  }

  if (cEff.defense > 0 || eEff.defense > 0) {
    metrics.push({
      key: 'defense',
      label: '防禦力',
      candidateDisplay: `+${cEff.defense}`,
      equippedDisplay: `+${eEff.defense}`,
      delta: defenseDelta,
      deltaText: fmtSigned(defenseDelta),
    });
  }

  // Wings specific stats
  const cWingDmg = cTpl.wingDmgPct ? cTpl.wingDmgPct + candidate.enhanceLevel * 2 : 0;
  const eWingDmg = eTpl?.wingDmgPct && equipped ? eTpl.wingDmgPct + equipped.enhanceLevel * 2 : 0;
  if (cWingDmg > 0 || eWingDmg > 0) {
    const d = cWingDmg - eWingDmg;
    metrics.push({
      key: 'wingDmg',
      label: '翅膀增傷',
      candidateDisplay: `+${cWingDmg}%`,
      equippedDisplay: `+${eWingDmg}%`,
      delta: d,
      deltaText: fmtSigned(d, '%'),
    });
  }

  const cWingAbs = cTpl.wingAbsorbPct
    ? cTpl.wingAbsorbPct + Math.round(candidate.enhanceLevel * 1.5)
    : 0;
  const eWingAbs =
    eTpl?.wingAbsorbPct && equipped
      ? eTpl.wingAbsorbPct + Math.round(equipped.enhanceLevel * 1.5)
      : 0;
  if (cWingAbs > 0 || eWingAbs > 0) {
    const d = cWingAbs - eWingAbs;
    metrics.push({
      key: 'wingAbs',
      label: '傷害吸收',
      candidateDisplay: `+${cWingAbs}%`,
      equippedDisplay: `+${eWingAbs}%`,
      delta: d,
      deltaText: fmtSigned(d, '%'),
    });
  }

  // Pet specific stats
  const cPetDmg = cTpl.petDmgPct ?? 0;
  const ePetDmg = eTpl?.petDmgPct ?? 0;
  if (cPetDmg > 0 || ePetDmg > 0) {
    const d = cPetDmg - ePetDmg;
    metrics.push({
      key: 'petDmg',
      label: '寵物增傷',
      candidateDisplay: `+${cPetDmg}%`,
      equippedDisplay: `+${ePetDmg}%`,
      delta: d,
      deltaText: fmtSigned(d, '%'),
    });
  }

  const cPetAbs = cTpl.petAbsorbPct ?? 0;
  const ePetAbs = eTpl?.petAbsorbPct ?? 0;
  if (cPetAbs > 0 || ePetAbs > 0) {
    const d = cPetAbs - ePetAbs;
    metrics.push({
      key: 'petAbs',
      label: '寵物減傷',
      candidateDisplay: `+${cPetAbs}%`,
      equippedDisplay: `+${ePetAbs}%`,
      delta: d,
      deltaText: fmtSigned(d, '%'),
    });
  }

  // Always show Crit/Luck, Option, Excellent Count for standard equippable gear
  if (
    cTpl.category === 'weapon' ||
    cTpl.category === 'armor' ||
    cTpl.category === 'accessory' ||
    cTpl.category === 'wings'
  ) {
    metrics.push({
      key: 'crit',
      label: '暴擊／幸運',
      candidateDisplay: candidate.hasLuck ? '+5% (幸運)' : '0%',
      equippedDisplay: equipped?.hasLuck ? '+5% (幸運)' : '0%',
      delta: critPctDelta,
      deltaText: fmtSigned(critPctDelta, '%'),
    });
    metrics.push({
      key: 'option',
      label: '追加屬性',
      candidateDisplay: `+${candidate.optionLevel}`,
      equippedDisplay: `+${equipped?.optionLevel ?? 0}`,
      delta: optionDelta,
      deltaText: fmtSigned(optionDelta),
    });
    metrics.push({
      key: 'excellent',
      label: '卓越詞條',
      candidateDisplay: `${candidate.excellentAffixes.length} 條`,
      equippedDisplay: `${equipped?.excellentAffixes.length ?? 0} 條`,
      delta: excellentCountDelta,
      deltaText: fmtSigned(excellentCountDelta, ' 條'),
    });
  }

  return {
    slot,
    candidate,
    equipped,
    candidatePower,
    equippedPower,
    powerDelta,
    atkMinDelta,
    atkMaxDelta,
    atkAvgDelta,
    magicPctDelta,
    defenseDelta,
    critPctDelta,
    optionDelta,
    excellentCountDelta,
    enhanceDelta,
    metrics,
  };
}
