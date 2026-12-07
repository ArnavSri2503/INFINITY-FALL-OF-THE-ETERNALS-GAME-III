// Directional Combo Recognition & Multiplier System
export const COMBO_RECIPES = [
  {
    name: 'Flurry of Blades',
    sequence: ['left_to_right', 'right_to_left', 'left_to_right'],
    damageMult: 1.5,
    breakDamage: 25,
    criticalRateBonus: 0.15
  },
  {
    name: 'Executioner’s Judgment',
    sequence: ['high_to_low', 'low_to_high', 'high_to_low'],
    damageMult: 1.8,
    breakDamage: 35,
    criticalRateBonus: 0.20
  },
  {
    name: 'Sovereign Cleave',
    sequence: ['right_to_left', 'high_to_low', 'left_to_right'],
    damageMult: 1.6,
    breakDamage: 30,
    criticalRateBonus: 0.18
  },
  {
    name: 'Ascension Strike',
    sequence: ['low_to_high', 'left_to_right', 'high_to_low'],
    damageMult: 1.7,
    breakDamage: 32,
    criticalRateBonus: 0.18
  }
];

export class ComboSystem {
  constructor() {
    this.history = [];
    this.comboCount = 0;
    this.highestCombo = 0;
    this.lastAttackTime = 0;
    this.comboTimeoutMs = 1800; // ms to keep combo alive
  }

  registerAttack(direction) {
    const now = performance.now();
    if (now - this.lastAttackTime > this.comboTimeoutMs) {
      this.history = [];
      this.comboCount = 0;
    }

    this.lastAttackTime = now;
    this.history.push(direction);
    if (this.history.length > 5) this.history.shift();

    this.comboCount++;
    if (this.comboCount > this.highestCombo) {
      this.highestCombo = this.comboCount;
    }

    // Check recipes
    for (const recipe of COMBO_RECIPES) {
      const len = recipe.sequence.length;
      if (this.history.length >= len) {
        const slice = this.history.slice(-len);
        let match = true;
        for (let i = 0; i < len; i++) {
          if (slice[i] !== recipe.sequence[i]) {
            match = false;
            break;
          }
        }
        if (match) {
          return {
            isCombo: true,
            comboName: recipe.name,
            comboCount: this.comboCount,
            damageMultiplier: recipe.damageMult + (this.comboCount * 0.05),
            breakDamage: recipe.breakDamage,
            criticalRateBonus: recipe.criticalRateBonus
          };
        }
      }
    }

    // Standard Attack Multiplier based on combo count
    return {
      isCombo: false,
      comboName: null,
      comboCount: this.comboCount,
      damageMultiplier: 1.0 + Math.min(1.0, this.comboCount * 0.05),
      breakDamage: 12,
      criticalRateBonus: 0
    };
  }

  reset() {
    this.history = [];
    this.comboCount = 0;
  }
}
