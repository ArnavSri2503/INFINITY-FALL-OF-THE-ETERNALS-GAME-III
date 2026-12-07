// Bosses Database: 10 Major Bosses
// Scale specification:
// 1-3 Human-sized Titan (1x): Warden (1.08x), Varkos (1.15x), Hollow Beast (1.18x)
// 4-5 Medium Titan (1.3–1.7x): Lady Ashveil (1.45x), Twin Sentinels (1.65x)
// 6-8 Large Titan (1.7–2.5x): Dread Colossus (2.25x), Blood Sovereign (1.95x), Storm Tyrant (2.40x)
// 9 Giant Titan (2.5–3.3x): Fallen Eternal (3.10x) — towering ancient giant!
// 10 Human-sized Titan (1x): The Eternal King (1.00x) — peerless duel of equals!
// HP and defenses scaled exponentially to provide serious, engaging RPG boss encounters.
export const BOSSES = [
  {
    id: 'iron_warden',
    name: 'The Iron Warden',
    title: 'Guardian of the Shattered Gate',
    level: 1,
    maxHp: 3800,
    attackPower: 45,
    defense: 35,
    breakThreshold: 350,
    phases: 2,
    arena: 'ruined_kingdom',
    modelType: 'warden',
    scale: 1.08, // Human-sized Titan (1x)
    weaponName: 'Ancient Warden Broadsword',
    shieldName: 'Iron Kite Shield',
    colors: {
      armor: 0x5a6370,
      trim: 0x8ea2b8,
      glow: 0x4488bb,
      visor: 0x111620
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.4,
      speedMult: 1.3,
      newCombo: 'furious_warden_assault',
      auraColor: 0x44aaff
    },
    introDialogue: 'None shall disturb the slumber of this forgotten realm.',
    defeatDialogue: 'The seal... is broken. Tread carefully, mortal.',
    goldReward: 500,
    xpReward: 800,
    dropItems: ['wardens_edge', 'warden_kite', 'wardens_greathelm']
  },
  {
    id: 'varkos',
    name: 'Varkos the Executioner',
    title: 'Warden of the Forgotten Fortress',
    level: 2,
    maxHp: 6800,
    attackPower: 75,
    defense: 60,
    breakThreshold: 480,
    phases: 2,
    arena: 'forgotten_fortress',
    modelType: 'executioner',
    scale: 1.15, // Human-sized Titan (1x)
    weaponName: 'Blackened Iron Greataxe',
    shieldName: null,
    colors: {
      armor: 0x222226,
      trim: 0x55555e,
      glow: 0xaa2211,
      visor: 0x440000
    },
    phase2HpThreshold: 0.45,
    phase2Buffs: {
      attackMult: 1.5,
      speedMult: 1.35,
      newCombo: 'execution_cleave',
      auraColor: 0xff2211
    },
    introDialogue: 'Guilty or innocent... your skull will polish my stones.',
    defeatDialogue: 'My axe... grows cold...',
    goldReward: 1000,
    xpReward: 1600,
    dropItems: ['executioner_greataxe', 'executioner_harness', 'executioner_iron_mask']
  },
  {
    id: 'hollow_beast',
    name: 'The Hollow Beast',
    title: 'Predator of the Corrupted Wood',
    level: 3,
    maxHp: 11000,
    attackPower: 110,
    defense: 90,
    breakThreshold: 600,
    phases: 2,
    arena: 'beastwood',
    modelType: 'beast',
    scale: 1.18, // Human-sized Titan (1x)
    weaponName: 'Crystalline Bone Claws',
    shieldName: null,
    colors: {
      armor: 0x242e20,
      trim: 0x4a5c3e,
      glow: 0x33ff66,
      visor: 0x11ff33
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.55,
      speedMult: 1.45,
      newCombo: 'frenzied_pounce',
      auraColor: 0x22ff55
    },
    introDialogue: '*A guttural, supernatural roar reverberates through the ancient trees.*',
    defeatDialogue: '*The beast collapses with a shuddering, dying rattle.*',
    goldReward: 1800,
    xpReward: 2600,
    dropItems: ['beastwood_pelt', 'beastwood_horned_crest']
  },
  {
    id: 'lady_ashveil',
    name: 'Lady Ashveil',
    title: 'High Inquisitor of the Ashen Cathedral',
    level: 4,
    maxHp: 16500,
    attackPower: 155,
    defense: 130,
    breakThreshold: 750,
    phases: 2,
    arena: 'ashen_cathedral',
    modelType: 'ashveil',
    scale: 1.45, // Medium Titan (1.3–1.7x)
    weaponName: 'Ashen Flame Rapier',
    shieldName: 'Ashen Bulwark',
    colors: {
      armor: 0x1c1719,
      trim: 0xd4af37,
      glow: 0xff4400,
      visor: 0xff3300
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.5,
      speedMult: 1.4,
      newCombo: 'consecrated_flame_flurry',
      auraColor: 0xff5511
    },
    introDialogue: 'Bathe in the cleansing flame of the Eternal Cathedral!',
    defeatDialogue: 'The fire... will never truly die...',
    goldReward: 2800,
    xpReward: 4000,
    dropItems: ['ashen_rapier', 'ashen_bulwark', 'ashen_vestments', 'ashen_crown_visor']
  },
  {
    id: 'twin_sentinels',
    name: 'The Twin Sentinels',
    title: 'Dual Guardians of the Golden Citadel',
    level: 5,
    maxHp: 24000,
    attackPower: 205,
    defense: 175,
    breakThreshold: 900,
    phases: 2,
    arena: 'twin_guardian_citadel',
    modelType: 'sentinel',
    scale: 1.65, // Medium Titan (1.3–1.7x)
    weaponName: 'Sunfire Dual Scimitars',
    shieldName: 'Sentinel Sun Aegis',
    colors: {
      armor: 0x9e8024,
      trim: 0xffd700,
      glow: 0xffaa00,
      visor: 0xfff0aa
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.6,
      speedMult: 1.4,
      newCombo: 'solar_eclipse_strike',
      auraColor: 0xffd700
    },
    introDialogue: 'Two blades, one will. You stand before the immortal threshold.',
    defeatDialogue: 'We yield the gates... to the destined heir.',
    goldReward: 4200,
    xpReward: 6000,
    dropItems: ['sunfire_scimitar', 'sentinel_sun_aegis', 'sentinel_harness', 'sentinel_sun_mask']
  },
  {
    id: 'dread_colossus',
    name: 'The Dread Colossus',
    title: 'Ancient Titan of the Graveyard',
    level: 6,
    maxHp: 34000,
    attackPower: 270,
    defense: 230,
    breakThreshold: 1100,
    phases: 2,
    arena: 'colossus_graveyard',
    modelType: 'colossus',
    scale: 2.25, // Large Titan (1.7–2.5x)
    weaponName: 'Colossus War Pillar',
    shieldName: null,
    colors: {
      armor: 0x363940,
      trim: 0x585c66,
      glow: 0x5588aa,
      visor: 0x223344
    },
    phase2HpThreshold: 0.4,
    phase2Buffs: {
      attackMult: 1.7,
      speedMult: 1.25,
      newCombo: 'cataclysmic_stomp',
      auraColor: 0x66aacc
    },
    introDialogue: '*Ancient earth and stone grind as the colossus awakens from centuries of torpor.*',
    defeatDialogue: '*The titan shatters back into lifeless stone monuments.*',
    goldReward: 6500,
    xpReward: 9000,
    dropItems: ['colossus_slab', 'colossus_carapace', 'colossus_stone_galea']
  },
  {
    id: 'blood_sovereign',
    name: 'The Blood Sovereign',
    title: 'Monarch of the Sanguine Throne',
    level: 7,
    maxHp: 46000,
    attackPower: 340,
    defense: 290,
    breakThreshold: 1350,
    phases: 2,
    arena: 'blood_throne',
    modelType: 'sovereign',
    scale: 1.95, // Large Titan (1.7–2.5x)
    weaponName: 'Crimson Sovereign Blade',
    shieldName: null,
    colors: {
      armor: 0x4a0b15,
      trim: 0xe6b800,
      glow: 0xff1133,
      visor: 0xff2244
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.65,
      speedMult: 1.45,
      newCombo: 'bloodline_flurry',
      auraColor: 0xff1144
    },
    introDialogue: 'You dare approach my throne without bowing? Kneel, peasant!',
    defeatDialogue: 'My bloodline... cannot fall...',
    goldReward: 9500,
    xpReward: 13000,
    dropItems: ['crimson_sovereign', 'blood_sovereign_regalia', 'blood_sovereign_diadem']
  },
  {
    id: 'storm_tyrant',
    name: 'The Storm Tyrant',
    title: 'Lord of the Tempest Spire',
    level: 8,
    maxHp: 62000,
    attackPower: 420,
    defense: 360,
    breakThreshold: 1600,
    phases: 2,
    arena: 'stormspire',
    modelType: 'storm_tyrant',
    scale: 2.40, // Large Titan (1.7–2.5x)
    weaponName: 'Stormbringer Greatsword',
    shieldName: null,
    colors: {
      armor: 0x14253a,
      trim: 0x4da6ff,
      glow: 0x33ccff,
      visor: 0x66ddff
    },
    phase2HpThreshold: 0.45,
    phase2Buffs: {
      attackMult: 1.7,
      speedMult: 1.5,
      newCombo: 'thunder_tempest_onslaught',
      auraColor: 0x00ccff
    },
    introDialogue: 'I command the winds of the heavens! You will be scattered like dust!',
    defeatDialogue: 'The skies... belong to you now...',
    goldReward: 14000,
    xpReward: 19000,
    dropItems: ['stormbringer', 'storm_halberd', 'storm_tyrant_mail', 'storm_tyrant_wings']
  },
  {
    id: 'fallen_eternal',
    name: 'The Fallen Eternal',
    title: 'First Blade of the Immortal Pantheon',
    level: 9,
    maxHp: 82000,
    attackPower: 520,
    defense: 440,
    breakThreshold: 1950,
    phases: 2,
    arena: 'eternal_sanctuary',
    modelType: 'fallen_eternal',
    scale: 3.10, // Giant Titan (2.5–3.3x) — Monumental ancient colossus!
    weaponName: 'Void Reaver',
    shieldName: null,
    colors: {
      armor: 0x180929,
      trim: 0x7a3db8,
      glow: 0xaa44ff,
      visor: 0xbb55ff
    },
    phase2HpThreshold: 0.5,
    phase2Buffs: {
      attackMult: 1.75,
      speedMult: 1.5,
      newCombo: 'abyssal_oblivion_strike',
      auraColor: 0x9933ff
    },
    introDialogue: 'We conquered death millenia ago. What can a fragment of our past achieve against eternity?',
    defeatDialogue: 'Perhaps... death was the mercy we always needed...',
    goldReward: 22000,
    xpReward: 28000,
    dropItems: ['void_reaver', 'solaris_radiance']
  },
  {
    id: 'eternal_king',
    name: 'The Eternal King',
    title: 'Lord of the Deathless, Master of the Infinity Blade',
    level: 10,
    maxHp: 110000,
    attackPower: 650,
    defense: 520,
    breakThreshold: 2400,
    phases: 3, // 3 Distinct Combat Phases!
    arena: 'kings_end',
    modelType: 'eternal_king',
    scale: 1.0, // Human-sized Titan (1x) — EXACT PLAYER SIZE: A lightning-fast duel of equals!
    weaponName: 'The Infinity Blade',
    shieldName: 'Aegis of the Eternal',
    colors: {
      armor: 0x08101a,
      trim: 0x55ccff,
      glow: 0x33bbee,
      visor: 0x88eeff
    },
    phase2HpThreshold: 0.66,
    phase2Buffs: {
      attackMult: 1.5,
      speedMult: 1.4,
      newCombo: 'immortal_ascension',
      auraColor: 0x33aaff
    },
    phase3HpThreshold: 0.33,
    phase3Buffs: {
      attackMult: 1.9,
      speedMult: 1.65,
      newCombo: 'infinity_judgment_cataclysm',
      auraColor: 0xffffff
    },
    introDialogue: 'You return at last, warrior of countless cycles. But all cycles break beneath my throne.',
    defeatDialogue: 'The Infinity Blade... in your hands... the cycle... is finally finished...',
    goldReward: 50000,
    xpReward: 50000,
    dropItems: ['infinity_blade', 'apocalypse_cleaver', 'eternal_barrier', 'eternal_monarch_panoply', 'crown_of_the_eternal']
  }
];
