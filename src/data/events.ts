import type { MapId } from '../types/game';

export interface GoldenSpawnBlueprint {
  id: string;
  templateId: string;
  mapId: MapId;
  x: number;
  y: number;
  spotName: string;
  boxTier: 1 | 2 | 3 | 4 | 5;
}

/**
 * Multi-map Golden Invasion hotspots:
 * Every invasion spawns Golden Monsters across Lorencia, Devias, Atlans, and Lost Tower!
 */
export const GOLDEN_INVASION_BLUEPRINTS: GoldenSpawnBlueprint[] = [
  {
    id: 'gi_lor_goblin_1',
    templateId: 'golden_goblin',
    mapId: 'lorencia',
    x: 1180,
    y: 1120,
    spotName: '勇者大陸・城南廣場外',
    boxTier: 1,
  },
  {
    id: 'gi_lor_dragon_1',
    templateId: 'golden_dragon',
    mapId: 'lorencia',
    x: 1540,
    y: 910,
    spotName: '勇者大陸・東郊龍林',
    boxTier: 3,
  },
  {
    id: 'gi_dev_titan_1',
    templateId: 'golden_titan',
    mapId: 'devias',
    x: 1480,
    y: 1080,
    spotName: '冰風谷・冰原高地',
    boxTier: 2,
  },
  {
    id: 'gi_atl_lizard_1',
    templateId: 'golden_lizard_king',
    mapId: 'atlans',
    x: 1320,
    y: 1120,
    spotName: '亞特蘭蒂斯・珊瑚神殿',
    boxTier: 4,
  },
  {
    id: 'gi_lt_tantalos_1',
    templateId: 'golden_tantalos',
    mapId: 'losttower',
    x: 1320,
    y: 1060,
    spotName: '失落之塔・中層大廳',
    boxTier: 5,
  },
];

export const GOLDEN_INVASION_INTERVAL_MS = 20 * 60 * 1000; // 20 min standard cycle
export const GOLDEN_INVASION_DURATION_MS = 10 * 60 * 1000; // 10 min active window

export interface WorldBossBlueprint {
  id: string;
  templateId: string;
  name: string;
  title: string;
  mapId: MapId;
  x: number;
  y: number;
  /** Standard respawn cycle in milliseconds (30–60 minutes per design spec) */
  respawnCycleMs: number;
  recommendedLevel: number;
  boxTier: 1 | 2 | 3 | 4 | 5;
  signatureSkillName: string;
  lore: string;
}

export const WORLD_BOSS_BLUEPRINTS: WorldBossBlueprint[] = [
  {
    id: 'wb_ice_golem',
    templateId: 'wb_ice_golem',
    name: '冰霜巨魔',
    title: '極寒世界 BOSS',
    mapId: 'devias',
    x: 1220,
    y: 860,
    respawnCycleMs: 30 * 60 * 1000, // 30 min
    recommendedLevel: 50,
    boxTier: 2,
    signatureSkillName: '極地冰暴衝擊波',
    lore: '盤踞冰風谷深處的遠古冰霜泰坦，揮動極寒冰核凍結整片戰場，擊殺必掉昆頓寶盒 +2 與高階寶石。',
  },
  {
    id: 'wb_hydra',
    templateId: 'wb_hydra',
    name: '深海霸主・九頭蛇',
    title: '深海世界 BOSS',
    mapId: 'atlans',
    x: 1180,
    y: 780,
    respawnCycleMs: 45 * 60 * 1000, // 45 min
    recommendedLevel: 110,
    boxTier: 4,
    signatureSkillName: '深海毀滅雷射光束',
    lore: '亞特蘭蒂斯的傳說多頭海怪霸主，釋放高能水壓光束橫掃全場，擊殺必掉昆頓寶盒 +4 與洛克之羽。',
  },
  {
    id: 'wb_kundun',
    templateId: 'wb_kundun',
    name: '魔王昆頓',
    title: '終極暗黑世界 BOSS',
    mapId: 'losttower',
    x: 1180,
    y: 720,
    respawnCycleMs: 60 * 60 * 1000, // 60 min
    recommendedLevel: 220,
    boxTier: 5,
    signatureSkillName: '暗黑煉獄魔光',
    lore: '奇蹟大陸的終極黑暗魔王！降臨失落之塔釋放毀滅魔光與地獄火雨，擊殺必掉昆頓寶盒 +5 與神鷹之羽。',
  },
];

export interface DungeonTierSpec {
  tier: 1 | 2 | 3 | 4 | 5;
  label: string;
  reqLevel: number;
  ticketId: string;
  monsterLevel: number;
  statScale: number;
  rewardExp: number;
  rewardZen: number;
  rewardJewels: number;
  rewardBoxTier: 1 | 2 | 3 | 4 | 5;
  /** Number of courtyard monsters to clear in Blood Castle Stage 2 */
  bcClearTarget: number;
  /** Time limit in seconds */
  timeLimitSec: number;
}

export const BLOOD_CASTLE_TIERS: DungeonTierSpec[] = [
  {
    tier: 1,
    label: '血色城堡 1 階',
    reqLevel: 1,
    ticketId: 'ticket_blood_castle',
    monsterLevel: 14,
    statScale: 1.0,
    rewardExp: 4500,
    rewardZen: 18000,
    rewardJewels: 2,
    rewardBoxTier: 1,
    bcClearTarget: 16,
    timeLimitSec: 300,
  },
  {
    tier: 2,
    label: '血色城堡 2 階',
    reqLevel: 40,
    ticketId: 'ticket_bc_2',
    monsterLevel: 48,
    statScale: 3.2,
    rewardExp: 22000,
    rewardZen: 42000,
    rewardJewels: 3,
    rewardBoxTier: 2,
    bcClearTarget: 20,
    timeLimitSec: 300,
  },
  {
    tier: 3,
    label: '血色城堡 3 階',
    reqLevel: 80,
    ticketId: 'ticket_bc_3',
    monsterLevel: 96,
    statScale: 8.5,
    rewardExp: 78000,
    rewardZen: 85000,
    rewardJewels: 4,
    rewardBoxTier: 3,
    bcClearTarget: 24,
    timeLimitSec: 300,
  },
  {
    tier: 4,
    label: '血色城堡 4 階',
    reqLevel: 150,
    ticketId: 'ticket_bc_4',
    monsterLevel: 170,
    statScale: 20.0,
    rewardExp: 210000,
    rewardZen: 165000,
    rewardJewels: 5,
    rewardBoxTier: 4,
    bcClearTarget: 28,
    timeLimitSec: 300,
  },
  {
    tier: 5,
    label: '血色城堡 5 階',
    reqLevel: 240,
    ticketId: 'ticket_bc_5',
    monsterLevel: 280,
    statScale: 42.0,
    rewardExp: 520000,
    rewardZen: 320000,
    rewardJewels: 6,
    rewardBoxTier: 5,
    bcClearTarget: 32,
    timeLimitSec: 300,
  },
];

export const DEVIL_SQUARE_TIERS: DungeonTierSpec[] = [
  {
    tier: 1,
    label: '惡魔廣場 1 階',
    reqLevel: 1,
    ticketId: 'ticket_devil_square',
    monsterLevel: 14,
    statScale: 1.0,
    rewardExp: 5200,
    rewardZen: 20000,
    rewardJewels: 2,
    rewardBoxTier: 1,
    bcClearTarget: 0,
    timeLimitSec: 300,
  },
  {
    tier: 2,
    label: '惡魔廣場 2 階',
    reqLevel: 40,
    ticketId: 'ticket_ds_2',
    monsterLevel: 50,
    statScale: 3.3,
    rewardExp: 26000,
    rewardZen: 48000,
    rewardJewels: 3,
    rewardBoxTier: 2,
    bcClearTarget: 0,
    timeLimitSec: 300,
  },
  {
    tier: 3,
    label: '惡魔廣場 3 階',
    reqLevel: 80,
    ticketId: 'ticket_ds_3',
    monsterLevel: 98,
    statScale: 8.8,
    rewardExp: 88000,
    rewardZen: 96000,
    rewardJewels: 4,
    rewardBoxTier: 3,
    bcClearTarget: 0,
    timeLimitSec: 300,
  },
  {
    tier: 4,
    label: '惡魔廣場 4 階',
    reqLevel: 150,
    ticketId: 'ticket_ds_4',
    monsterLevel: 175,
    statScale: 21.0,
    rewardExp: 240000,
    rewardZen: 185000,
    rewardJewels: 5,
    rewardBoxTier: 4,
    bcClearTarget: 0,
    timeLimitSec: 300,
  },
  {
    tier: 5,
    label: '惡魔廣場 5 階',
    reqLevel: 240,
    ticketId: 'ticket_ds_5',
    monsterLevel: 285,
    statScale: 44.0,
    rewardExp: 600000,
    rewardZen: 360000,
    rewardJewels: 6,
    rewardBoxTier: 5,
    bcClearTarget: 0,
    timeLimitSec: 300,
  },
];

export interface SimulatedCompetitorDef {
  id: string;
  name: string;
  classLabel: string;
  /** Target score multiplier relative to tier baseline */
  paceFactor: number;
}

/** Explicitly labeled local simulated players for Devil Square ranking */
export const DEVIL_SQUARE_SIM_PLAYERS: SimulatedCompetitorDef[] = [
  { id: 'sim_ares', name: '聖騎士阿瑞斯', classLabel: '騎士', paceFactor: 1.05 },
  { id: 'sim_lyra', name: '冰霜魔導師莉亞', classLabel: '魔導師', paceFactor: 0.92 },
  { id: 'sim_erin', name: '聖射手艾琳', classLabel: '聖射手', paceFactor: 0.78 },
  { id: 'sim_kain', name: '魔劍士凱恩', classLabel: '魔劍士', paceFactor: 0.62 },
];

export function getBloodCastleTierSpec(tier: 1 | 2 | 3 | 4 | 5): DungeonTierSpec {
  return BLOOD_CASTLE_TIERS.find((t) => t.tier === tier) ?? BLOOD_CASTLE_TIERS[0];
}

export function getDevilSquareTierSpec(tier: 1 | 2 | 3 | 4 | 5): DungeonTierSpec {
  return DEVIL_SQUARE_TIERS.find((t) => t.tier === tier) ?? DEVIL_SQUARE_TIERS[0];
}

export function getWorldBossBlueprint(id: string): WorldBossBlueprint | undefined {
  return WORLD_BOSS_BLUEPRINTS.find((b) => b.id === id);
}
