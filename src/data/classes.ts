import type { BaseStats, ClassId, JobTier } from '../types/game';

export interface ClassDef {
  id: ClassId;
  names: [string, string, string]; // [base, 2nd job, 3rd master]
  hasSecondJob: boolean; // MG & DL skip 2nd job and go directly to 3rd Master at Lv.400
  pointsPerLevel: number; // 5 for DK/DW/FE, 7 for MG/DL
  hasCommand: boolean; // true only for DL
  baseStats: BaseStats;
  baseHp: number;
  baseMp: number;
  hpPerLevel: number;
  mpPerLevel: number;
  hpPerVit: number;
  mpPerEne: number;
  defaultSkills: string[];
  starterLearnedSkills: string[];
  starterSkillBookId: string;
  job2SkillBookId?: string;
  starterWeaponId: string;
  starterSetId: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  wingStyle: 'angel' | 'satan' | 'fairy' | 'darkness' | 'cape';
  description: string;
}

export const CLASSES: Record<ClassId, ClassDef> = {
  dk: {
    id: 'dk',
    names: ['劍士', '騎士', '神騎士'],
    hasSecondJob: true,
    pointsPerLevel: 5,
    hasCommand: false,
    baseStats: { str: 28, agi: 20, vit: 25, ene: 10, cmd: 0 },
    baseHp: 110,
    baseMp: 20,
    hpPerLevel: 2.5,
    mpPerLevel: 0.8,
    hpPerVit: 3.5,
    mpPerEne: 1.0,
    defaultSkills: ['twisting_slash', 'death_stab', 'swell_life'],
    starterLearnedSkills: ['twisting_slash'],
    starterSkillBookId: 'book_swell_life',
    job2SkillBookId: 'book_knight_combo',
    starterWeaponId: 'wpn_dk_1',
    starterSetId: 'dk_set_1',
    primaryColor: '#b91c1c',
    secondaryColor: '#d4af37',
    accentColor: '#fca5a5',
    wingStyle: 'satan',
    description: '近戰鋼鐵壁壘，擅長迴旋斬與生命之光，高血量高物理爆發。',
  },
  dw: {
    id: 'dw',
    names: ['魔法師', '魔導師', '神導師'],
    hasSecondJob: true,
    pointsPerLevel: 5,
    hasCommand: false,
    baseStats: { str: 18, agi: 18, vit: 15, ene: 30, cmd: 0 },
    baseHp: 70,
    baseMp: 60,
    hpPerLevel: 1.5,
    mpPerLevel: 2.4,
    hpPerVit: 2.2,
    mpPerEne: 2.5,
    defaultSkills: ['evil_spirits', 'ice_storm', 'hellfire', 'soul_barrier'],
    starterLearnedSkills: ['evil_spirits'],
    starterSkillBookId: 'book_soul_barrier',
    job2SkillBookId: 'book_nova_blast',
    starterWeaponId: 'wpn_dw_1',
    starterSetId: 'dw_set_1',
    primaryColor: '#1d4ed8',
    secondaryColor: '#60a5fa',
    accentColor: '#bae6fd',
    wingStyle: 'angel',
    description: '掌控毀滅元素的法術大師，黑龍波全屏刷怪、冰風暴控場。',
  },
  fe: {
    id: 'fe',
    names: ['弓箭手', '聖射手', '神射手'],
    hasSecondJob: true,
    pointsPerLevel: 5,
    hasCommand: false,
    baseStats: { str: 22, agi: 25, vit: 20, ene: 15, cmd: 0 },
    baseHp: 85,
    baseMp: 35,
    hpPerLevel: 1.8,
    mpPerLevel: 1.5,
    hpPerVit: 2.5,
    mpPerEne: 1.8,
    defaultSkills: ['triple_shot', 'penetration', 'elf_heal', 'elf_atk_buff', 'elf_def_buff'],
    starterLearnedSkills: ['triple_shot', 'elf_heal'],
    starterSkillBookId: 'book_elf_atk_buff',
    job2SkillBookId: 'book_ice_arrow',
    starterWeaponId: 'wpn_fe_1',
    starterSetId: 'fe_set_1',
    primaryColor: '#047857',
    secondaryColor: '#34d399',
    accentColor: '#fef08a',
    wingStyle: 'fairy',
    description: '靈動的遠程射手與光之輔助，敏弓多重箭連發、智弓攻防治療三光加持。',
  },
  mg: {
    id: 'mg',
    names: ['魔劍士', '魔劍士', '劍聖'],
    hasSecondJob: false,
    pointsPerLevel: 7,
    hasCommand: false,
    baseStats: { str: 26, agi: 26, vit: 26, ene: 26, cmd: 0 },
    baseHp: 115,
    baseMp: 55,
    hpPerLevel: 2.2,
    mpPerLevel: 1.8,
    hpPerVit: 2.8,
    mpPerEne: 2.0,
    defaultSkills: ['power_slash', 'evil_spirits', 'twisting_slash', 'flame_strike'],
    starterLearnedSkills: ['power_slash'],
    starterSkillBookId: 'book_twisting_slash',
    starterWeaponId: 'wpn_mg_1',
    starterSetId: 'mg_set_1',
    primaryColor: '#6d28d9',
    secondaryColor: '#c084fc',
    accentColor: '#f59e0b',
    wingStyle: 'darkness',
    description: '魔武雙修的傳奇職業，每級 7 點屬性，可走力魔玄月斬或智魔黑龍波，無二轉直衝三轉。',
  },
  dl: {
    id: 'dl',
    names: ['聖導師', '聖導師', '祭司領主'],
    hasSecondJob: false,
    pointsPerLevel: 7,
    hasCommand: true,
    baseStats: { str: 26, agi: 20, vit: 20, ene: 15, cmd: 25 },
    baseHp: 100,
    baseMp: 45,
    hpPerLevel: 2.0,
    mpPerLevel: 1.7,
    hpPerVit: 2.6,
    mpPerEne: 1.8,
    defaultSkills: ['fire_burst', 'earthshake', 'dl_crit_cmd'],
    starterLearnedSkills: ['fire_burst'],
    starterSkillBookId: 'book_dl_crit_cmd',
    starterWeaponId: 'wpn_dl_1',
    starterSetId: 'dl_set_1',
    primaryColor: '#a16207',
    secondaryColor: '#fbbf24',
    accentColor: '#fde68a',
    wingStyle: 'cape',
    description: '統率戰場的王者職業，獨有統率屬性與致命聖印指揮技，每級 7 點屬性，無二轉直三轉。',
  },
};

export const CLASS_LIST: ClassDef[] = [
  CLASSES.dk,
  CLASSES.dw,
  CLASSES.fe,
  CLASSES.mg,
  CLASSES.dl,
];

export function getClassDisplayName(classId: ClassId, jobTier: JobTier): string {
  const def = CLASSES[classId];
  return def.names[jobTier] ?? def.names[0];
}
