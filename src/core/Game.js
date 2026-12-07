// Master Game Engine: Scene, Combat Coordinator, World Navigation & RPG Systems
import * as THREE from 'three';
import { ModelFactory } from '../graphics/ModelFactory.js';
import { ParticleSystem } from '../graphics/ParticleSystem.js';
import { AudioManager } from './AudioManager.js';
import { SaveManager } from './SaveManager.js';
import { SettingsManager } from './SettingsManager.js';
import { CameraController } from '../camera/CameraController.js';
import { SwipeRecognizer } from '../combat/SwipeRecognizer.js';
import { ComboSystem } from '../combat/ComboSystem.js';
import { EnemyAI } from '../combat/EnemyAI.js';
import { CharacterAnimation } from '../characters/CharacterAnimation.js';
import { UIManager } from '../ui/UIManager.js';

import { WEAPONS } from '../data/weapons.js';
import { SHIELDS } from '../data/shields.js';
import { ARMOR_SETS } from '../data/armor.js';
import { HELMETS } from '../data/helmets.js';
import { ABILITIES } from '../data/abilities.js';
import { BOSSES } from '../data/bosses.js';
import { LEVELS } from '../data/levels.js';

export class Game {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.swipeCanvas = document.getElementById('swipe-canvas');

    // Core Managers
    this.audio = new AudioManager();
    this.save = new SaveManager();
    this.settings = new SettingsManager();

    // Scene & Renderer
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 500);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.35;
    this.container.appendChild(this.renderer.domElement);

    // Systems
    this.modelFactory = new ModelFactory();
    this.particles = new ParticleSystem(this.scene);
    this.cameraController = new CameraController(this.camera);
    this.comboSystem = new ComboSystem();

    // State Variables
    this.currentLevel = null;
    this.currentNodeIndex = 0;
    this.currentCombat = null; // EnemyAI instance
    this.activeArenaMesh = null;
    this.activeChestMesh = null;
    this.activeWaypointMarker = null;

    // Pause State — combat AI and animations freeze when true
    this.paused = false;

    // Player Entity & Stats
    this.playerModel = null;
    this.playerAnim = null;
    this.playerStats = {
      level: 1,
      maxHp: 1000,
      currentHp: 1000,
      attack: 45,
      defense: 25,
      critChance: 0.05,
      isBlocking: false,
      isDodging: false,
      dodgeInvulnTime: 0
    };

    // Enemy Entity
    this.enemyModel = null;
    this.enemyAnim = null;

    // UI Manager
    this.ui = new UIManager(this);

    // Input
    this.swipeRecognizer = new SwipeRecognizer(this.swipeCanvas, (swipe) => this.handlePlayerSwipe(swipe));

    this.clock = new THREE.Clock();
    this.initLighting();
    this.initPlayer();
    this.initWindowListeners();

    // Start in Main Menu
    this.ui.showMainMenu();
    this.animate();
  }

  initLighting() {
    this.ambientLight = new THREE.AmbientLight(0x70859a, 1.8);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xffeedd, 2.2);
    this.dirLight.position.set(10, 18, 12);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 2048;
    this.dirLight.shadow.mapSize.height = 2048;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 60;
    this.dirLight.shadow.camera.left = -15;
    this.dirLight.shadow.camera.right = 15;
    this.dirLight.shadow.camera.top = 15;
    this.dirLight.shadow.camera.bottom = -15;
    this.scene.add(this.dirLight);

    // Opposite fill light to prevent black shadows on characters and scenery
    this.fillLight = new THREE.DirectionalLight(0x8faec7, 1.2);
    this.fillLight.position.set(-12, 14, -10);
    this.scene.add(this.fillLight);
  }

  initPlayer() {
    this.rebuildPlayerModel();
    this.calculatePlayerStats();
  }

  calculatePlayerStats() {
    const data = this.save.getData();
    const p = data.player;

    const weapon = WEAPONS.find(w => w.id === p.equipped.weapon) || WEAPONS[0];
    const shield = SHIELDS.find(s => s.id === p.equipped.shield) || SHIELDS[0];
    const armor = ARMOR_SETS.find(a => a.id === p.equipped.armor) || ARMOR_SETS[0];
    const helmet = HELMETS.find(h => h.id === p.equipped.helmet) || HELMETS[0];

    const baseHp = 800 + (p.level * 80);
    this.playerStats.maxHp = baseHp + (armor.healthBonus || 0) + (helmet.healthBonus || 0);
    this.playerStats.currentHp = this.playerStats.maxHp;

    this.playerStats.attack = (weapon.attack || 25) + (p.level * 4);
    this.playerStats.defense = (armor.defense || 20) + (shield.defense || 15) + (helmet.defense || 10);
    this.playerStats.critChance = (weapon.critChance || 0.05) + (helmet.critBonus || 0);
  }

  rebuildPlayerModel() {
    if (this.playerModel) {
      this.scene.remove(this.playerModel);
    }

    const data = this.save.getData();
    const p = data.player;

    const armor = ARMOR_SETS.find(a => a.id === p.equipped.armor) || ARMOR_SETS[0];
    const helmet = HELMETS.find(h => h.id === p.equipped.helmet) || HELMETS[0];
    const weapon = WEAPONS.find(w => w.id === p.equipped.weapon) || WEAPONS[0];
    const shield = SHIELDS.find(s => s.id === p.equipped.shield) || SHIELDS[0];

    // Build articulated model with custom armor visual options
    this.playerModel = this.modelFactory.createCharacterModel({
      armorColor: armor.visual.primaryColor,
      trimColor: armor.visual.trimColor,
      capeColor: armor.visual.capeColor,
      glowColor: armor.visual.glowColor,
      roughness: armor.visual.roughness,
      metalness: armor.visual.metalness,
      helmetType: helmet.visual.type
    });

    // Attach Weapon to weapon mount
    if (this.playerModel.bones.weaponMount) {
      const weaponMesh = this.modelFactory.createWeaponMesh(weapon);
      this.playerModel.bones.weaponMount.add(weaponMesh);
    }

    // Attach Shield to shield mount
    if (this.playerModel.bones.shieldMount && shield) {
      const shieldMesh = this.modelFactory.createShieldMesh(shield);
      this.playerModel.bones.shieldMount.add(shieldMesh);
    }

    this.playerModel.position.set(0, 0, 2);
    if (this.cameraController && this.cameraController.mode === 'inspect') {
      this.playerModel.rotation.y = Math.PI;
    }
    this.scene.add(this.playerModel);
    this.playerAnim = new CharacterAnimation(this.playerModel);
  }

  equipItem(slot, itemId) {
    this.save.equipItem(slot, itemId);
    this.rebuildPlayerModel();
    this.calculatePlayerStats();
  }

  initWindowListeners() {
    // First interaction audio unlock
    const unlockAudio = () => {
      this.audio.ensureContext();
      if (this.cameraController.mode === 'menu') {
        this.audio.playMusic('menu');
      }
    };
    window.addEventListener('click', unlockAudio, { once: true });
    window.addEventListener('keydown', unlockAudio, { once: true });

    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // Interactive rotation of player in Armory
    let isDragging = false;
    let prevMouseX = 0;
    window.addEventListener('mousedown', (e) => {
      if (this.cameraController.mode === 'inspect') {
        isDragging = true;
        prevMouseX = e.clientX;
      }
    });
    window.addEventListener('mousemove', (e) => {
      if (isDragging && this.playerModel && this.cameraController.mode === 'inspect') {
        const deltaX = e.clientX - prevMouseX;
        this.playerModel.rotation.y += deltaX * 0.015;
        prevMouseX = e.clientX;
      }
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
  }

  // --- LEVEL MANAGEMENT & WORLD NAVIGATION ---
  loadLevel(levelId) {
    const levelData = LEVELS.find(l => l.id === levelId) || LEVELS[0];
    this.currentLevel = levelData;
    this.currentNodeIndex = 0;

    // Setup Environment & Lighting with high clarity
    const env = levelData.environment;
    this.scene.background = new THREE.Color(env.skyColor);
    this.scene.fog = new THREE.Fog(env.fogColor, env.fogNear || 25, env.fogFar || 95);
    this.ambientLight.color.setHex(env.ambientColor);
    this.ambientLight.intensity = env.ambientIntensity || 2.0;
    this.dirLight.color.setHex(env.sunColor);
    this.dirLight.intensity = env.sunIntensity || 2.2;
    if (this.fillLight) {
      this.fillLight.color.setHex(env.horizonColor || 0x8faec7);
      this.fillLight.intensity = 1.1;
    }

    // Clear old arena & markers
    if (this.activeArenaMesh) this.scene.remove(this.activeArenaMesh);
    if (this.activeChestMesh) this.scene.remove(this.activeChestMesh);
    if (this.activeWaypointMarker) this.scene.remove(this.activeWaypointMarker);
    if (this.enemyModel) this.scene.remove(this.enemyModel);

    this.activeArenaMesh = this.modelFactory.createEnvironmentScene(env);
    this.scene.add(this.activeArenaMesh);

    // Position Player and Camera at Node 0
    const node = levelData.nodes[0];
    this.playerModel.position.set(node.playerPos[0], node.playerPos[1], node.playerPos[2]);
    this.playerModel.rotation.y = 0;
    this.cameraController.setTarget(node.cameraPos, node.cameraLook, 1.2);
    this.cameraController.setMode('world');

    this.spawnWaypointMarker(node);
    this.ui.showWorldNavigation(node.prompt || `Advance through ${levelData.name}`);
    // World navigation is NOT combat — pause AI but keep ambient music
    this.paused = true;
    this.audio.playMusic('menu');
  }

  spawnWaypointMarker(node) {
    if (this.activeWaypointMarker) this.scene.remove(this.activeWaypointMarker);
    this.activeWaypointMarker = this.modelFactory.createWaypointMarker();
    this.activeWaypointMarker.position.set(0, 0.05, node.playerPos[2] - 3.5);
    this.scene.add(this.activeWaypointMarker);
  }

  advanceToNextNode() {
    if (!this.currentLevel) return;
    this.currentNodeIndex++;

    if (this.currentNodeIndex >= this.currentLevel.nodes.length) {
      // Completed level
      this.ui.showVictoryModal(1000, 2000, null);
      return;
    }

    const node = this.currentLevel.nodes[this.currentNodeIndex];

    // Travel rail animation
    this.cameraController.setTarget(node.cameraPos, node.cameraLook, 1.4);
    this.playerAnim.playAction('run', 1.4);

    setTimeout(() => {
      this.playerModel.position.set(node.playerPos[0], node.playerPos[1], node.playerPos[2]);
      this.handleNodeArrival(node);
    }, 1400);
  }

  handleNodeArrival(node) {
    if (node.type === 'vista') {
      this.spawnWaypointMarker(node);
      this.ui.showWorldNavigation(node.prompt);
      this.paused = true;
      this.audio.playMusic('menu');

    } else if (node.type === 'chest') {
      // Spawn Treasure Chest
      if (this.activeChestMesh) this.scene.remove(this.activeChestMesh);
      this.activeChestMesh = this.modelFactory.createTreasureChest();
      this.activeChestMesh.position.set(node.chestPos[0], node.chestPos[1], node.chestPos[2]);
      this.scene.add(this.activeChestMesh);

      // Open Chest sequence
      setTimeout(() => {
        // Animate lid open
        let openTime = 0;
        const openInterval = setInterval(() => {
          openTime += 0.05;
          if (this.activeChestMesh && this.activeChestMesh.lidGroup) {
            this.activeChestMesh.lidGroup.rotation.x = -Math.PI * 0.65 * Math.min(1.0, openTime);
          }
          if (openTime >= 1.0) {
            clearInterval(openInterval);
            this.particles.createGoldShower(this.activeChestMesh.position, 40);
            const rewardItem = WEAPONS.find(w => w.id === node.itemReward) || 
                               ARMOR_SETS.find(a => a.id === node.itemReward) || 
                               HELMETS.find(h => h.id === node.itemReward) || null;
            if (rewardItem) {
              this.save.unlockItem(rewardItem.id);
            }
            this.save.addGold(node.goldReward || 250);
            this.ui.showChestModal(node.goldReward || 250, rewardItem);
          }
        }, 30);
      }, 500);

    } else if (node.type === 'combat_minion') {
      this.startCombat({
        name: node.minion.name,
        maxHp: node.minion.hp,
        attackPower: node.minion.attack,
        defense: node.minion.defense,
        breakThreshold: 80,
        phases: 1,
        goldReward: node.minion.gold,
        xpReward: node.minion.xp,
        modelType: node.minion.modelType || 'warden',
        scale: node.minion.scale || 1.0,
        colors: { armor: 0x44444a, trim: 0x777780, glow: 0x2288cc }
      }, false, node);

    } else if (node.type === 'boss') {
      const bossData = BOSSES.find(b => b.id === node.bossId) || BOSSES[0];
      this.startCombat(bossData, true, node);
    }
  }

  onChestClaimed() {
    const node = this.currentLevel.nodes[this.currentNodeIndex];
    this.spawnWaypointMarker(node);
    this.ui.showWorldNavigation(node.prompt || 'Advance to Next Destination');
  }

  onVictoryClaimed() {
    this.save.completeLevel(this.currentLevel?.number || 1, this.currentCombat?.data?.id);
    this.paused = true;
    this.audio.playMusic('menu');

    // Fully tear down combat and level state so player is back in Sanctum
    if (this.enemyModel) {
      this.scene.remove(this.enemyModel);
      this.enemyModel = null;
    }
    if (this.activeArenaMesh) {
      this.scene.remove(this.activeArenaMesh);
      this.activeArenaMesh = null;
    }
    if (this.activeWaypointMarker) {
      this.scene.remove(this.activeWaypointMarker);
      this.activeWaypointMarker = null;
    }
    if (this.activeChestMesh) {
      this.scene.remove(this.activeChestMesh);
      this.activeChestMesh = null;
    }

    const completedLvlNum = this.currentLevel?.number;
    this.currentCombat = null;
    this.currentLevel = null;

    // Reset player position and rotation for menu / armory inspection
    if (this.playerModel) {
      this.playerModel.position.set(0, 0, 2);
      this.playerModel.rotation.set(0, 0, 0);
    }

    if (completedLvlNum === 10) {
      alert('CONGRATULATIONS! You have defeated The Eternal King and reclaimed the Infinity Blade! New Game+ is now unlocked in the Sanctum Armory!');
      this.save.startNewGamePlus();
    }

    // Returning to campaign selection: pressing BACK will now cleanly return to Main Menu
    this.ui.previousScreen = 'menu';
    this.ui.showCampaignScreen();
  }

  // --- COMBAT SYSTEM COORDINATOR ---
  startCombat(combatantData, isBoss = true, node = null) {
    if (this.enemyModel) this.scene.remove(this.enemyModel);

    // Spawn 3D Enemy Model with matching boss visual specifications
    this.enemyModel = this.modelFactory.createCharacterModel({
      armorColor: combatantData.colors?.armor || 0x333333,
      trimColor: combatantData.colors?.trim || 0x888888,
      capeColor: combatantData.colors?.armor || 0x222222,
      glowColor: combatantData.colors?.glow || 0xff4400,
      helmetType: combatantData.modelType === 'executioner' ? 'spiked_mask' : 
                 (combatantData.modelType === 'beast' ? 'horned' : 
                 (combatantData.modelType === 'ashveil' ? 'coronet' : 
                 (combatantData.modelType === 'sentinel' ? 'sun_mask' : 
                 (combatantData.modelType === 'storm_tyrant' ? 'winged_casque' : 
                 (combatantData.modelType === 'eternal_king' ? 'eternal_crown' : 'greathelm')))))
    });

    const scale = combatantData.scale || 1.15;
    this.enemyModel.scale.set(scale, scale, scale);

    // Weapon for enemy
    const weaponData = WEAPONS.find(w => w.name === combatantData.weaponName) || WEAPONS[2];
    const enemyWeapon = this.modelFactory.createWeaponMesh(weaponData);
    if (this.enemyModel.bones.weaponMount) {
      this.enemyModel.bones.weaponMount.add(enemyWeapon);
    }

    // Shield for enemy if specified
    if (combatantData.shieldName) {
      const shieldData = SHIELDS.find(s => s.name === combatantData.shieldName) || SHIELDS[1];
      const enemyShield = this.modelFactory.createShieldMesh(shieldData);
      if (this.enemyModel.bones.shieldMount) {
        this.enemyModel.bones.shieldMount.add(enemyShield);
      }
    }

    const enemyZ = node ? node.enemyPos[2] : -2.8;
    this.enemyModel.position.set(0, 0, enemyZ);
    this.enemyModel.rotation.y = Math.PI; // Face the player!
    this.playerModel.rotation.set(0, 0, 0); // Face the enemy!
    this.scene.add(this.enemyModel);

    this.enemyAnim = new CharacterAnimation(this.enemyModel);

    // Instantiate Enemy AI State Machine
    this.currentCombat = new EnemyAI(combatantData);

    // Wire callbacks
    this.currentCombat.onStateChange = (state, attack) => {
      if (state === 'windup' && attack) {
        // Distinguish counter-attacks with a faster animation
        const speed = attack.isCounter ? 0.65 : 0.9;
        if (attack.type === 'left_strike')     this.enemyAnim.playAction('slash_left_to_right', speed);
        else if (attack.type === 'right_strike')    this.enemyAnim.playAction('slash_right_to_left', speed);
        else if (attack.type === 'overhead_strike') this.enemyAnim.playAction('slash_high_to_low', speed);
        else if (attack.type === 'thrust_strike')   this.enemyAnim.playAction('slash_low_to_high', speed);
      } else if (state === 'parry_window') {
        this.particles.createHitFlash(this.enemyModel.position.clone().add(new THREE.Vector3(0, 1.8, 0.5)), 0.6, 0xffff44);
      } else if (state === 'blocking') {
        this.enemyAnim.playAction('parry_deflect', 0.3);
      } else if (state === 'dodge') {
        this.enemyAnim.playAction('dodge_right', 0.4);
      } else if (state === 'perfect_parry') {
        this.enemyAnim.playAction('parry_deflect', 0.5);
      } else if (state === 'stagger') {
        this.enemyAnim.setLoop('stagger');
        this.ui.triggerCombatAlert('STAGGER BREAK!', 'break');
        this.audio.playHit(true);
      } else if (state === 'dead') {
        this.enemyAnim.playAction('defeat', 2.0);
      }
    };

    this.currentCombat.onAttackHit = (attack) => {
      this.handleEnemyStrikeLands(attack);
    };

    this.currentCombat.onParried = () => {
      this.handleSuccessfulParry();
    };

    this.currentCombat.onPhaseChange = (phase) => {
      this.ui.triggerCombatAlert(`PHASE ${phase}!`, 'combo');
      this.cameraController.triggerShake(0.65);
      this.particles.createSparkBurst(this.enemyModel.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 50, 0x00d4ff);
      this.ui.showCombatHUD(combatantData.name, this.currentCombat.currentHp, this.currentCombat.maxHp, isBoss, phase);
    };

    this.currentCombat.onDefeated = () => {
      this.audio.playVictory();
      this.cameraController.triggerHitStop(0.15);
      this.cameraController.triggerShake(0.5);

      const gold = combatantData.goldReward || 500;
      const xp = combatantData.xpReward || 800;
      this.save.addGold(gold);
      this.save.addXP(xp);

      let droppedItem = null;
      if (combatantData.dropItems && combatantData.dropItems.length > 0) {
        const dropId = combatantData.dropItems[0];
        droppedItem = WEAPONS.find(w => w.id === dropId) || ARMOR_SETS.find(a => a.id === dropId) || null;
        if (droppedItem) this.save.unlockItem(droppedItem.id);
      }

      setTimeout(() => {
        this.ui.showVictoryModal(gold, xp, droppedItem);
      }, 1800);
    };

    // Boss raised shield — small camera nudge
    this.currentCombat.onBossBlocked = () => {
      this.cameraController.triggerShake(0.10);
    };

    // Boss dodge — flash a "EVADED!" alert so player knows
    this.currentCombat.onBossDodged = () => {
      const dashPos = this.enemyModel.position.clone().add(new THREE.Vector3(0.8, 1.0, 0));
      this.particles.createSparkBurst(dashPos, 12, 0xaaffee);
      this.ui.triggerCombatAlert('EVADED!', 'parry');
    };

    // Boss perfect-parried player — brief stagger
    this.currentCombat.onPlayerStaggered = () => {
      this.playerAnim.playAction('hit_react', 0.6);
      this.audio.playHit(false);
      this.cameraController.triggerShake(0.5);
      this.cameraController.triggerHitStop(0.08);
      const hitPos = this.playerModel.position.clone().add(new THREE.Vector3(0, 1.4, -0.3));
      this.particles.createHitFlash(hitPos, 1.0, 0xaaddff);
      this.ui.triggerCombatAlert('PERFECT PARRY!', 'parry');
    };

    // Camera: lower down, shifted right, adaptive framing for enemy size
    this.cameraController.setMode('combat', {
      enemyScale: scale,
      playerPos: this.playerModel.position,
      enemyPos: this.enemyModel.position
    });
    this.ui.showCombatHUD(combatantData.name, this.currentCombat.currentHp, this.currentCombat.maxHp, isBoss, 1);
    // Unpause — combat AI is now active
    this.paused = false;
    this.audio.playMusic('combat');
  }

  // --- PLAYER ACTIONS (SWIPES, DODGES, BLOCKS, MAGIC) ---
  handlePlayerSwipe(swipe) {
    if (!this.currentCombat || this.currentCombat.state === 'dead') return;

    // Trigger Player Swing Animation
    this.playerAnim.playAction(`slash_${swipe.direction}`, 0.38);
    this.audio.playSwoosh(swipe.direction);

    // Check if Enemy is in Parry Window and Player Swiped the Counter Direction
    if (this.currentCombat.state === 'parry_window') {
      const requiredCounter = this.currentCombat.currentAttack?.counterSwipe;
      if (swipe.direction === requiredCounter) {
        // PERFECT PARRY SUCCESS!
        this.currentCombat.handleParried();
        return;
      }
    }

    // Register attack with Combo System
    const comboResult = this.comboSystem.registerAttack(swipe.direction);

    // Calculate raw damage
    let damage = this.playerStats.attack * comboResult.damageMultiplier;
    const isCrit = Math.random() < (this.playerStats.critChance + comboResult.criticalRateBonus);
    if (isCrit) damage *= 2.0;

    // --- BLOCKING / DODGE CHECK — boss may block, dodge, or absorb this hit ---
    const blockResult = this.currentCombat.tryBlock(damage);
    const { blocked, dodged, actualDamage: actualDmg } = blockResult;

    const enemyScale = this.currentCombat.data?.scale || 1.15;
    const hitHeight = 1.35 * Math.min(2.2, enemyScale);

    if (dodged) {
      // Boss side-stepped — no damage, dodge FX handled via onBossDodged callback
      // (audio swoosh miss)
      this.audio.playSwoosh('miss');
    } else if (blocked) {
      // Boss blocked — silver spark + BLOCKED! alert
      const blockPos = this.enemyModel.position.clone().add(new THREE.Vector3(0, hitHeight, 0.3));
      this.particles.createSparkBurst(blockPos, 20, 0xccddff);
      this.particles.createHitFlash(blockPos, 0.6, 0xaaccff);
      this.audio.playBlock();
      this.cameraController.triggerShake(0.12);
      this.ui.triggerCombatAlert('BLOCKED!', 'block');
    } else {
      // Hit connected — apply break damage and standard FX
      this.currentCombat.damageBreak(comboResult.breakDamage);
      this.audio.playHit(isCrit);
      const hitPos = this.enemyModel.position.clone().add(new THREE.Vector3(0, hitHeight, 0.4));
      this.particles.createSparkBurst(hitPos, isCrit ? 35 : 18, isCrit ? 0xff4422 : 0xffe680);
      this.particles.createHitFlash(hitPos, isCrit ? 1.4 : 0.9);
      if (isCrit) {
        this.cameraController.triggerShake(0.35);
        this.cameraController.triggerHitStop(0.06);
      }
    }

    // Update Combat UI
    this.ui.updateEnemyHp(this.currentCombat.currentHp, this.currentCombat.maxHp);
    this.ui.updateBossBreak(this.currentCombat.currentBreak / this.currentCombat.maxBreak);

    if (!blocked && !dodged && comboResult.isCombo) {
      this.ui.triggerCombatAlert(`${comboResult.comboName.toUpperCase()}!`, 'combo');
    }
  }

  handleSuccessfulParry() {
    this.playerAnim.playAction('parry_deflect', 0.45);
    this.audio.playParry();
    this.cameraController.triggerHitStop(0.1);
    this.cameraController.triggerShake(0.45);

    const parryPos = new THREE.Vector3(0, 1.6, 0.8);
    this.particles.createSparkBurst(parryPos, 45, 0x55ccff);
    this.particles.createHitFlash(parryPos, 1.8, 0x00d4ff);

    this.ui.triggerCombatAlert('PERFECT PARRY!', 'parry');
    this.ui.updateBossBreak(this.currentCombat.currentBreak / this.currentCombat.maxBreak);
  }

  handleEnemyStrikeLands(attack) {
    if (!attack || !this.currentCombat || this.currentCombat.state === 'dead') return;

    if (this.playerStats.isDodging && performance.now() < this.playerStats.dodgeInvulnTime) {
      // Successfully dodged
      this.audio.playDodge();
      this.ui.triggerCombatAlert('DODGED!', 'parry');
      return;
    }

    if (this.playerStats.isBlocking) {
      // Shield block absorbs heavy damage
      const absorbed = attack.damage * 0.25; // 75% mitigation
      this.playerStats.currentHp = Math.max(0, this.playerStats.currentHp - absorbed);
      this.audio.playBlock();
      this.particles.createSparkBurst(this.playerModel.position.clone().add(new THREE.Vector3(-0.2, 1.2, -0.4)), 20, 0xcccccc);
      this.cameraController.triggerShake(0.2);
      this.ui.updatePlayerHp(this.playerStats.currentHp, this.playerStats.maxHp);
      return;
    }

    // Direct Hit
    const dmg = Math.max(10, attack.damage - this.playerStats.defense * 0.4);
    this.playerStats.currentHp = Math.max(0, this.playerStats.currentHp - dmg);
    this.playerAnim.playAction('hit_react', 0.35);
    this.audio.playHit(true);
    this.cameraController.triggerShake(0.5);
    this.cameraController.triggerHitStop(0.06);

    const hitPos = this.playerModel.position.clone().add(new THREE.Vector3(0, 1.4, -0.3));
    this.particles.createHitFlash(hitPos, 1.4, 0xff2222);

    this.ui.updatePlayerHp(this.playerStats.currentHp, this.playerStats.maxHp);

    if (this.playerStats.currentHp <= 0) {
      this.handlePlayerDefeated();
    }
  }

  playerDodge(direction) {
    if (this.playerStats.isDodging) return;
    this.playerStats.isDodging = true;
    this.playerStats.dodgeInvulnTime = performance.now() + 450; // 450ms invulnerability

    this.playerAnim.playAction(`dodge_${direction}`, 0.45);
    this.audio.playDodge();

    setTimeout(() => {
      this.playerStats.isDodging = false;
    }, 450);
  }

  setPlayerBlocking(isBlocking) {
    this.playerStats.isBlocking = isBlocking;
    const btn = document.getElementById('btn-block');
    if (isBlocking) {
      this.playerAnim.setLoop('block');
      btn?.classList.add('active-block');
    } else {
      this.playerAnim.setLoop('idle');
      btn?.classList.remove('active-block');
    }
  }

  activateSuperAbility() {
    if (!this.currentCombat || this.currentCombat.state === 'dead') return;

    const data = this.save.getData();
    const abilityId = data.player.equipped.ability || 'inferno';
    const ability = ABILITIES.find(a => a.id === abilityId) || ABILITIES[0];

    this.audio.playMagic(abilityId);
    this.cameraController.triggerShake(0.5);
    this.cameraController.triggerHitStop(0.08);

    const enemyScale = this.currentCombat.data?.scale || 1.15;
    const targetPos = this.enemyModel.position.clone().add(new THREE.Vector3(0, 1.35 * Math.min(2.2, enemyScale), 0));
    this.particles.createMagicEffect(abilityId, targetPos);

    if (ability.healAmount) {
      const heal = Math.floor(this.playerStats.maxHp * 0.45);
      this.playerStats.currentHp = Math.min(this.playerStats.maxHp, this.playerStats.currentHp + heal);
      this.ui.updatePlayerHp(this.playerStats.currentHp, this.playerStats.maxHp);
    }

    if (ability.damage) {
      // Magic scales with player attack & weapon for real burst impact against high boss HP
      const baseDmg = ability.damage * 4.5;
      const spellDmg = Math.floor(baseDmg * (1 + (this.playerStats.attack / 50)));
      this.currentCombat.takeDamage(spellDmg);

      // Massive break bar damage to crack boss guard
      const breakDmg = ability.staggerInstant ? this.currentCombat.maxBreak : (ability.breakDamage || 240);
      this.currentCombat.damageBreak(breakDmg);

      this.ui.updateEnemyHp(this.currentCombat.currentHp, this.currentCombat.maxHp);
      this.ui.updateBossBreak(this.currentCombat.currentBreak / this.currentCombat.maxBreak);
    }

    // Frostbind slow effect
    if (ability.slowFactor && this.currentCombat) {
      const origSpeed = this.currentCombat.attackSpeedMult;
      this.currentCombat.attackSpeedMult *= ability.slowFactor;
      setTimeout(() => {
        if (this.currentCombat && this.currentCombat.state !== 'dead') {
          this.currentCombat.attackSpeedMult = origSpeed;
        }
      }, (ability.duration || 4.0) * 1000);
    }

    this.ui.triggerCombatAlert(`${ability.name.toUpperCase()}!`, 'combo');
  }

  handlePlayerDefeated() {
    this.paused = true;
    this.audio.playDefeat();
    this.playerAnim.playAction('defeat', 2.0);
    setTimeout(() => {
      alert('FALLEN IN BATTLE! You have been returned to the Sanctum.');
      this.playerStats.currentHp = this.playerStats.maxHp;
      this.ui.showMainMenu();
      this.audio.playMusic('menu');
    }, 2000);
  }

  // --- PAUSE / RESUME ---
  pause() {
    this.paused = true;
    this.audio.stopMusic();
  }

  resume() {
    this.paused = false;
  }

  pauseForMenu(musicType = 'menu') {
    this.paused = true;
    this.audio.playMusic(musicType);
  }

  resumeForCombat() {
    this.paused = false;
    this.audio.playMusic('combat');
  }

  // --- MAIN ANIMATION & RENDER LOOP ---
  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = Math.min(0.05, this.clock.getDelta());

    // Update Camera
    const isPausedInHitStop = this.cameraController.update(delta);
    if (isPausedInHitStop) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    // Always update particles (visual only, fine to run in menus)
    this.particles.update(delta);

    // Waypoint Ring Bobbing (visual only)
    if (this.activeWaypointMarker) {
      const t = performance.now() * 0.003;
      if (this.activeWaypointMarker.diamond) {
        this.activeWaypointMarker.diamond.rotation.y += delta * 1.5;
        this.activeWaypointMarker.diamond.position.y = 0.55 + Math.sin(t) * 0.12;
      }
    }

    // Skip combat AI and character animations while paused (menus, transitions, etc.)
    if (!this.paused) {
      if (this.playerAnim) this.playerAnim.update(delta);
      if (this.enemyAnim) this.enemyAnim.update(delta);

      // Update Enemy Combat AI
      if (this.currentCombat) {
        this.currentCombat.update(delta);
      }
    }

    this.renderer.render(this.scene, this.camera);
  }
}
