import {
  BESTIARY_BY_ID,
  BOSS_HUNT_DAILY_ATTEMPTS,
  CAMPAIGN_REGIONS,
  computeCommanderBonuses,
  ENEMY_TYPES,
  FIRST_CLEAR_LORD_REWARD,
  FORMATION_UNLOCK_WAVE,
  formatDuration,
  getBossHuntStageConfig,
  getCommanderBarricadeShotDamage,
  getCrateWaveShaveSec,
  getRegionProgressForWave,
  getStageWaveProfile,
  getTacticalWaveMix,
  getWaveBossScale,
  getWaveNormalScale,
  getWaveRewardScale,
  getWeaponDamage,
  getWeaponFireRate,
  getCommanderTargetPriority,
  getWeaponSpecBonuses,
  getWeaponTargetPriority,
  LANE_BASE_Y,
  LANE_ROAD_LEFT,
  LANE_ROAD_RIGHT,
  LANE_WALK_SPEED_SCALE,
  MAX_TOTAL_GOLD_BONUS,
  PETS_BY_ID,
  rollCommanderGearDrop,
  SLOT_LEFT_X,
  SLOT_RIGHT_X,
  SLOT_SPACING_Y,
  SLOT_START_Y,
  syncBossHuntDailyReset,
  WEAPON_SLOT_LAYOUT,
  WEAPONS_BY_ID,
} from './data.js?v=191';
import { sound } from './sound.js?v=136';

export const WORLD_W = 390;
export const WORLD_H = 556;
export const ROAD_LEFT = LANE_ROAD_LEFT;
export const ROAD_RIGHT = LANE_ROAD_RIGHT;
export const BASE_Y = LANE_BASE_Y;

const DROP_MIN_X = ROAD_LEFT + 14;
const DROP_MAX_X = ROAD_RIGHT - 14;
const DROP_MIN_Y = 34;
const DROP_MAX_Y = BASE_Y - 26;

function clampDropX(x) {
  return Math.max(DROP_MIN_X, Math.min(DROP_MAX_X, x));
}

function clampDropY(y) {
  return Math.max(DROP_MIN_Y, Math.min(DROP_MAX_Y, y));
}

export function pointToSegmentClosest(px, py, ax, ay, bx, by) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  const t = lenSq > 1e-6
    ? Math.max(0, Math.min(1, ((px - ax) * abx + (py - ay) * aby) / lenSq))
    : 1;
  const cx = ax + abx * t;
  const cy = ay + aby * t;
  const dx = px - cx;
  const dy = py - cy;
  return { distSq: dx * dx + dy * dy, t, cx, cy };
}

function formatCompactCombatNumber(val) {
  const n = Math.round(val);
  if (n < 1000) return String(n);
  if (n < 1_000_000) {
    return `${(n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '')}K`;
  }
  if (n < 1_000_000_000) {
    return `${(n / 1_000_000).toFixed(n >= 100_000_000 ? 0 : 2).replace(/\.?0+$/, '')}M`;
  }
  return `${(n / 1_000_000_000).toFixed(2).replace(/\.?0+$/, '')}B`;
}

export function getSlotPosition(slot) {
  const x = slot.side === 'left' ? SLOT_LEFT_X : SLOT_RIGHT_X;
  const y = SLOT_START_Y + slot.row * SLOT_SPACING_Y;
  return { x, y };
}

export class GameEngine {
  constructor(state, callbacks) {
    this.state = state;
    this.callbacks = callbacks;

    this.waveActive = false;
    this.isBossWave = false;
    this.isSummonedBoss = false;
    this.bossHunt = null;
    this.boneSpikeTelegraphs = [];
    this._bossHuntLastSec = -1;
    this.waveBonesDropped = 0;
    this.waveTotalEnemies = 0;
    this.waveDefeatedEnemies = 0;
    this.autoWaveTimer = 0;
    this.restartDelay = 0;

    this.spawnQueue = [];
    this.spawnTimer = 0;

    this.enemies = [];
    this.deathCorpses = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.barricadeAcidTimer = 0;
    this.barricadeAcidStacks = 0;
    this.particles = [];
    this.shockwaves = [];
    this.craters = [];
    this.splats = [];
    this.lightningArcs = [];
    this.drops = [];
    this.floatingTexts = [];
    this.bossBanner = null;
    this.bossVignette = 0;
    this.bossVignetteColor = '#ef4444';
    this.hitstopTimer = 0;
    this.hitstopCooldown = 0;
    this.killStreak = 0;
    this.killStreakTimer = 0;
    this.comboBanner = null;

    this._barricadeFxTimer = 0;
    this.turretRuntime = Array.from({ length: WEAPON_SLOT_LAYOUT.length }, (_, idx) => ({
      angle: (state?.slots?.[idx]?.side || WEAPON_SLOT_LAYOUT[idx].side) === 'left' ? 0 : Math.PI,
      cooldown: 0,
      recoil: 0,
      flash: 0,
      kickPitch: 0,
      heat: 0,
      charge: 0,
      scanPhase: idx * 1.17,
    }));

    // Komutan 2.0: Stationed firmly behind the barricade defending the lane!
    this.commander = {
      x: WORLD_W / 2,
      y: BASE_Y + 42,
      vx: 0,
      vy: 0,
      facing: -Math.PI / 2,
      aimAngle: -Math.PI / 2,
      cooldown: 0,
      recoil: 0,
      flash: 0,
      flashSeed: 0,
      bob: 0,
      walkPhase: 0,
      moveBlend: 0,
      lastStepIndex: 0,
      carryingColor: null,
      deployQueue: [],
      patrolDir: 1,
    };

    this.drones = [];
    this.syncDrones();

    // Active Commander Pet / Yoldaş runtime state (passive aura + animated battlefield companion)
    this.pet = {
      x: WORLD_W / 2 + 36,
      y: BASE_Y + 48,
      vx: 0,
      vy: 0,
      dir: 'back',
      flipX: false,
      targetX: WORLD_W / 2 + 36,
      targetY: BASE_Y + 48,
      idlePause: 1.0,
      waypointsVisited: 0,
      walkPhase: 0,
      bobPhase: 0,
      celebrateTimer: 0,
      heartTimer: 0,
      joyHop: 0,
      fxTimer: 0,
      turnTimer: 0,
      turnDuration: 0.14,
      prevDirKey: 'back:0',
      compTargetX: WORLD_W / 2 + 36,
      compTargetY: BASE_Y + 48,
      compPatrolTimer: 4.0,
      compLookTimer: 2.2,
      compAlertTimer: 0,
    };
    this.petFx = [];

    this.screenShake = 0;
    this.time = 0;
    this.selectedSlotIndex = null;
    this._frameBonuses = null;

    const initBonuses = computeCommanderBonuses(state);
    this.barricadeMaxHp = initBonuses.barricadeMaxHp || 100;
    this.barricadeHp = this.barricadeMaxHp;
    this.barricadeDisplayHp = this.barricadeMaxHp;
    this.barricadeArmorPct = initBonuses.barricadeArmorPct || 0;
    this.barricadeHitFlash = 0;
    this.barricadeLowWarned = false;

    this.waveDamageStats = {
      wave: state?.wave || 1,
      total: 0,
      elapsed: 0,
      bySource: Object.create(null),
    };
    this.lastWaveDamageStats = null;
  }

  syncDrones() {
    // Auto-magnet drop collection replaced legacy loot drones
    this.drones.length = 0;
  }

  sendCommanderToSlot(slotIndex, weaponColor = '#38e8ff') {
    const slot = this.state.slots[slotIndex];
    if (!slot) return;
    const pos = getSlotPosition(slot);
    this.burstParticles(pos.x, pos.y, weaponColor, 12);
  }

  startBossHuntFight(bossId = 'bone_lord', stage = 1) {
    if (this.waveActive && this.bossHunt) return { ok: false, reason: 'already_active' };
    syncBossHuntDailyReset(this.state);
    const cfg = getBossHuntStageConfig(bossId, stage);
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    if (peakWave < cfg.boss.unlockWave) return { ok: false, reason: 'locked_wave' };
    const bossState = this.state.bossHunt?.bosses?.[cfg.boss.id] || { maxClearedStage: 0 };
    const maxAllowedStage = Math.min(cfg.boss.maxStage, (bossState.maxClearedStage || 0) + 1);
    if (cfg.stage > maxAllowedStage) return { ok: false, reason: 'locked_stage' };
    if ((this.state.bossHunt.attemptsUsed || 0) >= BOSS_HUNT_DAILY_ATTEMPTS) {
      return { ok: false, reason: 'no_attempts' };
    }

    // Consume daily attempt immediately on entry to prevent refresh/abort abuse
    this.state.bossHunt.attemptsUsed += 1;
    this.callbacks.onSaveRequest();

    this.collectAllGroundDropsInstant();
    this.resetActiveWaveEntities();

    this.bossHunt = {
      bossId: cfg.boss.id,
      stage: cfg.stage,
      biomeId: cfg.boss.biomeId,
      bossName: cfg.boss.name,
      rewardBones: cfg.rewardBones,
      timeLeft: cfg.durationSec,
      maxTime: cfg.durationSec,
      recommendedDps: cfg.recommendedDps,
    };
    this._bossHuntLastSec = Math.ceil(cfg.durationSec);
    this.waveActive = true;
    this.isBossWave = true;
    this.isSummonedBoss = true;
    this.boneSpikeTelegraphs = [];
    this.waveTotalEnemies = 1;
    this.waveDefeatedEnemies = 0;
    this.waveBonesDropped = 0;
    this.autoWaveTimer = 0;
    this.restartDelay = 0;
    this.syncBarricadeStats(true);

    this.spawnEnemy(cfg.boss.enemyTypeId, 1, {
      bossName: `${cfg.boss.name} • Aşama ${cfg.stage}`,
      bossRole: 'lord',
      regionAccent: cfg.boss.accent,
    });
    const spawned = this.enemies[this.enemies.length - 1];
    if (spawned) {
      spawned.x = (ROAD_LEFT + ROAD_RIGHT) / 2;
      spawned.hp = cfg.bossHp;
      spawned.displayHp = cfg.bossHp;
      spawned.maxHp = cfg.bossHp;
      spawned.damage = cfg.bossDamage;
      spawned.reward = 0;
      spawned.boneSpikeCooldown = 8.5;
    }

    sound.playBossWarn();
    if (this.pet) {
      this.pet.compAlertTimer = 1.4;
      this.pet.joyHop = Math.max(this.pet.joyHop || 0, 5.5);
    }
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    return { ok: true, config: cfg };
  }

  failBossHunt(reason = 'breach') {
    if (!this.bossHunt) return false;
    const bossName = this.bossHunt.bossName || 'Boss';
    this.collectAllGroundDropsInstant();
    this.resetActiveWaveEntities();
    if (reason === 'timeout') {
      this.callbacks.onToast(`⏱️ Süre doldu! ${bossName} kaçtı (1 günlük hak kullanıldı).`);
    } else if (reason === 'abort') {
      this.callbacks.onToast(`🏳️ Boss Avı terk edildi (1 günlük hak kullanıldı).`);
    } else {
      this.callbacks.onToast(`💥 Barikat yıkıldı! ${bossName} avı başarısız (1 günlük hak kullanıldı).`);
    }
    if (this.state.autoWave) {
      this.restartDelay = 0.85;
    }
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    this.callbacks.onSaveRequest();
    return true;
  }

  abortBossHunt() {
    return this.failBossHunt('abort');
  }

  queueBoneSpikes(boss, offsets = [-46, 46], yOffset = 46) {
    if (!boss || !this.bossHunt) return;
    const baseY = Math.min(BASE_Y - 58, Math.max(110, boss.y + yOffset));
    const pillarHp = Math.max(120, Math.round(boss.maxHp * 0.055));
    const livePillars = this.enemies.reduce((acc, en) => acc + (en.isBonePillar ? 1 : 0), 0);
    let room = Math.max(0, 4 - (livePillars + this.boneSpikeTelegraphs.length));
    for (const dx of offsets) {
      if (room <= 0) break;
      const tx = Math.max(ROAD_LEFT + 28, Math.min(ROAD_RIGHT - 28, boss.x + dx));
      const ty = Math.min(BASE_Y - 56, Math.max(106, baseY + (Math.random() - 0.5) * 14));
      this.boneSpikeTelegraphs.push({
        x: tx,
        y: ty,
        radius: 22,
        timer: 1.0,
        maxTimer: 1.0,
        pillarHp,
      });
      room -= 1;
    }
    sound.playBossStep(4);
  }

  spawnBonePillar(x, y, hp) {
    const maxHp = Math.max(100, Math.round(hp || 100));
    this.enemies.push({
      id: Math.random(),
      typeId: 'bone_pillar',
      rigId: 'bone_pillar',
      visualScale: 1.0,
      biomeSignature: 'bone',
      name: 'Kemik Dikeni',
      bossRole: null,
      bossArchetype: null,
      bossScaleMult: 1.0,
      isPreview: false,
      isClone: false,
      isObstacle: true,
      isBonePillar: true,
      eruptAnim: 1.0,
      x,
      y,
      radius: 16,
      speed: 0,
      hp: maxHp,
      displayHp: maxHp,
      maxHp,
      reward: 0,
      damage: 0,
      color: '#e4dac4',
      shirtColor: '#2c3038',
      helmet: false,
      isBoss: false,
      bossTier: 0,
      bossPhase: 0,
      shield: 0,
      maxShield: 0,
      shieldType: null,
      hitShield: 0,
      maxHitShield: 0,
      armorPct: 10,
      fireImmune: false,
      hasteTimer: 0,
      lavaArmorActive: false,
      armorBuffTimer: 0,
      vulnerableTimer: 0,
      vulnMult: 1.0,
      regenTimer: 0,
      regenPctPerSec: 0,
      regenTickAccum: 0,
      blinkTimer: 0,
      blinkTelegraphTimer: 0,
      blinkTargetX: 0,
      blinkTargetY: 0,
      blinkCooldown: 0,
      blinkUsesLeft: 0,
      enraged: false,
      hitFlash: 0,
      hitSquash: 0.65,
      hitKnockY: 0,
      hitRecoil: 0,
      wobble: 0,
      walkPhase: 0,
      walkBlend: 0,
      lastStepIndex: 0,
      lastStepSign: 1,
      moteTimer: 0,
      isEntering: false,
      dropZ: 0,
      dropVel: 0,
      landingStun: 0,
      attackCooldown: 99,
      attackInterval: 99,
      attackLunge: 0,
      atBarricade: false,
      barricadeHits: 0,
      kbCooldown: 99,
      kbImmuneTimer: 99,
      kbStacks: 0,
      kbDecayTimer: 0,
      slowTimer: 0,
      slowPct: 0,
      goldTagged: false,
      goldBonusPct: 0,
      shiftTelegraphTimer: 0,
      shiftTargetX: 0,
      shiftTargetY: 0,
    });
  }

  updateBoneSpikeTelegraphs(dt) {
    if (!Array.isArray(this.boneSpikeTelegraphs) || this.boneSpikeTelegraphs.length === 0) return;
    for (let i = this.boneSpikeTelegraphs.length - 1; i >= 0; i--) {
      const tg = this.boneSpikeTelegraphs[i];
      tg.timer -= dt;
      if (tg.timer <= 0) {
        this.boneSpikeTelegraphs.splice(i, 1);
        this.burstParticles(tg.x, tg.y, '#e4dac4', 10);
        this.burstParticles(tg.x, tg.y, '#7fffe0', 5);
        this.shockwaves.push({
          x: tg.x,
          y: tg.y + 4,
          radius: 34,
          color: '#7fffe0',
          perspective: true,
          life: 0.28,
          maxLife: 0.28,
        });
        this.screenShake = Math.max(this.screenShake, 3.2);
        this.spawnBonePillar(tg.x, tg.y, tg.pillarHp);
        if (tg.y >= BASE_Y - 82 && this.bossHunt) {
          const spikeDmg = Math.max(4, Math.round(this.barricadeMaxHp * 0.05 * (1 - (this.barricadeArmorPct || 0) / 100)));
          const rem = this.damageBarricade(spikeDmg, null);
          if (rem <= 0) {
            this.failBossHunt('breach');
            return;
          }
        }
      }
    }
  }

  syncBarricadeStats(fullHeal = false) {
    const bonuses = this.getFrameBonuses ? this.getFrameBonuses() : computeCommanderBonuses(this.state);
    const prevMax = Math.max(1, this.barricadeMaxHp || 100);
    const nextMax = Math.max(100, bonuses.barricadeMaxHp || 100);
    this.barricadeArmorPct = Math.max(0, Math.min(60, bonuses.barricadeArmorPct || 0));
    this.barricadeMaxHp = nextMax;

    if (fullHeal || !this.waveActive) {
      this.barricadeHp = nextMax;
      this.barricadeDisplayHp = nextMax;
      this.barricadeLowWarned = false;
      if (fullHeal) this.barricadeHitFlash = 0;
    } else if (nextMax !== prevMax) {
      const gained = Math.max(0, nextMax - prevMax);
      this.barricadeHp = Math.min(nextMax, Math.max(1, (this.barricadeHp || nextMax) + gained));
      this.barricadeLowWarned = (this.barricadeHp / nextMax) < 0.30;
    }
    return this.barricadeMaxHp;
  }

  damageBarricade(amount, attacker = null) {
    const dmg = Math.max(1, Math.round(amount || 1));
    this.barricadeHp = Math.max(0, (this.barricadeHp || 0) - dmg);
    this.barricadeHitFlash = 1.0;

    const isBoss = Boolean(attacker?.isBoss);
    sound.playBarricadeHit(isBoss);
    this.screenShake = Math.max(this.screenShake, isBoss ? 7.5 : 2.8);
    if (this.pet) {
      this.pet.compAlertTimer = 1.4;
      this.pet.joyHop = Math.max(this.pet.joyHop || 0, 5.5);
    }

    const hitX = attacker ? attacker.x : WORLD_W / 2;
    const hitY = BASE_Y - 6;
    if (this.particles.length < 165) {
      this.burstParticles(hitX, hitY, isBoss ? '#fb923c' : '#fde047', isBoss ? 9 : 4);
    }
    if (this.floatingTexts.length < 64) {
      this.floatingTexts.push({
        x: hitX + (Math.random() - 0.5) * 14,
        y: BASE_Y - 12,
        text: `-${dmg}`,
        color: '#f87171',
        scale: isBoss ? 1.15 : 0.92,
        isCrit: isBoss,
        life: 0.65,
        maxLife: 0.65,
      });
    }

    if (this.barricadeHp > 0 && (this.barricadeHp / Math.max(1, this.barricadeMaxHp)) < 0.30 && !this.barricadeLowWarned) {
      this.barricadeLowWarned = true;
      sound.playBarricadeWarn();
      this.callbacks.onToast('⚠️ BARİKAT KRİTİK! (%30 altı)', { key: 'barricade-warn', icon: 'warn' });
    }
    this.callbacks.onHudDirty();
    return this.barricadeHp;
  }

  startWave(forceBoss = false, bossTier = 1) {
    if (this.waveActive) return false;
    this.waveActive = true;
    this.autoWaveTimer = 0;
    this.restartDelay = 0;
    this.syncBarricadeStats(true);

    const w = this.state.wave;
    if (this.waveDamageStats && this.waveDamageStats.total > 0) {
      this.lastWaveDamageStats = {
        wave: this.waveDamageStats.wave,
        total: this.waveDamageStats.total,
        elapsed: this.waveDamageStats.elapsed || 0,
        bySource: { ...this.waveDamageStats.bySource },
      };
    }
    this.waveDamageStats = {
      wave: w,
      total: 0,
      elapsed: 0,
      bySource: Object.create(null),
    };
    this.isBossWave = forceBoss || w % 10 === 0;
    this.isSummonedBoss = forceBoss;
    this.waveBonesDropped = 0;
    this.spawnQueue = [];

    // Balanced exponential-damped HP curve matched to Weapon Milestones + Copy Upgrades
    const normalScale = getWaveNormalScale(w);
    const bossScale = getWaveBossScale(w);

    if (forceBoss) {
      this.spawnQueue.push({ type: 'boss', delay: 0.2, scale: bossScale });
    } else {
      const { regInfo, signatureType, signatureShare, stageDifficultyMult } = getStageWaveProfile(w);
      const count = 6 + Math.min(34, Math.floor(w * 2.3));
      const mix = regInfo.region.enemyMix;
      const stageNormalScale = normalScale * stageDifficultyMult;
      const baseDelay = Math.max(0.28, 1.0 - w * 0.035);
      const sigCount = signatureType ? Math.round(count * signatureShare) : 0;
      const tacMix = getTacticalWaveMix(w);
      let availTac = Math.max(0, count - sigCount);
      const takeTac = (share) => {
        if (!(share > 0) || availTac <= 0) return 0;
        const n = Math.min(availTac, Math.max(1, Math.round(count * share)));
        availTac -= n;
        return n;
      };
      const podCount = takeTac(tacMix.swarm_pod);
      const spitterCount = takeTac(tacMix.acid_spitter);
      const bannerCount = takeTac(tacMix.banner_bearer);
      const remCount = availTac;
      const pRunner = mix ? (mix.runner || 0) : (w >= 3 ? 0.25 : 0);
      const pArmored = mix ? (mix.armored || 0) : (w >= 4 ? 0.24 : 0);
      const runnerCount = Math.round(remCount * pRunner);
      const armoredCount = Math.min(Math.max(0, remCount - runnerCount), Math.round(remCount * pArmored));
      const walkerCount = Math.max(0, remCount - runnerCount - armoredCount);

      const waveBag = [];
      for (let i = 0; i < walkerCount; i++) waveBag.push('walker');
      for (let i = 0; i < runnerCount; i++) waveBag.push('runner');
      for (let i = 0; i < armoredCount; i++) waveBag.push('armored');
      for (let i = 0; i < sigCount; i++) waveBag.push(signatureType);
      for (let i = 0; i < podCount; i++) waveBag.push('swarm_pod');
      for (let i = 0; i < spitterCount; i++) waveBag.push('acid_spitter');
      for (let i = 0; i < bannerCount; i++) waveBag.push('banner_bearer');

      // Deterministic wave-seeded PRNG (Mulberry32) eliminates wild RNG swings across retries
      let seed = ((Math.max(1, w) * 2654435761) >>> 0);
      const rng = () => {
        seed = (seed + 0x6d2b79f5) >>> 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      for (let i = waveBag.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = waveBag[i];
        waveBag[i] = waveBag[j];
        waveBag[j] = tmp;
      }
      for (let i = 0; i < waveBag.length; i++) {
        this.spawnQueue.push({
          type: waveBag[i],
          delay: baseDelay * (0.88 + rng() * 0.24),
          scale: stageNormalScale,
          xNorm: rng(),
          rangedStopNorm: rng(),
        });
      }
      if (this.isBossWave) {
        const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.12 : 1;
        const roleMult = regInfo.isRegionLord ? 1.0 : 0.86;
        this.spawnQueue.push({
          type: regInfo.bossTypeId,
          delay: 1.2,
          scale: bossScale * roleMult * cycleMult,
          xNorm: rng(),
          bossOpts: {
            bossName: regInfo.bossDisplayName,
            bossRole: regInfo.isRegionLord ? 'lord' : 'vanguard',
            regionId: regInfo.region.id,
            regionAccent: regInfo.region.accent,
          },
        });
      }
    }

    this.waveTotalEnemies = this.spawnQueue.length;
    this.waveDefeatedEnemies = 0;
    this.spawnTimer = 0.2;
    if (this.isBossWave) {
      sound.playBossWarn();
      if (this.pet) {
        this.pet.compAlertTimer = 1.4;
        this.pet.joyHop = Math.max(this.pet.joyHop || 0, 5.5);
      }
    }
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    return true;
  }

  triggerBarricadeBreach(enemy) {
    if (this.bossHunt) {
      this.failBossHunt('breach');
      return;
    }
    this.screenShake = 13;
    sound.playExplosion();
    this.shockwaves.push({ x: enemy.x, y: BASE_Y, radius: 65, color: '#ff5666', life: 0.35, maxLife: 0.35 });
    this.burstParticles(enemy.x, BASE_Y, '#ff5666', 18);

    // Clear current wave entities and seamlessly restart the stage!
    this.enemies = [];
    this.deathCorpses = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.barricadeAcidTimer = 0;
    this.barricadeAcidStacks = 0;
    this.lightningArcs = [];
    this.craters = [];
    this.splats = [];
    this.boneSpikeTelegraphs = [];
    this.killStreak = 0;
    this.killStreakTimer = 0;
    this.comboBanner = null;
    this.hitstopTimer = 0;
    this.spawnQueue = [];
    this.waveActive = false;
    this.isBossWave = false;
    this.isSummonedBoss = false;
    this.bossBanner = null;
    this.bossVignette = 0;
    this.waveDefeatedEnemies = 0;
    this.callbacks.onBossUpdate(null);

    if (this.state.autoWave) {
      this.callbacks.onToast(`💥 Barikat yıkıldı! Dalga ${this.state.wave} baştan başlıyor...`);
      this.restartDelay = 0.85;
    } else {
      this.restartDelay = 0;
      this.callbacks.onToast(`💥 Barikat yıkıldı! Hazır olduğunda Dalga ${this.state.wave}'i başlat.`);
    }

    this.syncBarricadeStats(true);
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
  }

  collectAllGroundDropsInstant() {
    if (!Array.isArray(this.drops) || this.drops.length === 0) return;
    for (const d of this.drops) {
      if (d.kind === 'coin') {
        this.state.gold += d.value || 0;
      } else if (d.kind === 'bone') {
        this.state.bones = (this.state.bones || 0) + (d.value || 0);
      }
    }
    this.drops = [];
  }

  resetActiveWaveEntities() {
    this.enemies = [];
    this.deathCorpses = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.barricadeAcidTimer = 0;
    this.barricadeAcidStacks = 0;
    this.lightningArcs = [];
    this.craters = [];
    this.splats = [];
    this.boneSpikeTelegraphs = [];
    this.bossHunt = null;
    this._bossHuntLastSec = -1;
    this.killStreak = 0;
    this.killStreakTimer = 0;
    this.comboBanner = null;
    this.hitstopTimer = 0;
    this.spawnQueue = [];
    this.waveActive = false;
    this.isBossWave = false;
    this.isSummonedBoss = false;
    this.bossBanner = null;
    this.bossVignette = 0;
    this.waveDefeatedEnemies = 0;
    this.waveTotalEnemies = 0;
    this.autoWaveTimer = 0;
    this.restartDelay = 0;
    this.callbacks.onBossUpdate(null);
    this.syncBarricadeStats(true);
  }

  enterFarmPreviousWave() {
    if (this.isSummonedBoss) {
      this.callbacks.onToast('⚠️ Boss Avı sırasında dalga değiştirilemez!');
      return false;
    }
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    this.state.maxWave = peakWave;
    if (peakWave <= 1) return false;
    const targetWave = Math.max(1, peakWave - 1);
    this.collectAllGroundDropsInstant();
    this.resetActiveWaveEntities();
    this.state.wave = targetWave;
    this.state.isFarmingWave = true;
    if (this.state.autoWave) {
      this.restartDelay = 0.35;
    }
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    this.callbacks.onSaveRequest();
    this.callbacks.onToast(`🔁 Farm Modu: Dalga ${targetWave} tekrarlanıyor!`);
    return true;
  }

  returnToPeakWave() {
    if (this.isSummonedBoss) {
      this.callbacks.onToast('⚠️ Boss Avı sırasında dalga değiştirilemez!');
      return false;
    }
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    this.collectAllGroundDropsInstant();
    this.resetActiveWaveEntities();
    this.state.wave = peakWave;
    this.state.maxWave = peakWave;
    this.state.isFarmingWave = false;
    if (this.state.autoWave) {
      this.restartDelay = 0.35;
    }
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    this.callbacks.onSaveRequest();
    this.callbacks.onToast(`⏩ Zirve Dalgaya Dönüldü: Dalga ${peakWave}!`);
    return true;
  }

  addScreenShake(amount, isWeaponFire = false) {
    if (this.state?.screenShakeEnabled === false) return;
    if (isWeaponFire && this.state?.weaponFireShakeEnabled === false) return;
    this.screenShake = Math.max(this.screenShake, amount);
  }

  triggerHitstop(duration, minCooldown = 0.24) {
    if (this.hitstopCooldown > 0) return;
    this.hitstopTimer = Math.max(this.hitstopTimer, duration);
    this.hitstopCooldown = minCooldown;
  }

  isLowFx() {
    return Boolean(this.state?.lowFxMode);
  }

  getParticleCap(normalCap) {
    return this.isLowFx() ? Math.min(36, Math.round(normalCap * 0.25)) : normalCap;
  }

  update(rawDt) {
    const clampedRaw = Math.max(0, Math.min(rawDt, 0.05));
    if (this.state?.screenShakeEnabled === false) {
      this.screenShake = 0;
    } else if (this.screenShake > 0) {
      this.screenShake = Math.max(0, this.screenShake - clampedRaw * 18);
    }
    if (this.bossVignette > 0) this.bossVignette = Math.max(0, this.bossVignette - clampedRaw * 1.15);
    if (this.hitstopCooldown > 0) this.hitstopCooldown = Math.max(0, this.hitstopCooldown - clampedRaw);
    if (this.bossBanner) {
      this.bossBanner.life -= clampedRaw;
      if (this.bossBanner.life <= 0) this.bossBanner = null;
    }
    if (this.comboBanner) {
      this.comboBanner.life -= clampedRaw;
      if (this.comboBanner.life <= 0) this.comboBanner = null;
    }

    if (this.hitstopTimer > 0) {
      this.hitstopTimer = Math.max(0, this.hitstopTimer - clampedRaw);
      return;
    }

    const dt = clampedRaw * (this.state.speedMult || 1);
    this.time += dt;
    this._frameBonuses = computeCommanderBonuses(this.state);
    this.syncBarricadeStats(false);
    this.barricadeDisplayHp += (this.barricadeHp - this.barricadeDisplayHp) * Math.min(1, dt * 6.5);
    if (this.barricadeHitFlash > 0) {
      this.barricadeHitFlash = Math.max(0, this.barricadeHitFlash - dt * 5.5);
    }
    if (this.barricadeAcidTimer > 0) {
      this.barricadeAcidTimer = Math.max(0, this.barricadeAcidTimer - dt);
      if (this.barricadeAcidTimer <= 0) this.barricadeAcidStacks = 0;
    }
    if (this.waveActive && !this.isLowFx() && this.barricadeMaxHp > 0) {
      const bPct = this.barricadeHp / this.barricadeMaxHp;
      if (bPct < 0.65 && bPct > 0) {
        this._barricadeFxTimer = (this._barricadeFxTimer || 0) - dt;
        if (this._barricadeFxTimer <= 0 && this.particles.length < 155) {
          const isCritBar = bPct < 0.35;
          this._barricadeFxTimer = isCritBar ? (0.14 + Math.random() * 0.12) : (0.28 + Math.random() * 0.22);
          const bx = WORLD_W / 2 + (Math.random() - 0.5) * (ROAD_RIGHT - ROAD_LEFT - 24);
          this.particles.push({
            x: bx,
            y: BASE_Y - 2 + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 14,
            vy: -20 - Math.random() * 18,
            size: isCritBar ? 4.4 : 3.2,
            color: isCritBar ? '#475569' : '#64748b',
            isSmoke: true,
            life: 0.68,
            maxLife: 0.68,
          });
          if (isCritBar && Math.random() < 0.55) {
            this.particles.push({
              x: bx + (Math.random() - 0.5) * 10,
              y: BASE_Y - 2,
              vx: (Math.random() - 0.5) * 65,
              vy: -40 - Math.random() * 55,
              size: 2.1,
              color: Math.random() < 0.5 ? '#fbbf24' : '#fb923c',
              isSpark: true,
              life: 0.28,
              maxLife: 0.28,
            });
          }
        }
      }
    }
    if (this.killStreakTimer > 0) {
      this.killStreakTimer -= dt;
      if (this.killStreakTimer <= 0) {
        this.killStreakTimer = 0;
        this.killStreak = 0;
      }
    }

    this.updateCommanderAI(dt);
    this.updatePetAI(dt);
    this.updateDrones(dt);
    this.updateDrops(dt);
    this.updateParticles(dt);
    this.updateDeathCorpses(dt);
    this.updateShockwaves(dt);
    this.updateCraters(dt);
    this.updateSplats(dt);
    this.updateLightningArcs(dt);
    this.updateFloatingTexts(dt);
    this.updateProjectiles(dt);
    this.updateEnemyProjectiles(dt);

    if (!this.waveActive && this.restartDelay > 0) {
      this.restartDelay -= rawDt;
      if (this.restartDelay <= 0) {
        this.startWave(false);
      }
    } else if (!this.waveActive && this.state.autoWave) {
      this.autoWaveTimer += rawDt;
      if (this.autoWaveTimer >= 1.5) {
        this.startWave(false);
      }
    }

    if (this.waveActive) {
      if (this.bossHunt) {
        this.bossHunt.timeLeft = Math.max(0, this.bossHunt.timeLeft - dt);
        const secNow = Math.ceil(this.bossHunt.timeLeft);
        if (secNow !== this._bossHuntLastSec) {
          this._bossHuntLastSec = secNow;
          this.callbacks.onHudDirty();
        }
        if (this.bossHunt.timeLeft <= 0) {
          this.failBossHunt('timeout');
          return;
        }
        this.updateBoneSpikeTelegraphs(dt);
        if (!this.waveActive) return;
      }
      if (this.waveDamageStats) {
        this.waveDamageStats.elapsed = (this.waveDamageStats.elapsed || 0) + dt;
      }
      this.updateSpawner(dt);
      this.updateEnemies(dt);
      if (this.waveActive) {
        this.updateTurrets(dt);
        this.checkWaveComplete();
      }
    } else {
      for (let i = 0; i < this.turretRuntime.length; i++) {
        const rt = this.turretRuntime[i];
        const slot = this.state.slots[i];
        rt.recoil = Math.max(0, rt.recoil - dt * 28);
        rt.flash = Math.max(0, rt.flash - dt * 10);
        rt.kickPitch = Math.max(0, (rt.kickPitch || 0) - dt * 10);
        rt.heat = Math.max(0, (rt.heat || 0) - dt * 0.45);
        rt.charge = Math.max(0, (rt.charge || 0) - dt * 2.5);
        if (slot && slot.unlocked && slot.level >= 1) {
          const baseAng = slot.side === 'left' ? 0 : Math.PI;
          const desired = baseAng + Math.sin(this.time * 0.85 + (rt.scanPhase || 0)) * 0.22;
          let dAng = desired - rt.angle;
          while (dAng > Math.PI) dAng -= Math.PI * 2;
          while (dAng < -Math.PI) dAng += Math.PI * 2;
          rt.angle += dAng * Math.min(1, dt * 3.5);
        }
      }
    }
  }

  syncFormationAngles() {
    for (let i = 0; i < this.state.slots.length; i++) {
      const slot = this.state.slots[i];
      const rt = this.turretRuntime[i];
      if (!slot || !rt) continue;
      rt.angle = slot.side === 'left' ? 0 : Math.PI;
      rt.recoil = 0;
      rt.flash = 0;
      rt.kickPitch = 0;
      rt.heat = 0;
      rt.charge = 0;
    }
  }

  applyFormationWithCleanWaveReset(layoutChanged = true) {
    this.syncFormationAngles();
    if (this.waveActive && layoutChanged) {
      this.collectAllGroundDropsInstant();
      this.resetActiveWaveEntities();
      if (this.state.autoWave) {
        this.restartDelay = 0.35;
      }
      this.callbacks.onWaveStateChanged();
      this.callbacks.onHudDirty();
      return true;
    }
    return false;
  }

  selectTargetEnemy(originPos, maxRange, mode = 'first') {
    const ranged = Number.isFinite(maxRange);
    let best = null;
    let bestScore = -Infinity;
    let bestTieY = -Infinity;

    let bestArmored = null;
    let bestArmoredY = -Infinity;

    for (const e of this.enemies) {
      if (e.isEntering) continue;
      if (ranged) {
        const dist = Math.hypot(e.x - originPos.x, e.y - originPos.y);
        if (dist > maxRange) continue;
      }

      if (mode === 'armored') {
        const isProtected = e.armorPct > 0 || e.hitShield > 0 || e.shield > 0 || e.armorBuffTimer > 0;
        if (isProtected && e.y > bestArmoredY) {
          bestArmoredY = e.y;
          bestArmored = e;
        }
        if (e.y > bestTieY) {
          bestTieY = e.y;
          best = e;
        }
      } else if (mode === 'strongest') {
        const effHp = (e.hp || 0) + (e.shield || 0) + (e.isBoss ? 1 : 0);
        if (effHp > bestScore || (effHp === bestScore && e.y > bestTieY)) {
          bestScore = effHp;
          bestTieY = e.y;
          best = e;
        }
      } else if (mode === 'weakest') {
        const hpRatio = (e.hp || 0) / Math.max(1, e.maxHp || 1);
        const invScore = -hpRatio;
        if (invScore > bestScore || (invScore === bestScore && e.y > bestTieY)) {
          bestScore = invScore;
          bestTieY = e.y;
          best = e;
        }
      } else if (mode === 'special') {
        const tier = (e.tacticalRole === 'aura' || e.tacticalRole === 'ranged')
          ? 3
          : (e.tacticalRole === 'splitter' || Boolean(e.biomeSignature))
            ? 2
            : 1;
        if (tier > bestScore || (tier === bestScore && e.y > bestTieY)) {
          bestScore = tier;
          bestTieY = e.y;
          best = e;
        }
      } else {
        if (e.y > bestTieY) {
          bestTieY = e.y;
          best = e;
        }
      }
    }

    return (mode === 'armored' && bestArmored) ? bestArmored : best;
  }

  computeLeadAim(originX, originY, target, projSpeed) {
    if (!target) {
      return { angle: -Math.PI / 2, aimX: originX, aimY: originY - 120 };
    }
    const stopY = BASE_Y - Math.max(12, (target.radius || 14) * 0.72) - 4;
    const isImmobile = Boolean(
      target.atBarricade
      || target.atRangedPos
      || target.y >= stopY
      || (target.landingStun || 0) > 0
      || (target.shiftTelegraphTimer || 0) > 0
      || (target.blinkTelegraphTimer || 0) > 0
    );
    const enrageMult = target.enraged ? 1.35 : 1;
    const hasteMult = (target.hasteTimer || 0) > 0 ? 1.35 : 1;
    const bannerSpeedMult = 1 + (target.bannerSpeedBuff || 0);
    const slowMult = (target.slowTimer || 0) > 0 ? (1 - (target.slowPct || 0)) : 1;
    const vy = isImmobile ? 0 : Math.max(0, (target.speed || 0) * slowMult * enrageMult * hasteMult * bannerSpeedMult * LANE_WALK_SPEED_SCALE);
    const spd = Math.max(120, projSpeed || 560);

    let predY = target.y;
    for (let k = 0; k < 2; k++) {
      const tHit = Math.hypot(target.x - originX, predY - originY) / spd;
      predY = Math.min(stopY, target.y + vy * tHit);
    }
    return {
      angle: Math.atan2(predY - originY, target.x - originX),
      aimX: target.x,
      aimY: predY,
    };
  }

  updateCommanderAI(dt) {
    const c = this.commander;
    // Stay firmly stationed right behind the barricade in the Command Post
    c.x = WORLD_W / 2;
    c.y = BASE_Y + 42;
    c.vx = 0;
    c.vy = 0;
    c.moveBlend = 0;
    c.carryingColor = null;
    c.cooldown = (c.cooldown || 0) - dt;
    c.recoil = Math.max(0, (c.recoil || 0) - dt * 26);
    c.flash = Math.max(0, (c.flash || 0) - dt * 15);

    const cmdMode = getCommanderTargetPriority(this.state);
    const target = this.selectTargetEnemy(c, Infinity, cmdMode);

    const lead = target
      ? this.computeLeadAim(c.x, c.y - 3, target, 560)
      : { angle: -Math.PI / 2, aimX: c.x, aimY: c.y - 160 };
    const desiredAngle = lead.angle;
    let diff = desiredAngle - (c.aimAngle ?? -Math.PI / 2);
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    c.aimAngle = (c.aimAngle ?? -Math.PI / 2) + diff * Math.min(1, dt * 16);
    c.facing = c.aimAngle;

    if (!target) {
      c.cooldown = Math.max(0, c.cooldown);
    } else if (c.cooldown <= 0) {
      const bonuses = this.getFrameBonuses();
      const effRate = Math.max(1, bonuses.cmdFireRate * bonuses.armyFireRateMult);
      const period = 1 / effRate;
      const dmg = getCommanderBarricadeShotDamage(this.state, bonuses);
      const isCrystal = bonuses.weaponSetId === 'crystal' || bonuses.cmdSplash > 0;
      const projColor = isCrystal ? '#5bf0ff' : bonuses.weaponSetId === 'canyon' ? '#fb923c' : '#fde047';
      const cmdSplash = bonuses.cmdSplash || 0;
      let shots = 0;

      while (c.cooldown <= 0 && shots < 3) {
        const shotTarget = shots === 0 ? target : this.selectTargetEnemy(c, Infinity, cmdMode);
        if (!shotTarget) {
          c.cooldown = 0;
          break;
        }
        c.cooldown += period;
        shots += 1;
        c.recoil = 5.5;
        c.flash = 1;
        c.flashSeed = Math.random();

        // Exact world-space barrel tip matching drawCommander's rotated rifle (origin y-3, local x=25.5, y=8.1)
        const cosA = Math.cos(c.aimAngle);
        const sinA = Math.sin(c.aimAngle);
        const fwd = 25.5;
        const side = 8.1;
        const muzzleX = c.x + cosA * fwd - sinA * side;
        const muzzleY = (c.y - 3) + sinA * fwd + cosA * side;
        // Recompute exact firing vector from muzzle to predicted target to eliminate lateral barrel-offset misses
        const shotLead = this.computeLeadAim(muzzleX, muzzleY, shotTarget, 560);
        const shotCos = Math.cos(shotLead.angle);
        const shotSin = Math.sin(shotLead.angle);

        sound.playShot(isCrystal ? 'carbine' : 'ak47');

        this.projectiles.push({
          x: muzzleX,
          y: muzzleY,
          vx: shotCos * 560,
          vy: shotSin * 560,
          angle: shotLead.angle,
          damage: dmg,
          color: projColor,
          ammoType: isCrystal ? 'railgun' : 'rifle',
          weaponId: 'commander_rifle',
          sourceId: 'commander',
          att: null,
          splash: cmdSplash,
          pierceLeft: bonuses.cmdPierce || 0,
          hitIds: (bonuses.cmdPierce || 0) > 0 ? new Set() : null,
          isRocket: cmdSplash > 0,
          detonateDist: cmdSplash > 0 ? Math.max(24, Math.hypot(shotLead.aimX - muzzleX, shotLead.aimY - muzzleY)) : 0,
          traveled: 0,
          age: 0,
          smokeTimer: 0,
          life: 1.25,
        });

        if (!this.isLowFx() && this.particles.length < 150) {
          const ejectAng = c.aimAngle + Math.PI * 0.52 + (Math.random() - 0.5) * 0.35;
          const shellFwd = 11.5;
          const shellSide = 8.6;
          this.particles.push({
            x: c.x + cosA * shellFwd - sinA * shellSide,
            y: (c.y - 3) + sinA * shellFwd + cosA * shellSide,
            vx: Math.cos(ejectAng) * 42,
            vy: Math.sin(ejectAng) * 42,
            z: 8,
            vz: 48,
            bounces: 0,
            size: 3.1,
            color: '#e0b054',
            isShell: true,
            isShotgunHull: false,
            rot: Math.random() * Math.PI * 2,
            vrot: 15,
            life: 0.72,
            maxLife: 0.72,
          });
        }
      }
      if (c.cooldown < -period) c.cooldown = 0;
    }
  }

  updateDrones() {
    // Deprecated: drops now auto-magnet directly to Commander at the barricade
  }

  updateDrops(dt) {
    const collectRadius = 22;
    const magnetX = this.commander.x;
    const magnetY = this.commander.y - 4;

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      if (d.age < 0.36 && d.bounce > 0) {
        // Brief celebratory scatter bounce on the road
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.x < DROP_MIN_X || d.x > DROP_MAX_X) {
          d.vx = -d.vx * 0.45;
        }
        if (d.y < DROP_MIN_Y || d.y > DROP_MAX_Y) {
          d.vy = -d.vy * 0.45;
        }
        d.vx *= 0.92;
        d.vy *= 0.92;
        d.bounce = Math.max(0, d.bounce - dt * 2.4);
        d.x = clampDropX(d.x);
        d.y = clampDropY(d.y);
      } else {
        // Smooth accelerating auto-magnet straight to the Commander
        const dx = magnetX - d.x;
        const dy = magnetY - d.y;
        const dist = Math.hypot(dx, dy);
        const pullSpd = Math.min(680, 260 + Math.max(0, d.age - 0.36) * 760);
        const step = Math.min(dist, pullSpd * dt);
        if (dist > 0.001) {
          d.x += (dx / dist) * step;
          d.y += (dy / dist) * step;
        }
      }

      const dist = Math.hypot(magnetX - d.x, magnetY - d.y);
      if (dist < collectRadius || d.age > 2.2) {
        if (d.kind === 'coin') {
          this.state.gold += d.value;
          sound.playCoin();
          const coinTxt = (this.state?.compactDamageNumbers && d.value >= 1000)
            ? formatCompactCombatNumber(d.value)
            : d.value;
          this.spawnFloatingText(d.x, d.y - 8, `+${coinTxt}🪙`, '#fde047');
        } else if (d.kind === 'bone') {
          this.state.bones += d.value;
          sound.playBone();
          this.spawnFloatingText(d.x, d.y - 10, `+${d.value}🦴`, '#f8fafc');
          this.burstParticles(d.x, d.y, '#e2e8f0', 6);
        }
        this.drops.splice(i, 1);
        this.callbacks.onHudDirty();
        this.callbacks.onSaveRequest();
      }
    }
  }

  updateSpawner(dt) {
    if (this.spawnQueue.length === 0) return;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      const next = this.spawnQueue.shift();
      const extraOpts = {};
      if (Number.isFinite(next.xNorm)) extraOpts.xNorm = next.xNorm;
      if (Number.isFinite(next.rangedStopNorm)) extraOpts.rangedStopNorm = next.rangedStopNorm;
      const hasExtra = Object.keys(extraOpts).length > 0;
      const spawnOpts = hasExtra
        ? (next.bossOpts ? { ...next.bossOpts, ...extraOpts } : extraOpts)
        : (next.bossOpts || null);
      this.spawnEnemy(next.type, next.scale, spawnOpts);
      this.spawnTimer = this.spawnQueue.length > 0 ? this.spawnQueue[0].delay : 0;
    }
  }

  spawnEnemy(typeId, hpScale, bossOpts = null) {
    const def = ENEMY_TYPES[typeId] || ENEMY_TYPES.walker;
    const isBoss = Boolean(def.isBoss);
    const bossRole = isBoss ? (bossOpts?.bossRole || 'lord') : null;
    const bossScaleMult = isBoss ? (bossRole === 'vanguard' ? 0.88 : 1.0) : 1.0;
    const effRadius = isBoss ? Math.round(def.radius * (bossRole === 'vanguard' ? 0.90 : 1.0)) : def.radius;
    const lanePad = effRadius + 10;
    const randX = Number.isFinite(bossOpts?.xNorm) ? bossOpts.xNorm : Math.random();
    const x = isBoss
      ? (ROAD_LEFT + ROAD_RIGHT) / 2 + (randX - 0.5) * 16
      : ROAD_LEFT + lanePad + randX * (ROAD_RIGHT - ROAD_LEFT - lanePad * 2);
    const y = isBoss ? 68 : -effRadius - 10;
    const w = this.state.wave;
    const rewardScale = getWaveRewardScale(w);
    const maxHp = Math.round(def.hp * hpScale);
    const bossTier = def.bossTier || (isBoss ? 1 : 0);
    const bossArchetype = def.bossArchetype || (bossTier >= 2 ? 'crystal' : 'canyon');
    const bossName = (isBoss && bossOpts?.bossName) ? bossOpts.bossName : def.name;
    const themeColor = bossOpts?.regionAccent || def.color || (bossTier >= 2 ? '#22d3ee' : '#ef4444');

    const isPreview = Boolean(bossOpts?.isPreview);
    if (!isPreview && BESTIARY_BY_ID[typeId]) {
      if (!this.state.bestiary) {
        this.state.bestiary = { discovered: { walker: true }, kills: {}, claimed: {} };
      }
      if (!this.state.bestiary.discovered[typeId]) {
        this.state.bestiary.discovered[typeId] = true;
        this.callbacks.onToast(`📖 Yeni Keşif: ${def.name}!`);
        this.callbacks.onHudDirty();
        this.callbacks.onSaveRequest();
      }
    }

    if (isBoss) {
      this.bossBanner = { name: bossName, tier: bossTier, role: bossRole, life: 2.5, maxLife: 2.5 };
      this.bossVignette = 0.8;
      this.bossVignetteColor = themeColor;
    }

    this.enemies.push({
      id: Math.random(),
      typeId,
      rigId: def.rigId || typeId,
      visualScale: bossOpts?.visualScale || def.visualScale || 1.0,
      biomeSignature: def.biomeSignature || null,
      name: bossName,
      bossRole,
      bossArchetype,
      bossScaleMult,
      isPreview,
      isClone: Boolean(bossOpts?.isClone),
      hasShifted: Boolean(bossOpts?.isClone),
      shiftTelegraphTimer: 0,
      shiftTargetX: 0,
      shiftTargetY: 0,
      regionId: bossOpts?.regionId || null,
      x,
      y,
      radius: effRadius,
      speed: def.speed,
      hp: maxHp,
      displayHp: maxHp,
      maxHp,
      reward: Math.max(1, Math.round(def.reward * rewardScale)),
      damage: def.damage,
      color: def.color,
      shirtColor: def.shirtColor,
      helmet: Boolean(def.helmet),
      isBoss,
      bossTier,
      bossPhase: isBoss ? 1 : 0,
      shield: 0,
      maxShield: 0,
      shieldType: null,
      hitShield: def.shieldHits || 0,
      maxHitShield: def.shieldHits || 0,
      armorPct: def.armorPct || 0,
      fireImmune: Boolean(def.fireImmune),
      hasteTimer: 0,
      lavaArmorActive: false,
      armorBuffTimer: 0,
      vulnerableTimer: 0,
      vulnMult: 1.35,
      regenTimer: 0,
      regenPctPerSec: 0,
      regenTickAccum: 0,
      blinkTimer: 0,
      blinkTelegraphTimer: 0,
      blinkTargetX: 0,
      blinkTargetY: 0,
      blinkCooldown: 0,
      blinkUsesLeft: 0,
      enraged: false,
      hitFlash: 0,
      blastFlash: 0,
      blastColor: '#fb923c',
      hitSquash: 0,
      hitKnockY: 0,
      hitRecoil: 0,
      wobble: Math.random() * Math.PI * 2,
      walkPhase: Math.random() * Math.PI * 2,
      walkBlend: 1,
      lastStepIndex: 0,
      lastStepSign: 1,
      moteTimer: 0,
      isEntering: isBoss,
      dropZ: isBoss ? 245 : 0,
      dropVel: isBoss ? 40 : 0,
      landingStun: 0,
      slowTimer: 0,
      slowPct: 0,
      kbCooldown: 0,
      kbStacks: 0,
      kbDecayTimer: 0,
      kbImmuneTimer: 0,
      burnTimer: 0,
      burnDps: 0,
      burnStacks: 0,
      burnTickAccum: 0,
      poisonTimer: 0,
      poisonPct: 0,
      poisonVuln: 0,
      poisonTickAccum: 0,
      goldBonusPct: 0,
      goldTagged: false,
      tacticalRole: def.tacticalRole || null,
      isSwarmMite: Boolean(def.isSwarmMite),
      rangedStopY: def.tacticalRole === 'ranged'
        ? Math.round((def.rangedStopYMin || 180) + (Number.isFinite(bossOpts?.rangedStopNorm) ? bossOpts.rangedStopNorm : Math.random()) * ((def.rangedStopYMax || 215) - (def.rangedStopYMin || 180)))
        : 0,
      atRangedPos: false,
      bannerArmorBuff: 0,
      bannerSpeedBuff: 0,
      bannerBuffed: false,
      splitCount: def.splitCount || 0,
      splitType: def.splitType || null,
      splitHpRatio: def.splitHpRatio || 0,
      atBarricade: false,
      attackCooldown: 0.25,
      attackInterval: def.attackInterval || 1.0,
      attackLunge: 0,
    });
  }

  /**
   * Read-only verification/preview helper to put the Barricade into critical/damaged state without mutating localStorage.
   */
  previewBarricadeHit(targetHpPct = 0.24) {
    this.syncBarricadeStats(true);
    const pct = Math.max(0.05, Math.min(1, Number(targetHpPct) || 0.24));
    this.barricadeHp = Math.max(1, Math.round(this.barricadeMaxHp * pct));
    this.barricadeDisplayHp = this.barricadeHp;
    this.barricadeLowWarned = pct < 0.30;
    this.barricadeHitFlash = 0.85;
    this.callbacks.onHudDirty();
    return this.barricadeHp;
  }

  /**
   * Read-only verification/preview helper to inspect a Boss archetype in battle without mutating localStorage.
   */
  previewBossSpawn(bossTypeId, role = 'lord') {
    const def = ENEMY_TYPES[bossTypeId];
    if (!def || !def.isBoss) return null;
    const region = CAMPAIGN_REGIONS.find((r) => r.lordBossType === bossTypeId || r.vanguardBossType === bossTypeId);
    const wave = region ? (role === 'vanguard' ? Math.max(1, region.endWave - 10) : region.endWave) : this.state.wave;
    const hpScale = getWaveBossScale(wave) * (role === 'vanguard' ? 0.65 : 1.0);
    this.enemies = [];
    this.spawnQueue = [];
    this.waveActive = true;
    this.spawnEnemy(bossTypeId, hpScale, {
      isPreview: true,
      bossRole: role,
      bossName: region ? (role === 'vanguard' ? region.vanguardName : region.lordName) : def.name,
      regionId: region?.id || null,
      regionAccent: region?.accent || def.color,
    });
    const spawned = this.enemies[this.enemies.length - 1];
    if (spawned) {
      spawned.isEntering = false;
      spawned.dropZ = 0;
      spawned.dropVel = 0;
      spawned.landingStun = 0;
      spawned.y = 148;
      this.callbacks.onBossUpdate(spawned);
    }
    return spawned;
  }

  /**
   * Read-only verification/preview helper to display biome signature units without mutating localStorage.
   */
  previewBiomeUnits(biomeId) {
    const reg = CAMPAIGN_REGIONS.find((r) => r.id === biomeId);
    if (!reg || !reg.signatureType) return [];
    const midWave = Math.max(1, Math.round((reg.startWave + reg.endWave) / 2));
    const hpScale = getWaveNormalScale(midWave);
    this.enemies = [];
    this.spawnQueue = [];
    this.waveActive = true;

    this.spawnEnemy(reg.signatureType, hpScale, { isPreview: true });
    const sig = this.enemies[this.enemies.length - 1];
    if (sig) {
      sig.x = 195;
      sig.y = 195;
      if (sig.biomeSignature === 'cosmic') {
        sig.hasShifted = true;
        sig.shiftTelegraphTimer = 0.75;
        sig.shiftTargetX = 238;
        sig.shiftTargetY = 248;
      }
    }
    this.spawnEnemy('walker', hpScale, { isPreview: true });
    const w1 = this.enemies[this.enemies.length - 1];
    if (w1) { w1.x = 148; w1.y = 225; }

    this.spawnEnemy('runner', hpScale, { isPreview: true });
    const r1 = this.enemies[this.enemies.length - 1];
    if (r1) { r1.x = 242; r1.y = 235; }
    return this.enemies;
  }

  updateEnemies(dt) {
    // Banner Bearer aura pass (non-stacking; ignores other Banner Bearers)
    for (let i = 0; i < this.enemies.length; i++) {
      const en = this.enemies[i];
      en.bannerArmorBuff = 0;
      en.bannerSpeedBuff = 0;
      en.bannerBuffed = false;
    }
    for (let i = 0; i < this.enemies.length; i++) {
      const src = this.enemies[i];
      if (src.tacticalRole !== 'aura' || src.isEntering || src.hp <= 0) continue;
      const def = ENEMY_TYPES[src.typeId] || ENEMY_TYPES.banner_bearer;
      const r = def?.auraRadius || 92;
      const r2 = r * r;
      const normArmor = def?.auraArmorPct || 22;
      const normSpeed = def?.auraSpeedPct || 0.15;
      const bossArmor = def?.auraBossArmorPct || 10;
      for (let j = 0; j < this.enemies.length; j++) {
        if (i === j) continue;
        const dst = this.enemies[j];
        if (dst.isEntering || dst.isBonePillar || dst.tacticalRole === 'aura' || dst.hp <= 0) continue;
        const dx = dst.x - src.x;
        const dy = dst.y - src.y;
        if (dx * dx + dy * dy <= r2) {
          dst.bannerBuffed = true;
          if (dst.isBoss) {
            dst.bannerArmorBuff = Math.max(dst.bannerArmorBuff, bossArmor);
          } else {
            dst.bannerArmorBuff = Math.max(dst.bannerArmorBuff, normArmor);
            dst.bannerSpeedBuff = Math.max(dst.bannerSpeedBuff, normSpeed);
          }
        }
      }
    }

    let bossRef = null;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.displayHp += (e.hp - e.displayHp) * Math.min(1, dt * 8.5);
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 8);
      if (e.blastFlash > 0) e.blastFlash = Math.max(0, e.blastFlash - dt * 5.2);
      if (e.hitSquash > 0) e.hitSquash = Math.max(0, e.hitSquash - dt * 6.5);
      if (e.isBonePillar) {
        e.eruptAnim = Math.max(0, (e.eruptAnim || 0) - dt * 4.5);
        continue;
      }
      if (e.hitKnockY < 0) e.hitKnockY *= Math.max(0, 1 - dt * 14);
      if (e.hitRecoil) {
        e.hitRecoil *= Math.max(0, 1 - dt * 16);
        if (Math.abs(e.hitRecoil) < 0.002) e.hitRecoil = 0;
      }

      if (e.isEntering) {
        e.dropVel += 1450 * dt;
        e.dropZ -= e.dropVel * dt;
        if (e.dropZ <= 0) {
          e.dropZ = 0;
          e.isEntering = false;
          e.landingStun = 0.30;
          e.hitSquash = 1.18;
          const isT2 = (e.bossTier || 1) >= 2;
          this.screenShake = Math.max(this.screenShake, isT2 ? 18 : 14);
          this.bossVignette = 1.0;
          sound.playBossLand(e.bossTier || 1);
          this.craters.push({
            x: e.x,
            y: e.y + 14,
            radius: isT2 ? 46 : 38,
            isT2,
            seed: Math.random(),
            life: 14,
            maxLife: 14,
          });
          this.shockwaves.push({
            x: e.x,
            y: e.y + 12,
            radius: isT2 ? 104 : 88,
            color: isT2 ? '#22d3ee' : '#f97316',
            perspective: true,
            life: 0.48,
            maxLife: 0.48,
          });
          this.shockwaves.push({
            x: e.x,
            y: e.y + 12,
            radius: isT2 ? 64 : 54,
            color: '#ffffff',
            perspective: true,
            life: 0.28,
            maxLife: 0.28,
          });
          for (let d = 0; d < 16 && this.particles.length < 180; d++) {
            const ang = (Math.PI * 2 * d) / 16 + (Math.random() - 0.5) * 0.3;
            const spd = 38 + Math.random() * 58;
            this.particles.push({
              x: e.x + Math.cos(ang) * 14,
              y: e.y + 14 + Math.sin(ang) * 7,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd * 0.48,
              size: 4.5 + Math.random() * 3.5,
              color: '#c2b098',
              isSmoke: true,
              life: 0.45 + Math.random() * 0.25,
              maxLife: 0.7,
            });
          }
          for (let p = 0; p < 14 && this.particles.length < 180; p++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 65 + Math.random() * 105;
            this.particles.push({
              x: e.x + Math.cos(ang) * 10,
              y: e.y + 14,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd * 0.52 - 35,
              size: 2.4 + Math.random() * 1.8,
              color: p % 2 === 0 ? (isT2 ? '#67e8f9' : '#fb923c') : '#94a3b8',
              life: 0.32 + Math.random() * 0.22,
              maxLife: 0.54,
            });
          }
        }
        bossRef = e;
        continue;
      }

      if (e.slowTimer > 0) {
        e.slowTimer = Math.max(0, e.slowTimer - dt);
        if (e.slowTimer === 0) e.slowPct = 0;
      }
      if (e.kbCooldown > 0) e.kbCooldown = Math.max(0, e.kbCooldown - dt);
      if (e.kbImmuneTimer > 0) e.kbImmuneTimer = Math.max(0, e.kbImmuneTimer - dt);
      if (e.kbDecayTimer > 0) {
        e.kbDecayTimer = Math.max(0, e.kbDecayTimer - dt);
        if (e.kbDecayTimer === 0) e.kbStacks = 0;
      }
      if (e.hasteTimer > 0) {
        e.hasteTimer = Math.max(0, e.hasteTimer - dt);
      }
      if (e.armorBuffTimer > 0) {
        e.armorBuffTimer = Math.max(0, e.armorBuffTimer - dt);
      }
      if (e.vulnerableTimer > 0) {
        e.vulnerableTimer = Math.max(0, e.vulnerableTimer - dt);
      }

      if (e.attackLunge > 0) e.attackLunge = Math.max(0, e.attackLunge - dt * 5.5);
      const stopY = BASE_Y - Math.max(12, e.radius * 0.72) - 4;
      if (e.landingStun > 0) {
        e.landingStun = Math.max(0, e.landingStun - dt);
        e.walkBlend = Math.max(0, (e.walkBlend ?? 1) - dt * 10);
      } else if (e.shiftTelegraphTimer > 0) {
        e.walkBlend = Math.max(0, (e.walkBlend ?? 1) - dt * 12);
        e.shiftTelegraphTimer = Math.max(0, e.shiftTelegraphTimer - dt);
        if (e.shiftTelegraphTimer <= 0) {
          this.burstParticles(e.x, e.y, '#c084fc', 12);
          this.shockwaves.push({
            x: e.x,
            y: e.y + 4,
            radius: 34,
            color: '#c084fc',
            perspective: true,
            life: 0.28,
            maxLife: 0.28,
          });
          e.x = e.shiftTargetX;
          e.y = e.shiftTargetY;
          e.landingStun = 0.14;
          e.hitSquash = 0.75;
          sound.playZap();
          this.burstParticles(e.x, e.y, '#e879f9', 12);
          // Spawn 1 rapid cosmic split clone beside the shifted shifter
          const cloneScale = e.maxHp / Math.max(1, ENEMY_TYPES.cosmic_shifter?.hp || 48);
          this.spawnEnemy('cosmic_shifter', cloneScale * 0.35, { isPreview: e.isPreview, isClone: true, visualScale: 0.80 });
          const clone = this.enemies[this.enemies.length - 1];
          if (clone) {
            const roadMid = (ROAD_LEFT + ROAD_RIGHT) / 2;
            const offsetDir = e.x > roadMid ? -24 : 24;
            clone.x = Math.max(ROAD_LEFT + 16, Math.min(ROAD_RIGHT - 16, e.x + offsetDir));
            clone.y = Math.min(stopY - 6, e.y + 6);
            clone.reward = Math.max(1, Math.round(e.reward * 0.4));
            if (!this.isSummonedBoss && !e.isPreview) this.waveTotalEnemies += 1;
            this.burstParticles(clone.x, clone.y, '#d8b4fe', 8);
          }
        }
      } else if (e.blinkTelegraphTimer > 0) {
        e.walkBlend = Math.max(0, (e.walkBlend ?? 1) - dt * 12);
        e.blinkTelegraphTimer = Math.max(0, e.blinkTelegraphTimer - dt);
        if (e.blinkTelegraphTimer <= 0) {
          this.burstParticles(e.x, e.y, '#c084fc', 16);
          this.shockwaves.push({
            x: e.x,
            y: e.y + 6,
            radius: 56,
            color: '#c084fc',
            perspective: true,
            life: 0.34,
            maxLife: 0.34,
          });
          e.x = e.blinkTargetX;
          e.y = e.blinkTargetY;
          e.landingStun = 0.28;
          e.hitSquash = 0.85;
          this.screenShake = Math.max(this.screenShake, 7.5);
          sound.playBossPhase(2, e.bossTier || 5);
          this.shockwaves.push({
            x: e.x,
            y: e.y + 8,
            radius: 78,
            color: '#e879f9',
            perspective: true,
            life: 0.38,
            maxLife: 0.38,
          });
          this.burstParticles(e.x, e.y, '#e879f9', 18);
        }
      } else if (e.tacticalRole === 'ranged' && e.y >= Math.min(stopY, e.rangedStopY > 0 ? e.rangedStopY : stopY)) {
        const rangedY = Math.min(stopY, e.rangedStopY > 0 ? e.rangedStopY : stopY);
        e.y = rangedY;
        e.atRangedPos = true;
        e.atBarricade = false;
        e.walkBlend = Math.max(0, (e.walkBlend ?? 1) - dt * 10);
        e.attackCooldown -= dt;
        if (e.attackCooldown <= 0) {
          e.attackCooldown = (e.attackInterval || 2.15) * (e.slowTimer > 0 ? 1 + (e.slowPct || 0) * 0.45 : 1.0);
          e.attackLunge = 1.0;
          const regInfo = getRegionProgressForWave(this.state.wave);
          const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.15 : 1;
          const spitterDef = ENEMY_TYPES[e.typeId] || ENEMY_TYPES.acid_spitter;
          const acidDmg = (e.damage || 11) * cycleMult;
          const tx = Math.max(ROAD_LEFT + 18, Math.min(ROAD_RIGHT - 18, e.x));
          const dx = tx - e.x;
          const dy = Math.max(30, BASE_Y - (e.y + 4));
          const dist = Math.hypot(dx, dy);
          const spd = 250;
          this.enemyProjectiles.push({
            kind: 'acid',
            x: e.x,
            y: e.y + 4,
            vx: (dx / dist) * spd,
            vy: (dy / dist) * spd,
            damage: acidDmg,
            armorShredPct: spitterDef?.acidArmorShredPct || 10,
            armorShredDur: spitterDef?.acidArmorDuration || 4.0,
            maxStacks: spitterDef?.acidArmorMaxStacks || 2,
            sourceEnemy: e,
            life: 2.2,
          });
          if (!this.isLowFx() && this.particles.length < 150) {
            this.burstParticles(e.x, e.y - 2, '#a3e635', 3);
          }
        }
      } else if (e.y >= stopY) {
        e.y = stopY;
        e.atRangedPos = false;
        e.atBarricade = true;
        e.walkBlend = Math.max(0, (e.walkBlend ?? 1) - dt * 10);
        e.attackCooldown -= dt;
        if (e.attackCooldown <= 0) {
          e.attackCooldown = (e.attackInterval || 1.0) * (e.enraged ? 0.78 : 1.0) * (e.slowTimer > 0 ? 1 + (e.slowPct || 0) * 0.45 : 1.0);
          e.attackLunge = 1.0;
          e.barricadeHits = (e.barricadeHits || 0) + 1;
          const siegeRamp = 1 + Math.min(1.20, Math.max(0, e.barricadeHits - 2) * 0.12);
          const regInfo = getRegionProgressForWave(this.state.wave);
          const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.15 : 1;
          const roleMult = e.isBoss && e.bossRole === 'vanguard' ? 0.82 : 1.0;
          const rawDmg = (e.damage || 10) * roleMult * cycleMult * siegeRamp;
          const effBarricadeArmor = Math.max(0, (this.barricadeArmorPct || 0) - (this.barricadeAcidStacks || 0) * 10);
          const mitigated = Math.max(1, Math.round(rawDmg * (1 - effBarricadeArmor / 100)));
          const remainingHp = this.damageBarricade(mitigated, e);
          if (remainingHp <= 0) {
            this.triggerBarricadeBreach(e);
            return;
          }
        }
      } else {
        e.atBarricade = false;
        e.atRangedPos = false;
        const effStopY = (e.tacticalRole === 'ranged' && e.rangedStopY > 0) ? Math.min(stopY, e.rangedStopY) : stopY;
        const enrageMult = e.enraged ? 1.35 : 1;
        const hasteMult = e.hasteTimer > 0 ? 1.35 : 1;
        const bannerSpeedMult = 1 + (e.bannerSpeedBuff || 0);
        const effSpeed = (e.slowTimer > 0 ? e.speed * (1 - e.slowPct) : e.speed) * enrageMult * hasteMult * bannerSpeedMult * LANE_WALK_SPEED_SCALE;
        const distMoved = effSpeed * dt;
        e.y = Math.min(effStopY, e.y + distMoved);
        const isT2 = (e.bossTier || 1) >= 2;
        const strideRate = e.isBoss ? (isT2 ? 0.17 : 0.19) : e.rigId === 'runner' ? 0.21 : e.rigId === 'armored' ? 0.24 : 0.26;
        e.walkPhase = (e.walkPhase ?? e.wobble) + distMoved * strideRate;
        e.wobble = e.walkPhase;
        e.walkBlend = Math.min(1, (e.walkBlend ?? 1) + dt * 6);

        if (
          e.biomeSignature === 'cosmic'
          && !e.hasShifted
          && !e.isClone
          && e.y < BASE_Y - 135
          && (e.y >= 210 || (e.hp <= e.maxHp * 0.60 && e.y >= 110))
        ) {
          e.hasShifted = true;
          e.shiftTelegraphTimer = 0.45;
          const roadMid = (ROAD_LEFT + ROAD_RIGHT) / 2;
          const destX = e.x < roadMid
            ? ROAD_RIGHT - 36 + (Math.random() - 0.5) * 14
            : ROAD_LEFT + 36 + (Math.random() - 0.5) * 14;
          e.shiftTargetX = Math.max(ROAD_LEFT + 22, Math.min(ROAD_RIGHT - 22, destX));
          e.shiftTargetY = Math.min(BASE_Y - 115, e.y + 36);
        }

        if (e.isBoss && e.bossArchetype === 'cosmic' && e.bossPhase >= 2 && e.blinkUsesLeft > 0) {
          e.blinkCooldown -= dt;
          if (e.blinkCooldown <= 0 && e.y < BASE_Y - 140) {
            e.blinkUsesLeft -= 1;
            e.blinkCooldown = 4.6;
            e.blinkTelegraphTimer = 0.85;
            const roadMid = (ROAD_LEFT + ROAD_RIGHT) / 2;
            const targetX = e.x < roadMid
              ? ROAD_RIGHT - 48 + (Math.random() - 0.5) * 14
              : ROAD_LEFT + 48 + (Math.random() - 0.5) * 14;
            e.blinkTargetX = Math.max(ROAD_LEFT + 34, Math.min(ROAD_RIGHT - 34, targetX));
            e.blinkTargetY = Math.min(BASE_Y - 125, e.y + 22);
          }
        }

        if (e.typeId === 'boss_bone' && !e.isEntering && this.bossHunt) {
          e.boneSpikeCooldown = (e.boneSpikeCooldown ?? 8.5) - dt;
          if (e.boneSpikeCooldown <= 0) {
            e.boneSpikeCooldown = e.bossPhase >= 3 ? 9.0 : 11.5;
            this.queueBoneSpikes(e, [-48, 48], 46);
          }
        }

        const stepIdx = Math.floor(e.walkPhase / Math.PI);
        if (stepIdx !== e.lastStepIndex) {
          e.lastStepIndex = stepIdx;
          const stepSign = stepIdx % 2 === 0 ? 1 : -1;
          e.lastStepSign = stepSign;
          if (e.isBoss) {
            this.screenShake = Math.max(this.screenShake, isT2 ? 2.6 : 1.8);
            sound.playBossStep(e.bossTier || 1);
            if (!this.isLowFx()) {
              for (let k = 0; k < 2 && this.particles.length < 165; k++) {
                this.particles.push({
                  x: e.x + stepSign * (11 + k * 5) + (Math.random() - 0.5) * 6,
                  y: e.y + e.radius * 0.65,
                  vx: stepSign * (12 + Math.random() * 16),
                  vy: -6 - Math.random() * 10,
                  size: 3.4 + Math.random() * 2,
                  color: '#b8a894',
                  isSmoke: true,
                  life: 0.32 + Math.random() * 0.16,
                  maxLife: 0.48,
                });
              }
            }
          } else if (!this.isLowFx() && this.particles.length < 145) {
            if (e.typeId === 'magma_brute' && Math.random() < 0.45) {
              this.particles.push({
                x: e.x + stepSign * 6,
                y: e.y + e.radius * 0.58,
                vx: stepSign * (8 + Math.random() * 10),
                vy: -14 - Math.random() * 10,
                size: 2.1,
                color: '#fb923c',
                isSpark: true,
                life: 0.24,
                maxLife: 0.24,
              });
            } else if (e.tacticalRole === 'ranged' && Math.random() < 0.30) {
              this.particles.push({
                x: e.x + stepSign * 5,
                y: e.y + e.radius * 0.58,
                vx: stepSign * 6,
                vy: -4,
                size: 2.0,
                color: '#a3e635',
                life: 0.26,
                maxLife: 0.26,
              });
            } else {
              const isHeavyOrFast = e.typeId === 'armored' || e.typeId === 'runner'
                || e.tacticalRole === 'aura' || e.tacticalRole === 'splitter';
              const chance = isHeavyOrFast ? 0.45 : 0.22;
              if (Math.random() < chance) {
                this.particles.push({
                  x: e.x + stepSign * 5,
                  y: e.y + e.radius * 0.58,
                  vx: stepSign * 8,
                  vy: -5,
                  size: 2.2,
                  color: '#a89a88',
                  isSmoke: true,
                  life: 0.24,
                  maxLife: 0.24,
                });
              }
            }
          }
        }
      }

      if (e.isBoss) {
        e.moteTimer -= dt;
        if (e.moteTimer <= 0) {
          e.moteTimer = 0.10;
          if (this.particles.length < 170) {
            const isT2 = (e.bossTier || 1) >= 2;
            const moteColor = e.bossArchetype === 'bio'
              ? '#86efac'
              : e.bossArchetype === 'magma'
                ? '#fb923c'
                : e.bossArchetype === 'cosmic'
                  ? '#d8b4fe'
                  : isT2 ? '#67e8f9' : '#fb923c';
            this.particles.push({
              x: e.x + (Math.random() - 0.5) * e.radius * 1.9,
              y: e.y + (Math.random() - 0.3) * e.radius * 0.9,
              vx: (Math.random() - 0.5) * 14,
              vy: -24 - Math.random() * 20,
              size: isT2 ? 2.4 : 2.0,
              color: moteColor,
              isMote: true,
              life: 0.55 + Math.random() * 0.35,
              maxLife: 0.9,
            });
          }
        }

        // Biyo-Titan regeneration tick
        if (e.regenTimer > 0 && e.hp > 0 && e.hp < e.maxHp) {
          e.regenTimer = Math.max(0, e.regenTimer - dt);
          e.regenTickAccum += dt;
          if (e.regenTickAccum >= 0.5) {
            e.regenTickAccum -= 0.5;
            const healAmt = Math.max(1, Math.round(e.maxHp * (e.regenPctPerSec || 0.025) * 0.5));
            const actualHeal = Math.min(e.maxHp - e.hp, healAmt);
            if (actualHeal > 0) {
              e.hp += actualHeal;
              if (this.floatingTexts.length < 64) {
                this.floatingTexts.push({
                  x: e.x + (Math.random() - 0.5) * 26,
                  y: e.y - e.radius * 0.95,
                  text: `+${formatCompactCombatNumber(actualHeal)}`,
                  color: '#4ade80',
                  scale: 0.95,
                  isCrit: false,
                  life: 0.55,
                  maxLife: 0.55,
                });
              }
              if (this.particles.length < 165) {
                this.particles.push({
                  x: e.x + (Math.random() - 0.5) * e.radius,
                  y: e.y,
                  vx: (Math.random() - 0.5) * 18,
                  vy: -28 - Math.random() * 14,
                  size: 2.6,
                  color: '#4ade80',
                  life: 0.35,
                  maxLife: 0.35,
                });
              }
            }
          }
        } else if (e.regenTimer > 0) {
          e.regenTimer = Math.max(0, e.regenTimer - dt);
        }
      }

      // Fire burn DoT tick
      if (e.burnTimer > 0) {
        e.burnTimer = Math.max(0, e.burnTimer - dt);
        if (e.burnTimer === 0) {
          e.burnDps = 0;
          e.burnStacks = 0;
        } else {
          e.burnTickAccum += dt;
          if (e.burnTickAccum >= 0.45) {
            e.burnTickAccum -= 0.45;
            const burnDmg = Math.max(1, Math.round(e.burnDps * 0.45));
            if (this.particles.length < 130) {
              this.particles.push({
                x: e.x + (Math.random() - 0.5) * e.radius,
                y: e.y - 2,
                vx: (Math.random() - 0.5) * 14,
                vy: -22 - Math.random() * 14,
                size: 2.4,
                color: '#fb923c',
                life: 0.25,
                maxLife: 0.25,
              });
            }
            if (!this.damageEnemy(i, burnDmg, '#fb923c', false, e.burnSourceId || null, { isDoT: true })) {
              continue;
            }
          }
        }
      }

      // Poison % max HP DoT tick
      if (e.poisonTimer > 0) {
        e.poisonTimer = Math.max(0, e.poisonTimer - dt);
        if (e.poisonTimer === 0) e.poisonVuln = 0;
        e.poisonTickAccum += dt;
        if (e.poisonTickAccum >= 0.5) {
          e.poisonTickAccum -= 0.5;
          const rateScale = e.isBoss ? 0.45 : 1;
          const poisonDmg = Math.max(1, Math.round(e.maxHp * e.poisonPct * rateScale * 0.5));
          if (this.particles.length < 130) {
            this.particles.push({
              x: e.x + (Math.random() - 0.5) * e.radius,
              y: e.y,
              vx: (Math.random() - 0.5) * 12,
              vy: -16 - Math.random() * 12,
              size: 2.3,
              color: '#4ade80',
              life: 0.28,
              maxLife: 0.28,
            });
          }
          if (!this.damageEnemy(i, poisonDmg, '#4ade80', false, e.poisonSourceId || null, { isDoT: true, bypassArmor: true })) {
            continue;
          }
        }
      }

      if (e.isBoss) bossRef = e;
    }
    this.callbacks.onBossUpdate(bossRef);
  }

  updateTurrets(dt) {
    for (let i = 0; i < this.state.slots.length; i++) {
      const slot = this.state.slots[i];
      const rt = this.turretRuntime[i];
      if (!rt) continue;
      rt.recoil = Math.max(0, rt.recoil - dt * 32);
      rt.flash = Math.max(0, rt.flash - dt * 12);
      rt.kickPitch = Math.max(0, (rt.kickPitch || 0) - dt * 11.5);
      rt.heat = Math.max(0, (rt.heat || 0) - dt * 0.42);

      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;

      rt.cooldown -= dt;
      const pos = getSlotPosition(slot);
      const spec = getWeaponSpecBonuses(def.id, slot.level, this.state.weaponSpecs);
      const effRange = def.range * (1 + (spec.rangePct || 0));
      const mode = getWeaponTargetPriority(this.state, def.id);
      const target = this.selectTargetEnemy(pos, effRange, mode);

      if (target) {
        const ammoType = def.ammoType || 'pistol';
        const cmdBonuses = this.getFrameBonuses();
        const effRate = Math.max(0.1, getWeaponFireRate(def, slot.level, this.state.weaponSpecs) * cmdBonuses.armyFireRateMult);
        const period = 1 / effRate;
        if (ammoType === 'railgun' || ammoType === 'cosmic') {
          const chargeWin = Math.max(0.22, period * 0.55);
          rt.charge = rt.cooldown > 0 ? Math.max(0, Math.min(1, 1 - rt.cooldown / chargeWin)) : 1;
        } else {
          rt.charge = 0;
        }
        let lead = this.computeLeadAim(pos.x, pos.y, target, def.projectileSpeed);
        rt.angle = lead.angle;
        if (rt.cooldown <= 0) {
          let shots = 0;
          while (rt.cooldown <= 0 && shots < 4) {
            const shotTarget = shots === 0 ? target : this.selectTargetEnemy(pos, effRange, mode);
            if (!shotTarget) {
              rt.cooldown = 0;
              break;
            }
            if (shots > 0) {
              lead = this.computeLeadAim(pos.x, pos.y, shotTarget, def.projectileSpeed);
              rt.angle = lead.angle;
            }
            rt.cooldown += period;
            shots += 1;
            rt.recoil = ammoType === 'rocket' || ammoType === 'thermobaric' ? 11.5
              : ammoType === 'sniper' || ammoType === 'railgun' ? 10.5
              : ammoType === 'buckshot' || ammoType === 'slug_buck' ? 9.4
              : ammoType === 'rifle' ? 6.2
              : ammoType === 'minigun' || ammoType === 'cosmic' ? 3.5
              : 4.2;
            rt.kickPitch = (ammoType === 'buckshot' || ammoType === 'slug_buck') ? 0.22
              : (ammoType === 'rocket' || ammoType === 'thermobaric') ? 0.18
              : (ammoType === 'sniper' || ammoType === 'railgun') ? 0.16
              : ammoType === 'rifle' ? 0.08
              : 0.045;
            const heatAdd = def.id === 'minigun' ? 0.13
              : def.id === 'lmg' ? 0.09
              : (def.id === 'uzi' || def.id === 'smg' || ammoType === 'cosmic') ? 0.06
              : 0;
            if (heatAdd > 0) rt.heat = Math.min(1, (rt.heat || 0) + heatAdd);
            rt.charge = 0;
            rt.flash = 1;
            rt.flashSeed = Math.random();
            this.fireWeapon(pos, lead.angle, def, slot.level, spec, { aimX: lead.aimX, aimY: lead.aimY });
          }
          if (rt.cooldown < -period) rt.cooldown = 0;
        }
      } else {
        rt.cooldown = Math.max(0, rt.cooldown);
        rt.charge = Math.max(0, (rt.charge || 0) - dt * 3.0);
        const baseAng = slot.side === 'left' ? 0 : Math.PI;
        const desired = baseAng + Math.sin(this.time * 0.85 + (rt.scanPhase || 0)) * 0.22;
        let dAng = desired - rt.angle;
        while (dAng > Math.PI) dAng -= Math.PI * 2;
        while (dAng < -Math.PI) dAng += Math.PI * 2;
        rt.angle += dAng * Math.min(1, dt * 4.5);
      }
    }
  }

  getFrameBonuses() {
    return this._frameBonuses || computeCommanderBonuses(this.state);
  }

  fireWeapon(pos, baseAngle, def, level, spec = null, aimPoint = null) {
    const activeSpec = spec || getWeaponSpecBonuses(def.id, level, this.state.weaponSpecs);
    const cmdBonuses = this.getFrameBonuses();
    const damage = Math.max(1, Math.round(getWeaponDamage(def, level, this.state.workshop, this.state.weaponSpecs) * cmdBonuses.armyDmgMult));
    const ammoType = def.ammoType || 'pistol';
    const muzzleX = pos.x + Math.cos(baseAngle) * (def.barrelLen + 4);
    const muzzleY = pos.y + Math.sin(baseAngle) * (def.barrelLen + 4);

    sound.playShot(def.id);

    // Subtle micro screen-shake & muzzle shock/backblast for heavy ordnance
    if (ammoType === 'rocket' || ammoType === 'thermobaric') {
      this.addScreenShake(ammoType === 'thermobaric' ? 2.6 : 2.1, true);
      if (!this.isLowFx() && this.particles.length < 155) {
        const backX = pos.x - Math.cos(baseAngle) * 12;
        const backY = pos.y - Math.sin(baseAngle) * 12;
        for (let b = 0; b < 3; b++) {
          const bAng = baseAngle + Math.PI + (Math.random() - 0.5) * 0.85;
          const bSpd = 28 + Math.random() * 34;
          this.particles.push({
            x: backX,
            y: backY,
            vx: Math.cos(bAng) * bSpd,
            vy: Math.sin(bAng) * bSpd,
            size: 3.4 + Math.random() * 1.4,
            color: b === 0 ? '#fb923c' : '#94a3b8',
            isSmoke: true,
            life: 0.34,
            maxLife: 0.34,
          });
        }
      }
    } else if (ammoType === 'sniper' || ammoType === 'railgun') {
      this.addScreenShake(ammoType === 'railgun' ? 1.9 : 1.5, true);
      this.shockwaves.push({
        x: muzzleX,
        y: muzzleY,
        radius: ammoType === 'railgun' ? 20 : 14,
        color: ammoType === 'railgun' ? '#fb923c' : '#fef08a',
        life: 0.14,
        maxLife: 0.14,
      });
    } else if (ammoType === 'slug_buck') {
      this.addScreenShake(1.3, true);
    }

    // Eject physics-bouncing shell casing for conventional firearms
    const ejectsShell = ammoType === 'pistol' || ammoType === 'rifle' || ammoType === 'minigun'
      || ammoType === 'sniper' || ammoType === 'buckshot' || ammoType === 'slug_buck';
    if (!this.isLowFx() && ejectsShell && this.particles.length < 155) {
      const ejectSide = pos.x < WORLD_W / 2 ? -1 : 1;
      const ejectAng = baseAngle + ejectSide * (Math.PI * 0.56) + (Math.random() - 0.5) * 0.45;
      const ejectSpd = 34 + Math.random() * 32;
      const isShotgunHull = ammoType === 'buckshot' || ammoType === 'slug_buck';
      this.particles.push({
        x: pos.x + Math.cos(baseAngle) * 3,
        y: pos.y + Math.sin(baseAngle) * 3,
        vx: Math.cos(ejectAng) * ejectSpd,
        vy: Math.sin(ejectAng) * ejectSpd,
        z: 9,
        vz: 46 + Math.random() * 30,
        bounces: 0,
        size: isShotgunHull ? 4.0 : ammoType === 'sniper' ? 4.2 : 3.2,
        color: ammoType === 'buckshot' ? '#dc2626' : ammoType === 'slug_buck' ? '#eab308' : '#e0b054',
        isShell: true,
        isShotgunHull,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() < 0.5 ? -1 : 1) * (13 + Math.random() * 14),
        life: 0.88,
        maxLife: 0.88,
      });
    }

    // Subtle gunpowder smoke puff at barrel tip
    const heavySmoke = ammoType === 'buckshot' || ammoType === 'slug_buck'
      || ammoType === 'sniper' || ammoType === 'rocket' || ammoType === 'thermobaric';
    if (!this.isLowFx() && (heavySmoke || Math.random() < 0.3) && this.particles.length < 130) {
      const puffCount = (ammoType === 'buckshot' || ammoType === 'slug_buck' || ammoType === 'rocket' || ammoType === 'thermobaric') ? 2 : 1;
      for (let s = 0; s < puffCount; s++) {
        const sAng = baseAngle + (Math.random() - 0.5) * 0.7;
        const sSpd = 18 + Math.random() * 24;
        this.particles.push({
          x: muzzleX,
          y: muzzleY,
          vx: Math.cos(sAng) * sSpd,
          vy: Math.sin(sAng) * sSpd,
          size: heavySmoke ? 3.5 : 2.2,
          color: '#cbd5e1',
          isSmoke: true,
          life: heavySmoke ? 0.34 : 0.22,
          maxLife: heavySmoke ? 0.34 : 0.22,
        });
      }
    }

    const basePellets = (def.pellets || 1) + (activeSpec.extraPellets || 0);
    const hasDoubleShot = (activeSpec.doubleShotChance || 0) > 0 && Math.random() < activeSpec.doubleShotChance;
    const totalPellets = hasDoubleShot
      ? (basePellets > 1 ? basePellets + Math.max(1, Math.ceil(basePellets * 0.5)) : 2)
      : basePellets;
    const totalPierce = (def.pierce || 0) + (activeSpec.extraPierce || 0);
    const effSplash = def.splash > 0 ? Math.round(def.splash * (1 + (activeSpec.splashPct || 0))) : 0;
    const detonateDist = (effSplash > 0 && aimPoint)
      ? Math.max(24, Math.hypot(aimPoint.aimX - muzzleX, aimPoint.aimY - muzzleY))
      : 0;

    for (let p = 0; p < totalPellets; p++) {
      const spreadJitter = p >= basePellets ? Math.max(def.spread, 0.05) : def.spread;
      const spreadOffset = (Math.random() - 0.5) * spreadJitter * 2;
      const ang = baseAngle + spreadOffset;
      this.projectiles.push({
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(ang) * def.projectileSpeed,
        vy: Math.sin(ang) * def.projectileSpeed,
        angle: ang,
        damage,
        color: def.projectileColor,
        ammoType,
        weaponId: def.id,
        sourceId: def.id,
        spec: activeSpec,
        splash: effSplash,
        pierceLeft: totalPierce,
        hitIds: totalPierce > 0 ? new Set() : null,
        isRocket: effSplash > 0,
        detonateDist,
        traveled: 0,
        age: 0,
        smokeTimer: 0,
        life: 1.2,
      });
    }
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const prevX = p.x;
      const prevY = p.y;
      const stepX = p.vx * dt;
      const stepY = p.vy * dt;
      p.x += stepX;
      p.y += stepY;
      p.traveled = (p.traveled || 0) + Math.hypot(stepX, stepY);
      p.age += dt;
      p.life -= dt;

      // Rocket / Thermobaric exhaust smoke puffs
      if (!this.isLowFx() && (p.ammoType === 'rocket' || p.ammoType === 'thermobaric') && this.particles.length < 130) {
        p.smokeTimer -= dt;
        if (p.smokeTimer <= 0) {
          p.smokeTimer = 0.022;
          const backX = p.x - Math.cos(p.angle) * 9;
          const backY = p.y - Math.sin(p.angle) * 9;
          this.particles.push({
            x: backX + (Math.random() - 0.5) * 2,
            y: backY + (Math.random() - 0.5) * 2,
            vx: -Math.cos(p.angle) * 18 + (Math.random() - 0.5) * 14,
            vy: -Math.sin(p.angle) * 18 + (Math.random() - 0.5) * 14,
            size: p.ammoType === 'thermobaric' ? 4.0 : 3.0,
            color: p.ammoType === 'thermobaric' ? '#9ca3af' : '#d6d3d1',
            isSmoke: true,
            life: 0.36,
            maxLife: 0.36,
          });
        }
      }

      if (p.life <= 0 || p.x < -30 || p.x > WORLD_W + 30 || p.y < -40 || p.y > WORLD_H + 30) {
        this.projectiles.splice(i, 1);
        continue;
      }

      // Segment-circle collision with fast AABB reject & travel-order sorting (eliminates tunneling at 2x / low FPS)
      const hitPad = p.isRocket ? 8 : 5;
      const minX = Math.min(prevX, p.x) - hitPad;
      const maxX = Math.max(prevX, p.x) + hitPad;
      const minY = Math.min(prevY, p.y) - hitPad;
      const maxY = Math.max(prevY, p.y) + hitPad;
      const hits = [];
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        if (e.isEntering || (p.hitIds && p.hitIds.has(e.id))) continue;
        const hitR = e.radius + hitPad;
        if (e.x + hitR < minX || e.x - hitR > maxX || e.y + hitR < minY || e.y - hitR > maxY) continue;
        const res = pointToSegmentClosest(e.x, e.y, prevX, prevY, p.x, p.y);
        if (res.distSq <= hitR * hitR) {
          hits.push({ enemy: e, t: res.t, cx: res.cx, cy: res.cy });
        }
      }
      if (hits.length > 1) hits.sort((a, b) => a.t - b.t);

      let consumed = false;
      const srcId = p.sourceId || (p.weaponId === 'commander_rifle' ? 'commander' : p.weaponId) || null;
      for (let hIdx = 0; hIdx < hits.length; hIdx++) {
        const h = hits[hIdx];
        const eIdx = this.enemies.indexOf(h.enemy);
        if (eIdx === -1) continue;
        if (p.hitIds) p.hitIds.add(h.enemy.id);
        if (p.splash > 0) {
          this.applySplashDamage(h.cx, h.cy, p.splash, p.damage, null, srcId, p.spec || null);
          consumed = true;
          break;
        } else {
          this.applyWorkshopOnHit(eIdx, p.damage, h.cx, h.cy, p.color, null, true, srcId, p.spec || null);
          // Crisp ballistic impact sparks
          if (this.particles.length < 130) {
            const sparkColor = p.ammoType === 'cosmic' ? '#5eead4'
              : p.ammoType === 'railgun' ? '#fed7aa'
              : '#fde68a';
            for (let s = 0; s < 2; s++) {
              const sAng = p.angle + Math.PI + (Math.random() - 0.5) * 1.5;
              const sSpd = 65 + Math.random() * 85;
              this.particles.push({
                x: h.cx,
                y: h.cy,
                vx: Math.cos(sAng) * sSpd,
                vy: Math.sin(sAng) * sSpd,
                size: 2.0,
                color: sparkColor,
                isSpark: true,
                life: 0.14 + Math.random() * 0.08,
                maxLife: 0.22,
              });
            }
          }
          if (p.pierceLeft > 0) {
            p.pierceLeft -= 1;
          } else {
            consumed = true;
            break;
          }
        }
      }

      if (!consumed && p.splash > 0 && p.detonateDist > 0 && p.traveled >= p.detonateDist) {
        const srcId = p.sourceId || (p.weaponId === 'commander_rifle' ? 'commander' : p.weaponId) || null;
        this.applySplashDamage(p.x, p.y, p.splash, p.damage, null, srcId, p.spec || null);
        consumed = true;
      }

      if (consumed) {
        this.projectiles.splice(i, 1);
      }
    }
  }

  updateEnemyProjectiles(dt) {
    for (let i = this.enemyProjectiles.length - 1; i >= 0; i--) {
      const p = this.enemyProjectiles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (!this.isLowFx() && Math.random() < 0.35 && this.particles.length < 150) {
        this.particles.push({
          x: p.x + (Math.random() - 0.5) * 4,
          y: p.y + (Math.random() - 0.5) * 3,
          vx: (Math.random() - 0.5) * 14,
          vy: -12 - Math.random() * 14,
          size: 2.0,
          color: '#a3e635',
          life: 0.22,
          maxLife: 0.22,
        });
      }
      if (p.y >= BASE_Y - 6) {
        this.enemyProjectiles.splice(i, 1);
        if (!this.waveActive) continue;
        this.barricadeAcidStacks = Math.min(p.maxStacks || 2, (this.barricadeAcidStacks || 0) + 1);
        this.barricadeAcidTimer = Math.max(this.barricadeAcidTimer || 0, p.armorShredDur || 4.0);
        const effBarricadeArmor = Math.max(0, (this.barricadeArmorPct || 0) - this.barricadeAcidStacks * (p.armorShredPct || 10));
        const mitigated = Math.max(1, Math.round((p.damage || 10) * (1 - effBarricadeArmor / 100)));
        this.burstParticles(p.x, BASE_Y, '#a3e635', 7);
        this.shockwaves.push({ x: p.x, y: BASE_Y, radius: 22, color: '#a3e635', life: 0.22, maxLife: 0.22 });
        const remHp = this.damageBarricade(mitigated, p.sourceEnemy || { x: p.x, y: BASE_Y });
        if (remHp <= 0) {
          this.triggerBarricadeBreach(p.sourceEnemy || { x: p.x, y: BASE_Y });
          return;
        }
      } else if (p.life <= 0) {
        this.enemyProjectiles.splice(i, 1);
      }
    }
  }

  applySplashDamage(cx, cy, radius, damage, att = null, sourceId = null, spec = null) {
    this.addScreenShake(5.8, true);
    sound.playExplosion();
    this.shockwaves.push({ x: cx, y: cy, radius, color: '#fb923c', life: 0.28, maxLife: 0.28 });
    this.burstParticles(cx, cy, '#fb923c', 16);
    this.burstParticles(cx, cy, '#fef08a', 8);
    if (this.craters.length < 10) {
      this.craters.push({
        x: cx,
        y: cy,
        radius: Math.min(28, Math.max(14, radius * 0.36)),
        color: '#f97316',
        life: 6.5,
        maxLife: 6.5,
      });
    }
    const lightR = radius * 1.75;
    for (let i = 0; i < this.enemies.length; i++) {
      const en = this.enemies[i];
      if (en.isEntering || en.isBonePillar) continue;
      const d = Math.hypot(en.x - cx, en.y - cy);
      if (d <= lightR) {
        const intensity = Math.max(0.25, 1 - d / lightR);
        en.blastFlash = Math.max(en.blastFlash || 0, intensity);
        en.blastColor = (spec?.burnPct > 0 || sourceId === 'thermobaric') ? '#fb923c' : '#fde047';
      }
    }
    let hitCount = 0;
    let hitBoss = false;
    for (let j = this.enemies.length - 1; j >= 0; j--) {
      const e = this.enemies[j];
      if (e.isEntering) continue;
      if (Math.hypot(e.x - cx, e.y - cy) <= radius + e.radius) {
        hitCount += 1;
        if (e.isBoss) hitBoss = true;
        e._lastHitBlast = { x: cx, y: cy, time: this.time };
        this.applyWorkshopOnHit(j, damage, e.x, e.y, '#fb923c', att, false, sourceId, spec);
      }
    }
    if (hitCount >= 2 || hitBoss) {
      this.triggerHitstop(0.024, 0.28);
    }
  }

  applyWorkshopOnHit(enemyIndex, baseDamage, impactX, impactY, projectileColor, att = null, allowChain = true, sourceId = null, spec = null) {
    const e = this.enemies[enemyIndex];
    if (!e) return;

    const vulnMult = 1 + (e.poisonTimer > 0 ? e.poisonVuln || 0 : 0);
    const cmdBonuses = this.getFrameBonuses();
    const bossMult = e.isBoss ? cmdBonuses.bossDmgMult * (1 + (spec?.bossDmgPct || 0)) : 1;
    const executeMult = (spec?.executePct && e.maxHp > 0 && (e.hp / e.maxHp) <= 0.35)
      ? (1 + spec.executePct)
      : 1;
    let finalDmg = Math.round(baseDamage * vulnMult * bossMult * executeMult);
    let displayColor = projectileColor;
    let isCrit = false;

    const specCritChance = spec?.critChance || 0;
    const specCritDmgBonus = spec?.critDmgPct || 0;
    const totalCritChance = Math.min(0.95, (cmdBonuses.critChance > 0 ? cmdBonuses.critChance / 100 : 0) + specCritChance);
    if (totalCritChance > 0 && Math.random() < totalCritChance) {
      const critMult = Math.max(1.8, cmdBonuses.critDmgMult || 1.8) + specCritDmgBonus;
      finalDmg = Math.round(finalDmg * critMult);
      displayColor = '#fde047';
      isCrit = true;
      sound.playCrit();
    }

    const survived = this.damageEnemy(enemyIndex, finalDmg, displayColor, isCrit, sourceId, {
      armorIgnore: spec?.armorIgnore || 0,
    });

    if (survived && spec) {
      if (spec.knockback > 0 && !e.isEntering && e.y >= 68 && e.kbCooldown <= 0 && e.kbImmuneTimer <= 0) {
        const drTable = e.isBoss ? [1.0, 0.45, 0] : [1.0, 0.55, 0.25, 0];
        const drMult = drTable[Math.min(e.kbStacks || 0, drTable.length - 1)];
        if (drMult > 0) {
          const maxPush = e.isBoss ? 4 : 18;
          const basePush = Math.min(maxPush, spec.knockback * (e.isBoss ? 0.20 : 1.0));
          const pushAmt = basePush * drMult;
          const minY = e.isBoss ? 76 : 64;
          e.y = Math.max(minY, e.y - pushAmt);
          e.kbCooldown = e.isBoss ? 1.40 : 0.55;
          e.kbStacks = (e.kbStacks || 0) + 1;
          e.kbDecayTimer = 3.5;
          if (e.kbStacks >= drTable.length - 1) {
            e.kbImmuneTimer = 3.5;
            e.kbStacks = 0;
            e.kbDecayTimer = 0;
          }
        }
      }
      if (spec.slowPct > 0) {
        const slowCap = e.isBoss ? 0.22 : 0.38;
        const effSlow = Math.min(slowCap, spec.slowPct * (e.isBoss ? 0.65 : 1.0));
        e.slowTimer = Math.max(e.slowTimer || 0, e.isBoss ? 1.5 : 1.8);
        e.slowPct = Math.max(e.slowPct || 0, effSlow);
      }
      if (spec.burnPct > 0 && !e.fireImmune) {
        const hitDps = Math.max(1, (finalDmg * spec.burnPct) / 3.0);
        if (e.burnTimer <= 0) {
          e.burnDps = hitDps;
          e.burnStacks = 1;
        } else if ((e.burnStacks || 0) < 4) {
          e.burnDps = (e.burnDps || 0) + hitDps;
          e.burnStacks = (e.burnStacks || 0) + 1;
        } else {
          const avgStack = (e.burnDps || 0) / 4;
          if (hitDps > avgStack) e.burnDps = (e.burnDps || 0) - avgStack + hitDps;
        }
        e.burnTimer = 3.0;
        if (sourceId) e.burnSourceId = sourceId;
      }
    }
  }

  damageEnemy(index, amount, color, isCrit = false, sourceId = null, opts = null) {
    const e = this.enemies[index];
    if (!e) return false;

    const isDoT = Boolean(opts?.isDoT);
    const bypassArmor = Boolean(opts?.bypassArmor);
    const armorIgnore = Math.max(0, Math.min(0.95, opts?.armorIgnore || 0));
    let effAmount = amount;
    let displayColor = color;
    let shieldHit = false;
    const prevHp = Math.max(0, e.hp);
    let shieldDmgDealt = 0;
    let hpDmgDealt = 0;

    if (!e.isBoss && e.hitShield > 0 && !isDoT) {
      const pips = (isCrit || armorIgnore >= 0.50) ? 2 : 1;
      e.hitShield = Math.max(0, e.hitShield - pips);
      e.hitFlash = 0.72;
      displayColor = '#67e8f9';
      if (this.particles.length < 165) {
        this.burstParticles(e.x, e.y, '#67e8f9', e.hitShield === 0 ? 12 : 4);
      }
      if (e.hitShield === 0) {
        sound.playZap();
        this.shockwaves.push({
          x: e.x,
          y: e.y,
          radius: 34,
          color: '#38e8ff',
          perspective: true,
          life: 0.28,
          maxLife: 0.28,
        });
      }
      if (this.state?.showDamageNumbers !== false && (e.hitShield === 0 || e.hitShield === (e.maxHitShield || 4) - 1)) {
        this.spawnFloatingText(
          e.x,
          e.y - e.radius - 4,
          e.hitShield === 0 ? '💥 KALKAN KIRILDI!' : '🛡 BARİYER',
          '#67e8f9',
          { isCrit: e.hitShield === 0 }
        );
      }
      e.hitSquash = Math.min(1.0, (e.hitSquash || 0) + 0.35);
      return true;
    }

    if (e.isBoss && e.shield > 0) {
      shieldHit = true;
      const isLava = e.shieldType === 'lava';
      const isCosmic = e.shieldType === 'cosmic';
      const lavaDr = (e.bossRole === 'vanguard' ? 0.20 : 0.30) * (1 - armorIgnore * 0.75);
      const mitigated = isLava
        ? Math.max(1, Math.round(effAmount * (1 - lavaDr)))
        : effAmount;
      const absorbed = Math.min(e.shield, mitigated);
      e.shield -= absorbed;
      shieldDmgDealt = absorbed;
      const overflow = mitigated - absorbed;
      e.hitFlash = 0.7;
      displayColor = isLava ? '#fb923c' : isCosmic ? '#d8b4fe' : '#38e8ff';
      const sparkColor = isLava ? '#fde047' : isCosmic ? '#e879f9' : '#67e8f9';
      if (this.particles.length < 165) {
        for (let s = 0; s < 2; s++) {
          const ang = Math.random() * Math.PI * 2;
          const spd = 48 + Math.random() * 55;
          this.particles.push({
            x: e.x + Math.cos(ang) * e.radius * 0.7,
            y: e.y + Math.sin(ang) * e.radius * 0.5,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            size: 2.2,
            color: sparkColor,
            isSpark: true,
            life: 0.16,
            maxLife: 0.16,
          });
        }
      }
      if (e.shield <= 0) {
        const brokenType = e.shieldType;
        e.shield = 0;
        e.maxShield = 0;
        e.shieldType = null;
        e.lavaArmorActive = false;
        const isVanguard = e.bossRole === 'vanguard';
        if (brokenType === 'lava') {
          e.landingStun = 1.65;
          e.vulnerableTimer = isVanguard ? 3.5 : 4.5;
          e.vulnMult = isVanguard ? 1.30 : 1.40;
        } else {
          e.landingStun = brokenType === 'cosmic' ? 1.35 : 1.45;
          e.vulnerableTimer = 2.6;
          e.vulnMult = 1.35;
        }
        const breakColor = brokenType === 'lava' ? '#fb923c' : brokenType === 'cosmic' ? '#c084fc' : '#38e8ff';
        const vulnLabel = Math.round((e.vulnMult - 1) * 100);
        this.screenShake = Math.max(this.screenShake, 10);
        this.triggerHitstop(0.06, 0.22);
        sound.playBossShieldBreak();
        this.shockwaves.push({
          x: e.x,
          y: e.y,
          radius: 96,
          color: breakColor,
          perspective: true,
          life: 0.42,
          maxLife: 0.42,
        });
        this.burstParticles(e.x, e.y, sparkColor, 22);
        this.comboBanner = {
          text: brokenType === 'lava'
            ? `💥 LAV ZIRHI KIRILDI! (+%${vulnLabel} AŞIRI ISINMA)`
            : brokenType === 'cosmic'
              ? `💥 KOZMİK KALKAN KIRILDI! (+%${vulnLabel} HASAR)`
              : `💥 KALKAN KIRILDI! (+%${vulnLabel} HASAR)`,
          color: breakColor,
          life: 1.65,
          maxLife: 1.65,
        };
        if (overflow > 0) {
          hpDmgDealt = Math.min(prevHp, overflow);
          e.hp -= overflow;
        }
      }
    } else {
      if (e.isBoss && e.armorBuffTimer > 0) {
        effAmount = Math.max(1, Math.round(effAmount * (1 - 0.35 * (1 - armorIgnore * 0.75))));
      } else if (e.isBoss && e.vulnerableTimer > 0) {
        effAmount = Math.round(effAmount * (e.vulnMult || 1.35));
      } else if (!e.isBoss && !bypassArmor) {
        const totalArmorPct = Math.min(75, (e.armorPct || 0) + (e.bannerArmorBuff || 0));
        if (totalArmorPct > 0) {
          const effArmorPct = totalArmorPct * (1 - armorIgnore);
          effAmount = Math.max(1, Math.round(effAmount * (1 - effArmorPct / 100)));
        }
      }
      if (e.isBoss && e.bannerArmorBuff > 0 && !bypassArmor) {
        const bossBannerDr = (e.bannerArmorBuff / 100) * (1 - armorIgnore * 0.75);
        effAmount = Math.max(1, Math.round(effAmount * (1 - bossBannerDr)));
      }
      hpDmgDealt = Math.min(prevHp, effAmount);
      e.hp -= effAmount;
      e.hitFlash = 1;
    }

    const totalDealt = Math.max(0, Math.round(shieldDmgDealt + hpDmgDealt));
    if (sourceId && totalDealt > 0) {
      if (!this.waveDamageStats) {
        this.waveDamageStats = { wave: this.state?.wave || 1, total: 0, bySource: Object.create(null) };
      }
      this.waveDamageStats.total += totalDealt;
      this.waveDamageStats.bySource[sourceId] = (this.waveDamageStats.bySource[sourceId] || 0) + totalDealt;
    }

    e.hitSquash = Math.min(1.0, (e.hitSquash || 0) + (e.isBoss ? 0.28 : 0.65));
    e.hitKnockY = Math.max(e.isBoss ? -2.2 : -4.2, (e.hitKnockY || 0) - (e.isBoss ? 1.0 : 2.2));
    e.hitRecoil = (Math.random() < 0.5 ? -1 : 1) * (e.isBoss ? 0.035 : 0.085);
    if (!shieldHit && this.particles.length < 155) {
      const fleckCount = e.isBoss ? 2 : 1;
      for (let f = 0; f < fleckCount; f++) {
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const spd = 28 + Math.random() * 44;
        this.particles.push({
          x: e.x + (Math.random() - 0.5) * e.radius * 0.7,
          y: e.y - e.radius * 0.15,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 14,
          size: 1.8 + Math.random() * 1.2,
          color: e.bossTier >= 2 ? '#22d3ee' : '#84cc16',
          life: 0.22 + Math.random() * 0.12,
          maxLife: 0.34,
        });
      }
    }
    if (isCrit) {
      this.triggerHitstop(0.025, 0.26);
      this.addScreenShake(2.4, true);
    }
    if (this.state?.showDamageNumbers !== false) {
      const isHeavy = !isCrit && e.maxHp > 0 && effAmount >= e.maxHp * 0.45;
      const dmgTxt = this.state?.compactDamageNumbers
        ? formatCompactCombatNumber(effAmount)
        : effAmount;
      this.spawnFloatingText(
        e.x + (Math.random() - 0.5) * 14,
        e.y - e.radius,
        shieldHit ? `🛡${dmgTxt}` : isCrit ? `⚡${dmgTxt}` : `${dmgTxt}`,
        displayColor,
        { isCrit, isBig: isHeavy }
      );
    }

    if (e.hp <= 0) {
      this.onEnemyKilled(e, {
        isCrit,
        isBlast: Boolean(e._lastHitBlast && Math.abs(this.time - e._lastHitBlast.time) < 0.05),
        blastX: e._lastHitBlast?.x,
        blastY: e._lastHitBlast?.y,
      });
      const liveIdx = this.enemies.indexOf(e);
      if (liveIdx >= 0) this.enemies.splice(liveIdx, 1);
      return false;
    }

    if (e.isBoss) {
      this.checkBossPhaseTransition(e);
    }
    return true;
  }

  summonBossMinions(boss, specs, particleColor = '#fb923c') {
    const minionScale = getWaveNormalScale(this.state.wave) * 0.68;
    for (const spec of specs) {
      const mx = Math.max(ROAD_LEFT + 18, Math.min(ROAD_RIGHT - 18, boss.x + spec.dx));
      const my = Math.max(24, boss.y + (spec.dy ?? (spec.dx === 0 ? 20 : 6)));
      this.spawnEnemy(spec.type || 'runner', minionScale);
      const spawned = this.enemies[this.enemies.length - 1];
      if (spawned && !spawned.isBoss) {
        spawned.x = mx;
        spawned.y = my;
        spawned.reward = Math.max(1, Math.round(spawned.reward * 0.4));
        if (!this.isSummonedBoss) this.waveTotalEnemies += 1;
        this.burstParticles(mx, my, particleColor, 7);
      }
    }
  }

  checkBossPhaseTransition(e) {
    if (!e || !e.isBoss || e.hp <= 0) return;
    const hpPct = e.hp / e.maxHp;
    const isT2 = (e.bossTier || 1) >= 2;
    const isVanguard = e.bossRole === 'vanguard';
    const arch = e.bossArchetype || (isT2 ? 'crystal' : 'canyon');
    const phase2Threshold = isVanguard ? 0.55 : 0.70;

    if (e.bossPhase < 2 && hpPct <= phase2Threshold) {
      e.bossPhase = 2;
      e.landingStun = 0.55;
      e.hitSquash = 0.9;
      this.screenShake = Math.max(this.screenShake, 9.5);
      this.bossVignette = Math.max(this.bossVignette, 0.55);
      const phaseColor = arch === 'bio'
        ? '#76e043'
        : arch === 'magma'
          ? '#fb7e3c'
          : arch === 'cosmic'
            ? '#c084fc'
            : isT2 ? '#22d3ee' : '#f97316';
      this.bossVignetteColor = phaseColor;
      sound.playBossPhase(2, e.bossTier || 1);
      this.shockwaves.push({
        x: e.x,
        y: e.y + 8,
        radius: isT2 ? 96 : 84,
        color: phaseColor,
        perspective: true,
        life: 0.42,
        maxLife: 0.42,
      });

      if (arch === 'bone') {
        this.queueBoneSpikes(e, [-54, 0, 54], 50);
        this.comboBanner = {
          text: '🦴 FAZ 2 • KEMİK DİKENLERİ!',
          color: '#7fffe0',
          life: 1.7,
          maxLife: 1.7,
        };
      } else if (arch === 'bio') {
        e.regenTimer = isVanguard ? 4.5 : 6.0;
        e.regenPctPerSec = isVanguard ? 0.018 : 0.028;
        e.regenTickAccum = 0;
        this.comboBanner = {
          text: isVanguard ? '☣ ÖNCÜ • BİYO-YENİLENME!' : '☣ FAZ 2 • BİYO-YENİLENME & SÜRÜ!',
          color: '#76e043',
          life: 1.7,
          maxLife: 1.7,
        };
        const swarm = isVanguard
          ? [{ type: 'runner', dx: -32 }, { type: 'runner', dx: 32 }]
          : [{ type: 'runner', dx: -38 }, { type: 'armored', dx: 0, dy: 18 }, { type: 'runner', dx: 38 }];
        this.summonBossMinions(e, swarm, '#76e043');
      } else if (arch === 'magma') {
        const shieldHp = Math.max(30, Math.round(e.maxHp * (isVanguard ? 0.18 : 0.26)));
        e.maxShield = shieldHp;
        e.shield = shieldHp;
        e.shieldType = 'lava';
        e.lavaArmorActive = true;
        this.comboBanner = {
          text: isVanguard ? '🌋 ÖNCÜ • LAV ZIRHI!' : '🌋 FAZ 2 • KIRILABİLİR LAV ZIRHI!',
          color: '#fb7e3c',
          life: 1.7,
          maxLife: 1.7,
        };
      } else if (arch === 'cosmic') {
        const shieldHp = Math.max(30, Math.round(e.maxHp * (isVanguard ? 0.16 : 0.18)));
        e.maxShield = shieldHp;
        e.shield = shieldHp;
        e.shieldType = 'cosmic';
        e.blinkUsesLeft = isVanguard ? 1 : 2;
        e.blinkCooldown = 2.0;
        this.comboBanner = {
          text: isVanguard ? '✦ ÖNCÜ • KOZMİK KALKAN!' : '✦ FAZ 2 • KOZMİK KALKAN & SIÇRAMA!',
          color: '#c084fc',
          life: 1.7,
          maxLife: 1.7,
        };
      } else if (isT2) {
        const shieldHp = Math.max(25, Math.round(e.maxHp * 0.22));
        e.maxShield = shieldHp;
        e.shield = shieldHp;
        e.shieldType = 'crystal';
        this.comboBanner = {
          text: '🛡 FAZ 2 • ENERJİ KALKANI!',
          color: '#38e8ff',
          life: 1.65,
          maxLife: 1.65,
        };
      } else {
        e.armorBuffTimer = 4.5;
        this.comboBanner = {
          text: '⚡ FAZ 2 • TAKVİYE ÇAĞRISI!',
          color: '#fb923c',
          life: 1.65,
          maxLife: 1.65,
        };
        this.summonBossMinions(e, [
          { type: 'runner', dx: -38 },
          { type: 'runner', dx: 0, dy: 20 },
          { type: 'runner', dx: 38 },
        ], '#fb923c');
      }
      this.callbacks.onBossUpdate(e);
    } else if (!isVanguard && e.bossPhase < 3 && hpPct <= 0.35) {
      e.bossPhase = 3;
      e.enraged = true;
      e.landingStun = 0.45;
      e.hitSquash = 1.0;
      this.screenShake = Math.max(this.screenShake, 11);
      this.bossVignette = Math.max(this.bossVignette, 0.78);
      const p3Color = arch === 'bio'
        ? '#a3e635'
        : arch === 'magma'
          ? '#fb923c'
          : arch === 'cosmic'
            ? '#e879f9'
            : '#ef4444';
      this.bossVignetteColor = p3Color;
      sound.playBossPhase(3, e.bossTier || 1);
      this.shockwaves.push({
        x: e.x,
        y: e.y + 8,
        radius: 102,
        color: p3Color,
        perspective: true,
        life: 0.45,
        maxLife: 0.45,
      });
      this.burstParticles(e.x, e.y, p3Color, 18);

      if (arch === 'bone') {
        e.armorBuffTimer = 3.0;
        this.queueBoneSpikes(e, [-54, 0, 54], 56);
        this.comboBanner = { text: '💀 FAZ 3 • KEMİK FIRTINASI!', color: '#5eead4', life: 1.75, maxLife: 1.75 };
      } else if (arch === 'bio') {
        e.regenTimer = 5.0;
        e.regenPctPerSec = 0.025;
        e.regenTickAccum = 0;
        this.summonBossMinions(e, [{ type: 'runner', dx: -34 }, { type: 'runner', dx: 34 }], '#a3e635');
        this.comboBanner = { text: '☣ FAZ 3 • MUTASYON ÖFKESİ!', color: '#a3e635', life: 1.75, maxLife: 1.75 };
      } else if (arch === 'magma') {
        e.armorBuffTimer = 3.0;
        this.comboBanner = { text: '🔥 FAZ 3 • ERİMİŞ ÖFKE!', color: '#fb923c', life: 1.75, maxLife: 1.75 };
      } else if (arch === 'cosmic') {
        const shieldHp2 = Math.max(35, Math.round(e.maxHp * 0.22));
        e.maxShield = shieldHp2;
        e.shield = shieldHp2;
        e.shieldType = 'cosmic';
        e.blinkUsesLeft = Math.max(e.blinkUsesLeft, 2);
        e.blinkCooldown = 1.1;
        this.comboBanner = { text: '✦ FAZ 3 • ÇİFT KOZMİK KALKAN!', color: '#e879f9', life: 1.75, maxLife: 1.75 };
      } else {
        this.comboBanner = {
          text: '🔥 FAZ 3 • ÖFKE MODU!',
          color: '#f87171',
          life: 1.75,
          maxLife: 1.75,
        };
      }
      this.callbacks.onBossUpdate(e);
    }
  }

  onEnemyKilled(e, killMeta = null) {
    if (e.isBonePillar) {
      this.burstParticles(e.x, e.y, '#e4dac4', 10);
      this.burstParticles(e.x, e.y, '#7fffe0', 4);
      sound.playKill(true, false);
      return;
    }
    if (!e.isPreview) {
      const maxCorpses = this.isLowFx() ? 10 : 28;
      if (this.deathCorpses.length >= maxCorpses) this.deathCorpses.shift();
      const isLaunch = Boolean(killMeta?.isCrit || killMeta?.isBlast) && !e.isBoss;
      let dirX = Math.random() < 0.5 ? -1 : 1;
      if (killMeta?.isBlast && Number.isFinite(killMeta.blastX)) {
        dirX = (e.x - killMeta.blastX) >= 0 ? 1 : -1;
      }
      const maxLife = isLaunch ? 0.46 : (e.isBoss ? 0.62 : 0.36);
      this.deathCorpses.push({
        rigKey: e.rigId || e.typeId,
        x: e.x,
        y: e.y,
        z: 0,
        vx: isLaunch ? dirX * (52 + Math.random() * 52) : dirX * (18 + Math.random() * 24),
        vy: isLaunch ? -(52 + Math.random() * 48) : -(20 + Math.random() * 22),
        vz: isLaunch ? (145 + Math.random() * 65) : (52 + Math.random() * 38),
        rot: 0,
        vrot: isLaunch ? dirX * (7.5 + Math.random() * 4.0) : 0,
        side: dirX,
        targetRot: isLaunch ? dirX * 2.2 : dirX * (1.28 + Math.random() * 0.28),
        isLaunch,
        radius: e.radius,
        isBoss: Boolean(e.isBoss),
        bossTier: e.bossTier || 0,
        bossScaleMult: e.bossScaleMult || 1,
        visualScale: e.visualScale || 1,
        tacticalRole: e.tacticalRole || null,
        biomeSignature: e.biomeSignature || null,
        isSwarmMite: Boolean(e.isSwarmMite),
        life: maxLife,
        maxLife,
      });
    }
    this.waveDefeatedEnemies += 1;
    if (!e.isPreview && BESTIARY_BY_ID[e.typeId]) {
      if (!this.state.bestiary) {
        this.state.bestiary = { discovered: { walker: true }, kills: {}, claimed: {} };
      }
      this.state.bestiary.discovered[e.typeId] = true;
      this.state.bestiary.kills[e.typeId] = (this.state.bestiary.kills[e.typeId] || 0) + 1;
    }
    this.callbacks.onHudDirty();
    this.burstParticles(e.x, e.y, e.color, e.isBoss ? 34 : 9);
    sound.playKill(e.typeId === 'armored', e.isBoss);

    // Persistent fading battle splat decal on road
    if (this.splats.length >= 26) this.splats.shift();
    const splatColor = e.isBoss
      ? (e.bossArchetype === 'bio'
        ? 'rgba(118, 224, 67, 0.38)'
        : e.bossArchetype === 'magma'
          ? 'rgba(251, 126, 60, 0.42)'
          : e.bossArchetype === 'cosmic'
            ? 'rgba(192, 132, 252, 0.38)'
            : e.bossTier >= 2 ? 'rgba(34, 211, 238, 0.34)' : 'rgba(153, 27, 27, 0.46)')
      : e.typeId === 'armored'
        ? 'rgba(30, 41, 59, 0.48)'
        : 'rgba(63, 98, 18, 0.42)';
    this.splats.push({
      x: e.x,
      y: e.y + (e.isBoss ? 6 : 4),
      rx: e.isBoss ? 34 : e.typeId === 'armored' ? 16 : 12 + Math.random() * 5,
      ry: e.isBoss ? 17 : e.typeId === 'armored' ? 9 : 6 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      color: splatColor,
      seed: Math.random(),
      life: e.isBoss ? 14 : 9.5,
      maxLife: e.isBoss ? 14 : 9.5,
    });

    // Tumbling death debris / armor chunks with ground bounce
    const chunkCount = e.isBoss ? 12 : e.typeId === 'armored' ? 5 : 3;
    for (let c = 0; c < chunkCount && this.particles.length < 185; c++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (e.isBoss ? 65 : 38) + Math.random() * 68;
      this.particles.push({
        x: e.x + (Math.random() - 0.5) * e.radius * 0.6,
        y: e.y + (Math.random() - 0.5) * e.radius * 0.4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        z: 6 + Math.random() * 8,
        vz: 55 + Math.random() * 55,
        bounces: 0,
        size: e.isBoss ? 5.2 : e.typeId === 'armored' ? 4.0 : 3.2,
        color: e.typeId === 'armored'
          ? (c % 2 === 0 ? '#64748b' : '#334155')
          : e.isBoss
            ? (e.bossArchetype === 'bio'
              ? '#76e043'
              : e.bossArchetype === 'magma'
                ? '#fb7e3c'
                : e.bossArchetype === 'cosmic'
                  ? '#c084fc'
                  : e.bossTier >= 2 ? '#22d3ee' : '#dc2626')
            : (c % 2 === 0 ? '#4d7c0f' : '#7f1d1d'),
        isChunk: true,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 14),
        life: 0.72 + Math.random() * 0.25,
        maxLife: 0.97,
      });
    }

    if (e.typeId === 'armored' || e.typeId === 'magma_brute') {
      this.shockwaves.push({
        x: e.x,
        y: e.y,
        radius: e.typeId === 'magma_brute' ? 34 : 26,
        color: e.typeId === 'magma_brute' ? '#fb7e3c' : '#94a3b8',
        life: 0.22,
        maxLife: 0.22,
      });
      this.screenShake = Math.max(this.screenShake, 2.2);
      this.triggerHitstop(0.02, 0.26);
    }

    if (e.biomeSignature === 'radioactive') {
      const buffRadius = ENEMY_TYPES.bio_carrier?.deathBuffRadius || 76;
      this.shockwaves.push({
        x: e.x,
        y: e.y + 4,
        radius: buffRadius,
        color: '#76e043',
        perspective: true,
        life: 0.36,
        maxLife: 0.36,
      });
      this.burstParticles(e.x, e.y, '#86efac', 14);
      for (const ally of this.enemies) {
        if (ally === e || ally.isBoss || ally.hp <= 0) continue;
        if (Math.hypot(ally.x - e.x, ally.y - e.y) <= buffRadius) {
          const heal = Math.max(1, Math.round(ally.maxHp * 0.20));
          const healed = Math.min(ally.maxHp - ally.hp, heal);
          if (healed > 0) {
            ally.hp += healed;
            if (this.floatingTexts.length < 64) {
              this.spawnFloatingText(ally.x, ally.y - ally.radius, `+${formatCompactCombatNumber(healed)}`, '#4ade80');
            }
          }
          ally.hasteTimer = Math.max(ally.hasteTimer || 0, 3.5);
        }
      }
    }

    if (e.tacticalRole === 'splitter' && !e.isPreview && !e.isSwarmMite) {
      const splitCount = e.splitCount || 3;
      const offsets = splitCount === 3 ? [-22, 0, 22] : [-16, 16];
      const miteHp = Math.max(6, Math.round(e.maxHp * (e.splitHpRatio || 0.18)));
      this.shockwaves.push({
        x: e.x,
        y: e.y + 4,
        radius: 36,
        color: '#f43f5e',
        perspective: true,
        life: 0.28,
        maxLife: 0.28,
      });
      this.burstParticles(e.x, e.y, '#fb7185', 14);
      for (let k = 0; k < offsets.length; k++) {
        const dx = offsets[k];
        this.spawnEnemy(e.splitType || 'swarm_mite', 1, { isPreview: e.isPreview });
        const mite = this.enemies[this.enemies.length - 1];
        if (mite) {
          mite.x = Math.max(ROAD_LEFT + 14, Math.min(ROAD_RIGHT - 14, e.x + dx));
          mite.y = Math.min(BASE_Y - 26, Math.max(20, e.y + (dx === 0 ? 4 : -4)));
          mite.hp = miteHp;
          mite.displayHp = miteHp;
          mite.maxHp = miteHp;
          mite.reward = 0;
          mite.hitSquash = 0.65;
          mite.hitFlash = 0.45;
        }
      }
      if (!this.isSummonedBoss) this.waveTotalEnemies += offsets.length;
    }

    // Kill-streak combo tracker & arena callout
    this.killStreak += 1;
    this.killStreakTimer = 1.65;
    const streakTier = this.killStreak === 5 ? 1
      : this.killStreak === 10 ? 2
      : this.killStreak === 20 ? 3
      : this.killStreak === 35 ? 4
      : this.killStreak === 50 ? 5
      : 0;
    if (streakTier > 0) {
      const labels = ['', 'SERİ!', 'KATLİAM!', 'DURDURULAMAZ!', 'EFSANEVİ!', 'TANRISAL!'];
      const colors = ['', '#fde047', '#fb923c', '#f43f5e', '#c084fc', '#38e8ff'];
      this.comboBanner = {
        text: `${this.killStreak}× ${labels[streakTier]}`,
        color: colors[streakTier],
        life: 1.15,
        maxLife: 1.15,
      };
      sound.playCombo(streakTier);
    }

    const dropOriginX = clampDropX(e.x);
    const dropOriginY = clampDropY(e.y);
    const cmdBonuses = this.getFrameBonuses();
    const totalGoldBonus = Math.min(MAX_TOTAL_GOLD_BONUS, (e.goldBonusPct || 0) + (cmdBonuses.goldPct || 0) / 100);
    const goldMult = 1 + totalGoldBonus;
    if (e.goldTagged) {
      this.burstParticles(dropOriginX, dropOriginY, '#fde047', 6);
    }
    const isNoReward = e.reward <= 0 || Boolean(e.isSwarmMite);
    const totalReward = isNoReward ? 0 : Math.max(1, Math.round(e.reward * goldMult));
    const coinPieces = (isNoReward || (this.bossHunt && e.isBoss)) ? 0 : (e.isBoss ? 6 : 1);
    const perCoin = coinPieces > 0 ? Math.max(1, Math.round(totalReward / coinPieces)) : 0;
    for (let k = 0; k < coinPieces; k++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 52;
      this.drops.push({
        kind: 'coin',
        x: dropOriginX,
        y: dropOriginY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        bounce: 1,
        value: perCoin,
        age: 0,
      });
    }

    // Drop Bones (1 Bone = 1 Crate, balanced & capped at 10 per wave)
    let boneDrops = 0;
    if (isNoReward || (this.bossHunt && e.isBoss)) {
      boneDrops = 0;
    } else if (e.isBoss) {
      boneDrops = 3;
    } else if (this.waveBonesDropped < 10) {
      if (e.typeId === 'armored') {
        if (Math.random() < 0.38) boneDrops = 1;
      } else if (e.typeId === 'runner') {
        if (Math.random() < 0.22) boneDrops = 1;
      } else {
        if (Math.random() < 0.18) boneDrops = 1;
      }
      boneDrops = Math.min(boneDrops, 10 - this.waveBonesDropped);
    }
    this.waveBonesDropped += boneDrops;
    for (let b = 0; b < boneDrops; b++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 34 + Math.random() * 54;
      this.drops.push({
        kind: 'bone',
        x: dropOriginX,
        y: dropOriginY,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        bounce: 1,
        value: 1,
        age: 0,
      });
    }

    if (e.isBoss) {
      this.screenShake = 15;
      this.triggerHitstop(0.085, 0.2);
      sound.playExplosion();
      this.shockwaves.push({
        x: e.x,
        y: e.y + 10,
        radius: e.bossTier >= 2 ? 105 : 92,
        color: e.bossTier >= 2 ? '#22d3ee' : '#fb7185',
        perspective: true,
        life: 0.45,
        maxLife: 0.45,
      });
      const isMilestoneBoss = !this.isSummonedBoss && this.state.wave % 10 === 0;

      if (this.isSummonedBoss && this.bossHunt) {
        // Bone Hunt / Modular Boss Avı victory
        this.boneSpikeTelegraphs = [];
        for (let pi = this.enemies.length - 1; pi >= 0; pi--) {
          const other = this.enemies[pi];
          if (other.isBonePillar) {
            this.burstParticles(other.x, other.y, '#e4dac4', 9);
            this.enemies.splice(pi, 1);
          }
        }
        syncBossHuntDailyReset(this.state);
        const bh = this.bossHunt;
        const rewardBones = Math.max(0, Math.round(bh.rewardBones || 0));
        this.state.bones = (this.state.bones || 0) + rewardBones;
        const bEntry = this.state.bossHunt.bosses[bh.bossId] || { maxClearedStage: 0 };
        bEntry.maxClearedStage = Math.max(bEntry.maxClearedStage || 0, bh.stage);
        this.state.bossHunt.bosses[bh.bossId] = bEntry;
        if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
        if (!this.state.mission.stats) this.state.mission.stats = {};
        this.state.mission.stats.bossHuntsWon = (this.state.mission.stats.bossHuntsWon || 0) + 1;
        sound.playBone();
        this.spawnFloatingText(e.x, e.y - 26, `+${rewardBones} 🦴`, '#7fffe0', { isBig: true });
        this.callbacks.onHudDirty();
        this.callbacks.onSaveRequest();
      } else if (isMilestoneBoss) {
        // 10th-wave Campaign Boss / Bölge Lordu: Bones + Commander Gear drop + First-Clear Bölge Lordu bonus!
        const w = this.state.wave || 1;
        const peakWave = Math.max(w, this.state.maxWave || w);
        const isRepeatedOldBoss = Boolean(this.state.isFarmingWave) || w < peakWave;
        if (isRepeatedOldBoss) {
          this.callbacks.onHudDirty();
          this.callbacks.onSaveRequest();
          this.callbacks.onToast(`🔁 Farm Boss (${e.name}) yenildi! Altın ve Kemik toplandı.`);
        } else {
          const regInfo = getRegionProgressForWave(w);
          const isLord = (e.bossRole === 'lord') || regInfo.isRegionLord;

          if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
          if (!this.state.mission.stats) this.state.mission.stats = {};
          this.state.mission.stats.bossHuntsWon = (this.state.mission.stats.bossHuntsWon || 0) + 1;

          // Commander Gear drop: Canyon (Tier 1) early, Crystal (Tier 2) on W30+ Region Lords & Tier 2 waves
          const gearTier = (isLord && w >= 30) ? 2 : ((e.bossTier || 1) >= 2 && Math.random() < 0.55 ? 2 : 1);
          const droppedGear = rollCommanderGearDrop(gearTier);
          let gearToastSuffix = '';
          if (droppedGear) {
            if (!this.state.commander) {
              this.state.commander = { rank: 0, equipped: { helmet: null, armor: null, weapon: null, accessory: null }, owned: {} };
            }
            if (!this.state.commander.owned) this.state.commander.owned = {};
            const existing = this.state.commander.owned[droppedGear.id];
            if (existing) {
              existing.copies = (existing.copies || 0) + 1;
              gearToastSuffix = ` • 🎖️ +1 Kopya: ${droppedGear.name}!`;
            } else {
              this.state.commander.owned[droppedGear.id] = { level: 1, copies: 0 };
              gearToastSuffix = ` • 🎖️ YENİ EKİPMAN: ${droppedGear.name}!`;
            }
            this.spawnFloatingText(e.x, e.y - 38, `🎖️ ${droppedGear.name}!`, '#fde047');
          }

          // Forward-only First-Clear Bölge Lordu reward (Cycle 1 only)
          let firstClearSuffix = '';
          if (isLord && regInfo.cycle === 1) {
            if (!Array.isArray(this.state.claimedRegionLords)) {
              this.state.claimedRegionLords = [];
            }
            if (!this.state.claimedRegionLords.includes(regInfo.region.id)) {
              this.state.claimedRegionLords.push(regInfo.region.id);
              this.state.bones = (this.state.bones || 0) + FIRST_CLEAR_LORD_REWARD.bones;
              firstClearSuffix = ` • 🏆 İlk Temizleme: +${FIRST_CLEAR_LORD_REWARD.bones} 🦴!`;
              this.spawnFloatingText(e.x, e.y - 24, `+${FIRST_CLEAR_LORD_REWARD.bones} 🦴!`, '#f8fafc');
            }
          }

          const roleLabel = isLord ? 'Bölge Lordu' : 'Öncü Boss';
          this.callbacks.onHudDirty();
          this.callbacks.onSaveRequest();
          this.callbacks.onToast(`💀 ${roleLabel} (${e.name}) yenildi!${firstClearSuffix}${gearToastSuffix}`);
        }
      }
    }
  }

  checkWaveComplete() {
    if (!this.waveActive) return;
    if (this.spawnQueue.length === 0 && this.enemies.length === 0) {
      this.waveActive = false;
      this.callbacks.onBossUpdate(null);

      if (this.isSummonedBoss) {
        const bh = this.bossHunt;
        this.isSummonedBoss = false;
        this.bossHunt = null;
        this.boneSpikeTelegraphs = [];
        this._bossHuntLastSec = -1;
        this.triggerPetCelebration(3.0);
        let bossShaveSuffix = '';
        if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) {
          const durSec = Math.max(1, (this.state.crateUpgradeDuration || 30000) / 1000);
          const shaveSec = getCrateWaveShaveSec(durSec, { isBoss: true });
          this.state.crateUpgradeEndsAt = Math.max(Date.now(), this.state.crateUpgradeEndsAt - shaveSec * 1000);
          bossShaveSuffix = ` • Cephane -${formatDuration(shaveSec)}`;
        }
        if (bh) {
          this.callbacks.onToast(`🏆 ${bh.bossName} (Aşama ${bh.stage}) yenildi! +${bh.rewardBones} 🦴${bossShaveSuffix}`);
        } else {
          this.callbacks.onToast(`🏆 Boss Avı tamamlandı!${bossShaveSuffix}`);
        }
      } else {
        const clearedWave = this.state.wave;
        const peakWave = Math.max(clearedWave, this.state.maxWave || clearedWave);
        const isFarming = Boolean(this.state.isFarmingWave) && clearedWave < peakWave;

        if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
        if (!this.state.mission.stats) this.state.mission.stats = {};
        this.state.mission.stats.wavesCleared = (this.state.mission.stats.wavesCleared || 0) + 1;

        let crateSpeedSuffix = '';
        if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) {
          const durSec = Math.max(1, (this.state.crateUpgradeDuration || 30000) / 1000);
          const isMilestoneBoss = !isFarming && clearedWave % 10 === 0;
          const shaveSec = getCrateWaveShaveSec(durSec, { isBoss: isMilestoneBoss, isFarming });
          this.state.crateUpgradeEndsAt = Math.max(Date.now(), this.state.crateUpgradeEndsAt - shaveSec * 1000);
          crateSpeedSuffix = ` • Cephane -${formatDuration(shaveSec)}`;
        }

        // Pet celebrates ONLY on 10-wave milestones (boss waves), never on every regular wave!
        if (clearedWave % 10 === 0) {
          this.triggerPetCelebration(3.2);
        }

        if (isFarming) {
          this.callbacks.onToast(`🔁 Farm Dalga ${clearedWave} tamamlandı! (Tekrarlanıyor)${crateSpeedSuffix}`);
        } else {
          this.state.wave += 1;
          this.state.maxWave = Math.max(peakWave, this.state.wave);
          this.state.isFarmingWave = false;
          const prevReg = getRegionProgressForWave(clearedWave);
          const nextReg = getRegionProgressForWave(this.state.wave);
          if (peakWave < FORMATION_UNLOCK_WAVE && this.state.wave >= FORMATION_UNLOCK_WAVE) {
            this.callbacks.onToast('🔓 Dizilim & Taktik açıldı! Artık silahlarının yerini değiştirebilirsin.');
          }
          if (nextReg.region.id !== prevReg.region.id || nextReg.cycle !== prevReg.cycle) {
            const cycleTag = nextReg.isNightmare ? ` (KÂBUS TUR ${nextReg.cycle})` : '';
            this.callbacks.onToast(`🗺️ YENİ BÖLGE: ${nextReg.region.name.toLocaleUpperCase('tr-TR')}${cycleTag}!${crateSpeedSuffix}`);
          } else {
            this.callbacks.onToast(`✅ Dalga ${clearedWave} tamamlandı!${crateSpeedSuffix}`);
          }
        }
      }

      this.callbacks.onWaveStateChanged();
      this.callbacks.onHudDirty();
      this.callbacks.onSaveRequest();
    }
  }

  burstParticles(x, y, color, count) {
    const cap = this.getParticleCap(190);
    const actualCount = this.isLowFx() ? Math.max(1, Math.ceil(count * 0.35)) : count;
    for (let i = 0; i < actualCount && this.particles.length < cap; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 120;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.5 + Math.random() * 3.5,
        color,
        life: 0.3 + Math.random() * 0.25,
        maxLife: 0.55,
      });
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.isShell || p.isChunk) {
        p.vz = (p.vz ?? 0) - 270 * dt;
        p.z = (p.z ?? 0) + p.vz * dt;
        if (p.z <= 0) {
          p.z = 0;
          if (Math.abs(p.vz) > 22 && (p.bounces || 0) < 2) {
            p.vz = -p.vz * (p.isShell ? 0.44 : 0.34);
            p.vx *= 0.68;
            p.vy *= 0.68;
            p.vrot = (p.vrot || 0) * 0.55;
            if (p.isShell && (p.bounces || 0) === 0) {
              sound.playShellClink();
            }
            p.bounces = (p.bounces || 0) + 1;
          } else {
            p.vz = 0;
            p.vx *= 0.8;
            p.vy *= 0.8;
            p.vrot = 0;
          }
        }
      } else if (!p.isMote) {
        p.vx *= p.isSmoke ? 0.94 : 0.92;
        p.vy *= p.isSmoke ? 0.94 : 0.92;
      }
      if (p.vrot) p.rot += p.vrot * dt;
      if (p.isSmoke) p.size += dt * 11;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  updateDeathCorpses(dt) {
    for (let i = this.deathCorpses.length - 1; i >= 0; i--) {
      const c = this.deathCorpses[i];
      c.life -= dt;
      if (c.life <= 0) {
        this.deathCorpses.splice(i, 1);
        continue;
      }
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      const damp = Math.max(0, 1 - dt * 3.4);
      c.vx *= damp;
      c.vy *= damp;
      c.vz -= 540 * dt;
      c.z += c.vz * dt;
      if (c.z < 0) {
        c.z = 0;
        c.vz = -c.vz * 0.24;
        c.vx *= 0.65;
        c.vy *= 0.65;
      }
      if (c.isLaunch) {
        c.rot += c.vrot * dt;
      } else {
        c.rot += (c.targetRot - c.rot) * Math.min(1, dt * 11);
      }
    }
  }

  updateSplats(dt) {
    for (let i = this.splats.length - 1; i >= 0; i--) {
      this.splats[i].life -= dt;
      if (this.splats[i].life <= 0) this.splats.splice(i, 1);
    }
  }

  updateShockwaves(dt) {
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life -= dt;
      if (sw.life <= 0) this.shockwaves.splice(i, 1);
    }
  }

  updateCraters(dt) {
    for (let i = this.craters.length - 1; i >= 0; i--) {
      this.craters[i].life -= dt;
      if (this.craters[i].life <= 0) this.craters.splice(i, 1);
    }
  }

  updateLightningArcs(dt) {
    for (let i = this.lightningArcs.length - 1; i >= 0; i--) {
      const arc = this.lightningArcs[i];
      arc.life -= dt;
      if (arc.life <= 0) this.lightningArcs.splice(i, 1);
    }
  }

  spawnFloatingText(x, y, text, color, opts = {}) {
    if (this.floatingTexts.length > 38) this.floatingTexts.shift();
    const isCrit = Boolean(opts.isCrit);
    const isBig = Boolean(opts.isBig);
    const life = isCrit ? 0.92 : 0.72;
    this.floatingTexts.push({
      x,
      y,
      vx: (Math.random() - 0.5) * (isCrit ? 34 : 22),
      vy: isCrit ? -68 : -46,
      text,
      color,
      isCrit,
      isBig,
      life,
      maxLife: life,
    });
  }

  updateFloatingTexts(dt) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.x += (ft.vx || 0) * dt;
      ft.y += (ft.vy ?? -30) * dt;
      ft.vy = (ft.vy ?? -30) + 52 * dt;
      ft.vx = (ft.vx || 0) * 0.94;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  spawnPetFx(x, y, kind = 'heart') {
    if (this.petFx.length >= 18) this.petFx.shift();
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.9;
    const speed = 20 + Math.random() * 18;
    this.petFx.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 6,
      kind,
      life: 0.95 + Math.random() * 0.35,
      maxLife: 1.3,
      scale: 0.78 + Math.random() * 0.35,
    });
  }

  triggerPetCelebration(duration = 3.0) {
    const activeId = this.state.pets?.activeId;
    if (!activeId || !PETS_BY_ID[activeId] || !this.pet) return;
    this.pet.celebrateTimer = Math.max(this.pet.celebrateTimer, duration);
    this.pet.dir = 'front';
    this.pet.flipX = false;
    for (let i = 0; i < 6; i++) {
      this.spawnPetFx(
        this.pet.x + (Math.random() - 0.5) * 26,
        this.pet.y - 18 + (Math.random() - 0.5) * 10,
        i % 2 === 0 ? 'spark' : 'heart'
      );
    }
  }

  petInteract() {
    const activeId = this.state.pets?.activeId;
    if (!activeId || !PETS_BY_ID[activeId] || !this.pet) return false;
    this.pet.heartTimer = 1.6;
    this.pet.dir = 'front';
    this.pet.flipX = false;
    for (let i = 0; i < 4; i++) {
      this.spawnPetFx(
        this.pet.x + (Math.random() - 0.5) * 20,
        this.pet.y - 20 + (Math.random() - 0.5) * 8,
        i === 2 ? 'spark' : 'heart'
      );
    }
    sound.playCoin();
    return true;
  }

  updatePetAI(dt) {
    // Update floating heart/sparkle FX even if pet is unequipped mid-fade
    for (let i = this.petFx.length - 1; i >= 0; i--) {
      const fx = this.petFx[i];
      fx.life -= dt;
      fx.x += fx.vx * dt;
      fx.y += fx.vy * dt;
      fx.vx *= 0.96;
      if (fx.life <= 0) this.petFx.splice(i, 1);
    }

    const petsState = this.state.pets;
    const activeId = petsState?.activeId;
    if (!activeId || !PETS_BY_ID[activeId] || !petsState?.owned?.[activeId]) return;

    const p = this.pet;
    p.bobPhase += dt * 4.5;
    p.turnTimer = Math.max(0, (p.turnTimer || 0) - dt);
    p.compAlertTimer = Math.max(0, (p.compAlertTimer || 0) - dt);

    const syncPetTurn = () => {
      const dirKey = `${p.dir}:${p.flipX ? 1 : 0}`;
      if (p.prevDirKey && p.prevDirKey !== dirKey) {
        p.turnTimer = p.turnDuration || 0.14;
      }
      p.prevDirKey = dirKey;
    };

    const homeX = this.commander.x + 36;
    const homeY = this.commander.y + 6;

    if (p.celebrateTimer > 0) p.celebrateTimer = Math.max(0, p.celebrateTimer - dt);
    if (p.heartTimer > 0) p.heartTimer = Math.max(0, p.heartTimer - dt);

    const isHappy = p.celebrateTimer > 0 || p.heartTimer > 0;
    if (isHappy) {
      p.vx = 0;
      p.vy = 0;
      p.dir = 'front';
      p.flipX = false;
      p.joyHop = Math.abs(Math.sin(p.bobPhase * 2.3)) * (p.celebrateTimer > 0 ? 12 : 9);
      p.fxTimer -= dt;
      if (p.fxTimer <= 0) {
        p.fxTimer = p.celebrateTimer > 0 ? 0.36 : 0.45;
        this.spawnPetFx(
          p.x + (Math.random() - 0.5) * 20,
          p.y - 22,
          p.celebrateTimer > 0 && Math.random() < 0.55 ? 'spark' : 'heart'
        );
      }
      syncPetTurn();
      return;
    }

    p.joyHop = Math.max(0, p.joyHop - dt * 45);
    const mode = petsState.moveMode === 'roam' ? 'roam' : 'companion';

    if (mode === 'companion') {
      const cMinX = Math.max(ROAD_LEFT + 14, this.commander.x - 56);
      const cMaxX = Math.min(ROAD_RIGHT - 14, this.commander.x + 56);
      const cMinY = BASE_Y + 28;
      const cMaxY = BASE_Y + 52;
      if (!Number.isFinite(p.compTargetX)) p.compTargetX = homeX;
      if (!Number.isFinite(p.compTargetY)) p.compTargetY = homeY;

      if (p.compAlertTimer > 0) {
        p.vx = 0;
        p.vy = 0;
        p.dir = 'back';
        p.flipX = false;
        syncPetTurn();
        return;
      }

      const dx = p.compTargetX - p.x;
      const dy = p.compTargetY - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 3.5) {
        const speed = 66;
        const step = Math.min(dist, speed * dt);
        p.vx = (dx / dist) * speed;
        p.vy = (dy / dist) * speed;
        p.x = Math.max(cMinX, Math.min(cMaxX, p.x + (dx / dist) * step));
        p.y = Math.max(cMinY, Math.min(cMaxY, p.y + (dy / dist) * step));
        p.walkPhase += dt * 11;
        if (Math.abs(dx) >= Math.abs(dy) * 0.65) {
          p.dir = 'side';
          p.flipX = dx < 0;
        } else {
          p.dir = dy < 0 ? 'back' : 'front';
          p.flipX = false;
        }
      } else {
        p.x = p.compTargetX;
        p.y = p.compTargetY;
        p.vx = 0;
        p.vy = 0;

        p.compLookTimer = (p.compLookTimer ?? 2.2) - dt;
        if (p.compLookTimer <= 0) {
          p.compLookTimer = 2.2 + Math.random() * 2.0;
          const curKey = `${p.dir}:${p.flipX ? 1 : 0}`;
          const lookChoices = [
            { dir: 'back', flipX: false, w: 0.35 },
            { dir: 'side', flipX: false, w: 0.25 },
            { dir: 'side', flipX: true, w: 0.25 },
            { dir: 'front', flipX: false, w: 0.15 },
          ].filter((o) => `${o.dir}:${o.flipX ? 1 : 0}` !== curKey);
          const totalW = lookChoices.reduce((sum, o) => sum + o.w, 0);
          let roll = Math.random() * totalW;
          let picked = lookChoices[0];
          for (const o of lookChoices) {
            roll -= o.w;
            if (roll <= 0) {
              picked = o;
              break;
            }
          }
          p.dir = picked.dir;
          p.flipX = picked.flipX;
        }

        p.compPatrolTimer = (p.compPatrolTimer ?? 4.0) - dt;
        if (p.compPatrolTimer <= 0) {
          p.compPatrolTimer = 5.0 + Math.random() * 4.0;
          const curSide = p.x >= this.commander.x ? 1 : -1;
          const nextSide = Math.random() < 0.72 ? -curSide : curSide;
          const offsetMag = 28 + Math.random() * 24;
          p.compTargetX = Math.max(cMinX, Math.min(cMaxX, this.commander.x + nextSide * offsetMag));
          p.compTargetY = Math.max(cMinY, Math.min(cMaxY, this.commander.y + (-4 + Math.random() * 14)));
        }
      }
      syncPetTurn();
      return;
    }

    // Roam mode: freely patrol the open road & behind-barricade command zone (immune to enemies)
    const minX = ROAD_LEFT + 18;
    const maxX = ROAD_RIGHT - 18;
    const minY = 140;
    const maxY = BASE_Y + 48;

    if (p.idlePause > 0) {
      p.idlePause -= dt;
      p.vx = 0;
      p.vy = 0;
      if (p.idlePause <= 0) {
        p.waypointsVisited += 1;
        if (p.waypointsVisited % 3 === 0) {
          p.targetX = homeX + (Math.random() - 0.5) * 14;
          p.targetY = Math.min(maxY, Math.max(minY, homeY + (Math.random() - 0.5) * 10));
        } else {
          p.targetX = minX + Math.random() * (maxX - minX);
          p.targetY = minY + Math.random() * (maxY - minY);
        }
      }
      return;
    }

    const dx = p.targetX - p.x;
    const dy = p.targetY - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 4) {
      const speed = 58;
      const step = Math.min(dist, speed * dt);
      p.vx = (dx / dist) * speed;
      p.vy = (dy / dist) * speed;
      p.x = Math.max(minX, Math.min(maxX, p.x + (dx / dist) * step));
      p.y = Math.max(minY, Math.min(maxY, p.y + (dy / dist) * step));
      p.walkPhase += dt * 11;
      if (Math.abs(dx) >= Math.abs(dy) * 0.65) {
        p.dir = 'side';
        p.flipX = dx < 0;
      } else {
        p.dir = dy < 0 ? 'back' : 'front';
        p.flipX = false;
      }
      syncPetTurn();
    } else {
      p.vx = 0;
      p.vy = 0;
      syncPetTurn();
      p.idlePause = 1.2 + Math.random() * 1.8;
      p.dir = Math.random() < 0.45 ? 'front' : 'back';
      p.flipX = false;
    }
  }

  hitTestPet(wx, wy) {
    const activeId = this.state.pets?.activeId;
    if (!activeId || !PETS_BY_ID[activeId] || !this.pet) return false;
    return Math.hypot(wx - this.pet.x, wy - (this.pet.y - 12)) <= 24;
  }

  hitTestSlot(wx, wy) {
    for (const slot of this.state.slots) {
      const pos = getSlotPosition(slot);
      if (Math.abs(wx - pos.x) <= 30 && Math.abs(wy - pos.y) <= 30) {
        return slot.index;
      }
    }
    return -1;
  }
}
