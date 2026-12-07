// Magical Abilities Database: 5 Abilities
export const ABILITIES = [
  {
    id: 'inferno',
    name: 'Inferno',
    magicCost: 35,
    cooldown: 8.0,
    element: 'fire',
    description: 'Summons a raging storm of consecrated fire that burns through opponent guard and inflicts damage over time.',
    icon: '🔥',
    damage: 180,
    duration: 3.0,
    effectType: 'burn',
    color: '#ff4400',
    visualVFX: {
      color: 0xff4400,
      lightColor: 0xff6600,
      particleType: 'fire',
      scale: 1.5
    }
  },
  {
    id: 'frostbind',
    name: 'Frostbind',
    magicCost: 40,
    cooldown: 10.0,
    element: 'ice',
    description: 'Envelops the enemy in glacial frost, drastically reducing their attack speed and opening a massive parry window.',
    icon: '❄️',
    damage: 120,
    duration: 4.5,
    slowFactor: 0.45,
    effectType: 'slow',
    color: '#00ccff',
    visualVFX: {
      color: 0x00ccff,
      lightColor: 0x66eeff,
      particleType: 'ice',
      scale: 1.6
    }
  },
  {
    id: 'stormcall',
    name: 'Stormcall',
    magicCost: 50,
    cooldown: 12.0,
    element: 'lightning',
    description: 'Calls down thunderbolts directly upon the target, instantly staggering them and dealing devastating shock damage.',
    icon: '⚡',
    damage: 280,
    staggerInstant: true,
    effectType: 'shock',
    color: '#ffd700',
    visualVFX: {
      color: 0xffee44,
      lightColor: 0x33bbee,
      particleType: 'lightning',
      scale: 2.0
    }
  },
  {
    id: 'aegis',
    name: 'Aegis',
    magicCost: 30,
    cooldown: 15.0,
    element: 'holy',
    description: 'Manifests a divine barrier that negates the next 3 incoming attacks completely and converts blocked damage into health.',
    icon: '🛡️',
    damage: 0,
    healAmount: 150,
    duration: 6.0,
    charges: 3,
    effectType: 'shield',
    color: '#e6cc80',
    visualVFX: {
      color: 0xffe680,
      lightColor: 0xfff0aa,
      particleType: 'holy_barrier',
      scale: 1.8
    }
  },
  {
    id: 'soul_rend',
    name: 'Soul Rend',
    magicCost: 75,
    cooldown: 20.0,
    element: 'void',
    description: 'Unleashes an abyssal scythe that rips into the adversary’s immortal essence, executing devastating void damage and healing the player.',
    icon: '💀',
    damage: 420,
    lifestealPercent: 0.5,
    effectType: 'void_burst',
    color: '#a855f7',
    visualVFX: {
      color: 0x9933ff,
      lightColor: 0xbb66ff,
      particleType: 'void',
      scale: 2.2
    }
  }
];
