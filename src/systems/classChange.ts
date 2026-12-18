import { CLASSES, getClassDisplayName } from '../data/classes';
import { getItemTemplate } from '../data/items';
import type { PlayerSaveData } from '../types/game';
import { addItemToInventory, createItemInstance } from './loot';

export const JOB2_REQ_LEVEL = 150;
export const JOB3_REQ_LEVEL = 400;
export const JOB2_REQUIRED_TOKENS = 3;
export const JOB3_REQUIRED_TOKENS = 5;

export interface ClassChangeStatus {
  canAccept: boolean;
  canComplete: boolean;
  targetTier: 1 | 2 | null;
  targetName: string | null;
  reqLevel: number;
  tokensHave: number;
  tokensRequired: number;
  summary: string;
}

export function countTokensInBag(player: PlayerSaveData, tokenId: 'token_job2' | 'token_job3'): number {
  let qty = 0;
  for (const it of player.inventory) {
    if (it.templateId === tokenId) qty += it.quantity;
  }
  return qty;
}

export function getClassChangeStatus(player: PlayerSaveData): ClassChangeStatus {
  const cls = CLASSES[player.classId];

  // Already 3rd Master
  if (player.jobTier >= 2) {
    return {
      canAccept: false,
      canComplete: false,
      targetTier: null,
      targetName: null,
      reqLevel: JOB3_REQ_LEVEL,
      tokensHave: 0,
      tokensRequired: 0,
      summary: `已完成三轉大師「${getClassDisplayName(player.classId, 2)}」！可於下方分配三分支大師天賦（剩餘大師點：${player.masterPoints}）。`,
    };
  }

  // Eligible for 2nd job (DK / DW / FE only)
  if (player.jobTier === 0 && cls.hasSecondJob) {
    const targetName = cls.names[1];
    const bagTokens = countTokensInBag(player, 'token_job2');
    const tokensHave = Math.max(player.classChange.tokenCount, bagTokens);
    if (player.classChange.questStage === 'job2_active' || (player.level >= JOB2_REQ_LEVEL && bagTokens > 0)) {
      const reqCount = player.classChange.requiredTokens || JOB2_REQUIRED_TOKENS;
      const done = tokensHave >= reqCount;
      return {
        canAccept: player.classChange.questStage !== 'job2_active' && !done && player.level >= JOB2_REQ_LEVEL,
        canComplete: done && player.level >= JOB2_REQ_LEVEL,
        targetTier: 1,
        targetName,
        reqLevel: JOB2_REQ_LEVEL,
        tokensHave: Math.min(reqCount, tokensHave),
        tokensRequired: reqCount,
        summary: done
          ? `已集齊 ${Math.min(reqCount, tokensHave)}/${reqCount} 份「帝王之書殘頁」，可立即於祭司賽維娜完成二轉「${targetName}」！`
          : `二轉任務進行中：擊敗 Lv.25 以上怪物（地下城／冰風谷／亞特蘭蒂斯）收集「帝王之書殘頁」（${tokensHave}/${reqCount}）。`,
      };
    }
    return {
      canAccept: player.level >= JOB2_REQ_LEVEL,
      canComplete: false,
      targetTier: 1,
      targetName,
      reqLevel: JOB2_REQ_LEVEL,
      tokensHave: 0,
      tokensRequired: JOB2_REQUIRED_TOKENS,
      summary:
        player.level >= JOB2_REQ_LEVEL
          ? `已達 Lv.${JOB2_REQ_LEVEL}，可在冰風谷祭司賽維娜接取二轉「${targetName}」任務！`
          : `二轉「${targetName}」需要等級 Lv.${JOB2_REQ_LEVEL}（目前 Lv.${player.level}）。`,
    };
  }

  // Eligible for 3rd Master (DK/DW/FE after job2, or MG/DL directly from job0)
  const targetName = cls.names[2];
  const bagTokens3 = countTokensInBag(player, 'token_job3');
  const tokensHave3 = Math.max(player.classChange.tokenCount, bagTokens3);
  if (player.classChange.questStage === 'job3_active' || (player.level >= JOB3_REQ_LEVEL && bagTokens3 > 0)) {
    const reqCount = player.classChange.requiredTokens || JOB3_REQUIRED_TOKENS;
    const done = tokensHave3 >= reqCount;
    return {
      canAccept: player.classChange.questStage !== 'job3_active' && !done && player.level >= JOB3_REQ_LEVEL,
      canComplete: done && player.level >= JOB3_REQ_LEVEL,
      targetTier: 2,
      targetName,
      reqLevel: JOB3_REQ_LEVEL,
      tokensHave: Math.min(reqCount, tokensHave3),
      tokensRequired: reqCount,
      summary: done
        ? `已集齊 ${Math.min(reqCount, tokensHave3)}/${reqCount} 顆「天魔神魂結晶」，可立即晉升三轉大師「${targetName}」！`
        : `三轉大師任務進行中：擊敗 Lv.80 以上怪物（失落之塔／天空之城）收集「天魔神魂結晶」（${tokensHave3}/${reqCount}）。`,
    };
  }

  return {
    canAccept: player.level >= JOB3_REQ_LEVEL,
    canComplete: false,
    targetTier: 2,
    targetName,
    reqLevel: JOB3_REQ_LEVEL,
    tokensHave: 0,
    tokensRequired: JOB3_REQUIRED_TOKENS,
    summary:
      player.level >= JOB3_REQ_LEVEL
        ? `已達 Lv.${JOB3_REQ_LEVEL}，可在冰風谷祭司賽維娜接取三轉大師「${targetName}」任務！`
        : `${cls.hasSecondJob ? '三轉大師' : '無二轉直衝三轉大師'}「${targetName}」需要 Lv.${JOB3_REQ_LEVEL}（目前 Lv.${player.level}）。`,
  };
}

export function acceptClassChangeQuest(player: PlayerSaveData): { ok: boolean; message: string } {
  const status = getClassChangeStatus(player);
  if (!status.canAccept || !status.targetTier) {
    return { ok: false, message: status.summary };
  }
  if (status.targetTier === 1) {
    const existing = countTokensInBag(player, 'token_job2');
    player.classChange = {
      questStage: 'job2_active',
      tokenCount: Math.min(JOB2_REQUIRED_TOKENS, existing),
      requiredTokens: JOB2_REQUIRED_TOKENS,
    };
    return { ok: true, message: `已接取二轉任務：收集 ${JOB2_REQUIRED_TOKENS} 份「帝王之書殘頁」！` };
  }
  const existing3 = countTokensInBag(player, 'token_job3');
  player.classChange = {
    questStage: 'job3_active',
    tokenCount: Math.min(JOB3_REQUIRED_TOKENS, existing3),
    requiredTokens: JOB3_REQUIRED_TOKENS,
  };
  return { ok: true, message: `已接取三轉大師任務：收集 ${JOB3_REQUIRED_TOKENS} 顆「天魔神魂結晶」！` };
}

export function recordQuestTokenCollected(player: PlayerSaveData, tokenTemplateId: string): boolean {
  if (tokenTemplateId === 'token_job2') {
    const cls = CLASSES[player.classId];
    if (player.classChange.questStage === 'job2_active' || (player.level >= JOB2_REQ_LEVEL && player.jobTier === 0 && cls.hasSecondJob)) {
      if (player.classChange.questStage !== 'job2_active') {
        player.classChange = {
          questStage: 'job2_active',
          tokenCount: 0,
          requiredTokens: JOB2_REQUIRED_TOKENS,
        };
      }
      player.classChange.tokenCount = Math.min(
        player.classChange.requiredTokens,
        player.classChange.tokenCount + 1
      );
      return true;
    }
  }
  if (tokenTemplateId === 'token_job3') {
    if (player.classChange.questStage === 'job3_active' || (player.level >= JOB3_REQ_LEVEL && player.jobTier < 2)) {
      if (player.classChange.questStage !== 'job3_active') {
        player.classChange = {
          questStage: 'job3_active',
          tokenCount: 0,
          requiredTokens: JOB3_REQUIRED_TOKENS,
        };
      }
      player.classChange.tokenCount = Math.min(
        player.classChange.requiredTokens,
        player.classChange.tokenCount + 1
      );
      return true;
    }
  }
  return false;
}

export function completeClassChangeQuest(player: PlayerSaveData): { ok: boolean; message: string } {
  const status = getClassChangeStatus(player);
  if (!status.canComplete || !status.targetTier || !status.targetName) {
    return { ok: false, message: status.summary };
  }

  const cls = CLASSES[player.classId];
  const tokenId = status.targetTier === 1 ? 'token_job2' : 'token_job3';
  player.inventory = player.inventory.filter((it) => it.templateId !== tokenId);

  if (status.targetTier === 1) {
    player.jobTier = 1;
    player.freeStatPoints += 20;
    player.classChange = { questStage: 'job2_done', tokenCount: 0, requiredTokens: 0 };

    let bookMsg = '';
    if (cls.job2SkillBookId) {
      const bookTpl = getItemTemplate(cls.job2SkillBookId);
      addItemToInventory(player, createItemInstance(cls.job2SkillBookId));
      bookMsg = `並贈送二轉奧義書【${bookTpl.name}】！`;
    }

    return {
      ok: true,
      message: `✨ 恭喜二轉成功！晉升為「${status.targetName}」，獲得 20 點屬性點${bookMsg}`,
    };
  }

  player.jobTier = 2;
  player.freeStatPoints += 40;
  player.masterLevel = Math.max(1, player.masterLevel);
  player.masterPoints += 5;
  if (!player.masterBranches) {
    player.masterBranches = { defense: 0, skill: 0, attack: 0 };
  }
  player.classChange = { questStage: 'job3_done', tokenCount: 0, requiredTokens: 0 };
  return {
    ok: true,
    message: `👑 恭喜三轉大師成功！晉升為「${status.targetName}」，解鎖三分支大師技能樹並獲贈 40 屬性點與 5 大師點！`,
  };
}

export function allocateMasterBranch(
  player: PlayerSaveData,
  branch: 'defense' | 'skill' | 'attack'
): boolean {
  if (player.jobTier < 2 || player.masterPoints <= 0) return false;
  if (!player.masterBranches) {
    player.masterBranches = { defense: 0, skill: 0, attack: 0 };
  }
  player.masterBranches[branch] += 1;
  player.masterPoints -= 1;
  return true;
}
