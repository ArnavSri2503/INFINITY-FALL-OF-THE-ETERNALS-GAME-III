# INFINITY: FALL OF THE ETERNALS v2.0
### Complete 3D Action RPG for PC — Inspired by the Infinity Blade Trilogy

![Infinity Blade Homage](https://img.shields.io/badge/Platform-Windows%20PC-blue.svg)
![Graphics](https://img.shields.io/badge/3D-Three.js%20%7C%20WebGL-gold.svg)
![Audio](https://img.shields.io/badge/Audio-Web%20Audio%20API%20Synthesizer-purple.svg)
![Status](https://img.shields.io/badge/Status-Playable%20Campaign-green.svg)

---

## 1. PROJECT VISION

**INFINITY: FALL OF THE ETERNALS** is a faithful PC revival and tribute to the iconic *Infinity Blade* trilogy. Designed from the ground up for high-fidelity desktop browser play, it recreates the original gameplay loop, tactical one-on-one combat, directional mouse-swipe swordplay, timing-based parries and dodges, equipment progression, and dark-fantasy aesthetic.

### Core Features
- **10 Independent Campaign Levels**: From the moss-covered ramparts of the *Ruined Kingdom* to the cosmic battleground of *King's End*.
- **10 Formidable Boss Encounters**: Distinct armor silhouettes, telegraphed attack patterns, and multi-phase battles — culminating in a 3-phase duel against **The Eternal King** wielding the legendary **Infinity Blade**.
- **Responsive Directional Swordplay**: Drag and swipe your mouse in 4 primary directions (Left-to-Right, Right-to-Left, High-to-Low, Low-to-High) with real-time glowing blade trails.
- **Timing-Based Defense**:
  - **Perfect Parries**: Counter enemy attack directions with opposite sword swipes to deflect blows and stagger opponents.
  - **Directional Dodges**: Evade sweeping strikes (Keys `A` / `D` / `S` or on-screen buttons).
  - **Shield Blocks**: Absorb heavy blows with equipped shields (Hold `Spacebar` or center shield button).
- **Procedural 3D Visuals & Articulated Rigs**: Custom PBR materials, layered armor plates, helmets with crests and visors, dynamic cloth capes, and weapon geometries.
- **Autonomous Web Audio API Sound & Orchestral Engine**: Procedural blade clashes, parry chimes, shield thuds, spell bursts, and dynamic background music without external file dependencies.
- **Equipment & Character Progression**: 10 Swords, 5 Heavy Weapons, 5 Shields, 10 Armor Sets, 10 Helmets, and 5 Magic Abilities (Inferno, Frostbind, Stormcall, Aegis, Soul Rend).
- **Persistent Local Progression**: Auto-saves level unlocks, gold, XP, mastery, and New Game+ rebirth cycles.

---

## 2. QUICK START GUIDE

### Prerequisites
- Node.js (v18.0.0 or higher recommended)
- A modern desktop web browser (Chrome, Edge, Firefox, Brave)
- Visual Studio Code (or any preferred terminal)

### Installation & Launch
1. Open the project folder in VS Code or your terminal:
   ```bash
   cd "INFINITY -- FALL OF THE ETERNALS v0.2"
   ```
2. Install project dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL in your browser:
   ```text
   http://localhost:3000
   ```
5. Click anywhere to activate audio and enter the **Campaign Realms**!

---

## 3. COMBAT CONTROLS

| Action | Primary Input | Alternative / Key | Description |
| :--- | :--- | :--- | :--- |
| **Sword Strike** | **Click & Drag Mouse** | Touch Swipe | Swipe across the screen in the direction of your swing. |
| **Perfect Parry** | **Counter Swipe** | Opposite Gesture | Swipe in the counter-direction of the enemy's attack during their forward strike window. |
| **Dodge Left** | On-Screen Left Arrow | **`A`** or **`←`** | Evades right-side enemy attacks with invulnerability frames. |
| **Dodge Right** | On-Screen Right Arrow | **`D`** or **`→`** | Evades left-side enemy attacks. |
| **Dodge Back** | Downward gesture | **`S`** or **`↓`** | Evades forward thrusts and overhead smashes. |
| **Shield Block** | Hold Center Shield Button | **`Spacebar`** | Reduces incoming attack damage by 60%–96%. |
| **Super Magic** | Click Top-Right Magic Orb | **`1`** or **`F`** | Casts equipped spell (Inferno, Frostbind, Stormcall, Aegis, Soul Rend). |
| **Rotate Hero** | Click & Drag Character | Mouse Drag | Inspect your warrior in full 360° in the Sanctum Armory. |

---

## 4. THE 10 CAMPAIGN LEVELS & BOSSES

1. **Level 1: Ruined Kingdom** — *Boss: The Iron Warden*  
   *Ancient ramparts overgrown with ivy. Master fundamental parrying and directional slashes.*
2. **Level 2: Forgotten Fortress** — *Boss: Varkos the Executioner*  
   *Execution chambers and iron gallows. Defend against devastating heavy greataxe strikes.*
3. **Level 3: Beastwood** — *Boss: The Hollow Beast*  
   *Corrupted primordial forest with bioluminescent spores. High-speed multi-claw combinations.*
4. **Level 4: Ashen Cathedral** — *Boss: Lady Ashveil*  
   *Gothic basilica engulfed in holy fire. Fast flame rapier thrusts and delayed magical attacks.*
5. **Level 5: Twin Guardian Citadel** — *Boss: The Twin Sentinels*  
   *Gilded white marble citadels. Coordinated solar scimitar strikes and blinding parry shields.*
6. **Level 6: Colossus Graveyard** — *Boss: The Dread Colossus*  
   *Necropolis of the first titans. Monumental monolithic war pillar swings and ground stomps.*
7. **Level 7: Blood Throne** — *Boss: The Blood Sovereign*  
   *Sanguine imperial palace. Master swordsmanship, feints, and predatory combo flurries.*
8. **Level 8: Stormspire** — *Boss: The Storm Tyrant*  
   *Wind-swept pinnacle surrounded by lightning. Electrified blade slashes and thunderbolts.*
9. **Level 9: Eternal Sanctuary** — *Boss: The Fallen Eternal*  
   *Crystalline void sanctuary outside time. Ethereal void attacks and erratic rhythm shifts.*
10. **Level 10: King's End** — *Boss: The Eternal King (3 Phases)*  
   *The apex of eternity. The ultimate trial across 3 distinct phases against the Deathless King wielding the Infinity Blade!*

---

## 5. RPG PROGRESSION & MASTERIES

- **Sanctum Armory**: Access the equipment menu at any time to inspect your 3D character model, equip discovered weapons, shields, armor, and helmets, and purchase gear with earned gold.
- **Attributes**: Leveling up increases your base Health, Attack Power, Defense, and Critical Chance.
- **Masteries & New Game+**: Completing Level 10 unlocks **New Game+ (Bloodlines / Rebirth)**, allowing you to carry over your equipment while challenging empowered adversaries with increased rewards!

---

## 6. PROJECT ARCHITECTURE

```text
INFINITY -- FALL OF THE ETERNALS v0.2/
├── index.html                   # Master HTML5 entry point & UI overlay layers
├── package.json                 # Project configuration & npm run scripts
├── vite.config.js               # Vite local development server config
├── styles/
│   └── main.css                 # Authentic Infinity Blade UI styling & typography
└── src/
    ├── main.js                  # Game entry point
    ├── core/
    │   ├── Game.js              # Master game loop & subsystem coordinator
    │   ├── AudioManager.js      # Procedural Web Audio API sound & music synth
    │   ├── SaveManager.js       # LocalStorage progression & persistence
    │   └── SettingsManager.js   # Graphics presets (Low to Ultra) & volume controls
    ├── graphics/
    │   ├── ModelFactory.js      # 3D procedural meshes, rigs, textures & environments
    │   └── ParticleSystem.js    # 3D sparks, impact flashes, magic VFX & gold showers
    ├── combat/
    │   ├── SwipeRecognizer.js   # Directional mouse swipe detector & blade trail renderer
    │   ├── ComboSystem.js       # Combo sequences & critical multipliers
    │   └── EnemyAI.js           # Telegraphed windup, parry window, and phase state machine
    ├── characters/
    │   └── CharacterAnimation.js# Procedural bone & cloth cape animation engine
    ├── camera/
    │   └── CameraController.js  # Cinematic rail interpolation, hit-stop, & camera shake
    ├── ui/
    │   └── UIManager.js         # HUD, Equipment screen, and Campaign realm navigation
    └── data/
        ├── weapons.js           # 10 Swords & 5 Heavy Weapons
        ├── shields.js           # 5 Shields
        ├── armor.js             # 10 Armor Sets
        ├── helmets.js           # 10 Helmets
        ├── abilities.js         # 5 Magical Abilities
        ├── bosses.js            # 10 Major Bosses
        └── levels.js            # 10 Campaign Levels
```

---

## 7. VERIFICATION & TESTING

To test the project:
1. Verify build integrity:
   ```bash
   npm run build
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Test swipe detection, dodge/block mechanics, boss phase transitions, equipment changes in the 3D viewer, and save persistence across browser refreshes.
