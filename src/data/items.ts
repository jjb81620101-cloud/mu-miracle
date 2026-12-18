import type { ClassId, EquipSlot, ItemTemplate } from '../types/game';

const ITEMS: Record<string, ItemTemplate> = {};

function reg(item: ItemTemplate): void {
  ITEMS[item.id] = item;
}

// ============================================================================
// 1. Five Authentic MU Jewels
// ============================================================================
reg({
  id: 'jewel_bless',
  name: '祝福寶石',
  category: 'jewel',
  tier: 1,
  jewelType: 'bless',
  req: { level: 1 },
  buyPrice: 25000,
  maxDurability: 1,
  color: '#e879f9',
  accentColor: '#f5d0fe',
  iconType: 'jewel_bless',
  description: '強化裝備 +1~+6（100% 成功）；+10~+15 合成爐強化必備材料。',
});

reg({
  id: 'jewel_soul',
  name: '靈魂寶石',
  category: 'jewel',
  tier: 2,
  jewelType: 'soul',
  req: { level: 1 },
  buyPrice: 45000,
  maxDurability: 1,
  color: '#c084fc',
  accentColor: '#e9d5ff',
  iconType: 'jewel_soul',
  description: '強化裝備 +7~+9（基礎 50% / 幸運 75%，失敗降 1 階）；+10~+15 合成爐強化材料。',
});

reg({
  id: 'jewel_life',
  name: '生命寶石',
  category: 'jewel',
  tier: 2,
  jewelType: 'life',
  req: { level: 1 },
  buyPrice: 55000,
  maxDurability: 1,
  color: '#f43f5e',
  accentColor: '#fecdd3',
  iconType: 'jewel_life',
  description: '為裝備提升「追加屬性」(+4/+8/+12/+16)，最高追 16。',
});

reg({
  id: 'jewel_chaos',
  name: '瑪雅寶石',
  category: 'jewel',
  tier: 3,
  jewelType: 'chaos',
  req: { level: 1 },
  buyPrice: 80000,
  maxDurability: 1,
  color: '#facc15',
  accentColor: '#fef08a',
  iconType: 'jewel_chaos',
  description: '+10~+15 強化核心材料，亦為第二期瑪雅合成爐與翅膀合成關鍵寶石。',
});

reg({
  id: 'jewel_creation',
  name: '創造寶石',
  category: 'jewel',
  tier: 4,
  jewelType: 'creation',
  req: { level: 1 },
  buyPrice: 120000,
  maxDurability: 1,
  color: '#fb923c',
  accentColor: '#fed7aa',
  iconType: 'jewel_creation',
  description: '蘊含創世之力的高階寶石，用於高階合成與未來果實/寵物培育。',
});

// ============================================================================
// 2. Potions (HP / MP)
// ============================================================================
reg({
  id: 'pot_hp_small',
  name: '小型治療藥水',
  category: 'potion',
  tier: 1,
  potionType: 'hp_small',
  restoreAmount: 140,
  req: { level: 1 },
  buyPrice: 60,
  maxDurability: 1,
  color: '#ef4444',
  accentColor: '#fca5a5',
  iconType: 'pot_hp',
  description: '立即回復 140 點生命值（至少 30% 最大 HP）。',
});

reg({
  id: 'pot_hp_large',
  name: '大型治療藥水',
  category: 'potion',
  tier: 2,
  potionType: 'hp_large',
  restoreAmount: 420,
  req: { level: 1 },
  buyPrice: 240,
  maxDurability: 1,
  color: '#dc2626',
  accentColor: '#fecaca',
  iconType: 'pot_hp',
  description: '立即回復 420 點生命值（至少 45% 最大 HP）。',
});

reg({
  id: 'pot_mp_small',
  name: '小型魔力藥水',
  category: 'potion',
  tier: 1,
  potionType: 'mp_small',
  restoreAmount: 100,
  req: { level: 1 },
  buyPrice: 70,
  maxDurability: 1,
  color: '#3b82f6',
  accentColor: '#93c5fd',
  iconType: 'pot_mp',
  description: '立即回復 100 點魔法值（至少 35% 最大 MP）。',
});

reg({
  id: 'pot_mp_large',
  name: '大型魔力藥水',
  category: 'potion',
  tier: 2,
  potionType: 'mp_large',
  restoreAmount: 320,
  req: { level: 1 },
  buyPrice: 260,
  maxDurability: 1,
  color: '#2563eb',
  accentColor: '#bfdbfe',
  iconType: 'pot_mp',
  description: '立即回復 320 點魔法值（至少 50% 最大 MP）。',
});

// ============================================================================
// 3. Class Change Quest Tokens (Lv.150 2nd Job / Lv.400 3rd Master)
// ============================================================================
reg({
  id: 'token_job2',
  name: '帝王之書殘頁',
  category: 'quest',
  tier: 3,
  questTokenFor: 'job2',
  req: { level: 1 },
  buyPrice: 0,
  maxDurability: 1,
  color: '#f59e0b',
  accentColor: '#fde68a',
  iconType: 'quest_token',
  description: '二轉轉職信物：收集 3 份後交給冰風谷祭司賽維娜完成二轉。',
});

reg({
  id: 'token_job3',
  name: '天魔神魂結晶',
  category: 'quest',
  tier: 6,
  questTokenFor: 'job3',
  req: { level: 1 },
  buyPrice: 0,
  maxDurability: 1,
  color: '#a855f7',
  accentColor: '#e9d5ff',
  iconType: 'quest_token',
  description: '三轉大師信物：收集 5 顆後交給冰風谷祭司賽維娜晉升三轉大師！',
});

// ============================================================================
// 4. Armor Sets — 6 to 8 Tiers per Class (2/4/5 piece bonuses)
// ============================================================================
interface SetBlueprint {
  classId: ClassId;
  tier: number;
  setId: string;
  setName: string;
  reqLevel: number;
  reqStr: number;
  reqAgi: number;
  reqEne: number;
  baseDef: number;
  color: string;
  accent: string;
}

const ARMOR_SLOTS: Array<{ slot: EquipSlot; suffix: string; defWeight: number; priceMult: number }> = [
  { slot: 'helm', suffix: '頭盔', defWeight: 0.85, priceMult: 0.9 },
  { slot: 'armor', suffix: '鎧甲', defWeight: 1.25, priceMult: 1.3 },
  { slot: 'pants', suffix: '護腿', defWeight: 1.05, priceMult: 1.1 },
  { slot: 'gloves', suffix: '護手', defWeight: 0.8, priceMult: 0.85 },
  { slot: 'boots', suffix: '戰靴', defWeight: 0.85, priceMult: 0.9 },
];

const SET_BLUEPRINTS: SetBlueprint[] = [
  // DK (8 tiers)
  { classId: 'dk', tier: 1, setId: 'dk_set_1', setName: '皮革', reqLevel: 1, reqStr: 24, reqAgi: 14, reqEne: 0, baseDef: 10, color: '#78350f', accent: '#d97706' },
  { classId: 'dk', tier: 2, setId: 'dk_set_2', setName: '青銅', reqLevel: 15, reqStr: 55, reqAgi: 25, reqEne: 0, baseDef: 18, color: '#92400e', accent: '#f59e0b' },
  { classId: 'dk', tier: 3, setId: 'dk_set_3', setName: '鱗甲', reqLevel: 35, reqStr: 95, reqAgi: 40, reqEne: 0, baseDef: 28, color: '#64748b', accent: '#cbd5e1' },
  { classId: 'dk', tier: 4, setId: 'dk_set_4', setName: '黃金', reqLevel: 60, reqStr: 145, reqAgi: 60, reqEne: 0, baseDef: 40, color: '#b45309', accent: '#fde047' },
  { classId: 'dk', tier: 5, setId: 'dk_set_5', setName: '白金', reqLevel: 95, reqStr: 210, reqAgi: 85, reqEne: 0, baseDef: 56, color: '#94a3b8', accent: '#f8fafc' },
  { classId: 'dk', tier: 6, setId: 'dk_set_6', setName: '翡翠', reqLevel: 140, reqStr: 290, reqAgi: 115, reqEne: 0, baseDef: 76, color: '#047857', accent: '#6ee7b7' },
  { classId: 'dk', tier: 7, setId: 'dk_set_7', setName: '紅龍', reqLevel: 210, reqStr: 400, reqAgi: 155, reqEne: 0, baseDef: 102, color: '#991b1b', accent: '#fbbf24' },
  { classId: 'dk', tier: 8, setId: 'dk_set_8', setName: '黑龍王', reqLevel: 300, reqStr: 540, reqAgi: 205, reqEne: 0, baseDef: 138, color: '#1e1b4b', accent: '#f97316' },

  // DW (7 tiers)
  { classId: 'dw', tier: 1, setId: 'dw_set_1', setName: '革布', reqLevel: 1, reqStr: 14, reqAgi: 12, reqEne: 24, baseDef: 7, color: '#334155', accent: '#94a3b8' },
  { classId: 'dw', tier: 2, setId: 'dw_set_2', setName: '骷髏', reqLevel: 18, reqStr: 28, reqAgi: 22, reqEne: 62, baseDef: 14, color: '#475569', accent: '#e2e8f0' },
  { classId: 'dw', tier: 3, setId: 'dw_set_3', setName: '魔王', reqLevel: 42, reqStr: 46, reqAgi: 35, reqEne: 115, baseDef: 24, color: '#312e81', accent: '#818cf8' },
  { classId: 'dw', tier: 4, setId: 'dw_set_4', setName: '傳說', reqLevel: 75, reqStr: 68, reqAgi: 50, reqEne: 185, baseDef: 36, color: '#1d4ed8', accent: '#60a5fa' },
  { classId: 'dw', tier: 5, setId: 'dw_set_5', setName: '黑鳳凰', reqLevel: 125, reqStr: 95, reqAgi: 70, reqEne: 280, baseDef: 54, color: '#1e293b', accent: '#38bdf8' },
  { classId: 'dw', tier: 6, setId: 'dw_set_6', setName: '幻月', reqLevel: 195, reqStr: 125, reqAgi: 95, reqEne: 410, baseDef: 78, color: '#5b21b6', accent: '#ddd6fe' },
  { classId: 'dw', tier: 7, setId: 'dw_set_7', setName: '毀滅', reqLevel: 285, reqStr: 165, reqAgi: 125, reqEne: 560, baseDef: 110, color: '#0f172a', accent: '#22d3ee' },

  // FE (7 tiers)
  { classId: 'fe', tier: 1, setId: 'fe_set_1', setName: '藤甲', reqLevel: 1, reqStr: 16, reqAgi: 22, reqEne: 0, baseDef: 8, color: '#166534', accent: '#86efac' },
  { classId: 'fe', tier: 2, setId: 'fe_set_2', setName: '天蠶', reqLevel: 18, reqStr: 34, reqAgi: 58, reqEne: 0, baseDef: 16, color: '#065f46', accent: '#6ee7b7' },
  { classId: 'fe', tier: 3, setId: 'fe_set_3', setName: '風裝', reqLevel: 42, reqStr: 55, reqAgi: 108, reqEne: 0, baseDef: 26, color: '#0e7490', accent: '#67e8f9' },
  { classId: 'fe', tier: 4, setId: 'fe_set_4', setName: '精靈', reqLevel: 75, reqStr: 80, reqAgi: 175, reqEne: 0, baseDef: 39, color: '#047857', accent: '#fde047' },
  { classId: 'fe', tier: 5, setId: 'fe_set_5', setName: '女神', reqLevel: 125, reqStr: 115, reqAgi: 265, reqEne: 0, baseDef: 58, color: '#be185d', accent: '#fbcfe8' },
  { classId: 'fe', tier: 6, setId: 'fe_set_6', setName: '聖靈', reqLevel: 195, reqStr: 155, reqAgi: 390, reqEne: 0, baseDef: 84, color: '#0369a1', accent: '#e0f2fe' },
  { classId: 'fe', tier: 7, setId: 'fe_set_7', setName: '紅羽', reqLevel: 285, reqStr: 205, reqAgi: 540, reqEne: 0, baseDef: 118, color: '#9f1239', accent: '#fda4af' },

  // MG (6 tiers — no helm in original MU or full set supported cleanly)
  { classId: 'mg', tier: 1, setId: 'mg_set_1', setName: '亞特蘭蒂斯', reqLevel: 1, reqStr: 24, reqAgi: 20, reqEne: 20, baseDef: 12, color: '#0f766e', accent: '#5eead4' },
  { classId: 'mg', tier: 2, setId: 'mg_set_2', setName: '暴風鋸齒', reqLevel: 30, reqStr: 75, reqAgi: 55, reqEne: 45, baseDef: 25, color: '#4c1d95', accent: '#c084fc' },
  { classId: 'mg', tier: 3, setId: 'mg_set_3', setName: '奔雷', reqLevel: 70, reqStr: 145, reqAgi: 95, reqEne: 85, baseDef: 42, color: '#1e3a8a', accent: '#38bdf8' },
  { classId: 'mg', tier: 4, setId: 'mg_set_4', setName: '凱文', reqLevel: 125, reqStr: 235, reqAgi: 145, reqEne: 130, baseDef: 65, color: '#6b21a8', accent: '#f0abfc' },
  { classId: 'mg', tier: 5, setId: 'mg_set_5', setName: '火神', reqLevel: 200, reqStr: 350, reqAgi: 205, reqEne: 190, baseDef: 94, color: '#9a3412', accent: '#fb923c' },
  { classId: 'mg', tier: 6, setId: 'mg_set_6', setName: '魔神', reqLevel: 290, reqStr: 490, reqAgi: 280, reqEne: 260, baseDef: 132, color: '#18181b', accent: '#e879f9' },

  // DL (6 tiers)
  { classId: 'dl', tier: 1, setId: 'dl_set_1', setName: '聖魂', reqLevel: 1, reqStr: 24, reqAgi: 18, reqEne: 12, baseDef: 12, color: '#713f12', accent: '#facc15' },
  { classId: 'dl', tier: 2, setId: 'dl_set_2', setName: '神聖', reqLevel: 30, reqStr: 72, reqAgi: 48, reqEne: 30, baseDef: 25, color: '#854d0e', accent: '#fde047' },
  { classId: 'dl', tier: 3, setId: 'dl_set_3', setName: '至尊', reqLevel: 70, reqStr: 140, reqAgi: 88, reqEne: 50, baseDef: 43, color: '#581c87', accent: '#fbbf24' },
  { classId: 'dl', tier: 4, setId: 'dl_set_4', setName: '黑暗', reqLevel: 125, reqStr: 230, reqAgi: 135, reqEne: 75, baseDef: 66, color: '#27272a', accent: '#f59e0b' },
  { classId: 'dl', tier: 5, setId: 'dl_set_5', setName: '王者', reqLevel: 200, reqStr: 345, reqAgi: 195, reqEne: 105, baseDef: 96, color: '#7c2d12', accent: '#fef08a' },
  { classId: 'dl', tier: 6, setId: 'dl_set_6', setName: '宙斯', reqLevel: 290, reqStr: 485, reqAgi: 265, reqEne: 140, baseDef: 136, color: '#0c4a6e', accent: '#fcd34d' },
];

for (const bp of SET_BLUEPRINTS) {
  for (const piece of ARMOR_SLOTS) {
    const id = `${bp.setId}_${piece.slot}`;
    reg({
      id,
      name: `${bp.setName}${piece.suffix}`,
      category: 'armor',
      slot: piece.slot,
      tier: bp.tier,
      setId: bp.setId,
      setName: `${bp.setName}套裝`,
      classes: [bp.classId],
      baseDef: Math.round(bp.baseDef * piece.defWeight),
      req: {
        level: bp.reqLevel,
        str: bp.reqStr > 0 ? bp.reqStr : undefined,
        agi: bp.reqAgi > 0 ? bp.reqAgi : undefined,
        ene: bp.reqEne > 0 ? bp.reqEne : undefined,
        classes: [bp.classId],
      },
      buyPrice: Math.round((450 + bp.tier * bp.tier * 1200) * piece.priceMult),
      maxDurability: 45 + bp.tier * 10,
      color: bp.color,
      accentColor: bp.accent,
      iconType: piece.slot,
      description: `${bp.setName}系列防具（第 ${bp.tier} 階）。湊齊 2/4/5 件觸發套裝加成。`,
    });
  }
}

// ============================================================================
// 5. Weapons (6-7 tiers per class, with Weapon Skill support)
// ============================================================================
interface WeaponBlueprint {
  id: string;
  name: string;
  classId: ClassId;
  tier: number;
  atkMin: number;
  atkMax: number;
  magicPct?: number;
  speed: number;
  weaponSkillId?: string;
  reqLevel: number;
  reqStr?: number;
  reqAgi?: number;
  reqEne?: number;
  reqCmd?: number;
  color: string;
  accent: string;
  iconType: string;
}

const WEAPONS: WeaponBlueprint[] = [
  // DK Swords
  { id: 'wpn_dk_1', name: '短劍', classId: 'dk', tier: 1, atkMin: 14, atkMax: 22, speed: 24, weaponSkillId: 'wpn_cyclone', reqLevel: 1, reqStr: 25, color: '#94a3b8', accent: '#f8fafc', iconType: 'sword' },
  { id: 'wpn_dk_2', name: '西洋劍', classId: 'dk', tier: 2, atkMin: 28, atkMax: 42, speed: 28, weaponSkillId: 'wpn_cyclone', reqLevel: 16, reqStr: 58, reqAgi: 28, color: '#cbd5e1', accent: '#fbbf24', iconType: 'sword' },
  { id: 'wpn_dk_3', name: '水晶流星', classId: 'dk', tier: 3, atkMin: 48, atkMax: 70, speed: 30, weaponSkillId: 'wpn_cyclone', reqLevel: 42, reqStr: 112, reqAgi: 48, color: '#38bdf8', accent: '#e0f2fe', iconType: 'sword' },
  { id: 'wpn_dk_4', name: '玄冰劍', classId: 'dk', tier: 4, atkMin: 78, atkMax: 112, speed: 34, weaponSkillId: 'wpn_cyclone', reqLevel: 80, reqStr: 185, reqAgi: 78, color: '#0284c7', accent: '#bae6fd', iconType: 'sword' },
  { id: 'wpn_dk_5', name: '破壞之劍', classId: 'dk', tier: 5, atkMin: 120, atkMax: 168, speed: 38, weaponSkillId: 'wpn_cyclone', reqLevel: 140, reqStr: 295, reqAgi: 120, color: '#b91c1c', accent: '#fcd34d', iconType: 'sword' },
  { id: 'wpn_dk_6', name: '屠龍刀', classId: 'dk', tier: 6, atkMin: 175, atkMax: 240, speed: 42, weaponSkillId: 'wpn_cyclone', reqLevel: 220, reqStr: 430, reqAgi: 170, color: '#7f1d1d', accent: '#fb923c', iconType: 'sword' },
  { id: 'wpn_dk_7', name: '大天使之劍', classId: 'dk', tier: 7, atkMin: 245, atkMax: 335, speed: 48, weaponSkillId: 'wpn_cyclone', reqLevel: 310, reqStr: 560, reqAgi: 220, color: '#f59e0b', accent: '#ffffff', iconType: 'sword' },

  // DW Staffs
  { id: 'wpn_dw_1', name: '骷髏杖', classId: 'dw', tier: 1, atkMin: 10, atkMax: 16, magicPct: 24, speed: 22, reqLevel: 1, reqEne: 26, color: '#64748b', accent: '#93c5fd', iconType: 'staff' },
  { id: 'wpn_dw_2', name: '天使杖', classId: 'dw', tier: 2, atkMin: 20, atkMax: 30, magicPct: 42, speed: 25, reqLevel: 18, reqEne: 66, color: '#e2e8f0', accent: '#60a5fa', iconType: 'staff' },
  { id: 'wpn_dw_3', name: '雷杖', classId: 'dw', tier: 3, atkMin: 34, atkMax: 50, magicPct: 64, speed: 28, reqLevel: 46, reqEne: 125, color: '#3b82f6', accent: '#fde047', iconType: 'staff' },
  { id: 'wpn_dw_4', name: '傳說之杖', classId: 'dw', tier: 4, atkMin: 56, atkMax: 78, magicPct: 92, speed: 32, reqLevel: 85, reqEne: 205, color: '#1d4ed8', accent: '#7dd3fc', iconType: 'staff' },
  { id: 'wpn_dw_5', name: '復活之杖', classId: 'dw', tier: 5, atkMin: 86, atkMax: 118, magicPct: 126, speed: 36, reqLevel: 145, reqEne: 315, color: '#7c3aed', accent: '#ddd6fe', iconType: 'staff' },
  { id: 'wpn_dw_6', name: '毀滅之杖', classId: 'dw', tier: 6, atkMin: 126, atkMax: 170, magicPct: 168, speed: 40, reqLevel: 225, reqEne: 450, color: '#0f172a', accent: '#22d3ee', iconType: 'staff' },
  { id: 'wpn_dw_7', name: '大天使之杖', classId: 'dw', tier: 7, atkMin: 180, atkMax: 245, magicPct: 220, speed: 45, reqLevel: 310, reqEne: 590, color: '#38bdf8', accent: '#ffffff', iconType: 'staff' },

  // FE Bows
  { id: 'wpn_fe_1', name: '短弓', classId: 'fe', tier: 1, atkMin: 13, atkMax: 21, speed: 28, weaponSkillId: 'wpn_triple_shot', reqLevel: 1, reqAgi: 24, color: '#854d0e', accent: '#86efac', iconType: 'bow' },
  { id: 'wpn_fe_2', name: '精靈之弓', classId: 'fe', tier: 2, atkMin: 26, atkMax: 40, speed: 32, weaponSkillId: 'wpn_triple_shot', reqLevel: 18, reqAgi: 62, color: '#059669', accent: '#a7f3d0', iconType: 'bow' },
  { id: 'wpn_fe_3', name: '銀翼之弓', classId: 'fe', tier: 3, atkMin: 46, atkMax: 68, speed: 36, weaponSkillId: 'wpn_triple_shot', reqLevel: 46, reqAgi: 120, color: '#94a3b8', accent: '#e0f2fe', iconType: 'bow' },
  { id: 'wpn_fe_4', name: '黃金之虎', classId: 'fe', tier: 4, atkMin: 74, atkMax: 108, speed: 40, weaponSkillId: 'wpn_triple_shot', reqLevel: 85, reqAgi: 195, color: '#d97706', accent: '#fef08a', iconType: 'bow' },
  { id: 'wpn_fe_5', name: '聖者之弩', classId: 'fe', tier: 5, atkMin: 114, atkMax: 162, speed: 44, weaponSkillId: 'wpn_triple_shot', reqLevel: 145, reqAgi: 300, color: '#0284c7', accent: '#bae6fd', iconType: 'bow' },
  { id: 'wpn_fe_6', name: '追月神弩', classId: 'fe', tier: 6, atkMin: 168, atkMax: 234, speed: 48, weaponSkillId: 'wpn_triple_shot', reqLevel: 225, reqAgi: 440, color: '#be185d', accent: '#fbcfe8', iconType: 'bow' },
  { id: 'wpn_fe_7', name: '大天使之弩', classId: 'fe', tier: 7, atkMin: 235, atkMax: 325, speed: 54, weaponSkillId: 'wpn_triple_shot', reqLevel: 310, reqAgi: 575, color: '#10b981', accent: '#ffffff', iconType: 'bow' },

  // MG Greatswords / Magic Blades
  { id: 'wpn_mg_1', name: '玄月魔劍', classId: 'mg', tier: 1, atkMin: 16, atkMax: 26, magicPct: 26, speed: 26, weaponSkillId: 'wpn_power_slash', reqLevel: 1, reqStr: 25, reqEne: 20, color: '#6d28d9', accent: '#d8b4fe', iconType: 'greatsword' },
  { id: 'wpn_mg_2', name: '雷神之劍', classId: 'mg', tier: 2, atkMin: 36, atkMax: 54, magicPct: 50, speed: 30, weaponSkillId: 'wpn_power_slash', reqLevel: 30, reqStr: 80, reqAgi: 48, color: '#2563eb', accent: '#7dd3fc', iconType: 'greatsword' },
  { id: 'wpn_mg_3', name: '奔雷劍', classId: 'mg', tier: 3, atkMin: 66, atkMax: 96, magicPct: 82, speed: 35, weaponSkillId: 'wpn_power_slash', reqLevel: 72, reqStr: 155, reqAgi: 90, color: '#4f46e5', accent: '#c084fc', iconType: 'greatsword' },
  { id: 'wpn_mg_4', name: '天雷劍', classId: 'mg', tier: 4, atkMin: 108, atkMax: 152, magicPct: 120, speed: 40, weaponSkillId: 'wpn_power_slash', reqLevel: 130, reqStr: 250, reqAgi: 140, color: '#7e22ce', accent: '#f0abfc', iconType: 'greatsword' },
  { id: 'wpn_mg_5', name: '幻月雷杖劍', classId: 'mg', tier: 5, atkMin: 162, atkMax: 226, magicPct: 168, speed: 45, weaponSkillId: 'wpn_power_slash', reqLevel: 210, reqStr: 370, reqAgi: 200, color: '#9a3412', accent: '#fb923c', iconType: 'greatsword' },
  { id: 'wpn_mg_6', name: '傲天魔神劍', classId: 'mg', tier: 6, atkMin: 235, atkMax: 328, magicPct: 225, speed: 50, weaponSkillId: 'wpn_power_slash', reqLevel: 300, reqStr: 510, reqAgi: 270, color: '#3b0764', accent: '#fde047', iconType: 'greatsword' },

  // DL Scepters
  { id: 'wpn_dl_1', name: '戰鬥權杖', classId: 'dl', tier: 1, atkMin: 16, atkMax: 25, speed: 25, weaponSkillId: 'wpn_force_wave', reqLevel: 1, reqStr: 24, reqCmd: 20, color: '#a16207', accent: '#fde047', iconType: 'scepter' },
  { id: 'wpn_dl_2', name: '聖師權杖', classId: 'dl', tier: 2, atkMin: 35, atkMax: 52, speed: 29, weaponSkillId: 'wpn_force_wave', reqLevel: 30, reqStr: 78, reqCmd: 45, color: '#ca8a04', accent: '#fef08a', iconType: 'scepter' },
  { id: 'wpn_dl_3', name: '王者權杖', classId: 'dl', tier: 3, atkMin: 64, atkMax: 92, speed: 34, weaponSkillId: 'wpn_force_wave', reqLevel: 72, reqStr: 150, reqCmd: 80, color: '#7e22ce', accent: '#fbbf24', iconType: 'scepter' },
  { id: 'wpn_dl_4', name: '至尊權杖', classId: 'dl', tier: 4, atkMin: 105, atkMax: 148, speed: 39, weaponSkillId: 'wpn_force_wave', reqLevel: 130, reqStr: 245, reqCmd: 120, color: '#991b1b', accent: '#fcd34d', iconType: 'scepter' },
  { id: 'wpn_dl_5', name: '大天使權杖', classId: 'dl', tier: 5, atkMin: 160, atkMax: 224, speed: 44, weaponSkillId: 'wpn_force_wave', reqLevel: 210, reqStr: 365, reqCmd: 170, color: '#f59e0b', accent: '#ffffff', iconType: 'scepter' },
  { id: 'wpn_dl_6', name: '神聖主宰權杖', classId: 'dl', tier: 6, atkMin: 232, atkMax: 322, speed: 49, weaponSkillId: 'wpn_force_wave', reqLevel: 300, reqStr: 500, reqCmd: 230, color: '#0ea5e9', accent: '#fef08a', iconType: 'scepter' },
];

for (const w of WEAPONS) {
  reg({
    id: w.id,
    name: w.name,
    category: 'weapon',
    slot: 'mainHand',
    tier: w.tier,
    classes: [w.classId],
    baseAtkMin: w.atkMin,
    baseAtkMax: w.atkMax,
    baseMagicPct: w.magicPct,
    baseSpeed: w.speed,
    weaponSkillId: w.weaponSkillId,
    req: {
      level: w.reqLevel,
      str: w.reqStr,
      agi: w.reqAgi,
      ene: w.reqEne,
      cmd: w.reqCmd,
      classes: [w.classId],
    },
    buyPrice: Math.round(700 + w.tier * w.tier * 2200),
    maxDurability: 60 + w.tier * 12,
    color: w.color,
    accentColor: w.accent,
    iconType: w.iconType,
    description: `${w.name}（第 ${w.tier} 階武器）。${w.weaponSkillId ? '附帶武器技能時解鎖專屬戰技。' : '魔導增幅專用。'}`,
  });
}

// ============================================================================
// 6. Offhand / Shields, Accessories, Wings & Pet Slot Preview
// ============================================================================
reg({
  id: 'shd_round',
  name: '圓盾',
  category: 'armor',
  slot: 'offHand',
  tier: 1,
  baseDef: 12,
  req: { level: 1, str: 20 },
  buyPrice: 900,
  maxDurability: 50,
  color: '#78716c',
  accentColor: '#d6d3d1',
  iconType: 'shield',
  description: '可靠的初階金屬圓盾，提供基礎防禦力。',
});

reg({
  id: 'shd_dragon',
  name: '龍之盾',
  category: 'armor',
  slot: 'offHand',
  tier: 4,
  baseDef: 42,
  req: { level: 65, str: 120 },
  buyPrice: 28000,
  maxDurability: 85,
  color: '#991b1b',
  accentColor: '#fbbf24',
  iconType: 'shield',
  description: '刻有古龍紋章的重盾，大幅提升防禦能力。',
});

reg({
  id: 'shd_grand_soul',
  name: '傳說之盾',
  category: 'armor',
  slot: 'offHand',
  tier: 5,
  baseDef: 58,
  req: { level: 110, ene: 150 },
  buyPrice: 54000,
  maxDurability: 95,
  color: '#1d4ed8',
  accentColor: '#93c5fd',
  iconType: 'shield',
  description: '法師與聖導偏愛的光輝魔盾，兼具防禦與魔力共鳴。',
});

reg({
  id: 'acc_neck_lightning',
  name: '雷之項鍊',
  category: 'accessory',
  slot: 'necklace',
  tier: 2,
  baseAtkMin: 4,
  baseAtkMax: 8,
  req: { level: 10 },
  buyPrice: 6500,
  maxDurability: 60,
  color: '#eab308',
  accentColor: '#fef08a',
  iconType: 'necklace',
  description: '蘊含雷電之力的項鍊，可隨機獲得武器池卓越詞條。',
});

reg({
  id: 'acc_ring_ice',
  name: '冰之戒指',
  category: 'accessory',
  slot: 'ring1',
  tier: 2,
  baseDef: 6,
  req: { level: 10 },
  buyPrice: 5500,
  maxDurability: 60,
  color: '#38bdf8',
  accentColor: '#e0f2fe',
  iconType: 'ring',
  description: '散發寒霜光澤的戒指，可裝備於左右戒欄並帶有防具池卓越詞條。',
});

reg({
  id: 'acc_ring_poison',
  name: '毒之戒指',
  category: 'accessory',
  slot: 'ring2',
  tier: 3,
  baseDef: 10,
  req: { level: 40 },
  buyPrice: 14000,
  maxDurability: 70,
  color: '#22c55e',
  accentColor: '#bbf7d0',
  iconType: 'ring',
  description: '抗毒防禦戒指，可裝備於左右戒欄並帶有防具池卓越詞條。',
});

// Wings (1st~3rd gen — unlocks Icarus! Full Chaos Machine synthesis arrives in Phase 2)
reg({
  id: 'wing_gen1_starter',
  name: '一代・奇蹟之翼',
  category: 'wings',
  slot: 'wings',
  tier: 2,
  baseDef: 18,
  wingDmgPct: 16,
  wingAbsorbPct: 14,
  req: { level: 1 },
  buyPrice: 35000,
  maxDurability: 120,
  color: '#38bdf8',
  accentColor: '#e0f2fe',
  iconType: 'wings',
  description: '一代光羽之翼：增傷 +16%、吸收傷害 +14%，裝備即可飛入「天空之城」。',
});

reg({
  id: 'wing_gen2_hero',
  name: '二代・飛龍神翼',
  category: 'wings',
  slot: 'wings',
  tier: 5,
  baseDef: 45,
  wingDmgPct: 30,
  wingAbsorbPct: 26,
  req: { level: 120 },
  buyPrice: 180000,
  maxDurability: 160,
  color: '#f59e0b',
  accentColor: '#fef08a',
  iconType: 'wings',
  description: '二代進階神翼：增傷 +30%、吸收傷害 +26%，飛行解鎖天空之城。',
});

reg({
  id: 'wing_gen3_storm',
  name: '三代・神鷹之翼',
  category: 'wings',
  slot: 'wings',
  tier: 7,
  baseDef: 85,
  wingDmgPct: 45,
  wingAbsorbPct: 40,
  req: { level: 260 },
  buyPrice: 650000,
  maxDurability: 220,
  color: '#a855f7',
  accentColor: '#fde047',
  iconType: 'wings',
  description: '三代終極聖翼：增傷 +45%、吸收傷害 +40%，散發神聖極光羽翼。',
});

// Phase 2 Pet slot preview item (Guardian Angel)
reg({
  id: 'pet_angel_preview',
  name: '守護天使 (體驗)',
  category: 'pet',
  slot: 'pet',
  tier: 2,
  baseDef: 10,
  wingAbsorbPct: 12,
  req: { level: 1 },
  buyPrice: 40000,
  maxDurability: 255,
  color: '#fde047',
  accentColor: '#ffffff',
  iconType: 'pet',
  description: '不扣耐久的小守護天使：額外吸收 12% 傷害（完整五隻寵物系統於第二期擴充）。',
});

export const ITEM_TEMPLATES: Record<string, ItemTemplate> = ITEMS;

export function getItemTemplate(id: string): ItemTemplate {
  const t = ITEMS[id];
  if (!t) throw new Error(`Unknown item template: ${id}`);
  return t;
}

export function getShopCatalog(classId: ClassId): ItemTemplate[] {
  const consumables = [
    ITEMS.pot_hp_small,
    ITEMS.pot_hp_large,
    ITEMS.pot_mp_small,
    ITEMS.pot_mp_large,
    ITEMS.jewel_bless,
    ITEMS.jewel_soul,
    ITEMS.jewel_life,
    ITEMS.jewel_chaos,
    ITEMS.wing_gen1_starter,
    ITEMS.pet_angel_preview,
    ITEMS.shd_round,
    ITEMS.acc_neck_lightning,
    ITEMS.acc_ring_ice,
  ];
  const classGear = Object.values(ITEMS).filter(
    (it) =>
      it.classes?.includes(classId) &&
      (it.category === 'weapon' || it.category === 'armor') &&
      it.tier <= 3
  );
  return [...consumables, ...classGear];
}

export function getLootPoolForLevel(monsterLevel: number): ItemTemplate[] {
  const maxTier =
    monsterLevel < 15
      ? 1
      : monsterLevel < 35
        ? 2
        : monsterLevel < 65
          ? 3
          : monsterLevel < 105
            ? 4
            : monsterLevel < 165
              ? 5
              : monsterLevel < 245
                ? 6
                : 8;
  const minTier = Math.max(1, maxTier - 2);
  return Object.values(ITEMS).filter(
    (it) =>
      (it.category === 'weapon' ||
        it.category === 'armor' ||
        it.category === 'accessory') &&
      it.tier >= minTier &&
      it.tier <= maxTier
  );
}
