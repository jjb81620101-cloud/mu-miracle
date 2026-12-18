import { getItemTemplate } from '../data/items';
import { getSkillDef, SKILLS } from '../data/skills';
import type { ItemInstance, PlayerSaveData, SkillDef } from '../types/game';

export interface SkillBookCheck {
  canLearn: boolean;
  alreadyLearned: boolean;
  skill: SkillDef | null;
  reason?: string;
}

export interface SkillBookLearnResult {
  ok: boolean;
  skillId?: string;
  skillName?: string;
  autoSlotted?: boolean;
  message: string;
}

export function isSkillLearned(player: PlayerSaveData, skillId: string): boolean {
  if (skillId === 'basic_attack') return true;
  const def = SKILLS[skillId];
  if (!def) return false;
  if (def.isWeaponSkill) return true;
  return player.learnedSkills.includes(skillId);
}

/**
 * Checks whether the player can learn a dropped skill book from inventory.
 * Requirement simplified strictly to Class + Level (+ JobTier if 2nd-job ultimate), per MU開發要件報告.
 */
export function checkSkillBookLearn(player: PlayerSaveData, item: ItemInstance): SkillBookCheck {
  const tpl = getItemTemplate(item.templateId);
  if (tpl.category !== 'skillbook' || !tpl.teachesSkillId) {
    return { canLearn: false, alreadyLearned: false, skill: null, reason: '非技能書物品' };
  }
  const skill = getSkillDef(tpl.teachesSkillId);
  if (!skill.classes.includes(player.classId)) {
    return { canLearn: false, alreadyLearned: false, skill, reason: '非本職業可用技能書' };
  }
  if (player.learnedSkills.includes(skill.id)) {
    return { canLearn: false, alreadyLearned: true, skill, reason: `已習得「${skill.name}」` };
  }
  if (player.level < skill.reqLevel) {
    return {
      canLearn: false,
      alreadyLearned: false,
      skill,
      reason: `等級不足（需達 Lv.${skill.reqLevel}，目前 Lv.${player.level}）`,
    };
  }
  if (skill.reqJobTier && player.jobTier < skill.reqJobTier) {
    return {
      canLearn: false,
      alreadyLearned: false,
      skill,
      reason: `需先完成二轉轉職（冰風谷祭司賽維娜）`,
    };
  }
  return { canLearn: true, alreadyLearned: false, skill };
}

/**
 * Consumes 1 skill book from bag and permanently unlocks the skill for this character.
 * Automatically equips into an open skill bar slot (up to 5) when space is available.
 */
export function learnSkillBookFromInventory(
  player: PlayerSaveData,
  itemUid: string
): SkillBookLearnResult {
  const idx = player.inventory.findIndex((i) => i.uid === itemUid);
  if (idx === -1) {
    return { ok: false, message: '背包中找不到該技能書。' };
  }
  const item = player.inventory[idx];
  const check = checkSkillBookLearn(player, item);
  if (!check.canLearn || !check.skill) {
    return { ok: false, message: check.reason ?? '無法學習此技能書。' };
  }

  item.quantity -= 1;
  if (item.quantity <= 0) {
    player.inventory.splice(idx, 1);
  }

  player.learnedSkills.push(check.skill.id);

  let autoSlotted = false;
  if (!player.skillBar.includes(check.skill.id) && player.skillBar.length < 5) {
    player.skillBar.push(check.skill.id);
    autoSlotted = true;
  }

  return {
    ok: true,
    skillId: check.skill.id,
    skillName: check.skill.name,
    autoSlotted,
    message: `📖 成功習得技能【${check.skill.name}】！${autoSlotted ? '（已自動配置至技能列）' : '（可在角色技能頁配置至快捷列）'}`,
  };
}

export function getClassSkills(player: PlayerSaveData): SkillDef[] {
  return Object.values(SKILLS).filter(
    (s) => !s.isWeaponSkill && s.id !== 'basic_attack' && s.classes.includes(player.classId)
  );
}

export function toggleSkillInBar(player: PlayerSaveData, skillId: string): { ok: boolean; message: string } {
  if (!isSkillLearned(player, skillId)) {
    return { ok: false, message: '尚未學習此技能！' };
  }
  const existingIdx = player.skillBar.indexOf(skillId);
  if (existingIdx !== -1) {
    if (player.skillBar.length <= 1) {
      return { ok: false, message: '技能列至少保留 1 個技能。' };
    }
    player.skillBar.splice(existingIdx, 1);
    return { ok: true, message: `已將「${getSkillDef(skillId).name}」移出快捷列。` };
  }
  if (player.skillBar.length >= 5) {
    player.skillBar[4] = skillId;
  } else {
    player.skillBar.push(skillId);
  }
  return { ok: true, message: `已將「${getSkillDef(skillId).name}」配置至快捷列！` };
}
