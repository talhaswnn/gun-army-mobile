import {
  BESTIARY_ENTRIES,
  CAMPAIGN_REGIONS_BY_ID,
  COMMANDER_GEAR_BY_ID,
  COMMANDER_GEAR_SLOTS,
  computeLegacyWorkshopRefund,
  MAX_COMMANDER_RANK,
  MAX_CRATE_LEVEL,
  MAX_GEAR_LEVEL,
  MAX_WEAPON_LEVEL,
  RARITY_ORDER,
  sanitizeAutoCrateMulti,
  WEAPON_SLOT_LAYOUT,
  WEAPON_SPEC_TIERS,
  WEAPON_SPECIALIZATIONS,
  WEAPONS_BY_ID,
} from './data.js?v=151';

const SAVE_KEY = 'gun_army_mobile_save_v2';

export function createDefaultWorkshop() {
  return {};
}

export function createDedicatedSlots() {
  return WEAPON_SLOT_LAYOUT.map((cfg) => ({
    index: cfg.index,
    weaponId: cfg.weaponId,
    side: cfg.side,
    row: cfg.row,
    unlocked: false,
    level: 0,
    copies: 0,
  }));
}

export function createDefaultMissionState() {
  return {
    index: 0,
    stats: {
      weaponUpgrades: 0,
      bossHuntsWon: 0,
      wavesCleared: 0,
    },
    repeatBase: {
      wavesCleared: 0,
      crateOpens: 0,
      weaponUpgrades: 0,
      bossHuntsWon: 0,
    },
  };
}

export function createDefaultBestiaryState() {
  return {
    discovered: { walker: true },
    kills: {},
    claimed: {},
  };
}

export function createDefaultCommanderState() {
  return {
    rank: 0,
    equipped: {
      helmet: null,
      armor: null,
      weapon: null,
      accessory: null,
    },
    owned: {},
  };
}

export function createDefaultState() {
  const slots = createDedicatedSlots();
  // Starter weapon: Taktik Tabanca unlocked at Lv. 1 in its dedicated bay
  slots[0].unlocked = true;
  slots[0].level = 1;

  return {
    schemaVersion: 12,
    gold: 50,
    bones: 3,
    keys: 0,
    bossCores: 0,
    wave: 1,
    maxWave: 1,
    isFarmingWave: false,
    crateLevel: 1,
    crateUpgradeEndsAt: 0,
    crateUpgradeDuration: 0,
    crateOpens: 0,
    crateMulti: 1,
    autoStopRarity: 'epic',
    pendingRoll: null,
    mission: createDefaultMissionState(),
    autoWave: true,
    speedMult: 1,
    muted: false,
    soundVolume: 1,
    showDamageNumbers: true,
    compactDamageNumbers: false,
    screenShakeEnabled: true,
    lowFxMode: false,
    theme: 'arcade',
    commanderSkin: 'default',
    claimedRegionLords: [],
    bestiary: createDefaultBestiaryState(),
    commander: createDefaultCommanderState(),
    upgrades: {
      speed: 0,
      drone: 0,
    },
    workshop: createDefaultWorkshop(),
    weaponSpecs: {},
    slots,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return createDefaultState();

    const base = createDefaultState();
    const freshSlots = createDedicatedSlots();
    const slotByWeapon = Object.fromEntries(freshSlots.map((s) => [s.weaponId, s]));

    const isV3Dedicated =
      Array.isArray(parsed.slots) &&
      parsed.slots.length === WEAPON_SLOT_LAYOUT.length &&
      parsed.slots.every((s) => s && typeof s.weaponId === 'string');

    let migratedRefund = 0;

    if (isV3Dedicated) {
      for (const saved of parsed.slots) {
        const target = slotByWeapon[saved.weaponId];
        if (!target) continue;
        const lv = Number.isFinite(saved.level)
          ? Math.max(0, Math.min(MAX_WEAPON_LEVEL, Math.floor(saved.level)))
          : 0;
        if (saved.unlocked && lv >= 1) {
          target.unlocked = true;
          target.level = lv;
          target.copies = Number.isFinite(saved.copies) ? Math.max(0, Math.floor(saved.copies)) : 0;
        }
      }
    } else if (Array.isArray(parsed.inventory)) {
      // Zero-loss migration from legacy 12-slot inventory save -> 14 dedicated weapon slots!
      for (const item of parsed.inventory) {
        if (!item || !WEAPONS_BY_ID[item.weaponId]) continue;
        const target = slotByWeapon[item.weaponId];
        if (!target) continue;
        const addLv = Number.isFinite(item.stars) ? Math.max(1, Math.floor(item.stars)) : 1;
        target.unlocked = true;
        target.level = Math.min(MAX_WEAPON_LEVEL, target.level + addLv);
      }
    }

    // Guarantee at least 1 unlocked weapon (pistol)
    if (!freshSlots.some((s) => s.unlocked)) {
      freshSlots[0].unlocked = true;
      freshSlots[0].level = 1;
    }

    const parsedUpg = parsed.upgrades || {};
    // One-time gold refund for deprecated firepower/firerate upgrades on pre-v4 saves
    if ((parsed.schemaVersion || 0) < 4) {
      const oldFp = Number.isFinite(parsedUpg.firepower)
        ? Math.max(0, Math.min(15, Math.floor(parsedUpg.firepower)))
        : 0;
      const oldFr = Number.isFinite(parsedUpg.firerate)
        ? Math.max(0, Math.min(10, Math.floor(parsedUpg.firerate)))
        : 0;
      for (let i = 0; i < oldFp; i++) {
        migratedRefund += Math.round(110 * Math.pow(1.72, i));
      }
      for (let i = 0; i < oldFr; i++) {
        migratedRefund += Math.round(160 * Math.pow(1.85, i));
      }
    }

    // One-time gold refund for deprecated speed/drone upgrades on pre-v8 saves (Komutan 2.0 auto-magnet)
    if ((parsed.schemaVersion || 0) < 8) {
      const oldSpd = Number.isFinite(parsedUpg.speed)
        ? Math.max(0, Math.min(8, Math.floor(parsedUpg.speed)))
        : 0;
      const oldDrn = Number.isFinite(parsedUpg.drone)
        ? Math.max(0, Math.min(3, Math.floor(parsedUpg.drone)))
        : 0;
      for (let i = 0; i < oldSpd; i++) {
        migratedRefund += Math.round(75 * Math.pow(1.75, i));
      }
      for (let i = 0; i < oldDrn; i++) {
        migratedRefund += Math.round(350 * Math.pow(2.6, i));
      }
    }

    const upgrades = { speed: 0, drone: 0 };

    const commander = createDefaultCommanderState();
    const parsedCmd = parsed.commander;
    if (parsedCmd && typeof parsedCmd === 'object') {
      if (Number.isFinite(parsedCmd.rank)) {
        commander.rank = Math.max(0, Math.min(MAX_COMMANDER_RANK, Math.floor(parsedCmd.rank)));
      }
      if (parsedCmd.owned && typeof parsedCmd.owned === 'object') {
        for (const [itemId, entry] of Object.entries(parsedCmd.owned)) {
          if (!COMMANDER_GEAR_BY_ID[itemId] || !entry || typeof entry !== 'object') continue;
          const lv = Number.isFinite(entry.level) ? Math.max(1, Math.min(MAX_GEAR_LEVEL, Math.floor(entry.level))) : 1;
          const cp = Number.isFinite(entry.copies) ? Math.max(0, Math.floor(entry.copies)) : 0;
          commander.owned[itemId] = { level: lv, copies: cp };
        }
      }
      if (parsedCmd.equipped && typeof parsedCmd.equipped === 'object') {
        for (const slotDef of COMMANDER_GEAR_SLOTS) {
          const eqId = parsedCmd.equipped[slotDef.id];
          if (eqId && COMMANDER_GEAR_BY_ID[eqId]?.slot === slotDef.id && commander.owned[eqId]) {
            commander.equipped[slotDef.id] = eqId;
          }
        }
      }
    }

    let bossCores = Number.isFinite(parsed.bossCores) ? Math.max(0, Math.floor(parsed.bossCores)) : 0;
    if ((parsed.schemaVersion || 0) < 6 && Number.isFinite(parsed.bossChests) && parsed.bossChests > 0) {
      bossCores += Math.floor(parsed.bossChests) * 3;
    }

    // One-time 100% Gold + Boss Core refund when legacy Workshop elements are replaced by Weapon Skill Trees (v12)
    let workshopGoldRefund = 0;
    if ((parsed.schemaVersion || 0) < 12 && parsed.workshop && typeof parsed.workshop === 'object') {
      const refund = computeLegacyWorkshopRefund(parsed.workshop);
      workshopGoldRefund = refund.goldRefund;
      bossCores += refund.coreRefund;
    }
    const workshop = {};

    const baseGold = Number.isFinite(parsed.gold) ? Math.max(0, Math.floor(parsed.gold)) : base.gold;

    let pendingRoll = null;
    if (parsed.pendingRoll && typeof parsed.pendingRoll === 'object' && WEAPONS_BY_ID[parsed.pendingRoll.weaponId]) {
      const targetSlot = slotByWeapon[parsed.pendingRoll.weaponId];
      pendingRoll = {
        weaponId: parsed.pendingRoll.weaponId,
        slotIndex: targetSlot ? targetSlot.index : 0,
      };
    }

    const mission = createDefaultMissionState();
    if (parsed.mission && typeof parsed.mission === 'object') {
      if (Number.isFinite(parsed.mission.index)) {
        mission.index = Math.max(0, Math.floor(parsed.mission.index));
      }
      if (parsed.mission.stats && typeof parsed.mission.stats === 'object') {
        for (const k of ['weaponUpgrades', 'bossHuntsWon', 'wavesCleared']) {
          if (Number.isFinite(parsed.mission.stats[k])) {
            mission.stats[k] = Math.max(0, Math.floor(parsed.mission.stats[k]));
          }
        }
      }
      if (parsed.mission.repeatBase && typeof parsed.mission.repeatBase === 'object') {
        for (const k of ['wavesCleared', 'crateOpens', 'weaponUpgrades', 'bossHuntsWon']) {
          if (Number.isFinite(parsed.mission.repeatBase[k])) {
            mission.repeatBase[k] = Math.max(0, Math.floor(parsed.mission.repeatBase[k]));
          }
        }
      }
    }

    const crateLevel = Number.isFinite(parsed.crateLevel)
      ? Math.max(1, Math.min(MAX_CRATE_LEVEL, Math.floor(parsed.crateLevel)))
      : 1;
    const crateMulti = Number.isFinite(parsed.crateMulti)
      ? sanitizeAutoCrateMulti(parsed.crateMulti, crateLevel)
      : 1;

    const claimedRegionLords = Array.isArray(parsed.claimedRegionLords)
      ? Array.from(new Set(parsed.claimedRegionLords.filter((id) => Boolean(CAMPAIGN_REGIONS_BY_ID[id]))))
      : [];

    const waveNum = Number.isFinite(parsed.wave) ? Math.max(1, Math.floor(parsed.wave)) : base.wave;
    const maxWave = Math.max(
      waveNum,
      Number.isFinite(parsed.maxWave) ? Math.max(1, Math.floor(parsed.maxWave)) : waveNum
    );
    const isFarmingWave = Boolean(parsed.isFarmingWave && waveNum < maxWave);
    const bestiary = createDefaultBestiaryState();
    if (parsed.bestiary && typeof parsed.bestiary === 'object') {
      if (parsed.bestiary.discovered && typeof parsed.bestiary.discovered === 'object') {
        for (const entry of BESTIARY_ENTRIES) {
          if (parsed.bestiary.discovered[entry.id]) bestiary.discovered[entry.id] = true;
        }
      }
      if (parsed.bestiary.kills && typeof parsed.bestiary.kills === 'object') {
        for (const entry of BESTIARY_ENTRIES) {
          const val = parsed.bestiary.kills[entry.id];
          if (Number.isFinite(val) && val > 0) bestiary.kills[entry.id] = Math.floor(val);
        }
      }
      if (parsed.bestiary.claimed && typeof parsed.bestiary.claimed === 'object') {
        for (const entry of BESTIARY_ENTRIES) {
          if (parsed.bestiary.claimed[entry.id]) bestiary.claimed[entry.id] = true;
        }
      }
    }
    // Backfill discovered entries for existing players based on wave & cleared region lords
    for (const entry of BESTIARY_ENTRIES) {
      if (
        entry.id === 'walker'
        || maxWave > entry.unlockWave
        || (entry.regionId && claimedRegionLords.includes(entry.regionId))
      ) {
        bestiary.discovered[entry.id] = true;
      }
    }

    const weaponSpecs = {};
    if (parsed.weaponSpecs && typeof parsed.weaponSpecs === 'object') {
      for (const [wId, tiersObj] of Object.entries(parsed.weaponSpecs)) {
        if (!WEAPON_SPECIALIZATIONS[wId] || !tiersObj || typeof tiersObj !== 'object') continue;
        const clean = {};
        for (const t of WEAPON_SPEC_TIERS) {
          const val = tiersObj[t] || tiersObj[String(t)];
          if (val === 'a' || val === 'b') clean[t] = val;
        }
        if (Object.keys(clean).length > 0) {
          weaponSpecs[wId] = clean;
        }
      }
    }

    const migrated = {
      ...base,
      schemaVersion: 12,
      gold: baseGold + migratedRefund + workshopGoldRefund,
      bones: Number.isFinite(parsed.bones) ? Math.max(0, Math.floor(parsed.bones)) : base.bones,
      keys: Number.isFinite(parsed.keys) ? Math.max(0, Math.floor(parsed.keys)) : base.keys,
      bossCores,
      wave: waveNum,
      maxWave,
      isFarmingWave,
      crateLevel,
      crateUpgradeEndsAt: Number.isFinite(parsed.crateUpgradeEndsAt) ? Math.max(0, parsed.crateUpgradeEndsAt) : 0,
      crateUpgradeDuration: Number.isFinite(parsed.crateUpgradeDuration) ? Math.max(0, parsed.crateUpgradeDuration) : 0,
      crateOpens: Number.isFinite(parsed.crateOpens) ? Math.max(0, Math.floor(parsed.crateOpens)) : 0,
      crateMulti,
      autoStopRarity: RARITY_ORDER.slice(1).includes(parsed.autoStopRarity) ? parsed.autoStopRarity : 'epic',
      pendingRoll,
      mission,
      autoWave: typeof parsed.autoWave === 'boolean' ? parsed.autoWave : base.autoWave,
      speedMult: parsed.speedMult === 2 ? 2 : 1,
      muted: Boolean(parsed.muted),
      soundVolume: Number.isFinite(parsed.soundVolume)
        ? Math.max(0, Math.min(1, parsed.soundVolume))
        : base.soundVolume,
      showDamageNumbers: typeof parsed.showDamageNumbers === 'boolean'
        ? parsed.showDamageNumbers
        : base.showDamageNumbers,
      compactDamageNumbers: typeof parsed.compactDamageNumbers === 'boolean'
        ? parsed.compactDamageNumbers
        : base.compactDamageNumbers,
      screenShakeEnabled: typeof parsed.screenShakeEnabled === 'boolean'
        ? parsed.screenShakeEnabled
        : base.screenShakeEnabled,
      lowFxMode: typeof parsed.lowFxMode === 'boolean'
        ? parsed.lowFxMode
        : base.lowFxMode,
      theme: 'arcade',
      commanderSkin: typeof parsed.commanderSkin === 'string' ? parsed.commanderSkin : 'default',
      claimedRegionLords,
      bestiary,
      commander,
      upgrades,
      workshop,
      weaponSpecs,
      slots: freshSlots,
    };
    if ((parsed.schemaVersion || 0) < 12) {
      saveState(migrated);
    }
    return migrated;
  } catch (err) {
    console.warn('Save load failed, using default state:', err);
    return createDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('Save failed:', err);
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (err) {
    console.warn('Clear save failed:', err);
  }
}

export function getSlotByWeaponId(state, weaponId) {
  return state.slots.find((s) => s.weaponId === weaponId) || null;
}

export function getUnlockedWeaponCount(state) {
  let count = 0;
  for (const s of state.slots) {
    if (s.unlocked && s.level > 0) count += 1;
  }
  return count;
}
