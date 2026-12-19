import { CHAOS_RECIPES, type ChaosRecipeCategory } from '../data/chaosRecipes';
import { CLASS_LIST, CLASSES, getClassDisplayName } from '../data/classes';
import { getGlowTier } from '../data/enhancement';
import {
  BLOOD_CASTLE_TIERS,
  DEVIL_SQUARE_TIERS,
  WORLD_BOSS_BLUEPRINTS,
} from '../data/events';
import { ALL_EXC_AFFIXES, getExcellentRarityLabel } from '../data/excellent';
import { getItemTemplate, getShopCatalog } from '../data/items';
import { MAP_ORDER, MAPS } from '../data/maps';
import type { GameWorld } from '../engine/world';
import {
  AI_PARTY_ROSTER,
  MAX_AI_TEAMMATES,
} from '../systems/aiParty';
import {
  batchSellExcellentByTier,
  batchSellNormalWhiteInBag,
  computeItemSellValue,
  getSellableExcellentByTier,
  isHardProtectedFromAutoSell,
  isNormalWhiteEquipment,
  shouldAutoSellItem,
} from '../systems/autoLoot';
import { executeChaosRecipe, previewChaosRecipe } from '../systems/chaosMachine';
import {
  acceptClassChangeQuest,
  allocateMasterBranch,
  completeClassChangeQuest,
  getClassChangeStatus,
} from '../systems/classChange';
import {
  claimDailyQuestReward,
  ensureDailyQuestsCurrent,
  getMsUntilMidnight,
  recordDailyQuestProgress,
} from '../systems/dailyQuests';
import {
  applyJewelOfLife,
  countJewels,
  executeEnhance,
  previewEnhance,
  previewLifeOption,
} from '../systems/enhancement';
import {
  CASTLE_SIEGE_SKIP_NOTICE,
  claimGuildQuestReward,
  createPlayerGuild,
  donateToGuild,
  ensureGuildQuestsCurrent,
  getGuildLevelBonus,
  GUILD_DONATE_CONTRIBUTION,
  GUILD_DONATE_ZEN_COST,
  guildExpRequiredForLevel,
  joinPresetGuild,
  leaveGuild,
  SIMULATED_GUILD_PRESETS,
} from '../systems/guild';
import {
  countTicketsForTier,
  type InstanceRewardSummary,
} from '../systems/instances';
import { openKundunBox } from '../systems/kundunBox';
import {
  allocateStat,
  getStatResetCost,
  resetPlayerStats,
} from '../systems/leveling';
import {
  addItemToInventory,
  createItemInstance,
  getMaxInventorySlots,
} from '../systems/loot';
import {
  generateLocalAiChatReply,
  getPkStageSpec,
  PK_STAGE_SPECS,
  pushSimulatedChat,
  resetPkToNeutral,
  simulateHeroDeed,
  simulatePkDuel,
} from '../systems/pkSim';
import {
  checkSkillBookLearn,
  getClassSkills,
  isSkillLearned,
  learnSkillBookFromInventory,
  toggleSkillInBar,
} from '../systems/skillBooks';
import {
  canFlyToIcarus,
  checkItemRequirements,
  compareEquipmentItems,
  estimateEquipmentPower,
  getEquippedPetTemplate,
  getItemEffectiveStats,
  resolveDefaultComparisonSlot,
} from '../systems/stats';
import {
  computeHeroCombatPower,
  type LeaderboardEntry,
  type LeaderboardSortMode,
} from '../systems/supabaseOnline';
import {
  estimateOfflineRates,
  formatOfflineDuration,
  type OfflineHuntSummary,
} from '../systems/offlineHunt';
import { formatCountdownMs } from '../systems/worldEvents';
import type {
  ClassId,
  EquipSlot,
  ItemInstance,
  SimulatedChatChannel,
  StatKey,
} from '../types/game';
import { renderMinimapCanvas } from './minimap';

export type ModalType =
  | null
  | 'character'
  | 'inventory'
  | 'enhance'
  | 'chaos_goblin'
  | 'events'
  | 'social'
  | 'instance_result'
  | 'teleport'
  | 'shop'
  | 'minimap'
  | 'priestess'
  | 'auto_config'
  | 'leaderboard'
  | 'offline_reward';

export type ChaosTabType = ChaosRecipeCategory | 'enhance_high';
export type EventsTabType =
  | 'hotspots'
  | 'daily'
  | 'blood_castle'
  | 'devil_square'
  | 'chaos_castle'
  | 'illusion_temple';
export type SocialTabType = 'party' | 'guild' | 'pk_chat';
export type AutoConfigTabType = 'loot_sell' | 'potions';

const SLOT_LABELS: Array<{ slot: EquipSlot; label: string }> = [
  { slot: 'mainHand', label: '主武器' },
  { slot: 'offHand', label: '副手/盾' },
  { slot: 'helm', label: '頭盔' },
  { slot: 'armor', label: '鎧甲' },
  { slot: 'pants', label: '護腿' },
  { slot: 'gloves', label: '護手' },
  { slot: 'boots', label: '戰靴' },
  { slot: 'wings', label: '翅膀' },
  { slot: 'pet', label: '寵物' },
  { slot: 'necklace', label: '項鍊' },
  { slot: 'ring1', label: '左戒' },
  { slot: 'ring2', label: '右戒' },
];

export interface PanelCallbacks {
  onToast: (msg: string, tone?: 'info' | 'gold' | 'green' | 'danger') => void;
  onSwitchClass: (classId: ClassId) => void;
  onRefresh: () => void;
}

export class PanelManager {
  activeModal: ModalType = null;
  selectedItemUid: string | null = null;
  selectedCompareRingSlot: 'ring1' | 'ring2' | null = null;
  selectedBagPage = 0;
  quickSellExcTier = 3;
  quickSellProtectHighEnh = true; // 0 = main bag, 1..2 = expanded storage tabs
  enhanceTargetUid: string | null = null;
  chaosTab: ChaosTabType = 'wings';
  eventsTab: EventsTabType = 'hotspots';
  socialTab: SocialTabType = 'party';
  autoConfigTab: AutoConfigTabType = 'loot_sell';
  leaderboardTab: LeaderboardSortMode | 'online' = 'devil_square';
  private leaderboardRows: LeaderboardEntry[] = [];
  private leaderboardLoading = false;
  private leaderboardError: string | null = null;
  private leaderboardFetchedOnce = false;
  chatChannel: SimulatedChatChannel = 'world';
  instanceResult: InstanceRewardSummary | null = null;
  lastKundunReveal: string | null = null;
  chaosForgeState: 'idle' | 'forging' | 'success' | 'fail' = 'idle';
  chaosForgeMessage = '放入固定配方材料，公開顯示機率與費用，開始瑪雅鍛造！';
  bigMinimapCanvas: HTMLCanvasElement | null = null;

  private readonly host: HTMLElement;
  private readonly world: GameWorld;
  private readonly cb: PanelCallbacks;

  constructor(host: HTMLElement, world: GameWorld, cb: PanelCallbacks) {
    this.host = host;
    this.world = world;
    this.cb = cb;
  }

  offlineReward: OfflineHuntSummary | null = null;

  openInstanceResult(summary: InstanceRewardSummary): void {
    this.instanceResult = summary;
    this.open('instance_result');
  }

  openOfflineReward(summary: OfflineHuntSummary): void {
    this.offlineReward = summary;
    this.open('offline_reward');
  }

  open(modal: ModalType): void {
    this.activeModal = modal;
    if ((modal === 'enhance' || modal === 'chaos_goblin') && !this.enhanceTargetUid) {
      this.enhanceTargetUid =
        this.world.player.equipment.mainHand?.uid ??
        this.world.player.equipment.armor?.uid ??
        null;
    }
    if (modal === 'chaos_goblin') {
      this.chaosForgeState = 'idle';
    }
    this.render();
  }

  close(): void {
    this.activeModal = null;
    this.bigMinimapCanvas = null;
    this.host.innerHTML = '';
  }

  render(): void {
    if (!this.activeModal) {
      this.host.innerHTML = '';
      this.bigMinimapCanvas = null;
      return;
    }

    const titleMap: Record<Exclude<ModalType, null>, string> = {
      character: '⚔️ 角色屬性、技能與轉職',
      inventory: '🎒 背包紙娃娃與擴充倉庫',
      enhance: '💎 寶石強化與追加系統',
      chaos_goblin: '🔥 瑪雅哥布林合成爐 (Chaos Goblin)',
      events: '🌟 世界熱點、副本與模擬競技場',
      social: '👥 本機模擬社交中心（AI組隊・公會・PK展示）',
      instance_result: '🏆 活動結算與獎勵領取',
      teleport: '🌀 奇蹟大陸傳送陣',
      shop: '🛒 城鎮商店與裝備修理',
      minimap: `🗺️ ${this.world.map.name} 全景小地圖（點擊尋路）`,
      priestess: '✨ 冰風谷祭司賽維娜 · 轉職聖殿',
      auto_config: '⚙️ 掛機拾取・自動賣出設定',
      leaderboard: '🏆 全服即時排行榜 · 多人在線',
      offline_reward: '🌙 離線自動掛機收益結算',
    };

    const backdrop = document.createElement('div');
    backdrop.className = 'mu-modal-backdrop';
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });

    const modal = document.createElement('div');
    modal.className = 'mu-modal';

    const header = document.createElement('div');
    header.className = 'mu-modal-header';
    const h3 = document.createElement('h3');
    h3.className = 'mu-modal-title';
    h3.textContent = titleMap[this.activeModal];
    const closeBtn = document.createElement('button');
    closeBtn.className = 'mu-close-btn';
    closeBtn.textContent = '✕';
    closeBtn.addEventListener('click', () => this.close());
    header.append(h3, closeBtn);

    const body = document.createElement('div');
    body.className = 'mu-modal-body';

    switch (this.activeModal) {
      case 'character':
        this.renderCharacter(body);
        break;
      case 'inventory':
        this.renderInventory(body);
        break;
      case 'enhance':
        this.renderEnhance(body);
        break;
      case 'chaos_goblin':
        this.renderChaosGoblin(body);
        break;
      case 'events':
        this.renderEventsCenter(body);
        break;
      case 'social':
        this.renderSocialHub(body);
        break;
      case 'instance_result':
        this.renderInstanceResult(body);
        break;
      case 'teleport':
        this.renderTeleport(body);
        break;
      case 'shop':
        this.renderShop(body);
        break;
      case 'minimap':
        this.renderBigMinimap(body);
        break;
      case 'priestess':
        this.renderPriestess(body);
        break;
      case 'auto_config':
        this.renderAutoConfig(body);
        break;
      case 'leaderboard':
        this.renderLeaderboard(body);
        break;
      case 'offline_reward':
        this.renderOfflineReward(body);
        break;
    }

    modal.append(header, body);
    backdrop.append(modal);
    this.host.innerHTML = '';
    this.host.append(backdrop);
  }

  private renderCharacter(body: HTMLElement): void {
    const p = this.world.player;
    const d = this.world.derived;
    const cls = CLASSES[p.classId];

    // Section 1: Summary & Stat Allocation
    const statSec = document.createElement('div');
    statSec.className = 'mu-section';
    statSec.innerHTML = `
      <div class="mu-section-title">
        <span>${p.name} · ${getClassDisplayName(p.classId, p.jobTier)} (Lv.${p.level}/400)</span>
        <span style="color:#4ade80">剩餘點數：${p.freeStatPoints}</span>
      </div>
      <div class="mu-list-sub">每級獲得 ${cls.pointsPerLevel} 點屬性 · 大師等級預留：Lv.${p.masterLevel}</div>
    `;

    const statDefs: Array<{ key: StatKey; label: string; desc: string }> = [
      { key: 'str', label: '力量 STR', desc: '物理攻擊 / 裝備門檻' },
      { key: 'agi', label: '敏捷 AGI', desc: '防禦 / 攻速 / 弓攻 / 防率' },
      { key: 'vit', label: '體力 VIT', desc: '最大生命 HP' },
      { key: 'ene', label: '智力 ENE', desc: '魔法攻擊 / MP / 智弓光環' },
    ];
    if (cls.hasCommand) {
      statDefs.push({ key: 'cmd', label: '統率 CMD', desc: '聖導專屬・指揮技 / 暴擊' });
    }

    for (const s of statDefs) {
      const row = document.createElement('div');
      row.className = 'mu-stat-row';
      row.innerHTML = `
        <div>
          <strong>${s.label}</strong>：<span style="color:#fde047;font-weight:800">${p.stats[s.key]}</span>
          <div class="mu-list-sub">${s.desc}</div>
        </div>
      `;
      const btns = document.createElement('div');
      btns.className = 'mu-stat-btns';
      for (const amt of [1, 10]) {
        const b = document.createElement('button');
        b.className = 'mu-btn sm';
        b.textContent = `+${amt}`;
        b.disabled = p.freeStatPoints < amt;
        b.addEventListener('click', () => {
          if (allocateStat(p, s.key, amt)) {
            this.world.recomputeStats();
            this.world.markDirty();
            this.render();
          }
        });
        btns.append(b);
      }
      row.append(btns);
      statSec.append(row);
    }

    const resetCost = getStatResetCost(p.level);
    const resetBtn = document.createElement('button');
    resetBtn.className = 'mu-btn secondary sm';
    resetBtn.textContent =
      resetCost === 0
        ? '🔄 免費無懲罰洗點 (Lv.50 前免費)'
        : `🔄 無懲罰洗點 (${resetCost.toLocaleString()} Zen)`;
    resetBtn.addEventListener('click', () => {
      const res = resetPlayerStats(p);
      if (res.ok) {
        this.world.recomputeStats();
        this.world.markDirty();
        this.cb.onToast('屬性點數已完整歸還，可自由重配流派！', 'green');
        this.render();
      } else {
        this.cb.onToast(res.reason ?? '洗點失敗', 'danger');
      }
    });
    statSec.append(resetBtn);
    body.append(statSec);

    // Section 2: Derived Combat Stats
    const derSec = document.createElement('div');
    derSec.className = 'mu-section';
    derSec.innerHTML = `
      <div class="mu-section-title"><span>實戰衍生屬性</span><span>擊殺：${p.killsTotal}</span></div>
      <div class="mu-derived-grid">
        <div class="mu-derived-cell"><span>物理攻擊</span><strong>${d.physAtkMin} ~ ${d.physAtkMax}</strong></div>
        <div class="mu-derived-cell"><span>魔法攻擊</span><strong>${d.magicAtkMin} ~ ${d.magicAtkMax}</strong></div>
        <div class="mu-derived-cell"><span>防禦力</span><strong>${d.defense}</strong></div>
        <div class="mu-derived-cell"><span>防禦成功率</span><strong>${d.defenseRate}</strong></div>
        <div class="mu-derived-cell"><span>攻擊速度</span><strong>${d.attackSpeed.toFixed(2)}x</strong></div>
        <div class="mu-derived-cell"><span>暴擊機率</span><strong style="color:#facc15">${Math.round(d.critRate * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>卓越一擊率</span><strong style="color:#4ade80">${Math.round(d.excRate * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>傷害減少</span><strong>${Math.round(d.damageReduction * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>傷害反射</span><strong>${Math.round(d.damageReflect * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>翅膀增傷/吸收</span><strong>+${Math.round(d.wingDmgBonus * 100)}% / ${Math.round(d.wingDmgAbsorb * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>寵物增傷/吸收</span><strong style="color:#fde047">+${Math.round(d.petDmgBonus * 100)}% / ${Math.round(d.petDmgAbsorb * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>移動 / 天空飛行</span><strong style="color:#38bdf8">${Math.round(d.moveSpeed)} · ${d.canFlyIcarus ? '✓可飛' : '✕無翼'}</strong></div>
      </div>
      ${
        d.setBonusDesc.length > 0
          ? `<div class="mu-exc-list">${d.setBonusDesc.map((s) => `★ ${s}`).join('<br>')}</div>`
          : `<div class="mu-list-sub">穿戴同系列防具 2/4/5 件可觸發套裝加成</div>`
      }
    `;
    body.append(derSec);

    // Section 2.5: Class Skills & Learned Skill Books Management
    const skillSec = document.createElement('div');
    skillSec.className = 'mu-section';
    const classSkills = getClassSkills(p);
    skillSec.innerHTML = `
      <div class="mu-section-title">
        <span>📖 職業技能與技能書習得</span>
        <span class="mu-list-sub">快捷列 ${p.skillBar.length}/5</span>
      </div>
      <div class="mu-list-sub">怪物掉落職業技能書，於背包點擊學習（門檻簡化為等級），習得後可自由配置至快捷列。</div>
    `;
    for (const sk of classSkills) {
      const learned = isSkillLearned(p, sk.id);
      const slotted = p.skillBar.includes(sk.id);
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong style="color:${learned ? sk.color : '#64748b'}">${sk.name} ${learned ? '' : '(未習得)'}</strong>
          <span class="mu-list-sub">${sk.description}</span>
          <span class="mu-list-sub">需求 Lv.${sk.reqLevel}${sk.reqJobTier ? ' · 需二轉' : ''} ｜ ${sk.mpCost} MP ｜ 冷卻 ${sk.cooldown}s</span>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = `mu-btn sm ${slotted ? 'success' : 'secondary'}`;
      btn.textContent = !learned ? '待打書' : slotted ? '✓ 快捷列' : '配置';
      btn.disabled = !learned;
      btn.addEventListener('click', () => {
        const res = toggleSkillInBar(p, sk.id);
        this.world.markDirty();
        this.cb.onToast(res.message, res.ok ? 'gold' : 'info');
        this.cb.onRefresh();
        this.render();
      });
      row.append(btn);
      skillSec.append(row);
    }
    body.append(skillSec);

    // Section 3: Class Change & 3rd Master Tree
    const ccSec = document.createElement('div');
    ccSec.className = 'mu-section';
    const ccStatus = getClassChangeStatus(p);
    ccSec.innerHTML = `
      <div class="mu-section-title"><span>轉職進度（二轉 Lv.150 / 三轉大師 Lv.400）</span></div>
      <div style="font-size:12px">${ccStatus.summary}</div>
    `;
    const ccActions = document.createElement('div');
    ccActions.className = 'mu-card-actions';
    const ccBtn = document.createElement('button');
    ccBtn.className = 'mu-btn sm';
    ccBtn.textContent = '✨ 開啟祭司轉職介面';
    ccBtn.addEventListener('click', () => this.open('priestess'));
    ccActions.append(ccBtn);

    if (p.mapId !== 'devias' && p.level >= 15) {
      const warpDeviasBtn = document.createElement('button');
      warpDeviasBtn.className = 'mu-btn sm secondary';
      warpDeviasBtn.textContent = '❄️ 前往冰風谷祭司';
      warpDeviasBtn.addEventListener('click', () => {
        const res = this.world.changeMap('devias', { viaWarp: true, x: 520, y: 1185 });
        if (res.ok) this.close();
      });
      ccActions.append(warpDeviasBtn);
    }
    ccSec.append(ccActions);

    if (p.jobTier >= 2) {
      ccSec.append(this.buildMasterTreeWidget());
    }
    body.append(ccSec);

    // Section 4: Switch / Try All 5 Classic Classes
    const clsSec = document.createElement('div');
    clsSec.className = 'mu-section';
    clsSec.innerHTML = `<div class="mu-section-title"><span>切換 / 重開五大經典職業</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'mu-class-grid';
    for (const c of CLASS_LIST) {
      const card = document.createElement('div');
      card.className = `mu-class-card ${c.id === p.classId ? 'active' : ''}`;
      card.innerHTML = `
        <div>
          <strong style="color:${c.accentColor}">${c.names[0]}</strong>
          <span class="mu-list-sub"> (${c.pointsPerLevel}點/級${c.hasSecondJob ? '' : ' · 無二轉直三轉'})</span>
          <div class="mu-list-sub">${c.description}</div>
        </div>
      `;
      const btn = document.createElement('button');
      btn.className = 'mu-btn sm secondary';
      btn.textContent = c.id === p.classId ? '目前職業' : '選擇';
      btn.disabled = c.id === p.classId;
      btn.addEventListener('click', () => {
        this.cb.onSwitchClass(c.id);
        this.render();
      });
      card.append(btn);
      grid.append(card);
    }
    clsSec.append(grid);
    body.append(clsSec);
  }

  private renderInventory(body: HTMLElement): void {
    const p = this.world.player;

    // 1. 12-Slot Paperdoll
    const pdSec = document.createElement('div');
    pdSec.className = 'mu-section';
    pdSec.innerHTML = `<div class="mu-section-title"><span>裝備紙娃娃（12 格）</span><span class="mu-zen-txt">${p.zen.toLocaleString()} Zen</span></div>`;

    const pdGrid = document.createElement('div');
    pdGrid.className = 'mu-paperdoll';
    for (const s of SLOT_LABELS) {
      const item = p.equipment[s.slot];
      const box = document.createElement('div');
      const isExc = Boolean(item && item.excellentAffixes.length > 0);
      box.className = `mu-slot-box ${isExc ? 'excellent' : ''} ${item && item.uid === this.selectedItemUid ? 'selected' : ''}`;
      if (item) {
        const tpl = getItemTemplate(item.templateId);
        box.innerHTML = `
          ${item.enhanceLevel > 0 ? `<span class="mu-slot-enh">+${item.enhanceLevel}</span>` : ''}
          <span class="mu-slot-tag">${s.label}</span>
          <span class="mu-slot-name ${isExc ? 'exc' : ''}">${tpl.name}</span>
        `;
        box.addEventListener('click', () => {
          this.selectedItemUid = item.uid;
          this.selectedCompareRingSlot = null;
          this.render();
        });
      } else {
        box.innerHTML = `<span class="mu-slot-tag">${s.label}</span><span class="mu-list-sub">空</span>`;
      }
      pdGrid.append(box);
    }
    pdSec.append(pdGrid);
    body.append(pdSec);

    // 2. Selected Item Large Detail Tooltip Card (+ recent Kundun Box reveal banner)
    if (this.lastKundunReveal) {
      const rev = document.createElement('div');
      rev.className = 'mu-kundun-reveal';
      rev.textContent = this.lastKundunReveal;
      body.append(rev);
    }
    const selectedInfo = this.findItemByUid(this.selectedItemUid);
    if (selectedInfo) {
      body.append(this.buildItemDetailCard(selectedInfo.item, selectedInfo.equippedSlot));
    }

    // 3. Bag & Expanded Storage Tabs (warehouse simplified as expandable bag pages)
    const bagSec = document.createElement('div');
    bagSec.className = 'mu-section';
    const maxSlots = getMaxInventorySlots(p.storagePagesUnlocked);
    bagSec.innerHTML = `
      <div class="mu-section-title">
        <span>背包與擴充倉庫（${p.inventory.length}/${maxSlots}）</span>
        <button class="mu-btn sm secondary" id="btn-bag-auto-cfg">⚙ 拾取／賣出設定</button>
      </div>
    `;
    bagSec.querySelector('#btn-bag-auto-cfg')?.addEventListener('click', () => {
      this.autoConfigTab = 'loot_sell';
      this.open('auto_config');
    });

    const tabRow = document.createElement('div');
    tabRow.className = 'mu-bag-tabs';
    for (let page = 0; page < 3; page++) {
      const unlocked = page < p.storagePagesUnlocked;
      const tb = document.createElement('button');
      tb.className = `mu-btn sm ${this.selectedBagPage === page ? '' : 'secondary'}`;
      if (unlocked) {
        tb.textContent = page === 0 ? '主背包' : `擴充倉 ${page}`;
        tb.addEventListener('click', () => {
          this.selectedBagPage = page;
          this.render();
        });
      } else {
        const cost = page === 1 ? 15000 : 40000;
        tb.textContent = `🔓 擴充倉 ${page} (${cost.toLocaleString()} Zen)`;
        tb.addEventListener('click', () => {
          if (p.zen < cost) {
            this.cb.onToast(`金幣不足（需 ${cost.toLocaleString()} Zen）`, 'danger');
            return;
          }
          p.zen -= cost;
          p.storagePagesUnlocked = Math.min(3, p.storagePagesUnlocked + 1);
          this.selectedBagPage = page;
          this.world.markDirty();
          this.cb.onToast(`成功解鎖擴充倉庫第 ${page} 頁！`, 'gold');
          this.render();
        });
      }
      tabRow.append(tb);
    }
    bagSec.append(tabRow);

    // Quick One-Click Sell Bar: sell Excellent gear by tier (1..8) + one-click white gear sell
    const excCandidates = getSellableExcellentByTier(p, this.quickSellExcTier, {
      protectHighEnhance: this.quickSellProtectHighEnh,
    });
    const excEstZen = excCandidates.reduce((sum, it) => sum + computeItemSellValue(it), 0);
    const whiteCandidates = p.inventory.filter(
      (it) =>
        isNormalWhiteEquipment(it) &&
        !isHardProtectedFromAutoSell(it) &&
        (!this.quickSellProtectHighEnh || it.enhanceLevel < 7)
    );
    const whiteEstZen = whiteCandidates.reduce((sum, it) => sum + computeItemSellValue(it), 0);

    const quickSellBar = document.createElement('div');
    quickSellBar.className = 'mu-quick-sell-bar';
    quickSellBar.innerHTML = `
      <div class="mu-quick-sell-row">
        <select id="bag-sell-exc-tier" class="mu-tier-select" aria-label="選擇一鍵賣出卓越階級">
          ${[1, 2, 3, 4, 5, 6, 7, 8]
            .map(
              (t) =>
                `<option value="${t}" ${this.quickSellExcTier === t ? 'selected' : ''}>${
                  t === 8 ? '全部卓越 (1~8階)' : `≤ 第 ${t} 階卓越`
                }</option>`
            )
            .join('')}
        </select>
        <label class="mu-quick-sell-chk">
          <input id="bag-sell-protect-enh" type="checkbox" ${this.quickSellProtectHighEnh ? 'checked' : ''} />
          <span>保留 +7↑</span>
        </label>
      </div>
      <div class="mu-quick-sell-actions">
        <button type="button" class="mu-btn sm ${excCandidates.length > 0 ? 'gold-btn' : 'secondary'}" id="btn-bag-sell-exc" ${excCandidates.length === 0 ? 'disabled' : ''}>
          ✨ 一鍵賣卓越 (${excCandidates.length}件${excEstZen > 0 ? ` / +${excEstZen.toLocaleString()} Zen` : ''})
        </button>
        <button type="button" class="mu-btn sm ${whiteCandidates.length > 0 ? 'danger' : 'secondary'}" id="btn-bag-sell-white" ${whiteCandidates.length === 0 ? 'disabled' : ''}>
          ⚔️ 賣白裝 (${whiteCandidates.length}件${whiteEstZen > 0 ? ` / +${whiteEstZen.toLocaleString()}` : ''})
        </button>
      </div>
    `;

    quickSellBar.querySelector('#bag-sell-exc-tier')!.addEventListener('change', (ev) => {
      this.quickSellExcTier = Number((ev.target as HTMLSelectElement).value) || 3;
      this.render();
    });
    quickSellBar.querySelector('#bag-sell-protect-enh')!.addEventListener('change', (ev) => {
      this.quickSellProtectHighEnh = (ev.target as HTMLInputElement).checked;
      this.render();
    });
    quickSellBar.querySelector('#btn-bag-sell-exc')!.addEventListener('click', () => {
      const res = batchSellExcellentByTier(p, this.quickSellExcTier, {
        protectHighEnhance: this.quickSellProtectHighEnh,
      });
      if (res.soldCount > 0) {
        if (this.selectedItemUid && !this.findItemByUid(this.selectedItemUid)) {
          this.selectedItemUid = null;
        }
        this.lastKundunReveal = null;
        this.world.flushSave();
        this.cb.onRefresh();
        this.cb.onToast(
          `✨ 已一鍵賣出 ${res.soldCount} 件卓越裝備（≤第 ${this.quickSellExcTier} 階），獲得 ${res.earnedZen.toLocaleString()} Zen！`,
          'gold'
        );
        this.render();
      }
    });
    quickSellBar.querySelector('#btn-bag-sell-white')!.addEventListener('click', () => {
      const res = batchSellNormalWhiteInBag(p, {
        protectHighEnhance: this.quickSellProtectHighEnh,
      });
      if (res.soldCount > 0) {
        if (this.selectedItemUid && !this.findItemByUid(this.selectedItemUid)) {
          this.selectedItemUid = null;
        }
        this.lastKundunReveal = null;
        this.world.flushSave();
        this.cb.onRefresh();
        this.cb.onToast(
          `💰 已一鍵賣出 ${res.soldCount} 件普通白裝，獲得 ${res.earnedZen.toLocaleString()} Zen！`,
          'gold'
        );
        this.render();
      }
    });
    bagSec.append(quickSellBar);

    const bagGrid = document.createElement('div');
    bagGrid.className = 'mu-bag-grid';
    const startIdx = this.selectedBagPage * 24;
    const pageItems = p.inventory.slice(startIdx, startIdx + 24);
    for (let i = 0; i < 24; i++) {
      const item = pageItems[i];
      const box = document.createElement('div');
      if (item) {
        const tpl = getItemTemplate(item.templateId);
        const isExc = item.excellentAffixes.length > 0;
        const catClass =
          tpl.category === 'jewel'
            ? 'jewel'
            : tpl.category === 'skillbook'
              ? 'skillbook'
              : tpl.category === 'pet'
                ? 'pet'
                : tpl.category === 'material'
                  ? 'material'
                  : '';
        box.className = `mu-slot-box ${isExc ? 'excellent' : ''} ${catClass} ${item.uid === this.selectedItemUid ? 'selected' : ''}`;
        box.innerHTML = `
          ${item.enhanceLevel > 0 ? `<span class="mu-slot-enh">+${item.enhanceLevel}</span>` : ''}
          <span class="mu-slot-name ${isExc ? 'exc' : ''}">${tpl.category === 'skillbook' ? '📖' : ''}${tpl.name}</span>
          ${item.quantity > 1 ? `<span class="mu-slot-qty">x${item.quantity}</span>` : ''}
        `;
        box.addEventListener('click', () => {
          this.selectedItemUid = item.uid;
          this.selectedCompareRingSlot = null;
          this.render();
        });
      } else {
        box.className = 'mu-slot-box';
        box.innerHTML = `<span class="mu-list-sub">·</span>`;
      }
      bagGrid.append(box);
    }
    bagSec.append(bagGrid);
    body.append(bagSec);
  }

  private buildItemDetailCard(item: ItemInstance, equippedSlot: EquipSlot | null): HTMLElement {
    const p = this.world.player;
    const tpl = getItemTemplate(item.templateId);
    const eff = getItemEffectiveStats(item);
    const req = checkItemRequirements(p, tpl);
    const isExc = item.excellentAffixes.length > 0;
    const glow = getGlowTier(item.enhanceLevel);

    const wrap = document.createElement('div');
    const isBagEquip = !equippedSlot && Boolean(tpl.slot);
    const isRingItem = tpl.slot === 'ring1' || tpl.slot === 'ring2';
    let compareSlot: EquipSlot | null = null;
    if (isBagEquip) {
      if (isRingItem && this.selectedCompareRingSlot) {
        compareSlot = this.selectedCompareRingSlot;
      } else {
        compareSlot = resolveDefaultComparisonSlot(p, item);
      }
    }
    const equippedToCompare = compareSlot ? (p.equipment[compareSlot] ?? null) : null;
    const comparison =
      isBagEquip && compareSlot
        ? compareEquipmentItems(item, equippedToCompare, compareSlot, p.level)
        : null;

    wrap.className = comparison ? 'mu-compare-layout' : 'mu-compare-single';

    const card = document.createElement('div');
    card.className = `mu-item-card ${isExc ? 'exc' : ''}`;

    const fullName = `${isExc ? '卓越 ' : ''}${tpl.name}${item.enhanceLevel > 0 ? ` +${item.enhanceLevel}` : ''}`;
    const statsLines: string[] = [];
    if (eff.atkMax > 0) statsLines.push(`物理攻擊力：${eff.atkMin} ~ ${eff.atkMax}`);
    if (eff.magicPct > 0) statsLines.push(`魔力增幅：+${eff.magicPct}%`);
    if (eff.defense > 0) statsLines.push(`防禦力：+${eff.defense}`);
    if (tpl.wingDmgPct) {
      statsLines.push(
        `${tpl.wingGen ? `${tpl.wingGen}代光翼｜` : ''}翅膀增傷：+${tpl.wingDmgPct + item.enhanceLevel * 2}% ｜ 傷害吸收：+${tpl.wingAbsorbPct! + Math.round(item.enhanceLevel * 1.5)}%`
      );
      statsLines.push('飛行資格：穿戴即解鎖「天空之城」與 3D 飛行姿態');
    }
    if (tpl.category === 'pet') {
      const petBonuses: string[] = [];
      if (tpl.petDmgPct) petBonuses.push(`傷害 +${tpl.petDmgPct}%`);
      if (tpl.petAbsorbPct) petBonuses.push(`吸收 ${tpl.petAbsorbPct}% 傷害`);
      if (tpl.petMoveSpeedBonus) petBonuses.push(`移動速度 +${tpl.petMoveSpeedBonus}`);
      if (tpl.petCanFlyIcarus) petBonuses.push('可飛往天空之城');
      statsLines.push(`型態：${tpl.petMode === 'mount' ? '騎乘坐騎 (3D 坐騎)' : '跟隨夥伴 (3D 隨行)'}`);
      statsLines.push(`加成：${petBonuses.join(' ｜ ')}`);
      statsLines.push('耐久度：永恆不損（不扣耐久、不消失）');
    }
    if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
      statsLines.push(`耐久度：${item.durability}/${item.maxDurability} ｜ 發光階梯：${glow.label}`);
    }
    if (tpl.category === 'skillbook') {
      const sbCheck = checkSkillBookLearn(p, item);
      if (sbCheck.skill) {
        statsLines.push(`解鎖技能：【${sbCheck.skill.name}】（門檻簡化為等級 Lv.${sbCheck.skill.reqLevel}）`);
      }
    }

    const powerBadgeHtml = comparison
      ? `<span class="mu-power-badge ${
          comparison.powerDelta > 0 ? 'up' : comparison.powerDelta < 0 ? 'down' : 'flat'
        }">預估戰力 ${
          comparison.powerDelta > 0
            ? `▲ +${comparison.powerDelta}`
            : comparison.powerDelta < 0
              ? `▼ ${comparison.powerDelta}`
              : '— 持平'
        }</span>`
      : tpl.slot
        ? `<span class="mu-power-badge flat">戰力 ${estimateEquipmentPower(item, p.level)}</span>`
        : '';

    card.innerHTML = `
      <div class="mu-item-card-head">
        <div class="mu-item-card-title ${isExc ? 'exc' : ''}">${fullName}</div>
        ${powerBadgeHtml}
      </div>
      <div class="mu-item-origin-tag">${equippedSlot ? '✓ 目前身上穿戴中' : isBagEquip ? `🎒 背包裝備（第 ${tpl.tier} 階｜點擊下方穿戴可替換）` : '🎒 背包物品'}</div>
      <div class="mu-pill-row">
        ${isExc ? `<span class="mu-pill exc">${getExcellentRarityLabel(item.excellentAffixes.length)} (${item.excellentAffixes.length}詞條)</span>` : ''}
        ${item.hasSkill ? `<span class="mu-pill skill">★ 武器技能</span>` : ''}
        ${item.hasLuck ? `<span class="mu-pill luck">★ 幸運 (暴擊+5% / 強化+25%)</span>` : ''}
        ${item.optionLevel > 0 ? `<span class="mu-pill opt">★ 追加 +${item.optionLevel}</span>` : ''}
      </div>
      ${statsLines.map((l) => `<div>${l}</div>`).join('')}
      ${
        isExc
          ? `<div class="mu-exc-list">${item.excellentAffixes
              .map((id) => `◆ ${ALL_EXC_AFFIXES[id]?.label ?? id}`)
              .join('<br>')}</div>`
          : ''
      }
      <div class="${req.met ? 'mu-req-met' : 'mu-req-fail'}">
        ${req.met ? '✓ 屬性與等級需求已達成' : `✕ 需求未達：${req.missing.join('、')}`}
      </div>
      <div class="mu-list-sub">${tpl.description}</div>
    `;

    const actions = document.createElement('div');
    actions.className = 'mu-card-actions';

    if (tpl.category === 'box' && !equippedSlot) {
      const openBtn = document.createElement('button');
      openBtn.className = 'mu-btn sm gold-btn';
      openBtn.textContent = `🎁 開啟【${tpl.name}】`;
      openBtn.addEventListener('click', () => {
        const res = openKundunBox(p, item.uid);
        if (res.ok) {
          this.lastKundunReveal = res.message;
          this.selectedItemUid = res.rewards[0]?.uid ?? null;
          recordDailyQuestProgress(this.world.worldEvents.phase3, 'collect', 1, p.level);
          this.world.triggerChaosForgeVfx(true);
          this.world.markDirty();
          this.cb.onRefresh();
        } else {
          this.lastKundunReveal = `⚠️ ${res.message}`;
        }
        this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
        this.render();
      });
      actions.append(openBtn);
    }

    if (tpl.category === 'ticket' && tpl.ticketFor && !equippedSlot) {
      const goBtn = document.createElement('button');
      goBtn.className = 'mu-btn sm';
      goBtn.textContent =
        tpl.ticketFor === 'blood_castle' ? '🏰 前往血色城堡入口' : '🔥 前往惡魔廣場入口';
      goBtn.addEventListener('click', () => {
        this.eventsTab = tpl.ticketFor === 'blood_castle' ? 'blood_castle' : 'devil_square';
        this.open('events');
      });
      actions.append(goBtn);
    }

    if (tpl.category === 'skillbook' && !equippedSlot) {
      const sbCheck = checkSkillBookLearn(p, item);
      const learnBtn = document.createElement('button');
      learnBtn.className = 'mu-btn sm success';
      learnBtn.textContent = sbCheck.canLearn
        ? `📖 點擊學習「${sbCheck.skill?.name ?? '技能'}」`
        : sbCheck.reason ?? '無法學習';
      learnBtn.disabled = !sbCheck.canLearn;
      learnBtn.addEventListener('click', () => {
        const res = learnSkillBookFromInventory(p, item.uid);
        if (res.ok) {
          this.selectedItemUid = null;
          this.world.triggerChaosForgeVfx(true);
          this.world.markDirty();
          this.cb.onRefresh();
        }
        this.cb.onToast(res.message, res.ok ? 'green' : 'danger');
        this.render();
      });
      actions.append(learnBtn);
    }

    if (tpl.slot) {
      if (equippedSlot) {
        const unequipBtn = document.createElement('button');
        unequipBtn.className = 'mu-btn sm secondary';
        unequipBtn.textContent = '卸下裝備';
        unequipBtn.addEventListener('click', () => {
          if (addItemToInventory(p, item)) {
            delete p.equipment[equippedSlot];
            this.world.recomputeStats();
            this.world.markDirty();
            this.render();
          } else {
            this.cb.onToast('背包已滿！', 'danger');
          }
        });
        actions.append(unequipBtn);
      } else {
        const equipBtn = document.createElement('button');
        equipBtn.className = 'mu-btn sm success';
        equipBtn.textContent = '穿戴裝備';
        equipBtn.disabled = !req.met;
        equipBtn.addEventListener('click', () => {
          const targetSlot: EquipSlot =
            compareSlot ??
            (tpl.slot === 'ring1' && p.equipment.ring1 && !p.equipment.ring2
              ? 'ring2'
              : tpl.slot!);
          const prev = p.equipment[targetSlot];
          const bagIdx = p.inventory.findIndex((i) => i.uid === item.uid);
          if (bagIdx === -1) return;
          p.inventory.splice(bagIdx, 1);
          p.equipment[targetSlot] = item;
          if (prev) p.inventory.push(prev);
          this.world.recomputeStats();
          this.world.markDirty();
          this.cb.onToast(`已裝備「${fullName}」`, 'gold');
          this.render();
        });
        actions.append(equipBtn);
      }

      if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
        const enhBtn = document.createElement('button');
        enhBtn.className = 'mu-btn sm';
        enhBtn.textContent = item.enhanceLevel >= 9 ? '🔥 合成爐強化 (+10~+15)' : '💎 前往強化';
        enhBtn.addEventListener('click', () => {
          this.enhanceTargetUid = item.uid;
          if (item.enhanceLevel >= 9) {
            this.chaosTab = 'enhance_high';
            this.open('chaos_goblin');
          } else {
            this.open('enhance');
          }
        });
        actions.append(enhBtn);
      }
    }

    if (!equippedSlot && tpl.category !== 'quest') {
      const sellValue = computeItemSellValue(item);
      const sellBtn = document.createElement('button');
      sellBtn.className = 'mu-btn sm danger';
      sellBtn.textContent = `販售 (+${sellValue.toLocaleString()} Zen)`;
      sellBtn.addEventListener('click', () => {
        const idx = p.inventory.findIndex((i) => i.uid === item.uid);
        if (idx !== -1) {
          p.inventory.splice(idx, 1);
          p.zen += sellValue;
          this.selectedItemUid = null;
          this.world.markDirty();
          this.cb.onToast(`已售出，獲得 ${sellValue.toLocaleString()} Zen`, 'gold');
          this.render();
        }
      });
      actions.append(sellBtn);
    }

    card.append(actions);
    wrap.append(card);

    if (comparison && compareSlot) {
      const cmpCard = document.createElement('div');
      const eqItem = comparison.equipped;
      const eqIsExc = Boolean(eqItem && eqItem.excellentAffixes.length > 0);
      cmpCard.className = `mu-item-card mu-item-compare-card ${eqIsExc ? 'exc' : ''}`;

      const slotLabel = SLOT_LABELS.find((s) => s.slot === compareSlot)?.label ?? compareSlot;
      const eqTpl = eqItem ? getItemTemplate(eqItem.templateId) : null;
      const eqFullName =
        eqItem && eqTpl
          ? `${eqIsExc ? '卓越 ' : ''}${eqTpl.name}${eqItem.enhanceLevel > 0 ? ` +${eqItem.enhanceLevel}` : ''}`
          : '目前欄位未裝備';

      const deltaRowsHtml = comparison.metrics
        .map((m) => {
          const cls = m.delta > 0 ? 'up' : m.delta < 0 ? 'down' : 'flat';
          const arrow = m.delta > 0 ? '▲ ' : m.delta < 0 ? '▼ ' : '— ';
          return `
            <div class="mu-cmp-row">
              <span class="mu-cmp-label">${m.label}</span>
              <span class="mu-cmp-vals">${m.equippedDisplay} → <strong>${m.candidateDisplay}</strong></span>
              <span class="mu-cmp-delta ${cls}">${arrow}${m.deltaText}</span>
            </div>
          `;
        })
        .join('');

      const powerCls =
        comparison.powerDelta > 0 ? 'up' : comparison.powerDelta < 0 ? 'down' : 'flat';
      const powerArrow =
        comparison.powerDelta > 0 ? '▲ ' : comparison.powerDelta < 0 ? '▼ ' : '— ';
      const powerSigned =
        comparison.powerDelta > 0 ? `+${comparison.powerDelta}` : `${comparison.powerDelta}`;

      cmpCard.innerHTML = `
        <div class="mu-item-card-head">
          <div class="mu-cmp-header-title">⚖️ 身上裝備對比（${slotLabel}）</div>
          ${
            isRingItem
              ? `<div class="mu-ring-toggle">
                  <button type="button" class="mu-btn sm ${compareSlot === 'ring1' ? '' : 'secondary'}" data-ring-slot="ring1">左戒${p.equipment.ring1 ? '' : '(空)'}</button>
                  <button type="button" class="mu-btn sm ${compareSlot === 'ring2' ? '' : 'secondary'}" data-ring-slot="ring2">右戒${p.equipment.ring2 ? '' : '(空)'}</button>
                </div>`
              : ''
          }
        </div>
        <div class="mu-cmp-equipped-name ${eqIsExc ? 'exc' : ''}">
          ${eqItem ? `已裝備：${eqFullName}` : `目前【${slotLabel}】為空，穿戴可直接提升戰力`}
        </div>
        ${
          eqItem
            ? `<div class="mu-pill-row">
                ${eqIsExc ? `<span class="mu-pill exc">卓越 (${eqItem.excellentAffixes.length}詞條)</span>` : ''}
                ${eqItem.hasSkill ? `<span class="mu-pill skill">武器技能</span>` : ''}
                ${eqItem.hasLuck ? `<span class="mu-pill luck">幸運</span>` : ''}
                ${eqItem.optionLevel > 0 ? `<span class="mu-pill opt">追加 +${eqItem.optionLevel}</span>` : ''}
              </div>`
            : ''
        }
        <div class="mu-cmp-grid">
          ${deltaRowsHtml}
          <div class="mu-cmp-row total">
            <span class="mu-cmp-label">預估戰力</span>
            <span class="mu-cmp-vals">${comparison.equippedPower} → <strong>${comparison.candidatePower}</strong></span>
            <span class="mu-cmp-delta ${powerCls}">${powerArrow}${powerSigned}</span>
          </div>
        </div>
      `;

      if (isRingItem) {
        cmpCard.querySelectorAll<HTMLButtonElement>('[data-ring-slot]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-ring-slot') as 'ring1' | 'ring2';
            this.selectedCompareRingSlot = target;
            this.render();
          });
        });
      }

      wrap.append(cmpCard);
    }

    return wrap;
  }

  private renderEnhance(body: HTMLElement): void {
    const p = this.world.player;
    const jewels = countJewels(p);

    // 1. Jewel Inventory Bar
    const jSec = document.createElement('div');
    jSec.className = 'mu-section';
    jSec.innerHTML = `
      <div class="mu-section-title"><span>持有寶石</span><span class="mu-zen-txt">${p.zen.toLocaleString()} Zen</span></div>
      <div class="mu-jewel-strip">
        <span class="mu-jewel-chip">祝福：${jewels.bless}</span>
        <span class="mu-jewel-chip">靈魂：${jewels.soul}</span>
        <span class="mu-jewel-chip">生命：${jewels.life}</span>
        <span class="mu-jewel-chip">瑪雅：${jewels.chaos}</span>
        <span class="mu-jewel-chip">創造：${jewels.creation}</span>
      </div>
    `;
    body.append(jSec);

    // 2. Pickable Enhanceable Gear (equipped + bag)
    const candidates: Array<{ item: ItemInstance; tag: string }> = [];
    for (const s of SLOT_LABELS) {
      const it = p.equipment[s.slot];
      if (!it) continue;
      const tpl = getItemTemplate(it.templateId);
      if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
        candidates.push({ item: it, tag: `已裝·${s.label}` });
      }
    }
    for (const it of p.inventory) {
      const tpl = getItemTemplate(it.templateId);
      if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
        candidates.push({ item: it, tag: '背包' });
      }
    }

    const pickSec = document.createElement('div');
    pickSec.className = 'mu-section';
    pickSec.innerHTML = `<div class="mu-section-title"><span>選擇欲強化裝備</span></div>`;
    const grid = document.createElement('div');
    grid.className = 'mu-bag-grid';
    for (const c of candidates) {
      const tpl = getItemTemplate(c.item.templateId);
      const isExc = c.item.excellentAffixes.length > 0;
      const box = document.createElement('div');
      box.className = `mu-slot-box ${isExc ? 'excellent' : ''} ${c.item.uid === this.enhanceTargetUid ? 'selected' : ''}`;
      box.innerHTML = `
        <span class="mu-slot-enh">+${c.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${c.tag}</span>
        <span class="mu-slot-name ${isExc ? 'exc' : ''}">${tpl.name}</span>
      `;
      box.addEventListener('click', () => {
        this.enhanceTargetUid = c.item.uid;
        this.render();
      });
      grid.append(box);
    }
    pickSec.append(grid);
    body.append(pickSec);

    // 3. Selected Item Enhancement Console (Public rates + Downgrade penalty notice!)
    const targetInfo = this.findItemByUid(this.enhanceTargetUid);
    if (!targetInfo) return;
    const item = targetInfo.item;
    const tpl = getItemTemplate(item.templateId);
    const prev = previewEnhance(p, item);
    const lifePrev = previewLifeOption(p, item);
    const curGlow = getGlowTier(item.enhanceLevel);
    const nextGlow = getGlowTier(prev.targetLevel);

    const forgeSec = document.createElement('div');
    forgeSec.className = 'mu-section';
    const jewelReqText = Object.entries(prev.jewelsRequired)
      .map(([k, v]) => {
        const names: Record<string, string> = {
          bless: '祝福寶石',
          soul: '靈魂寶石',
          chaos: '瑪雅寶石',
        };
        return `${names[k] ?? k} x${v}`;
      })
      .join(' + ');

    forgeSec.innerHTML = `
      <div class="mu-section-title">
        <span>${tpl.name} +${item.enhanceLevel} → +${prev.targetLevel}</span>
        <span style="color:#38bdf8">${prev.requiresGoblinForge ? '🔥 合成爐高階強化' : '💎 寶石直接強化'}</span>
      </div>
      <div class="mu-glow-bar">
        <span class="mu-glow-dot" style="background:${curGlow.auraColor === 'transparent' ? '#475569' : curGlow.auraColor}"></span>
        <span>發光階梯：<strong>${curGlow.label}</strong> → <strong style="color:#fde047">${nextGlow.label}</strong></span>
      </div>
      <div class="mu-derived-grid">
        <div class="mu-derived-cell"><span>基礎成功率</span><strong>${Math.round(prev.baseRate * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>幸運加成</span><strong style="color:#38bdf8">+${Math.round(prev.luckBonus * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>公開最終機率</span><strong style="color:#4ade80">${Math.round(prev.finalRate * 100)}%</strong></div>
        <div class="mu-derived-cell"><span>所需金幣</span><strong class="mu-zen-txt">${prev.zenCost.toLocaleString()} Zen</strong></div>
      </div>
      <div style="font-size:11.5px;color:#cbd5e1">材料需求：${jewelReqText || '已滿級'}</div>
      <div style="font-size:11.5px;color:#fbbf24">失敗規則：${prev.failPenaltyText}</div>
    `;

    const actRow = document.createElement('div');
    actRow.className = 'mu-card-actions';

    const enhBtn = document.createElement('button');
    enhBtn.className = 'mu-btn';
    enhBtn.textContent = prev.canEnhance
      ? `⚡ 執行強化 (+${item.enhanceLevel} → +${prev.targetLevel})`
      : prev.reason ?? '無法強化';
    enhBtn.disabled = !prev.canEnhance;
    enhBtn.addEventListener('click', () => {
      const res = executeEnhance(p, item);
      this.world.recomputeStats();
      this.world.markDirty();
      this.cb.onToast(res.message, res.success ? 'gold' : 'danger');
      this.render();
    });

    const lifeBtn = document.createElement('button');
    lifeBtn.className = 'mu-btn secondary';
    lifeBtn.textContent = lifePrev.canApply
      ? `❤️ 生命寶石追加 (+${item.optionLevel}→+${lifePrev.nextOption} · ${Math.round(lifePrev.rate * 100)}%)`
      : `追加 +${item.optionLevel} (${lifePrev.reason})`;
    lifeBtn.disabled = !lifePrev.canApply;
    lifeBtn.addEventListener('click', () => {
      const res = applyJewelOfLife(p, item);
      this.world.recomputeStats();
      this.world.markDirty();
      this.cb.onToast(res.message, res.success ? 'green' : 'danger');
      this.render();
    });

    actRow.append(enhBtn, lifeBtn);
    if (prev.requiresGoblinForge) {
      const goGoblinBtn = document.createElement('button');
      goGoblinBtn.className = 'mu-btn sm';
      goGoblinBtn.textContent = '🔥 開啟瑪雅哥布林合成爐 (+10~+15 動畫)';
      goGoblinBtn.addEventListener('click', () => {
        this.chaosTab = 'enhance_high';
        this.open('chaos_goblin');
      });
      actRow.append(goGoblinBtn);
    }
    forgeSec.append(actRow);
    body.append(forgeSec);
  }

  private renderChaosGoblin(body: HTMLElement): void {
    const p = this.world.player;
    const jewels = countJewels(p);
    const lochCount = p.inventory
      .filter((i) => i.templateId === 'mat_loch_feather')
      .reduce((acc, i) => acc + i.quantity, 0);
    const condorCount = p.inventory
      .filter((i) => i.templateId === 'mat_condor_feather')
      .reduce((acc, i) => acc + i.quantity, 0);

    // 1. Animated Chaos Forge Chamber
    const chamber = document.createElement('div');
    chamber.className = `mu-chaos-chamber ${this.chaosForgeState}`;
    chamber.innerHTML = `
      <div class="mu-chaos-vortex">
        <div class="mu-chaos-ring"></div>
        <div class="mu-chaos-ring inner"></div>
        <div class="mu-chaos-core">${this.chaosForgeState === 'forging' ? '⚡' : this.chaosForgeState === 'success' ? '✨' : this.chaosForgeState === 'fail' ? '💥' : '🔥'}</div>
      </div>
      <div style="min-width:0;flex:1">
        <div style="font-size:13px;font-weight:800;color:#fef08a">
          瑪雅哥布林合成爐 · ${this.chaosForgeState === 'forging' ? '能量融合鍛造中...' : this.chaosForgeState === 'success' ? '鍛造成功！' : this.chaosForgeState === 'fail' ? '鍛造失敗' : '固定配方 (機率全公開)'}
        </div>
        <div style="font-size:11px;color:#cbd5e1;line-height:1.4;margin-top:2px">${this.chaosForgeMessage}</div>
      </div>
    `;
    body.append(chamber);

    // 2. Materials & Jewels Summary Bar
    const matSec = document.createElement('div');
    matSec.className = 'mu-section';
    matSec.innerHTML = `
      <div class="mu-section-title">
        <span>持有寶石與羽毛材料</span>
        <span class="mu-zen-txt">${p.zen.toLocaleString()} Zen</span>
      </div>
      <div class="mu-jewel-strip">
        <span class="mu-jewel-chip">瑪雅:${jewels.chaos}</span>
        <span class="mu-jewel-chip">祝福:${jewels.bless}</span>
        <span class="mu-jewel-chip">靈魂:${jewels.soul}</span>
        <span class="mu-jewel-chip">生命:${jewels.life}</span>
        <span class="mu-jewel-chip">創造:${jewels.creation}</span>
        <span class="mu-jewel-chip" style="border-color:#38bdf8;color:#bae6fd">洛克之羽:${lochCount}</span>
        <span class="mu-jewel-chip" style="border-color:#f59e0b;color:#fef08a">神鷹之羽:${condorCount}</span>
      </div>
    `;
    body.append(matSec);

    // 3. Five Fixed Recipe Tabs (No Free-form Gambling!)
    const tabs: Array<{ id: ChaosTabType; label: string }> = [
      { id: 'chaos_weapon', label: '⚔️瑪雅武' },
      { id: 'wings', label: '✨翅膀鏈' },
      { id: 'enhance_high', label: '🔥+10~15' },
      { id: 'pet', label: '🐾五寵物' },
      { id: 'ticket', label: '🎫門票' },
    ];
    const tabBar = document.createElement('div');
    tabBar.className = 'mu-chaos-tabs';
    for (const tab of tabs) {
      const btn = document.createElement('button');
      btn.className = `mu-chaos-tab ${this.chaosTab === tab.id ? 'active' : ''}`;
      btn.textContent = tab.label;
      btn.addEventListener('click', () => {
        if (this.chaosForgeState === 'forging') return;
        this.chaosTab = tab.id;
        this.render();
      });
      tabBar.append(btn);
    }
    body.append(tabBar);

    // 4. Tab Content
    if (this.chaosTab === 'enhance_high') {
      this.renderChaosHighEnhanceTab(body);
      return;
    }

    if (this.chaosTab === 'wings') {
      const chain = document.createElement('div');
      chain.className = 'mu-wing-chain-bar';
      chain.innerHTML = `
        <span>瑪雅武器</span><span>→</span><span>一代翼</span><span>→</span><span>洛克羽·二代</span><span>→</span><span>神鷹羽·三代</span>
      `;
      body.append(chain);
    }

    const recipes = CHAOS_RECIPES.filter((r) => r.category === this.chaosTab);
    for (const r of recipes) {
      const prev = previewChaosRecipe(p, r.id);
      const outTpl = getItemTemplate(prev.outputTemplateId);
      const card = document.createElement('div');
      card.className = 'mu-recipe-card';

      const outputStatLine =
        outTpl.category === 'wings'
          ? `增傷 +${outTpl.wingDmgPct}% ｜ 傷害吸收 +${outTpl.wingAbsorbPct}% ｜ 解鎖天空之城`
          : outTpl.category === 'pet'
            ? [
                outTpl.petDmgPct ? `傷害+${outTpl.petDmgPct}%` : '',
                outTpl.petAbsorbPct ? `吸收${outTpl.petAbsorbPct}%` : '',
                outTpl.petMoveSpeedBonus ? `移速+${outTpl.petMoveSpeedBonus}` : '',
                outTpl.petCanFlyIcarus ? '可飛天空之城' : '',
                '永不損毀',
              ]
                .filter(Boolean)
                .join(' ｜ ')
            : outTpl.description;

      card.innerHTML = `
        <div class="mu-section-title">
          <span>${r.name}</span>
          <span style="color:#4ade80">公開機率 ${Math.round(prev.publicSuccessRate * 100)}%</span>
        </div>
        <div class="mu-list-sub">${r.subtitle}</div>
        <div style="font-size:11.5px;color:#fef08a">
          產出（依職業確定）：<strong>${prev.outputName}</strong>
        </div>
        <div style="font-size:11px;color:#93c5fd">${outputStatLine}</div>
        <div class="mu-mat-list">
          ${prev.materialRows
            .map(
              (m) =>
                `<span class="mu-mat-pill ${m.met ? 'met' : 'miss'}">${m.label} ${m.have}/${m.needed}</span>`
            )
            .join('')}
          <span class="mu-mat-pill ${p.zen >= prev.zenCost ? 'met' : 'miss'}">${prev.zenCost.toLocaleString()} Zen</span>
        </div>
        <div class="mu-list-sub" style="color:#fbbf24">${r.failPolicyText}</div>
      `;

      const craftBtn = document.createElement('button');
      craftBtn.className = 'mu-btn sm';
      craftBtn.textContent =
        this.chaosForgeState === 'forging'
          ? '⚡ 鍛造動畫進行中...'
          : prev.canCraft
            ? `🔥 開始合成（${Math.round(prev.publicSuccessRate * 100)}% · ${prev.zenCost.toLocaleString()} Zen）`
            : prev.reason ?? '材料不足';
      craftBtn.disabled = !prev.canCraft || this.chaosForgeState === 'forging';
      craftBtn.addEventListener('click', () => this.runAnimatedChaosCraft(r.id));

      card.append(craftBtn);
      body.append(card);
    }
  }

  private renderChaosHighEnhanceTab(body: HTMLElement): void {
    const p = this.world.player;
    const candidates: Array<{ item: ItemInstance; tag: string }> = [];
    for (const s of SLOT_LABELS) {
      const it = p.equipment[s.slot];
      if (!it) continue;
      const tpl = getItemTemplate(it.templateId);
      if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
        candidates.push({ item: it, tag: `已裝·${s.label}` });
      }
    }
    for (const it of p.inventory) {
      const tpl = getItemTemplate(it.templateId);
      if (tpl.category === 'weapon' || tpl.category === 'armor' || tpl.category === 'wings') {
        candidates.push({ item: it, tag: '背包' });
      }
    }

    const pickSec = document.createElement('div');
    pickSec.className = 'mu-section';
    pickSec.innerHTML = `
      <div class="mu-section-title"><span>選擇 +9 以上裝備進爐強化 (+10～+15)</span></div>
      <div class="mu-list-sub">維持失敗降 1 階規則（絕不爆裝），幸運屬性額外 +25% 成功率。</div>
    `;
    const grid = document.createElement('div');
    grid.className = 'mu-bag-grid';
    for (const c of candidates) {
      const tpl = getItemTemplate(c.item.templateId);
      const isExc = c.item.excellentAffixes.length > 0;
      const box = document.createElement('div');
      box.className = `mu-slot-box ${isExc ? 'excellent' : ''} ${c.item.uid === this.enhanceTargetUid ? 'selected' : ''}`;
      box.innerHTML = `
        <span class="mu-slot-enh">+${c.item.enhanceLevel}</span>
        <span class="mu-slot-tag">${c.tag}</span>
        <span class="mu-slot-name ${isExc ? 'exc' : ''}">${tpl.name}</span>
      `;
      box.addEventListener('click', () => {
        this.enhanceTargetUid = c.item.uid;
        this.render();
      });
      grid.append(box);
    }
    pickSec.append(grid);
    body.append(pickSec);

    const targetInfo = this.findItemByUid(this.enhanceTargetUid);
    if (!targetInfo) return;
    const item = targetInfo.item;
    const tpl = getItemTemplate(item.templateId);
    const prev = previewEnhance(p, item);

    const card = document.createElement('div');
    card.className = 'mu-recipe-card';
    const jewelReqText = Object.entries(prev.jewelsRequired)
      .map(([k, v]) => {
        const names: Record<string, string> = { bless: '祝福', soul: '靈魂', chaos: '瑪雅' };
        return `${names[k] ?? k} x${v}`;
      })
      .join(' + ');

    card.innerHTML = `
      <div class="mu-section-title">
        <span>${tpl.name} +${item.enhanceLevel} → +${prev.targetLevel}</span>
        <span style="color:#4ade80">公開機率 ${Math.round(prev.finalRate * 100)}%</span>
      </div>
      <div class="mu-list-sub">
        基礎 ${Math.round(prev.baseRate * 100)}% ${prev.luckBonus > 0 ? `+ 幸運 ${Math.round(prev.luckBonus * 100)}%` : '（無幸運）'} ｜ 材料：${jewelReqText || '已滿級'} ｜ 費用：${prev.zenCost.toLocaleString()} Zen
      </div>
      <div class="mu-list-sub" style="color:#fbbf24">${prev.failPenaltyText}</div>
    `;

    const btn = document.createElement('button');
    btn.className = 'mu-btn sm';
    btn.textContent =
      this.chaosForgeState === 'forging'
        ? '⚡ 強化鍛造中...'
        : prev.canEnhance
          ? `🔥 進爐強化 (+${item.enhanceLevel} → +${prev.targetLevel})`
          : prev.reason ?? '無法強化';
    btn.disabled = !prev.canEnhance || this.chaosForgeState === 'forging';
    btn.addEventListener('click', () => {
      if (this.chaosForgeState === 'forging') return;
      this.chaosForgeState = 'forging';
      this.chaosForgeMessage = `正在為「${tpl.name}」注入瑪雅能量強化至 +${prev.targetLevel}...`;
      this.render();
      window.setTimeout(() => {
        const res = executeEnhance(p, item);
        this.chaosForgeState = res.success ? 'success' : 'fail';
        this.chaosForgeMessage = res.message;
        this.world.recomputeStats();
        this.world.triggerChaosForgeVfx(res.success);
        this.world.markDirty();
        this.cb.onToast(res.message, res.success ? 'gold' : 'danger');
        this.cb.onRefresh();
        if (this.activeModal === 'chaos_goblin') this.render();
      }, 650);
    });
    card.append(btn);
    body.append(card);
  }

  private runAnimatedChaosCraft(recipeId: string): void {
    if (this.chaosForgeState === 'forging') return;
    const p = this.world.player;
    const prev = previewChaosRecipe(p, recipeId);
    if (!prev.canCraft) {
      this.cb.onToast(prev.reason ?? '無法合成', 'danger');
      return;
    }

    this.chaosForgeState = 'forging';
    this.chaosForgeMessage = `瑪雅爐運轉中：正在鍛造【${prev.outputName}】（公開機率 ${Math.round(prev.publicSuccessRate * 100)}%）...`;
    this.render();

    window.setTimeout(() => {
      const res = executeChaosRecipe(p, recipeId);
      this.chaosForgeState = res.success ? 'success' : 'fail';
      this.chaosForgeMessage = res.message;
      this.world.recomputeStats();
      this.world.triggerChaosForgeVfx(res.success);
      this.world.markDirty();
      this.cb.onToast(res.message, res.success ? 'gold' : 'danger');
      this.cb.onRefresh();
      if (this.activeModal === 'chaos_goblin') this.render();
    }, 650);
  }

  private buildMasterTreeWidget(): HTMLElement {
    const p = this.world.player;
    const mb = p.masterBranches ?? { defense: 0, skill: 0, attack: 0 };
    const wrap = document.createElement('div');
    wrap.style.display = 'flex';
    wrap.style.flexDirection = 'column';
    wrap.style.gap = '6px';
    wrap.innerHTML = `
      <div class="mu-section-title">
        <span>👑 三轉大師技能樹 (Lv.${p.masterLevel})</span>
        <span style="color:#c084fc">可用大師點：${p.masterPoints}</span>
      </div>
    `;
    const grid = document.createElement('div');
    grid.className = 'mu-master-grid';
    const branches: Array<{ key: 'defense' | 'skill' | 'attack'; title: string; effect: string }> = [
      { key: 'defense', title: '🛡️ 防禦分支', effect: '每點 防+4% / 血+3%' },
      { key: 'skill', title: '✨ 技能分支', effect: '每點 暴+2% / 卓+1.5%' },
      { key: 'attack', title: '⚔️ 攻擊分支', effect: '每點 攻+4%' },
    ];
    for (const b of branches) {
      const card = document.createElement('div');
      card.className = 'mu-master-card';
      card.innerHTML = `
        <strong>${b.title}</strong>
        <span style="color:#fde047;font-size:13px;font-weight:800">Lv.${mb[b.key]}</span>
        <span class="mu-list-sub">${b.effect}</span>
      `;
      const btn = document.createElement('button');
      btn.className = 'mu-btn sm';
      btn.textContent = '+1 點';
      btn.disabled = p.masterPoints <= 0;
      btn.addEventListener('click', () => {
        if (allocateMasterBranch(p, b.key)) {
          this.world.recomputeStats();
          this.world.markDirty();
          this.cb.onToast(`大師天賦「${b.title}」提升至 Lv.${p.masterBranches![b.key]}！`, 'gold');
          this.render();
        }
      });
      card.append(btn);
      grid.append(card);
    }
    wrap.append(grid);
    return wrap;
  }

  private renderTeleport(body: HTMLElement): void {
    const p = this.world.player;
    const canFly = canFlyToIcarus(p);
    const petTpl = getEquippedPetTemplate(p);
    const sec = document.createElement('div');
    sec.className = 'mu-section';
    sec.innerHTML = `
      <div class="mu-section-title"><span>六大奇蹟地圖傳送</span><span class="mu-zen-txt">${p.zen.toLocaleString()} Zen</span></div>
      <div class="mu-list-sub">高等打低等怪將觸發經驗衰減，請隨等級推進前往高階地圖！</div>
    `;

    for (const mapId of MAP_ORDER) {
      const m = MAPS[mapId];
      const check = this.world.canEnterMap(mapId, true);
      const isHere = p.mapId === mapId;
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      const flyTag = m.requiresWings
        ? canFly
          ? p.equipment.wings
            ? ' · ✓ 已裝備翅膀可飛行'
            : ` · ✓ 騎乘${petTpl?.name ?? '恐龍獸'}可飛行`
          : ' · ✕ 需裝備翅膀或恐龍獸'
        : '';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong>${m.name} ${isHere ? '(目前所在)' : ''}</strong>
          <span class="mu-list-sub">${m.subtitle}</span>
          <span class="mu-list-sub">
            傳送門檻：Lv.${m.warpReqLevel} · 費用：${m.warpCost.toLocaleString()} Zen${flyTag}
          </span>
        </div>
      `;

      const btn = document.createElement('button');
      btn.className = `mu-btn sm ${isHere ? 'secondary' : ''}`;
      btn.textContent = isHere ? '所在中' : '傳送';
      btn.disabled = isHere || !check.ok;
      btn.addEventListener('click', () => {
        const res = this.world.changeMap(mapId, { viaWarp: true });
        if (res.ok) this.close();
      });
      row.append(btn);
      sec.append(row);
    }

    body.append(sec);
  }

  private renderShop(body: HTMLElement): void {
    const p = this.world.player;
    const topSec = document.createElement('div');
    topSec.className = 'mu-section';
    topSec.innerHTML = `<div class="mu-section-title"><span>鐵匠修理與快速清理</span><span class="mu-zen-txt">${p.zen.toLocaleString()} Zen</span></div>`;

    const actionRow = document.createElement('div');
    actionRow.className = 'mu-card-actions';

    const repairBtn = document.createElement('button');
    repairBtn.className = 'mu-btn sm success';
    repairBtn.textContent = '🔧 一鍵全修裝備 (200 Zen)';
    repairBtn.addEventListener('click', () => {
      if (p.zen < 200) {
        this.cb.onToast('金幣不足！', 'danger');
        return;
      }
      p.zen -= 200;
      for (const s of Object.values(p.equipment)) {
        if (s) s.durability = s.maxDurability;
      }
      this.world.markDirty();
      this.cb.onToast('全身裝備耐久度已完全修復！', 'green');
      this.render();
    });

    const sellTrashBtn = document.createElement('button');
    sellTrashBtn.className = 'mu-btn sm secondary';
    sellTrashBtn.textContent = '💰 一鍵賣出非卓越普通裝備';
    sellTrashBtn.addEventListener('click', () => {
      let earned = 0;
      let count = 0;
      for (let i = p.inventory.length - 1; i >= 0; i--) {
        const it = p.inventory[i];
        const tpl = getItemTemplate(it.templateId);
        if (
          (tpl.category === 'weapon' || tpl.category === 'armor') &&
          it.excellentAffixes.length === 0 &&
          it.enhanceLevel === 0 &&
          !it.hasLuck
        ) {
          earned += Math.max(30, Math.round(tpl.buyPrice * 0.35));
          count += 1;
          p.inventory.splice(i, 1);
        }
      }
      if (count > 0) {
        p.zen += earned;
        this.world.markDirty();
        this.cb.onToast(`已售出 ${count} 件普通裝備，獲得 ${earned.toLocaleString()} Zen`, 'gold');
        this.render();
      } else {
        this.cb.onToast('沒有可一鍵售出的普通白裝。', 'info');
      }
    });

    actionRow.append(repairBtn, sellTrashBtn);
    topSec.append(actionRow);
    body.append(topSec);

    // Shop Catalog
    const shopSec = document.createElement('div');
    shopSec.className = 'mu-section';
    shopSec.innerHTML = `<div class="mu-section-title"><span>城鎮商店商品</span></div>`;
    for (const tpl of getShopCatalog(p.classId)) {
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong>${tpl.name}</strong>
          <span class="mu-list-sub">${tpl.description}</span>
          <span class="mu-zen-txt" style="font-size:11px">${tpl.buyPrice.toLocaleString()} Zen</span>
        </div>
      `;
      const buyBtn = document.createElement('button');
      buyBtn.className = 'mu-btn sm';
      buyBtn.textContent = tpl.category === 'potion' ? '買 x10' : '購買';
      const qty = tpl.category === 'potion' ? 10 : 1;
      const total = tpl.buyPrice * qty;
      buyBtn.disabled = p.zen < total;
      buyBtn.addEventListener('click', () => {
        if (p.zen < total) return;
        const item = createItemInstance(tpl.id, {
          quantity: qty,
          hasLuck: tpl.category === 'wings' || tpl.category === 'weapon',
          hasSkill: Boolean(tpl.weaponSkillId),
        });
        if (!addItemToInventory(p, item)) {
          this.cb.onToast('背包已滿！', 'danger');
          return;
        }
        p.zen -= total;
        this.world.markDirty();
        this.cb.onToast(`已購買 ${tpl.name}${qty > 1 ? ` x${qty}` : ''}`, 'gold');
        this.render();
      });
      row.append(buyBtn);
      shopSec.append(row);
    }
    body.append(shopSec);
  }

  private renderBigMinimap(body: HTMLElement): void {
    const info = document.createElement('div');
    info.className = 'mu-list-sub';
    info.textContent = '點擊地圖任意位置即可自動尋路前往（綠點：自己｜紅點：怪物｜橘點：首領｜金方塊：NPC｜藍菱形：傳送門）';

    const canvas = document.createElement('canvas');
    canvas.className = 'mu-big-minimap';
    canvas.width = 440;
    canvas.height = 340;
    renderMinimapCanvas(canvas, this.world, true);
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const wx = nx * this.world.map.width;
      const wy = ny * this.world.map.height;
      this.world.setMoveTarget(wx, wy);
      this.cb.onToast(`開始自動尋路至 (${Math.round(wx)}, ${Math.round(wy)})`, 'info');
      this.close();
    });
    this.bigMinimapCanvas = canvas;

    // Quick Spot Navigation buttons
    const spotSec = document.createElement('div');
    spotSec.className = 'mu-section';
    spotSec.innerHTML = `<div class="mu-section-title"><span>快速前往刷怪點 (Spot)</span></div>`;
    const row = document.createElement('div');
    row.className = 'mu-card-actions';
    for (const sp of this.world.map.spots) {
      const b = document.createElement('button');
      b.className = `mu-btn sm ${sp.isBossSpot ? 'danger' : 'secondary'}`;
      b.textContent = `${sp.isBossSpot ? '👑 ' : ''}${sp.name}`;
      b.addEventListener('click', () => {
        this.world.setMoveTarget(sp.x, sp.y);
        this.cb.onToast(`前往刷怪點：${sp.name}`, 'gold');
        this.close();
      });
      row.append(b);
    }
    spotSec.append(row);

    body.append(info, canvas, spotSec);
  }

  private renderPriestess(body: HTMLElement): void {
    const p = this.world.player;
    const status = getClassChangeStatus(p);
    const sec = document.createElement('div');
    sec.className = 'mu-section';
    sec.innerHTML = `
      <div class="mu-section-title">
        <span>目前職業：${getClassDisplayName(p.classId, p.jobTier)} (Lv.${p.level})</span>
        ${status.tokensRequired > 0 ? `<span style="color:#fde047">信物 ${status.tokensHave}/${status.tokensRequired}</span>` : ''}
      </div>
      <div style="font-size:13px;line-height:1.5">${status.summary}</div>
      <div class="mu-list-sub">
        轉職規則：劍士/法師/弓箭手於 Lv.150 二轉（贈 +20 屬性點與二轉專屬奧義書）、Lv.400 三轉大師（贈 +40 屬性點與三分支大師技能樹）；魔劍士/聖導師無二轉，Lv.400 直接三轉大師。
      </div>
    `;

    const actions = document.createElement('div');
    actions.className = 'mu-card-actions';
    if (status.canAccept) {
      const btn = document.createElement('button');
      btn.className = 'mu-btn';
      btn.textContent = `📜 接取轉職任務（目標：${status.targetName}）`;
      btn.addEventListener('click', () => {
        const res = acceptClassChangeQuest(p);
        this.world.markDirty();
        this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
        this.render();
      });
      actions.append(btn);
    }
    if (status.canComplete) {
      const btn = document.createElement('button');
      btn.className = 'mu-btn success';
      btn.textContent = `✨ 交付信物完成轉職（晉升 ${status.targetName}）`;
      btn.addEventListener('click', () => {
        const res = completeClassChangeQuest(p);
        if (res.ok) {
          this.world.recomputeStats();
          this.world.triggerChaosForgeVfx(true);
          this.world.markDirty();
          this.cb.onRefresh();
        }
        this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
        this.render();
      });
      actions.append(btn);
    }
    sec.append(actions);
    if (p.jobTier >= 2) {
      sec.append(this.buildMasterTreeWidget());
    }
    body.append(sec);
  }

  private renderEventsCenter(body: HTMLElement): void {
    const p = this.world.player;
    const now = Date.now();
    const ev = this.world.worldEvents;
    const phase3 = ev.phase3;
    ensureDailyQuestsCurrent(phase3, p.level, now);

    // 6-tab switcher (Open-world Hotspots, Daily, Blood Castle, Devil Square, Chaos Castle, Illusion Temple)
    const tabBar = document.createElement('div');
    tabBar.className = 'mu-events-tabs';
    const tabs: Array<{ id: EventsTabType; label: string }> = [
      { id: 'hotspots', label: '🐉 黃金/BOSS' },
      { id: 'daily', label: '📜 每日任務' },
      { id: 'blood_castle', label: '🏰 血色城堡' },
      { id: 'devil_square', label: '🔥 惡魔廣場' },
      { id: 'chaos_castle', label: '💀 混沌城堡' },
      { id: 'illusion_temple', label: '🏛️ 幻影寺院' },
    ];
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.className = `mu-btn sm ${this.eventsTab === t.id ? '' : 'secondary'}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.eventsTab = t.id;
        this.render();
      });
      tabBar.append(btn);
    }
    body.append(tabBar);

    if (this.eventsTab === 'hotspots') {
      const summary = ev.getHudSummary(now);

      // 1. Golden Invasion Section
      const giSec = document.createElement('div');
      giSec.className = 'mu-section';
      giSec.innerHTML = `
        <div class="mu-section-title">
          <span>🐉 黃金怪入侵（Golden Invasion）</span>
          <span class="mu-zen-txt">${
            summary.goldenActive
              ? `進行中 · 剩餘 ${summary.goldenRemainingAlive} 隻 (${formatCountdownMs(summary.goldenRemainingMs)})`
              : `下次倒數 ${formatCountdownMs(summary.goldenNextInMs)}`
          }</span>
        </div>
        <div class="mu-list-sub">
          定時於多個開放地圖刷新黃金哥布林／黃金泰坦／黃金龍／黃金蜥蜴王／黃金破壞騎士，擊殺必掉「昆頓寶盒 +1~+5」！
        </div>
      `;

      const giActionRow = document.createElement('div');
      giActionRow.className = 'mu-card-actions';
      const triggerGiBtn = document.createElement('button');
      triggerGiBtn.className = 'mu-btn sm gold-btn';
      triggerGiBtn.textContent = summary.goldenActive ? '🔄 刷新新一輪黃金入侵' : '⚡ 立即觸發黃金怪入侵';
      triggerGiBtn.addEventListener('click', () => {
        this.world.triggerGoldenInvasionNow();
        this.cb.onRefresh();
        this.render();
      });
      giActionRow.append(triggerGiBtn);
      giSec.append(giActionRow);

      if (ev.goldenInvasionActive && ev.goldenHotspots.length > 0) {
        for (const hs of ev.goldenHotspots) {
          const mapName = MAPS[hs.blueprint.mapId].name;
          const row = document.createElement('div');
          row.className = 'mu-list-row';
          row.innerHTML = `
            <div class="mu-list-info">
              <strong style="color:${hs.alive ? '#fde047' : '#64748b'}">
                ★ ${hs.blueprint.spotName} · 昆頓寶盒 +${hs.blueprint.boxTier}
              </strong>
              <span class="mu-list-sub">地圖：${mapName} ｜ 狀態：${hs.alive ? '✨ 存活中（可獵殺）' : '✓ 已擊殺'}</span>
            </div>
          `;
          const goBtn = document.createElement('button');
          goBtn.className = `mu-btn sm ${hs.alive ? 'success' : 'secondary'}`;
          goBtn.textContent = hs.alive ? '前往獵殺' : '已清除';
          goBtn.disabled = !hs.alive;
          goBtn.addEventListener('click', () => {
            const res = this.world.navigateToHotspot(
              hs.blueprint.mapId,
              hs.blueprint.x,
              hs.blueprint.y
            );
            if (res.ok) this.close();
          });
          row.append(goBtn);
          giSec.append(row);
        }
      }
      body.append(giSec);

      // 2. World Bosses Section
      const wbSec = document.createElement('div');
      wbSec.className = 'mu-section';
      wbSec.innerHTML = `
        <div class="mu-section-title">
          <span>👑 世界 BOSS 定時刷新（30–60 分鐘標準週期）</span>
        </div>
        <div class="mu-list-sub">
          單人版支援自動週期倒數與手動立即召喚，擊殺必掉高階「昆頓寶盒」與創造寶石／合成羽毛！
        </div>
      `;

      for (const bp of WORLD_BOSS_BLUEPRINTS) {
        const st = ev.getWorldBossState(bp.id);
        const isActive = Boolean(st?.active);
        const remMs = isActive ? 0 : Math.max(0, (st?.nextSpawnAt ?? now) - now);
        const cycleMin = Math.round(bp.respawnCycleMs / 60000);
        const mapName = MAPS[bp.mapId].name;

        const row = document.createElement('div');
        row.className = 'mu-list-row';
        row.innerHTML = `
          <div class="mu-list-info">
            <strong style="color:${isActive ? '#fda4af' : '#f8fafc'}">
              ☠ ${bp.name} <span class="mu-pill ${isActive ? 'danger' : 'opt'}">${
                isActive ? '已降臨！' : `倒數 ${formatCountdownMs(remMs)}`
              }</span>
            </strong>
            <span class="mu-list-sub">地點：${mapName} ｜ 建議 Lv.${bp.recommendedLevel}+ ｜ 週期 ${cycleMin} 分鐘 ｜ 絕招：${bp.signatureSkillName}</span>
            <span class="mu-list-sub">必掉：🎁 昆頓寶盒 +${bp.boxTier} ＋ 高階寶石／羽毛</span>
          </div>
        `;
        const btnWrap = document.createElement('div');
        btnWrap.style.display = 'flex';
        btnWrap.style.flexDirection = 'column';
        btnWrap.style.gap = '4px';

        if (isActive) {
          const huntBtn = document.createElement('button');
          huntBtn.className = 'mu-btn sm danger';
          huntBtn.textContent = '前往討伐';
          huntBtn.addEventListener('click', () => {
            const res = this.world.navigateToHotspot(bp.mapId, bp.x, bp.y);
            if (res.ok) this.close();
          });
          btnWrap.append(huntBtn);
        } else {
          const summonBtn = document.createElement('button');
          summonBtn.className = 'mu-btn sm gold-btn';
          summonBtn.textContent = '立即召喚';
          summonBtn.addEventListener('click', () => {
            this.world.triggerWorldBossNow(bp.id);
            this.cb.onRefresh();
            this.render();
          });
          btnWrap.append(summonBtn);
        }
        row.append(btnWrap);
        wbSec.append(row);
      }
      body.append(wbSec);
      return;
    }

    if (this.eventsTab === 'daily') {
      const resetInMs = getMsUntilMidnight(now);
      const dqSec = document.createElement('div');
      dqSec.className = 'mu-section';
      dqSec.innerHTML = `
        <div class="mu-section-title">
          <span>📜 每日任務（三大類自動生成）</span>
          <span class="mu-zen-txt">🌙 午夜重置 ${formatCountdownMs(resetInMs)}</span>
        </div>
        <div class="mu-list-sub">
          任務日期：${phase3.dailyQuestsDate ?? '-'}（跨午夜 00:00 自動重置並透過 LocalStorage 保存進度）
        </div>
      `;

      const catLabels: Record<string, { text: string; color: string }> = {
        kill: { text: '⚔️ 殺怪', color: '#f87171' },
        event: { text: '🌟 清活動', color: '#fbbf24' },
        collect: { text: '🎒 收集', color: '#38bdf8' },
      };

      for (const q of phase3.dailyQuests ?? []) {
        const cat = catLabels[q.category] ?? { text: q.category, color: '#cbd5e1' };
        const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
        const done = q.progress >= q.target;
        const rewardItemName = q.rewardItemId ? getItemTemplate(q.rewardItemId).name : '';

        const card = document.createElement('div');
        card.className = 'mu-dq-card';
        card.innerHTML = `
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${cat.color};color:${cat.color}">${cat.text}</span>
            <strong>${q.title}</strong>
            <span class="mu-dq-count">${q.progress}/${q.target}</span>
          </div>
          <div class="mu-list-sub">${q.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${pct}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：+${q.rewardExp.toLocaleString()} EXP · +${q.rewardZen.toLocaleString()} Zen${
              rewardItemName ? ` · ${rewardItemName}×${q.rewardItemQty ?? 1}` : ''
            }</span>
          </div>
        `;

        const claimBtn = document.createElement('button');
        claimBtn.className = `mu-btn sm ${q.claimed ? 'secondary' : done ? 'success' : 'secondary'}`;
        claimBtn.textContent = q.claimed ? '✓ 已領取' : done ? '🎁 領取獎勵' : '進行中';
        claimBtn.disabled = q.claimed || !done;
        claimBtn.addEventListener('click', () => {
          const res = claimDailyQuestReward(p, phase3, q.id, Date.now());
          if (res.ok) {
            if (res.levelsGained > 0) this.world.recomputeStats();
            this.world.triggerChaosForgeVfx(true);
            this.world.markDirty();
            this.cb.onRefresh();
          }
          this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
          this.render();
        });
        card.querySelector('.mu-dq-foot')!.append(claimBtn);
        dqSec.append(card);
      }

      body.append(dqSec);
      return;
    }

    if (this.eventsTab === 'blood_castle') {
      const bcSec = document.createElement('div');
      bcSec.className = 'mu-section';
      bcSec.innerHTML = `
        <div class="mu-section-title">
          <span>🏰 血色城堡（原版四段目標鏈 3D 副本）</span>
          <span class="mu-zen-txt">最高通關：${phase3.bloodCastleTierCleared} 階</span>
        </div>
        <div class="mu-bc-chain">
          <span>① 破血色城門</span> → <span>② 清城內魔物</span> → <span>③ 碎水晶雕像</span> → <span>④ 交回大天使武器</span>
        </div>
        <div class="mu-list-sub">
          需持有對應階級「透明披風」（可由瑪雅合成爐鍛造或打怪掉落），限時內交回大天使武器即可領取大量經驗、寶石與昆頓寶盒！
        </div>
      `;

      const forgeShortcut = document.createElement('div');
      forgeShortcut.className = 'mu-card-actions';
      const craftBtn = document.createElement('button');
      craftBtn.className = 'mu-btn sm secondary';
      craftBtn.textContent = '🔥 前往合成爐鍛造透明披風';
      craftBtn.addEventListener('click', () => {
        this.chaosTab = 'ticket';
        this.open('chaos_goblin');
      });
      forgeShortcut.append(craftBtn);
      bcSec.append(forgeShortcut);

      for (const spec of BLOOD_CASTLE_TIERS) {
        const owned = countTicketsForTier(p, 'blood_castle', spec.tier);
        const canEnter = owned > 0 && p.level >= spec.reqLevel && !this.world.isInInstance();
        const row = document.createElement('div');
        row.className = 'mu-list-row';
        row.innerHTML = `
          <div class="mu-list-info">
            <strong style="color:#fda4af">${spec.label} <span class="mu-list-sub">(Lv.${spec.reqLevel}+)</span></strong>
            <span class="mu-list-sub">門票：透明披風 +${spec.tier}（持有 ${owned} 張）</span>
            <span class="mu-list-sub">獎勵：${spec.rewardExp.toLocaleString()} EXP · 寶石×${spec.rewardJewels + 1} · 🎁 昆頓寶盒 +${spec.rewardBoxTier}</span>
          </div>
        `;
        const enterBtn = document.createElement('button');
        enterBtn.className = `mu-btn sm ${canEnter ? 'danger' : 'secondary'}`;
        enterBtn.textContent = canEnter ? '⚔️ 進入副本' : owned <= 0 ? '缺門票' : `需 Lv.${spec.reqLevel}`;
        enterBtn.disabled = !canEnter;
        enterBtn.addEventListener('click', () => {
          const res = this.world.enterBloodCastle(spec.tier);
          if (res.ok) this.close();
        });
        row.append(enterBtn);
        bcSec.append(row);
      }

      body.append(bcSec);
      return;
    }

    if (this.eventsTab === 'chaos_castle') {
      const p4 = this.world.phase4;
      const ccSec = document.createElement('div');
      ccSec.className = 'mu-section';
      ccSec.innerHTML = `
        <div class="mu-section-title">
          <span>💀 混沌城堡（Chaos Castle・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner chaos">
          <strong>🌋 空中高台多方混戰 ＋ 地板崩落縮圈機制</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 單人混戰對抗 5 名【本機模擬】AI 勇者與 6 隻混沌魔物，彼此無陣營各自為戰！<br/>
            • 隨倒數外圈石板將發紅震動警示（6秒），接著實體崩塌墜落深淵，迫使向中心核心收縮！<br/>
            • 累積奪冠：<strong>${p4.chaosCastleWins} 次</strong>${p4.chaosCastleBestRank ? ` ｜ 最佳名次：第 ${p4.chaosCastleBestRank} 名` : ''}<br/>
            • 獎勵：大量經驗、祝福／靈魂／創造寶石、奪冠必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 與「幻影寺院 3v3 奪旗」為兩個完全獨立的競技活動，混沌城堡主打「個人大逃殺＋縮圈崩塌」。
        </div>
      `;
      const act = document.createElement('div');
      act.className = 'mu-card-actions';
      const enterCcBtn = document.createElement('button');
      enterCcBtn.className = 'mu-btn danger';
      enterCcBtn.id = 'btn-enter-chaos-castle';
      enterCcBtn.textContent = this.world.isInInstance()
        ? '目前已在活動副本中'
        : '💀 立即進入混沌城堡（免門票・本機模擬）';
      enterCcBtn.disabled = this.world.isInInstance();
      enterCcBtn.addEventListener('click', () => {
        const res = this.world.enterChaosCastle();
        if (res.ok) this.close();
      });
      act.append(enterCcBtn);
      ccSec.append(act);
      body.append(ccSec);
      return;
    }

    if (this.eventsTab === 'illusion_temple') {
      const p4 = this.world.phase4;
      const itSec = document.createElement('div');
      itSec.className = 'mu-section';
      itSec.innerHTML = `
        <div class="mu-section-title">
          <span>🏛️ 幻影寺院（Illusion Temple・簡化版）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-arena-banner temple">
          <strong>⚔️ 3v3 雙陣營奪旗運送聖物（聖光藍方 vs 暗影紅方）</strong>
          <div class="mu-list-sub" style="margin-top:4px">
            • 藍方（玩家＋2 名本機模擬友方 AI）對決紅方（3 名本機模擬敵方 AI），全場 3v3 團戰！<br/>
            • 搶奪中央祭壇的「👑 黃金聖物」並護送回左側「🛡️ 聖光藍方祭壇」即可得 1 分（先達 3 分勝利）！<br/>
            • 累積勝場：<strong>${p4.illusionTempleWins} 勝</strong> ｜ 累積達陣得分：<strong>${p4.illusionTempleGoalsTotal ?? 0} 分</strong><br/>
            • 獎勵：大量經驗、靈魂／生命寶石、勝利必掉 🎁 昆頓寶盒！
          </div>
        </div>
        <div class="mu-list-sub">
          ※ 注意：幻影寺院為「3v3 雙陣營奪旗運送聖物」，與混沌城堡之「個人混戰縮圈」完全獨立！
        </div>
      `;
      const act = document.createElement('div');
      act.className = 'mu-card-actions';
      const enterItBtn = document.createElement('button');
      enterItBtn.className = 'mu-btn';
      enterItBtn.id = 'btn-enter-illusion-temple';
      enterItBtn.textContent = this.world.isInInstance()
        ? '目前已在活動副本中'
        : '🏛️ 立即進入幻影寺院 3v3（免門票・本機模擬）';
      enterItBtn.disabled = this.world.isInInstance();
      enterItBtn.addEventListener('click', () => {
        const res = this.world.enterIllusionTemple();
        if (res.ok) this.close();
      });
      act.append(enterItBtn);
      itSec.append(act);
      body.append(itSec);
      return;
    }

    // Devil Square tab
    const dsSec = document.createElement('div');
    dsSec.className = 'mu-section';
    dsSec.innerHTML = `
      <div class="mu-section-title">
        <span>🔥 惡魔廣場（無限波次積分 3D 副本）</span>
        <span class="mu-zen-txt">最高紀錄：${phase3.devilSquareBestScore.toLocaleString()} 分${
          phase3.devilSquareBestRank ? ` (#${phase3.devilSquareBestRank})` : ''
        }</span>
      </div>
      <div class="mu-list-sub">
        於 3D 惡魔祭壇挑戰<strong>不設上限的無限波次</strong>！清光即刷下一波，每波怪物強度持續提升，波數越高結算經驗、金幣、寶石與昆頓寶盒獎勵越豐厚（含<strong>本機模擬排名，非真人連線</strong>）！
      </div>
    `;

    const dsShortcut = document.createElement('div');
    dsShortcut.className = 'mu-card-actions';
    const craftDsBtn = document.createElement('button');
    craftDsBtn.className = 'mu-btn sm secondary';
    craftDsBtn.textContent = '🔥 前往合成爐鍛造惡魔廣場通行證';
    craftDsBtn.addEventListener('click', () => {
      this.chaosTab = 'ticket';
      this.open('chaos_goblin');
    });
    const lbDsBtn = document.createElement('button');
    lbDsBtn.className = 'mu-btn sm';
    lbDsBtn.textContent = '🌐 全服惡魔廣場排行榜';
    lbDsBtn.addEventListener('click', () => {
      this.leaderboardTab = 'devil_square';
      this.open('leaderboard');
    });
    dsShortcut.append(craftDsBtn, lbDsBtn);
    dsSec.append(dsShortcut);

    for (const spec of DEVIL_SQUARE_TIERS) {
      const owned = countTicketsForTier(p, 'devil_square', spec.tier);
      const canEnter = owned > 0 && p.level >= spec.reqLevel && !this.world.isInInstance();
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong style="color:#e9d5ff">${spec.label} <span class="mu-list-sub">(Lv.${spec.reqLevel}+)</span></strong>
          <span class="mu-list-sub">門票：惡魔廣場通行證 +${spec.tier}（持有 ${owned} 張）</span>
          <span class="mu-list-sub">獎勵：${spec.rewardExp.toLocaleString()} EXP · 寶石 · 前二名 🎁 昆頓寶盒 +${spec.rewardBoxTier}</span>
        </div>
      `;
      const enterBtn = document.createElement('button');
      enterBtn.className = `mu-btn sm ${canEnter ? '' : 'secondary'}`;
      enterBtn.textContent = canEnter ? '🔥 進入廣場' : owned <= 0 ? '缺門票' : `需 Lv.${spec.reqLevel}`;
      enterBtn.disabled = !canEnter;
      enterBtn.addEventListener('click', () => {
        const res = this.world.enterDevilSquare(spec.tier);
        if (res.ok) this.close();
      });
      row.append(enterBtn);
      dsSec.append(row);
    }

    body.append(dsSec);
  }

  private renderInstanceResult(body: HTMLElement): void {
    const res = this.instanceResult ?? this.world.lastInstanceSummary;
    if (!res) {
      body.innerHTML = `<div class="mu-section">尚無副本結算紀錄。</div>`;
      return;
    }

    const sec = document.createElement('div');
    sec.className = 'mu-section';
    sec.innerHTML = `
      <div class="mu-result-hero ${res.victory ? 'victory' : 'defeat'}">
        <div class="mu-result-title">${res.title}</div>
        <div class="mu-list-sub">${res.subtitle}</div>
      </div>
      <div class="mu-result-rewards">
        <div>✨ 獲得經驗：<strong>+${res.expGained.toLocaleString()} EXP</strong>${res.levelsGained > 0 ? ` (連升 ${res.levelsGained} 級！)` : ''}</div>
        <div>🪙 獲得金幣：<strong>+${res.zenGained.toLocaleString()} Zen</strong></div>
        ${
          res.itemsGranted.length > 0
            ? `<div>🎁 獲得道具：<strong>${res.itemsGranted.join('、')}</strong></div>`
            : ''
        }
      </div>
    `;

    if (res.arenaStats && res.arenaStats.length > 0) {
      const statWrap = document.createElement('div');
      statWrap.className = 'mu-rank-table';
      statWrap.innerHTML = `
        <div class="mu-section-title">
          <span>📊 競技活動戰績統計</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
      `;
      for (const st of res.arenaStats) {
        const row = document.createElement('div');
        row.className = 'mu-rank-row';
        row.innerHTML = `<span>${st.label}</span><strong style="color:#fde047">${st.value}</strong>`;
        statWrap.append(row);
      }
      sec.append(statWrap);
    }

    if (res.rankings && res.rankings.length > 0) {
      const rankWrap = document.createElement('div');
      rankWrap.className = 'mu-rank-table';
      rankWrap.innerHTML = `
        <div class="mu-section-title">
          <span>🏅 惡魔廣場積分排行榜</span>
          <span class="mu-marquee-tag">【本機模擬排名】</span>
        </div>
      `;
      for (const r of res.rankings) {
        const row = document.createElement('div');
        row.className = `mu-rank-row ${r.isPlayer ? 'me' : ''}`;
        row.innerHTML = `
          <span class="mu-rank-num">#${r.rank}</span>
          <span class="mu-rank-name">${r.name} <small>(${r.classLabel})</small></span>
          <strong class="mu-rank-score">${r.score.toLocaleString()} 分</strong>
        `;
        rankWrap.append(row);
      }
      sec.append(rankWrap);
    }

    const actions = document.createElement('div');
    actions.className = 'mu-card-actions';
    const bagBtn = document.createElement('button');
    bagBtn.className = 'mu-btn sm gold-btn';
    bagBtn.textContent = '🎒 開啟背包查看寶盒/獎勵';
    bagBtn.addEventListener('click', () => this.open('inventory'));
    const okBtn = document.createElement('button');
    okBtn.className = 'mu-btn sm success';
    okBtn.textContent = '確認返回';
    okBtn.addEventListener('click', () => this.close());
    actions.append(bagBtn, okBtn);
    sec.append(actions);
    body.append(sec);
  }

  private renderSocialHub(body: HTMLElement): void {
    const p4 = this.world.phase4;

    const notice = document.createElement('div');
    notice.className = 'mu-sim-disclaimer';
    notice.innerHTML =
      '<strong>🤖【本機模擬社交說明】</strong>本頁所有組隊隊友、公會成員、PK 紅名展示與聊天頻道皆為<strong>本機 AI 模擬</strong>，不假裝真人連線。';
    body.append(notice);

    const tabBar = document.createElement('div');
    tabBar.className = 'mu-social-tabs';
    const tabs: Array<{ id: SocialTabType; label: string }> = [
      { id: 'party', label: `🤝 AI組隊 (${1 + p4.aiPartyMembers.length}/5)` },
      { id: 'guild', label: `🏰 公會${p4.guild ? ` Lv.${p4.guild.level}` : ''}` },
      { id: 'pk_chat', label: '⚔️ PK展示 / 聊天' },
    ];
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.className = `mu-btn sm ${this.socialTab === t.id ? '' : 'secondary'}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.socialTab = t.id;
        this.render();
      });
      tabBar.append(btn);
    }
    body.append(tabBar);

    if (this.socialTab === 'party') {
      this.renderSocialPartyTab(body);
      return;
    }
    if (this.socialTab === 'guild') {
      this.renderSocialGuildTab(body);
      return;
    }
    this.renderSocialPkChatTab(body);
  }

  private renderSocialPartyTab(body: HTMLElement): void {
    const p = this.world.player;
    const p4 = this.world.phase4;
    const bonus = this.world.getPartyExpBonus();

    // 1. Party Synergy Summary Card
    const sumSec = document.createElement('div');
    sumSec.className = 'mu-section';
    sumSec.innerHTML = `
      <div class="mu-section-title">
        <span>🤝 5 人小隊狀態（本機 AI 模擬隊友）</span>
        <span style="color:#4ade80;font-weight:800">總經驗 +${bonus.totalBonusPct}%</span>
      </div>
      <div class="mu-synergy-box">
        <div>👥 隊伍人數：<strong>${bonus.partySize} / 5 人</strong>（人數加成 +${bonus.sizeBonusPct}%）</div>
        <div>✨ 職業搭配：<strong>${bonus.distinctClassCount} 種不同職業</strong>（${bonus.synergyLabel}）</div>
        <div class="mu-list-sub">
          ※ 已招募的 AI 隊友會直接現身於 3D 場景跟隨作戰、施放各職業招牌技，智弓隊友將自動施放治療／攻擊／防禦之光！
        </div>
      </div>
    `;

    const quickRow = document.createElement('div');
    quickRow.className = 'mu-card-actions';
    const fillBtn = document.createElement('button');
    fillBtn.className = 'mu-btn sm gold-btn';
    fillBtn.id = 'btn-autofill-party';
    fillBtn.textContent = '⚡ 一鍵組滿五職業黃金小隊 (+64% EXP)';
    fillBtn.disabled = p4.aiPartyMembers.length >= MAX_AI_TEAMMATES;
    fillBtn.addEventListener('click', () => {
      this.world.autoFillAiParty();
      this.cb.onRefresh();
      this.render();
    });
    quickRow.append(fillBtn);
    sumSec.append(quickRow);

    // Current Party Slots
    const selfRow = document.createElement('div');
    selfRow.className = 'mu-list-row';
    selfRow.innerHTML = `
      <div class="mu-list-info">
        <strong style="color:#4ade80">👑 ${p.name}（隊長・自己）</strong>
        <span class="mu-list-sub">職業：${getClassDisplayName(p.classId, p.jobTier)} · Lv.${p.level}</span>
      </div>
      <span class="mu-pill exc">隊長</span>
    `;
    sumSec.append(selfRow);

    for (const m of p4.aiPartyMembers) {
      const clsName = CLASSES[m.classId].names[0];
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong style="color:#7dd3fc">${m.name} <span class="mu-marquee-tag">[本機模擬]</span></strong>
          <span class="mu-list-sub">${clsName} · Lv.${p.level} · ${m.roleTag ?? 'AI 模擬隊友'}</span>
        </div>
      `;
      const leaveBtn = document.createElement('button');
      leaveBtn.className = 'mu-btn sm danger';
      leaveBtn.textContent = '請離';
      leaveBtn.addEventListener('click', () => {
        this.world.dismissAiMember(m.id);
        this.cb.onRefresh();
        this.render();
      });
      row.append(leaveBtn);
      sumSec.append(row);
    }

    body.append(sumSec);

    // 2. Recruitable AI Roster (Covers all 5 classes)
    const rosterSec = document.createElement('div');
    rosterSec.className = 'mu-section';
    rosterSec.innerHTML = `
      <div class="mu-section-title">
        <span>📋 招募本機 AI 模擬隊友（覆蓋五大職業）</span>
        <span class="mu-list-sub">${p4.aiPartyMembers.length}/${MAX_AI_TEAMMATES} 名</span>
      </div>
    `;

    for (const bp of AI_PARTY_ROSTER) {
      const inParty = p4.aiPartyMembers.some((m) => m.id === bp.id);
      const clsDef = CLASSES[bp.classId];
      const row = document.createElement('div');
      row.className = 'mu-list-row';
      row.innerHTML = `
        <div class="mu-list-info">
          <strong>${bp.name} <span class="mu-pill opt">${clsDef.names[0]}</span> <span class="mu-list-sub">[本機模擬]</span></strong>
          <span class="mu-list-sub" style="color:#fde68a">${bp.roleTag}</span>
          <span class="mu-list-sub">${bp.description}</span>
        </div>
      `;
      const recBtn = document.createElement('button');
      recBtn.className = `mu-btn sm ${inParty ? 'secondary' : 'success'}`;
      recBtn.textContent = inParty ? '✓ 已入隊' : '招募';
      recBtn.disabled = inParty || p4.aiPartyMembers.length >= MAX_AI_TEAMMATES;
      recBtn.addEventListener('click', () => {
        this.world.recruitAiMember(bp.id);
        this.cb.onRefresh();
        this.render();
      });
      row.append(recBtn);
      rosterSec.append(row);
    }
    body.append(rosterSec);
  }

  private renderSocialGuildTab(body: HTMLElement): void {
    const p = this.world.player;
    const p4 = this.world.phase4;

    if (!p4.guild) {
      // Create Custom Guild
      const createSec = document.createElement('div');
      createSec.className = 'mu-section';
      createSec.innerHTML = `
        <div class="mu-section-title">
          <span>🏰 建立專屬公會（含 5 名本機模擬 AI 成員）</span>
          <span class="mu-marquee-tag">【本機模擬】</span>
        </div>
        <div class="mu-guild-form">
          <input id="inp-guild-name" class="mu-input" type="text" maxlength="14" placeholder="輸入公會名稱（例：奇蹟光輝）" value="奇蹟光輝" />
          <input id="inp-guild-motto" class="mu-input" type="text" maxlength="40" placeholder="公會宣言" value="五職齊心，征戰奇蹟大陸！" />
          <button class="mu-btn sm gold-btn" id="btn-create-guild">✨ 建立公會（免費）</button>
        </div>
      `;
      createSec.querySelector('#btn-create-guild')!.addEventListener('click', () => {
        const nameEl = createSec.querySelector('#inp-guild-name') as HTMLInputElement;
        const mottoEl = createSec.querySelector('#inp-guild-motto') as HTMLInputElement;
        const res = createPlayerGuild(p4, p, nameEl.value, mottoEl.value);
        if (res.ok) {
          this.world.markDirty();
          this.cb.onRefresh();
        }
        this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
        this.render();
      });
      body.append(createSec);

      // Or Join Preset Simulated Guilds
      const joinSec = document.createElement('div');
      joinSec.className = 'mu-section';
      joinSec.innerHTML = `<div class="mu-section-title"><span>📋 加入本機模擬公會</span></div>`;
      for (const preset of SIMULATED_GUILD_PRESETS) {
        const row = document.createElement('div');
        row.className = 'mu-list-row';
        row.innerHTML = `
          <div class="mu-list-info">
            <strong style="color:#fde047">🏰 ${preset.name} <span class="mu-pill opt">Lv.${preset.baseLevel}</span></strong>
            <span class="mu-list-sub">${preset.motto}</span>
            <span class="mu-list-sub">AI 模擬成員：${preset.members.length} 人</span>
          </div>
        `;
        const joinBtn = document.createElement('button');
        joinBtn.className = 'mu-btn sm success';
        joinBtn.textContent = '加入公會';
        joinBtn.addEventListener('click', () => {
          const res = joinPresetGuild(p4, p, preset.id);
          if (res.ok) {
            this.world.markDirty();
            this.cb.onRefresh();
          }
          this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
          this.render();
        });
        row.append(joinBtn);
        joinSec.append(row);
      }
      body.append(joinSec);
    } else {
      const g = p4.guild;
      ensureGuildQuestsCurrent(g);
      const reqExp = guildExpRequiredForLevel(g.level);
      const expPct = Math.min(100, Math.round((g.exp / Math.max(1, reqExp)) * 100));
      const bonus = getGuildLevelBonus(g);

      // 1. Guild Info & Donate Card
      const infoSec = document.createElement('div');
      infoSec.className = 'mu-section';
      infoSec.innerHTML = `
        <div class="mu-section-title">
          <span>🏰 ${g.name} <span class="mu-pill exc">Lv.${g.level}</span></span>
          <span class="mu-zen-txt">個人貢獻：${g.contribution}</span>
        </div>
        <div class="mu-list-sub">${g.motto}</div>
        <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${expPct}%"></div></div>
        <div class="mu-list-sub">公會經驗：${g.exp}/${reqExp} ｜ ${bonus.summary}</div>
      `;
      const gActions = document.createElement('div');
      gActions.className = 'mu-card-actions';

      const donateBtn = document.createElement('button');
      donateBtn.className = 'mu-btn sm gold-btn';
      donateBtn.id = 'btn-guild-donate';
      donateBtn.textContent = `💰 捐獻 ${GUILD_DONATE_ZEN_COST.toLocaleString()} Zen (+${GUILD_DONATE_CONTRIBUTION} 貢獻)`;
      donateBtn.disabled = p.zen < GUILD_DONATE_ZEN_COST;
      donateBtn.addEventListener('click', () => {
        const res = donateToGuild(p4, p);
        if (res.ok) {
          this.world.markDirty();
          this.cb.onRefresh();
        }
        this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
        this.render();
      });

      const exitBtn = document.createElement('button');
      exitBtn.className = 'mu-btn sm secondary';
      exitBtn.textContent = '退出公會';
      exitBtn.addEventListener('click', () => {
        const res = leaveGuild(p4);
        this.world.markDirty();
        this.cb.onRefresh();
        this.cb.onToast(res.message, 'info');
        this.render();
      });

      gActions.append(donateBtn, exitBtn);
      infoSec.append(gActions);
      body.append(infoSec);

      // 2. Daily & Weekly Guild Quests
      const qSec = document.createElement('div');
      qSec.className = 'mu-section';
      qSec.innerHTML = `
        <div class="mu-section-title">
          <span>📜 公會每日／每週任務</span>
          <span class="mu-list-sub">完成領取貢獻、金幣與寶石</span>
        </div>
      `;
      for (const q of g.quests) {
        const pct = Math.min(100, Math.round((q.progress / Math.max(1, q.target)) * 100));
        const done = q.progress >= q.target;
        const itemLabel = q.rewardItemId ? ` · ${getItemTemplate(q.rewardItemId).name}×${q.rewardItemQty ?? 1}` : '';
        const card = document.createElement('div');
        card.className = 'mu-dq-card';
        card.innerHTML = `
          <div class="mu-dq-head">
            <span class="mu-dq-cat" style="border-color:${q.period === 'daily' ? '#38bdf8' : '#c084fc'};color:${q.period === 'daily' ? '#7dd3fc' : '#e9d5ff'}">
              ${q.period === 'daily' ? '每日' : '每週'}
            </span>
            <strong>${q.title}</strong>
            <span class="mu-dq-count">${q.progress}/${q.target}</span>
          </div>
          <div class="mu-list-sub">${q.description}</div>
          <div class="mu-dq-bar"><div class="mu-dq-fill" style="width:${pct}%"></div></div>
          <div class="mu-dq-foot">
            <span class="mu-list-sub">獎勵：貢獻 +${q.rewardContribution} · +${q.rewardZen.toLocaleString()} Zen${itemLabel}</span>
          </div>
        `;
        const claimBtn = document.createElement('button');
        claimBtn.className = `mu-btn sm ${q.claimed ? 'secondary' : done ? 'success' : 'secondary'}`;
        claimBtn.textContent = q.claimed ? '✓ 已領取' : done ? '🎁 領獎' : '進行中';
        claimBtn.disabled = q.claimed || !done;
        claimBtn.addEventListener('click', () => {
          const res = claimGuildQuestReward(p4, p, q.id);
          if (res.ok) {
            this.world.triggerChaosForgeVfx(true);
            this.world.markDirty();
            this.cb.onRefresh();
          }
          this.cb.onToast(res.message, res.ok ? 'gold' : 'danger');
          this.render();
        });
        card.querySelector('.mu-dq-foot')!.append(claimBtn);
        qSec.append(card);
      }
      body.append(qSec);

      // 3. AI Guild Members List (Explicitly marked as Local Simulated)
      const memSec = document.createElement('div');
      memSec.className = 'mu-section';
      memSec.innerHTML = `
        <div class="mu-section-title">
          <span>👥 公會成員名單（${g.members.length} 人）</span>
          <span class="mu-marquee-tag">【本機模擬成員】</span>
        </div>
      `;
      for (const m of g.members) {
        const row = document.createElement('div');
        row.className = 'mu-list-row';
        row.innerHTML = `
          <div class="mu-list-info">
            <strong style="color:${m.isPlayer ? '#4ade80' : '#f8fafc'}">
              ${m.name} <span class="mu-pill opt">${m.rank}</span>
            </strong>
            <span class="mu-list-sub">${CLASSES[m.classId].names[0]} Lv.${m.isPlayer ? p.level : m.level} · ${m.status}</span>
          </div>
          <span class="mu-zen-txt" style="font-size:11px">週貢獻 ${m.weeklyContribution}</span>
        `;
        memSec.append(row);
      }
      body.append(memSec);
    }

    // Castle Siege Skip Notice (Per Design Report Spec)
    const siegeSec = document.createElement('div');
    siegeSec.className = 'mu-section';
    siegeSec.innerHTML = `
      <div class="mu-section-title">
        <span>⚔️ 羅蘭攻城戰（Castle Siege）規格說明</span>
        <span class="mu-pill opt">略過真版</span>
      </div>
      <div class="mu-list-sub">${CASTLE_SIEGE_SKIP_NOTICE}</div>
    `;
    body.append(siegeSec);
  }

  private renderSocialPkChatTab(body: HTMLElement): void {
    const p = this.world.player;
    const p4 = this.world.phase4;
    const stage = getPkStageSpec(p4.pkSim.pkScore);

    // 1. Simulated PK Red-Name Showcase (No real PvP!)
    const pkSec = document.createElement('div');
    pkSec.className = 'mu-section';
    pkSec.innerHTML = `
      <div class="mu-section-title">
        <span>⚔️ 模擬 PK 紅名規則展示（不實作真連線 PK）</span>
        <span class="mu-marquee-tag">【本機模擬】</span>
      </div>
      <div class="mu-pk-preview">
        <div style="font-size:14px;font-weight:900;color:${stage.nameColor}">
          ${stage.score !== 0 ? `[${stage.shortTag}] ` : ''}${p.name}（目前：${stage.label}）
        </div>
        <div class="mu-list-sub" style="margin-top:4px">${stage.ruleDesc}</div>
        <div class="mu-list-sub">🛡️ 衛兵規則：${stage.guardBehavior}</div>
        ${
          stage.score > 0
            ? `<div class="mu-list-sub" style="color:#fde047">✨ 打怪洗紅進度：${p4.pkSim.washKillsProgress}/5 隻魔物（每 5 殺自動降 1 階惡名）</div>`
            : ''
        }
      </div>
    `;

    const pkActions = document.createElement('div');
    pkActions.className = 'mu-card-actions';

    const duelBtn = document.createElement('button');
    duelBtn.className = 'mu-btn sm danger';
    duelBtn.id = 'btn-sim-pk-red';
    duelBtn.textContent = '🔴 模擬切磋 (+1 紅名展示)';
    duelBtn.addEventListener('click', () => {
      const res = simulatePkDuel(p4);
      this.world.markDirty();
      this.cb.onRefresh();
      this.cb.onToast(res.message, 'danger');
      this.render();
    });

    const heroBtn = document.createElement('button');
    heroBtn.className = 'mu-btn sm';
    heroBtn.textContent = '🔵 模擬正義英雄 (藍名)';
    heroBtn.addEventListener('click', () => {
      const res = simulateHeroDeed(p4);
      this.world.markDirty();
      this.cb.onRefresh();
      this.cb.onToast(res.message, 'info');
      this.render();
    });

    const washBtn = document.createElement('button');
    washBtn.className = 'mu-btn sm success';
    washBtn.textContent = '⚪ 一鍵洗紅 (白名)';
    washBtn.addEventListener('click', () => {
      const res = resetPkToNeutral(p4);
      this.world.markDirty();
      this.cb.onRefresh();
      this.cb.onToast(res.message, 'green');
      this.render();
    });

    pkActions.append(duelBtn, heroBtn, washBtn);
    pkSec.append(pkActions);

    const table = document.createElement('div');
    table.className = 'mu-pk-table';
    for (const sp of PK_STAGE_SPECS) {
      const row = document.createElement('div');
      row.className = `mu-rank-row ${sp.score === stage.score ? 'me' : ''}`;
      row.innerHTML = `
        <strong style="color:${sp.nameColor}">${sp.label}</strong>
        <span class="mu-list-sub" style="text-align:right">惡名值 ${sp.score}</span>
      `;
      table.append(row);
    }
    pkSec.append(table);
    body.append(pkSec);

    // 2. Local Simulated Chat Channel & Log
    const chatSec = document.createElement('div');
    chatSec.className = 'mu-section';
    chatSec.innerHTML = `
      <div class="mu-section-title">
        <span>💬 模擬聊天頻道（AI 戰友即時互動）</span>
        <span class="mu-marquee-tag">【本機模擬】</span>
      </div>
    `;

    const chBar = document.createElement('div');
    chBar.className = 'mu-card-actions';
    const chList: Array<{ id: SimulatedChatChannel; label: string }> = [
      { id: 'world', label: '世界' },
      { id: 'guild', label: '公會' },
      { id: 'party', label: '隊伍' },
    ];
    for (const c of chList) {
      const b = document.createElement('button');
      b.className = `mu-btn sm ${this.chatChannel === c.id ? '' : 'secondary'}`;
      b.textContent = `【本機模擬・${c.label}】`;
      b.addEventListener('click', () => {
        this.chatChannel = c.id;
        this.render();
      });
      chBar.append(b);
    }
    chatSec.append(chBar);

    const feed = document.createElement('div');
    feed.className = 'mu-chat-feed';
    const logs = p4.chatLog ?? [];
    if (logs.length === 0) {
      feed.innerHTML = `<div class="mu-list-sub">【本機模擬】輸入訊息測試與 AI 隊友／公會成員互動（例：幫我加 Buff、混沌城堡怎麼打）！</div>`;
    } else {
      for (const m of logs.slice(-8)) {
        const line = document.createElement('div');
        line.className = 'mu-chat-line';
        const chTag = m.channel === 'guild' ? '公會' : m.channel === 'party' ? '隊伍' : '世界';
        line.innerHTML = `<span class="mu-marquee-tag">【本機模擬・${chTag}】</span><strong>${m.sender}：</strong><span>${m.text}</span>`;
        feed.append(line);
      }
    }
    chatSec.append(feed);

    const sendRow = document.createElement('div');
    sendRow.className = 'mu-chat-send';
    sendRow.innerHTML = `
      <input id="inp-sim-chat" class="mu-input" type="text" maxlength="60" placeholder="輸入本機模擬聊天訊息..." />
      <button class="mu-btn sm" id="btn-sim-chat-send">發送</button>
    `;
    sendRow.querySelector('#btn-sim-chat-send')!.addEventListener('click', () => {
      const inp = sendRow.querySelector('#inp-sim-chat') as HTMLInputElement;
      const txt = inp.value.trim();
      if (!txt) return;
      pushSimulatedChat(p4, this.chatChannel, p.name, txt, false);
      generateLocalAiChatReply(p4, this.chatChannel, txt);
      this.world.markDirty();
      this.render();
    });
    chatSec.append(sendRow);
    body.append(chatSec);
  }

  private renderAutoConfig(body: HTMLElement): void {
    const p = this.world.player;
    const auto = p.autoSettings;
    const filter = auto.lootFilter;
    const sell = auto.autoSell;
    const maxSlots = getMaxInventorySlots(p.storagePagesUnlocked);

    // Top Tabs
    const tabBar = document.createElement('div');
    tabBar.className = 'mu-auto-tabs';
    const tabLoot = document.createElement('button');
    tabLoot.id = 'tab-auto-loot-sell';
    tabLoot.className = `mu-btn sm ${this.autoConfigTab === 'loot_sell' ? '' : 'secondary'}`;
    tabLoot.textContent = '💰 拾取／自動賣出';
    tabLoot.addEventListener('click', () => {
      this.autoConfigTab = 'loot_sell';
      this.render();
    });

    const tabPot = document.createElement('button');
    tabPot.id = 'tab-auto-potions';
    tabPot.className = `mu-btn sm ${this.autoConfigTab === 'potions' ? '' : 'secondary'}`;
    tabPot.textContent = '⚡ 喝藥與掛機輔助';
    tabPot.addEventListener('click', () => {
      this.autoConfigTab = 'potions';
      this.render();
    });

    tabBar.append(tabLoot, tabPot);
    body.append(tabBar);

    if (this.autoConfigTab === 'loot_sell') {
      // ==================== 1. AUTO-PICKUP SECTION ====================
      const lootSec = document.createElement('div');
      lootSec.className = 'mu-section';
      lootSec.innerHTML = `
        <div class="mu-section-title">
          <span>🎒 自動拾取設定 (Auto-Pickup)</span>
          <div style="display:flex;gap:4px">
            <button class="mu-btn sm secondary" id="btn-loot-all">全選</button>
            <button class="mu-btn sm secondary" id="btn-loot-rare">僅撿稀有</button>
          </div>
        </div>
        <label class="mu-toggle-row master">
          <div>
            <strong>啟用自動拾取</strong>
            <div class="mu-list-sub">掛機中自動靠近並撿取符合下方勾選類別的地面戰利品</div>
          </div>
          <input id="cfg-autoloot" type="checkbox" ${auto.autoLoot ? 'checked' : ''} />
        </label>
        <div class="mu-loot-list ${auto.autoLoot ? '' : 'dimmed'}" id="cfg-loot-categories">
          <label class="mu-toggle-row">
            <div>
              <span style="color:#f59e0b;font-weight:700">🛡️ 非本職業物品不拾取</span>
              <div class="mu-list-sub">開啟後自動略過其他職業專屬裝備、技能書與翅膀；金幣、寶石、藥水、飾品等通用物品不受影響</div>
            </div>
            <input id="cfg-loot-ownclass" type="checkbox" ${filter.ownClassOnly ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#fde047;font-weight:700">🪙 金幣（Zen）</span>
            </div>
            <input id="cfg-loot-zen" type="checkbox" ${filter.zen ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#e879f9;font-weight:700">💎 寶石／羽毛／合成材料</span>
              <div class="mu-list-sub">祝福・靈魂・生命・瑪雅・創造・洛克／神鷹之羽・昆頓寶盒・轉職信物・門票</div>
            </div>
            <input id="cfg-loot-materials" type="checkbox" ${filter.materials ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#22d3ee;font-weight:700">📖 技能書</span>
            </div>
            <input id="cfg-loot-skillbooks" type="checkbox" ${filter.skillbooks ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#cbd5e1;font-weight:700">⚔️ 普通白裝（非卓越裝備）</span>
              <div class="mu-list-sub">關閉後所有無卓越詞條的普通裝備（含一般強化／幸運／追加）皆不自動拾取</div>
            </div>
            <input id="cfg-loot-normal" type="checkbox" ${filter.normalEquip ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#4ade80;font-weight:700">✨ 卓越裝備（綠字詞條裝備）</span>
            </div>
            <input id="cfg-loot-excellent" type="checkbox" ${filter.excellentEquip ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row ${filter.normalEquip ? '' : 'dimmed'}">
            <div>
              <span style="color:#38bdf8;font-weight:700">🍀 幸運／追加普通裝備</span>
              <div class="mu-list-sub">僅在勾選「普通白裝」時生效；取消普通白裝即一併忽略</div>
            </div>
            <input id="cfg-loot-luckopt" type="checkbox" ${filter.normalEquip && filter.luckOptionEquip ? 'checked' : ''} ${auto.autoLoot && filter.normalEquip ? '' : 'disabled'} />
          </label>
          <label class="mu-toggle-row">
            <div>
              <span style="color:#f87171;font-weight:700">❤ 藥水（紅水／藍水）</span>
            </div>
            <input id="cfg-loot-potions" type="checkbox" ${filter.potions ? 'checked' : ''} ${auto.autoLoot ? '' : 'disabled'} />
          </label>
        </div>
      `;
      body.append(lootSec);

      const bindFilter = (id: string, key: keyof typeof filter) => {
        const el = lootSec.querySelector(id) as HTMLInputElement;
        el.addEventListener('change', () => {
          filter[key] = el.checked;
          this.world.flushSave();
          this.cb.onRefresh();
        });
      };

      const autoLootEl = lootSec.querySelector('#cfg-autoloot') as HTMLInputElement;
      autoLootEl.addEventListener('change', () => {
        auto.autoLoot = autoLootEl.checked;
        this.world.flushSave();
        this.cb.onRefresh();
        this.render();
      });

      lootSec.querySelector('#btn-loot-all')!.addEventListener('click', () => {
        auto.autoLoot = true;
        filter.ownClassOnly = false;
        filter.zen = true;
        filter.materials = true;
        filter.skillbooks = true;
        filter.normalEquip = true;
        filter.excellentEquip = true;
        filter.luckOptionEquip = true;
        filter.potions = true;
        this.world.flushSave();
        this.cb.onToast('已啟用全部類別自動拾取', 'green');
        this.render();
      });

      lootSec.querySelector('#btn-loot-rare')!.addEventListener('click', () => {
        auto.autoLoot = true;
        filter.zen = true;
        filter.materials = true;
        filter.skillbooks = true;
        filter.normalEquip = false;
        filter.excellentEquip = true;
        filter.luckOptionEquip = false;
        filter.potions = false;
        this.world.flushSave();
        this.cb.onToast('已套用「僅撿稀有與金幣」過濾規則（不撿任何白裝）', 'gold');
        this.render();
      });

      bindFilter('#cfg-loot-ownclass', 'ownClassOnly');
      bindFilter('#cfg-loot-zen', 'zen');
      bindFilter('#cfg-loot-materials', 'materials');
      bindFilter('#cfg-loot-skillbooks', 'skillbooks');
      const normalEl = lootSec.querySelector('#cfg-loot-normal') as HTMLInputElement;
      normalEl.addEventListener('change', () => {
        filter.normalEquip = normalEl.checked;
        if (!normalEl.checked) {
          filter.luckOptionEquip = false;
        }
        this.world.flushSave();
        this.cb.onRefresh();
        this.render();
      });
      bindFilter('#cfg-loot-excellent', 'excellentEquip');
      bindFilter('#cfg-loot-luckopt', 'luckOptionEquip');
      bindFilter('#cfg-loot-potions', 'potions');

      // ==================== 2. AUTO-SELL SECTION ====================
      const matchCountInBag = p.inventory.filter((it) =>
        shouldAutoSellItem(it, { ...sell, enabled: true }, p)
      ).length;

      const sellSec = document.createElement('div');
      sellSec.className = 'mu-section';
      sellSec.innerHTML = `
        <div class="mu-section-title">
          <span>💰 自動賣出規則 (Auto-Sell)</span>
          <span class="mu-list-sub">背包 ${p.inventory.length}/${maxSlots}</span>
        </div>
        <label class="mu-toggle-row master">
          <div>
            <strong>啟用自動賣出（換成 Zen）</strong>
            <div class="mu-list-sub">掛機自動拾取時依規則將多餘裝備直接換成金幣</div>
          </div>
          <input id="cfg-autosell-enabled" type="checkbox" ${sell.enabled ? 'checked' : ''} />
        </label>

        <div class="mu-mode-pills">
          <button class="mu-btn sm ${sell.mode === 'on_pickup' ? '' : 'secondary'}" id="cfg-autosell-mode-pickup">⚡ 拾取後立即賣出</button>
          <button class="mu-btn sm ${sell.mode === 'bag_threshold' ? '' : 'secondary'}" id="cfg-autosell-mode-bag">🎒 背包達門檻時賣出</button>
        </div>

        ${
          sell.mode === 'bag_threshold'
            ? `<label style="font-size:11.5px;display:flex;flex-direction:column;gap:4px">
                <span>背包觸發自動賣出門檻：<strong id="cfg-autosell-bag-val">${Math.round(sell.bagThresholdPct * 100)}%</strong>（達 <span id="cfg-autosell-bag-slots">${Math.ceil(maxSlots * sell.bagThresholdPct)}</span>/${maxSlots} 格觸發）</span>
                <input id="cfg-autosell-bag-pct" type="range" min="50" max="95" step="5" value="${Math.round(sell.bagThresholdPct * 100)}" style="width:100%" />
              </label>`
            : ''
        }

        <div class="mu-loot-list">
          <label class="mu-toggle-row">
            <div>
              <strong>自動賣出普通白裝</strong>
              <div class="mu-list-sub">無卓越、無幸運、無追加屬性之一般裝備（非材料）</div>
            </div>
            <input id="cfg-autosell-white" type="checkbox" ${sell.sellNormalWhite ? 'checked' : ''} />
          </label>

          <div class="mu-toggle-row">
            <div style="flex:1;min-width:0">
              <strong>自動賣出低階非卓越裝備</strong>
              <div class="mu-list-sub">階級 ≤ 指定門檻之非卓越武器／防具／飾品</div>
            </div>
            <select id="cfg-autosell-tier" class="mu-tier-select" aria-label="低階裝備門檻">
              ${[1, 2, 3, 4, 5]
                .map(
                  (t) =>
                    `<option value="${t}" ${sell.maxSellTier === t ? 'selected' : ''}>≤ 第 ${t} 階</option>`
                )
                .join('')}
            </select>
            <input id="cfg-autosell-lowtier" type="checkbox" ${sell.sellLowTierEquip ? 'checked' : ''} aria-label="自動賣出低階非卓越裝備" />
          </div>

          <label class="mu-toggle-row">
            <div>
              <span>僅賣出無幸運且無追加裝備</span>
              <div class="mu-list-sub">勾選後保留含「幸運」或「+追4~16」之低階裝備</div>
            </div>
            <input id="cfg-autosell-noluckopt" type="checkbox" ${sell.sellNoLuckNoOptOnly ? 'checked' : ''} />
          </label>

          <label class="mu-toggle-row">
            <div>
              <strong style="color:#fbbf24">⚔️ 自動賣出戰力較低的裝備</strong>
              <div class="mu-list-sub">比身上同欄位已裝備物品預估戰力低時自動賣出（空欄位不賣；戒指比對較弱那格）</div>
            </div>
            <input id="cfg-autosell-lowerpower" type="checkbox" ${sell.sellLowerPowerEquip ? 'checked' : ''} />
          </label>

          <label class="mu-toggle-row ${sell.sellLowerPowerEquip ? '' : 'dimmed'}">
            <div>
              <span style="color:#4ade80;font-weight:700">✨ 含戰力較低的卓越裝備</span>
              <div class="mu-list-sub">僅在勾選上方選項時生效；仍保留 +7↑ 高強化與寶石／羽毛／寶盒等重要物品</div>
            </div>
            <input id="cfg-autosell-lowerpower-exc" type="checkbox" ${sell.sellLowerPowerEquip && sell.sellLowerPowerIncludeExcellent ? 'checked' : ''} ${sell.sellLowerPowerEquip ? '' : 'disabled'} />
          </label>
        </div>

        <div class="mu-safety-shield">
          <label class="mu-toggle-row" style="background:transparent;border:none;padding:0">
            <div>
              <strong style="color:#86efac">🛡️ 安全保護鎖（預設保護）</strong>
              <div class="mu-list-sub" style="color:#bbf7d0">
                絕不自動賣出：卓越裝備、五種寶石、洛克／神鷹之羽、技能書、昆頓寶盒、活動門票、轉職信物、翅膀、寵物、瑪雅武器，以及高階(≥6階)／高強化(+7↑)裝備。
              </div>
            </div>
            <input id="cfg-autosell-protect" type="checkbox" ${sell.protectRareItems ? 'checked' : ''} />
          </label>
        </div>

        <div class="mu-autosell-footer">
          <div class="mu-list-sub">
            本次自動賣出：<strong class="mu-zen-txt">${this.world.autoSoldCount} 件（+${this.world.autoSoldZen.toLocaleString()} Zen）</strong>
          </div>
          <button class="mu-btn sm ${matchCountInBag > 0 ? 'success' : 'secondary'}" id="btn-autosell-now">
            💰 立即清理背包 (${matchCountInBag}件)
          </button>
        </div>
      `;
      body.append(sellSec);

      const sellEnabledEl = sellSec.querySelector('#cfg-autosell-enabled') as HTMLInputElement;
      sellEnabledEl.addEventListener('change', () => {
        sell.enabled = sellEnabledEl.checked;
        this.world.flushSave();
        this.cb.onRefresh();
        this.cb.onToast(
          sell.enabled ? '💰 自動賣出已啟動（安全保護鎖生效中）' : '已關閉自動賣出',
          sell.enabled ? 'gold' : 'info'
        );
      });

      sellSec.querySelector('#cfg-autosell-mode-pickup')!.addEventListener('click', () => {
        sell.mode = 'on_pickup';
        this.world.flushSave();
        this.render();
      });

      sellSec.querySelector('#cfg-autosell-mode-bag')!.addEventListener('click', () => {
        sell.mode = 'bag_threshold';
        this.world.flushSave();
        this.render();
      });

      const bagRange = sellSec.querySelector('#cfg-autosell-bag-pct') as HTMLInputElement | null;
      const bagVal = sellSec.querySelector('#cfg-autosell-bag-val') as HTMLElement | null;
      const bagSlots = sellSec.querySelector('#cfg-autosell-bag-slots') as HTMLElement | null;
      bagRange?.addEventListener('input', () => {
        sell.bagThresholdPct = Number(bagRange.value) / 100;
        if (bagVal) bagVal.textContent = `${bagRange.value}%`;
        if (bagSlots) bagSlots.textContent = String(Math.ceil(maxSlots * sell.bagThresholdPct));
        this.world.markDirty();
      });
      bagRange?.addEventListener('change', () => {
        sell.bagThresholdPct = Number(bagRange.value) / 100;
        this.world.flushSave();
      });

      const sellWhiteEl = sellSec.querySelector('#cfg-autosell-white') as HTMLInputElement;
      sellWhiteEl.addEventListener('change', () => {
        sell.sellNormalWhite = sellWhiteEl.checked;
        this.world.flushSave();
        this.render();
      });

      const sellLowTierEl = sellSec.querySelector('#cfg-autosell-lowtier') as HTMLInputElement;
      sellLowTierEl.addEventListener('change', () => {
        sell.sellLowTierEquip = sellLowTierEl.checked;
        this.world.flushSave();
        this.render();
      });

      const sellTierSelect = sellSec.querySelector('#cfg-autosell-tier') as HTMLSelectElement;
      sellTierSelect.addEventListener('change', () => {
        sell.maxSellTier = Number(sellTierSelect.value);
        this.world.flushSave();
        this.render();
      });

      const sellNoLuckEl = sellSec.querySelector('#cfg-autosell-noluckopt') as HTMLInputElement;
      sellNoLuckEl.addEventListener('change', () => {
        sell.sellNoLuckNoOptOnly = sellNoLuckEl.checked;
        this.world.flushSave();
        this.render();
      });

      const sellLowerPowerEl = sellSec.querySelector('#cfg-autosell-lowerpower') as HTMLInputElement;
      sellLowerPowerEl.addEventListener('change', () => {
        sell.sellLowerPowerEquip = sellLowerPowerEl.checked;
        if (!sellLowerPowerEl.checked) {
          sell.sellLowerPowerIncludeExcellent = false;
        }
        this.world.flushSave();
        this.render();
      });

      const sellLowerPowerExcEl = sellSec.querySelector('#cfg-autosell-lowerpower-exc') as HTMLInputElement;
      sellLowerPowerExcEl.addEventListener('change', () => {
        sell.sellLowerPowerIncludeExcellent = sellLowerPowerExcEl.checked;
        this.world.flushSave();
        this.render();
      });

      const sellProtectEl = sellSec.querySelector('#cfg-autosell-protect') as HTMLInputElement;
      sellProtectEl.addEventListener('change', () => {
        sell.protectRareItems = sellProtectEl.checked;
        this.world.flushSave();
        this.render();
      });

      sellSec.querySelector('#btn-autosell-now')!.addEventListener('click', () => {
        const res = this.world.sweepInventoryAutoSell(true);
        if (res.soldCount === 0) {
          this.cb.onToast('背包內沒有符合自動賣出規則的裝備（稀有物已受安全保護）', 'info');
        } else {
          this.world.flushSave();
        }
        this.cb.onRefresh();
        this.render();
      });
      return;
    }

    // ==================== TAB 2: POTIONS & AUTO-HUNT ASSIST ====================
    const sec = document.createElement('div');
    sec.className = 'mu-section';
    sec.innerHTML = `
      <div class="mu-section-title"><span>⚡ 自動喝藥與掛機輔助</span></div>
      <label class="mu-toggle-row master">
        <div>
          <strong>⚡ 自動掛機刷怪</strong>
          <div class="mu-list-sub">自動尋怪、施放技能並配合拾取／賣出規則掛機</div>
        </div>
        <input id="cfg-autohunt" type="checkbox" ${auto.autoHunt ? 'checked' : ''} />
      </label>
      <label class="mu-toggle-row">
        <span>啟用自動喝藥</span>
        <input id="cfg-autopot" type="checkbox" ${auto.autoPotion ? 'checked' : ''} />
      </label>
      <label style="font-size:12px">
        紅水自動觸發門檻：<strong id="cfg-hp-val">${Math.round(auto.hpThreshold * 100)}%</strong>
        <input id="cfg-hp-range" type="range" min="15" max="90" step="5" value="${Math.round(auto.hpThreshold * 100)}" style="width:100%" />
      </label>
      <label style="font-size:12px">
        藍水自動觸發門檻：<strong id="cfg-mp-val">${Math.round(auto.mpThreshold * 100)}%</strong>
        <input id="cfg-mp-range" type="range" min="15" max="90" step="5" value="${Math.round(auto.mpThreshold * 100)}" style="width:100%" />
      </label>
      <label class="mu-toggle-row">
        <span>掛機自動施放輔助 Buff / 治療</span>
        <input id="cfg-autobuff" type="checkbox" ${auto.autoBuff ? 'checked' : ''} />
      </label>
      <label class="mu-toggle-row master" style="margin-top:8px;border-color:rgba(129,140,248,0.45);background:rgba(49,46,129,0.22)">
        <div>
          <strong style="color:#c7d2fe">🌙 離線自動掛機（最長 12 小時）</strong>
          <div class="mu-list-sub">關閉視窗或切到背景後仍持續於目前地圖自動刷怪，並套用您的拾取過濾與自動賣出規則，最多累計 12 小時收益</div>
        </div>
        <input id="cfg-offline-hunt" type="checkbox" ${auto.offlineHuntEnabled !== false ? 'checked' : ''} />
      </label>
      <div id="cfg-offline-est" class="mu-list-sub" style="margin-top:6px;padding:8px 10px;border-radius:8px;background:rgba(15,23,42,0.55);border:1px solid rgba(148,163,184,0.2)"></div>
      <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(148,163,184,0.18)">
        <div style="font-weight:700;font-size:13px;margin-bottom:6px;color:#f8fafc">🔋 畫面效能與省電模式</div>
        <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">
          <button class="mu-btn sm ${this.world.quality.getMode() === 'power_saver' ? 'success' : 'secondary'}" id="cfg-perf-saver">🔋 省電模式</button>
          <button class="mu-btn sm ${this.world.quality.getMode() === 'high' ? '' : 'secondary'}" id="cfg-perf-high">⚡ 高效能</button>
          <button class="mu-btn sm ${this.world.quality.getMode() === 'auto' ? '' : 'secondary'}" id="cfg-perf-auto">🤖 自動調節</button>
        </div>
        <div class="mu-list-sub" style="margin-top:6px">
          ${this.world.quality.getMode() === 'power_saver'
            ? '🔋 省電模式：鎖定 30 FPS、1.0x 解析度並關閉環境光影粒子，大幅降低手機發熱與耗電（不影響打怪與掛機收益）。'
            : this.world.quality.getMode() === 'high'
              ? '⚡ 高效能模式：鎖定 60 FPS、高解析度渲染並全開強化流光與戰鬥粒子特效。'
              : '🤖 自動調節：依裝置當下幀率自動於高／中／低畫質間動態切換。'}
        </div>
      </div>
      <label class="mu-toggle-row" style="margin-top:10px;border-color:rgba(250,204,21,0.38);background:rgba(120,53,15,0.18)">
        <div>
          <strong style="color:#fde68a">🧍 3D 骨骼模型（路線 A・英雄與怪物 .glb 渲染）</strong>
          <div class="mu-list-sub">啟用真實骨骼動畫 3D 英雄（骨骼掛載 MU 武器／盾牌／翅膀）與全地圖怪物／Boss（關閉則切回經典程序化 3D 模型）</div>
        </div>
        <input id="cfg-use-glb" type="checkbox" ${auto.useGlbModels !== false ? 'checked' : ''} />
      </label>
    `;

    body.append(sec);

    const offlineEstEl = sec.querySelector('#cfg-offline-est') as HTMLElement;
    const est = estimateOfflineRates(p, this.world.phase4.aiPartyMembers);
    offlineEstEl.innerHTML =
      auto.offlineHuntEnabled !== false
        ? `📍 目前離線掛點：<strong>${est.mapName}・${est.spotName}</strong>｜預估每小時約 <strong>${est.killsPerHour.toLocaleString()}</strong> 隻怪、<strong>+${est.expPerHour.toLocaleString()}</strong> EXP${est.partyBonusPct > 0 ? `（含組隊 +${est.partyBonusPct}%）` : ''}、<strong>+${est.zenPerHour.toLocaleString()}</strong> Zen`
        : '⏸️ 離線自動掛機目前已暫停，勾選上方開關即可於離開遊戲時自動累積最多 12 小時收益。';

    const autoHunt = sec.querySelector('#cfg-autohunt') as HTMLInputElement;
    const hpRange = sec.querySelector('#cfg-hp-range') as HTMLInputElement;
    const mpRange = sec.querySelector('#cfg-mp-range') as HTMLInputElement;
    const hpVal = sec.querySelector('#cfg-hp-val') as HTMLElement;
    const mpVal = sec.querySelector('#cfg-mp-val') as HTMLElement;
    const autoPot = sec.querySelector('#cfg-autopot') as HTMLInputElement;
    const autoBuff = sec.querySelector('#cfg-autobuff') as HTMLInputElement;

    autoHunt.addEventListener('change', () => {
      auto.autoHunt = autoHunt.checked;
      this.world.flushSave();
      this.cb.onRefresh();
    });
    hpRange.addEventListener('input', () => {
      auto.hpThreshold = Number(hpRange.value) / 100;
      hpVal.textContent = `${hpRange.value}%`;
      this.world.markDirty();
    });
    hpRange.addEventListener('change', () => {
      auto.hpThreshold = Number(hpRange.value) / 100;
      this.world.flushSave();
    });
    mpRange.addEventListener('input', () => {
      auto.mpThreshold = Number(mpRange.value) / 100;
      mpVal.textContent = `${mpRange.value}%`;
      this.world.markDirty();
    });
    mpRange.addEventListener('change', () => {
      auto.mpThreshold = Number(mpRange.value) / 100;
      this.world.flushSave();
    });
    autoPot.addEventListener('change', () => {
      auto.autoPotion = autoPot.checked;
      this.world.flushSave();
    });
    autoBuff.addEventListener('change', () => {
      auto.autoBuff = autoBuff.checked;
      this.world.flushSave();
    });

    const offlineHunt = sec.querySelector('#cfg-offline-hunt') as HTMLInputElement;
    offlineHunt.addEventListener('change', () => {
      auto.offlineHuntEnabled = offlineHunt.checked;
      this.world.flushSave();
      this.cb.onToast(
        offlineHunt.checked
          ? '🌙 已啟用離線自動掛機（上限 12 小時）'
          : '已關閉離線自動掛機',
        offlineHunt.checked ? 'gold' : 'info'
      );
      this.render();
    });

    const applyPerfMode = (mode: 'power_saver' | 'high' | 'auto') => {
      auto.performanceMode = mode;
      this.world.quality.setMode(mode, true);
      this.world.flushSave();
      this.cb.onRefresh();
      this.cb.onToast(
        mode === 'power_saver'
          ? '🔋 已切換為【省電模式】（30 FPS・低耗電）'
          : mode === 'high'
            ? '⚡ 已切換為【高效能模式】（60 FPS・高畫質）'
            : '🤖 已切換為【自動效能調節】',
        mode === 'power_saver' ? 'info' : 'gold'
      );
      this.render();
    };
    sec.querySelector('#cfg-perf-saver')!.addEventListener('click', () => applyPerfMode('power_saver'));
    sec.querySelector('#cfg-perf-high')!.addEventListener('click', () => applyPerfMode('high'));
    sec.querySelector('#cfg-perf-auto')!.addEventListener('click', () => applyPerfMode('auto'));
    const useGlbCb = sec.querySelector('#cfg-use-glb') as HTMLInputElement;
    useGlbCb.addEventListener('change', () => {
      auto.useGlbModels = useGlbCb.checked;
      this.world.flushSave();
      this.cb.onToast(
        useGlbCb.checked
          ? '🧍 已啟用【路線 A・3D 骨骼模型 (.glb)】'
          : '🛡️ 已切回【經典程序化 MU 3D 盔甲】',
        'gold'
      );
      this.render();
    });
  }

  private renderOfflineReward(body: HTMLElement): void {
    const r = this.offlineReward;
    if (!r) {
      body.innerHTML = '<div class="mu-list-sub">目前沒有可顯示的離線掛機收益。</div>';
      return;
    }

    const sec = document.createElement('div');
    sec.className = 'mu-section';
    const durationText = formatOfflineDuration(r.effectiveSec);
    const capBadge = r.wasCapped
      ? '<span class="mu-badge gold">已達 12 小時上限</span>'
      : '<span class="mu-badge">最長 12 小時</span>';

    const lootRowsHtml =
      r.lootHighlights.length > 0
        ? r.lootHighlights
            .map((it) => {
              const cls = it.isExcellent
                ? 'color:#4ade80;font-weight:700'
                : it.isRare
                  ? 'color:#e879f9;font-weight:700'
                  : 'color:#e2e8f0';
              return `<div class="mu-list-item" style="padding:6px 10px">
                <span style="${cls}">${it.name}</span>
                <strong>x${it.quantity.toLocaleString()}</strong>
              </div>`;
            })
            .join('')
        : '<div class="mu-list-sub">本次離線未拾取額外道具（可於「掛機設定」調整拾取過濾）。</div>';

    sec.innerHTML = `
      <div class="mu-section-title">
        <span>🗺️ ${r.mapName}・${r.spotName}</span>
        ${capBadge}
      </div>
      <div class="mu-list-sub" style="margin-bottom:10px">
        本次離線掛機結算時長：<strong style="color:#fde047">${durationText}</strong>${r.wasCapped ? `（實際離開 ${formatOfflineDuration(r.rawOfflineSec)}，依規則最多累計 12 小時）` : ''}${r.partyBonusPct > 0 ? `｜含 AI 組隊加成 +${r.partyBonusPct}%` : ''}
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:12px">
        <div class="mu-list-item" style="flex-direction:column;align-items:flex-start;gap:2px">
          <span class="mu-list-sub">⚔️ 擊殺怪物</span>
          <strong style="font-size:16px;color:#f8fafc">${r.kills.toLocaleString()} 隻</strong>
        </div>
        <div class="mu-list-item" style="flex-direction:column;align-items:flex-start;gap:2px">
          <span class="mu-list-sub">✨ 獲得經驗</span>
          <strong style="font-size:16px;color:#38bdf8">+${r.expGained.toLocaleString()}</strong>
          ${r.levelsGained > 0 ? `<span style="font-size:11px;color:#4ade80">升級 Lv.${r.levelBefore} → Lv.${r.levelAfter}（+${r.pointsGained} 屬性點）</span>` : ''}
        </div>
        <div class="mu-list-item" style="flex-direction:column;align-items:flex-start;gap:2px">
          <span class="mu-list-sub">🪙 獲得金幣</span>
          <strong style="font-size:16px;color:#fde047">+${r.totalZenGained.toLocaleString()} Zen</strong>
          ${r.zenFromAutoSell > 0 ? `<span style="font-size:11px;color:#fbbf24">含自動賣出 ${r.autoSoldCount} 件 (+${r.zenFromAutoSell.toLocaleString()})</span>` : ''}
        </div>
        <div class="mu-list-item" style="flex-direction:column;align-items:flex-start;gap:2px">
          <span class="mu-list-sub">🎒 入袋戰利品</span>
          <strong style="font-size:16px;color:#e879f9">${r.bagItemsAdded.toLocaleString()} 個</strong>
          ${r.bagFullSkippedCount > 0 ? `<span style="font-size:11px;color:#f87171">背包滿略過 ${r.bagFullSkippedCount} 件</span>` : ''}
        </div>
      </div>
      <div class="mu-section-title" style="margin-top:4px"><span>💎 精選戰利品摘要</span></div>
      <div style="display:flex;flex-direction:column;gap:4px;max-height:190px;overflow-y:auto;margin-bottom:12px">
        ${lootRowsHtml}
      </div>
      <button class="mu-btn success" id="btn-claim-offline" style="width:100%">
        ✅ 收益已入帳，繼續冒險
      </button>
    `;

    body.append(sec);
    sec.querySelector('#btn-claim-offline')!.addEventListener('click', () => {
      this.close();
      this.cb.onRefresh();
    });
  }

  private findItemByUid(uid: string | null): { item: ItemInstance; equippedSlot: EquipSlot | null } | null {
    if (!uid) return null;
    for (const s of SLOT_LABELS) {
      const it = this.world.player.equipment[s.slot];
      if (it && it.uid === uid) return { item: it, equippedSlot: s.slot };
    }
    const bag = this.world.player.inventory.find((i) => i.uid === uid);
    if (bag) return { item: bag, equippedSlot: null };
    return null;
  }

  private refreshLeaderboardFromCloud(mode: LeaderboardSortMode): void {
    const online = this.world.online;
    if (!online) return;
    this.leaderboardLoading = true;
    this.leaderboardError = null;
    void online
      .syncScore(
        this.world.player,
        this.world.derived,
        this.world.worldEvents.phase3,
        this.world.map.id,
        true
      )
      .then(() => online.fetchLeaderboard(mode))
      .then((res) => {
        this.leaderboardLoading = false;
        this.leaderboardFetchedOnce = true;
        this.leaderboardRows = res.rows;
        this.leaderboardError = res.ok ? null : (res.error ?? '讀取排行榜失敗');
        if (this.activeModal === 'leaderboard') {
          this.render();
        }
      });
  }

  private renderLeaderboard(body: HTMLElement): void {
    const online = this.world.online;
    const p = this.world.player;
    const myPower = computeHeroCombatPower(p, this.world.derived);
    const myWave = this.world.worldEvents.phase3.devilSquareBestWave ?? 0;
    const myScore = this.world.worldEvents.phase3.devilSquareBestScore ?? 0;
    const myBcTier = this.world.worldEvents.phase3.bloodCastleTierCleared ?? 0;
    const myBcSec = this.world.worldEvents.phase3.bloodCastleBestSec;
    const onlinePeers = online?.getOnlinePlayers() ?? [];
    const onlineCount = online?.getOnlineCount() ?? 1;

    if (!this.leaderboardFetchedOnce && !this.leaderboardLoading && this.leaderboardTab !== 'online') {
      this.refreshLeaderboardFromCloud(this.leaderboardTab);
    }

    // Status & My Record banner
    const mySec = document.createElement('div');
    mySec.className = 'mu-section';
    mySec.innerHTML = `
      <div class="mu-section-title">
        <span>${online?.isRealtimeConnected ? '🟢 已連線至全服多人在線頻道' : '🌐 雲端全服排行榜（Supabase）'}</span>
        <span class="mu-zen-txt">目前在線：${onlineCount} 人</span>
      </div>
      <div class="mu-list-sub">
        我的紀錄：<strong>${p.name}</strong> (Lv.${p.level} · 戰力 ${myPower.toLocaleString()}) ｜
        惡魔廣場 <strong>第 ${myWave} 波 / ${myScore.toLocaleString()} 分</strong> ｜
        血色城堡 <strong>${myBcTier > 0 ? `${myBcTier}階${myBcSec ? ` (${myBcSec}s)` : ''}` : '未通關'}</strong>
      </div>
      <div class="mu-card-actions" style="margin-top:6px">
        <button class="mu-btn sm" id="btn-lb-sync">☁️ 立即上傳並刷新榜單</button>
      </div>
    `;
    mySec.querySelector('#btn-lb-sync')?.addEventListener('click', () => {
      const mode: LeaderboardSortMode =
        this.leaderboardTab === 'online' ? 'devil_square' : this.leaderboardTab;
      this.refreshLeaderboardFromCloud(mode);
      this.render();
      this.cb.onToast('☁️ 正在同步你的最新戰績至全服排行榜...', 'gold');
    });
    body.append(mySec);

    // Tabs
    const tabBar = document.createElement('div');
    tabBar.className = 'mu-tab-bar';
    const tabs: Array<{ id: LeaderboardSortMode | 'online'; label: string }> = [
      { id: 'devil_square', label: '🔥 惡魔廣場' },
      { id: 'blood_castle', label: '🏰 血色城堡' },
      { id: 'power', label: '⚔️ 全服戰力' },
      { id: 'online', label: `🟢 在線 (${onlineCount})` },
    ];
    for (const t of tabs) {
      const btn = document.createElement('button');
      btn.className = `mu-tab-btn ${this.leaderboardTab === t.id ? 'active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        this.leaderboardTab = t.id;
        if (t.id !== 'online') {
          this.refreshLeaderboardFromCloud(t.id);
        }
        this.render();
      });
      tabBar.append(btn);
    }
    body.append(tabBar);

    const listSec = document.createElement('div');
    listSec.className = 'mu-section';

    if (this.leaderboardTab === 'online') {
      const mapNameOf = (mid: string) => MAPS[mid as keyof typeof MAPS]?.name ?? mid;
      listSec.innerHTML = `
        <div class="mu-section-title">
          <span>🟢 目前在線真人玩家（同地圖可直接看到 3D 角色）</span>
          <span class="mu-list-sub">${online?.isRealtimeConnected ? 'Realtime 即時連線中' : '連線中...'}</span>
        </div>
        <div class="mu-list-row" style="border-color:rgba(74,222,128,0.5)">
          <div class="mu-list-info">
            <strong style="color:#86efac">🟢 ${p.name}（你）</strong>
            <span class="mu-list-sub">${getClassDisplayName(p.classId, p.jobTier)} · Lv.${p.level} · 戰力 ${myPower.toLocaleString()}</span>
          </div>
          <span class="mu-zen-txt">📍 ${mapNameOf(this.world.map.id)}</span>
        </div>
        ${
          onlinePeers.length === 0
            ? `<div class="mu-list-sub" style="padding:8px 2px">目前暫無其他玩家在線，把遊戲網址分享給朋友一起進入勇者大陸即可即時同框！</div>`
            : onlinePeers
                .map(
                  (rp) => `
                <div class="mu-list-row">
                  <div class="mu-list-info">
                    <strong style="color:#e2e8f0">🟢 ${rp.name}</strong>
                    <span class="mu-list-sub">${rp.classLabel} · Lv.${rp.level}</span>
                  </div>
                  <span class="mu-list-sub">📍 ${mapNameOf(rp.mapId)}</span>
                </div>`
                )
                .join('')
        }
      `;
      body.append(listSec);
      return;
    }

    if (this.leaderboardLoading && this.leaderboardRows.length === 0) {
      listSec.innerHTML = `<div class="mu-list-sub" style="padding:12px 4px">⏳ 正在從 Supabase 載入全服排行榜...</div>`;
      body.append(listSec);
      return;
    }

    if (this.leaderboardError) {
      listSec.innerHTML = `
        <div class="mu-list-sub" style="color:#fca5a5;padding:6px 2px">
          ⚠️ 無法讀取雲端排行榜（${this.leaderboardError}）。<br/>
          若尚未在 Supabase 建立 <code>mu_leaderboard</code> 資料表，請至 Supabase SQL Editor 執行專案內附的 <code>supabase_setup.sql</code>。
        </div>
      `;
      body.append(listSec);
      return;
    }

    if (this.leaderboardRows.length === 0) {
      listSec.innerHTML = `<div class="mu-list-sub" style="padding:10px 4px">尚無排行榜紀錄，點擊上方「☁️ 立即上傳並刷新榜單」成為全服第一名！</div>`;
      body.append(listSec);
      return;
    }

    const myClientId = online?.clientId;
    const rowsHtml = this.leaderboardRows
      .map((r, idx) => {
        const rank = idx + 1;
        const medal = rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : `#${rank}`;
        const isMe = r.player_id === myClientId;
        const metricText =
          this.leaderboardTab === 'devil_square'
            ? `第 ${r.ds_best_wave} 波 · ${r.ds_best_score.toLocaleString()} 分`
            : this.leaderboardTab === 'blood_castle'
              ? r.bc_best_tier > 0
                ? `${r.bc_best_tier} 階${r.bc_best_sec ? ` · ${r.bc_best_sec}秒` : ''}`
                : '尚未通關'
              : `戰力 ${r.combat_power.toLocaleString()}`;
        return `
          <div class="mu-list-row" style="${isMe ? 'border-color:rgba(250,204,21,0.7);background:rgba(234,179,8,0.12)' : ''}">
            <div class="mu-list-info">
              <strong style="color:${isMe ? '#fde047' : '#f8fafc'}">${medal} ${r.player_name}${isMe ? '（你）' : ''}</strong>
              <span class="mu-list-sub">${r.class_label} · Lv.${r.level} · 戰力 ${r.combat_power.toLocaleString()}</span>
            </div>
            <strong class="mu-zen-txt" style="white-space:nowrap">${metricText}</strong>
          </div>
        `;
      })
      .join('');

    listSec.innerHTML = `
      <div class="mu-section-title">
        <span>${
          this.leaderboardTab === 'devil_square'
            ? '🔥 全服惡魔廣場榜（波數／積分）'
            : this.leaderboardTab === 'blood_castle'
              ? '🏰 全服血色城堡榜（階數／速通）'
              : '⚔️ 全服英雄戰力榜'
        }</span>
        <span class="mu-list-sub">共 ${this.leaderboardRows.length} 位玩家</span>
      </div>
      ${rowsHtml}
    `;
    body.append(listSec);
  }

}
