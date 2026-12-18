import type { MapDef, MapId, ObstacleDef } from '../types/game';

/** Deterministic PRNG for map scenery so every load looks handcrafted and consistent */
function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

function generateProps(
  seed: number,
  width: number,
  height: number,
  count: number,
  kinds: ObstacleDef['kind'][],
  avoidZones: Array<{ x: number; y: number; r: number }>
): ObstacleDef[] {
  const rand = seededRandom(seed);
  const out: ObstacleDef[] = [];
  let attempts = 0;
  while (out.length < count && attempts < count * 12) {
    attempts++;
    const x = 110 + rand() * (width - 220);
    const y = 110 + rand() * (height - 220);
    let blocked = false;
    for (const z of avoidZones) {
      const dx = x - z.x;
      const dy = y - z.y;
      if (dx * dx + dy * dy < z.r * z.r) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;
    for (const o of out) {
      const dx = x - o.x;
      const dy = y - o.y;
      if (dx * dx + dy * dy < 95 * 95) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;
    const kind = kinds[Math.floor(rand() * kinds.length)];
    out.push({
      x: Math.round(x),
      y: Math.round(y),
      radius: kind === 'house' ? 38 : kind === 'pillar' || kind === 'statue' ? 24 : 20 + Math.round(rand() * 10),
      kind,
      scale: 0.85 + rand() * 0.45,
      variant: Math.floor(rand() * 4),
    });
  }
  return out;
}

const LORENCIA_SPOTS = [
  { id: 'lor_spider', name: '城南幼蛛點', x: 1120, y: 1220, radius: 190, monsterIds: ['spider', 'budge_dragon'], count: 8 },
  { id: 'lor_dragon', name: '東郊幼龍林', x: 1620, y: 980, radius: 210, monsterIds: ['budge_dragon', 'bull_fighter'], count: 9 },
  { id: 'lor_bull', name: '西荒蠻牛營', x: 560, y: 1180, radius: 210, monsterIds: ['bull_fighter'], count: 8 },
  { id: 'lor_skel', name: '北門骷髏墓地', x: 1100, y: 420, radius: 220, monsterIds: ['skeleton_warrior', 'bull_fighter'], count: 9 },
];

const DEVIAS_SPOTS = [
  { id: 'dev_yeti', name: '冰原雪人點', x: 1580, y: 1140, radius: 220, monsterIds: ['snow_yeti'], count: 9 },
  { id: 'dev_elite', name: '雪人王巢穴', x: 640, y: 560, radius: 220, monsterIds: ['snow_yeti', 'elite_yeti'], count: 9 },
  { id: 'dev_queen', name: '冰后王座', x: 1680, y: 460, radius: 210, monsterIds: ['elite_yeti', 'ice_queen'], count: 6, isBossSpot: true },
];

const DUNGEON_SPOTS = [
  { id: 'dun_f1', name: '一層・毒牛迴廊', x: 660, y: 1260, radius: 210, monsterIds: ['poison_bull'], count: 9 },
  { id: 'dun_f2', name: '二層・骷髏祭壇', x: 1480, y: 1020, radius: 220, monsterIds: ['poison_bull', 'dark_skeleton'], count: 10 },
  { id: 'dun_f3', name: '三層・戈登深淵', x: 1560, y: 440, radius: 220, monsterIds: ['dark_skeleton', 'gorgon'], count: 6, isBossSpot: true },
];

const ATLANS_SPOTS = [
  { id: 'atl_baha', name: '珊瑚礁・巴哈姆特', x: 1240, y: 1260, radius: 220, monsterIds: ['bahamut'], count: 9 },
  { id: 'atl_valk', name: '深海神殿・小銀弓', x: 1680, y: 920, radius: 230, monsterIds: ['bahamut', 'silver_valkyrie'], count: 10 },
  { id: 'atl_hydra', name: '海魔希特拉海溝', x: 680, y: 560, radius: 230, monsterIds: ['silver_valkyrie', 'sea_hydra'], count: 7, isBossSpot: true },
  { id: 'atl_nine', name: '九頭蛇王座', x: 1580, y: 400, radius: 230, monsterIds: ['sea_hydra', 'nine_head_hydra'], count: 5, isBossSpot: true },
];

const LOSTTOWER_SPOTS = [
  { id: 'lt_low', name: '高塔下層・死騎走廊', x: 1240, y: 1240, radius: 220, monsterIds: ['death_knight'], count: 9 },
  { id: 'lt_mid', name: '高塔中層・死靈大廳', x: 660, y: 740, radius: 230, monsterIds: ['death_knight', 'cursed_wizard'], count: 10 },
  { id: 'lt_top', name: '七層・巴洛克殿堂', x: 1620, y: 440, radius: 230, monsterIds: ['cursed_wizard', 'balrog'], count: 6, isBossSpot: true },
];

const ICARUS_SPOTS = [
  { id: 'ica_blue', name: '雲端藍龍群島', x: 1260, y: 1200, radius: 230, monsterIds: ['drakan'], count: 9 },
  { id: 'ica_red', name: '烈焰雲海・赤炎飛龍', x: 660, y: 660, radius: 230, monsterIds: ['drakan', 'red_drakan'], count: 9 },
  { id: 'ica_phoenix', name: '天魔菲尼斯聖域', x: 1620, y: 440, radius: 240, monsterIds: ['red_drakan', 'phoenix_of_darkness'], count: 6, isBossSpot: true },
];

export const MAPS: Record<MapId, MapDef> = {
  lorencia: {
    id: 'lorencia',
    name: '勇者大陸',
    subtitle: 'Lorencia · 奇蹟起點 (Lv.1+)',
    biome: 'grass_fortress',
    width: 2200,
    height: 1700,
    walkReqLevel: 1,
    warpReqLevel: 1,
    warpCost: 0,
    spawnX: 980,
    spawnY: 920,
    safeZone: { x: 980, y: 920, radius: 230 },
    portals: [
      { id: 'p_lor_devias', x: 180, y: 340, radius: 46, targetMap: 'devias', targetX: 460, targetY: 1320, label: '冰風谷 (Lv.15)' },
      { id: 'p_lor_dungeon', x: 1100, y: 140, radius: 46, targetMap: 'dungeon', targetX: 340, targetY: 1380, label: '地下城 (Lv.20)' },
      { id: 'p_lor_atlans', x: 2020, y: 1380, radius: 46, targetMap: 'atlans', targetX: 420, targetY: 1340, label: '亞特蘭蒂斯 (Lv.60)' },
    ],
    npcs: [
      { id: 'npc_hans', name: '鐵匠漢斯', title: '裝備修理 / 商店', role: 'blacksmith', x: 890, y: 860, color: '#f97316' },
      { id: 'npc_liam', name: '酒館利亞', title: '藥水 / 寶石商', role: 'shop', x: 1070, y: 865, color: '#38bdf8' },
      { id: 'npc_goblin', name: '瑪雅哥布林', title: '瑪雅合成爐 (翅膀/寵物/+15)', role: 'chaos_goblin', x: 980, y: 805, color: '#facc15' },
    ],
    spots: LORENCIA_SPOTS,
    obstacles: generateProps(
      101,
      2200,
      1700,
      54,
      ['tree', 'rock', 'pillar', 'house'],
      [
        { x: 980, y: 920, r: 280 },
        { x: 180, y: 340, r: 120 },
        { x: 1100, y: 140, r: 120 },
        { x: 2020, y: 1380, r: 120 },
        ...LORENCIA_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#2d4727',
      groundAlt: '#243a20',
      groundAccent: '#3d5e34',
      pathColor: '#6d5d4b',
      fogColor: 'rgba(18, 32, 22, 0.22)',
      ambientTint: 'rgba(255, 220, 150, 0.04)',
    },
  },

  devias: {
    id: 'devias',
    name: '冰風谷',
    subtitle: 'Devias · 轉職聖殿 (Lv.15+)',
    biome: 'snow_village',
    width: 2200,
    height: 1700,
    walkReqLevel: 15,
    warpReqLevel: 15,
    warpCost: 2000,
    spawnX: 520,
    spawnY: 1240,
    safeZone: { x: 520, y: 1240, radius: 240 },
    portals: [
      { id: 'p_dev_lor', x: 220, y: 1460, radius: 46, targetMap: 'lorencia', targetX: 260, targetY: 420, label: '返回勇者大陸' },
      { id: 'p_dev_lt', x: 2020, y: 240, radius: 46, targetMap: 'losttower', targetX: 420, targetY: 1360, label: '失落之塔 (Lv.80)' },
    ],
    npcs: [
      { id: 'npc_sebina', name: '祭司賽維娜', title: '二轉 / 三轉轉職', role: 'priestess', x: 520, y: 1130, color: '#a855f7' },
      { id: 'npc_dev_shop', name: '冰原商人', title: '補給 / 修理', role: 'shop', x: 645, y: 1205, color: '#38bdf8' },
    ],
    spots: DEVIAS_SPOTS,
    obstacles: generateProps(
      202,
      2200,
      1700,
      56,
      ['pine', 'rock', 'crystal', 'house'],
      [
        { x: 520, y: 1240, r: 280 },
        { x: 220, y: 1460, r: 120 },
        { x: 2020, y: 240, r: 120 },
        ...DEVIAS_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#9ec5d8',
      groundAlt: '#82b0c9',
      groundAccent: '#d6edf8',
      pathColor: '#667f92',
      fogColor: 'rgba(186, 230, 253, 0.16)',
      ambientTint: 'rgba(56, 189, 248, 0.08)',
    },
  },

  dungeon: {
    id: 'dungeon',
    name: '地下城',
    subtitle: 'Dungeon · 三層古墓 (Lv.20+)',
    biome: 'dungeon_crypt',
    width: 2200,
    height: 1700,
    walkReqLevel: 20,
    warpReqLevel: 20,
    warpCost: 3500,
    spawnX: 380,
    spawnY: 1340,
    safeZone: { x: 380, y: 1340, radius: 190 },
    portals: [
      { id: 'p_dun_lor', x: 220, y: 1500, radius: 46, targetMap: 'lorencia', targetX: 1100, targetY: 260, label: '返回勇者大陸' },
    ],
    npcs: [
      { id: 'npc_dun_shop', name: '地城行商', title: '補給 / 修理', role: 'shop', x: 420, y: 1270, color: '#f59e0b' },
    ],
    spots: DUNGEON_SPOTS,
    obstacles: generateProps(
      303,
      2200,
      1700,
      58,
      ['pillar', 'brazier', 'rock', 'statue'],
      [
        { x: 380, y: 1340, r: 240 },
        { x: 220, y: 1500, r: 120 },
        ...DUNGEON_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#26232d',
      groundAlt: '#1c1923',
      groundAccent: '#393245',
      pathColor: '#4a3d52',
      fogColor: 'rgba(15, 10, 22, 0.34)',
      ambientTint: 'rgba(168, 85, 247, 0.06)',
    },
  },

  atlans: {
    id: 'atlans',
    name: '亞特蘭蒂斯',
    subtitle: 'Atlans · 深海遺跡 (Lv.60走 / Lv.70傳)',
    biome: 'atlans_sea',
    width: 2200,
    height: 1700,
    walkReqLevel: 60,
    warpReqLevel: 70,
    warpCost: 12000,
    spawnX: 460,
    spawnY: 1300,
    safeZone: { x: 460, y: 1300, radius: 220 },
    portals: [
      { id: 'p_atl_lor', x: 220, y: 1480, radius: 46, targetMap: 'lorencia', targetX: 1900, targetY: 1350, label: '返回勇者大陸' },
      { id: 'p_atl_lt', x: 2020, y: 260, radius: 46, targetMap: 'losttower', targetX: 460, targetY: 1340, label: '失落之塔 (Lv.80)' },
    ],
    npcs: [
      { id: 'npc_atl_shop', name: '海神祭司', title: '深海補給 / 修理', role: 'shop', x: 520, y: 1220, color: '#22d3ee' },
    ],
    spots: ATLANS_SPOTS,
    obstacles: generateProps(
      404,
      2200,
      1700,
      64,
      ['coral', 'crystal', 'pillar', 'rock'],
      [
        { x: 460, y: 1300, r: 260 },
        { x: 220, y: 1480, r: 120 },
        { x: 2020, y: 260, r: 120 },
        ...ATLANS_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#0a3347',
      groundAlt: '#072738',
      groundAccent: '#135570',
      pathColor: '#1a6882',
      fogColor: 'rgba(6, 52, 76, 0.28)',
      ambientTint: 'rgba(34, 211, 238, 0.14)',
    },
  },

  losttower: {
    id: 'losttower',
    name: '失落之塔',
    subtitle: 'Lost Tower · 七層魔塔 (Lv.80+)',
    biome: 'lost_tower',
    width: 2200,
    height: 1700,
    walkReqLevel: 80,
    warpReqLevel: 80,
    warpCost: 22000,
    spawnX: 460,
    spawnY: 1340,
    safeZone: { x: 460, y: 1340, radius: 210 },
    portals: [
      { id: 'p_lt_dev', x: 220, y: 1480, radius: 46, targetMap: 'devias', targetX: 1900, targetY: 320, label: '返回冰風谷' },
      { id: 'p_lt_ica', x: 2000, y: 220, radius: 46, targetMap: 'icarus', targetX: 440, targetY: 1320, label: '天空之城 (需翅膀)' },
    ],
    npcs: [
      { id: 'npc_lt_shop', name: '守塔法師', title: '高塔補給 / 修理', role: 'shop', x: 520, y: 1265, color: '#f43f5e' },
    ],
    spots: LOSTTOWER_SPOTS,
    obstacles: generateProps(
      505,
      2200,
      1700,
      58,
      ['pillar', 'brazier', 'statue', 'crystal'],
      [
        { x: 460, y: 1340, r: 250 },
        { x: 220, y: 1480, r: 120 },
        { x: 2000, y: 220, r: 120 },
        ...LOSTTOWER_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#1d1c29',
      groundAlt: '#14131d',
      groundAccent: '#302b42',
      pathColor: '#45344f',
      fogColor: 'rgba(18, 12, 28, 0.34)',
      ambientTint: 'rgba(239, 68, 68, 0.08)',
    },
  },

  icarus: {
    id: 'icarus',
    name: '天空之城',
    subtitle: 'Icarus · 雲海聖域 (需裝備翅膀)',
    biome: 'icarus_sky',
    width: 2200,
    height: 1700,
    walkReqLevel: 120,
    warpReqLevel: 120,
    warpCost: 45000,
    requiresWings: true,
    spawnX: 460,
    spawnY: 1320,
    safeZone: { x: 460, y: 1320, radius: 220 },
    portals: [
      { id: 'p_ica_lt', x: 220, y: 1480, radius: 46, targetMap: 'losttower', targetX: 1880, targetY: 320, label: '返回失落之塔' },
    ],
    npcs: [
      { id: 'npc_ica_shop', name: '雲端翼使', title: '聖域補給 / 修理', role: 'shop', x: 525, y: 1245, color: '#fde047' },
    ],
    spots: ICARUS_SPOTS,
    obstacles: generateProps(
      606,
      2200,
      1700,
      50,
      ['crystal', 'pillar', 'statue'],
      [
        { x: 460, y: 1320, r: 260 },
        { x: 220, y: 1480, r: 120 },
        ...ICARUS_SPOTS.map((s) => ({ x: s.x, y: s.y, r: s.radius * 0.72 })),
      ]
    ),
    palette: {
      groundBase: '#1e3a5f',
      groundAlt: '#152a47',
      groundAccent: '#38bdf8',
      pathColor: '#60a5fa',
      fogColor: 'rgba(56, 189, 248, 0.16)',
      ambientTint: 'rgba(250, 204, 21, 0.09)',
    },
  },

  // === Phase 3 Dedicated 3D Instance Arenas ===
  blood_castle: {
    id: 'blood_castle',
    name: '血色城堡',
    subtitle: 'Blood Castle · 破城門 → 清怪 → 碎雕像 → 交大天使武器',
    biome: 'blood_castle',
    width: 1200,
    height: 1800,
    walkReqLevel: 1,
    warpReqLevel: 1,
    warpCost: 0,
    spawnX: 600,
    spawnY: 1470,
    safeZone: { x: 600, y: 1570, radius: 135 },
    portals: [],
    npcs: [
      {
        id: 'npc_archangel',
        name: '大天使使者',
        title: '交付大天使武器 / 血色城堡守護者',
        role: 'archangel',
        x: 600,
        y: 1555,
        color: '#fef08a',
      },
    ],
    spots: [],
    obstacles: [
      // Bridge side flaming braziers & ruined Gothic pillars lining the Blood Bridge
      { x: 430, y: 1380, radius: 22, kind: 'brazier', scale: 1.05, variant: 0 },
      { x: 770, y: 1380, radius: 22, kind: 'brazier', scale: 1.05, variant: 1 },
      { x: 430, y: 1200, radius: 22, kind: 'pillar', scale: 1.15, variant: 2 },
      { x: 770, y: 1200, radius: 22, kind: 'pillar', scale: 1.15, variant: 3 },
      { x: 430, y: 1020, radius: 24, kind: 'brazier', scale: 1.2, variant: 0 },
      { x: 770, y: 1020, radius: 24, kind: 'brazier', scale: 1.2, variant: 1 },
      { x: 420, y: 840, radius: 24, kind: 'pillar', scale: 1.2, variant: 0 },
      { x: 780, y: 840, radius: 24, kind: 'pillar', scale: 1.2, variant: 1 },
      { x: 420, y: 640, radius: 24, kind: 'brazier', scale: 1.15, variant: 2 },
      { x: 780, y: 640, radius: 24, kind: 'brazier', scale: 1.15, variant: 3 },
      { x: 440, y: 420, radius: 24, kind: 'pillar', scale: 1.25, variant: 1 },
      { x: 760, y: 420, radius: 24, kind: 'pillar', scale: 1.25, variant: 2 },
    ],
    palette: {
      groundBase: '#2a1216',
      groundAlt: '#1b0b0e',
      groundAccent: '#7f1d1d',
      pathColor: '#4a252a',
      fogColor: 'rgba(55, 10, 18, 0.35)',
      ambientTint: 'rgba(244, 63, 94, 0.14)',
    },
  },

  devil_square: {
    id: 'devil_square',
    name: '惡魔廣場',
    subtitle: 'Devil Square · 限時多波次激戰與積分排名',
    biome: 'devil_square',
    width: 1400,
    height: 1400,
    walkReqLevel: 1,
    warpReqLevel: 1,
    warpCost: 0,
    spawnX: 700,
    spawnY: 820,
    safeZone: { x: 0, y: 0, radius: 0 }, // Full-arena combat!
    portals: [],
    npcs: [],
    spots: [],
    obstacles: Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      return {
        x: Math.round(700 + Math.cos(a) * 445),
        y: Math.round(700 + Math.sin(a) * 445),
        radius: 26,
        kind: i % 2 === 0 ? ('brazier' as const) : ('statue' as const),
        scale: 1.25,
        variant: i % 4,
      };
    }),
    palette: {
      groundBase: '#1d1024',
      groundAlt: '#120918',
      groundAccent: '#581c87',
      pathColor: '#3b1745',
      fogColor: 'rgba(30, 8, 42, 0.36)',
      ambientTint: 'rgba(168, 85, 247, 0.14)',
    },
  },

  // === Phase 4 Dedicated 3D Competitive Arenas (Strictly Distinct!) ===
  chaos_castle: {
    id: 'chaos_castle',
    name: '混沌城堡',
    subtitle: 'Chaos Castle · 空中高台多方混戰與地板崩落縮圈（本機模擬）',
    biome: 'chaos_castle',
    width: 1400,
    height: 1400,
    walkReqLevel: 1,
    warpReqLevel: 1,
    warpCost: 0,
    spawnX: 700,
    spawnY: 840,
    safeZone: { x: 0, y: 0, radius: 0 },
    portals: [],
    npcs: [],
    spots: [],
    obstacles: [], // Clean open elevated platform so collapsing floor rings are crystal clear!
    palette: {
      groundBase: '#27171c',
      groundAlt: '#140a0e',
      groundAccent: '#991b1b',
      pathColor: '#4b232a',
      fogColor: 'rgba(42, 8, 16, 0.42)',
      ambientTint: 'rgba(249, 115, 22, 0.16)',
    },
  },

  illusion_temple: {
    id: 'illusion_temple',
    name: '幻影寺院',
    subtitle: 'Illusion Temple · 3v3 雙陣營本機模擬奪旗運送聖物',
    biome: 'illusion_temple',
    width: 1600,
    height: 1100,
    walkReqLevel: 1,
    warpReqLevel: 1,
    warpCost: 0,
    spawnX: 320,
    spawnY: 550,
    safeZone: { x: 0, y: 0, radius: 0 },
    portals: [],
    npcs: [],
    spots: [],
    obstacles: [
      // Symmetric temple columns leaving clean capture lanes (north, center, south)
      { x: 560, y: 310, radius: 24, kind: 'pillar', scale: 1.2, variant: 0 },
      { x: 560, y: 790, radius: 24, kind: 'pillar', scale: 1.2, variant: 1 },
      { x: 1040, y: 310, radius: 24, kind: 'pillar', scale: 1.2, variant: 2 },
      { x: 1040, y: 790, radius: 24, kind: 'pillar', scale: 1.2, variant: 3 },
      { x: 800, y: 240, radius: 22, kind: 'crystal', scale: 1.15, variant: 0 },
      { x: 800, y: 860, radius: 22, kind: 'crystal', scale: 1.15, variant: 1 },
    ],
    palette: {
      groundBase: '#112238',
      groundAlt: '#091424',
      groundAccent: '#1d4ed8',
      pathColor: '#1e3a5f',
      fogColor: 'rgba(12, 24, 52, 0.34)',
      ambientTint: 'rgba(56, 189, 248, 0.16)',
    },
  },
};

export const MAP_ORDER: MapId[] = [
  'lorencia',
  'devias',
  'dungeon',
  'atlans',
  'losttower',
  'icarus',
];

export function getMapDef(id: MapId): MapDef {
  return MAPS[id];
}
