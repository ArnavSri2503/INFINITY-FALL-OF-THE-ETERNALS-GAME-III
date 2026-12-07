// LocalStorage Persistence & Progression Save Manager
const SAVE_KEY = 'infinity_fall_of_the_eternals_save_v2';

export class SaveManager {
  constructor() {
    this.defaultSave = {
      version: 2,
      newGamePlus: 0,
      player: {
        level: 1,
        xp: 0,
        xpNext: 400,
        gold: 150,
        statPoints: 0,
        stats: {
          healthBonus: 0,
          attackBonus: 0,
          defenseBonus: 0,
          magicBonus: 0
        },
        equipped: {
          weapon: 'iron_broadsword',
          shield: 'iron_buckler',
          armor: 'wanderers_mail',
          helmet: 'wanderers_coif',
          ability: 'inferno'
        },
        inventory: [
          'iron_broadsword',
          'iron_buckler',
          'wanderers_mail',
          'wanderers_coif'
        ],
        abilities: ['inferno']
      },
      campaign: {
        unlockedLevel: 1,
        completedLevels: [],
        bossDefeats: {}
      },
      records: {
        totalKills: 0,
        totalParries: 0,
        totalDodges: 0,
        highestCombo: 0
      }
    };

    this.currentData = null;
    this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) {
        this.currentData = JSON.parse(JSON.stringify(this.defaultSave));
        this.save();
        return this.currentData;
      }
      const parsed = JSON.parse(raw);
      // Merge with defaults to ensure all fields exist
      this.currentData = Object.assign({}, JSON.parse(JSON.stringify(this.defaultSave)), parsed);
      // Ensure nested objects
      this.currentData.player = Object.assign({}, this.defaultSave.player, parsed.player || {});
      this.currentData.player.equipped = Object.assign({}, this.defaultSave.player.equipped, (parsed.player && parsed.player.equipped) || {});
      this.currentData.campaign = Object.assign({}, this.defaultSave.campaign, parsed.campaign || {});
      this.currentData.records = Object.assign({}, this.defaultSave.records, parsed.records || {});
      return this.currentData;
    } catch (e) {
      console.error('Failed to parse save data, restoring defaults:', e);
      this.currentData = JSON.parse(JSON.stringify(this.defaultSave));
      this.save();
      return this.currentData;
    }
  }

  save() {
    try {
      if (!this.currentData) return;
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.currentData));
    } catch (e) {
      console.warn('Unable to persist save data to localStorage:', e);
    }
  }

  getData() {
    if (!this.currentData) this.load();
    return this.currentData;
  }

  addGold(amount) {
    this.currentData.player.gold = Math.max(0, (this.currentData.player.gold || 0) + amount);
    this.save();
    return this.currentData.player.gold;
  }

  addXP(amount) {
    let p = this.currentData.player;
    p.xp += amount;
    let leveledUp = false;

    while (p.xp >= p.xpNext) {
      p.xp -= p.xpNext;
      p.level += 1;
      p.statPoints += 2;
      p.xpNext = Math.floor(p.xpNext * 1.35 + 150);
      leveledUp = true;
    }
    this.save();
    return { leveledUp, newLevel: p.level, remainingXp: p.xp, xpNext: p.xpNext };
  }

  unlockItem(itemId) {
    if (!this.currentData.player.inventory.includes(itemId)) {
      this.currentData.player.inventory.push(itemId);
      this.save();
      return true;
    }
    return false;
  }

  unlockAbility(abilityId) {
    if (!this.currentData.player.abilities.includes(abilityId)) {
      this.currentData.player.abilities.push(abilityId);
      this.save();
      return true;
    }
    return false;
  }

  equipItem(slot, itemId) {
    if (this.currentData.player.equipped[slot] !== undefined) {
      this.currentData.player.equipped[slot] = itemId;
      this.save();
    }
  }

  completeLevel(levelNum, bossId) {
    if (!this.currentData.campaign.completedLevels.includes(levelNum)) {
      this.currentData.campaign.completedLevels.push(levelNum);
    }
    if (levelNum >= this.currentData.campaign.unlockedLevel && levelNum < 10) {
      this.currentData.campaign.unlockedLevel = levelNum + 1;
    }
    if (bossId) {
      this.currentData.campaign.bossDefeats[bossId] = (this.currentData.campaign.bossDefeats[bossId] || 0) + 1;
    }
    this.save();
  }

  startNewGamePlus() {
    this.currentData.newGamePlus += 1;
    this.currentData.campaign.unlockedLevel = 1;
    this.currentData.campaign.completedLevels = [];
    this.save();
  }

  resetAll() {
    localStorage.removeItem(SAVE_KEY);
    this.currentData = JSON.parse(JSON.stringify(this.defaultSave));
    this.save();
  }
}
