import { CLASSES } from '../data/classes';
import { ARMOR_EXC_IDS, WEAPON_EXC_IDS } from '../data/excellent';
import {
  getItemTemplate,
  getLootPoolForLevel,
  getSkillBookTemplatesForClass,
} from '../data/items';
import type {
  ClassId,
  ExcellentAffixId,
  ExcellentPool,
  ItemInstance,
  MonsterTemplate,
  PlayerSaveData,
} from '../types/game';

let nextItemSeq = 1;

export function createItemUid(): string {
  nextItemSeq += 1;
  return `it_${Date.now().toString(36)}_${nextItemSeq.toString(36)}`;
}

export function getExcellentPoolForItem(templateId: string): ExcellentPool | null {
  const tpl = getItemTemplate(templateId);
  if (tpl.category === 'weapon' || tpl.slot === 'necklace') return 'weapon';
  if (tpl.category === 'armor' || tpl.slot === 'ring1' || tpl.slot === 'ring2') return 'armor';
  return null;
}

/**
 * Roll 1..3 unique excellent affixes from the appropriate weapon or armor pool.
 * Distribution: 1 affix common (62%), 2 affixes rare (28%), 3 affixes ultra-rare (10%).
 */
export function rollExcellentAffixes(
  poolType: ExcellentPool,
  forcedCount?: number,
  rng: () => number = Math.random
): ExcellentAffixId[] {
  const source: ExcellentAffixId[] =
    poolType === 'weapon' ? [...WEAPON_EXC_IDS] : [...ARMOR_EXC_IDS];

  let count = forcedCount;
  if (count === undefined) {
    const r = rng();
    if (r < 0.62) count = 1;
    else if (r < 0.9) count = 2;
    else count = 3;
  }
  count = Math.max(1, Math.min(3, count));

  // Fisher-Yates partial shuffle
  for (let i = source.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = source[i];
    source[i] = source[j];
    source[j] = tmp;
  }
  return source.slice(0, count);
}

export function createItemInstance(
  templateId: string,
  options: {
    quantity?: number;
    enhanceLevel?: number;
    optionLevel?: number;
    hasLuck?: boolean;
    hasSkill?: boolean;
    excellentAffixes?: ExcellentAffixId[];
  } = {}
): ItemInstance {
  const tpl = getItemTemplate(templateId);
  return {
    uid: createItemUid(),
    templateId,
    quantity: options.quantity ?? 1,
    enhanceLevel: options.enhanceLevel ?? 0,
    optionLevel: options.optionLevel ?? 0,
    hasLuck: options.hasLuck ?? false,
    hasSkill: options.hasSkill ?? false,
    excellentAffixes: options.excellentAffixes ?? [],
    durability: tpl.maxDurability,
    maxDurability: tpl.maxDurability,
  };
}

export interface GroundDropSpec {
  zen?: number;
  item?: ItemInstance;
  beamColor: string;
  beamStrength: number; // 0 = no pillar, 1 = standard, 2 = excellent/jewel
  label: string;
}

export function getDropBeamVisual(item: ItemInstance): { color: string; strength: number } {
  const tpl = getItemTemplate(item.templateId);
  if (tpl.category === 'box') return { color: '#facc15', strength: 2.6 };
  if (tpl.category === 'quest') return { color: '#f59e0b', strength: 2.4 };
  if (tpl.category === 'material') return { color: '#38bdf8', strength: 2.2 };
  if (tpl.category === 'skillbook') return { color: '#06b6d4', strength: 2.0 };
  if (tpl.category === 'ticket') return { color: '#c084fc', strength: 1.9 };
  if (tpl.category === 'jewel') return { color: '#e879f9', strength: 2.0 };
  if (item.excellentAffixes.length > 0) return { color: '#22c55e', strength: 2.2 };
  if (tpl.isChaosWeapon || tpl.category === 'wings' || tpl.category === 'pet') {
    return { color: '#f59e0b', strength: 2.1 };
  }
  // White / normal equipment (non-excellent, non-special) does NOT emit light beams or glow
  if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'accessory') {
    return { color: '#94a3b8', strength: 0 };
  }
  return { color: '#ef4444', strength: 0 };
}

/**
 * Generates generous mobile-paced MU drops on monster death:
 * - Always Zen
 * - Generous chance for Jewels (Bless/Soul/Life/Chaos/Creation)
 * - Generous chance for Equipment with Luck / Weapon Skill / +Opt / 1-3 Excellent affixes
 * - Quest token drops when player has active 2nd/3rd job quest
 */
export function rollMonsterDrops(
  monster: MonsterTemplate,
  player: PlayerSaveData,
  zenBonusRatio: number,
  rng: () => number = Math.random
): GroundDropSpec[] {
  const drops: GroundDropSpec[] = [];

  // 1. Zen drop
  const baseZen =
    monster.zenMin + Math.floor(rng() * (monster.zenMax - monster.zenMin + 1));
  const finalZen = Math.max(1, Math.round(baseZen * (1 + zenBonusRatio)));
  drops.push({
    zen: finalZen,
    beamColor: '#facc15',
    beamStrength: 0,
    label: `${finalZen.toLocaleString()} Zen`,
  });

  // 1.5. Phase 3: Guaranteed Box of Kundun (+1 ~ +5) for Golden Monsters & World Bosses!
  if ((monster.isGolden || monster.isWorldBoss) && monster.kundunBoxTier) {
    const boxId = `box_kundun_${monster.kundunBoxTier}`;
    const boxItem = createItemInstance(boxId);
    const boxTpl = getItemTemplate(boxId);
    drops.push({
      item: boxItem,
      beamColor: '#facc15',
      beamStrength: 2.6,
      label: `🎁 ${boxTpl.name}`,
    });
    if (monster.isWorldBoss) {
      // World Bosses also guarantee an extra high-tier Jewel or Feather!
      const wbBonusId =
        monster.kundunBoxTier >= 5
          ? 'mat_condor_feather'
          : monster.kundunBoxTier >= 4
            ? 'mat_loch_feather'
            : 'jewel_creation';
      const wbBonus = createItemInstance(wbBonusId);
      const wbTpl = getItemTemplate(wbBonusId);
      drops.push({
        item: wbBonus,
        beamColor: '#f59e0b',
        beamStrength: 2.5,
        label: `👑 ${wbTpl.name}`,
      });
    }
  }

  // 1.6. Phase 3: Tiered Event Ticket Drops (Blood Castle Cloak / Devil Square Invitation)
  if (!monster.isObjective && rng() < (monster.isBoss ? 0.35 : 0.08)) {
    const ticketTier: 1 | 2 | 3 | 4 | 5 =
      monster.level >= 220
        ? 5
        : monster.level >= 140
          ? 4
          : monster.level >= 75
            ? 3
            : monster.level >= 35
              ? 2
              : 1;
    const isBc = rng() < 0.5;
    const ticketId = isBc
      ? ticketTier === 1
        ? 'ticket_blood_castle'
        : `ticket_bc_${ticketTier}`
      : ticketTier === 1
        ? 'ticket_devil_square'
        : `ticket_ds_${ticketTier}`;
    const ticketItem = createItemInstance(ticketId);
    const ticketTpl = getItemTemplate(ticketId);
    drops.push({
      item: ticketItem,
      beamColor: isBc ? '#f43f5e' : '#c084fc',
      beamStrength: 1.9,
      label: `🎫 ${ticketTpl.name}`,
    });
  }

  // 2. Quest token drop (simplified Lv.150 2nd job & Lv.400 3rd Master token drop)
  const clsDef = CLASSES[player.classId];
  const needsJob2Token =
    (player.classChange.questStage === 'job2_active' ||
      (player.level >= 150 && player.jobTier === 0 && clsDef.hasSecondJob)) &&
    player.classChange.tokenCount < 3;
  const needsJob3Token =
    (player.classChange.questStage === 'job3_active' ||
      (player.level >= 400 && player.jobTier < 2)) &&
    player.classChange.tokenCount < 5;

  if (needsJob2Token && monster.level >= 25 && rng() < (monster.isBoss ? 0.9 : 0.4)) {
    const token = createItemInstance('token_job2');
    drops.push({
      item: token,
      beamColor: '#f59e0b',
      beamStrength: 2.2,
      label: '帝王之書殘頁',
    });
  } else if (needsJob3Token && monster.level >= 80 && rng() < (monster.isBoss ? 0.9 : 0.35)) {
    const token = createItemInstance('token_job3');
    drops.push({
      item: token,
      beamColor: '#a855f7',
      beamStrength: 2.4,
      label: '天魔神魂結晶',
    });
  }

  // 2.5. Wing Synthesis Feathers (Loch's Feather Lv.50+, Condor's Feather Lv.100+)
  if (monster.level >= 100 && rng() < (monster.isBoss ? 0.45 : 0.06)) {
    const feather = createItemInstance('mat_condor_feather');
    drops.push({
      item: feather,
      beamColor: '#f59e0b',
      beamStrength: 2.3,
      label: '神鷹之羽',
    });
  } else if (monster.level >= 50 && rng() < (monster.isBoss ? 0.45 : 0.08)) {
    const feather = createItemInstance('mat_loch_feather');
    drops.push({
      item: feather,
      beamColor: '#38bdf8',
      beamStrength: 2.2,
      label: '洛克之羽',
    });
  }

  // 2.6. Class Skill Book Drops (generous mobile pace, strongly prefers unlearned class books)
  const bookChance = monster.isBoss ? 0.55 : 0.14;
  if (rng() < bookChance) {
    const classBooks = getSkillBookTemplatesForClass(player.classId).filter(
      (b) => b.req.level <= Math.max(25, monster.level + 25)
    );
    if (classBooks.length > 0) {
      const unlearned = classBooks.filter(
        (b) => b.teachesSkillId && !player.learnedSkills.includes(b.teachesSkillId)
      );
      const pickList = unlearned.length > 0 ? unlearned : classBooks;
      const chosenBook = pickList[Math.floor(rng() * pickList.length)];
      const bookItem = createItemInstance(chosenBook.id);
      drops.push({
        item: bookItem,
        beamColor: '#06b6d4',
        beamStrength: 2.0,
        label: `📖 ${chosenBook.name}`,
      });
    }
  }

  // 3. Potion drop (22%)
  if (rng() < 0.22) {
    const isHp = rng() < 0.62;
    const isLarge = monster.level >= 35;
    const potId = isHp
      ? isLarge
        ? 'pot_hp_large'
        : 'pot_hp_small'
      : isLarge
        ? 'pot_mp_large'
        : 'pot_mp_small';
    const pot = createItemInstance(potId, { quantity: 1 + Math.floor(rng() * 2) });
    const tpl = getItemTemplate(potId);
    drops.push({
      item: pot,
      beamColor: tpl.color,
      beamStrength: 0,
      label: tpl.name,
    });
  }

  // 4. Jewel drop (Boss 55%, normal 9% — generous mobile rhythm)
  const jewelChance = monster.isBoss ? 0.55 : 0.09;
  if (rng() < jewelChance) {
    const r = rng();
    const jewelId =
      r < 0.36
        ? 'jewel_bless'
        : r < 0.64
          ? 'jewel_soul'
          : r < 0.82
            ? 'jewel_life'
            : r < 0.95
              ? 'jewel_chaos'
              : 'jewel_creation';
    const jewel = createItemInstance(jewelId);
    const tpl = getItemTemplate(jewelId);
    drops.push({
      item: jewel,
      beamColor: '#e879f9',
      beamStrength: 2.1,
      label: tpl.name,
    });
  }

  // 5. Equipment drop (Boss 95%, normal 26%, weighted toward player's class 65%)
  const gearChance = monster.isBoss ? 0.95 : 0.26;
  if (rng() < gearChance) {
    const pool = getLootPoolForLevel(monster.level);
    if (pool.length > 0) {
      const classPool = pool.filter(
        (it) => !it.classes || it.classes.includes(player.classId as ClassId)
      );
      const pickPool = classPool.length > 0 && rng() < 0.68 ? classPool : pool;
      const chosen = pickPool[Math.floor(rng() * pickPool.length)];

      const excPool = getExcellentPoolForItem(chosen.id);
      const excChance = monster.isBoss ? 0.68 : 0.28; // Generous mobile drop rate!
      const isExc = excPool !== null && rng() < excChance;
      const excAffixes = isExc && excPool ? rollExcellentAffixes(excPool, undefined, rng) : [];
      const hasLuck = rng() < (isExc ? 0.48 : 0.3);
      const hasSkill = Boolean(chosen.weaponSkillId) && rng() < (isExc ? 0.72 : 0.5);
      const optRoll = rng();
      const optionLevel = optRoll < 0.15 ? 8 : optRoll < 0.4 ? 4 : 0;
      const enhRoll = rng();
      const enhanceLevel = enhRoll < 0.08 ? 3 : enhRoll < 0.22 ? 2 : enhRoll < 0.42 ? 1 : 0;

      const item = createItemInstance(chosen.id, {
        enhanceLevel,
        optionLevel,
        hasLuck,
        hasSkill,
        excellentAffixes: excAffixes,
      });
      const beam = getDropBeamVisual(item);
      const prefix = excAffixes.length > 0 ? '卓越 ' : '';
      const suffix = enhanceLevel > 0 ? ` +${enhanceLevel}` : '';
      drops.push({
        item,
        beamColor: beam.color,
        beamStrength: beam.strength,
        label: `${prefix}${chosen.name}${suffix}`,
      });
    }
  }

  return drops;
}

export function getMaxInventorySlots(storagePagesUnlocked: number): number {
  return Math.max(1, Math.min(3, storagePagesUnlocked)) * 24;
}

export function addItemToInventory(player: PlayerSaveData, item: ItemInstance): boolean {
  const tpl = getItemTemplate(item.templateId);
  const stackable =
    tpl.category === 'jewel' ||
    tpl.category === 'potion' ||
    tpl.category === 'quest' ||
    tpl.category === 'material' ||
    tpl.category === 'skillbook' ||
    tpl.category === 'ticket' ||
    tpl.category === 'box';

  if (stackable) {
    const existing = player.inventory.find((i) => i.templateId === item.templateId);
    if (existing) {
      existing.quantity += item.quantity;
      return true;
    }
  }

  const maxSlots = getMaxInventorySlots(player.storagePagesUnlocked);
  if (player.inventory.length >= maxSlots) return false;
  player.inventory.push(item);
  return true;
}
