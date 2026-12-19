import { CLASS_LIST, CLASSES } from '../data/classes';
import type { ClassId } from '../types/game';

const RANDOM_NAMES_BY_CLASS: Record<ClassId, string[]> = {
  dk: ['勇者劍魂', '黑龍騎士', '聖劍戰神', '紅龍霸主', '烈焰神騎'],
  dw: ['星辰魔導', '黑龍法師', '冰霜奧術', '暗影法皇', '蒼穹智者'],
  fe: ['仙蹤神箭', '星月精靈', '翠風獵手', '聖光射手', '銀翼游俠'],
  mg: ['奔雷魔劍', '雷火劍魔', '紫電雙修', '蒼雷戰魔', '幻影魔刃'],
  dl: ['聖光領主', '黃金聖導', '天鷹君主', '神聖統帥', '榮耀聖皇'],
};

const CLASS_ICONS: Record<ClassId, string> = {
  dk: '⚔️',
  dw: '🔮',
  fe: '🏹',
  mg: '⚡',
  dl: '👑',
};

export const MAX_CHARACTER_NAME_LEN = 16;

/**
 * Trims user-entered character name, clamps length to 16 chars,
 * and falls back to a class-appropriate default name when empty.
 */
export function sanitizeCharacterName(raw: string, classId: ClassId): string {
  const cleaned = raw.trim().replace(/\s+/g, ' ').slice(0, MAX_CHARACTER_NAME_LEN);
  if (cleaned.length > 0) return cleaned;
  return `奇蹟${CLASSES[classId].names[0]}`;
}

export interface LoginScreenOptions {
  container: HTMLElement;
  initialClassId?: ClassId;
  onPreviewClass?: (classId: ClassId) => void;
  onConfirm: (classId: ClassId, playerName: string) => void;
}

/**
 * Full-screen opening character creation / login overlay shown for new users (no existing save).
 * Lets the player pick their MU class and enter a custom character name before entering Lorencia.
 */
export function mountLoginScreen(opts: LoginScreenOptions): {
  destroy: () => void;
} {
  let selectedClass: ClassId = opts.initialClassId ?? 'dk';

  const overlay = document.createElement('div');
  overlay.id = 'mu-login-screen';
  overlay.className = 'mu-login-overlay';

  const pickRandomName = (cid: ClassId): string => {
    const pool = RANDOM_NAMES_BY_CLASS[cid];
    return pool[Math.floor(Math.random() * pool.length)] ?? sanitizeCharacterName('', cid);
  };

  overlay.innerHTML = `
    <div class="mu-login-card" role="dialog" aria-modal="true" aria-label="建立角色登入奇蹟大陸">
      <div class="mu-login-header">
        <div class="mu-login-badge">MU MIRACLE · 勇者大陸</div>
        <h1 class="mu-login-title">⚔️ 建立你的奇蹟角色</h1>
        <p class="mu-login-sub">選擇經典五大職業並輸入角色名稱，立即展開奇蹟冒險</p>
      </div>

      <div class="mu-login-section">
        <div class="mu-login-label">1. 選擇職業</div>
        <div class="mu-login-classes" id="login-class-grid">
          ${CLASS_LIST.map((cls) => {
            const path = cls.hasSecondJob
              ? `${cls.names[0]} → ${cls.names[1]} → ${cls.names[2]}`
              : `${cls.names[0]} → ${cls.names[2]}（每級 ${cls.pointsPerLevel} 點）`;
            return `
              <button
                type="button"
                class="mu-login-class-card ${cls.id === selectedClass ? 'selected' : ''}"
                data-class-id="${cls.id}"
                style="--cls-accent:${cls.secondaryColor};--cls-bg:${cls.primaryColor}"
              >
                <div class="mu-login-class-top">
                  <span class="mu-login-class-icon">${CLASS_ICONS[cls.id]}</span>
                  <span class="mu-login-class-name">${cls.names[0]}</span>
                  ${!cls.hasSecondJob ? '<span class="mu-login-class-tag">特殊職</span>' : ''}
                </div>
                <div class="mu-login-class-path">${path}</div>
                <div class="mu-login-class-desc">${cls.description}</div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="mu-login-section">
        <label class="mu-login-label" for="login-player-name">2. 角色名稱</label>
        <div class="mu-login-name-row">
          <input
            id="login-player-name"
            class="mu-login-name-input"
            type="text"
            maxlength="${MAX_CHARACTER_NAME_LEN}"
            placeholder="輸入角色名稱（留空將使用預設名）"
            autocomplete="off"
          />
          <button type="button" class="mu-btn sm secondary" id="btn-login-random-name" title="隨機產生奇蹟風角色名">
            🎲 隨機
          </button>
        </div>
        <div class="mu-login-hint" id="login-selected-hint"></div>
      </div>

      <button type="button" class="mu-btn mu-login-start-btn" id="btn-login-start">
        ⚔️ 開始冒險（進入勇者大陸）
      </button>
    </div>
  `;

  opts.container.append(overlay);

  const nameInput = overlay.querySelector('#login-player-name') as HTMLInputElement;
  const hintEl = overlay.querySelector('#login-selected-hint') as HTMLElement;
  const classCards = Array.from(
    overlay.querySelectorAll<HTMLButtonElement>('.mu-login-class-card')
  );

  const updateHint = () => {
    const cls = CLASSES[selectedClass];
    const previewName = sanitizeCharacterName(nameInput.value, selectedClass);
    hintEl.textContent = `即將以【${previewName}】（${cls.names[0]}，力${cls.baseStats.str} 敏${cls.baseStats.agi} 體${cls.baseStats.vit} 智${cls.baseStats.ene}${cls.hasCommand ? ` 統${cls.baseStats.cmd}` : ''}）降臨勇者大陸`;
  };

  const selectClass = (cid: ClassId) => {
    selectedClass = cid;
    for (const btn of classCards) {
      btn.classList.toggle('selected', btn.dataset.classId === cid);
    }
    updateHint();
    opts.onPreviewClass?.(cid);
  };

  for (const btn of classCards) {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.classId as ClassId;
      if (cid && CLASSES[cid]) {
        selectClass(cid);
      }
    });
  }

  nameInput.addEventListener('input', updateHint);

  overlay.querySelector('#btn-login-random-name')?.addEventListener('click', () => {
    nameInput.value = pickRandomName(selectedClass);
    updateHint();
    nameInput.focus();
  });

  let confirmed = false;
  const submit = () => {
    if (confirmed) return;
    confirmed = true;
    const finalName = sanitizeCharacterName(nameInput.value, selectedClass);
    overlay.remove();
    opts.onConfirm(selectedClass, finalName);
  };

  overlay.querySelector('#btn-login-start')?.addEventListener('click', submit);
  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      submit();
    }
  });

  updateHint();

  return {
    destroy: () => {
      overlay.remove();
    },
  };
}
