// Settings Manager: Graphics Presets, Audio Controls, Input Options
const SETTINGS_KEY = 'infinity_fall_of_the_eternals_settings';

export class SettingsManager {
  constructor() {
    this.defaultSettings = {
      graphicsPreset: 'high', // low, medium, high, ultra
      resolutionScale: 1.0,
      shadows: true,
      shadowMapSize: 1024,
      bloom: true,
      postProcessing: true,
      particles: true,
      masterVolume: 1.0,
      sfxVolume: 0.8,
      musicVolume: 0.5,
      mouseSensitivity: 1.0,
      swipeThreshold: 35 // pixels
    };

    this.current = Object.assign({}, this.defaultSettings);
    this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        this.current = Object.assign({}, this.defaultSettings, JSON.parse(raw));
      }
    } catch (e) {
      console.warn('Unable to load settings from localStorage, using defaults');
    }
  }

  save() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.current));
    } catch (e) {
      console.warn('Unable to save settings');
    }
  }

  applyPreset(preset) {
    this.current.graphicsPreset = preset;
    switch (preset) {
      case 'low':
        this.current.resolutionScale = 0.8;
        this.current.shadows = false;
        this.current.shadowMapSize = 512;
        this.current.bloom = false;
        this.current.postProcessing = false;
        this.current.particles = false;
        break;
      case 'medium':
        this.current.resolutionScale = 1.0;
        this.current.shadows = true;
        this.current.shadowMapSize = 1024;
        this.current.bloom = false;
        this.current.postProcessing = true;
        this.current.particles = true;
        break;
      case 'high':
        this.current.resolutionScale = 1.0;
        this.current.shadows = true;
        this.current.shadowMapSize = 2048;
        this.current.bloom = true;
        this.current.postProcessing = true;
        this.current.particles = true;
        break;
      case 'ultra':
        this.current.resolutionScale = 1.25;
        this.current.shadows = true;
        this.current.shadowMapSize = 2048;
        this.current.bloom = true;
        this.current.postProcessing = true;
        this.current.particles = true;
        break;
    }
    this.save();
    return this.current;
  }

  setVolume(type, val) {
    if (type === 'master') this.current.masterVolume = val;
    if (type === 'sfx') this.current.sfxVolume = val;
    if (type === 'music') this.current.musicVolume = val;
    this.save();
  }

  setSensitivity(val) {
    this.current.mouseSensitivity = val;
    this.save();
  }
}
