import { MAX_CRATE_LEVEL, WEAPONS_BY_ID } from './data.js';

const SAVE_KEY = 'gun_army_mobile_save_v2';

export const SLOT_UNLOCK_ORDER = [2, 8, 3, 9, 1, 7, 4, 10, 0, 6, 5, 11];

export function createInitialSlots(unlockedCount = 4) {
  const unlockedSet = new Set(SLOT_UNLOCK_ORDER.slice(0, unlockedCount));
  const slots = [];
  for (let i = 0; i < 12; i++) {
    const side = i < 6 ? 'left' : 'right';
    const row = i % 6;
    slots.push({
      index: i,
      side,
      row,
      unlocked: unlockedSet.has(i),
      weaponUid: null,
    });
  }
  return slots;
}

export function createDefaultState() {
  const w1 = { uid: 'w_init_1', weaponId: 'pistol', stars: 1 };
  const w2 = { uid: 'w_init_2', weaponId: 'pistol', stars: 1 };
  const slots = createInitialSlots(4);
  slots[2].weaponUid = w1.uid;
  slots[8].weaponUid = w2.uid;

  return {
    gold: 80,
    keys: 0,
    wave: 1,
    crateLevel: 1,
    crateOpens: 0,
    nextUid: 3,
    autoWave: true,
    speedMult: 1,
    commanderSkin: 'default', // Ready for future skins!
    upgrades: {
      slots: 0,
      speed: 0,
      magnet: 0,
      drone: 0,
      baseHp: 0,
    },
    inventory: [w1, w2],
    slots,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.inventory) || !Array.isArray(parsed.slots) || parsed.slots.length !== 12) {
      return createDefaultState();
    }
    const base = createDefaultState();
    const validInventory = parsed.inventory.filter(
      (item) => item && typeof item.uid === 'string' && WEAPONS_BY_ID[item.weaponId]
    );
    const invSet = new Set(validInventory.map((w) => w.uid));
    const unlockedCount = Math.min(12, 4 + (parsed.upgrades?.slots || 0));
    const freshSlots = createInitialSlots(unlockedCount);
    for (let i = 0; i < 12; i++) {
      const uid = parsed.slots[i]?.weaponUid;
      if (freshSlots[i].unlocked && uid && invSet.has(uid)) {
        freshSlots[i].weaponUid = uid;
      }
    }
    return {
      ...base,
      gold: Number.isFinite(parsed.gold) ? Math.max(0, Math.floor(parsed.gold)) : base.gold,
      keys: Number.isFinite(parsed.keys) ? Math.max(0, Math.floor(parsed.keys)) : base.keys,
      wave: Number.isFinite(parsed.wave) ? Math.max(1, Math.floor(parsed.wave)) : base.wave,
      crateLevel: Number.isFinite(parsed.crateLevel)
        ? Math.max(1, Math.min(MAX_CRATE_LEVEL, Math.floor(parsed.crateLevel)))
        : 1,
      crateOpens: Number.isFinite(parsed.crateOpens) ? Math.max(0, Math.floor(parsed.crateOpens)) : 0,
      nextUid: Number.isFinite(parsed.nextUid) ? parsed.nextUid : validInventory.length + 10,
      autoWave: typeof parsed.autoWave === 'boolean' ? parsed.autoWave : base.autoWave,
      speedMult: parsed.speedMult === 2 ? 2 : 1,
      commanderSkin: typeof parsed.commanderSkin === 'string' ? parsed.commanderSkin : 'default',
      upgrades: { ...base.upgrades, ...(parsed.upgrades || {}) },
      inventory: validInventory,
      slots: freshSlots,
    };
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

export function getWeaponByUid(state, uid) {
  return state.inventory.find((w) => w.uid === uid) || null;
}

export function getEquippedSlotIndex(state, uid) {
  const s = state.slots.find((slot) => slot.weaponUid === uid);
  return s ? s.index : -1;
}

export function addWeaponToInventory(state, weaponId) {
  const item = {
    uid: `w_${state.nextUid++}`,
    weaponId,
    stars: 1,
  };
  state.inventory.push(item);
  return item;
}

export function getMaxBaseHp(state) {
  return 100 + (state.upgrades.baseHp || 0) * 35;
}

export function unlockNextSlot(state) {
  const targetIdx = SLOT_UNLOCK_ORDER.find((idx) => !state.slots[idx].unlocked);
  if (targetIdx !== undefined) {
    state.slots[targetIdx].unlocked = true;
    return targetIdx;
  }
  return -1;
}
