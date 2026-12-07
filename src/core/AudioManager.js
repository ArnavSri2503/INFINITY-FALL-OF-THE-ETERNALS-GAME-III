// Web Audio API Procedural Sound & Music Engine
export class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;
    
    this.sfxVolume = 0.8;
    this.musicVolume = 0.5;
    this.muted = false;

    this.currentMusicType = null;
    this.musicInterval = null;
    this.musicNodes = [];

    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();

      this.sfxGain.gain.value = this.sfxVolume;
      this.musicGain.gain.value = this.musicVolume;

      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported or blocked:', e);
    }
  }

  ensureContext() {
    if (!this.initialized) {
      this.init();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        const p = this.ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch (e) {}
    }
  }

  setVolumes(sfx, music, master = 1.0) {
    this.sfxVolume = sfx;
    this.musicVolume = music;
    if (this.sfxGain) this.sfxGain.gain.setValueAtTime(sfx, this.ctx.currentTime);
    if (this.musicGain) this.musicGain.gain.setValueAtTime(music, this.ctx.currentTime);
    if (this.masterGain) this.masterGain.gain.setValueAtTime(this.muted ? 0 : master, this.ctx.currentTime);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1.0, this.ctx.currentTime);
    }
    return this.muted;
  }

  // --- SOUND EFFECTS ---

  playSwoosh(direction = 'lr') {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Filtered white noise with rapid pitch / frequency sweep
    const bufferSize = this.ctx.sampleRate * 0.25;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 3.5;
    filter.frequency.setValueAtTime(400, t);
    filter.frequency.exponentialRampToValueAtTime(1600, t + 0.1);
    filter.frequency.exponentialRampToValueAtTime(200, t + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    noise.start(t);
  }

  playClash() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // High metallic chime frequencies for blade on blade clash
    const freqs = [1200, 1850, 2400, 3800];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f + (Math.random() * 80 - 40), t);

      gain.gain.setValueAtTime(0.35 / (idx + 1), t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35 + idx * 0.1);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.5);
    });

    // Sub thump
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.frequency.setValueAtTime(140, t);
    sub.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    subGain.gain.setValueAtTime(0.5, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start(t);
    sub.stop(t + 0.2);
  }

  playParry() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Perfect Parry: Crystalline bell shimmer + ringing high tone + resonant echo
    const freqs = [1760, 2637, 3520, 5274]; // A6, E7, A7, E8
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);

      gain.gain.setValueAtTime(0.45 / (idx + 1), t);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.8 + idx * 0.2);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 1.2);
    });

    // Time-slow resonance whoosh
    const bufferSize = this.ctx.sampleRate * 0.4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 8;
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.exponentialRampToValueAtTime(3200, t + 0.15);
    filter.frequency.exponentialRampToValueAtTime(400, t + 0.4);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(t);
  }

  playBlock() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Solid shield block: Low iron resonance + dull metallic thud
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(60, t + 0.25);

    gain.gain.setValueAtTime(0.6, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, t);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  playHit(isCrit = false) {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Deep flesh/armor slice impact
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(isCrit ? 350 : 200, t);
    osc.frequency.exponentialRampToValueAtTime(40, t + 0.2);

    gain.gain.setValueAtTime(isCrit ? 0.7 : 0.45, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + (isCrit ? 0.35 : 0.22));

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isCrit ? 1800 : 900, t);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  playDodge() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(380, t);
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.18);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.25);
  }

  playMagic(abilityId) {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    switch (abilityId) {
      case 'inferno': {
        // Fire burst
        const bufferSize = this.ctx.sampleRate * 0.7;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.Q.value = 2.0;
        filter.frequency.setValueAtTime(300, t);
        filter.frequency.exponentialRampToValueAtTime(1400, t + 0.2);
        filter.frequency.exponentialRampToValueAtTime(180, t + 0.7);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.7, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        noise.start(t);
        break;
      }
      case 'frostbind': {
        // Glacial crystal tones
        [880, 1320, 1760, 2640].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, t + idx * 0.04);
          gain.gain.setValueAtTime(0.3, t + idx * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6 + idx * 0.1);
          osc.connect(gain);
          gain.connect(this.sfxGain);
          osc.start(t + idx * 0.04);
          osc.stop(t + 0.8);
        });
        break;
      }
      case 'stormcall': {
        // Lightning crack + thunder
        const zap = this.ctx.createOscillator();
        const zapGain = this.ctx.createGain();
        zap.type = 'sawtooth';
        zap.frequency.setValueAtTime(2400, t);
        zap.frequency.exponentialRampToValueAtTime(80, t + 0.12);
        zapGain.gain.setValueAtTime(0.8, t);
        zapGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        zap.connect(zapGain);
        zapGain.connect(this.sfxGain);
        zap.start(t);
        zap.stop(t + 0.2);

        // Thunder rumble
        const rumble = this.ctx.createOscillator();
        const rumbleGain = this.ctx.createGain();
        rumble.type = 'triangle';
        rumble.frequency.setValueAtTime(90, t + 0.1);
        rumble.frequency.exponentialRampToValueAtTime(30, t + 0.8);
        rumbleGain.gain.setValueAtTime(0.7, t + 0.1);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, t + 0.85);
        rumble.connect(rumbleGain);
        rumbleGain.connect(this.sfxGain);
        rumble.start(t + 0.1);
        rumble.stop(t + 0.9);
        break;
      }
      case 'aegis': {
        // Holy barrier resonance
        [440, 554, 659, 880].forEach((f, idx) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, t);
          gain.gain.setValueAtTime(0.25, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
          osc.connect(gain);
          gain.connect(this.sfxGain);
          osc.start(t);
          osc.stop(t + 1.3);
        });
        break;
      }
      case 'soul_rend': {
        // Void burst
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, t);
        osc.frequency.exponentialRampToValueAtTime(45, t + 0.6);
        gain.gain.setValueAtTime(0.8, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, t);
        filter.frequency.exponentialRampToValueAtTime(1200, t + 0.2);
        filter.frequency.exponentialRampToValueAtTime(100, t + 0.7);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t);
        osc.stop(t + 0.8);
        break;
      }
    }
  }

  playChestOpen() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Stone creak
    const creak = this.ctx.createOscillator();
    const creakGain = this.ctx.createGain();
    creak.type = 'triangle';
    creak.frequency.setValueAtTime(80, t);
    creak.frequency.linearRampToValueAtTime(140, t + 0.35);
    creakGain.gain.setValueAtTime(0.4, t);
    creakGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    creak.connect(creakGain);
    creakGain.connect(this.sfxGain);
    creak.start(t);
    creak.stop(t + 0.45);

    // Gold sparkle chimes
    const chimeFreqs = [1046, 1318, 1567, 2093]; // C6, E6, G6, C7
    chimeFreqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t + 0.3 + idx * 0.08);
      gain.gain.setValueAtTime(0.3, t + 0.3 + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8 + idx * 0.1);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t + 0.3 + idx * 0.08);
      osc.stop(t + 1.1);
    });
  }

  playLevelUp() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t + idx * 0.12);
      gain.gain.setValueAtTime(0.4, t + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5 + idx * 0.15);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t + idx * 0.12);
      osc.stop(t + 1.2);
    });
  }

  playVictory() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const chords = [
      [392.00, 493.88, 587.33], // G major
      [440.00, 554.37, 659.25], // A major
      [523.25, 659.25, 783.99, 1046.50] // C major triumphant
    ];
    chords.forEach((chord, step) => {
      chord.forEach(f => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t + step * 0.35);
        gain.gain.setValueAtTime(0.25, t + step * 0.35);
        gain.gain.exponentialRampToValueAtTime(0.001, t + step * 0.35 + 0.8);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(t + step * 0.35);
        osc.stop(t + step * 0.35 + 0.9);
      });
    });
  }

  playDefeat() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = [196.00, 174.61, 146.83, 110.00]; // G3, F3, D3, A2
    notes.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t + idx * 0.4);
      gain.gain.setValueAtTime(0.35, t + idx * 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.4 + 1.0);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(350, t);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t + idx * 0.4);
      osc.stop(t + idx * 0.4 + 1.1);
    });
  }

  playUIClick() {
    this.ensureContext();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, t);
    osc.frequency.exponentialRampToValueAtTime(300, t + 0.05);
    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.06);
  }

  // --- DYNAMIC ORCHESTRAL MUSIC ENGINE ---

  playMusic(type = 'ambient') {
    if (this.currentMusicType === type) return;
    this.stopMusic();
    this.ensureContext();
    if (!this.ctx) return;

    this.currentMusicType = type;
    let step = 0;

    const baseFreqs = {
      menu: [110.00, 130.81, 146.83, 164.81], // A2, C3, D3, E3
      ambient: [146.83, 174.61, 220.00, 261.63], // D3, F3, A3, C4
      combat: [110.00, 123.47, 138.59, 146.83], // A2, B2, C#3, D3
      boss: [73.42, 87.31, 110.00, 130.81] // D2, F2, A2, C3
    };

    const bpm = type === 'boss' ? 132 : (type === 'combat' ? 120 : 72);
    const intervalMs = (60 / bpm) * 500;

    this.musicInterval = setInterval(() => {
      if (!this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const rootArray = baseFreqs[type] || baseFreqs.ambient;
      const root = rootArray[step % rootArray.length];

      // Bass drone / ostinato
      const bass = this.ctx.createOscillator();
      const bassGain = this.ctx.createGain();
      bass.type = type === 'boss' ? 'sawtooth' : 'triangle';
      bass.frequency.setValueAtTime(root, t);

      bassGain.gain.setValueAtTime(type === 'boss' ? 0.22 : 0.16, t);
      bassGain.gain.exponentialRampToValueAtTime(0.001, t + (intervalMs / 1000) * 1.5);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(type === 'boss' ? 500 : 350, t);

      bass.connect(filter);
      filter.connect(bassGain);
      bassGain.connect(this.musicGain);
      bass.start(t);
      bass.stop(t + (intervalMs / 1000) * 1.8);

      // Drum pulse on beats in combat and boss
      if (type === 'combat' || type === 'boss') {
        const drum = this.ctx.createOscillator();
        const drumGain = this.ctx.createGain();
        drum.type = 'sine';
        drum.frequency.setValueAtTime(120, t);
        drum.frequency.exponentialRampToValueAtTime(35, t + 0.15);

        drumGain.gain.setValueAtTime(0.4, t);
        drumGain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

        drum.connect(drumGain);
        drumGain.connect(this.musicGain);
        drum.start(t);
        drum.stop(t + 0.25);
      }

      // Harmonic pad / chime on alternate steps
      if (step % 2 === 0) {
        const pad = this.ctx.createOscillator();
        const padGain = this.ctx.createGain();
        pad.type = 'sine';
        pad.frequency.setValueAtTime(root * 2.0, t);
        padGain.gain.setValueAtTime(0.1, t);
        padGain.gain.exponentialRampToValueAtTime(0.001, t + (intervalMs / 1000) * 2.5);
        pad.connect(padGain);
        padGain.connect(this.musicGain);
        pad.start(t);
        pad.stop(t + (intervalMs / 1000) * 2.8);
      }

      step++;
    }, intervalMs);
  }

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.currentMusicType = null;
  }
}
