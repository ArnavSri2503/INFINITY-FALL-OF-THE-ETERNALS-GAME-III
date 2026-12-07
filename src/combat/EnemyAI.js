// Enemy Combat AI — High-Agility, High-Pacing Combat System
// Fast reactions, evasive dodging, active defense, counterattacks, anti-spam parry, and strict post-defeat freeze.
export class EnemyAI {
  constructor(bossData) {
    this.data  = bossData;
    this.isBoss = !!bossData.phases;
    this.name  = bossData.name;
    this.title = bossData.title || '';

    this.maxHp       = bossData.maxHp;
    this.currentHp   = bossData.maxHp;
    this.attackPower = bossData.attackPower;
    this.defense     = bossData.defense;
    this.maxBreak    = bossData.breakThreshold || 400;
    this.currentBreak = this.maxBreak;

    this.currentPhase   = 1;
    this.totalPhases    = bossData.phases || 1;

    // States: 'idle', 'windup', 'parry_window', 'strike', 'recovery',
    //         'blocking', 'counterattack', 'perfect_parry', 'dodge', 'stagger', 'phase_transition', 'dead'
    this.state      = 'idle';
    this.stateTimer = 0.6; // Quick start into combat action

    this.currentAttack = null;
    this.attackDirections = ['left_strike', 'right_strike', 'overhead_strike', 'thrust_strike'];
    this.isEnraged     = false;
    this.attackSpeedMult = 1.15; // Faster baseline attack speed
    this.attackDmgMult   = 1.0;

    // ---- Agile Combat Parameters ----
    // Base block chance: 45% (scales up to 72% in phase 2/3)
    this.baseBlockChance = this.isBoss ? 0.45 : 0.28;
    // Base dodge chance: 32% (scales up to 55% in phase 2/3)
    this.dodgeChance     = this.isBoss ? 0.32 : 0.18;
    // Anti-spam threshold: 3 unblocked swipes in a row triggers boss parry counter
    this.consecutivePlayerSwipes = 0;
    this.perfectParryThreshold   = this.isBoss ? 3 : 4;
    this.consecutiveHitsBlocked  = 0;

    // Break regeneration timer
    this.lastBreakDamageTime = performance.now();

    // Callbacks
    this.onStateChange     = null;
    this.onAttackHit       = null;
    this.onParried         = null;
    this.onStagger         = null;
    this.onPhaseChange     = null;
    this.onDefeated        = null;
    this.onPlayerStaggered = null; // Boss parry-counter staggers player
    this.onBossBlocked     = null; // Boss raises guard
    this.onBossDodged      = null; // Boss dashes aside
  }

  get blockChance() {
    return Math.min(0.72, this.baseBlockChance + (this.currentPhase - 1) * 0.12);
  }

  get currentDodgeChance() {
    return Math.min(0.55, this.dodgeChance + (this.currentPhase - 1) * 0.10);
  }

  // ─── MAIN UPDATE ────────────────────────────────────────────────────────────
  update(delta) {
    if (this.state === 'dead') return;

    // Gradual break bar regeneration if player isn't actively applying pressure
    if (this.state !== 'stagger' && this.currentBreak < this.maxBreak) {
      if (performance.now() - this.lastBreakDamageTime > 1500) {
        this.currentBreak = Math.min(this.maxBreak, this.currentBreak + 20 * delta);
      }
    }

    this.stateTimer -= delta;

    switch (this.state) {
      case 'idle':
        if (this.stateTimer <= 0) this.startWindup();
        break;

      case 'windup':
        if (this.stateTimer <= 0) this.enterParryWindow();
        break;

      case 'parry_window':
        if (this.stateTimer <= 0) this.executeStrike();
        break;

      case 'strike':
        if (this.stateTimer <= 0) this.enterRecovery();
        break;

      case 'recovery':
        if (this.stateTimer <= 0) this.enterIdle();
        break;

      case 'blocking':
        if (this.stateTimer <= 0) this.enterCounterattack();
        break;

      case 'counterattack':
        if (this.stateTimer <= 0) this.executeCounterstrike();
        break;

      case 'perfect_parry':
        if (this.stateTimer <= 0) this.enterCounterattack();
        break;

      case 'dodge':
        if (this.stateTimer <= 0) {
          // Immediately after dodging, boss goes aggressive into a fast counter!
          this.enterCounterattack();
        }
        break;

      case 'stagger':
        if (this.stateTimer <= 0) {
          this.currentBreak = this.maxBreak;
          this.consecutivePlayerSwipes = 0;
          this.consecutiveHitsBlocked  = 0;
          // Quick recovery back to idle
          this.enterIdle();
        }
        break;

      case 'phase_transition':
        if (this.stateTimer <= 0) this.enterIdle();
        break;
    }
  }

  // ─── FAST, TELEGRAPHED ATTACKS ──────────────────────────────────────────────
  startWindup() {
    if (this.state === 'dead') return;

    const idx = Math.floor(Math.random() * this.attackDirections.length);
    this.currentAttack = {
      type:        this.attackDirections[idx],
      damage:      this.attackPower * this.attackDmgMult,
      counterSwipe: this.getCounterSwipeFor(this.attackDirections[idx]),
      isCounter:   false
    };

    this.state = 'windup';
    // Snappy, agile windup: 0.42s to 0.60s (requires attentive reflexes)
    const base = this.isBoss ? (this.currentPhase === 3 ? 0.38 : this.currentPhase === 2 ? 0.48 : 0.58) : 0.62;
    this.stateTimer = base / this.attackSpeedMult;

    if (this.onStateChange) this.onStateChange('windup', this.currentAttack);
  }

  getCounterSwipeFor(type) {
    switch (type) {
      case 'left_strike':     return 'left_to_right';
      case 'right_strike':    return 'right_to_left';
      case 'overhead_strike': return 'low_to_high';
      case 'thrust_strike':   return 'high_to_low';
      default:                return 'left_to_right';
    }
  }

  enterParryWindow() {
    if (this.state === 'dead') return;
    this.state = 'parry_window';
    // Precise parry window (~0.30s)
    this.stateTimer = 0.30 / this.attackSpeedMult;
    if (this.onStateChange) this.onStateChange('parry_window', this.currentAttack);
  }

  executeStrike() {
    if (this.state === 'dead') return;
    this.state = 'strike';
    this.stateTimer = 0.18;

    if (this.onAttackHit && this.state !== 'dead') {
      this.onAttackHit(this.currentAttack);
    }
    if (this.onStateChange && this.state !== 'dead') {
      this.onStateChange('strike', this.currentAttack);
    }
  }

  enterRecovery() {
    if (this.state === 'dead') return;
    this.state = 'recovery';
    // Tight recovery: 0.32s - 0.45s so boss doesn't stand doing nothing
    const base = this.isBoss ? (this.currentPhase === 3 ? 0.28 : this.currentPhase === 2 ? 0.36 : 0.44) : 0.50;
    this.stateTimer = base / this.attackSpeedMult;
    if (this.onStateChange) this.onStateChange('recovery', null);
  }

  enterIdle() {
    if (this.state === 'dead') return;
    this.state = 'idle';
    // Short pause before attacking again: 0.25s - 0.45s
    const base = this.isBoss ? (this.currentPhase === 3 ? 0.18 : this.currentPhase === 2 ? 0.28 : 0.42) : 0.50;
    this.stateTimer = base / this.attackSpeedMult;
    if (this.onStateChange) this.onStateChange('idle', null);
  }

  // ─── EVASION (DODGE) ────────────────────────────────────────────────────────
  enterDodge() {
    if (this.state === 'dead') return;
    this.consecutivePlayerSwipes = 0;
    this.state = 'dodge';
    // Quick evasive side-step (0.35s)
    this.stateTimer = 0.35;
    if (this.onStateChange) this.onStateChange('dodge', null);
    if (this.onBossDodged)  this.onBossDodged();
  }

  // ─── GUARD (BLOCK) ──────────────────────────────────────────────────────────
  enterBlocking() {
    if (this.state === 'dead') return;
    this.state = 'blocking';
    this.stateTimer = 0.28;
    this.consecutiveHitsBlocked++;
    if (this.onStateChange) this.onStateChange('blocking', null);
    if (this.onBossBlocked) this.onBossBlocked();
  }

  // ─── COUNTERATTACK (PUNISH PASSIVITY / SPAM) ────────────────────────────────
  enterCounterattack() {
    if (this.state === 'dead') return;

    const idx = Math.floor(Math.random() * this.attackDirections.length);
    this.currentAttack = {
      type:        this.attackDirections[idx],
      damage:      this.attackPower * this.attackDmgMult * 1.35,
      counterSwipe: this.getCounterSwipeFor(this.attackDirections[idx]),
      isCounter:   true
    };

    this.state = 'counterattack';
    // Rapid counter windup: 0.30s to 0.42s
    const base = (this.currentPhase > 1 ? 0.30 : 0.40) / this.attackSpeedMult;
    this.stateTimer = base;
    if (this.onStateChange) this.onStateChange('windup', this.currentAttack);
  }

  executeCounterstrike() {
    if (this.state === 'dead') return;
    this.state = 'strike';
    this.stateTimer = 0.16;
    this.consecutiveHitsBlocked = 0;

    if (this.onAttackHit && this.state !== 'dead') {
      this.onAttackHit(this.currentAttack);
    }
    if (this.onStateChange && this.state !== 'dead') {
      this.onStateChange('strike', this.currentAttack);
    }
  }

  // ─── ANTI-SPAM PERFECT PARRY ────────────────────────────────────────────────
  triggerPerfectParry() {
    if (this.state === 'dead') return;
    this.consecutivePlayerSwipes = 0;
    this.state = 'perfect_parry';
    this.stateTimer = 0.45; // brief freeze while player is staggered
    if (this.onStateChange)    this.onStateChange('perfect_parry', null);
    if (this.onPlayerStaggered) this.onPlayerStaggered();
  }

  // ─── CALLED ON PLAYER SWIPE ─────────────────────────────────────────────────
  // Returns { blocked: bool, dodged: bool, actualDamage: number }
  tryBlock(rawDamage) {
    if (this.state === 'dead') {
      return { blocked: false, dodged: false, actualDamage: 0 };
    }

    // Unstoppable states (stagger break or phase roar) — boss takes 100% damage
    if (this.state === 'stagger' || this.state === 'phase_transition') {
      return { blocked: false, dodged: false, actualDamage: this._applyDmg(rawDamage) };
    }

    // Anti-spam trigger
    this.consecutivePlayerSwipes++;
    if (this.consecutivePlayerSwipes >= this.perfectParryThreshold) {
      this.triggerPerfectParry();
      return { blocked: true, dodged: false, actualDamage: 0 };
    }

    // 1. Evasive Dodge Check (Boss dashes aside when player tries to hit them)
    if (Math.random() < this.currentDodgeChance) {
      this.enterDodge();
      return { blocked: false, dodged: true, actualDamage: 0 };
    }

    // 2. Shield / Blade Guard Check (92% damage mitigation)
    if (Math.random() < this.blockChance) {
      const reducedDmg = Math.max(1, Math.floor(rawDamage * 0.08));
      this.currentHp = Math.max(0, this.currentHp - reducedDmg);

      if (this.state !== 'blocking') {
        this.enterBlocking();
      } else {
        this.stateTimer = Math.min(this.stateTimer, 0.18);
      }

      this._checkPhase();
      this._checkDeath();
      return { blocked: true, dodged: false, actualDamage: reducedDmg };
    }

    // 3. Hit connects — apply damage
    return { blocked: false, dodged: false, actualDamage: this._applyDmg(rawDamage) };
  }

  _applyDmg(raw) {
    if (this.state === 'dead') return 0;
    // Defense mitigation formula: damage = raw * (120 / (120 + defense))
    const dmg = Math.max(1, Math.floor(raw * (120 / (120 + this.defense))));
    this.currentHp = Math.max(0, this.currentHp - dmg);
    this._checkPhase();
    this._checkDeath();
    return dmg;
  }

  _checkPhase() {
    if (!this.isBoss || this.currentHp <= 0 || this.state === 'dead') return;
    const pct = this.currentHp / this.maxHp;
    if (this.totalPhases === 3) {
      if (this.currentPhase === 1 && pct <= 0.66) this.triggerPhaseTransition(2);
      else if (this.currentPhase === 2 && pct <= 0.33) this.triggerPhaseTransition(3);
    } else if (this.totalPhases === 2) {
      if (this.currentPhase === 1 && pct <= 0.50) this.triggerPhaseTransition(2);
    }
  }

  _checkDeath() {
    if (this.currentHp <= 0 && this.state !== 'dead') {
      this.state = 'dead';
      this.currentAttack = null;
      if (this.onDefeated)    this.onDefeated();
      if (this.onStateChange) this.onStateChange('dead', null);
    }
  }

  // ─── PLAYER PERFECT PARRY ────────────────────────────────────────────────────
  handleParried() {
    if (this.state === 'dead') return;
    this.state = 'recovery';
    this.stateTimer = 0.70;
    this.consecutivePlayerSwipes = 0;
    this.damageBreak(65); // Parrying deals significant break damage
    if (this.onParried)     this.onParried();
    if (this.onStateChange) this.onStateChange('parried', null);
  }

  // ─── BREAK BAR (STAGGER BREAK) ──────────────────────────────────────────────
  damageBreak(amount) {
    if (this.state === 'stagger' || this.state === 'dead') return;
    this.lastBreakDamageTime = performance.now();
    this.currentBreak = Math.max(0, this.currentBreak - amount);
    if (this.currentBreak <= 0) this.triggerStagger();
  }

  triggerStagger() {
    if (this.state === 'dead') return;
    this.state = 'stagger';
    // Stagger duration: 1.4s base (1.1s in Phase 2+) — concise window to unleash combo/magic
    this.stateTimer = this.currentPhase > 1 ? 1.1 : 1.4;
    if (this.onStagger)     this.onStagger();
    if (this.onStateChange) this.onStateChange('stagger', null);
  }

  // ─── MAGIC / SUPER ABILITY DAMAGE (Unblockable & Un-dodgeable) ──────────────
  takeDamage(amount) {
    if (this.state === 'dead') return 0;
    const dmg = Math.max(1, Math.floor(amount * (120 / (120 + this.defense))));
    this.currentHp = Math.max(0, this.currentHp - dmg);
    this._checkPhase();
    this._checkDeath();
    return dmg;
  }

  // ─── PHASE ENRAGE TRANSITION ────────────────────────────────────────────────
  triggerPhaseTransition(newPhase) {
    this.currentPhase = newPhase;
    this.state = 'phase_transition';
    this.stateTimer = 1.8;
    this.currentAttack = null;

    if (newPhase === 2) {
      this.attackDmgMult   = 1.45;
      this.attackSpeedMult = 1.35;
      this.isEnraged       = true;
      this.perfectParryThreshold = Math.max(2, this.perfectParryThreshold - 1);
    } else if (newPhase === 3) {
      this.attackDmgMult   = 1.90;
      this.attackSpeedMult = 1.60;
      this.isEnraged       = true;
      this.perfectParryThreshold = 2;
    }

    if (this.onPhaseChange) this.onPhaseChange(newPhase);
    if (this.onStateChange) this.onStateChange('phase_transition', { phase: newPhase });
  }
}
