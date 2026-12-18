import type { ArmorExcId, ExcellentAffixDef, ExcellentAffixId, WeaponExcId } from '../types/game';

/** Weapon Excellent Pool (6 authentic MU affixes) */
export const WEAPON_EXC_POOL: ExcellentAffixDef[] = [
  { id: 'exc_rate_10', pool: 'weapon', label: '卓越一擊機率 +10%', shortLabel: '卓擊+10%' },
  { id: 'atk_lvl_20', pool: 'weapon', label: '攻擊力 +等級/20', shortLabel: '攻+等/20' },
  { id: 'atk_pct_2', pool: 'weapon', label: '攻擊力 +2%', shortLabel: '攻+2%' },
  { id: 'atk_spd_7', pool: 'weapon', label: '攻擊速度 +7', shortLabel: '攻速+7' },
  { id: 'kill_hp', pool: 'weapon', label: '殺怪回復生命 (+最大HP/8)', shortLabel: '殺怪回血' },
  { id: 'kill_mp', pool: 'weapon', label: '殺怪回復魔法 (+最大MP/8)', shortLabel: '殺怪回魔' },
];

/** Armor Excellent Pool (6 authentic MU affixes) */
export const ARMOR_EXC_POOL: ExcellentAffixDef[] = [
  { id: 'hp_pct_4', pool: 'armor', label: '最大生命 +4%', shortLabel: 'HP+4%' },
  { id: 'mp_pct_4', pool: 'armor', label: '最大魔法 +4%', shortLabel: 'MP+4%' },
  { id: 'dmg_dec_4', pool: 'armor', label: '傷害減少 +4%', shortLabel: '減傷+4%' },
  { id: 'reflect_5', pool: 'armor', label: '傷害反射 +5%', shortLabel: '反射+5%' },
  { id: 'def_rate_10', pool: 'armor', label: '防禦成功率 +10%', shortLabel: '防率+10%' },
  { id: 'zen_40', pool: 'armor', label: '殺怪獲得金錢 +40%', shortLabel: '掉錢+40%' },
];

export const ALL_EXC_AFFIXES: Record<ExcellentAffixId, ExcellentAffixDef> = Object.fromEntries(
  [...WEAPON_EXC_POOL, ...ARMOR_EXC_POOL].map((a) => [a.id, a])
) as Record<ExcellentAffixId, ExcellentAffixDef>;

export const WEAPON_EXC_IDS: WeaponExcId[] = WEAPON_EXC_POOL.map((a) => a.id as WeaponExcId);
export const ARMOR_EXC_IDS: ArmorExcId[] = ARMOR_EXC_POOL.map((a) => a.id as ArmorExcId);

export function getExcellentRarityLabel(count: number): string {
  if (count >= 3) return '極稀有卓越';
  if (count === 2) return '稀有卓越';
  if (count === 1) return '卓越';
  return '普通';
}
