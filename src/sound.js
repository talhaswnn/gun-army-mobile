// 100% original procedural Web Audio API sound effects (zero external samples, zero copyright issues)

class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 1;
    this.lastPlayed = {};
    this.noiseBuffer = null;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  setVolume(vol) {
    const n = Number(vol);
    this.volume = Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1;
  }

  ensureContext() {
    if (this.muted || this.volume <= 0.001) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr * 0.4, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
    return this.ctx;
  }

  canPlay(tag, minGapMs) {
    const now = performance.now();
    if (now - (this.lastPlayed[tag] || 0) < minGapMs) return false;
    this.lastPlayed[tag] = now;
    return true;
  }

  playTone(freqStart, freqEnd, duration, type = 'triangle', volume = 0.12, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const effVol = Math.max(0.0005, volume * this.volume);
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t0);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t0 + duration);
    }
    gain.gain.setValueAtTime(effVol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  playNoise(duration, filterFreq, volume = 0.12, q = 1) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const effVol = Math.max(0.0005, volume * this.volume);
    const t0 = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(filterFreq, t0);
    filter.Q.setValueAtTime(q, t0);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(effVol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + duration + 0.01);
  }

  playShot(weaponId) {
    if (this.muted) return;
    const j = 0.94 + Math.random() * 0.12; // subtle organic pitch variance
    if (weaponId === 'starbreaker') {
      if (!this.canPlay('shot_starbreaker', 55)) return;
      this.playNoise(0.05, 2800 * j, 0.055, 1.8);
      this.playTone(540 * j, 160 * j, 0.055, 'sawtooth', 0.045);
      this.playTone(1320 * j, 680 * j, 0.04, 'sine', 0.032, 0.006);
    } else if (weaponId === 'minigun') {
      if (!this.canPlay('shot_minigun', 50)) return;
      this.playNoise(0.04, 1650 * j, 0.055, 1.4);
      this.playTone(215 * j, 92 * j, 0.038, 'sawtooth', 0.048);
    } else if (weaponId === 'rpg' || weaponId === 'thermobaric') {
      if (!this.canPlay('shot_rpg', 120)) return;
      const isThermo = weaponId === 'thermobaric';
      this.playNoise(isThermo ? 0.21 : 0.17, (isThermo ? 380 : 490) * j, 0.12, 0.85);
      this.playTone((isThermo ? 155 : 185) * j, 58, 0.18, 'triangle', 0.095);
      this.playTone(95 * j, 42, 0.15, 'sine', 0.08, 0.02);
    } else if (weaponId === 'railgun') {
      if (!this.canPlay('shot_railgun', 120)) return;
      this.playNoise(0.11, 3400 * j, 0.12, 1.5);
      this.playTone(1240 * j, 180, 0.14, 'sawtooth', 0.085);
      this.playTone(2200 * j, 620, 0.09, 'sine', 0.05, 0.01);
    } else if (weaponId === 'sniper') {
      if (!this.canPlay('shot_sniper', 120)) return;
      this.playNoise(0.12, 2350 * j, 0.13, 1.1);
      this.playTone(520 * j, 92, 0.12, 'sawtooth', 0.085);
      this.playTone(135 * j, 48, 0.11, 'sine', 0.09);
    } else if (weaponId === 'shotgun' || weaponId === 'heavy_shotgun') {
      if (!this.canPlay('shot_shotgun', 100)) return;
      const isHeavy = weaponId === 'heavy_shotgun';
      this.playNoise(isHeavy ? 0.16 : 0.13, (isHeavy ? 620 : 780) * j, isHeavy ? 0.16 : 0.14, 0.65);
      this.playTone((isHeavy ? 132 : 155) * j, 44, 0.13, 'triangle', 0.11);
      // Subtle mechanical pump-rack click after firing
      this.playTone(680 * j, 420 * j, 0.032, 'square', 0.024, 0.11);
    } else if (weaponId === 'ak47' || weaponId === 'carbine' || weaponId === 'lmg') {
      if (!this.canPlay('shot_rifle', 62)) return;
      const freq = weaponId === 'lmg' ? 1120 : weaponId === 'ak47' ? 1280 : 1480;
      this.playNoise(0.06, freq * j, 0.082, 1.1);
      this.playTone((weaponId === 'lmg' ? 210 : 245) * j, 84, 0.055, 'square', 0.052);
    } else if (weaponId === 'uzi' || weaponId === 'smg') {
      if (!this.canPlay('shot_smg', 55)) return;
      this.playNoise(0.04, 2050 * j, 0.06, 1.45);
      this.playTone(390 * j, 155 * j, 0.038, 'triangle', 0.05);
    } else {
      if (!this.canPlay('shot_light', 65)) return;
      this.playNoise(0.045, 1850 * j, 0.068, 1.3);
      this.playTone(340 * j, 128, 0.045, 'triangle', 0.058);
    }
  }

  playShellClink() {
    if (this.muted || !this.canPlay('shell_clink', 95)) return;
    const j = 0.92 + Math.random() * 0.18;
    this.playTone(3200 * j, 2400 * j, 0.028, 'sine', 0.018);
  }

  playKill(isArmored = false, isBoss = false) {
    if (this.muted) return;
    if (isBoss) {
      this.playTone(140, 34, 0.36, 'sawtooth', 0.16);
      this.playNoise(0.32, 420, 0.18, 0.65);
      return;
    }
    if (!this.canPlay('kill_pop', 75)) return;
    const j = 0.92 + Math.random() * 0.16;
    if (isArmored) {
      this.playNoise(0.075, 1450 * j, 0.075, 1.6);
      this.playTone(310 * j, 95, 0.08, 'square', 0.055);
    } else {
      this.playTone(260 * j, 90, 0.055, 'triangle', 0.05);
    }
  }

  playCombo(tier = 1) {
    if (this.muted || !this.canPlay('combo', 220)) return;
    const base = 520 + Math.min(4, tier) * 110;
    this.playTone(base, base * 1.18, 0.085, 'triangle', 0.085, 0);
    this.playTone(base * 1.25, base * 1.5, 0.11, 'sine', 0.08, 0.06);
  }

  playExplosion() {
    if (!this.canPlay('explosion', 90)) return;
    this.playNoise(0.28, 280, 0.2, 0.6);
    this.playTone(110, 32, 0.26, 'sine', 0.18);
  }

  playCoin() {
    if (!this.canPlay('coin', 45)) return;
    const jitter = (Math.random() - 0.5) * 70;
    this.playTone(980 + jitter, 1480 + jitter, 0.09, 'sine', 0.08);
  }

  playBone() {
    if (!this.canPlay('bone', 55)) return;
    this.playTone(620, 920, 0.08, 'triangle', 0.1, 0);
    this.playTone(1180, 1520, 0.09, 'sine', 0.08, 0.045);
  }

  playChest() {
    this.playTone(523, 523, 0.11, 'triangle', 0.12, 0);
    this.playTone(659, 659, 0.11, 'triangle', 0.12, 0.08);
    this.playTone(784, 784, 0.14, 'triangle', 0.13, 0.16);
    this.playTone(1046, 1046, 0.22, 'sine', 0.14, 0.24);
  }

  playLatchClick() {
    this.playNoise(0.04, 2400, 0.11, 2.2);
    this.playTone(950, 420, 0.045, 'square', 0.06, 0);
    this.playTone(180, 120, 0.09, 'triangle', 0.08, 0.04);
  }

  playCrateOpen(rarityId) {
    this.playNoise(0.09, 780, 0.11, 0.9);
    this.playTone(260, 560, 0.14, 'triangle', 0.11, 0);
    const highTiers = ['epic', 'legendary', 'mythic', 'ancient', 'chaos', 'cosmic'];
    const ultraTiers = ['legendary', 'mythic', 'ancient', 'chaos', 'cosmic'];
    if (highTiers.includes(rarityId)) {
      this.playTone(587, 587, 0.12, 'sine', 0.12, 0.09);
      this.playTone(880, 880, 0.16, 'sine', 0.13, 0.17);
      if (ultraTiers.includes(rarityId)) {
        this.playTone(1174, 1318, 0.24, 'sine', 0.14, 0.25);
      }
      if (rarityId === 'ancient' || rarityId === 'chaos' || rarityId === 'cosmic') {
        this.playTone(1568, 1760, 0.28, 'triangle', 0.13, 0.34);
      }
    }
  }

  playEquip() {
    this.playTone(420, 680, 0.09, 'triangle', 0.1);
  }

  playMerge() {
    this.playTone(523, 659, 0.1, 'triangle', 0.11, 0);
    this.playTone(784, 1046, 0.18, 'sine', 0.13, 0.09);
  }

  playSalvage() {
    this.playTone(520, 320, 0.09, 'triangle', 0.09);
  }

  playBossWarn() {
    this.playTone(130, 118, 0.28, 'sawtooth', 0.11, 0);
    this.playTone(118, 92, 0.36, 'sawtooth', 0.12, 0.28);
  }

  playBossLand(tier = 1) {
    this.playTone(105, 26, 0.42, 'sine', 0.24, 0);
    this.playNoise(0.38, 220, 0.24, 0.55);
    this.playTone(210, 72, 0.16, 'triangle', 0.12, 0.02);
    if (tier >= 2) {
      this.playTone(760, 420, 0.22, 'sine', 0.09, 0.04);
      this.playTone(1140, 680, 0.18, 'triangle', 0.06, 0.07);
    }
  }

  playBossStep(tier = 1) {
    if (!this.canPlay('boss_step', 380)) return;
    this.playTone(tier >= 2 ? 62 : 72, 30, 0.12, 'sine', 0.075, 0);
    this.playNoise(0.08, 180, 0.045, 0.8);
  }

  playBossPhase(phase = 2, tier = 1) {
    if (this.muted) return;
    if (phase === 2 && tier >= 2) {
      // Energy shield activation hum + ascending charge
      this.playTone(220, 660, 0.24, 'sine', 0.12, 0);
      this.playTone(440, 880, 0.22, 'triangle', 0.09, 0.08);
      this.playNoise(0.18, 2200, 0.08, 1.8);
    } else if (phase === 2) {
      // Tier 1 war roar + summon thump
      this.playTone(135, 58, 0.34, 'sawtooth', 0.13, 0);
      this.playNoise(0.28, 340, 0.14, 0.7);
      this.playTone(92, 46, 0.28, 'triangle', 0.11, 0.12);
    } else {
      // Phase 3 Enrage siren + heavy sub growl
      this.playTone(150, 290, 0.18, 'sawtooth', 0.12, 0);
      this.playTone(290, 95, 0.32, 'sawtooth', 0.14, 0.16);
      this.playNoise(0.26, 480, 0.14, 0.8);
    }
  }

  playBossShieldBreak() {
    if (this.muted) return;
    this.playNoise(0.22, 3100, 0.16, 1.1);
    this.playTone(980, 240, 0.22, 'sawtooth', 0.11, 0);
    this.playTone(660, 1320, 0.18, 'sine', 0.1, 0.06);
  }

  playSwitch(on) {
    if (on) {
      this.playTone(480, 760, 0.055, 'triangle', 0.07, 0);
    } else {
      this.playTone(420, 260, 0.055, 'triangle', 0.06, 0);
    }
  }

  playZap() {
    if (!this.canPlay('zap', 95)) return;
    this.playNoise(0.055, 2900, 0.075, 1.8);
    this.playTone(1350, 320, 0.065, 'sawtooth', 0.055, 0);
  }

  playCrit() {
    if (!this.canPlay('crit', 95)) return;
    this.playTone(880, 1520, 0.085, 'triangle', 0.08, 0);
    this.playNoise(0.045, 2900, 0.05, 1.7);
  }

  playBarricadeHit(isBoss = false) {
    if (!this.canPlay('barricade_hit', 140)) return;
    if (isBoss) {
      this.playTone(108, 36, 0.22, 'sawtooth', 0.16, 0);
      this.playNoise(0.18, 340, 0.17, 0.75);
    } else {
      this.playTone(155, 62, 0.12, 'triangle', 0.12, 0);
      this.playNoise(0.09, 520, 0.10, 0.9);
    }
  }

  playBarricadeWarn() {
    if (!this.canPlay('barricade_warn', 1500)) return;
    this.playTone(540, 420, 0.14, 'square', 0.09, 0);
    this.playTone(720, 560, 0.16, 'square', 0.09, 0.16);
  }
}

export const sound = new SoundManager();
