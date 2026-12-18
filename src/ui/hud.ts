import { getClassDisplayName } from '../data/classes';
import { getSkillDef } from '../data/skills';
import type { GameWorld } from '../engine/world';
import { expRequiredForLevel, MAX_NORMAL_LEVEL } from '../systems/leveling';
import { checkSkillRequirements } from '../systems/stats';
import type { ClassId } from '../types/game';
import { renderMinimapCanvas } from './minimap';
import { PanelManager, type ModalType } from './panels';

const SIMULATED_MARQUEE = [
  '歡迎來到《MU奇蹟》第二期養成循環！前往「🔥合成」開啟瑪雅哥布林合成爐！',
  '一～三代翅膀鏈：瑪雅武器 → 一代 → (洛克之羽)二代 → (神鷹之羽)三代，依職業確定產出！',
  '五大經典寵物/坐騎登場：守護天使、小惡魔、彩雲獸、恐龍獸(可飛天空之城)、炎狼獸，永不損毀！',
  '擊敗怪物掉落職業技能書，於背包點擊學習即可解鎖招牌與進階奧義！',
  'Lv.150 可於冰風谷祭司賽維娜接取二轉任務，Lv.400 晉升三轉大師解鎖三分支天賦樹！',
  '模擬公告：勇者 [聖騎士阿瑞斯] 於瑪雅合成爐成功鍛造【三代・暴風之翼】！',
];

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
  private statBadgeEl!: HTMLElement;
  private skillSlotEls: HTMLButtonElement[] = [];
  private skillBarEl!: HTMLElement;

  private lastSkillKey = '';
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
        </div>
        <div class="mu-top-right">
          <button class="mu-minimap-btn" id="hud-minimap-btn" title="展開小地圖">
            <canvas id="hud-minimap-canvas" width="144" height="105"></canvas>
            <div class="mu-map-tag" id="hud-map-tag">勇者大陸</div>
          </button>
          <div class="mu-fps-pill" id="hud-fps">60 FPS · 高</div>
        </div>
      </div>
      <div class="mu-marquee">
        <span class="mu-marquee-tag">【本機模擬】</span>
        <span id="hud-marquee-text">${SIMULATED_MARQUEE[0]}</span>
      </div>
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
        <button class="mu-nav-btn" id="nav-char">⚔️角色<span class="mu-badge-dot" id="hud-stat-dot" style="display:none">0</span></button>
        <button class="mu-nav-btn" id="nav-inv">🎒背包</button>
        <button class="mu-nav-btn" id="nav-enh">💎強化</button>
        <button class="mu-nav-btn chaos" id="nav-chaos">🔥合成</button>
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
            <button class="mu-pot-btn cfg" id="btn-auto-cfg">⚙ 喝藥</button>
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
    this.fpsPillEl = topWrap.querySelector('#hud-fps')!;
    this.mapTagEl = topWrap.querySelector('#hud-map-tag')!;
    this.marqueeTextEl = topWrap.querySelector('#hud-marquee-text')!;
    this.miniCanvas = topWrap.querySelector('#hud-minimap-canvas')!;

    this.hpFillEl = bottom.querySelector('#orb-hp-fill')!;
    this.hpTextEl = bottom.querySelector('#orb-hp-text')!;
    this.mpFillEl = bottom.querySelector('#orb-mp-fill')!;
    this.mpTextEl = bottom.querySelector('#orb-mp-text')!;
    this.expFillEl = bottom.querySelector('#hud-exp-fill')!;
    this.expTextEl = bottom.querySelector('#hud-exp-text')!;
    this.hpPotCountEl = bottom.querySelector('#cnt-pot-hp')!;
    this.mpPotCountEl = bottom.querySelector('#cnt-pot-mp')!;
    this.autoBtnEl = bottom.querySelector('#nav-auto')!;
    this.statBadgeEl = bottom.querySelector('#hud-stat-dot')!;
    this.skillBarEl = bottom.querySelector('#hud-skill-bar')!;

    this.panels = new PanelManager(this.modalHost, this.world, {
      onToast: (m, tone) => this.showToast(m, tone),
      onSwitchClass,
      onRefresh: () => this.syncNow(),
    });

    // Wire events
    topWrap.querySelector('#hud-hero-chip')!.addEventListener('click', () => this.toggleModal('character'));
    topWrap.querySelector('#hud-minimap-btn')!.addEventListener('click', () => this.toggleModal('minimap'));
    bottom.querySelector('#nav-char')!.addEventListener('click', () => this.toggleModal('character'));
    bottom.querySelector('#nav-inv')!.addEventListener('click', () => this.toggleModal('inventory'));
    bottom.querySelector('#nav-enh')!.addEventListener('click', () => this.toggleModal('enhance'));
    bottom.querySelector('#nav-chaos')!.addEventListener('click', () => this.toggleModal('chaos_goblin'));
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

    this.heroNameEl.textContent = p.name;
    this.heroLvEl.textContent = `Lv.${p.level}`;
    this.heroClassEl.textContent = getClassDisplayName(p.classId, p.jobTier);
    this.heroZenEl.textContent = `${p.zen.toLocaleString()} Zen`;
    this.mapTagEl.textContent = this.world.map.name;

    const qTierLabel =
      this.world.quality.getProfile().tier === 'high'
        ? '高'
        : this.world.quality.getProfile().tier === 'medium'
          ? '中'
          : '低';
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

    // Auto-hunt state
    this.autoBtnEl.classList.toggle('auto-on', p.autoSettings.autoHunt);
    this.autoBtnEl.textContent = p.autoSettings.autoHunt ? '⚡掛機中' : '⚡掛機';

    // Free stat points badge
    if (p.freeStatPoints > 0) {
      this.statBadgeEl.style.display = 'flex';
      this.statBadgeEl.textContent = p.freeStatPoints > 99 ? '99+' : String(p.freeStatPoints);
    } else {
      this.statBadgeEl.style.display = 'none';
    }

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
