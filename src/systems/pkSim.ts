import type {
  Phase4ExtensionState,
  SimulatedChatChannel,
  SimulatedChatMessage,
} from '../types/game';

export interface PkStageSpec {
  score: number;
  label: string;
  shortTag: string;
  nameColor: string;
  badgeColor: string;
  ruleDesc: string;
  guardBehavior: string;
}

export const PK_STAGE_SPECS: PkStageSpec[] = [
  {
    score: -2,
    label: '聖光英雄（深藍名）',
    shortTag: '英雄',
    nameColor: '#38bdf8',
    badgeColor: '#0284c7',
    ruleDesc: '討伐多名模擬紅名惡魔後的最高榮譽，名字閃耀純淨聖光藍。',
    guardBehavior: '城鎮衛兵致敬保護，交易免手續費展示。',
  },
  {
    score: -1,
    label: '正義守護（淺藍名）',
    shortTag: '義士',
    nameColor: '#7dd3fc',
    badgeColor: '#0369a1',
    ruleDesc: '協助維持大陸秩序的正義勇者狀態。',
    guardBehavior: '城鎮衛兵友善對待。',
  },
  {
    score: 0,
    label: '良民（白名）',
    shortTag: '良民',
    nameColor: '#f8fafc',
    badgeColor: '#475569',
    ruleDesc: '奇蹟大陸標準中立狀態，無紅名懲罰。',
    guardBehavior: '正常自由進出所有安全區與商店。',
  },
  {
    score: 1,
    label: '警戒（橘名）',
    shortTag: '警戒',
    nameColor: '#fb923c',
    badgeColor: '#c2410c',
    ruleDesc: '模擬切磋擊倒 1 名目標後的初階警戒狀態（每擊殺 5 隻魔物自動洗白 1 階）。',
    guardBehavior: '衛兵發出黃燈警告提示（本機模擬展示，不封鎖功能）。',
  },
  {
    score: 2,
    label: '紅名魔頭（赤紅名）',
    shortTag: '紅名',
    nameColor: '#f87171',
    badgeColor: '#dc2626',
    ruleDesc: '經典 MU 紅名狀態！展示原版紅名懲罰規則：原版將被城鎮衛兵追擊且死亡掉落風險提升（單人模擬版零掉裝）。',
    guardBehavior: '衛兵警戒通緝展示（本機展示，不造成真掉裝懲罰）。',
  },
  {
    score: 3,
    label: '深紅惡魔（血紅名）',
    shortTag: '惡魔',
    nameColor: '#ef4444',
    badgeColor: '#991b1b',
    ruleDesc: '最高階紅名展示！原版無法使用商店與傳送，需大量打怪洗紅或等待冷卻（本機模擬版可隨時一鍵洗白）。',
    guardBehavior: '全城通緝示範狀態（本機模擬展示，非真人 PK）。',
  },
];

export function getPkStageSpec(pkScore: number): PkStageSpec {
  const clamped = Math.max(-2, Math.min(3, Math.round(pkScore)));
  return PK_STAGE_SPECS.find((s) => s.score === clamped) ?? PK_STAGE_SPECS[2];
}

export function simulatePkDuel(phase4: Phase4ExtensionState): {
  stage: PkStageSpec;
  message: string;
} {
  phase4.pkSim.pkScore = Math.min(3, (phase4.pkSim.pkScore ?? 0) + 1);
  phase4.pkSim.simDuelCount = (phase4.pkSim.simDuelCount ?? 0) + 1;
  phase4.pkSim.washKillsProgress = 0;
  const stage = getPkStageSpec(phase4.pkSim.pkScore);
  return {
    stage,
    message: `【本機模擬 PK 展示】惡名值 +1 → 目前狀態：${stage.label}（非真人連線，零掉裝）`,
  };
}

export function simulateHeroDeed(phase4: Phase4ExtensionState): {
  stage: PkStageSpec;
  message: string;
} {
  phase4.pkSim.pkScore = Math.max(-2, (phase4.pkSim.pkScore ?? 0) - 1);
  phase4.pkSim.washKillsProgress = 0;
  const stage = getPkStageSpec(phase4.pkSim.pkScore);
  return {
    stage,
    message: `【本機模擬 PK 展示】正義值提升 → 目前狀態：${stage.label}`,
  };
}

export function resetPkToNeutral(phase4: Phase4ExtensionState): {
  stage: PkStageSpec;
  message: string;
} {
  phase4.pkSim.pkScore = 0;
  phase4.pkSim.washKillsProgress = 0;
  const stage = getPkStageSpec(0);
  return {
    stage,
    message: '【本機模擬 PK 展示】已完成洗紅，恢復「良民（白名）」狀態！',
  };
}

/** Authentic MU rule: slaying monsters washes red-name PK score down by 1 every 5 kills */
export function recordKillForPkWash(phase4: Phase4ExtensionState): {
  washed: boolean;
  stage: PkStageSpec;
} {
  if ((phase4.pkSim.pkScore ?? 0) <= 0) {
    return { washed: false, stage: getPkStageSpec(phase4.pkSim.pkScore ?? 0) };
  }
  phase4.pkSim.washKillsProgress = (phase4.pkSim.washKillsProgress ?? 0) + 1;
  if (phase4.pkSim.washKillsProgress >= 5) {
    phase4.pkSim.washKillsProgress = 0;
    phase4.pkSim.pkScore = Math.max(0, phase4.pkSim.pkScore - 1);
    return { washed: true, stage: getPkStageSpec(phase4.pkSim.pkScore) };
  }
  return { washed: false, stage: getPkStageSpec(phase4.pkSim.pkScore) };
}

// ============================================================================
// Local Simulated Chat Marquee & Activity Ticker (Every line explicitly labeled)
// ============================================================================

export const SIMULATED_MARQUEE_MESSAGES: Array<{
  channel: SimulatedChatChannel;
  sender: string;
  text: string;
}> = [
  {
    channel: 'world',
    sender: '聖騎亞瑟',
    text: '勇者大陸五職滿編小隊經驗 +64%！歡迎點「👥社交」招募 AI 隊友一起刷怪！',
  },
  {
    channel: 'event',
    sender: '系統活動公告',
    text: '混沌城堡空中高台多方混戰開放！小心外圈地板發光崩落縮圈，活到最後贏大獎！',
  },
  {
    channel: 'event',
    sender: '系統活動公告',
    text: '幻影寺院 3v3 奪旗運送聖物熱戰中！搶奪中央聖物護送回藍方祭壇得分（與混沌城堡為不同活動）！',
  },
  {
    channel: 'guild',
    sender: '智弓希爾芙',
    text: '公會每日與每週任務別忘了領獎，捐獻金幣可一起把公會升級拿經驗與金幣加成！',
  },
  {
    channel: 'world',
    sender: '魔導梅林',
    text: '黃金怪入侵與世界 BOSS 冰霜巨魔／九頭蛇／魔王昆頓定時降臨，掉落昆頓寶盒！',
  },
  {
    channel: 'party',
    sender: '魔劍凱恩',
    text: '隊伍裡帶上智弓希爾芙，自動幫全隊放治療之光、攻擊之光與防禦之光超穩！',
  },
];

export function formatSimulatedMarqueeLine(entry: {
  channel: SimulatedChatChannel;
  sender: string;
  text: string;
}): string {
  const chMap: Record<SimulatedChatChannel, string> = {
    world: '世界',
    guild: '公會',
    party: '隊伍',
    event: '活動',
  };
  return `【本機模擬・${chMap[entry.channel]}】${entry.sender}：${entry.text}`;
}

export function pushSimulatedChat(
  phase4: Phase4ExtensionState,
  channel: SimulatedChatChannel,
  sender: string,
  text: string,
  isSimulated: boolean,
  now: number = Date.now()
): SimulatedChatMessage {
  if (!Array.isArray(phase4.chatLog)) phase4.chatLog = [];
  const msg: SimulatedChatMessage = {
    id: `chat_${now}_${Math.random().toString(36).slice(2, 6)}`,
    channel,
    sender,
    text,
    timestamp: now,
    isSimulated,
  };
  phase4.chatLog.push(msg);
  if (phase4.chatLog.length > 30) {
    phase4.chatLog.splice(0, phase4.chatLog.length - 30);
  }
  return msg;
}

export function generateLocalAiChatReply(
  phase4: Phase4ExtensionState,
  channel: SimulatedChatChannel,
  playerText: string,
  now: number = Date.now()
): SimulatedChatMessage {
  const lower = playerText.toLowerCase();
  const partyMate = phase4.aiPartyMembers[0];
  const guildMate = phase4.guild?.members.find((m) => m.isSimulated);
  const sender =
    channel === 'party' && partyMate
      ? `${partyMate.name} [本機模擬]`
      : channel === 'guild' && guildMate
        ? guildMate.name
        : '智弓希爾芙 [本機模擬]';

  let reply = '收到！我們本機 AI 戰友已就位，隨時跟隨你刷怪衝等！';
  if (lower.includes('buff') || lower.includes('治療') || lower.includes('加血')) {
    reply = '沒問題！進入戰鬥後我會自動施放治療之光、攻擊之光與防禦之光！';
  } else if (lower.includes('混沌') || lower.includes('縮圈')) {
    reply = '混沌城堡外圈地板變紅發光時記得立刻往中心移動，避免墜落深淵喔！';
  } else if (lower.includes('幻影') || lower.includes('聖物') || lower.includes('奪旗')) {
    reply = '幻影寺院 3v3 記得先搶中央聖物，護送回左側藍色祭壇就能得分！';
  } else if (lower.includes('公會') || lower.includes('攻城')) {
    reply = '本機單人版公會專注公會等級與每日／每週公會任務（羅蘭攻城略過真版）！';
  }

  return pushSimulatedChat(phase4, channel, sender, reply, true, now + 1);
}
