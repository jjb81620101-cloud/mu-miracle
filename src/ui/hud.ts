import { getClassDisplayName } from '../data/classes';
import { getSkillDef } from '../data/skills';
import type { GameWorld } from '../engine/world';
import { getNextChaosCollapseInfo } from '../systems/chaosCastle';
import { countClaimableDailyQuests } from '../systems/dailyQuests';
import { countClaimableGuildQuests } from '../systems/guild';
import {
  computeDevilSquareRankings,
  getDevilSquareWaveScaling,
  getBloodCastleStageObjectiveText,
} from '../systems/instances';
import { expRequiredForLevel, MAX_NORMAL_LEVEL } from '../systems/leveling';
import {
  formatSimulatedMarqueeLine,
  getPkStageSpec,
  SIMULATED_MARQUEE_MESSAGES,
} from '../systems/pkSim';
import { checkSkillRequirements } from '../systems/stats';
import {
  formatCountdownMs,
  type WorldEventAnnouncement,
} from '../systems/worldEvents';
import type { ClassId } from '../types/game';
import { renderMinimapCanvas } from './minimap';
import { PanelManager, type EventsTabType, type ModalType, type SocialTabType } from './panels';

const SIMULATED_MARQUEE = SIMULATED_MARQUEE_MESSAGES.map(formatSimulatedMarqueeLine);

export class GameHud {
  readonly panels: PanelManager;

  private readonly root: HTMLElement;
  private readonly world: GameWorld;
  private readonly toastHost: HTMLElement;
  private readonly modalHost: HTMLElement;

  // Dynamic HUD element refs (updated efficiently without rebuilding DOM each frame!)
  private heroNameEl!: HTMLElement;
  private heroLvEl!: HTMLElement;
  private heroClassEl!: HTMLElement;
  private heroZenEl!: HTMLElement;
  private fpsPillEl!: HTMLElement;
  private mapTagEl!: HTMLElement;
  private marqueeTextEl!: HTMLElement;
  private miniCanvas!: HTMLCanvasElement;
  private hpFillEl!: HTMLElement;
  private hpTextEl!: HTMLElement;
  private mpFillEl!: HTMLElement;
  private mpTextEl!: HTMLElement;
  private expFillEl!: HTMLElement;
  private expTextEl!: HTMLElement;
  private hpPotCountEl!: HTMLElement;
  private mpPotCountEl!: HTMLElement;
  private autoBtnEl!: HTMLButtonElement;
  private autoCfgBtnEl!: HTMLButtonElement;
  private statBadgeEl!: HTMLElement;
  private eventBadgeEl!: HTMLElement;
  private socialBadgeEl!: HTMLElement;
  private partyChipEl!: HTMLElement;
  private skillSlotEls: HTMLButtonElement[] = [];
  private skillBarEl!: HTMLElement;

  // Phase 3 HUD Countdown Panel, Announcement & Active Instance Banner
  private cdGoldenEl!: HTMLElement;
  private cdBossEl!: HTMLElement;
  private cdDungeonEl!: HTMLElement;
  private cdDailyEl!: HTMLElement;
  private cdOnlineEl!: HTMLElement;
  private instanceBannerEl!: HTMLElement;
  private announcementEl!: HTMLElement;
  private announcementTimer = 0;

  private lastSkillKey = '';
  private lastInstanceBannerKey = '';
  private marqueeIndex = 0;
  private marqueeTimer = 0;
  private hudSyncTimer = 0;

  constructor(
    root: HTMLElement,
    world: GameWorld,
    onSwitchClass: (classId: ClassId) => void
  ) {
    this.root = root;
    this.world = world;

    this.root.innerHTML = '';

    // 1. Top Status Bar
    const topWrap = document.createElement('div');
    topWrap.className = 'mu-top-wrap';
    topWrap.innerHTML = `
      <div class="mu-top-bar">
        <div class="mu-hero-chip" id="hud-hero-chip" role="button" aria-label="角色資訊">
          <div class="mu-hero-row">
            <span class="mu-lv-badge" id="hud-lv">Lv.1</span>
            <span id="hud-name">勇者</span>
          </div>
          <div class="mu-hero-sub">
            <span id="hud-class">劍士</span>
            <span class="mu-zen-txt" id="hud-zen">0 Zen</span>
          </div>
          <div class="mu-hero-party-tag" id="hud-party-chip">🤝 單人 · 點👥組隊+64%EXP</div>
        </div>
        <div class="mu-top-right">
          <button class="mu-minimap-btn" id="hud-minimap-btn" title="展開小地圖">
            <canvas id="hud-minimap-canvas" width="144" height="105"></canvas>
            <div class="mu-map-tag" id="hud-map-tag">勇者大陸</div>
          </button>
          <button class="mu-fps-pill" id="hud-fps" title="點擊切換：省電模式 / 高效能 / 自動" style="cursor:pointer;border:1px solid rgba(148,163,184,0.35)">60 FPS · 高</button>
        </div>
      </div>
      <div class="mu-marquee" id="hud-marquee-bar" role="button" title="點擊開啟本機模擬聊天與PK展示">
        <span id="hud-marquee-text">${SIMULATED_MARQUEE[0]}</span>
      </div>
      <div class="mu-event-countdown" id="hud-event-countdown" aria-label="活動倒數面板">
        <button class="mu-cd-chip" id="cd-golden" title="黃金怪入侵">🐉 黃金 --:--</button>
        <button class="mu-cd-chip" id="cd-boss" title="世界 BOSS">👑 BOSS --:--</button>
        <button class="mu-cd-chip" id="cd-dungeon" title="血色城堡 / 惡魔廣場">🏰 副本 可入場</button>
        <button class="mu-cd-chip" id="cd-daily" title="每日任務">📜 每日 0/3</button>
        <button class="mu-cd-chip online" id="cd-online" title="全服即時排行榜與在線玩家">🌐 全服榜 · 1人</button>
      </div>
      <div class="mu-instance-banner" id="hud-instance-banner" style="display:none"></div>
      <div class="mu-announcement-banner" id="hud-announcement" style="display:none"></div>
    `;

    // 2. Toast stack
    this.toastHost = document.createElement('div');
    this.toastHost.className = 'mu-toast-stack';

    // 3. Bottom Classic Dual-Orb HUD
    const bottom = document.createElement('div');
    bottom.className = 'mu-bottom-hud';
    bottom.innerHTML = `
      <div class="mu-nav-strip">
        <button class="mu-nav-btn" id="nav-auto">⚡掛機</button>
        <button class="mu-nav-btn" id="nav-char">⚔角色<span class="mu-badge-dot" id="hud-stat-dot" style="display:none">0</span></button>
        <button class="mu-nav-btn" id="nav-inv">🎒背包</button>
        <button class="mu-nav-btn" id="nav-enh">💎強化</button>
        <button class="mu-nav-btn chaos" id="nav-chaos">🔥合成</button>
        <button class="mu-nav-btn event" id="nav-events">🌟活動<span class="mu-badge-dot" id="hud-event-dot" style="display:none">!</span></button>
        <button class="mu-nav-btn social" id="nav-social">👥社交<span class="mu-badge-dot" id="hud-social-dot" style="display:none">0</span></button>
        <button class="mu-nav-btn" id="nav-warp">🌀傳送</button>
        <button class="mu-nav-btn" id="nav-shop">🛒商店</button>
      </div>
      <div class="mu-orb-dock">
        <div class="mu-orb hp" id="orb-hp" title="點擊喝紅水">
          <div class="mu-orb-fill" id="orb-hp-fill" style="height:100%"></div>
          <div class="mu-orb-text">
            <span class="mu-orb-label">HP</span>
            <span id="orb-hp-text">100/100</span>
          </div>
        </div>

        <div class="mu-center-console">
          <div class="mu-pot-row">
            <button class="mu-pot-btn hp" id="btn-pot-hp"><span class="mu-pot-dot hp"></span>紅水 <span id="cnt-pot-hp">0</span></button>
            <button class="mu-pot-btn mp" id="btn-pot-mp"><span class="mu-pot-dot mp"></span>藍水 <span id="cnt-pot-mp">0</span></button>
            <button class="mu-pot-btn cfg" id="btn-auto-cfg" title="掛機拾取、自動賣出與喝藥設定">⚙ 掛機設定</button>
          </div>
          <div class="mu-skill-bar" id="hud-skill-bar"></div>
        </div>

        <div class="mu-orb mp" id="orb-mp" title="點擊喝藍水">
          <div class="mu-orb-fill" id="orb-mp-fill" style="height:100%"></div>
          <div class="mu-orb-text">
            <span class="mu-orb-label">MP</span>
            <span id="orb-mp-text">50/50</span>
          </div>
        </div>
      </div>
      <div class="mu-exp-bar">
        <div class="mu-exp-fill" id="hud-exp-fill" style="width:0%"></div>
        <div class="mu-exp-text" id="hud-exp-text">EXP 0%</div>
      </div>
    `;

    // 4. Modal host
    this.modalHost = document.createElement('div');
    this.root.append(topWrap, this.toastHost, bottom, this.modalHost);

    // Cache DOM refs
    this.heroNameEl = topWrap.querySelector('#hud-name')!;
    this.heroLvEl = topWrap.querySelector('#hud-lv')!;
    this.heroClassEl = topWrap.querySelector('#hud-class')!;
    this.heroZenEl = topWrap.querySelector('#hud-zen')!;
    this.partyChipEl = topWrap.querySelector('#hud-party-chip')!;
    this.fpsPillEl = topWrap.querySelector('#hud-fps')!;
    this.fpsPillEl.addEventListener('click', () => {
      const cur = this.world.quality.getMode();
      const next = cur === 'power_saver' ? 'high' : cur === 'high' ? 'auto' : 'power_saver';
      this.world.player.autoSettings.performanceMode = next;
      this.world.quality.setMode(next, true);
      this.world.flushSave();
      this.syncNow();
      this.showToast(
        next === 'power_saver'
          ? '🔋 已切換為【省電模式】（30 FPS・低耗電精簡特效）'
          : next === 'high'
            ? '⚡ 已切換為【高效能模式】（60 FPS・高畫質全開特效）'
            : '🤖 已切換為【自動效能調節】',
        next === 'power_saver' ? 'info' : 'gold'
      );
    });
    this.mapTagEl = topWrap.querySelector('#hud-map-tag')!;
    this.marqueeTextEl = topWrap.querySelector('#hud-marquee-text')!;
    this.miniCanvas = topWrap.querySelector('#hud-minimap-canvas')!;
    this.cdGoldenEl = topWrap.querySelector('#cd-golden')!;
    this.cdBossEl = topWrap.querySelector('#cd-boss')!;
    this.cdDungeonEl = topWrap.querySelector('#cd-dungeon')!;
    this.cdDailyEl = topWrap.querySelector('#cd-daily')!;
    this.cdOnlineEl = topWrap.querySelector('#cd-online')!;
    this.instanceBannerEl = topWrap.querySelector('#hud-instance-banner')!;
    this.announcementEl = topWrap.querySelector('#hud-announcement')!;

    this.hpFillEl = bottom.querySelector('#orb-hp-fill')!;
    this.hpTextEl = bottom.querySelector('#orb-hp-text')!;
    this.mpFillEl = bottom.querySelector('#orb-mp-fill')!;
    this.mpTextEl = bottom.querySelector('#orb-mp-text')!;
    this.expFillEl = bottom.querySelector('#hud-exp-fill')!;
    this.expTextEl = bottom.querySelector('#hud-exp-text')!;
    this.hpPotCountEl = bottom.querySelector('#cnt-pot-hp')!;
    this.mpPotCountEl = bottom.querySelector('#cnt-pot-mp')!;
    this.autoBtnEl = bottom.querySelector('#nav-auto')!;
    this.autoCfgBtnEl = bottom.querySelector('#btn-auto-cfg')!;
    this.statBadgeEl = bottom.querySelector('#hud-stat-dot')!;
    this.eventBadgeEl = bottom.querySelector('#hud-event-dot')!;
    this.socialBadgeEl = bottom.querySelector('#hud-social-dot')!;
    this.skillBarEl = bottom.querySelector('#hud-skill-bar')!;

    this.panels = new PanelManager(this.modalHost, this.world, {
      onToast: (m, tone) => this.showToast(m, tone),
      onSwitchClass,
      onRefresh: () => this.syncNow(),
    });

    // Wire events
    topWrap.querySelector('#hud-hero-chip')!.addEventListener('click', () => this.toggleModal('character'));
    topWrap.querySelector('#hud-marquee-bar')!.addEventListener('click', () => this.openSocialTab('pk_chat'));
    topWrap.querySelector('#hud-minimap-btn')!.addEventListener('click', () => this.toggleModal('minimap'));
    this.cdGoldenEl.addEventListener('click', () => this.openEventsTab('hotspots'));
    this.cdBossEl.addEventListener('click', () => this.openEventsTab('hotspots'));
    this.cdDungeonEl.addEventListener('click', () => this.openEventsTab('blood_castle'));
    this.cdDailyEl.addEventListener('click', () => this.openEventsTab('daily'));
    this.cdOnlineEl.addEventListener('click', () => this.panels.open('leaderboard'));
    bottom.querySelector('#nav-char')!.addEventListener('click', () => this.toggleModal('character'));
    bottom.querySelector('#nav-inv')!.addEventListener('click', () => this.toggleModal('inventory'));
    bottom.querySelector('#nav-enh')!.addEventListener('click', () => this.toggleModal('enhance'));
    bottom.querySelector('#nav-chaos')!.addEventListener('click', () => this.toggleModal('chaos_goblin'));
    bottom.querySelector('#nav-events')!.addEventListener('click', () => this.openEventsTab('hotspots'));
    bottom.querySelector('#nav-social')!.addEventListener('click', () => this.openSocialTab('party'));
    bottom.querySelector('#nav-warp')!.addEventListener('click', () => this.toggleModal('teleport'));
    bottom.querySelector('#nav-shop')!.addEventListener('click', () => this.toggleModal('shop'));
    bottom.querySelector('#btn-auto-cfg')!.addEventListener('click', () => this.toggleModal('auto_config'));

    this.autoBtnEl.addEventListener('click', () => {
      this.world.player.autoSettings.autoHunt = !this.world.player.autoSettings.autoHunt;
      this.world.markDirty();
      this.showToast(
        this.world.player.autoSettings.autoHunt
          ? '⚡ 自動掛機刷怪已啟動！'
          : '已暫停自動掛機',
        this.world.player.autoSettings.autoHunt ? 'green' : 'info'
      );
      this.syncNow();
    });

    const drinkHp = () => {
      if (!this.world.drinkPotion('hp')) {
        this.showToast('沒有治療藥水或冷卻中！', 'info');
      }
      this.syncNow();
    };
    const drinkMp = () => {
      if (!this.world.drinkPotion('mp')) {
        this.showToast('沒有魔力藥水或冷卻中！', 'info');
      }
      this.syncNow();
    };

    bottom.querySelector('#orb-hp')!.addEventListener('click', drinkHp);
    bottom.querySelector('#btn-pot-hp')!.addEventListener('click', drinkHp);
    bottom.querySelector('#orb-mp')!.addEventListener('click', drinkMp);
    bottom.querySelector('#btn-pot-mp')!.addEventListener('click', drinkMp);

    this.syncNow();
  }

  openEventsTab(tab: EventsTabType): void {
    this.panels.eventsTab = tab;
    this.panels.open('events');
  }

  openSocialTab(tab: SocialTabType): void {
    this.panels.socialTab = tab;
    this.panels.open('social');
  }

  showAnnouncement(ann: WorldEventAnnouncement): void {
    this.announcementEl.style.display = 'block';
    this.announcementEl.className = `mu-announcement-banner ${ann.kind}`;
    const prefixedTitle = ann.title.includes('本機模擬') ? ann.title : `【本機模擬】${ann.title}`;
    this.announcementEl.innerHTML = `<strong>${prefixedTitle}</strong><span>${ann.body}</span>`;
    this.announcementTimer = 5.5;
  }

  toggleModal(modal: Exclude<ModalType, null>): void {
    if (this.panels.activeModal === modal) {
      this.panels.close();
    } else {
      this.panels.open(modal);
    }
  }

  showToast(msg: string, tone: 'info' | 'gold' | 'green' | 'danger' = 'info'): void {
    const el = document.createElement('div');
    el.className = `mu-toast ${tone}`;
    el.textContent = msg;
    this.toastHost.append(el);
    while (this.toastHost.children.length > 3) {
      this.toastHost.firstElementChild?.remove();
    }
    window.setTimeout(() => el.remove(), 2900);
  }

  update(dt: number): void {
    this.marqueeTimer += dt;
    if (this.marqueeTimer >= 7) {
      this.marqueeTimer = 0;
      this.marqueeIndex = (this.marqueeIndex + 1) % SIMULATED_MARQUEE.length;
      this.marqueeTextEl.textContent = SIMULATED_MARQUEE[this.marqueeIndex];
    }

    if (this.announcementTimer > 0) {
      this.announcementTimer -= dt;
      if (this.announcementTimer <= 0) {
        this.announcementEl.style.display = 'none';
      }
    }

    // Throttle DOM HUD updates to ~12Hz for buttery 60fps Canvas rendering
    this.hudSyncTimer += dt;
    if (this.hudSyncTimer >= 0.08) {
      this.hudSyncTimer = 0;
      this.syncNow();
    }
  }

  syncNow(): void {
    const p = this.world.player;
    const d = this.world.derived;

    const pkStage = getPkStageSpec(this.world.phase4.pkSim.pkScore);
    const pkPrefix = pkStage.score !== 0 ? `[${pkStage.shortTag}] ` : '';
    this.heroNameEl.textContent = `${pkPrefix}${p.name}`;
    this.heroNameEl.style.color = pkStage.nameColor;
    this.heroLvEl.textContent = `Lv.${p.level}`;
    this.heroClassEl.textContent = getClassDisplayName(p.classId, p.jobTier);
    this.heroZenEl.textContent = `${p.zen.toLocaleString()} Zen`;
    this.mapTagEl.textContent = this.world.map.name;

    // AI Party & Guild micro-badge on Hero chip
    const pBonus = this.world.getPartyExpBonus();
    const guildTag = this.world.phase4.guild ? ` · 🏰${this.world.phase4.guild.name}` : '';
    this.partyChipEl.textContent =
      pBonus.partySize > 1
        ? `🤝 ${pBonus.partySize}人AI隊(${pBonus.distinctClassCount}職 +${pBonus.totalBonusPct}%EXP)${guildTag}`
        : `🤝 單人${guildTag || ' · 社交組隊+64%EXP'}`;

    const guildClaimable = countClaimableGuildQuests(this.world.phase4);
    if (guildClaimable > 0) {
      this.socialBadgeEl.style.display = 'flex';
      this.socialBadgeEl.textContent = String(guildClaimable);
    } else if (pBonus.partySize > 1) {
      this.socialBadgeEl.style.display = 'flex';
      this.socialBadgeEl.textContent = String(pBonus.partySize);
    } else {
      this.socialBadgeEl.style.display = 'none';
    }

    const qMode = this.world.quality.getMode();
    const qTierLabel =
      qMode === 'power_saver'
        ? '🔋省電'
        : qMode === 'high'
          ? '⚡高效能'
          : this.world.quality.getProfile().tier === 'high'
            ? '自動(高)'
            : this.world.quality.getProfile().tier === 'medium'
              ? '自動(中)'
              : '自動(低)';
    this.fpsPillEl.textContent = `${this.world.quality.fps} FPS · ${qTierLabel}`;

    const hpPct = Math.max(0, Math.min(100, (p.hp / Math.max(1, d.maxHp)) * 100));
    const mpPct = Math.max(0, Math.min(100, (p.mp / Math.max(1, d.maxMp)) * 100));
    this.hpFillEl.style.height = `${hpPct.toFixed(1)}%`;
    this.hpTextEl.textContent = `${Math.ceil(p.hp)}/${d.maxHp}`;
    this.mpFillEl.style.height = `${mpPct.toFixed(1)}%`;
    this.mpTextEl.textContent = `${Math.ceil(p.mp)}/${d.maxMp}`;

    const reqExp = expRequiredForLevel(p.level);
    const expPct = p.level >= MAX_NORMAL_LEVEL ? 100 : Math.min(100, (p.exp / Math.max(1, reqExp)) * 100);
    this.expFillEl.style.width = `${expPct.toFixed(1)}%`;
    this.expTextEl.textContent =
      p.level >= MAX_NORMAL_LEVEL
        ? `MAX Lv.400 (大師預留 Lv.${p.masterLevel})`
        : `EXP ${expPct.toFixed(1)}% (${p.exp.toLocaleString()}/${reqExp.toLocaleString()})`;

    // Potion counts
    let hpPots = 0;
    let mpPots = 0;
    for (let i = 0; i < p.inventory.length; i++) {
      const it = p.inventory[i];
      if (it.templateId === 'pot_hp_small' || it.templateId === 'pot_hp_large') hpPots += it.quantity;
      if (it.templateId === 'pot_mp_small' || it.templateId === 'pot_mp_large') mpPots += it.quantity;
    }
    this.hpPotCountEl.textContent = String(hpPots);
    this.mpPotCountEl.textContent = String(mpPots);

    // Auto-hunt & Auto-Sell indicator state
    this.autoBtnEl.classList.toggle('auto-on', p.autoSettings.autoHunt);
    this.autoBtnEl.textContent = p.autoSettings.autoHunt ? '⚡掛機中' : '⚡掛機';
    const sellOn = Boolean(p.autoSettings.autoSell?.enabled);
    this.autoCfgBtnEl.classList.toggle('sell-active', sellOn);
    this.autoCfgBtnEl.textContent = sellOn ? '⚙ 拾取·賣' : '⚙ 掛機設定';

    // Free stat points badge
    if (p.freeStatPoints > 0) {
      this.statBadgeEl.style.display = 'flex';
      this.statBadgeEl.textContent = p.freeStatPoints > 99 ? '99+' : String(p.freeStatPoints);
    } else {
      this.statBadgeEl.style.display = 'none';
    }

    // Phase 3 Event Countdown Strip & Active Instance Objective Banner
    this.syncEventCountdownAndInstanceBanner();

    // Skill bar slots (rebuild only if skill list changes)
    const slots = this.world.getActiveSkillSlots();
    const skillKey = `${p.classId}:${slots.join(',')}`;
    if (skillKey !== this.lastSkillKey) {
      this.lastSkillKey = skillKey;
      this.rebuildSkillBar(slots);
    }
    this.updateSkillCooldownOverlays(slots);

    // Render minimap(s)
    renderMinimapCanvas(this.miniCanvas, this.world, false);
    if (this.panels.bigMinimapCanvas) {
      renderMinimapCanvas(this.panels.bigMinimapCanvas, this.world, true);
    }
  }

  private syncEventCountdownAndInstanceBanner(): void {
    const now = Date.now();
    const summary = this.world.worldEvents.getHudSummary(now);
    const phase3 = this.world.worldEvents.phase3;
    const claimable = countClaimableDailyQuests(phase3);
    const dailyTotal = phase3.dailyQuests?.length ?? 3;
    const dailyDone = (phase3.dailyQuests ?? []).filter((q) => q.progress >= q.target).length;

    // 1. Golden Invasion chip
    this.cdGoldenEl.classList.toggle('active-gold', summary.goldenActive);
    this.cdGoldenEl.textContent = summary.goldenActive
      ? `🐉 黃金入侵 ${summary.goldenRemainingAlive}隻 (${formatCountdownMs(summary.goldenRemainingMs)})`
      : `🐉 黃金 ${formatCountdownMs(summary.goldenNextInMs)}`;

    // 2. World Boss chip
    this.cdBossEl.classList.toggle('active-danger', summary.nextWorldBoss.active);
    this.cdBossEl.textContent = summary.nextWorldBoss.active
      ? `👑 ${summary.nextWorldBoss.blueprint.name} 已降臨!`
      : `👑 BOSS ${formatCountdownMs(summary.nextWorldBoss.inMs)}`;

    // 3. Dungeon Opening Reminder chip
    this.cdDungeonEl.classList.toggle('active-purple', summary.dungeonOpenNow);
    this.cdDungeonEl.textContent = summary.dungeonOpenNow
      ? `🏰 副本開放 ${formatCountdownMs(summary.dungeonNextOpenInMs)}`
      : `🏰 下場 ${formatCountdownMs(summary.dungeonNextOpenInMs)}`;

    // 4. Daily Quest chip + Event Nav dot
    this.cdDailyEl.classList.toggle('active-green', claimable > 0);
    this.cdDailyEl.textContent =
      claimable > 0 ? `📜 每日可領 (${claimable})` : `📜 每日 ${dailyDone}/${dailyTotal}`;

    // 4.5. Online Global Leaderboard & Live Players chip
    const onlineCount = this.world.online?.getOnlineCount() ?? 1;
    const isLive = Boolean(this.world.online?.isRealtimeConnected);
    this.cdOnlineEl.classList.toggle('active-green', isLive);
    this.cdOnlineEl.textContent = `${isLive ? '🟢' : '🌐'} 全服榜 · ${onlineCount}人`;

    const badgeTotal = claimable + (summary.goldenActive ? 1 : 0);
    if (badgeTotal > 0) {
      this.eventBadgeEl.style.display = 'flex';
      this.eventBadgeEl.textContent = claimable > 0 ? String(claimable) : '!';
    } else {
      this.eventBadgeEl.style.display = 'none';
    }

    // 5. Active Instance Objective Banner (Blood Castle / Devil Square)
    if (this.world.bloodCastle && !this.world.bloodCastle.settled) {
      const bc = this.world.bloodCastle;
      const obj = getBloodCastleStageObjectiveText(bc);
      const timeTxt = formatCountdownMs(bc.timeRemainingSec * 1000);
      const key = `bc:${bc.stage}:${bc.courtyardKills}:${bc.hasArchangelWeapon}:${timeTxt}`;
      if (key !== this.lastInstanceBannerKey) {
        this.lastInstanceBannerKey = key;
        this.instanceBannerEl.style.display = 'flex';
        this.instanceBannerEl.innerHTML = `
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏰 ${bc.spec.label} · ⏱ ${timeTxt}</div>
            <div class="mu-inst-step">${obj.label}</div>
            <div class="mu-inst-detail">${obj.detail}</div>
          </div>
          <div class="mu-inst-actions">
            ${
              bc.stage === 'deliver_weapon' && bc.hasArchangelWeapon
                ? `<button class="mu-btn sm success" id="btn-bc-deliver">交回武器</button>`
                : ''
            }
            <button class="mu-btn sm secondary" id="btn-inst-exit">離開</button>
          </div>
        `;
        this.instanceBannerEl.querySelector('#btn-bc-deliver')?.addEventListener('click', () => {
          this.world.setMoveTarget(600, 1525);
          this.world.deliverBloodCastleWeapon();
        });
        this.instanceBannerEl.querySelector('#btn-inst-exit')?.addEventListener('click', () => {
          this.world.exitInstance();
        });
      }
    } else if (this.world.devilSquare && !this.world.devilSquare.settled) {
      const ds = this.world.devilSquare;
      const timeTxt = formatCountdownMs(ds.timeRemainingSec * 1000);
      const classLabel = getClassDisplayName(this.world.player.classId, this.world.player.jobTier);
      const ranks = computeDevilSquareRankings(ds, this.world.player.name, classLabel);
      const myRank = ranks.find((r) => r.isPlayer)?.rank ?? 1;
      const key = `ds:${ds.wave}:${ds.score}:${myRank}:${timeTxt}`;
      if (key !== this.lastInstanceBannerKey) {
        this.lastInstanceBannerKey = key;
        this.instanceBannerEl.style.display = 'flex';
        this.instanceBannerEl.innerHTML = `
          <div class="mu-inst-info">
            <div class="mu-inst-title">🔥 ${ds.spec.label} · 第 ${ds.wave} 波 (無限 · 獎勵 ×${getDevilSquareWaveScaling(ds.spec, ds.wave).waveRewardMultiplier.toFixed(2)}) · ⏱ ${timeTxt}</div>
            <div class="mu-inst-step">積分：${ds.score.toLocaleString()} 分 ｜ 擊殺：${ds.kills} ｜ 目前第 ${myRank} 名 (本機模擬)</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-ds-settle">提前結算</button>
          </div>
        `;
        this.instanceBannerEl.querySelector('#btn-ds-settle')?.addEventListener('click', () => {
          this.world.finishDevilSquareNow();
        });
      }
    } else if (this.world.chaosCastle && !this.world.chaosCastle.settled) {
      const cc = this.world.chaosCastle;
      const timeTxt = formatCountdownMs(cc.timeRemainingSec * 1000);
      const aliveAi = cc.aiFighters.filter((a) => a.alive).length;
      const aliveMobs = this.world.monsters.filter((m) => m.alive).length;
      const info = getNextChaosCollapseInfo(cc);
      const key = `cc:${aliveAi}:${aliveMobs}:${cc.collapseStage}:${info.phase}:${Math.ceil(info.secondsLeft)}:${timeTxt}`;
      if (key !== this.lastInstanceBannerKey) {
        this.lastInstanceBannerKey = key;
        this.instanceBannerEl.style.display = 'flex';
        this.instanceBannerEl.innerHTML = `
          <div class="mu-inst-info">
            <div class="mu-inst-title">💀 混沌城堡 (本機模擬) · ⏱ ${timeTxt} · 剩餘對手 ${aliveAi + aliveMobs}</div>
            <div class="mu-inst-step" style="color:${info.phase === 'warning' ? '#fca5a5' : '#fde047'}">
              ${info.phase === 'warning' ? '⚠️ ' : '🧱 '}${info.ringLabel} (${Math.ceil(info.secondsLeft)}s)
            </div>
            <div class="mu-inst-detail">安全半徑 ${cc.safeRadius} ｜ 崩落 ${cc.collapseStage}/3 圈 ｜ 擊殺 ${cc.playerKills}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm secondary" id="btn-cc-exit">結算離開</button>
          </div>
        `;
        this.instanceBannerEl.querySelector('#btn-cc-exit')?.addEventListener('click', () => {
          this.world.exitInstance();
        });
      }
    } else if (this.world.illusionTemple && !this.world.illusionTemple.settled) {
      const it = this.world.illusionTemple;
      const timeTxt = formatCountdownMs(it.timeRemainingSec * 1000);
      const relicDesc =
        it.relic.status === 'carried'
          ? it.relic.carrierId === 'blue_player'
            ? '👑 你正持有聖物！快護送回左側藍方祭壇得分！'
            : it.relic.carrierTeam === 'blue'
              ? '🛡️ 聖光藍方隊友正運送聖物中！請掩護！'
              : '⚠️ 暗影紅方奪走聖物！快攔截奪回！'
          : it.relic.status === 'respawning'
            ? '✨ 聖物即將重新降臨中央祭壇...'
            : '👑 黃金聖物待搶奪！衝往中央奪取！';
      const key = `it:${it.blueScore}:${it.redScore}:${it.relic.status}:${it.relic.carrierId ?? ''}:${timeTxt}`;
      if (key !== this.lastInstanceBannerKey) {
        this.lastInstanceBannerKey = key;
        this.instanceBannerEl.style.display = 'flex';
        this.instanceBannerEl.innerHTML = `
          <div class="mu-inst-info">
            <div class="mu-inst-title">🏛️ 幻影寺院 3v3 (本機模擬) · 藍 ${it.blueScore} : ${it.redScore} 紅 · ⏱ ${timeTxt}</div>
            <div class="mu-inst-step">${relicDesc}</div>
          </div>
          <div class="mu-inst-actions">
            <button class="mu-btn sm" id="btn-it-settle">結算離開</button>
          </div>
        `;
        this.instanceBannerEl.querySelector('#btn-it-settle')?.addEventListener('click', () => {
          this.world.finishIllusionTempleNow();
        });
      }
    } else if (this.lastInstanceBannerKey !== '') {
      this.lastInstanceBannerKey = '';
      this.instanceBannerEl.style.display = 'none';
      this.instanceBannerEl.innerHTML = '';
    }
  }

  private rebuildSkillBar(slots: string[]): void {
    this.skillBarEl.innerHTML = '';
    this.skillSlotEls = [];
    for (let i = 0; i < 5; i++) {
      const sid = slots[i];
      const btn = document.createElement('button');
      btn.className = 'mu-skill-slot';
      if (sid) {
        const s = getSkillDef(sid);
        btn.style.borderColor = s.color;
        btn.innerHTML = `
          <span class="mu-skill-name">${s.name.replace(' (武器技)', '').replace(' (指揮技)', '')}</span>
          <span class="mu-skill-mp">${s.mpCost} MP</span>
          <div class="mu-skill-cd" style="display:none"></div>
        `;
        btn.addEventListener('click', () => {
          this.world.castSkill(sid);
          this.syncNow();
        });
      } else {
        btn.classList.add('locked');
        btn.innerHTML = `<span class="mu-skill-name">—</span>`;
      }
      this.skillSlotEls.push(btn);
      this.skillBarEl.append(btn);
    }
  }

  private updateSkillCooldownOverlays(slots: string[]): void {
    for (let i = 0; i < slots.length; i++) {
      const sid = slots[i];
      const btn = this.skillSlotEls[i];
      if (!btn || !sid) continue;
      const skill = getSkillDef(sid);
      const req = checkSkillRequirements(this.world.player, skill);
      btn.classList.toggle('locked', !req.met);

      const cdEl = btn.querySelector('.mu-skill-cd') as HTMLElement | null;
      if (!cdEl) continue;
      const cd = this.world.skillCooldowns[sid] ?? 0;
      if (cd > 0.05) {
        cdEl.style.display = 'flex';
        cdEl.textContent = cd.toFixed(1);
      } else {
        cdEl.style.display = 'none';
      }
    }
  }
}
