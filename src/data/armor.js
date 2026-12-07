// Armor Database: 10 Armor Sets
export const ARMOR_SETS = [
  {
    id: 'wanderers_mail',
    name: "Wanderer's Plate & Mail",
    rarity: 'common',
    defense: 20,
    healthBonus: 100,
    staminaBonus: 10,
    price: 0,
    unlocked: true,
    description: 'Battered iron breastplate layered over rugged chainmail. Carried by warriors awoken without memory.',
    visual: {
      primaryColor: 0x4a4d52,
      secondaryColor: 0x2e3033,
      trimColor: 0x6e7075,
      capeColor: 0x3d352e,
      roughness: 0.6,
      metalness: 0.7
    }
  },
  {
    id: 'iron_warden_plate',
    name: 'Iron Warden Cuirass',
    rarity: 'uncommon',
    defense: 45,
    healthBonus: 220,
    staminaBonus: 20,
    price: 550,
    unlocked: false,
    description: 'Heavy fluted steel armor bearing the insignia of the fortress guardians. Provides sturdy kinetic resistance.',
    visual: {
      primaryColor: 0x687482,
      secondaryColor: 0x323a44,
      trimColor: 0x8ea2b8,
      capeColor: 0x203040,
      roughness: 0.45,
      metalness: 0.85
    }
  },
  {
    id: 'executioner_harness',
    name: "Executioner's Spiked Harness",
    rarity: 'rare',
    defense: 75,
    healthBonus: 380,
    staminaBonus: 15,
    price: 1400,
    unlocked: false,
    description: 'Blackened iron plates bound with rusted iron chains. Emits an intimidating aura of brutal finality.',
    visual: {
      primaryColor: 0x222226,
      secondaryColor: 0x441a1a,
      trimColor: 0x55555e,
      capeColor: 0x1a0a0a,
      roughness: 0.7,
      metalness: 0.8
    }
  },
  {
    id: 'beastwood_pelt',
    name: 'Beast-Stalker Hauberk',
    rarity: 'rare',
    defense: 105,
    healthBonus: 500,
    staminaBonus: 40,
    price: 2600,
    unlocked: false,
    description: 'Crafted from the reinforced chitin and pelts of Beastwood horrors. Grants unmatched agility and recovery.',
    visual: {
      primaryColor: 0x30362c,
      secondaryColor: 0x1f241c,
      trimColor: 0x5a664e,
      capeColor: 0x141812,
      roughness: 0.8,
      metalness: 0.4
    }
  },
  {
    id: 'ashen_vestments',
    name: 'Ashen Cathedral Vestments',
    rarity: 'epic',
    defense: 145,
    healthBonus: 680,
    staminaBonus: 30,
    magicBonus: 30,
    price: 4500,
    unlocked: false,
    description: 'Consecrated obsidian armor etched with litanies of divine fire. Absorbs magic and accelerates focus.',
    visual: {
      primaryColor: 0x1f191b,
      secondaryColor: 0x541818,
      trimColor: 0xd4af37,
      capeColor: 0x8a1c1c,
      glowColor: 0xff4400,
      roughness: 0.4,
      metalness: 0.9
    }
  },
  {
    id: 'sentinel_harness',
    name: 'Twin Sentinel Sun-Plate',
    rarity: 'epic',
    defense: 195,
    healthBonus: 880,
    staminaBonus: 45,
    price: 7200,
    unlocked: false,
    description: 'Gilded ceremonial plate designed to reflect direct sword blows. Shines with eternal citadel solar glory.',
    visual: {
      primaryColor: 0xa88628,
      secondaryColor: 0x59420e,
      trimColor: 0xffd700,
      capeColor: 0xffffff,
      glowColor: 0xffaa00,
      roughness: 0.3,
      metalness: 0.95
    }
  },
  {
    id: 'colossus_carapace',
    name: 'Colossus Titan Carapace',
    rarity: 'legendary',
    defense: 260,
    healthBonus: 1250,
    staminaBonus: 25,
    price: 11000,
    unlocked: false,
    description: 'Imposing monolithic stone-reinforced armor excavated from the colossal graveyard of the first giants.',
    visual: {
      primaryColor: 0x3b3d42,
      secondaryColor: 0x222326,
      trimColor: 0x585b63,
      capeColor: 0x282a30,
      roughness: 0.85,
      metalness: 0.6
    }
  },
  {
    id: 'blood_sovereign_regalia',
    name: 'Blood Sovereign Imperial Regalia',
    rarity: 'legendary',
    defense: 330,
    healthBonus: 1600,
    staminaBonus: 50,
    magicBonus: 40,
    price: 16500,
    unlocked: false,
    description: 'Royal segmented plate forged in blood-gold. Grants its wearer the predatory swiftness of ancient conquerors.',
    visual: {
      primaryColor: 0x520d18,
      secondaryColor: 0x1a0408,
      trimColor: 0xe6b800,
      capeColor: 0x800c20,
      glowColor: 0xff1133,
      roughness: 0.35,
      metalness: 0.92
    }
  },
  {
    id: 'storm_tyrant_mail',
    name: 'Storm Tyrant Tempest Plate',
    rarity: 'legendary',
    defense: 410,
    healthBonus: 2000,
    staminaBonus: 60,
    magicBonus: 50,
    price: 23000,
    unlocked: false,
    description: 'Infused with the raw lightning of the upper atmosphere. Arcs of blue lightning ripple across the pauldrons.',
    visual: {
      primaryColor: 0x182c44,
      secondaryColor: 0x0c1622,
      trimColor: 0x4da6ff,
      capeColor: 0x0a1420,
      glowColor: 0x33bbee,
      roughness: 0.3,
      metalness: 0.95
    }
  },
  {
    id: 'eternal_monarch_panoply',
    name: 'Panoply of the Eternal King',
    rarity: 'eternal',
    defense: 550,
    healthBonus: 2800,
    staminaBonus: 80,
    magicBonus: 80,
    price: 40000,
    unlocked: false,
    description: 'The supreme celestial armor of the Eternal King. Transcends mortality, turning devastating blows into whispers of wind.',
    visual: {
      primaryColor: 0x0b131f,
      secondaryColor: 0x050a12,
      trimColor: 0x66ccff,
      capeColor: 0x142033,
      glowColor: 0x55ccff,
      roughness: 0.2,
      metalness: 0.98
    }
  }
];
