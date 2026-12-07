// UI Manager: Interfaces, HUD, Modals, Equipment Inspector & Campaign Map
import { WEAPONS } from '../data/weapons.js';
import { SHIELDS } from '../data/shields.js';
import { ARMOR_SETS } from '../data/armor.js';
import { HELMETS } from '../data/helmets.js';
import { ABILITIES } from '../data/abilities.js';
import { LEVELS } from '../data/levels.js';

export class UIManager {
  constructor(game) {
    this.game = game;
    this.currentEquipTab = 'weapons';
    this.previousScreen = 'menu'; // 'menu', 'world', 'combat'
    this.initElements();
    this.bindEvents();
  }

  initElements() {
    this.topBar = document.getElementById('top-status-bar');
    this.playerGoldDisplay = document.getElementById('player-gold-display');
    this.playerLevelDisplay = document.getElementById('player-level-display');

    this.mainMenu = document.getElementById('main-menu');
    this.worldHud = document.getElementById('world-hud');
    this.waypointText = document.getElementById('waypoint-text');
    this.btnAdvance = document.getElementById('btn-advance-node');

    this.combatHud = document.getElementById('combat-hud');
    this.playerHpBar = document.getElementById('player-hp-bar');
    this.playerHpText = document.getElementById('player-hp-text');
    this.bossName = document.getElementById('boss-name');
    this.bossPhaseBadge = document.getElementById('boss-phase-badge');
    this.bossHpBar = document.getElementById('boss-hp-bar');
    this.bossBreakBar = document.getElementById('boss-break-bar');
    this.magicOrb = document.getElementById('magic-orb');
    this.combatAlert = document.getElementById('combat-alert');
    this.combatAlertText = document.getElementById('combat-alert-text');

    this.btnDodgeLeft = document.getElementById('btn-dodge-left');
    this.btnDodgeRight = document.getElementById('btn-dodge-right');
    this.btnBlock = document.getElementById('btn-block');

    this.equipScreen = document.getElementById('equipment-screen');
    this.inventoryGrid = document.getElementById('inventory-grid');
    this.campaignScreen = document.getElementById('campaign-screen');
    this.campaignLevelsGrid = document.getElementById('campaign-levels-grid');

    this.victoryModal = document.getElementById('victory-modal');
    this.victoryGold = document.getElementById('victory-gold');
    this.victoryXp = document.getElementById('victory-xp');
    this.victoryLoot = document.getElementById('victory-loot');

    this.chestModal = document.getElementById('chest-modal');
    this.chestGold = document.getElementById('chest-gold');
    this.chestItem = document.getElementById('chest-item');

    this.settingsModal = document.getElementById('settings-modal');
  }

  bindEvents() {
    // Top Bar toggles
    document.getElementById('btn-equip-toggle')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showEquipmentScreen();
    });
    document.getElementById('btn-campaign-toggle')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showCampaignScreen();
    });
    document.getElementById('btn-settings-toggle')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showSettingsModal();
    });

    // Main menu buttons
    document.getElementById('btn-menu-start')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      const data = this.game.save.getData();
      const unlockedLvl = data.campaign?.unlockedLevel || 1;
      const targetLevel = LEVELS.find(l => l.number === unlockedLvl) || LEVELS[0];
      this.hideMainMenu();
      this.game.loadLevel(targetLevel.id);
    });

    document.getElementById('btn-menu-campaign')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showCampaignScreen();
    });

    document.getElementById('btn-menu-equip')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showEquipmentScreen();
    });

    document.getElementById('btn-menu-settings')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.showSettingsModal();
    });

    // Advance Node
    this.btnAdvance?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.game.advanceToNextNode();
    });

    // Combat Controls
    this.btnDodgeLeft?.addEventListener('click', () => this.game.playerDodge('left'));
    this.btnDodgeRight?.addEventListener('click', () => this.game.playerDodge('right'));

    this.btnBlock?.addEventListener('mousedown', () => this.game.setPlayerBlocking(true));
    window.addEventListener('mouseup', () => this.game.setPlayerBlocking(false));

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.key === 'a' || e.key === 'A' || e.key === 'ArrowLeft') {
        this.game.playerDodge('left');
      } else if (e.key === 'd' || e.key === 'D' || e.key === 'ArrowRight') {
        this.game.playerDodge('right');
      } else if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') {
        this.game.playerDodge('back');
      } else if (e.code === 'Space') {
        this.game.setPlayerBlocking(true);
      } else if (e.key === '1' || e.key === 'f' || e.key === 'F') {
        this.game.activateSuperAbility();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        this.game.setPlayerBlocking(false);
      }
    });

    // Magic Orb
    this.magicOrb?.addEventListener('click', () => {
      this.game.activateSuperAbility();
    });

    // Slot Tabs in Equipment
    document.querySelectorAll('.slot-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.game.audio.playUIClick();
        document.querySelectorAll('.slot-tab').forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.currentEquipTab = e.target.dataset.slot;
        this.renderInventory();
      });
    });

    // Close buttons
    document.getElementById('btn-close-equip')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.hideEquipmentScreen();
    });

    document.getElementById('btn-close-campaign')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.hideCampaignScreen();
    });

    document.getElementById('btn-close-settings')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.settingsModal.style.display = 'none';
    });

    // Victory modal continue
    document.getElementById('btn-victory-continue')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.victoryModal.style.display = 'none';
      this.game.onVictoryClaimed();
    });

    // Chest modal claim
    document.getElementById('btn-chest-claim')?.addEventListener('click', () => {
      this.game.audio.playUIClick();
      this.chestModal.style.display = 'none';
      this.game.onChestClaimed();
    });

    // Settings Presets
    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.game.audio.playUIClick();
        document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.game.settings.applyPreset(e.target.dataset.preset);
      });
    });

    // Audio Sliders
    const sfxSlider = document.getElementById('slider-sfx');
    sfxSlider?.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.game.settings.setVolume('sfx', val);
      this.game.audio.setVolumes(val, this.game.settings.current.musicVolume);
    });

    const musicSlider = document.getElementById('slider-music');
    musicSlider?.addEventListener('input', (e) => {
      const val = parseFloat(e.target.value);
      this.game.settings.setVolume('music', val);
      this.game.audio.setVolumes(this.game.settings.current.sfxVolume, val);
    });
  }

  updateTopBar() {
    const data = this.game.save.getData();
    if (this.playerGoldDisplay) this.playerGoldDisplay.textContent = data.player.gold || 0;
    if (this.playerLevelDisplay) this.playerLevelDisplay.textContent = data.player.level || 1;
  }

  showMainMenu() {
    this.previousScreen = 'menu';
    this.game.paused = true; // freeze AI while in menus
    this.mainMenu.style.display = 'flex';
    this.topBar.style.display = 'none';
    this.worldHud.style.display = 'none';
    this.combatHud.style.display = 'none';
    this.equipScreen.style.display = 'none';
    this.campaignScreen.style.display = 'none';
    if (this.settingsModal) this.settingsModal.style.display = 'none';
    if (this.victoryModal) this.victoryModal.style.display = 'none';
    if (this.chestModal) this.chestModal.style.display = 'none';
    this.game.cameraController.setMode('menu');
    this.game.audio.playMusic('menu');
  }

  hideMainMenu() {
    this.mainMenu.style.display = 'none';
  }

  showWorldNavigation(promptText) {
    this.previousScreen = 'world';
    this.game.paused = true; // freeze combat AI during world navigation
    this.mainMenu.style.display = 'none';
    this.topBar.style.display = 'flex';
    this.worldHud.style.display = 'flex';
    this.combatHud.style.display = 'none';
    this.equipScreen.style.display = 'none';
    this.campaignScreen.style.display = 'none';
    if (this.waypointText) this.waypointText.textContent = promptText;
    this.updateTopBar();
    this.game.audio.playMusic('ambient');
  }

  showCombatHUD(enemyName, enemyHp, maxHp, isBoss = true, phase = 1) {
    this.previousScreen = 'combat';
    this.game.paused = false; // combat AI is live
    this.mainMenu.style.display = 'none';
    this.worldHud.style.display = 'none';
    this.topBar.style.display = 'none';
    this.combatHud.style.display = 'block';

    if (this.bossName) this.bossName.textContent = enemyName.toUpperCase();
    if (this.bossPhaseBadge) this.bossPhaseBadge.textContent = isBoss ? `PHASE ${phase}` : 'MINION';
    this.updateEnemyHp(enemyHp, maxHp);
    this.updateBossBreak(1.0);
    this.updatePlayerHp(this.game.playerStats.currentHp, this.game.playerStats.maxHp);

    const equippedAbility = ABILITIES.find(a => a.id === this.game.save.getData().player.equipped.ability);
    if (this.magicOrb && equippedAbility) {
      this.magicOrb.textContent = equippedAbility.icon;
      this.magicOrb.title = `${equippedAbility.name} (${equippedAbility.description})`;
    }

    this.game.audio.playMusic(isBoss ? 'boss' : 'combat');
  }

  updatePlayerHp(current, max) {
    const pct = Math.max(0, Math.min(100, (current / max) * 100));
    if (this.playerHpBar) this.playerHpBar.style.width = `${pct}%`;
    if (this.playerHpText) this.playerHpText.textContent = `${Math.ceil(current)} / ${max}`;
  }

  updateEnemyHp(current, max) {
    const pct = Math.max(0, Math.min(100, (current / max) * 100));
    if (this.bossHpBar) this.bossHpBar.style.width = `${pct}%`;
  }

  updateBossBreak(pct) {
    if (this.bossBreakBar) this.bossBreakBar.style.width = `${Math.max(0, Math.min(100, pct * 100))}%`;
  }

  triggerCombatAlert(text, type = 'parry') {
    if (!this.combatAlert || !this.combatAlertText) return;
    this.combatAlertText.textContent = text;
    this.combatAlertText.className = `alert-title alert-${type}`;
    this.combatAlert.style.display = 'block';

    clearTimeout(this.alertTimeout);
    this.alertTimeout = setTimeout(() => {
      this.combatAlert.style.display = 'none';
    }, 600);
  }

  showEquipmentScreen() {
    this.mainMenu.style.display = 'none';
    this.worldHud.style.display = 'none';
    this.combatHud.style.display = 'none';
    this.topBar.style.display = 'flex';
    this.equipScreen.style.display = 'block';
    this.updateTopBar();
    this.renderStats();
    this.renderInventory();
    const playerPos = this.game.playerModel ? this.game.playerModel.position : null;
    if (this.game.playerModel) {
      this.game.playerModel.rotation.y = Math.PI; // Face the inspect camera in armory
    }
    this.game.cameraController.setMode('inspect', { playerPos });
  }

  hideEquipmentScreen() {
    this.equipScreen.style.display = 'none';
    if (this.game.playerModel) {
      this.game.playerModel.rotation.y = 0; // Return to forward duel/world stance
    }
    if (this.previousScreen === 'combat' && this.game.currentCombat) {
      this.combatHud.style.display = 'block';
      this.game.cameraController.setMode('combat');
    } else if (this.game.currentLevel) {
      this.worldHud.style.display = 'flex';
      this.game.cameraController.setMode('world');
    } else {
      this.showMainMenu();
    }
  }

  showCampaignScreen() {
    this.mainMenu.style.display = 'none';
    this.worldHud.style.display = 'none';
    this.combatHud.style.display = 'none';
    this.equipScreen.style.display = 'none';
    this.topBar.style.display = 'flex';
    this.campaignScreen.style.display = 'flex';
    this.updateTopBar();
    this.renderCampaignLevels();
  }

  hideCampaignScreen() {
    this.campaignScreen.style.display = 'none';
    if (this.previousScreen === 'combat' && this.game.currentCombat) {
      this.combatHud.style.display = 'block';
      this.game.cameraController.setMode('combat');
    } else if (this.previousScreen === 'world' && this.game.currentLevel) {
      this.worldHud.style.display = 'flex';
      this.game.cameraController.setMode('world');
    } else {
      this.showMainMenu();
    }
  }

  renderStats() {
    const s = this.game.playerStats;
    const data = this.game.save.getData();
    document.getElementById('stat-lvl').textContent = data.player.level;
    document.getElementById('stat-val-hp').textContent = s.maxHp;
    document.getElementById('stat-val-atk').textContent = s.attack;
    document.getElementById('stat-val-def').textContent = s.defense;
    document.getElementById('stat-val-crit').textContent = `${Math.round(s.critChance * 100)}%`;
  }

  renderInventory() {
    if (!this.inventoryGrid) return;
    this.inventoryGrid.innerHTML = '';
    const data = this.game.save.getData();
    const inventory = data.player.inventory || [];
    const equipped = data.player.equipped || {};

    let list = [];
    let slotType = '';

    if (this.currentEquipTab === 'weapons') {
      list = WEAPONS;
      slotType = 'weapon';
    } else if (this.currentEquipTab === 'shields') {
      list = SHIELDS;
      slotType = 'shield';
    } else if (this.currentEquipTab === 'armor') {
      list = ARMOR_SETS;
      slotType = 'armor';
    } else if (this.currentEquipTab === 'helmets') {
      list = HELMETS;
      slotType = 'helmet';
    } else if (this.currentEquipTab === 'abilities') {
      list = ABILITIES;
      slotType = 'ability';
    }

    list.forEach(item => {
      const isUnlocked = slotType === 'ability' 
        ? data.player.abilities?.includes(item.id) 
        : inventory.includes(item.id) || item.price === 0;
      const isEquipped = equipped[slotType] === item.id;

      const card = document.createElement('div');
      card.className = `item-card ${isEquipped ? 'equipped' : ''}`;

      let statSummary = '';
      if (item.attack) statSummary += `⚔️ ATK +${item.attack} `;
      if (item.defense) statSummary += `🛡️ DEF +${item.defense} `;
      if (item.healthBonus) statSummary += `❤️ HP +${item.healthBonus} `;
      if (item.damage) statSummary += `⚡ DMG +${item.damage} `;

      card.innerHTML = `
        <div>
          <div class="item-name">${item.name}</div>
          <div class="item-rarity rarity-${item.rarity || 'common'}">${item.rarity || 'Common'}</div>
          <div class="item-stats-text">${statSummary}</div>
          <div style="font-size: 11px; color: var(--text-secondary); line-height: 1.3;">${item.description}</div>
        </div>
        <div class="item-actions">
          ${isEquipped 
            ? `<button class="ib-button item-btn" style="opacity: 0.6; cursor: default;">EQUIPPED</button>`
            : (isUnlocked 
              ? `<button class="ib-button item-btn btn-equip-action" data-slot="${slotType}" data-id="${item.id}">EQUIP</button>`
              : `<button class="ib-button item-btn btn-buy-action" data-id="${item.id}" data-price="${item.price}">BUY (🪙 ${item.price})</button>`
            )
          }
        </div>
      `;

      card.querySelector('.btn-equip-action')?.addEventListener('click', () => {
        this.game.audio.playUIClick();
        this.game.equipItem(slotType, item.id);
        this.renderStats();
        this.renderInventory();
      });

      card.querySelector('.btn-buy-action')?.addEventListener('click', () => {
        this.game.audio.playUIClick();
        if (data.player.gold >= item.price) {
          this.game.save.addGold(-item.price);
          if (slotType === 'ability') {
            this.game.save.unlockAbility(item.id);
          } else {
            this.game.save.unlockItem(item.id);
          }
          this.game.equipItem(slotType, item.id);
          this.updateTopBar();
          this.renderStats();
          this.renderInventory();
        } else {
          alert('Not enough gold to purchase this item!');
        }
      });

      this.inventoryGrid.appendChild(card);
    });
  }

  renderCampaignLevels() {
    if (!this.campaignLevelsGrid) return;
    this.campaignLevelsGrid.innerHTML = '';
    const data = this.game.save.getData();
    const unlockedLevel = data.campaign.unlockedLevel || 1;

    LEVELS.forEach(lvl => {
      const isUnlocked = lvl.number <= unlockedLevel;
      const isCompleted = data.campaign.completedLevels?.includes(lvl.number);

      const card = document.createElement('div');
      card.className = `level-card ${isUnlocked ? '' : 'locked'}`;

      card.innerHTML = `
        <div>
          <div class="level-num-badge">LEVEL ${lvl.number} ${isCompleted ? '★ COMPLETED' : ''}</div>
          <div class="level-title">${lvl.name}</div>
          <div class="level-boss-info">Boss: ${lvl.bossId.replace('_', ' ').toUpperCase()}</div>
          <div class="level-desc">${lvl.description}</div>
        </div>
        <div>
          <button class="ib-button" style="width: 100%; padding: 8px 0; font-size: 11px;">
            ${isUnlocked ? 'ENTER REALM ➔' : '🔒 LOCKED'}
          </button>
        </div>
      `;

      if (isUnlocked) {
        card.addEventListener('click', () => {
          this.game.audio.playUIClick();
          this.hideCampaignScreen();
          this.game.loadLevel(lvl.id);
        });
      }

      this.campaignLevelsGrid.appendChild(card);
    });
  }

  showVictoryModal(gold, xp, loot) {
    this.victoryGold.textContent = `+${gold}`;
    this.victoryXp.textContent = `+${xp}`;
    this.victoryLoot.textContent = loot ? `Discovered: ${loot.name}` : '';
    this.victoryModal.style.display = 'block';
    this.game.audio.playVictory();
  }

  showChestModal(gold, item) {
    this.chestGold.textContent = `+${gold}`;
    this.chestItem.textContent = item ? `Discovered: ${item.name}` : '';
    this.chestModal.style.display = 'block';
    this.game.audio.playChestOpen();
  }

  showSettingsModal() {
    this.settingsModal.style.display = 'block';
  }
}
