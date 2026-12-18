import { CLASSES, getClassDisplayName } from '../data/classes';
import type { PlayerSaveData } from '../types/game';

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
  summary: string;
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
      summary: `已完成三轉大師「${getClassDisplayName(player.classId, 2)}」，大師技能樹將於後續擴充開放！`,
    };
  }

  // Eligible for 2nd job (DK / DW / FE only)
  if (player.jobTier === 0 && cls.hasSecondJob) {
    const targetName = cls.names[1];
    if (player.classChange.questStage === 'job2_active') {
      const done = player.classChange.tokenCount >= player.classChange.requiredTokens;
      return {
        canAccept: false,
        canComplete: done && player.level >= JOB2_REQ_LEVEL,
        targetTier: 1,
        targetName,
        reqLevel: JOB2_REQ_LEVEL,
        summary: done
          ? `已集齊 ${player.classChange.tokenCount}/${player.classChange.requiredTokens} 份「帝王之書殘頁」，可立即完成二轉「${targetName}」！`
          : `二轉任務進行中：擊敗 Lv.25 以上怪物收集「帝王之書殘頁」（${player.classChange.tokenCount}/${player.classChange.requiredTokens}）。`,
      };
    }
    return {
      canAccept: player.level >= JOB2_REQ_LEVEL,
      canComplete: false,
      targetTier: 1,
      targetName,
      reqLevel: JOB2_REQ_LEVEL,
      summary:
        player.level >= JOB2_REQ_LEVEL
          ? `已達 Lv.${JOB2_REQ_LEVEL}，可在冰風谷祭司賽維娜接取二轉「${targetName}」任務！`
          : `二轉「${targetName}」需要等級 Lv.${JOB2_REQ_LEVEL}（目前 Lv.${player.level}）。`,
    };
  }

  // Eligible for 3rd Master (DK/DW/FE after job2, or MG/DL directly from job0)
  const targetName = cls.names[2];
  if (player.classChange.questStage === 'job3_active') {
    const done = player.classChange.tokenCount >= player.classChange.requiredTokens;
    return {
      canAccept: false,
      canComplete: done && player.level >= JOB3_REQ_LEVEL,
      targetTier: 2,
      targetName,
      reqLevel: JOB3_REQ_LEVEL,
      summary: done
        ? `已集齊 ${player.classChange.tokenCount}/${player.classChange.requiredTokens} 顆「天魔神魂結晶」，可立即晉升三轉大師「${targetName}」！`
        : `三轉大師任務進行中：擊敗 Lv.80 以上怪物收集「天魔神魂結晶」（${player.classChange.tokenCount}/${player.classChange.requiredTokens}）。`,
    };
  }

  return {
    canAccept: player.level >= JOB3_REQ_LEVEL,
    canComplete: false,
    targetTier: 2,
    targetName,
    reqLevel: JOB3_REQ_LEVEL,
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
    player.classChange = {
      questStage: 'job2_active',
      tokenCount: 0,
      requiredTokens: JOB2_REQUIRED_TOKENS,
    };
    return { ok: true, message: `已接取二轉任務：收集 ${JOB2_REQUIRED_TOKENS} 份「帝王之書殘頁」！` };
  }
  player.classChange = {
    questStage: 'job3_active',
    tokenCount: 0,
    requiredTokens: JOB3_REQUIRED_TOKENS,
  };
  return { ok: true, message: `已接取三轉大師任務：收集 ${JOB3_REQUIRED_TOKENS} 顆「天魔神魂結晶」！` };
}

export function recordQuestTokenCollected(player: PlayerSaveData, tokenTemplateId: string): boolean {
  if (tokenTemplateId === 'token_job2' && player.classChange.questStage === 'job2_active') {
    player.classChange.tokenCount = Math.min(
      player.classChange.requiredTokens,
      player.classChange.tokenCount + 1
    );
    return true;
  }
  if (tokenTemplateId === 'token_job3' && player.classChange.questStage === 'job3_active') {
    player.classChange.tokenCount = Math.min(
      player.classChange.requiredTokens,
      player.classChange.tokenCount + 1
    );
    return true;
  }
  return false;
}

export function completeClassChangeQuest(player: PlayerSaveData): { ok: boolean; message: string } {
  const status = getClassChangeStatus(player);
  if (!status.canComplete || !status.targetTier || !status.targetName) {
    return { ok: false, message: status.summary };
  }

  // Consume quest token items from bag if present
  const tokenId = status.targetTier === 1 ? 'token_job2' : 'token_job3';
  player.inventory = player.inventory.filter((it) => it.templateId !== tokenId);

  if (status.targetTier === 1) {
    player.jobTier = 1;
    player.freeStatPoints += 20;
    player.classChange = { questStage: 'job2_done', tokenCount: 0, requiredTokens: 0 };
    return {
      ok: true,
      message: `恭喜二轉成功！晉升為「${status.targetName}」，獲得 20 點額外屬性點！`,
    };
  }

  player.jobTier = 2;
  player.freeStatPoints += 40;
  player.masterLevel = Math.max(1, player.masterLevel);
  player.masterPoints += 1;
  player.classChange = { questStage: 'job3_done', tokenCount: 0, requiredTokens: 0 };
  return {
    ok: true,
    message: `恭喜三轉大師成功！晉升為「${status.targetName}」，解鎖大師等級並獲贈 40 屬性點！`,
  };
}
