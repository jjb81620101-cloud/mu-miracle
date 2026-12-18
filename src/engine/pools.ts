// ============================================================================
// Zero-GC Object Pools (Particles: 300, FloatingText: 40, Projectiles: 60)
// ============================================================================

export type ParticleKind = 'spark' | 'ring' | 'bubble' | 'shard' | 'slash_arc' | 'pillar' | 'glow';

export interface PooledParticle {
  active: boolean;
  kind: ParticleKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  endSize: number;
  age: number;
  maxAge: number;
  color: string;
  secondaryColor: string;
  alpha: number;
  angle: number;
  angularVel: number;
}

export class ParticlePool {
  readonly items: PooledParticle[];
  readonly capacity: number;
  private cursor = 0;
  activeCount = 0;

  constructor(capacity = 300) {
    this.capacity = capacity;
    this.items = new Array<PooledParticle>(capacity);
    for (let i = 0; i < capacity; i++) {
      this.items[i] = {
        active: false,
        kind: 'spark',
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 4,
        endSize: 0,
        age: 0,
        maxAge: 0.5,
        color: '#ffffff',
        secondaryColor: '#ffffff',
        alpha: 1,
        angle: 0,
        angularVel: 0,
      };
    }
  }

  spawn(
    kind: ParticleKind,
    x: number,
    y: number,
    vx: number,
    vy: number,
    size: number,
    endSize: number,
    maxAge: number,
    color: string,
    secondaryColor = '#ffffff',
    angle = 0,
    angularVel = 0,
    budgetRatio = 1.0
  ): void {
    // Respect adaptive quality budget ratio without throwing away rings/pillars
    if (budgetRatio < 1.0 && kind !== 'ring' && kind !== 'pillar' && kind !== 'slash_arc') {
      if (this.activeCount >= Math.floor(this.capacity * budgetRatio)) return;
    }

    // Find next inactive slot or overwrite oldest via round-robin cursor
    let slot = this.items[this.cursor];
    for (let tries = 0; tries < this.capacity; tries++) {
      const idx = (this.cursor + tries) % this.capacity;
      if (!this.items[idx].active) {
        slot = this.items[idx];
        this.cursor = (idx + 1) % this.capacity;
        break;
      }
    }
    if (slot.active) {
      this.cursor = (this.cursor + 1) % this.capacity;
    } else {
      this.activeCount += 1;
    }

    slot.active = true;
    slot.kind = kind;
    slot.x = x;
    slot.y = y;
    slot.vx = vx;
    slot.vy = vy;
    slot.size = size;
    slot.endSize = endSize;
    slot.age = 0;
    slot.maxAge = maxAge;
    slot.color = color;
    slot.secondaryColor = secondaryColor;
    slot.alpha = 1;
    slot.angle = angle;
    slot.angularVel = angularVel;
  }

  update(dt: number): void {
    let count = 0;
    for (let i = 0; i < this.capacity; i++) {
      const p = this.items[i];
      if (!p.active) continue;
      p.age += dt;
      if (p.age >= p.maxAge) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += p.angularVel * dt;
      p.alpha = 1 - p.age / p.maxAge;
      count += 1;
    }
    this.activeCount = count;
  }

  clear(): void {
    for (let i = 0; i < this.capacity; i++) {
      this.items[i].active = false;
    }
    this.activeCount = 0;
  }
}

export type FloatingTextStyle = 'normal' | 'crit' | 'excellent' | 'miss' | 'heal' | 'exp' | 'player_hit' | 'loot';

export interface PooledFloatingText {
  active: boolean;
  x: number;
  y: number;
  vy: number;
  text: string;
  style: FloatingTextStyle;
  age: number;
  maxAge: number;
  scale: number;
}

export class FloatingTextPool {
  readonly items: PooledFloatingText[];
  readonly capacity: number;
  private cursor = 0;
  activeCount = 0;

  constructor(capacity = 40) {
    this.capacity = capacity;
    this.items = new Array<PooledFloatingText>(capacity);
    for (let i = 0; i < capacity; i++) {
      this.items[i] = {
        active: false,
        x: 0,
        y: 0,
        vy: -36,
        text: '',
        style: 'normal',
        age: 0,
        maxAge: 0.9,
        scale: 1,
      };
    }
  }

  spawn(x: number, y: number, text: string, style: FloatingTextStyle): void {
    let slot = this.items[this.cursor];
    for (let tries = 0; tries < this.capacity; tries++) {
      const idx = (this.cursor + tries) % this.capacity;
      if (!this.items[idx].active) {
        slot = this.items[idx];
        this.cursor = (idx + 1) % this.capacity;
        break;
      }
    }
    if (slot.active) {
      this.cursor = (this.cursor + 1) % this.capacity;
    } else {
      this.activeCount += 1;
    }

    slot.active = true;
    slot.x = x + (Math.random() - 0.5) * 18;
    slot.y = y;
    slot.vy = style === 'excellent' ? -46 : style === 'exp' ? -28 : -38;
    slot.text = text;
    slot.style = style;
    slot.age = 0;
    slot.maxAge = style === 'excellent' ? 1.15 : style === 'loot' ? 1.25 : 0.85;
    slot.scale = style === 'excellent' ? 1.28 : style === 'crit' ? 1.15 : 1.0;
  }

  update(dt: number): void {
    let count = 0;
    for (let i = 0; i < this.capacity; i++) {
      const t = this.items[i];
      if (!t.active) continue;
      t.age += dt;
      if (t.age >= t.maxAge) {
        t.active = false;
        continue;
      }
      t.y += t.vy * dt;
      t.vy *= Math.pow(0.28, dt);
      count += 1;
    }
    this.activeCount = count;
  }

  clear(): void {
    for (let i = 0; i < this.capacity; i++) {
      this.items[i].active = false;
    }
    this.activeCount = 0;
  }
}

export type ProjectileStyle =
  | 'arrow'
  | 'crescent'
  | 'evil_spirit'
  | 'fire_chain'
  | 'ice_bolt'
  | 'holy_wave'
  | 'monster_orb';

export interface PooledProjectile {
  active: boolean;
  fromPlayer: boolean;
  style: ProjectileStyle;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  age: number;
  maxAge: number;
  radius: number;
  color: string;
  accentColor: string;
  skillId: string;
  piercing: boolean;
  wobblePhase: number;
  wobbleAmp: number;
  damageOverride: number;
  hitCount: number;
}

export class ProjectilePool {
  readonly items: PooledProjectile[];
  readonly capacity: number;
  private cursor = 0;
  activeCount = 0;

  constructor(capacity = 60) {
    this.capacity = capacity;
    this.items = new Array<PooledProjectile>(capacity);
    for (let i = 0; i < capacity; i++) {
      this.items[i] = {
        active: false,
        fromPlayer: true,
        style: 'arrow',
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        age: 0,
        maxAge: 1.0,
        radius: 14,
        color: '#ffffff',
        accentColor: '#ffffff',
        skillId: 'basic_attack',
        piercing: false,
        wobblePhase: 0,
        wobbleAmp: 0,
        damageOverride: 0,
        hitCount: 0,
      };
    }
  }

  spawn(params: Omit<PooledProjectile, 'active' | 'age' | 'hitCount'>): void {
    let slot = this.items[this.cursor];
    for (let tries = 0; tries < this.capacity; tries++) {
      const idx = (this.cursor + tries) % this.capacity;
      if (!this.items[idx].active) {
        slot = this.items[idx];
        this.cursor = (idx + 1) % this.capacity;
        break;
      }
    }
    if (slot.active) {
      this.cursor = (this.cursor + 1) % this.capacity;
    } else {
      this.activeCount += 1;
    }

    slot.active = true;
    slot.age = 0;
    slot.hitCount = 0;
    slot.fromPlayer = params.fromPlayer;
    slot.style = params.style;
    slot.x = params.x;
    slot.y = params.y;
    slot.vx = params.vx;
    slot.vy = params.vy;
    slot.angle = params.angle;
    slot.maxAge = params.maxAge;
    slot.radius = params.radius;
    slot.color = params.color;
    slot.accentColor = params.accentColor;
    slot.skillId = params.skillId;
    slot.piercing = params.piercing;
    slot.wobblePhase = params.wobblePhase;
    slot.wobbleAmp = params.wobbleAmp;
    slot.damageOverride = params.damageOverride;
  }

  clear(): void {
    for (let i = 0; i < this.capacity; i++) {
      this.items[i].active = false;
    }
    this.activeCount = 0;
  }
}
