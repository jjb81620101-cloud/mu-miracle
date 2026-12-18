import { CLASSES } from '../data/classes';
import type { AiPartyMemberRecord, ClassId, Phase4ExtensionState } from '../types/game';

export const MAX_AI_TEAMMATES = 4; // Player + up to 4 AI teammates = 5-man party

export interface AiTeammateBlueprint {
  id: string;
  name: string;
  classId: ClassId;
  roleTag: string;
  signatureSkillId: string;
  supportSkills?: string[];
  enhanceVisual: number;
  hasWings: boolean;
  description: string;
}

/**
 * Recruitable local simulated AI teammates covering all 5 iconic MU classes.
 * Always explicitly presented as 【本機 AI 模擬隊友】.
 */
export const AI_PARTY_ROSTER: AiTeammateBlueprint[] = [
  {
    id: 'ai_dk_arthur',
    name: '聖騎亞瑟',
    classId: 'dk',
    roleTag: '前排肉盾・迴旋斬',
    signatureSkillId: 'twisting_slash',
    supportSkills: ['swell_life'],
    enhanceVisual: 9,
    hasWings: true,
    description: '高血量前排劍士，主動衝鋒拉怪並施放烈焰迴旋斬與生命之光。',
  },
  {
    id: 'ai_dw_merlin',
    name: '魔導梅林',
    classId: 'dw',
    roleTag: '群攻法師・黑龍波',
    signatureSkillId: 'evil_spirits',
    supportSkills: ['soul_barrier'],
    enhanceVisual: 9,
    hasWings: true,
    description: '經典黑龍波與冰風暴清場專家，大範圍暗黑魔龍席捲刷怪點。',
  },
  {
    id: 'ai_fe_sylph',
    name: '智弓希爾芙',
    classId: 'fe',
    roleTag: '三光輔助・治/攻/防',
    signatureSkillId: 'triple_shot',
    supportSkills: ['elf_heal', 'elf_atk_buff', 'elf_def_buff'],
    enhanceVisual: 9,
    hasWings: true,
    description: '必帶輔助聖弓！定時為全隊施放治療之光、攻擊之光與防禦之光，並以多重箭支援火力。',
  },
  {
    id: 'ai_mg_kain',
    name: '魔劍凱恩',
    classId: 'mg',
    roleTag: '爆發輸出・玄月斬',
    signatureSkillId: 'power_slash',
    enhanceVisual: 11,
    hasWings: true,
    description: '魔武雙修暴力輸出，連續斬出紫色玄月劍氣橫掃前方敵群。',
  },
  {
    id: 'ai_dl_aurelius',
    name: '聖導奧瑞利',
    classId: 'dl',
    roleTag: '團隊指揮・星雲火鏈',
    signatureSkillId: 'fire_burst',
    supportSkills: ['dl_crit_cmd'],
    enhanceVisual: 11,
    hasWings: true,
    description: '統率戰場的王者，施放致命聖印提高暴擊並以星雲火鏈轟擊魔物。',
  },
  {
    id: 'ai_fe_lyra',
    name: '敏弓莉亞',
    classId: 'fe',
    roleTag: '遠程穿透・冰封箭',
    signatureSkillId: 'penetration',
    supportSkills: ['elf_heal'],
    enhanceVisual: 7,
    hasWings: true,
    description: '高攻速敏弓遊俠，擅長遠程穿透箭精準點殺，緊急時提供治療支援。',
  },
  {
    id: 'ai_dk_leon',
    name: '狂戰里昂',
    classId: 'dk',
    roleTag: '狂暴近戰・雷霆裂閃',
    signatureSkillId: 'rageful_blow',
    enhanceVisual: 7,
    hasWings: false,
    description: '剛猛狂戰士，擅長雷霆裂閃重擊群怪（與劍士同職業可測試同職搭配規則）。',
  },
];

export function getAiBlueprint(id: string): AiTeammateBlueprint | undefined {
  return AI_PARTY_ROSTER.find((b) => b.id === id);
}

export interface PartyExpBonusBreakdown {
  partySize: number; // 1..5
  distinctClassCount: number; // 1..5
  sizeBonusPct: number; // (partySize - 1) * 8 => 0..32%
  synergyBonusPct: number; // distinct class bonus => 0..32%
  totalBonusPct: number; // 0..64%
  multiplier: number; // 1.0..1.64
  synergyLabel: string;
  classesInParty: ClassId[];
}

const SYNERGY_TABLE: Record<number, { pct: number; label: string }> = {
  1: { pct: 0, label: '單一職業（無額外搭配加成）' },
  2: { pct: 6, label: '雙職業協同 (+6%)' },
  3: { pct: 14, label: '三職業經典鐵三角 (+14%)' },
  4: { pct: 22, label: '四職業全能小隊 (+22%)' },
  5: { pct: 32, label: '五職業奇蹟黃金陣容 (+32%)' },
};

/**
 * Calculates party EXP bonus based on:
 * 1) Total party size (1..5)
 * 2) Number of DISTINCT MU classes in the party (1..5)
 */
export function computePartyExpBonus(
  playerClassId: ClassId,
  members: ReadonlyArray<Pick<AiPartyMemberRecord, 'classId'>>
): PartyExpBonusBreakdown {
  const capped = members.slice(0, MAX_AI_TEAMMATES);
  const classesInParty: ClassId[] = [playerClassId, ...capped.map((m) => m.classId)];
  const partySize = classesInParty.length;
  const distinctClassCount = new Set(classesInParty).size;

  const sizeBonusPct = (partySize - 1) * 8;
  const syn = SYNERGY_TABLE[Math.min(5, Math.max(1, distinctClassCount))] ?? SYNERGY_TABLE[1];
  const synergyBonusPct = syn.pct;
  const totalBonusPct = sizeBonusPct + synergyBonusPct;

  return {
    partySize,
    distinctClassCount,
    sizeBonusPct,
    synergyBonusPct,
    totalBonusPct,
    multiplier: 1 + totalBonusPct / 100,
    synergyLabel: syn.label,
    classesInParty,
  };
}

export function recruitAiTeammate(
  phase4: Phase4ExtensionState,
  candidateId: string,
  playerLevel: number
): { ok: boolean; message: string } {
  const bp = getAiBlueprint(candidateId);
  if (!bp) return { ok: false, message: '找不到指定的本機 AI 隊友候選人。' };
  if (phase4.aiPartyMembers.some((m) => m.id === bp.id)) {
    return { ok: false, message: `${bp.name} 已在隊伍中！` };
  }
  if (phase4.aiPartyMembers.length >= MAX_AI_TEAMMATES) {
    return { ok: false, message: '5 人小隊已滿（最多招募 4 名本機 AI 隊友）！' };
  }
  phase4.aiPartyMembers.push({
    id: bp.id,
    name: bp.name,
    classId: bp.classId,
    level: Math.max(1, playerLevel),
    roleTag: bp.roleTag,
  });
  return {
    ok: true,
    message: `已招募【本機 AI 模擬隊友】${bp.name}（${CLASSES[bp.classId].names[0]}）加入小隊！`,
  };
}

export function dismissAiTeammate(
  phase4: Phase4ExtensionState,
  memberId: string
): { ok: boolean; message: string } {
  const idx = phase4.aiPartyMembers.findIndex((m) => m.id === memberId);
  if (idx === -1) return { ok: false, message: '該名隊友不在目前隊伍中。' };
  const [removed] = phase4.aiPartyMembers.splice(idx, 1);
  return { ok: true, message: `已請離本機 AI 隊友「${removed.name}」。` };
}

/**
 * One-click recruits the 4 remaining distinct classes not played by the hero
 * to immediately unlock the 5-person 5-distinct-class +64% EXP synergy!
 */
export function autoFillFiveClassParty(
  phase4: Phase4ExtensionState,
  playerClassId: ClassId,
  playerLevel: number
): { addedCount: number; message: string } {
  const usedClasses = new Set<ClassId>([
    playerClassId,
    ...phase4.aiPartyMembers.map((m) => m.classId),
  ]);
  let addedCount = 0;

  // Prefer primary core roster (first 5) for distinct classes
  for (const bp of AI_PARTY_ROSTER) {
    if (phase4.aiPartyMembers.length >= MAX_AI_TEAMMATES) break;
    if (usedClasses.has(bp.classId)) continue;
    if (phase4.aiPartyMembers.some((m) => m.id === bp.id)) continue;
    phase4.aiPartyMembers.push({
      id: bp.id,
      name: bp.name,
      classId: bp.classId,
      level: Math.max(1, playerLevel),
      roleTag: bp.roleTag,
    });
    usedClasses.add(bp.classId);
    addedCount += 1;
  }

  // If still slots remaining, fill from any unrecruited candidate
  for (const bp of AI_PARTY_ROSTER) {
    if (phase4.aiPartyMembers.length >= MAX_AI_TEAMMATES) break;
    if (phase4.aiPartyMembers.some((m) => m.id === bp.id)) continue;
    phase4.aiPartyMembers.push({
      id: bp.id,
      name: bp.name,
      classId: bp.classId,
      level: Math.max(1, playerLevel),
      roleTag: bp.roleTag,
    });
    addedCount += 1;
  }

  const bonus = computePartyExpBonus(playerClassId, phase4.aiPartyMembers);
  return {
    addedCount,
    message:
      addedCount > 0
        ? `已自動組建 ${bonus.partySize} 人小隊（${bonus.distinctClassCount} 職業，經驗加成 +${bonus.totalBonusPct}%）【本機模擬】`
        : '5 人小隊已滿員！',
  };
}

/** Live runtime entity for an AI Teammate fighting alongside the player in 3D */
export interface AiTeammateEntity {
  id: string;
  name: string;
  classId: ClassId;
  level: number;
  roleTag: string;
  signatureSkillId: string;
  supportSkills: string[];
  enhanceVisual: number;
  hasWings: boolean;
  x: number;
  y: number;
  facing: number;
  hp: number;
  maxHp: number;
  moving: boolean;
  animPhase: number;
  attackAnim: number;
  hitFlash: number;
  skillCd: number;
  buffCd: number;
  healCd: number;
  formationIndex: number;
}

export function syncAiTeammateEntities(
  existing: AiTeammateEntity[],
  records: AiPartyMemberRecord[],
  anchorX: number,
  anchorY: number,
  playerLevel: number,
  playerMaxHp: number
): AiTeammateEntity[] {
  const byId = new Map(existing.map((e) => [e.id, e]));
  const result: AiTeammateEntity[] = [];

  for (let i = 0; i < Math.min(MAX_AI_TEAMMATES, records.length); i++) {
    const rec = records[i];
    rec.level = Math.max(1, playerLevel);
    const bp = getAiBlueprint(rec.id) ?? AI_PARTY_ROSTER.find((b) => b.classId === rec.classId) ?? AI_PARTY_ROSTER[0];
    const prev = byId.get(rec.id);
    const angle = (i / Math.max(1, Math.min(MAX_AI_TEAMMATES, records.length))) * Math.PI * 2 + 0.6;
    const spawnX = anchorX + Math.cos(angle) * 68;
    const spawnY = anchorY + Math.sin(angle) * 68;
    const maxHp = Math.max(150, Math.round(playerMaxHp * (bp.classId === 'dk' ? 1.15 : 0.92)));

    if (prev) {
      prev.level = rec.level;
      prev.maxHp = maxHp;
      prev.hp = Math.min(maxHp, Math.max(prev.hp, Math.round(maxHp * 0.5)));
      prev.formationIndex = i;
      result.push(prev);
    } else {
      result.push({
        id: rec.id,
        name: rec.name,
        classId: rec.classId,
        level: rec.level,
        roleTag: rec.roleTag ?? bp.roleTag,
        signatureSkillId: bp.signatureSkillId,
        supportSkills: bp.supportSkills ? [...bp.supportSkills] : [],
        enhanceVisual: bp.enhanceVisual,
        hasWings: bp.hasWings,
        x: spawnX,
        y: spawnY,
        facing: Math.PI * 0.5,
        hp: maxHp,
        maxHp,
        moving: false,
        animPhase: i * 1.1,
        attackAnim: 0,
        hitFlash: 0,
        skillCd: 0.4 + i * 0.25,
        buffCd: 1.2 + i * 0.4,
        healCd: 0.8,
        formationIndex: i,
      });
    }
  }
  return result;
}
