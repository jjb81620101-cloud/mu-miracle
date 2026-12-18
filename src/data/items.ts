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

// ============================================================================
// 6.5. Chaos Weapons (瑪雅武器 — Entry point of the 1st–3rd Gen Wing Chain!)
// ============================================================================
reg({
  id: 'wpn_chaos_axe',
  name: '瑪雅龍斧',
  category: 'weapon',
  slot: 'mainHand',
  tier: 4,
  isChaosWeapon: true,
  classes: ['dk', 'mg'],
  baseAtkMin: 68,
  baseAtkMax: 102,
  baseSpeed: 36,
  weaponSkillId: 'wpn_cyclone',
  req: { level: 1, classes: ['dk', 'mg'] },
  buyPrice: 48000,
  maxDurability: 95,
  color: '#d97706',
  accentColor: '#fde047',
  iconType: 'sword',
  description: '瑪雅合成爐鍛造的黃金龍斧，亦可作為「一代翅膀」合成的核心基底材料。',
});

reg({
  id: 'wpn_chaos_staff',
  name: '瑪雅雷杖',
  category: 'weapon',
  slot: 'mainHand',
  tier: 4,
  isChaosWeapon: true,
  classes: ['dw', 'mg'],
  baseAtkMin: 46,
  baseAtkMax: 72,
  baseMagicPct: 86,
  baseSpeed: 34,
  req: { level: 1, classes: ['dw', 'mg'] },
  buyPrice: 48000,
  maxDurability: 95,
  color: '#0284c7',
  accentColor: '#fef08a',
  iconType: 'staff',
  description: '蘊含瑪雅雷電之力的秘法杖，亦可作為「一代翅膀」合成的核心基底材料。',
});

reg({
  id: 'wpn_chaos_bow',
  name: '瑪雅神弓',
  category: 'weapon',
  slot: 'mainHand',
  tier: 4,
  isChaosWeapon: true,
  classes: ['fe'],
  baseAtkMin: 64,
  baseAtkMax: 96,
  baseSpeed: 40,
  weaponSkillId: 'wpn_triple_shot',
  req: { level: 1, classes: ['fe'] },
  buyPrice: 48000,
  maxDurability: 95,
  color: '#059669',
  accentColor: '#fde047',
  iconType: 'bow',
  description: '瑪雅古樹與星金鍛造的神弓，亦可作為「一代翅膀」合成的核心基底材料。',
});

reg({
  id: 'wpn_chaos_scepter',
  name: '瑪雅聖杖',
  category: 'weapon',
  slot: 'mainHand',
  tier: 4,
  isChaosWeapon: true,
  classes: ['dl'],
  baseAtkMin: 66,
  baseAtkMax: 98,
  baseSpeed: 36,
  weaponSkillId: 'wpn_force_wave',
  req: { level: 1, classes: ['dl'] },
  buyPrice: 48000,
  maxDurability: 95,
  color: '#ca8a04',
  accentColor: '#ffffff',
  iconType: 'scepter',
  description: '聖導師專屬瑪雅權杖，亦可作為「一代翅膀」合成的核心基底材料。',
});

// ============================================================================
// 7. Synthesis Materials & Event Tickets
// ============================================================================
reg({
  id: 'mat_loch_feather',
  name: '洛克之羽',
  category: 'material',
  tier: 4,
  req: { level: 1 },
  buyPrice: 60000,
  maxDurability: 1,
  color: '#38bdf8',
  accentColor: '#e0f2fe',
  iconType: 'feather',
  description: '散發天藍色神聖光輝的珍稀羽翎，瑪雅合成爐鍛造「二代翅膀」的關鍵觸媒。',
});

reg({
  id: 'mat_condor_feather',
  name: '神鷹之羽',
  category: 'material',
  tier: 6,
  req: { level: 1 },
  buyPrice: 150000,
  maxDurability: 1,
  color: '#f59e0b',
  accentColor: '#fef08a',
  iconType: 'feather_gold',
  description: '燃燒金焰的傳說神鷹羽翼，瑪雅合成爐鍛造「三代翅膀」的終極觸媒。',
});

reg({
  id: 'ticket_blood_castle',
  name: '透明披風 +1 (血色城堡 1 階)',
  category: 'ticket',
  tier: 1,
  ticketFor: 'blood_castle',
  ticketTier: 1,
  req: { level: 1 },
  buyPrice: 20000,
  maxDurability: 1,
  color: '#f43f5e',
  accentColor: '#fecdd3',
  iconType: 'ticket',
  description: '於瑪雅合成爐鍛造或打怪掉落的「透明披風 +1」，用於進入經典副本「血色城堡」1 階（Lv.1+）。',
});

reg({
  id: 'ticket_devil_square',
  name: '惡魔廣場通行證 +1',
  category: 'ticket',
  tier: 1,
  ticketFor: 'devil_square',
  ticketTier: 1,
  req: { level: 1 },
  buyPrice: 20000,
  maxDurability: 1,
  color: '#a855f7',
  accentColor: '#e9d5ff',
  iconType: 'ticket',
  description: '於瑪雅合成爐鍛造或打怪掉落的「惡魔廣場通行證 +1」，用於挑戰限時波次「惡魔廣場」1 階（Lv.1+）。',
});

// Higher-tier Event Tickets (+2 ~ +5) for Blood Castle & Devil Square
const EXTRA_TICKET_TIERS: Array<{ tier: 2 | 3 | 4 | 5; reqLv: number; price: number }> = [
  { tier: 2, reqLv: 40, price: 35000 },
  { tier: 3, reqLv: 80, price: 65000 },
  { tier: 4, reqLv: 150, price: 110000 },
  { tier: 5, reqLv: 240, price: 180000 },
];

for (const tt of EXTRA_TICKET_TIERS) {
  reg({
    id: `ticket_bc_${tt.tier}`,
    name: `透明披風 +${tt.tier} (血色城堡 ${tt.tier} 階)`,
    category: 'ticket',
    tier: tt.tier,
    ticketFor: 'blood_castle',
    ticketTier: tt.tier,
    req: { level: tt.reqLv },
    buyPrice: tt.price,
    maxDurability: 1,
    color: '#fb7185',
    accentColor: '#ffe4e6',
    iconType: 'ticket',
    description: `血色城堡 ${tt.tier} 階入場門票（建議 Lv.${tt.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`,
  });

  reg({
    id: `ticket_ds_${tt.tier}`,
    name: `惡魔廣場通行證 +${tt.tier}`,
    category: 'ticket',
    tier: tt.tier,
    ticketFor: 'devil_square',
    ticketTier: tt.tier,
    req: { level: tt.reqLv },
    buyPrice: tt.price,
    maxDurability: 1,
    color: '#c084fc',
    accentColor: '#f3e8ff',
    iconType: 'ticket',
    description: `惡魔廣場 ${tt.tier} 階入場門票（建議 Lv.${tt.reqLv}+），可於瑪雅合成爐鍛造或由怪物掉落。`,
  });
}

// ============================================================================
// 7.5. Box of Kundun +1 ~ +5 (Golden Invasion & World Boss Drops) + Archangel Relic
// ============================================================================
const KUNDUN_BOX_TIERS: Array<{ tier: 1 | 2 | 3 | 4 | 5; gearDesc: string; price: number }> = [
  { tier: 1, gearDesc: '初階卓越裝備（1~2 詞條）與祝福／靈魂寶石', price: 35000 },
  { tier: 2, gearDesc: '中初階卓越裝備（1~3 詞條）與高階寶石', price: 65000 },
  { tier: 3, gearDesc: '中階卓越裝備（必定卓越＋機率幸運）與寶石／洛克之羽', price: 110000 },
  { tier: 4, gearDesc: '高階卓越裝備（高機率 2~3 詞條）與創造寶石／洛克之羽', price: 180000 },
  { tier: 5, gearDesc: '頂級卓越神裝（2~3 詞條＋高強化）與創造寶石／神鷹之羽', price: 300000 },
];

for (const kb of KUNDUN_BOX_TIERS) {
  reg({
    id: `box_kundun_${kb.tier}`,
    name: `昆頓寶盒 +${kb.tier}`,
    category: 'box',
    tier: kb.tier + 2,
    kundunBoxTier: kb.tier,
    req: { level: 1 },
    buyPrice: kb.price,
    maxDurability: 1,
    color: '#facc15',
    accentColor: '#fef9c3',
    iconType: 'kundun_box',
    description: `擊敗黃金怪或世界 BOSS 掉落的閃耀黃金寶盒！開啟必定獲得${kb.gearDesc}。`,
  });
}

reg({
  id: 'quest_archangel_weapon',
  name: '大天使聖潔武器',
  category: 'quest',
  tier: 5,
  req: { level: 1 },
  buyPrice: 0,
  maxDurability: 1,
  color: '#fef08a',
  accentColor: '#ffffff',
  iconType: 'archangel_weapon',
  description: '於血色城堡水晶雕像中取回的大天使聖物！請立即交回南側「大天使使者」完成副本結算。',
});

// ============================================================================
// 8. 1st ~ 3rd Gen Wings (Class-Deterministic Chain + Legacy Starter Compatibility)
// ============================================================================
reg({
  id: 'wing_gen1_starter',
  name: '一代・奇蹟之翼',
  category: 'wings',
  slot: 'wings',
  tier: 2,
  wingGen: 1,
  baseDef: 18,
  wingDmgPct: 16,
  wingAbsorbPct: 14,
  req: { level: 1 },
  buyPrice: 35000,
  maxDurability: 120,
  color: '#38bdf8',
  accentColor: '#e0f2fe',
  iconType: 'wings',
  description: '一代光羽之翼：增傷 +16%、吸收傷害 +14%，裝備即可飛入「天空之城」，亦可投入合成爐升級二代翅膀。',
});

interface WingBlueprint {
  id: string;
  name: string;
  gen: 1 | 2 | 3;
  classId: ClassId;
  def: number;
  dmgPct: number;
  absorbPct: number;
  reqLevel: number;
  color: string;
  accent: string;
  price: number;
}

const CLASS_WINGS: WingBlueprint[] = [
  // Gen 1 (Deterministic by Class)
  { id: 'wing_gen1_satan', name: '一代・惡魔之翼', gen: 1, classId: 'dk', def: 24, dmgPct: 18, absorbPct: 16, reqLevel: 1, color: '#dc2626', accent: '#fca5a5', price: 65000 },
  { id: 'wing_gen1_heaven', name: '一代・天使之翼', gen: 1, classId: 'dw', def: 22, dmgPct: 18, absorbPct: 16, reqLevel: 1, color: '#38bdf8', accent: '#e0f2fe', price: 65000 },
  { id: 'wing_gen1_elf', name: '一代・精靈之翼', gen: 1, classId: 'fe', def: 22, dmgPct: 18, absorbPct: 16, reqLevel: 1, color: '#10b981', accent: '#a7f3d0', price: 65000 },
  { id: 'wing_gen1_darkness', name: '一代・暗黑魔翼', gen: 1, classId: 'mg', def: 24, dmgPct: 19, absorbPct: 16, reqLevel: 1, color: '#9333ea', accent: '#e9d5ff', price: 65000 },
  { id: 'wing_gen1_lord', name: '一代・王者披風', gen: 1, classId: 'dl', def: 24, dmgPct: 19, absorbPct: 16, reqLevel: 1, color: '#d97706', accent: '#fef08a', price: 65000 },

  // Gen 2 (Deterministic by Class, crafted with Loch's Feather)
  { id: 'wing_gen2_dragon', name: '二代・飛龍之翼', gen: 2, classId: 'dk', def: 52, dmgPct: 32, absorbPct: 28, reqLevel: 80, color: '#ea580c', accent: '#fde047', price: 220000 },
  { id: 'wing_gen2_soul', name: '二代・魔魂之翼', gen: 2, classId: 'dw', def: 48, dmgPct: 32, absorbPct: 28, reqLevel: 80, color: '#2563eb', accent: '#7dd3fc', price: 220000 },
  { id: 'wing_gen2_spirit', name: '二代・聖靈之翼', gen: 2, classId: 'fe', def: 48, dmgPct: 32, absorbPct: 28, reqLevel: 80, color: '#059669', accent: '#fef08a', price: 220000 },
  { id: 'wing_gen2_darkness', name: '二代・暗黑之翼', gen: 2, classId: 'mg', def: 52, dmgPct: 33, absorbPct: 28, reqLevel: 80, color: '#7e22ce', accent: '#f0abfc', price: 220000 },
  { id: 'wing_gen2_lord', name: '二代・聖導披風', gen: 2, classId: 'dl', def: 52, dmgPct: 33, absorbPct: 28, reqLevel: 80, color: '#b45309', accent: '#fef08a', price: 220000 },

  // Gen 3 (Deterministic by Class, crafted with Condor's Feather)
  { id: 'wing_gen3_storm', name: '三代・暴風之翼', gen: 3, classId: 'dk', def: 92, dmgPct: 48, absorbPct: 42, reqLevel: 150, color: '#f59e0b', accent: '#ffffff', price: 680000 },
  { id: 'wing_gen3_space', name: '三代・時空之翼', gen: 3, classId: 'dw', def: 88, dmgPct: 48, absorbPct: 42, reqLevel: 150, color: '#06b6d4', accent: '#e0f2fe', price: 680000 },
  { id: 'wing_gen3_illusion', name: '三代・幻影之翼', gen: 3, classId: 'fe', def: 88, dmgPct: 48, absorbPct: 42, reqLevel: 150, color: '#ec4899', accent: '#fef08a', price: 680000 },
  { id: 'wing_gen3_ruin', name: '三代・破滅之翼', gen: 3, classId: 'mg', def: 92, dmgPct: 50, absorbPct: 42, reqLevel: 150, color: '#a855f7', accent: '#fde047', price: 680000 },
  { id: 'wing_gen3_emperor', name: '三代・帝王披風', gen: 3, classId: 'dl', def: 92, dmgPct: 50, absorbPct: 42, reqLevel: 150, color: '#eab308', accent: '#ffffff', price: 680000 },
];

for (const w of CLASS_WINGS) {
  const tier = w.gen === 1 ? 3 : w.gen === 2 ? 5 : 7;
  reg({
    id: w.id,
    name: w.name,
    category: 'wings',
    slot: 'wings',
    tier,
    wingGen: w.gen,
    classes: [w.classId],
    baseDef: w.def,
    wingDmgPct: w.dmgPct,
    wingAbsorbPct: w.absorbPct,
    req: { level: w.reqLevel, classes: [w.classId] },
    buyPrice: w.price,
    maxDurability: 140 + w.gen * 40,
    color: w.color,
    accentColor: w.accent,
    iconType: 'wings',
    description: `${w.gen}代職業專屬神翼：增傷 +${w.dmgPct}%、傷害吸收 +${w.absorbPct}%，穿戴即解鎖「天空之城」與飛行姿態！`,
  });
}

// Legacy Gen 2 compatibility alias
reg({
  id: 'wing_gen2_hero',
  name: '二代・飛龍神翼',
  category: 'wings',
  slot: 'wings',
  tier: 5,
  wingGen: 2,
  baseDef: 48,
  wingDmgPct: 32,
  wingAbsorbPct: 28,
  req: { level: 80 },
  buyPrice: 220000,
  maxDurability: 180,
  color: '#f59e0b',
  accentColor: '#fef08a',
  iconType: 'wings',
  description: '二代進階神翼：增傷 +32%、吸收傷害 +28%，飛行解鎖天空之城。',
});

// ============================================================================
// 9. Five Iconic MU Pets & Mounts (Never Lose Durability, Never Disappear!)
// ============================================================================
reg({
  id: 'pet_angel',
  name: '守護天使',
  category: 'pet',
  slot: 'pet',
  tier: 3,
  petKind: 'angel',
  petMode: 'follow',
  petAbsorbPct: 20,
  req: { level: 1 },
  buyPrice: 60000,
  maxDurability: 255,
  color: '#fde047',
  accentColor: '#ffffff',
  iconType: 'pet_angel',
  description: '隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。',
});

reg({
  id: 'pet_imp',
  name: '小惡魔',
  category: 'pet',
  slot: 'pet',
  tier: 3,
  petKind: 'imp',
  petMode: 'follow',
  petDmgPct: 30,
  req: { level: 1 },
  buyPrice: 60000,
  maxDurability: 255,
  color: '#ef4444',
  accentColor: '#fb923c',
  iconType: 'pet_imp',
  description: '狂暴的火焰小惡魔夥伴：傷害 +30%，不扣耐久、永不消失。',
});

reg({
  id: 'pet_uniria',
  name: '彩雲獸',
  category: 'pet',
  slot: 'pet',
  tier: 4,
  petKind: 'uniria',
  petMode: 'mount',
  petMoveSpeedBonus: 55,
  req: { level: 1 },
  buyPrice: 90000,
  maxDurability: 255,
  color: '#e0f2fe',
  accentColor: '#38bdf8',
  iconType: 'pet_uniria',
  description: '踏雲疾馳的獨角聖獸坐騎：移動速度大幅提升 (+55)，不扣耐久、永不消失，亦可合成恐龍獸。',
});

reg({
  id: 'pet_dinorant',
  name: '恐龍獸',
  category: 'pet',
  slot: 'pet',
  tier: 5,
  petKind: 'dinorant',
  petMode: 'mount',
  petDmgPct: 15,
  petAbsorbPct: 10,
  petMoveSpeedBonus: 65,
  petCanFlyIcarus: true,
  req: { level: 1 },
  buyPrice: 180000,
  maxDurability: 255,
  color: '#10b981',
  accentColor: '#fde047',
  iconType: 'pet_dinorant',
  description: '飛龍座騎恐龍獸：傷害 +15%、吸收 10% 傷害、移動 +65，且可直接飛往「天空之城」，不扣耐久、永不消失。',
});

reg({
  id: 'pet_fenrir',
  name: '炎狼獸',
  category: 'pet',
  slot: 'pet',
  tier: 7,
  petKind: 'fenrir',
  petMode: 'mount',
  petDmgPct: 20,
  petAbsorbPct: 10,
  petMoveSpeedBonus: 105,
  req: { level: 1 },
  buyPrice: 450000,
  maxDurability: 255,
  color: '#dc2626',
  accentColor: '#facc15',
  iconType: 'pet_fenrir',
  description: '奇蹟大陸最快王者坐騎「炎狼獸」：極速奔馳 (+105)、傷害 +20%、吸收 10%，不扣耐久、永不消失。',
});

// Legacy preview pet compatibility
reg({
  id: 'pet_angel_preview',
  name: '守護天使',
  category: 'pet',
  slot: 'pet',
  tier: 3,
  petKind: 'angel',
  petMode: 'follow',
  petAbsorbPct: 20,
  req: { level: 1 },
  buyPrice: 60000,
  maxDurability: 255,
  color: '#fde047',
  accentColor: '#ffffff',
  iconType: 'pet_angel',
  description: '隨侍身側的神聖守護天使：吸收 20% 傷害，不扣耐久、永不消失。',
});

// ============================================================================
// 10. Class Skill Books (Monster Drops -> Click in Bag to Learn, Level-only Gate)
// ============================================================================
interface SkillBookBlueprint {
  id: string;
  name: string;
  skillId: string;
  classes: ClassId[];
  reqLevel: number;
  tier: number;
  color: string;
  desc: string;
}

const SKILL_BOOKS: SkillBookBlueprint[] = [
  // DK
  { id: 'book_twisting_slash', name: '迴旋斬技能之石', skillId: 'twisting_slash', classes: ['dk', 'mg'], reqLevel: 1, tier: 1, color: '#f97316', desc: '點擊學習「迴旋斬」：高速旋風烈焰斬擊周圍所有敵人。' },
  { id: 'book_swell_life', name: '生命之光技能之石', skillId: 'swell_life', classes: ['dk'], reqLevel: 1, tier: 1, color: '#ef4444', desc: '點擊學習「生命之光」：戰吼大幅提升最大生命值。' },
  { id: 'book_death_stab', name: '襲風刺技能之石', skillId: 'death_stab', classes: ['dk'], reqLevel: 15, tier: 2, color: '#dc2626', desc: '點擊學習「襲風刺」：風暴穿刺造成爆發單體與近身傷害。' },
  { id: 'book_rageful_blow', name: '雷霆裂閃技能之石', skillId: 'rageful_blow', classes: ['dk'], reqLevel: 60, tier: 4, color: '#f59e0b', desc: '點擊學習「雷霆裂閃」：躍擊大地引發金色雷霆大範圍衝擊波。' },
  { id: 'book_knight_combo', name: '騎士連擊秘典', skillId: 'knight_combo', classes: ['dk'], reqLevel: 150, tier: 6, color: '#fde047', desc: '二轉騎士奧義書：學習「騎士連擊」，施放三段毀滅聖光爆裂！' },

  // DW
  { id: 'book_evil_spirits', name: '黑龍波魔法書', skillId: 'evil_spirits', classes: ['dw', 'mg'], reqLevel: 1, tier: 1, color: '#818cf8', desc: '點擊學習「黑龍波」：召喚暗黑魔龍大範圍橫掃全場。' },
  { id: 'book_soul_barrier', name: '守護之魂魔法書', skillId: 'soul_barrier', classes: ['dw'], reqLevel: 1, tier: 1, color: '#38bdf8', desc: '點擊學習「守護之魂」：張開奧術護盾大幅吸收傷害。' },
  { id: 'book_ice_storm', name: '冰風暴魔法書', skillId: 'ice_storm', classes: ['dw'], reqLevel: 18, tier: 2, color: '#0ea5e9', desc: '點擊學習「冰風暴」：降下漫天寒冰風暴重創範圍魔物。' },
  { id: 'book_hellfire', name: '地獄火魔法書', skillId: 'hellfire', classes: ['dw'], reqLevel: 35, tier: 3, color: '#f97316', desc: '點擊學習「地獄火」：引爆周身煉獄火海焚盡魔物。' },
  { id: 'book_nova_blast', name: '星辰一怒魔法書', skillId: 'nova_blast', classes: ['dw'], reqLevel: 150, tier: 6, color: '#60a5fa', desc: '二轉魔導師終極秘典：學習「星辰一怒」，釋放超新星大範圍轟炸！' },

  // FE
  { id: 'book_elf_atk_buff', name: '攻擊之光魔法書', skillId: 'elf_atk_buff', classes: ['fe'], reqLevel: 1, tier: 1, color: '#facc15', desc: '點擊學習「攻擊之光」：精靈祝福大幅強化攻擊力。' },
  { id: 'book_elf_def_buff', name: '防禦之光魔法書', skillId: 'elf_def_buff', classes: ['fe'], reqLevel: 8, tier: 1, color: '#38bdf8', desc: '點擊學習「防禦之光」：精靈聖光強化護甲防禦。' },
  { id: 'book_penetration', name: '穿透箭技能之石', skillId: 'penetration', classes: ['fe'], reqLevel: 20, tier: 2, color: '#34d399', desc: '點擊學習「穿透箭」：強力貫穿星辰神箭重創直線目標。' },
  { id: 'book_ice_arrow', name: '冰封箭技能之石', skillId: 'ice_arrow', classes: ['fe'], reqLevel: 80, tier: 5, color: '#22d3ee', desc: '點擊學習「冰封箭」：射出極寒冰晶箭炸裂大範圍寒霜傷害！' },

  // MG
  { id: 'book_flame_strike', name: '天雷閃魔法書', skillId: 'flame_strike', classes: ['mg'], reqLevel: 25, tier: 3, color: '#a855f7', desc: '點擊學習「天雷閃」：魔武雷火斬擊造成巨額能量傷害。' },
  { id: 'book_gigantic_storm', name: '閃電轟頂魔法書', skillId: 'gigantic_storm', classes: ['mg'], reqLevel: 120, tier: 6, color: '#e879f9', desc: '點擊學習「閃電轟頂」：召喚紫金雷暴覆蓋全場敵軍！' },

  // DL
  { id: 'book_dl_crit_cmd', name: '致命聖印卷軸', skillId: 'dl_crit_cmd', classes: ['dl'], reqLevel: 1, tier: 1, color: '#fbbf24', desc: '點擊學習「致命聖印」：聖導指揮技，大幅強化暴擊與爆發傷害。' },
  { id: 'book_earthshake', name: '聖極衝擊卷軸', skillId: 'earthshake', classes: ['dl'], reqLevel: 18, tier: 2, color: '#eab308', desc: '點擊學習「聖極衝擊」：戰意震地釋放大範圍神聖衝擊波。' },
  { id: 'book_fire_scream', name: '火舞旋風卷軸', skillId: 'fire_scream', classes: ['dl'], reqLevel: 90, tier: 5, color: '#f97316', desc: '點擊學習「火舞旋風」：召喚烈焰龍捲橫掃大片敵軍！' },
];

for (const sb of SKILL_BOOKS) {
  reg({
    id: sb.id,
    name: sb.name,
    category: 'skillbook',
    tier: sb.tier,
    classes: sb.classes,
    teachesSkillId: sb.skillId,
    req: { level: sb.reqLevel, classes: sb.classes },
    buyPrice: 4000 + sb.tier * 6500,
    maxDurability: 1,
    color: sb.color,
    accentColor: '#ffffff',
    iconType: 'skillbook',
    description: `${sb.desc}（需求：Lv.${sb.reqLevel}，背包點擊即可學習）`,
  });
}

export const ITEM_TEMPLATES: Record<string, ItemTemplate> = ITEMS;

export function getItemTemplate(id: string): ItemTemplate {
  const t = ITEMS[id];
  if (!t) throw new Error(`Unknown item template: ${id}`);
  return t;
}

export function getSkillBookTemplatesForClass(classId: ClassId): ItemTemplate[] {
  return Object.values(ITEMS).filter(
    (it) => it.category === 'skillbook' && it.classes?.includes(classId)
  );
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
    ITEMS.jewel_creation,
    ITEMS.mat_loch_feather,
    ITEMS.shd_round,
    ITEMS.acc_neck_lightning,
    ITEMS.acc_ring_ice,
  ];
  const classGear = Object.values(ITEMS).filter(
    (it) =>
      it.classes?.includes(classId) &&
      (it.category === 'weapon' || it.category === 'armor') &&
      !it.isChaosWeapon &&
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
      !it.isChaosWeapon &&
      it.tier >= minTier &&
      it.tier <= maxTier
  );
}
