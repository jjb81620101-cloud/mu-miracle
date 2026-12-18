import { getItemTemplate } from '../data/items';
import type {
  DailyQuestCategory,
  DailyQuestRecord,
  Phase3ExtensionState,
  PlayerSaveData,
} from '../types/game';
import { awardExperience } from './leveling';
import { addItemToInventory, createItemInstance } from './loot';

/** Returns local calendar date string YYYY-MM-DD (used for midnight auto-reset detection) */
export function getLocalDateKey(now: Date | number = Date.now()): string {
  const d = typeof now === 'number' ? new Date(now) : now;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Returns milliseconds remaining until the next local midnight (00:00:00) */
export function getMsUntilMidnight(now: Date | number = Date.now()): number {
  const d = typeof now === 'number' ? new Date(now) : new Date(now.getTime());
  const nextMidnight = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 0, 0, 0, 0);
  return Math.max(0, nextMidnight.getTime() - d.getTime());
}

/** Deterministic integer hash from date string so daily quest flavor varies cleanly each day */
function hashDateKey(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const KILL_VARIANTS = [
  { title: '討伐奇蹟魔物', desc: '於開放世界或副本擊殺任意怪物，維持大陸和平。' },
  { title: '清理野外刷怪點', desc: '前往各地圖刷怪點獵殺魔物，累積戰鬥歷練。' },
  { title: '勇者試煉・獵殺', desc: '展現職業流派火力，擊敗指定數量的魔物。' },
];

const EVENT_VARIANTS = [
  { title: '世界熱點清剿', desc: '擊殺 1 隻黃金怪／世界 BOSS，或完成 1 次血色城堡／惡魔廣場！' },
  { title: '限時活動挑戰', desc: '參與黃金入侵、世界 BOSS 或血色城堡／惡魔廣場並取得勝利。' },
];

const COLLECT_VARIANTS = [
  { title: '收集戰利品與寶藏', desc: '拾取怪物掉落的金幣、裝備、寶石或開啟昆頓寶盒。' },
  { title: '奇蹟尋寶任務', desc: '探索世界並收集指定數量的戰利品掉落物。' },
];

/**
 * Generates the 3 mandatory Daily Quest categories:
 * 1. 殺怪 (kill)
 * 2. 清活動 (event)
 * 3. 收集 (collect)
 */
export function generateDailyQuests(dateKey: string, playerLevel: number): DailyQuestRecord[] {
  const h = hashDateKey(dateKey);
  const lvScale = Math.max(1, Math.min(12, 1 + Math.floor(playerLevel / 35)));

  const killFlavor = KILL_VARIANTS[h % KILL_VARIANTS.length];
  const eventFlavor = EVENT_VARIANTS[(h >>> 3) % EVENT_VARIANTS.length];
  const collectFlavor = COLLECT_VARIANTS[(h >>> 6) % COLLECT_VARIANTS.length];

  const killTarget = 12 + (h % 2) * 4; // 12 or 16
  const collectTarget = 5 + ((h >>> 2) % 2) * 3; // 5 or 8

  return [
    {
      id: `dq_kill_${dateKey}`,
      category: 'kill',
      title: killFlavor.title,
      description: `${killFlavor.desc}（目標：擊殺 ${killTarget} 隻怪物）`,
      target: killTarget,
      progress: 0,
      claimed: false,
      rewardExp: 1800 * lvScale,
      rewardZen: 8500 * lvScale,
      rewardItemId: 'jewel_bless',
      rewardItemQty: 2,
    },
    {
      id: `dq_event_${dateKey}`,
      category: 'event',
      title: eventFlavor.title,
      description: `${eventFlavor.desc}（目標：完成 1 次世界熱點或副本活動）`,
      target: 1,
      progress: 0,
      claimed: false,
      rewardExp: 3200 * lvScale,
      rewardZen: 15000 * lvScale,
      rewardItemId: h % 2 === 0 ? 'ticket_blood_castle' : 'ticket_devil_square',
      rewardItemQty: 1,
    },
    {
      id: `dq_collect_${dateKey}`,
      category: 'collect',
      title: collectFlavor.title,
      description: `${collectFlavor.desc}（目標：拾取 ${collectTarget} 次掉落戰利品）`,
      target: collectTarget,
      progress: 0,
      claimed: false,
      rewardExp: 1600 * lvScale,
      rewardZen: 9000 * lvScale,
      rewardItemId: 'jewel_soul',
      rewardItemQty: 2,
    },
  ];
}

export interface DailyResetCheckResult {
  didReset: boolean;
  dateKey: string;
  quests: DailyQuestRecord[];
}

/**
 * Ensures Daily Quests are generated and automatically resets them whenever
 * the local calendar date crosses midnight (00:00).
 */
export function ensureDailyQuestsCurrent(
  phase3: Phase3ExtensionState,
  playerLevel: number,
  now: Date | number = Date.now()
): DailyResetCheckResult {
  const today = getLocalDateKey(now);
  const nowMs = typeof now === 'number' ? now : now.getTime();
  const hasAllCategories =
    Array.isArray(phase3.dailyQuests) &&
    phase3.dailyQuests.length === 3 &&
    phase3.dailyQuests.some((q) => q.category === 'kill') &&
    phase3.dailyQuests.some((q) => q.category === 'event') &&
    phase3.dailyQuests.some((q) => q.category === 'collect');

  if (phase3.dailyQuestsDate !== today || !hasAllCategories) {
    const fresh = generateDailyQuests(today, playerLevel);
    phase3.dailyQuestsDate = today;
    phase3.dailyLastResetAt = nowMs;
    phase3.dailyQuests = fresh;
    phase3.dailyQuestProgress = {};
    for (const q of fresh) {
      phase3.dailyQuestProgress[q.id] = 0;
    }
    return { didReset: true, dateKey: today, quests: fresh };
  }

  return { didReset: false, dateKey: today, quests: phase3.dailyQuests! };
}

/**
 * Increments progress for all unclaimed daily quests matching `category`.
 * Returns list of quests that just reached completion on this update.
 */
export function recordDailyQuestProgress(
  phase3: Phase3ExtensionState,
  category: DailyQuestCategory,
  amount: number = 1,
  playerLevel: number = 1,
  now: Date | number = Date.now()
): DailyQuestRecord[] {
  ensureDailyQuestsCurrent(phase3, playerLevel, now);
  const completedNow: DailyQuestRecord[] = [];
  const quests = phase3.dailyQuests ?? [];
  for (const q of quests) {
    if (q.category !== category || q.claimed) continue;
    const prev = q.progress;
    q.progress = Math.min(q.target, q.progress + Math.max(1, amount));
    phase3.dailyQuestProgress[q.id] = q.progress;
    if (prev < q.target && q.progress >= q.target) {
      completedNow.push(q);
    }
  }
  return completedNow;
}

export interface ClaimDailyResult {
  ok: boolean;
  message: string;
  levelsGained: number;
}

export function claimDailyQuestReward(
  player: PlayerSaveData,
  phase3: Phase3ExtensionState,
  questId: string,
  now: Date | number = Date.now()
): ClaimDailyResult {
  ensureDailyQuestsCurrent(phase3, player.level, now);
  const q = (phase3.dailyQuests ?? []).find((item) => item.id === questId);
  if (!q) return { ok: false, message: '找不到該每日任務。', levelsGained: 0 };
  if (q.claimed) return { ok: false, message: '此任務獎勵已領取過！', levelsGained: 0 };
  if (q.progress < q.target) {
    return {
      ok: false,
      message: `任務進度尚未完成（${q.progress}/${q.target}）。`,
      levelsGained: 0,
    };
  }

  if (q.rewardItemId) {
    const rewardItem = createItemInstance(q.rewardItemId, { quantity: q.rewardItemQty ?? 1 });
    if (!addItemToInventory(player, rewardItem)) {
      return { ok: false, message: '背包已滿，請先整理背包再領取獎勵！', levelsGained: 0 };
    }
  }

  q.claimed = true;
  player.zen += q.rewardZen;
  const lv = awardExperience(player, q.rewardExp);
  const itemText = q.rewardItemId
    ? `、${getItemTemplate(q.rewardItemId).name} ×${q.rewardItemQty ?? 1}`
    : '';

  return {
    ok: true,
    levelsGained: lv.levelsGained,
    message: `🎉 領取每日任務【${q.title}】獎勵：+${q.rewardExp.toLocaleString()} EXP、+${q.rewardZen.toLocaleString()} Zen${itemText}！`,
  };
}

export function countClaimableDailyQuests(phase3: Phase3ExtensionState): number {
  return (phase3.dailyQuests ?? []).filter((q) => !q.claimed && q.progress >= q.target).length;
}
