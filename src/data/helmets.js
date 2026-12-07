// Helmets Database: 10 Helmets
export const HELMETS = [
  {
    id: 'wanderers_coif',
    name: "Wanderer's Steel Coif",
    rarity: 'common',
    defense: 10,
    healthBonus: 50,
    critBonus: 0.02,
    price: 0,
    unlocked: true,
    description: 'An open-faced iron helm with a chainmail aventail. Functional and unadorned.',
    visual: {
      type: 'coif',
      primaryColor: 0x4a4d52,
      trimColor: 0x6e7075,
      visorColor: 0x111111,
      crestType: 'none'
    }
  },
  {
    id: 'wardens_greathelm',
    name: "Warden's Slotted Greathelm",
    rarity: 'uncommon',
    defense: 25,
    healthBonus: 120,
    critBonus: 0.04,
    price: 400,
    unlocked: false,
    description: 'Imposing cylindrical helm with narrow vision slits. Offers superior facial protection against thrusts.',
    visual: {
      type: 'greathelm',
      primaryColor: 0x687482,
      trimColor: 0x8ea2b8,
      visorColor: 0x1a202c,
      crestType: 'ridge'
    }
  },
  {
    id: 'executioner_iron_mask',
    name: "Executioner's Spiked Mask",
    rarity: 'rare',
    defense: 45,
    healthBonus: 200,
    critBonus: 0.06,
    price: 1100,
    unlocked: false,
    description: 'Blackened mask bearing iron spikes and hollow eye sockets. Stares down death without flinching.',
    visual: {
      type: 'spiked_mask',
      primaryColor: 0x222226,
      trimColor: 0x55555e,
      visorColor: 0x330000,
      crestType: 'spikes'
    }
  },
  {
    id: 'beastwood_horned_crest',
    name: 'Beastwood Horned Crest',
    rarity: 'rare',
    defense: 65,
    healthBonus: 280,
    critBonus: 0.08,
    price: 2100,
    unlocked: false,
    description: 'Carved skull of an ancient forest beast flanked by petrified curved horns.',
    visual: {
      type: 'horned',
      primaryColor: 0x30362c,
      trimColor: 0x5a664e,
      visorColor: 0x22ff44,
      crestType: 'horns'
    }
  },
  {
    id: 'ashen_crown_visor',
    name: 'Ashen Crown-Visor',
    rarity: 'epic',
    defense: 90,
    healthBonus: 400,
    critBonus: 0.10,
    price: 3600,
    unlocked: false,
    description: 'Gothic coronet helmet worn by the priest-guardians of the cathedral. Flaming embers glow within its visor.',
    visual: {
      type: 'coronet',
      primaryColor: 0x1f191b,
      trimColor: 0xd4af37,
      visorColor: 0xff3300,
      glowColor: 0xff4400,
      crestType: 'gothic_spires'
    }
  },
  {
    id: 'sentinel_sun_mask',
    name: 'Twin Sentinel Sun Mask',
    rarity: 'epic',
    defense: 120,
    healthBonus: 520,
    critBonus: 0.12,
    price: 5800,
    unlocked: false,
    description: 'Gilded mask sculpted in the likeness of an emotionless solar deity. Inspires dread in unworthy foes.',
    visual: {
      type: 'sun_mask',
      primaryColor: 0xa88628,
      trimColor: 0xffd700,
      visorColor: 0xffaa00,
      glowColor: 0xffdd44,
      crestType: 'solar_rays'
    }
  },
  {
    id: 'colossus_stone_galea',
    name: 'Colossus Stone Galea',
    rarity: 'legendary',
    defense: 160,
    healthBonus: 750,
    critBonus: 0.14,
    price: 9000,
    unlocked: false,
    description: 'Chiseled from primordial megalithic granite. Thick enough to withstand the stomp of a giant.',
    visual: {
      type: 'megalith',
      primaryColor: 0x3b3d42,
      trimColor: 0x585b63,
      visorColor: 0x111115,
      crestType: 'stone_horns'
    }
  },
  {
    id: 'blood_sovereign_diadem',
    name: 'Blood Sovereign War Diadem',
    rarity: 'legendary',
    defense: 200,
    healthBonus: 950,
    critBonus: 0.18,
    price: 13500,
    unlocked: false,
    description: 'Cruel, razor-sharp imperial crown encrusted with pulsating rubies that whisper of conquest.',
    visual: {
      type: 'war_diadem',
      primaryColor: 0x520d18,
      trimColor: 0xe6b800,
      visorColor: 0xff1133,
      glowColor: 0xff2244,
      crestType: 'crown_blades'
    }
  },
  {
    id: 'storm_tyrant_wings',
    name: 'Storm Tyrant Winged Casque',
    rarity: 'legendary',
    defense: 250,
    healthBonus: 1200,
    critBonus: 0.22,
    price: 18500,
    unlocked: false,
    description: 'Towering winged casque that channels atmospheric static, surrounding the visor in blue electrical discharge.',
    visual: {
      type: 'winged_casque',
      primaryColor: 0x182c44,
      trimColor: 0x4da6ff,
      visorColor: 0x33bbee,
      glowColor: 0x33ccff,
      crestType: 'thunder_wings'
    }
  },
  {
    id: 'crown_of_the_eternal',
    name: 'Crown of the Eternal Monarch',
    rarity: 'eternal',
    defense: 340,
    healthBonus: 1700,
    critBonus: 0.30,
    price: 32000,
    unlocked: false,
    description: 'The supreme crown worn across untold ages. Grants cosmic vision and absolute combat discernment.',
    visual: {
      type: 'eternal_crown',
      primaryColor: 0x0b131f,
      trimColor: 0x66ccff,
      visorColor: 0x55ccff,
      glowColor: 0x55ccff,
      crestType: 'corona_halo'
    }
  }
];
