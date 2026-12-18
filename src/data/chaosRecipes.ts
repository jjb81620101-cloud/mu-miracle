import type { ClassId, JewelType } from '../types/game';

export type ChaosRecipeCategory = 'chaos_weapon' | 'wings' | 'pet' | 'ticket';

export interface ChaosMaterialRequirement {
  /** Exact templateId match (e.g. mat_loch_feather, pet_uniria) */
  templateId?: string;
  /** Matches any Chaos Weapon (isChaosWeapon === true) */
  matchChaosWeapon?: boolean;
  /** Matches any Wing of specific generation (1 or 2) */
  matchWingGen?: 1 | 2;
  label: string;
  qty: number;
  /** If true, base gear/wing is NOT destroyed if synthesis fails */
  preserveOnFail?: boolean;
}

export interface ChaosOutputSpec {
  templateId: string;
  enhanceLevel?: number;
  optionLevel?: number;
  hasLuck?: boolean;
  hasSkill?: boolean;
}

export interface ChaosRecipeDef {
  id: string;
  category: ChaosRecipeCategory;
  name: string;
  subtitle: string;
  description: string;
  publicSuccessRate: number; // 0..1 fully disclosed
  zenCost: number;
  jewelsRequired: Partial<Record<JewelType, number>>;
  materialsRequired: ChaosMaterialRequirement[];
  resolveOutput: (classId: ClassId) => ChaosOutputSpec;
  failPolicyText: string;
}

export const CHAOS_WEAPON_BY_CLASS: Record<ClassId, string> = {
  dk: 'wpn_chaos_axe',
  dw: 'wpn_chaos_staff',
  fe: 'wpn_chaos_bow',
  mg: 'wpn_chaos_axe',
  dl: 'wpn_chaos_scepter',
};

export const WING_GEN1_BY_CLASS: Record<ClassId, string> = {
  dk: 'wing_gen1_satan',
  dw: 'wing_gen1_heaven',
  fe: 'wing_gen1_elf',
  mg: 'wing_gen1_darkness',
  dl: 'wing_gen1_lord',
};

export const WING_GEN2_BY_CLASS: Record<ClassId, string> = {
  dk: 'wing_gen2_dragon',
  dw: 'wing_gen2_soul',
  fe: 'wing_gen2_spirit',
  mg: 'wing_gen2_darkness',
  dl: 'wing_gen2_lord',
};

export const WING_GEN3_BY_CLASS: Record<ClassId, string> = {
  dk: 'wing_gen3_storm',
  dw: 'wing_gen3_space',
  fe: 'wing_gen3_illusion',
  mg: 'wing_gen3_ruin',
  dl: 'wing_gen3_emperor',
};

/**
 * Fixed Chaos Goblin Recipes (strictly adhering to MU開發要件報告):
 * - No free-form gambling; fixed recipe list
 * - Halved recipe material counts, disclosed success rates
 * - Wing chain & Chaos Weapon outcomes are 100% deterministic by player class (never random!)
 * - Single-player friendly fail policy: base wing/weapon preserved on fail
 */
export const CHAOS_RECIPES: ChaosRecipeDef[] = [
  // === 1. Chaos Weapon ===
  {
    id: 'recipe_chaos_weapon',
    category: 'chaos_weapon',
    name: '鍛造瑪雅武器',
    subtitle: '一代翅膀必備核心基底 · 依職業確定產出',
    description: '依目前職業固定產出專屬 +4 幸運瑪雅武器（瑪雅龍斧／瑪雅雷杖／瑪雅神弓／瑪雅聖杖）。',
    publicSuccessRate: 0.85,
    zenCost: 15000,
    jewelsRequired: { chaos: 1, bless: 1, soul: 1 },
    materialsRequired: [],
    resolveOutput: (classId) => ({
      templateId: CHAOS_WEAPON_BY_CLASS[classId],
      enhanceLevel: 4,
      optionLevel: 4,
      hasLuck: true,
      hasSkill: true,
    }),
    failPolicyText: '失敗僅消耗寶石與金幣（機率完全公開）。',
  },

  // === 2. 1st ~ 3rd Gen Wing Chain ===
  {
    id: 'recipe_wing_gen1',
    category: 'wings',
    name: '合成一代職業翅膀',
    subtitle: '瑪雅武器 → 一代翅膀 · 增傷+18% / 吸收+16%',
    description: '以任意瑪雅武器為核心鍛造本職業專屬一代翅膀，穿戴即解鎖「天空之城」與飛行姿態！',
    publicSuccessRate: 0.8,
    zenCost: 30000,
    jewelsRequired: { chaos: 1, bless: 2 },
    materialsRequired: [
      { matchChaosWeapon: true, label: '任一瑪雅武器 (背包)', qty: 1, preserveOnFail: true },
    ],
    resolveOutput: (classId) => ({
      templateId: WING_GEN1_BY_CLASS[classId],
      enhanceLevel: 3,
      hasLuck: true,
    }),
    failPolicyText: '失敗僅消耗寶石與金幣，保留基底瑪雅武器！',
  },
  {
    id: 'recipe_wing_gen2',
    category: 'wings',
    name: '合成二代職業神翼',
    subtitle: '一代翅膀 + 洛克之羽 → 二代翅膀 · 增傷+32% / 吸收+28%',
    description: '將一代翅膀與洛克之羽融合，進化為更華麗的本職業專屬二代雙層光翼！',
    publicSuccessRate: 0.7,
    zenCost: 80000,
    jewelsRequired: { chaos: 1, soul: 2 },
    materialsRequired: [
      { matchWingGen: 1, label: '任一代翅膀 (背包或已裝備)', qty: 1, preserveOnFail: true },
      { templateId: 'mat_loch_feather', label: '洛克之羽', qty: 1, preserveOnFail: false },
    ],
    resolveOutput: (classId) => ({
      templateId: WING_GEN2_BY_CLASS[classId],
      enhanceLevel: 5,
      hasLuck: true,
    }),
    failPolicyText: '失敗僅消耗寶石、洛克之羽與金幣，保留一代翅膀！',
  },
  {
    id: 'recipe_wing_gen3',
    category: 'wings',
    name: '合成三代終極聖翼',
    subtitle: '二代翅膀 + 神鷹之羽 → 三代翅膀 · 增傷+48% / 吸收+42%',
    description: '注入神鷹之羽與創造寶石，鍛造三層極光神聖羽翼，展現奇蹟王者威儀！',
    publicSuccessRate: 0.6,
    zenCost: 200000,
    jewelsRequired: { chaos: 2, creation: 1 },
    materialsRequired: [
      { matchWingGen: 2, label: '任二代翅膀 (背包或已裝備)', qty: 1, preserveOnFail: true },
      { templateId: 'mat_condor_feather', label: '神鷹之羽', qty: 1, preserveOnFail: false },
    ],
    resolveOutput: (classId) => ({
      templateId: WING_GEN3_BY_CLASS[classId],
      enhanceLevel: 7,
      hasLuck: true,
    }),
    failPolicyText: '失敗僅消耗寶石、神鷹之羽與金幣，保留二代翅膀！',
  },

  // === 3. Five Iconic Pets & Mounts ===
  {
    id: 'recipe_pet_angel',
    category: 'pet',
    name: '召喚「守護天使」',
    subtitle: '隨身天使 · 吸收 20% 傷害 · 永恆不損',
    description: '合成隨侍身側的 3D 光耀守護天使，穩定吸收 20% 傷害，不扣耐久、永不消失。',
    publicSuccessRate: 0.9,
    zenCost: 15000,
    jewelsRequired: { chaos: 1, bless: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'pet_angel' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_pet_imp',
    category: 'pet',
    name: '召喚「小惡魔」',
    subtitle: '隨身惡魔 · 傷害 +30% · 永恆不損',
    description: '合成熾焰跟隨夥伴小惡魔，全面提升 +30% 輸出傷害，不扣耐久、永不消失。',
    publicSuccessRate: 0.9,
    zenCost: 15000,
    jewelsRequired: { chaos: 1, soul: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'pet_imp' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_pet_uniria',
    category: 'pet',
    name: '培育「彩雲獸」',
    subtitle: '獨角聖獸坐騎 · 移動大幅加速 (+55)',
    description: '培育潔白流光獨角坐騎彩雲獸，大幅提升跑圖效率，並可進一步融合為恐龍獸！',
    publicSuccessRate: 0.85,
    zenCost: 25000,
    jewelsRequired: { chaos: 1, life: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'pet_uniria' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_pet_dinorant',
    category: 'pet',
    name: '進化「恐龍獸」',
    subtitle: '飛龍坐騎 · 傷害+15% / 吸收10% / 可飛天空之城',
    description: '以彩雲獸融合瑪雅之力進化成雙翼恐龍獸，即使未戴翅膀也能直飛天空之城！',
    publicSuccessRate: 0.8,
    zenCost: 45000,
    jewelsRequired: { chaos: 1, bless: 2 },
    materialsRequired: [
      { templateId: 'pet_uniria', label: '彩雲獸 (背包或已裝備)', qty: 1, preserveOnFail: true },
    ],
    resolveOutput: () => ({ templateId: 'pet_dinorant' }),
    failPolicyText: '失敗僅消耗寶石與金幣，保留彩雲獸！',
  },
  {
    id: 'recipe_pet_fenrir',
    category: 'pet',
    name: '鍛造「炎狼獸」',
    subtitle: '奇蹟最快坐騎 (+105) · 傷害+20% / 吸收10%',
    description: '凝聚創造與瑪雅神火鍛造傳說座騎「炎狼獸」，全大陸最高移速與攻防雙加成！',
    publicSuccessRate: 0.75,
    zenCost: 120000,
    jewelsRequired: { chaos: 2, creation: 2, soul: 2 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'pet_fenrir' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },

  // === 4. Event Tickets (Blood Castle / Devil Square Tiers +1 ~ +5) ===
  {
    id: 'recipe_ticket_bc',
    category: 'ticket',
    name: '合成「透明披風 +1」',
    subtitle: '血色城堡 1 階入場門票 (Lv.1+)',
    description: '以瑪雅與祝福寶石編織透明披風 +1，用於挑戰經典副本「血色城堡 1 階」。',
    publicSuccessRate: 0.9,
    zenCost: 10000,
    jewelsRequired: { chaos: 1, bless: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_blood_castle' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_bc_2',
    category: 'ticket',
    name: '合成「透明披風 +2」',
    subtitle: '血色城堡 2 階入場門票 (Lv.40+)',
    description: '進階血色城堡 2 階門票，通關經驗與昆頓寶盒獎勵更豐厚。',
    publicSuccessRate: 0.88,
    zenCost: 18000,
    jewelsRequired: { chaos: 1, bless: 2 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_bc_2' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_bc_3',
    category: 'ticket',
    name: '合成「透明披風 +3」',
    subtitle: '血色城堡 3 階入場門票 (Lv.80+)',
    description: '高階血色城堡 3 階門票，通關必得昆頓寶盒 +3 與大量寶石。',
    publicSuccessRate: 0.85,
    zenCost: 32000,
    jewelsRequired: { chaos: 1, bless: 2, soul: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_bc_3' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_bc_4',
    category: 'ticket',
    name: '合成「透明披風 +4」',
    subtitle: '血色城堡 4 階入場門票 (Lv.150+)',
    description: '菁英血色城堡 4 階門票，通關必得昆頓寶盒 +4 與大量大師級經驗。',
    publicSuccessRate: 0.82,
    zenCost: 55000,
    jewelsRequired: { chaos: 2, bless: 2, soul: 2 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_bc_4' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_bc_5',
    category: 'ticket',
    name: '合成「透明披風 +5」',
    subtitle: '血色城堡 5 階終極門票 (Lv.240+)',
    description: '終極血色城堡 5 階門票，通關必得昆頓寶盒 +5 與最高階經驗獎勵！',
    publicSuccessRate: 0.8,
    zenCost: 90000,
    jewelsRequired: { chaos: 2, bless: 3, soul: 2, creation: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_bc_5' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_ds',
    category: 'ticket',
    name: '合成「惡魔廣場通行證 +1」',
    subtitle: '惡魔廣場 1 階入場門票 (Lv.1+)',
    description: '以瑪雅與靈魂寶石鑄造通行證 +1，用於挑戰限時波次「惡魔廣場 1 階」。',
    publicSuccessRate: 0.9,
    zenCost: 10000,
    jewelsRequired: { chaos: 1, soul: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_devil_square' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_ds_2',
    category: 'ticket',
    name: '合成「惡魔廣場通行證 +2」',
    subtitle: '惡魔廣場 2 階入場門票 (Lv.40+)',
    description: '進階惡魔廣場 2 階門票，高倍率擊殺計分與排名獎勵。',
    publicSuccessRate: 0.88,
    zenCost: 18000,
    jewelsRequired: { chaos: 1, soul: 2 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_ds_2' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_ds_3',
    category: 'ticket',
    name: '合成「惡魔廣場通行證 +3」',
    subtitle: '惡魔廣場 3 階入場門票 (Lv.80+)',
    description: '高階惡魔廣場 3 階門票，奪冠必得昆頓寶盒 +3！',
    publicSuccessRate: 0.85,
    zenCost: 32000,
    jewelsRequired: { chaos: 1, soul: 2, bless: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_ds_3' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_ds_4',
    category: 'ticket',
    name: '合成「惡魔廣場通行證 +4」',
    subtitle: '惡魔廣場 4 階入場門票 (Lv.150+)',
    description: '菁英惡魔廣場 4 階門票，奪冠必得昆頓寶盒 +4 與大量寶石！',
    publicSuccessRate: 0.82,
    zenCost: 55000,
    jewelsRequired: { chaos: 2, soul: 2, bless: 2 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_ds_4' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
  {
    id: 'recipe_ticket_ds_5',
    category: 'ticket',
    name: '合成「惡魔廣場通行證 +5」',
    subtitle: '惡魔廣場 5 階終極門票 (Lv.240+)',
    description: '終極惡魔廣場 5 階門票，最高波次挑戰與頂級冠軍神裝寶盒！',
    publicSuccessRate: 0.8,
    zenCost: 90000,
    jewelsRequired: { chaos: 2, soul: 3, bless: 2, creation: 1 },
    materialsRequired: [],
    resolveOutput: () => ({ templateId: 'ticket_ds_5' }),
    failPolicyText: '失敗僅消耗寶石與金幣。',
  },
];

export function getChaosRecipe(id: string): ChaosRecipeDef | undefined {
  return CHAOS_RECIPES.find((r) => r.id === id);
}
