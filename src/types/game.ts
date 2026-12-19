// ============================================================================
// MU奇蹟 (MU Miracle) — Core Type Definitions (Phase 1 + Phase 2-4 Hooks)
// ============================================================================

export type ClassId = 'dk' | 'dw' | 'fe' | 'mg' | 'dl';

/** 0 = base class, 1 = 2nd job (Lv.150, DK/DW/FE only), 2 = 3rd Master (Lv.400) */
export type JobTier = 0 | 1 | 2;

export type StatKey = 'str' | 'agi' | 'vit' | 'ene' | 'cmd';

export interface BaseStats {
  str: number;
  agi: number;
  vit: number;
  ene: number;
  cmd: number;
}

export interface DerivedStats {
  maxHp: number;
  maxMp: number;
  physAtkMin: number;
  physAtkMax: number;
  magicAtkMin: number;
  magicAtkMax: number;
  defense: number;
  defenseRate: number;
  attackSpeed: number; // attacks per second multiplier
  moveSpeed: number; // px/s
  critRate: number; // 0..1
  excRate: number; // 0..1
  damageReduction: number; // 0..0.75
  damageReflect: number; // 0..0.5
  hpOnKillRatio: number; // fraction of maxHp
  mpOnKillRatio: number; // fraction of maxMp
  zenBonusRatio: number; // extra gold ratio
  wingDmgBonus: number; // from wings
  wingDmgAbsorb: number; // from wings
  petDmgBonus: number; // from pets/mounts (Imp/Dinorant/Fenrir)
  petDmgAbsorb: number; // from pets/mounts (Angel/Dinorant/Fenrir)
  petMoveSpeedBonus: number; // from mounts (Uniria/Dinorant/Fenrir)
  canFlyIcarus: boolean; // true if wings OR Dinorant equipped
  setBonusDesc: string[];
}

export type EquipSlot =
  | 'mainHand'
  | 'offHand'
  | 'helm'
  | 'armor'
  | 'pants'
  | 'gloves'
  | 'boots'
  | 'wings'
  | 'pet'
  | 'necklace'
  | 'ring1'
  | 'ring2';

export type ItemCategory =
  | 'weapon'
  | 'armor'
  | 'wings'
  | 'pet'
  | 'accessory'
  | 'jewel'
  | 'potion'
  | 'quest'
  | 'material'
  | 'skillbook'
  | 'ticket'
  | 'box';

export type PetKind = 'angel' | 'imp' | 'uniria' | 'dinorant' | 'fenrir';
export type PetMode = 'follow' | 'mount';

export type JewelType = 'bless' | 'soul' | 'life' | 'chaos' | 'creation';

export type PotionType = 'hp_small' | 'hp_medium' | 'hp_large' | 'mp_small' | 'mp_medium' | 'mp_large';

export type ExcellentPool = 'weapon' | 'armor';

export type WeaponExcId =
  | 'exc_rate_10'
  | 'atk_lvl_20'
  | 'atk_pct_2'
  | 'atk_spd_7'
  | 'kill_hp'
  | 'kill_mp';

export type ArmorExcId =
  | 'hp_pct_4'
  | 'mp_pct_4'
  | 'dmg_dec_4'
  | 'reflect_5'
  | 'def_rate_10'
  | 'zen_40';

export type ExcellentAffixId = WeaponExcId | ArmorExcId;

export interface ExcellentAffixDef {
  id: ExcellentAffixId;
  pool: ExcellentPool;
  label: string;
  shortLabel: string;
}

export interface ItemRequirements {
  level: number;
  str?: number;
  agi?: number;
  ene?: number;
  cmd?: number;
  classes?: ClassId[];
}

export interface ItemTemplate {
  id: string;
  name: string;
  category: ItemCategory;
  slot?: EquipSlot;
  tier: number; // 1..8 for armor sets / weapons
  setId?: string;
  setName?: string;
  classes?: ClassId[];
  baseAtkMin?: number;
  baseAtkMax?: number;
  baseMagicPct?: number;
  baseDef?: number;
  baseSpeed?: number;
  isChaosWeapon?: boolean;
  wingGen?: 1 | 2 | 3;
  wingDmgPct?: number;
  wingAbsorbPct?: number;
  petKind?: PetKind;
  petMode?: PetMode;
  petDmgPct?: number;
  petAbsorbPct?: number;
  petMoveSpeedBonus?: number;
  petCanFlyIcarus?: boolean;
  teachesSkillId?: string;
  ticketFor?: 'blood_castle' | 'devil_square';
  ticketTier?: 1 | 2 | 3 | 4 | 5;
  kundunBoxTier?: 1 | 2 | 3 | 4 | 5;
  weaponSkillId?: string; // innate weapon skill when hasSkill === true
  jewelType?: JewelType;
  potionType?: PotionType;
  restoreAmount?: number;
  questTokenFor?: 'job2' | 'job3';
  req: ItemRequirements;
  buyPrice: number;
  maxDurability: number;
  color: string;
  accentColor: string;
  iconType: string;
  description: string;
}

export interface ItemInstance {
  uid: string;
  templateId: string;
  quantity: number; // stackable for jewels/potions/quest tokens
  enhanceLevel: number; // 0..15
  optionLevel: number; // 0, 4, 8, 12, 16 (Life jewel +追加)
  hasLuck: boolean; // +5% crit, +25% enhance rate
  hasSkill: boolean; // unlocks weapon innate skill
  excellentAffixes: ExcellentAffixId[]; // 0..3 affixes
  durability: number;
  maxDurability: number;
}

export type SkillVisualType =
  | 'slash'
  | 'twisting_slash'
  | 'cyclone'
  | 'death_stab'
  | 'evil_spirits'
  | 'ice_storm'
  | 'hellfire'
  | 'triple_shot'
  | 'penetration'
  | 'power_slash'
  | 'flame_strike'
  | 'fire_burst'
  | 'earthshake'
  | 'buff_heal'
  | 'buff_atk'
  | 'buff_def'
  | 'buff_life'
  | 'buff_barrier'
  | 'buff_crit'
  | 'rageful_blow'
  | 'knight_combo'
  | 'nova_blast'
  | 'ice_arrow'
  | 'gigantic_storm'
  | 'fire_scream';

export interface SkillDef {
  id: string;
  name: string;
  classes: ClassId[];
  isWeaponSkill?: boolean;
  bookItemId?: string; // skill book template ID that teaches this skill
  reqJobTier?: JobTier;
  isBuff?: boolean;
  isHeal?: boolean;
  buffType?: 'atk' | 'def' | 'life' | 'barrier' | 'crit';
  buffDuration?: number;
  mpCost: number;
  cooldown: number; // seconds (AG folded into cooldown)
  range: number; // px
  aoeRadius: number; // px, 0 = single / cone
  dmgMultiplier: number; // 1.0 = 100%
  useMagic: boolean;
  reqLevel: number;
  reqStr?: number;
  reqAgi?: number;
  reqEne?: number;
  reqCmd?: number;
  visual: SkillVisualType;
  color: string;
  description: string;
}

export type MapId =
  | 'lorencia'
  | 'devias'
  | 'dungeon'
  | 'atlans'
  | 'losttower'
  | 'icarus'
  | 'blood_castle'
  | 'devil_square'
  | 'chaos_castle'
  | 'illusion_temple';

export type BiomeType =
  | 'grass_fortress'
  | 'snow_village'
  | 'dungeon_crypt'
  | 'atlans_sea'
  | 'lost_tower'
  | 'icarus_sky'
  | 'blood_castle'
  | 'devil_square'
  | 'chaos_castle'
  | 'illusion_temple';

export interface PortalDef {
  id: string;
  x: number;
  y: number;
  radius: number;
  targetMap: MapId;
  targetX: number;
  targetY: number;
  label: string;
}

export interface NpcDef {
  id: string;
  name: string;
  title: string;
  role: 'shop' | 'priestess' | 'blacksmith' | 'goblin_preview' | 'chaos_goblin' | 'archangel';
  x: number;
  y: number;
  color: string;
}

export interface MonsterSpotDef {
  id: string;
  name: string;
  x: number;
  y: number;
  radius: number;
  monsterIds: string[];
  count: number;
  isBossSpot?: boolean;
}

export interface ObstacleDef {
  x: number;
  y: number;
  radius: number;
  kind: 'tree' | 'rock' | 'pillar' | 'house' | 'coral' | 'crystal' | 'statue' | 'brazier' | 'pine';
  scale: number;
  variant: number;
}

export interface MapDef {
  id: MapId;
  name: string;
  subtitle: string;
  biome: BiomeType;
  width: number;
  height: number;
  walkReqLevel: number;
  warpReqLevel: number;
  warpCost: number;
  requiresWings?: boolean;
  spawnX: number;
  spawnY: number;
  safeZone: { x: number; y: number; radius: number };
  portals: PortalDef[];
  npcs: NpcDef[];
  spots: MonsterSpotDef[];
  obstacles: ObstacleDef[];
  palette: {
    groundBase: string;
    groundAlt: string;
    groundAccent: string;
    pathColor: string;
    fogColor: string;
    ambientTint: string;
  };
}

export interface MonsterTemplate {
  id: string;
  name: string;
  mapId: MapId;
  level: number;
  maxHp: number;
  atkMin: number;
  atkMax: number;
  defense: number;
  exp: number;
  zenMin: number;
  zenMax: number;
  moveSpeed: number;
  aggroRange: number;
  attackRange: number;
  attackCooldown: number;
  aggressive: boolean;
  isBoss?: boolean;
  isGolden?: boolean;
  isWorldBoss?: boolean;
  kundunBoxTier?: 1 | 2 | 3 | 4 | 5;
  isObjective?: 'bc_gate' | 'bc_statue';
  radius: number;
  bodyStyle:
    | 'spider'
    | 'dragon_bud'
    | 'skeleton'
    | 'bull'
    | 'yeti'
    | 'ice_queen'
    | 'gorgon'
    | 'bahamut'
    | 'valkyrie'
    | 'hydra'
    | 'death_knight'
    | 'balrog'
    | 'phoenix'
    | 'drakan'
    | 'golden_goblin'
    | 'golden_titan'
    | 'golden_dragon'
    | 'golden_lizard'
    | 'ice_golem'
    | 'kundun'
    | 'bc_gate'
    | 'bc_statue';
  colorPrimary: string;
  colorSecondary: string;
  glowColor?: string;
}

export interface ActiveBuff {
  type: 'atk' | 'def' | 'life' | 'barrier' | 'crit';
  value: number;
  remaining: number;
  duration: number;
  sourceName: string;
}

export interface ClassChangeState {
  questStage: 'none' | 'job2_active' | 'job2_done' | 'job3_active' | 'job3_done';
  tokenCount: number;
  requiredTokens: number;
}

export type AutoLootCategory =
  | 'zen'
  | 'materials'
  | 'skillbooks'
  | 'normalEquip'
  | 'excellentEquip'
  | 'luckOptionEquip'
  | 'potions';

export interface AutoLootFilter {
  ownClassOnly: boolean;
  zen: boolean;
  materials: boolean;
  skillbooks: boolean;
  normalEquip: boolean;
  excellentEquip: boolean;
  luckOptionEquip: boolean;
  potions: boolean;
}

export type AutoSellMode = 'on_pickup' | 'bag_threshold';

export interface AutoSellConfig {
  enabled: boolean;
  mode: AutoSellMode;
  bagThresholdPct: number; // 0.5..0.95
  sellNormalWhite: boolean;
  sellLowTierEquip: boolean;
  maxSellTier: number; // 1..5
  sellNoLuckNoOptOnly: boolean;
  sellLowerPowerEquip: boolean;
  sellLowerPowerIncludeExcellent: boolean;
  protectRareItems: boolean; // default true: protects excellent, tier>=6, enhance>=7 (+ hard protection on jewels/feathers/books/boxes/tickets/quest/wings/pets/chaos weapons)
}

export type PerformanceMode = 'auto' | 'power_saver' | 'high';

export interface AutoSettings {
  autoHunt: boolean;
  autoPotion: boolean;
  hpThreshold: number; // 0.1..0.9
  mpThreshold: number; // 0.1..0.9
  autoLoot: boolean;
  autoBuff: boolean;
  offlineHuntEnabled?: boolean;
  performanceMode?: PerformanceMode;
  useGlbModels?: boolean;
  lootFilter: AutoLootFilter;
  autoSell: AutoSellConfig;
}

export interface PlayerSaveData {
  name: string;
  classId: ClassId;
  jobTier: JobTier;
  level: number; // 1..400
  masterLevel: number; // Reserved for Master Level post-400
  masterPoints: number;
  exp: number;
  zen: number;
  stats: BaseStats;
  freeStatPoints: number;
  hp: number;
  mp: number;
  mapId: MapId;
  x: number;
  y: number;
  equipment: Partial<Record<EquipSlot, ItemInstance>>;
  inventory: ItemInstance[]; // Main bag (page 0) + expanded storage tabs (pages 1..2)
  storagePagesUnlocked: number; // 1..3 (simplified warehouse = expanded inventory)
  learnedSkills: string[]; // skill IDs unlocked by starter or Skill Books
  skillBar: string[]; // up to 5 skill IDs
  classChange: ClassChangeState;
  masterBranches?: { defense: number; skill: number; attack: number };
  autoSettings: AutoSettings;
  killsTotal: number;
  playTimeSeconds: number;
}

export interface SaveEnvelope {
  version: number;
  savedAt: number;
  player: PlayerSaveData;
  /** Reserved extension buckets for Phases 2, 3, and 4 */
  extensions: {
    phase2?: Phase2ExtensionState;
    phase3?: Phase3ExtensionState;
    phase4?: Phase4ExtensionState;
  };
}

// ============================================================================
// Reserved Extension Interfaces for Phases 2–4 (Clean Plug-in Contracts)
// ============================================================================

export interface Phase2ExtensionState {
  chaosMachineUnlocked: boolean;
  learnedSkillBooks: string[];
  ownedPets: string[];
  wingCraftHistory: number;
}

export type DailyQuestCategory = 'kill' | 'event' | 'collect';

export interface DailyQuestRecord {
  id: string;
  category: DailyQuestCategory;
  title: string;
  description: string;
  target: number;
  progress: number;
  claimed: boolean;
  rewardExp: number;
  rewardZen: number;
  rewardItemId?: string;
  rewardItemQty?: number;
}

export interface WorldBossTimerRecord {
  bossId: string;
  nextSpawnAt: number;
  active: boolean;
  lastDefeatedAt?: number;
}

export interface Phase3ExtensionState {
  dailyQuestsDate?: string;
  dailyLastResetAt?: number;
  dailyQuests?: DailyQuestRecord[];
  dailyQuestProgress: Record<string, number>;
  goldenInvasionNextAt?: number;
  goldenInvasionEndsAt?: number;
  worldBossNextAt?: number;
  worldBossStates?: Record<string, WorldBossTimerRecord>;
  bloodCastleTierCleared: number;
  bloodCastleBestSec?: number;
  devilSquareBestScore: number;
  devilSquareBestWave?: number;
  devilSquareBestRank?: number;
  goldenKillsTotal?: number;
  worldBossKillsTotal?: number;
}

export interface AiPartyMemberRecord {
  id: string;
  name: string;
  classId: ClassId;
  level: number;
  roleTag?: string;
}

export type GuildQuestPeriod = 'daily' | 'weekly';
export type GuildQuestKind = 'kill' | 'event' | 'donate' | 'arena';

export interface GuildQuestRecord {
  id: string;
  period: GuildQuestPeriod;
  kind: GuildQuestKind;
  title: string;
  description: string;
  target: number;
  progress: number;
  claimed: boolean;
  rewardContribution: number;
  rewardGuildExp: number;
  rewardZen: number;
  rewardItemId?: string;
  rewardItemQty?: number;
}

export interface GuildMemberRecord {
  id: string;
  name: string;
  classId: ClassId;
  level: number;
  rank: '會長' | '副會長' | '戰團長' | '精銳成員';
  status: string;
  weeklyContribution: number;
  isPlayer: boolean;
  isSimulated: boolean;
}

export interface GuildState {
  id: string;
  name: string;
  motto: string;
  level: number;
  exp: number;
  contribution: number;
  joinedAt: number;
  isSimulated: boolean;
  members: GuildMemberRecord[];
  dailyQuestsDate: string;
  weeklyQuestsKey: string;
  quests: GuildQuestRecord[];
}

export interface PkSimState {
  /** -2 = 聖光英雄, -1 = 正義守護, 0 = 良民白名, 1 = 警戒橘名, 2 = 紅名魔頭, 3+ = 深紅惡魔 */
  pkScore: number;
  simDuelCount: number;
  washKillsProgress: number;
}

export type SimulatedChatChannel = 'world' | 'guild' | 'party' | 'event';

export interface SimulatedChatMessage {
  id: string;
  channel: SimulatedChatChannel;
  sender: string;
  text: string;
  timestamp: number;
  isSimulated: boolean;
}

export interface Phase4ExtensionState {
  aiPartyMembers: AiPartyMemberRecord[];
  guild?: GuildState | null;
  guildName?: string;
  guildContribution: number;
  chaosCastleWins: number;
  chaosCastleBestRank?: number;
  illusionTempleWins: number;
  illusionTempleGoalsTotal?: number;
  pkSim: PkSimState;
  chatLog?: SimulatedChatMessage[];
}

export interface GlowTierSpec {
  tier: number;
  label: string;
  minLevel: number;
  maxLevel: number;
  tintColor: string;
  auraColor: string;
  intensity: number; // 0..1
  particleCount: number;
  ringCount: number;
}
