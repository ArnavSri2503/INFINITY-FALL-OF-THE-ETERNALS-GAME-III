// Campaign Levels Database: 10 Levels
export const LEVELS = [
  {
    id: 'ruined_kingdom',
    number: 1,
    name: 'Ruined Kingdom',
    subtitle: 'The Fallen Outer Bastion',
    recommendedLevel: 1,
    bossId: 'iron_warden',
    description: 'An ancient kingdom lies in ruins. Awaken within its moss-covered fortress walls and face the last surviving Iron Warden.',
    environment: {
      theme: 'ruins',
      skyColor: 0x5a7288,
      horizonColor: 0x9cb0c4,
      fogColor: 0x6e8499,
      fogNear: 28,
      fogFar: 110,
      ambientColor: 0x889bb0,
      sunColor: 0xfff6e6,
      sunIntensity: 2.2,
      groundColor: 0x566656,
      wallColor: 0x76808c,
      pillars: true,
      foliage: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'The Awakening Courtyard',
        type: 'vista',
        cameraPos: [0, 2.5, 9],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 5],
        prompt: 'Venture forth into the Shattered Citadel',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'Collapsed Gatehouse',
        type: 'combat_minion',
        minion: {
          name: 'Ruined Sentry',
          hp: 1500,
          attack: 35,
          defense: 25,
          modelType: 'warden',
          scale: 1.05,
          gold: 150,
          xp: 250
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        prompt: 'Search the Sentry Armory',
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Ancestral Vault Alcove',
        type: 'chest',
        goldReward: 250,
        itemReward: 'silver_vanguard',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Approach the Grand Sanctum Gate',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'Grand Warden Arena',
        type: 'boss',
        bossId: 'iron_warden',
        cameraPos: [0, 2.4, 6.2],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.2],
        enemyPos: [0, 0, -3.2]
      }
    ]
  },
  {
    id: 'forgotten_fortress',
    number: 2,
    name: 'Forgotten Fortress',
    subtitle: 'The Execution Bastion',
    recommendedLevel: 3,
    bossId: 'varkos',
    description: 'A colossal military redoubt containing ancient torture chambers, iron gallows, and blood-soaked execution arenas.',
    environment: {
      theme: 'fortress',
      skyColor: 0x4e3e38,
      horizonColor: 0x856152,
      fogColor: 0x5f493d,
      fogNear: 25,
      fogFar: 105,
      ambientColor: 0x8e6856,
      sunColor: 0xffaa6e,
      sunIntensity: 2.2,
      groundColor: 0x4f433c,
      wallColor: 0x6d5d51,
      chains: true,
      braziers: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Iron Portcullis',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Advance onto the Gallows Causeway',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Gallows Causeway',
        type: 'combat_minion',
        minion: {
          name: 'Fortress Enforcer',
          hp: 2800,
          attack: 55,
          defense: 45,
          modelType: 'executioner',
          scale: 1.15,
          gold: 300,
          xp: 500
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Torturer’s Cache',
        type: 'chest',
        goldReward: 500,
        itemReward: 'executioner_iron_mask',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Ascend to the Execution Platform',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Execution Platform',
        type: 'boss',
        bossId: 'varkos',
        cameraPos: [0, 2.5, 6.5],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.4],
        enemyPos: [0, 0, -3.4]
      }
    ]
  },
  {
    id: 'beastwood',
    number: 3,
    name: 'Beastwood',
    subtitle: 'The Corrupted Primordial Grove',
    recommendedLevel: 5,
    bossId: 'hollow_beast',
    description: 'An overgrown primeval forest shrouded in bioluminescent mist, where mutant creatures stalk the shadows.',
    environment: {
      theme: 'forest',
      skyColor: 0x244d38,
      horizonColor: 0x437a5b,
      fogColor: 0x2b543e,
      fogNear: 24,
      fogFar: 100,
      ambientColor: 0x558066,
      sunColor: 0xaaffcc,
      sunIntensity: 2.0,
      groundColor: 0x3d5441,
      wallColor: 0x49634e,
      trees: true,
      spores: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Twisted Canopy Ridge',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Descend into the Hollow Clearing',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Hollow Clearing',
        type: 'combat_minion',
        minion: {
          name: 'Woodland Predator',
          hp: 4400,
          attack: 85,
          defense: 70,
          modelType: 'beast',
          scale: 1.15,
          gold: 550,
          xp: 850
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Petrified Shaman Shrine',
        type: 'chest',
        goldReward: 850,
        itemReward: 'beastwood_pelt',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Confront the Beast in its Den',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Brood Nest',
        type: 'boss',
        bossId: 'hollow_beast',
        cameraPos: [0, 2.4, 6.2],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.2],
        enemyPos: [0, 0, -3.2]
      }
    ]
  },
  {
    id: 'ashen_cathedral',
    number: 4,
    name: 'Ashen Cathedral',
    subtitle: 'The Basilica of Consecrated Flames',
    recommendedLevel: 8,
    bossId: 'lady_ashveil',
    description: 'A soaring gothic cathedral burning with inextinguishable holy flame. Ash drifts like snow beneath ribbed vaults.',
    environment: {
      theme: 'cathedral',
      skyColor: 0x54261e,
      horizonColor: 0x9e4432,
      fogColor: 0x662f26,
      fogNear: 25,
      fogFar: 110,
      ambientColor: 0x9e4428,
      sunColor: 0xff9955,
      sunIntensity: 2.3,
      groundColor: 0x4f3a3a,
      wallColor: 0x634949,
      stainedGlass: true,
      firePillars: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Nave of Embers',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Advance toward the Consecrated Chancel',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Consecrated Chancel',
        type: 'combat_minion',
        minion: {
          name: 'Ashveil Templar',
          hp: 6800,
          attack: 120,
          defense: 100,
          modelType: 'ashveil',
          scale: 1.10,
          gold: 850,
          xp: 1400
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Altar of Holy Cinders',
        type: 'chest',
        goldReward: 1200,
        itemReward: 'ashen_rapier',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Challenge Lady Ashveil at the High Altar',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The High Burning Altar',
        type: 'boss',
        bossId: 'lady_ashveil',
        cameraPos: [0, 2.5, 6.2],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.2],
        enemyPos: [0, 0, -3.2]
      }
    ]
  },
  {
    id: 'twin_guardian_citadel',
    number: 5,
    name: 'Twin Guardian Citadel',
    subtitle: 'The Sunken Solar Spires',
    recommendedLevel: 11,
    bossId: 'twin_sentinels',
    description: 'An ancient citadel of white marble and gilded bronze overlooking a sea of clouds. Guarded by the immortal sun warriors.',
    environment: {
      theme: 'solar_citadel',
      skyColor: 0x4d6480,
      horizonColor: 0xe0b45c,
      fogColor: 0x8593a3,
      fogNear: 30,
      fogFar: 120,
      ambientColor: 0x7a8a9c,
      sunColor: 0xfff0aa,
      sunIntensity: 2.2,
      groundColor: 0xdfdad0,
      wallColor: 0xf2ece0,
      goldenStatues: true,
      marbleColumns: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Avenue of the Sun',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Cross the Solar Archway',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Solar Archway',
        type: 'combat_minion',
        minion: {
          name: 'Sun Sentinel Vanguard',
          hp: 9800,
          attack: 160,
          defense: 135,
          modelType: 'sentinel',
          scale: 1.15,
          gold: 1300,
          xp: 2200
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Gilded Treasury of Sol',
        type: 'chest',
        goldReward: 1800,
        itemReward: 'sentinel_sun_aegis',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Enter the Twin Sentinels’ Rotunda',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Celestial Rotunda',
        type: 'boss',
        bossId: 'twin_sentinels',
        cameraPos: [0, 2.5, 6.5],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.2],
        enemyPos: [0, 0, -3.2]
      }
    ]
  },
  {
    id: 'colossus_graveyard',
    number: 6,
    name: 'Colossus Graveyard',
    subtitle: 'The Necropolis of the First Titans',
    recommendedLevel: 14,
    bossId: 'dread_colossus',
    description: 'A barren expanse strewn with titanic stone swords, colossal skulls, and the petrified remains of prehistoric giants.',
    environment: {
      theme: 'colossus_ruins',
      skyColor: 0x424a5c,
      horizonColor: 0x6e7b94,
      fogColor: 0x525c70,
      fogNear: 26,
      fogFar: 110,
      ambientColor: 0x76849e,
      sunColor: 0xb4d4f4,
      sunIntensity: 2.2,
      groundColor: 0x4e535e,
      wallColor: 0x666c7a,
      giantBones: true,
      shatteredMonoliths: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Valley of the Shattered Swords',
        type: 'vista',
        cameraPos: [0, 3, 11],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Tread between the Megalithic Remains',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'Megalithic Threshold',
        type: 'combat_minion',
        minion: {
          name: 'Stone Golem Construct',
          hp: 13800,
          attack: 210,
          defense: 180,
          modelType: 'colossus',
          scale: 1.35,
          gold: 2000,
          xp: 3200
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Sarcophagus of the Titan King',
        type: 'chest',
        goldReward: 2500,
        itemReward: 'colossus_slab',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Awaken the Dread Colossus',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Titan’s Tomb',
        type: 'boss',
        bossId: 'dread_colossus',
        cameraPos: [0, 3.0, 8.0],
        cameraLook: [0, 2.5, 0],
        playerPos: [0, 0, 3.8],
        enemyPos: [0, 0, -3.8]
      }
    ]
  },
  {
    id: 'blood_throne',
    number: 7,
    name: 'Blood Throne',
    subtitle: 'The Sanguine Royal Court',
    recommendedLevel: 18,
    bossId: 'blood_sovereign',
    description: 'An opulent crimson-veined palace where wine turned to blood and ancient monarchs sustained eternal youth through dark rites.',
    environment: {
      theme: 'blood_palace',
      skyColor: 0x5c1826,
      horizonColor: 0x992437,
      fogColor: 0x701f2f,
      fogNear: 25,
      fogFar: 105,
      ambientColor: 0xa83448,
      sunColor: 0xff6680,
      sunIntensity: 2.3,
      groundColor: 0x57222f,
      wallColor: 0x753442,
      crimsonCarpets: true,
      goldChandelier: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Hall of Ancestral Portraits',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Walk the Velvet Carpet of Judgment',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Sanguine Vestibule',
        type: 'combat_minion',
        minion: {
          name: 'Royal Sanguine Champion',
          hp: 18500,
          attack: 265,
          defense: 220,
          modelType: 'sovereign',
          scale: 1.15,
          gold: 3000,
          xp: 4800
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'The Sovereign’s Reliquary',
        type: 'chest',
        goldReward: 3800,
        itemReward: 'crimson_sovereign',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Confront the Blood Sovereign upon his Throne',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Throne of Sanguine Dominion',
        type: 'boss',
        bossId: 'blood_sovereign',
        cameraPos: [0, 2.5, 6.5],
        cameraLook: [0, 1.8, 0],
        playerPos: [0, 0, 3.2],
        enemyPos: [0, 0, -3.2]
      }
    ]
  },
  {
    id: 'stormspire',
    number: 8,
    name: 'Stormspire',
    subtitle: 'The Pinnacle of Perpetual Tempest',
    recommendedLevel: 22,
    bossId: 'storm_tyrant',
    description: 'A spire piercing the thunderclouds above the continent. Lightning bolts arc continuously across the metallic battlements.',
    environment: {
      theme: 'storm_peak',
      skyColor: 0x243e63,
      horizonColor: 0x4770a3,
      fogColor: 0x33527a,
      fogNear: 26,
      fogFar: 110,
      ambientColor: 0x5c86b5,
      sunColor: 0x99ddff,
      sunIntensity: 2.4,
      groundColor: 0x344863,
      wallColor: 0x50698c,
      lightningRods: true,
      windVFX: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'The Lightning Bridge',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Cross into the Vortex Core',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'Vortex Ramparts',
        type: 'combat_minion',
        minion: {
          name: 'Tempest Warlord',
          hp: 25000,
          attack: 330,
          defense: 275,
          modelType: 'storm_tyrant',
          scale: 1.25,
          gold: 4500,
          xp: 7000
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Storm-Forged Armory Cache',
        type: 'chest',
        goldReward: 5500,
        itemReward: 'stormbringer',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Climb to the Storm Tyrant’s Apex',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Storm Crown Apex',
        type: 'boss',
        bossId: 'storm_tyrant',
        cameraPos: [0, 2.7, 7.5],
        cameraLook: [0, 2.0, 0],
        playerPos: [0, 0, 3.5],
        enemyPos: [0, 0, -3.8]
      }
    ]
  },
  {
    id: 'eternal_sanctuary',
    number: 9,
    name: 'Eternal Sanctuary',
    subtitle: 'The Void Cradle of Immortals',
    recommendedLevel: 26,
    bossId: 'fallen_eternal',
    description: 'An otherworldly realm suspended beyond time and mortal perception. Iridescent crystal towers float over an endless void.',
    environment: {
      theme: 'void_sanctuary',
      skyColor: 0x3d1d61,
      horizonColor: 0x6932a3,
      fogColor: 0x4f267a,
      fogNear: 26,
      fogFar: 110,
      ambientColor: 0x8b48cf,
      sunColor: 0xd49eff,
      sunIntensity: 2.3,
      groundColor: 0x3f2a59,
      wallColor: 0x604485,
      floatingCrystals: true,
      astralNebula: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'Bridge of Memories',
        type: 'vista',
        cameraPos: [0, 3, 10],
        cameraLook: [0, 2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Traverse the Astral Pathway',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Astral Pathway',
        type: 'combat_minion',
        minion: {
          name: 'Sanctuary Phantom Knight',
          hp: 32000,
          attack: 400,
          defense: 335,
          modelType: 'fallen_eternal',
          scale: 1.35,
          gold: 6500,
          xp: 10000
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'The First Deathless Relic',
        type: 'chest',
        goldReward: 8000,
        itemReward: 'void_reaver',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Challenge the Fallen Eternal',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Infinity Gate',
        type: 'boss',
        bossId: 'fallen_eternal',
        cameraPos: [0, 2.8, 8.5],
        cameraLook: [0, 2.4, 0],
        playerPos: [0, 0, 3.6],
        enemyPos: [0, 0, -4.2]
      }
    ]
  },
  {
    id: 'kings_end',
    number: 10,
    name: "King's End",
    subtitle: 'The Throne of the Infinity Blade',
    recommendedLevel: 30,
    bossId: 'eternal_king',
    description: 'The epicenter of eternity. At the summit of the primordial citadel, the Eternal King awaits with the Infinity Blade to conclude all existence.',
    environment: {
      theme: 'celestial_throne',
      skyColor: 0x223d5c,
      horizonColor: 0x4575a6,
      fogColor: 0x305073,
      fogNear: 28,
      fogFar: 115,
      ambientColor: 0x6291bd,
      sunColor: 0xbbeeef,
      sunIntensity: 2.5,
      groundColor: 0x31465e,
      wallColor: 0x4b6687,
      infinityRunes: true,
      thronePillars: true
    },
    nodes: [
      {
        id: 'node_vista',
        name: 'The Promenade of Cycles',
        type: 'vista',
        cameraPos: [0, 3.2, 11],
        cameraLook: [0, 2.2, 0],
        playerPos: [0, 0, 5],
        prompt: 'Step onto the Final Staircase',
        destinations: ['node_skirmish']
      },
      {
        id: 'node_skirmish',
        name: 'The Final Staircase',
        type: 'combat_minion',
        minion: {
          name: 'Eternal High Praetor',
          hp: 44000,
          attack: 480,
          defense: 400,
          modelType: 'eternal_king',
          scale: 1.25,
          gold: 10000,
          xp: 16000
        },
        cameraPos: [0, 2.2, 5.5],
        cameraLook: [0, 1.6, 0],
        playerPos: [0, 0, 2.8],
        enemyPos: [0, 0, -2.8],
        destinations: ['node_chest']
      },
      {
        id: 'node_chest',
        name: 'Vault of the Ascended Monarchs',
        type: 'chest',
        goldReward: 15000,
        itemReward: 'solaris_radiance',
        cameraPos: [0, 2.0, 4.5],
        cameraLook: [0, 1.2, 0],
        playerPos: [0, 0, 2],
        chestPos: [0, 0, -1.5],
        prompt: 'Ascend to the Throne of the Eternal King',
        destinations: ['node_boss']
      },
      {
        id: 'node_boss',
        name: 'The Throne of Eternity',
        type: 'boss',
        bossId: 'eternal_king',
        cameraPos: [0, 2.6, 7.0],
        cameraLook: [0, 1.9, 0],
        playerPos: [0, 0, 3.4],
        enemyPos: [0, 0, -3.4]
      }
    ]
  }
];
