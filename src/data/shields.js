// Shields Database: 5 Shields
export const SHIELDS = [
  {
    id: 'iron_buckler',
    name: 'Iron Round Shield',
    rarity: 'common',
    defense: 15,
    blockAbsorption: 0.60,
    parryBonus: 0.05,
    staminaCost: 15,
    price: 0,
    unlocked: true,
    description: 'Standard infantry round shield constructed from reinforced oak and iron rim.',
    visual: {
      shape: 'round',
      radius: 0.55,
      faceColor: 0x4a4036,
      rimColor: 0x888888,
      bossColor: 0x999999,
      emblem: 'cross'
    }
  },
  {
    id: 'warden_kite',
    name: "Warden's Kite Shield",
    rarity: 'uncommon',
    defense: 35,
    blockAbsorption: 0.75,
    parryBonus: 0.08,
    staminaCost: 18,
    price: 650,
    unlocked: false,
    description: 'Elongated kite shield bearing the seal of the Iron Wardens. Excellent coverage against sweeping attacks.',
    visual: {
      shape: 'kite',
      width: 0.85,
      height: 1.4,
      faceColor: 0x2d3a4a,
      rimColor: 0x8899aa,
      bossColor: 0xaabbcc,
      emblem: 'warden_sigil'
    }
  },
  {
    id: 'ashen_bulwark',
    name: 'Ashen Bulwark',
    rarity: 'rare',
    defense: 65,
    blockAbsorption: 0.82,
    parryBonus: 0.12,
    staminaCost: 20,
    price: 1900,
    unlocked: false,
    description: 'Heavy tower shield forged from volcanic basalt and tempered in consecrated cathedral ash.',
    visual: {
      shape: 'tower',
      width: 0.95,
      height: 1.55,
      faceColor: 0x221a1a,
      rimColor: 0xd4af37,
      bossColor: 0xaa3311,
      glowColor: 0xff4400,
      glowIntensity: 0.4,
      emblem: 'flame'
    }
  },
  {
    id: 'sentinel_sun_aegis',
    name: 'Sentinel Sun Aegis',
    rarity: 'epic',
    defense: 110,
    blockAbsorption: 0.90,
    parryBonus: 0.16,
    staminaCost: 22,
    price: 5500,
    unlocked: false,
    description: 'A radiant golden shield of the Twin Sentinels that blinds attackers upon a successful parry.',
    visual: {
      shape: 'heater',
      width: 0.9,
      height: 1.35,
      faceColor: 0x997722,
      rimColor: 0xffd700,
      bossColor: 0xfff0aa,
      glowColor: 0xffcc33,
      glowIntensity: 0.7,
      emblem: 'sun'
    }
  },
  {
    id: 'eternal_barrier',
    name: 'Aegis of the Eternal',
    rarity: 'eternal',
    defense: 180,
    blockAbsorption: 0.96,
    parryBonus: 0.25,
    staminaCost: 25,
    price: 20000,
    unlocked: false,
    description: 'The invincible divine shield carried by the ancient kings. Renders the bearer practically impervious to standard attacks.',
    visual: {
      shape: 'ornate_heater',
      width: 1.0,
      height: 1.5,
      faceColor: 0x0d1520,
      rimColor: 0x3d7099,
      bossColor: 0x66ccff,
      glowColor: 0x55ccff,
      glowIntensity: 1.2,
      emblem: 'infinity'
    }
  }
];
