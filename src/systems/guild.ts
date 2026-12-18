import type {
  ClassId,
  GuildMemberRecord,
  GuildQuestKind,
  GuildQuestRecord,
  GuildState,
  Phase4ExtensionState,
  PlayerSaveData,
} from '../types/game';
import { getLocalDateKey } from './dailyQuests';
import { addItemToInventory, createItemInstance } from './loot';

export const MAX_GUILD_LEVEL = 10;
export const GUILD_DONATE_ZEN_COST = 2000;
export const GUILD_DONATE_CONTRIBUTION = 35;
export const GUILD_DONATE_EXP = 55;

export const CASTLE_SIEGE_SKIP_NOTICE =
  '依開發要件報告規範：羅蘭攻城戰（Castle Siege）為真人大型公會戰，單人網頁版略過真版，保留公會等級養成、本機模擬成員互動與每日／每週公會任務。';

export interface PresetGuildDef {
  id: string;
  name: string;
  motto: string;
  baseLevel: number;
  members: Array<{
    id: string;
    name: string;
    classId: ClassId;
    levelOffset: number;
    rank: GuildMemberRecord['rank'];
    status: string;
    weeklyContribution: number;
  }>;
}

export const SIMULATED_GUILD_PRESETS: PresetGuildDef[] = [
  {
    id: 'guild_miracle_knights',
    name: '奇蹟聖殿騎士團',
    motto: '守護勇者大陸榮耀，五職同心共戰昆頓！【本機模擬公會】',
    baseLevel: 3,
    members: [
      { id: 'gm_valen', name: '聖騎瓦倫', classId: 'dk', levelOffset: 12, rank: '會長', status: '勇者大陸掛機中 [本機模擬]', weeklyContribution: 480 },
      { id: 'gm_aria', name: '冰霜艾莉亞', classId: 'dw', levelOffset: 8, rank: '副會長', status: '失落之塔刷寶中 [本機模擬]', weeklyContribution: 390 },
      { id: 'gm_elena', name: '智弓艾蓮娜', classId: 'fe', levelOffset: 6, rank: '戰團長', status: '冰風谷支援中 [本機模擬]', weeklyContribution: 340 },
      { id: 'gm_dante', name: '魔劍但丁', classId: 'mg', levelOffset: 9, rank: '精銳成員', status: '亞特蘭蒂斯探索中 [本機模擬]', weeklyContribution: 275 },
      { id: 'gm_sol', name: '聖導索爾', classId: 'dl', levelOffset: 10, rank: '精銳成員', status: '血色城堡備戰中 [本機模擬]', weeklyContribution: 310 },
    ],
  },
  {
    id: 'guild_crimson_rose',
    name: '血色薔薇聯盟',
    motto: '血色城堡速通、混沌城堡制霸！【本機模擬公會】',
    baseLevel: 2,
    members: [
      { id: 'cr_rose', name: '緋紅蘿絲', classId: 'fe', levelOffset: 14, rank: '會長', status: '天空之城飛行中 [本機模擬]', weeklyContribution: 520 },
      { id: 'cr_nero', name: '暗夜尼祿', classId: 'mg', levelOffset: 10, rank: '副會長', status: '混沌城堡備戰 [本機模擬]', weeklyContribution: 360 },
      { id: 'cr_garen', name: '鐵壁加倫', classId: 'dk', levelOffset: 5, rank: '戰團長', status: '地下城討伐中 [本機模擬]', weeklyContribution: 295 },
      { id: 'cr_vex', name: '星辰維克斯', classId: 'dw', levelOffset: 7, rank: '精銳成員', status: '惡魔廣場熱身 [本機模擬]', weeklyContribution: 250 },
    ],
  },
  {
    id: 'guild_icarus_wardens',
    name: '天空之城守護者',
    motto: '追尋三代神翼與卓越神器！【本機模擬公會】',
    baseLevel: 4,
    members: [
      { id: 'iw_zephyr', name: '天翼西風', classId: 'dl', levelOffset: 16, rank: '會長', status: '天空之城巡弋中 [本機模擬]', weeklyContribution: 610 },
      { id: 'iw_seraph', name: '光羽瑟拉芬', classId: 'fe', levelOffset: 11, rank: '副會長', status: '瑪雅合成爐鍛造中 [本機模擬]', weeklyContribution: 430 },
      { id: 'iw_drake', name: '龍騎德雷克', classId: 'dk', levelOffset: 8, rank: '戰團長', status: '黃金怪獵殺中 [本機模擬]', weeklyContribution: 380 },
      { id: 'iw_luna', name: '月影露娜', classId: 'dw', levelOffset: 9, rank: '精銳成員', status: '幻影寺院組隊中 [本機模擬]', weeklyContribution: 315 },
    ],
  },
];

export function getLocalWeekKey(now: number = Date.now()): string {
  const d = new Date(now);
  const startOfYear = new Date(d.getFullYear(), 0, 1);
  const days = Math.floor((d.getTime() - startOfYear.getTime()) / 86400000);
  const weekNum = Math.ceil((days + startOfYear.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${String(weekNum).padStart(2, '0')}`;
}

export function guildExpRequiredForLevel(level: number): number {
  const lv = Math.max(1, Math.min(MAX_GUILD_LEVEL, Math.floor(level)));
  return 120 + (lv - 1) * 90;
}

export function getGuildLevelBonus(guild: GuildState | null | undefined): {
  expBonusPct: number;
  zenBonusPct: number;
  summary: string;
} {
  if (!guild) {
    return { expBonusPct: 0, zenBonusPct: 0, summary: '尚未加入公會' };
  }
  const expBonusPct = Math.min(15, guild.level * 1.5);
  const zenBonusPct = Math.min(25, guild.level * 2.5);
  return {
    expBonusPct,
    zenBonusPct,
    summary: `公會 Lv.${guild.level} 加成：打怪經驗 +${expBonusPct}% ｜ 金幣掉落 +${zenBonusPct}%`,
  };
}

export function generateDailyGuildQuests(dateKey: string): GuildQuestRecord[] {
  return [
    {
      id: `gq_daily_kill_${dateKey}`,
      period: 'daily',
      kind: 'kill',
      title: '每日公會討伐令',
      description: '與本機模擬公會戰友共同清剿 15 隻魔物。',
      target: 15,
      progress: 0,
      claimed: false,
      rewardContribution: 40,
      rewardGuildExp: 65,
      rewardZen: 3500,
      rewardItemId: 'jewel_bless',
      rewardItemQty: 1,
    },
    {
      id: `gq_daily_donate_${dateKey}`,
      period: 'daily',
      kind: 'donate',
      title: '每日公會金庫捐獻',
      description: '於公會頁面捐獻金幣 1 次，壯大公會建設。',
      target: 1,
      progress: 0,
      claimed: false,
      rewardContribution: 35,
      rewardGuildExp: 55,
      rewardZen: 2500,
      rewardItemId: 'jewel_soul',
      rewardItemQty: 1,
    },
  ];
}

export function generateWeeklyGuildQuests(weekKey: string): GuildQuestRecord[] {
  return [
    {
      id: `gq_weekly_arena_${weekKey}`,
      period: 'weekly',
      kind: 'arena',
      title: '每週競技榮耀挑戰',
      description: '完成 2 場混沌城堡或幻影寺院本機模擬競技活動。',
      target: 2,
      progress: 0,
      claimed: false,
      rewardContribution: 120,
      rewardGuildExp: 180,
      rewardZen: 12000,
      rewardItemId: 'box_kundun_2',
      rewardItemQty: 1,
    },
    {
      id: `gq_weekly_kill_${weekKey}`,
      period: 'weekly',
      kind: 'kill',
      title: '每週公會遠征軍',
      description: '本週累積消滅 80 隻任意地圖魔物。',
      target: 80,
      progress: 0,
      claimed: false,
      rewardContribution: 150,
      rewardGuildExp: 220,
      rewardZen: 16000,
      rewardItemId: 'jewel_creation',
      rewardItemQty: 1,
    },
  ];
}

export function ensureGuildQuestsCurrent(guild: GuildState, now: number = Date.now()): boolean {
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);
  let changed = false;

  if (!Array.isArray(guild.quests)) guild.quests = [];

  if (guild.dailyQuestsDate !== today) {
    guild.dailyQuestsDate = today;
    guild.quests = [
      ...generateDailyGuildQuests(today),
      ...guild.quests.filter((q) => q.period === 'weekly'),
    ];
    changed = true;
  }

  if (guild.weeklyQuestsKey !== weekKey) {
    guild.weeklyQuestsKey = weekKey;
    guild.quests = [
      ...guild.quests.filter((q) => q.period === 'daily'),
      ...generateWeeklyGuildQuests(weekKey),
    ];
    changed = true;
  }

  return changed;
}

export function createPlayerGuild(
  phase4: Phase4ExtensionState,
  player: PlayerSaveData,
  guildName: string,
  motto = '本機單人專屬榮耀公會，勇闖奇蹟大陸！',
  now: number = Date.now()
): { ok: boolean; message: string } {
  const cleanName = guildName.trim();
  if (cleanName.length < 2 || cleanName.length > 14) {
    return { ok: false, message: '公會名稱需為 2～14 個字元！' };
  }
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);
  const baseLv = Math.max(1, player.level);

  const members: GuildMemberRecord[] = [
    {
      id: 'player_self',
      name: player.name,
      classId: player.classId,
      level: baseLv,
      rank: '會長',
      status: '線上・公會創始會長',
      weeklyContribution: phase4.guildContribution || 0,
      isPlayer: true,
      isSimulated: false,
    },
    {
      id: 'sim_gm_1',
      name: '副會長亞瑟 [本機模擬]',
      classId: 'dk',
      level: baseLv + 4,
      rank: '副會長',
      status: '勇者大陸巡邏中 [本機模擬]',
      weeklyContribution: 220,
      isPlayer: false,
      isSimulated: true,
    },
    {
      id: 'sim_gm_2',
      name: '星導梅林 [本機模擬]',
      classId: 'dw',
      level: baseLv + 3,
      rank: '戰團長',
      status: '失落之塔刷怪中 [本機模擬]',
      weeklyContribution: 195,
      isPlayer: false,
      isSimulated: true,
    },
    {
      id: 'sim_gm_3',
      name: '聖弓希爾芙 [本機模擬]',
      classId: 'fe',
      level: baseLv + 2,
      rank: '精銳成員',
      status: '冰風谷聖殿祈福 [本機模擬]',
      weeklyContribution: 170,
      isPlayer: false,
      isSimulated: true,
    },
    {
      id: 'sim_gm_4',
      name: '魔劍凱恩 [本機模擬]',
      classId: 'mg',
      level: baseLv + 5,
      rank: '精銳成員',
      status: '亞特蘭蒂斯潛行中 [本機模擬]',
      weeklyContribution: 155,
      isPlayer: false,
      isSimulated: true,
    },
    {
      id: 'sim_gm_5',
      name: '聖導奧瑞利 [本機模擬]',
      classId: 'dl',
      level: baseLv + 6,
      rank: '精銳成員',
      status: '混沌城堡備戰中 [本機模擬]',
      weeklyContribution: 185,
      isPlayer: false,
      isSimulated: true,
    },
  ];

  const guild: GuildState = {
    id: `custom_${now}`,
    name: cleanName,
    motto: motto.trim() || '本機模擬榮耀公會！',
    level: 1,
    exp: 0,
    contribution: phase4.guildContribution || 0,
    joinedAt: now,
    isSimulated: true,
    members,
    dailyQuestsDate: today,
    weeklyQuestsKey: weekKey,
    quests: [...generateDailyGuildQuests(today), ...generateWeeklyGuildQuests(weekKey)],
  };

  phase4.guild = guild;
  phase4.guildName = guild.name;
  return { ok: true, message: `🎉 成功建立公會【${guild.name}】（含 5 名本機模擬 AI 成員）！` };
}

export function joinPresetGuild(
  phase4: Phase4ExtensionState,
  player: PlayerSaveData,
  presetId: string,
  now: number = Date.now()
): { ok: boolean; message: string } {
  const preset = SIMULATED_GUILD_PRESETS.find((g) => g.id === presetId);
  if (!preset) return { ok: false, message: '找不到該本機模擬公會。' };
  const today = getLocalDateKey(now);
  const weekKey = getLocalWeekKey(now);
  const baseLv = Math.max(1, player.level);

  const members: GuildMemberRecord[] = [
    ...preset.members.map((m) => ({
      id: m.id,
      name: `${m.name} [本機模擬]`,
      classId: m.classId,
      level: Math.min(400, baseLv + m.levelOffset),
      rank: m.rank,
      status: m.status,
      weeklyContribution: m.weeklyContribution,
      isPlayer: false,
      isSimulated: true,
    })),
    {
      id: 'player_self',
      name: player.name,
      classId: player.classId,
      level: baseLv,
      rank: '精銳成員',
      status: '線上・新晉精銳',
      weeklyContribution: phase4.guildContribution || 0,
      isPlayer: true,
      isSimulated: false,
    },
  ];

  const guild: GuildState = {
    id: preset.id,
    name: preset.name,
    motto: preset.motto,
    level: preset.baseLevel,
    exp: 0,
    contribution: phase4.guildContribution || 0,
    joinedAt: now,
    isSimulated: true,
    members,
    dailyQuestsDate: today,
    weeklyQuestsKey: weekKey,
    quests: [...generateDailyGuildQuests(today), ...generateWeeklyGuildQuests(weekKey)],
  };

  phase4.guild = guild;
  phase4.guildName = guild.name;
  return { ok: true, message: `🏰 已加入【本機模擬】公會「${guild.name}」！` };
}

export function leaveGuild(phase4: Phase4ExtensionState): { ok: boolean; message: string } {
  if (!phase4.guild) return { ok: false, message: '目前尚未加入任何公會。' };
  const oldName = phase4.guild.name;
  phase4.guild = null;
  phase4.guildName = undefined;
  return { ok: true, message: `已退出公會「${oldName}」。` };
}

function addGuildExp(guild: GuildState, amount: number): number {
  let leveledUp = 0;
  guild.exp += Math.max(0, Math.floor(amount));
  while (guild.level < MAX_GUILD_LEVEL) {
    const req = guildExpRequiredForLevel(guild.level);
    if (guild.exp < req) break;
    guild.exp -= req;
    guild.level += 1;
    leveledUp += 1;
  }
  return leveledUp;
}

export function donateToGuild(
  phase4: Phase4ExtensionState,
  player: PlayerSaveData,
  now: number = Date.now()
): { ok: boolean; message: string; leveledUp: number } {
  const guild = phase4.guild;
  if (!guild) return { ok: false, message: '請先建立或加入公會！', leveledUp: 0 };
  if (player.zen < GUILD_DONATE_ZEN_COST) {
    return {
      ok: false,
      message: `金幣不足（每次捐獻需 ${GUILD_DONATE_ZEN_COST.toLocaleString()} Zen）`,
      leveledUp: 0,
    };
  }

  ensureGuildQuestsCurrent(guild, now);
  player.zen -= GUILD_DONATE_ZEN_COST;
  guild.contribution += GUILD_DONATE_CONTRIBUTION;
  phase4.guildContribution = guild.contribution;
  const selfRow = guild.members.find((m) => m.isPlayer);
  if (selfRow) {
    selfRow.weeklyContribution += GUILD_DONATE_CONTRIBUTION;
    selfRow.level = player.level;
  }
  const leveledUp = addGuildExp(guild, GUILD_DONATE_EXP);
  recordGuildQuestProgress(phase4, 'donate', 1, now);

  return {
    ok: true,
    leveledUp,
    message:
      leveledUp > 0
        ? `🎉 捐獻成功！公會提升至 Lv.${guild.level}（貢獻 +${GUILD_DONATE_CONTRIBUTION}）！`
        : `💰 公會捐獻成功！獲得貢獻 +${GUILD_DONATE_CONTRIBUTION}、公會經驗 +${GUILD_DONATE_EXP}。`,
  };
}

export function recordGuildQuestProgress(
  phase4: Phase4ExtensionState,
  kind: GuildQuestKind,
  amount: number = 1,
  now: number = Date.now()
): GuildQuestRecord[] {
  const guild = phase4.guild;
  if (!guild || amount <= 0) return [];
  ensureGuildQuestsCurrent(guild, now);
  const newlyDone: GuildQuestRecord[] = [];
  for (const q of guild.quests) {
    if (q.kind !== kind || q.claimed) continue;
    const wasDone = q.progress >= q.target;
    q.progress = Math.min(q.target, q.progress + amount);
    if (!wasDone && q.progress >= q.target) {
      newlyDone.push(q);
    }
  }
  return newlyDone;
}

export function claimGuildQuestReward(
  phase4: Phase4ExtensionState,
  player: PlayerSaveData,
  questId: string,
  now: number = Date.now()
): { ok: boolean; message: string; leveledUp: number } {
  const guild = phase4.guild;
  if (!guild) return { ok: false, message: '尚未加入公會。', leveledUp: 0 };
  ensureGuildQuestsCurrent(guild, now);
  const q = guild.quests.find((item) => item.id === questId);
  if (!q) return { ok: false, message: '找不到該公會任務。', leveledUp: 0 };
  if (q.claimed) return { ok: false, message: '該公會任務獎勵已領取。', leveledUp: 0 };
  if (q.progress < q.target) {
    return { ok: false, message: `任務尚未完成（${q.progress}/${q.target}）`, leveledUp: 0 };
  }

  q.claimed = true;
  guild.contribution += q.rewardContribution;
  phase4.guildContribution = guild.contribution;
  const selfRow = guild.members.find((m) => m.isPlayer);
  if (selfRow) {
    selfRow.weeklyContribution += q.rewardContribution;
    selfRow.level = player.level;
  }
  const leveledUp = addGuildExp(guild, q.rewardGuildExp);
  player.zen += q.rewardZen;

  let itemNote = '';
  if (q.rewardItemId) {
    const qty = q.rewardItemQty ?? 1;
    addItemToInventory(player, createItemInstance(q.rewardItemId, { quantity: qty }));
    itemNote = ` + 任務寶物 ×${qty}`;
  }

  return {
    ok: true,
    leveledUp,
    message: `🎁 已領取【${q.title}】獎勵：貢獻 +${q.rewardContribution}、Zen +${q.rewardZen.toLocaleString()}${itemNote}${
      leveledUp > 0 ? `（公會升至 Lv.${guild.level}！）` : ''
    }`,
  };
}

export function countClaimableGuildQuests(phase4: Phase4ExtensionState): number {
  const guild = phase4.guild;
  if (!guild || !Array.isArray(guild.quests)) return 0;
  return guild.quests.filter((q) => !q.claimed && q.progress >= q.target).length;
}
