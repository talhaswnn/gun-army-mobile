export const RARITY_ORDER = [
  'common',
  'uncommon',
  'rare',
  'epic',
  'legendary',
  'mythic',
  'ancient',
  'chaos',
  'cosmic',
];

export const RARITIES = {
  common:    { id: 'common',    label: 'Sıradan',  color: '#9ca3af', salvage: 8,    tier: 1 },
  uncommon:  { id: 'uncommon',  label: 'Sıradışı', color: '#4ade80', salvage: 18,   tier: 2 },
  rare:      { id: 'rare',      label: 'Nadir',    color: '#38bdf8', salvage: 40,   tier: 3 },
  epic:      { id: 'epic',      label: 'Epik',     color: '#c084fc', salvage: 95,   tier: 4 },
  legendary: { id: 'legendary', label: 'Efsanevi', color: '#fbbf24', salvage: 230,  tier: 5 },
  mythic:    { id: 'mythic',    label: 'Mitik',    color: '#fb7185', salvage: 560,  tier: 6 },
  ancient:   { id: 'ancient',   label: 'Kadim',    color: '#fb923c', salvage: 1350, tier: 7 },
  chaos:     { id: 'chaos',     label: 'Kaos',     color: '#e879f9', salvage: 3200, tier: 8 },
  cosmic:    { id: 'cosmic',    label: 'Kozmik',   color: '#2dd4bf', salvage: 7500, tier: 9 },
};

export const WEAPONS = [
  {
    id: 'pistol',
    spriteId: 'pistol',
    name: 'Taktik Tabanca',
    rarity: 'common',
    damage: 10,
    fireRate: 1.4,
    range: 185,
    projectileSpeed: 540,
    projectileColor: '#fde047',
    ammoType: 'pistol',
    pellets: 1,
    spread: 0.03,
    splash: 0,
    pierce: 0,
    bodyColor: '#facc15',
    barrelLen: 14,
    barrelWidth: 5,
  },
  {
    id: 'smg',
    spriteId: 'smg',
    name: 'MP5 Hafif Makineli',
    rarity: 'common',
    damage: 7,
    fireRate: 3.6,
    range: 195,
    projectileSpeed: 600,
    projectileColor: '#fef08a',
    ammoType: 'pistol',
    pellets: 1,
    spread: 0.09,
    splash: 0,
    pierce: 0,
    bodyColor: '#64748b',
    barrelLen: 17,
    barrelWidth: 5,
  },
  {
    id: 'uzi',
    spriteId: 'uzi',
    name: 'Seri Taktik Uzi',
    rarity: 'uncommon',
    damage: 10,
    fireRate: 5.0,
    range: 200,
    projectileSpeed: 640,
    projectileColor: '#86efac',
    ammoType: 'pistol',
    pellets: 1,
    spread: 0.11,
    splash: 0,
    pierce: 0,
    bodyColor: '#4ade80',
    barrelLen: 17,
    barrelWidth: 5,
  },
  {
    id: 'shotgun',
    spriteId: 'shotgun',
    name: 'Savaş Pompalısı',
    rarity: 'uncommon',
    damage: 15,
    fireRate: 1.1,
    range: 170,
    projectileSpeed: 520,
    projectileColor: '#fb923c',
    ammoType: 'buckshot',
    pellets: 4,
    spread: 0.28,
    splash: 0,
    pierce: 0,
    bodyColor: '#ea580c',
    barrelLen: 19,
    barrelWidth: 6,
  },
  {
    id: 'ak47',
    spriteId: 'ak47',
    name: 'AK-47 Taarruz',
    rarity: 'rare',
    damage: 24,
    fireRate: 3.9,
    range: 220,
    projectileSpeed: 670,
    projectileColor: '#fde047',
    ammoType: 'rifle',
    pellets: 1,
    spread: 0.06,
    splash: 0,
    pierce: 0,
    bodyColor: '#b45309',
    barrelLen: 21,
    barrelWidth: 5,
  },
  {
    id: 'carbine',
    spriteId: 'carbine',
    name: 'M4A1 Taktik Karabin',
    rarity: 'rare',
    damage: 28,
    fireRate: 4.3,
    range: 235,
    projectileSpeed: 720,
    projectileColor: '#7dd3fc',
    ammoType: 'rifle',
    pellets: 1,
    spread: 0.04,
    splash: 0,
    pierce: 0,
    bodyColor: '#0284c7',
    barrelLen: 22,
    barrelWidth: 5,
  },
  {
    id: 'sniper',
    spriteId: 'sniper',
    name: 'Ağır Keskin Nişancı',
    rarity: 'epic',
    damage: 165,
    fireRate: 0.85,
    range: 315,
    projectileSpeed: 980,
    projectileColor: '#38e8ff',
    ammoType: 'sniper',
    pellets: 1,
    spread: 0.01,
    splash: 0,
    pierce: 2,
    bodyColor: '#0ea5e9',
    barrelLen: 26,
    barrelWidth: 4,
  },
  {
    id: 'rpg',
    spriteId: 'rpg',
    name: 'Dörtlü RPG',
    rarity: 'epic',
    damage: 215,
    fireRate: 0.7,
    range: 275,
    projectileSpeed: 380,
    projectileColor: '#f97316',
    ammoType: 'rocket',
    pellets: 1,
    spread: 0.04,
    splash: 60,
    pierce: 0,
    bodyColor: '#16a34a',
    barrelLen: 22,
    barrelWidth: 8,
  },
  {
    id: 'lmg',
    spriteId: 'lmg',
    name: 'Tamburlu LMG',
    rarity: 'legendary',
    damage: 66,
    fireRate: 7.8,
    range: 260,
    projectileSpeed: 750,
    projectileColor: '#fbbf24',
    ammoType: 'rifle',
    pellets: 1,
    spread: 0.1,
    splash: 0,
    pierce: 0,
    bodyColor: '#f59e0b',
    barrelLen: 24,
    barrelWidth: 7,
  },
  {
    id: 'heavy_shotgun',
    spriteId: 'heavy_shotgun',
    name: 'Altın Yıkım Pompalısı',
    rarity: 'legendary',
    damage: 98,
    fireRate: 1.45,
    range: 215,
    projectileSpeed: 640,
    projectileColor: '#fde047',
    ammoType: 'slug_buck',
    pellets: 5,
    spread: 0.25,
    splash: 0,
    pierce: 1,
    bodyColor: '#fbbf24',
    barrelLen: 21,
    barrelWidth: 6,
  },
  {
    id: 'minigun',
    spriteId: 'minigun',
    name: 'Cehennem Minigun',
    rarity: 'mythic',
    damage: 120,
    fireRate: 13.0,
    range: 290,
    projectileSpeed: 840,
    projectileColor: '#fb7185',
    ammoType: 'minigun',
    pellets: 1,
    spread: 0.11,
    splash: 0,
    pierce: 1,
    bodyColor: '#e11d48',
    barrelLen: 26,
    barrelWidth: 9,
  },
  {
    id: 'railgun',
    spriteId: 'railgun',
    name: 'Kadim Raylı Tüfek',
    rarity: 'ancient',
    damage: 1450,
    fireRate: 1.55,
    range: 340,
    projectileSpeed: 1180,
    projectileColor: '#fb923c',
    ammoType: 'railgun',
    pellets: 1,
    spread: 0.005,
    splash: 0,
    pierce: 5,
    bodyColor: '#ea580c',
    barrelLen: 28,
    barrelWidth: 5,
  },
  {
    id: 'thermobaric',
    spriteId: 'thermobaric',
    name: 'Kaos Termobarik Top',
    rarity: 'chaos',
    damage: 2750,
    fireRate: 1.15,
    range: 310,
    projectileSpeed: 460,
    projectileColor: '#e879f9',
    ammoType: 'thermobaric',
    pellets: 1,
    spread: 0.03,
    splash: 82,
    pierce: 0,
    bodyColor: '#c026d3',
    barrelLen: 24,
    barrelWidth: 9,
  },
  {
    id: 'starbreaker',
    spriteId: 'starbreaker',
    name: 'Kozmik Yıldız Yıkıcı',
    rarity: 'cosmic',
    damage: 490,
    fireRate: 15.5,
    range: 330,
    projectileSpeed: 980,
    projectileColor: '#2dd4bf',
    ammoType: 'cosmic',
    pellets: 1,
    spread: 0.08,
    splash: 0,
    pierce: 3,
    bodyColor: '#14b8a6',
    barrelLen: 28,
    barrelWidth: 10,
  },
];

export const WEAPONS_BY_ID = Object.fromEntries(WEAPONS.map((w) => [w.id, w]));

export const MAX_WEAPON_LEVEL = 25;

export function roundNiceCost(raw) {
  const v = Math.max(1, Number(raw) || 0);
  if (v < 500) return Math.round(v / 10) * 10;
  if (v < 5000) return Math.round(v / 50) * 50;
  if (v < 50000) return Math.round(v / 100) * 100;
  if (v < 500000) return Math.round(v / 500) * 500;
  return Math.round(v / 1000) * 1000;
}

// Milestone promotion multipliers at Sv.5, 10, 15, 20, 25 (syncs with x1.45 power spike)
export const WEAPON_MILESTONE_MULTIPLIERS = {
  5:  { copyMult: 1.50, goldMult: 1.55 },
  10: { copyMult: 1.60, goldMult: 1.70 },
  15: { copyMult: 1.70, goldMult: 1.80 },
  20: { copyMult: 1.80, goldMult: 1.90 },
  25: { copyMult: 1.95, goldMult: 2.00 },
};

// Balanced rarity-scaled Copy + Gold requirements for weapon leveling (Sv. 1 -> Sv. 25)
export const WEAPON_UPGRADE_RARITY_CONFIG = {
  common:    { baseCopies: 5, copyStep: 2.0,  copyGrowth: 1.088, copyQuad: 0.72, baseGold: 120,   goldScale: 1.36 },
  uncommon:  { baseCopies: 4, copyStep: 1.8,  copyGrowth: 1.086, copyQuad: 0.68, baseGold: 260,   goldScale: 1.35 },
  rare:      { baseCopies: 4, copyStep: 1.6,  copyGrowth: 1.084, copyQuad: 0.64, baseGold: 600,   goldScale: 1.335 },
  epic:      { baseCopies: 3, copyStep: 1.4,  copyGrowth: 1.080, copyQuad: 0.56, baseGold: 1450,  goldScale: 1.315 },
  legendary: { baseCopies: 3, copyStep: 1.2,  copyGrowth: 1.075, copyQuad: 0.44, baseGold: 3300,  goldScale: 1.295 },
  mythic:    { baseCopies: 3, copyStep: 1.05, copyGrowth: 1.070, copyQuad: 0.38, baseGold: 7500,  goldScale: 1.275 },
  ancient:   { baseCopies: 2, copyStep: 0.95, copyGrowth: 1.065, copyQuad: 0.26, baseGold: 17000, goldScale: 1.262 },
  chaos:     { baseCopies: 2, copyStep: 0.75, copyGrowth: 1.055, copyQuad: 0.17, baseGold: 35000, goldScale: 1.242 },
  cosmic:    { baseCopies: 2, copyStep: 0.50, copyGrowth: 1.045, copyQuad: 0.10, baseGold: 75000, goldScale: 1.225 },
};

export function getWeaponUpgradeRequirement(weaponDef, currentLevel = 1) {
  if (!weaponDef || currentLevel >= MAX_WEAPON_LEVEL) return null;
  const lv = Math.max(1, Math.floor(currentLevel));
  const stepIdx = lv - 1;
  const nextLevel = lv + 1;
  const isMilestoneNext = nextLevel % 5 === 0;
  const cfg = WEAPON_UPGRADE_RARITY_CONFIG[weaponDef.rarity] || WEAPON_UPGRADE_RARITY_CONFIG.common;

  let copies;
  if (stepIdx === 0) {
    copies = cfg.baseCopies;
  } else {
    const lateExtra = (cfg.copyQuad || 0) * Math.pow(Math.max(0, stepIdx - 3), 1.55);
    const rawCopies = cfg.baseCopies * Math.pow(cfg.copyGrowth, stepIdx) + stepIdx * cfg.copyStep + lateExtra;
    copies = Math.max(cfg.baseCopies + stepIdx, Math.round(rawCopies));
  }

  const msMult = isMilestoneNext
    ? (WEAPON_MILESTONE_MULTIPLIERS[nextLevel] || { copyMult: 1.5, goldMult: 1.55 })
    : null;
  if (msMult) {
    copies = Math.round(copies * msMult.copyMult);
  }

  let rawGold = cfg.baseGold * Math.pow(cfg.goldScale, stepIdx);
  if (msMult) {
    rawGold *= msMult.goldMult;
  }
  const goldCost = stepIdx === 0 ? cfg.baseGold : roundNiceCost(rawGold);

  return {
    copies,
    goldCost,
    nextLevel,
    isMilestoneNext,
    milestoneCopyMult: msMult ? msMult.copyMult : 1,
    milestoneGoldMult: msMult ? msMult.goldMult : 1,
  };
}

export function getWeaponMilestoneMultiplier(level = 1) {
  const tiers = Math.floor(Math.max(0, level) / 5);
  return Math.pow(1.45, tiers);
}

// 14 dedicated turret mounts (7 Left + 7 Right), progressing from base (row 6) up to frontline (row 0)
export const WEAPON_SLOT_LAYOUT = [
  { index: 0,  weaponId: 'pistol',        side: 'left',  row: 6 },
  { index: 1,  weaponId: 'smg',           side: 'right', row: 6 },
  { index: 2,  weaponId: 'uzi',           side: 'left',  row: 5 },
  { index: 3,  weaponId: 'shotgun',       side: 'right', row: 5 },
  { index: 4,  weaponId: 'ak47',          side: 'left',  row: 4 },
  { index: 5,  weaponId: 'carbine',       side: 'right', row: 4 },
  { index: 6,  weaponId: 'sniper',        side: 'left',  row: 3 },
  { index: 7,  weaponId: 'rpg',           side: 'right', row: 3 },
  { index: 8,  weaponId: 'lmg',           side: 'left',  row: 2 },
  { index: 9,  weaponId: 'heavy_shotgun', side: 'right', row: 2 },
  { index: 10, weaponId: 'minigun',       side: 'left',  row: 1 },
  { index: 11, weaponId: 'railgun',       side: 'right', row: 1 },
  { index: 12, weaponId: 'thermobaric',   side: 'left',  row: 0 },
  { index: 13, weaponId: 'starbreaker',   side: 'right', row: 0 },
];

export function getWeaponDamage(weaponDef, level = 1, workshop = null) {
  const lvMult = 1 + (Math.max(1, level) - 1) * 0.45;
  const milestoneMult = getWeaponMilestoneMultiplier(level);
  const attState = getWeaponAttachmentState(workshop, weaponDef.id);
  let bonus = 0;
  if (attState?.id === 'pierce') {
    bonus += (0.05 + attState.level * 0.05) * attState.powerMult;
  } else if (attState?.id === 'cosmic') {
    bonus += (0.06 + attState.level * 0.06) * attState.powerMult;
  }
  return Math.round(weaponDef.damage * lvMult * milestoneMult * (1 + bonus));
}

export function getWeaponFireRate(weaponDef, level = 1) {
  const tiers = Math.floor(Math.max(0, level) / 5);
  return weaponDef.fireRate * (1 + tiers * 0.06);
}

export function getWeaponDps(weaponDef, level = 1, workshop = null) {
  const dmg = getWeaponDamage(weaponDef, level, workshop);
  const rate = getWeaponFireRate(weaponDef, level);
  const attState = getWeaponAttachmentState(workshop, weaponDef.id);
  let critFactor = 1;
  if (attState?.id === 'cosmic') {
    const critChance = Math.min(0.65, (0.12 + attState.level * 0.03) * (attState.isSpecial ? 1.25 : 1));
    const critMult = (2.05 + attState.level * 0.15) * (attState.isSpecial ? 1.35 : 1);
    critFactor = 1 + critChance * (critMult - 1);
  }
  return Math.round(dmg * rate * weaponDef.pellets * critFactor);
}

export function getWeaponSalvageValue(weaponDef, level = 1) {
  const rar = RARITIES[weaponDef.rarity] || RARITIES.common;
  return Math.round(rar.salvage * (1 + (Math.max(1, level) - 1) * 0.35));
}

// Crate Level progression: Lv 1 -> Lv 15 (wave-gated + escalating build time)
export const MAX_CRATE_LEVEL = 15;

export const CRATE_UPGRADE_STEPS = {
  1:  { reqWave: 3,   goldCost: 180,     durationSec: 15 },
  2:  { reqWave: 7,   goldCost: 600,     durationSec: 35 },
  3:  { reqWave: 12,  goldCost: 1650,    durationSec: 75 },
  4:  { reqWave: 18,  goldCost: 4000,    durationSec: 150 },
  5:  { reqWave: 25,  goldCost: 8000,    durationSec: 300 },
  6:  { reqWave: 33,  goldCost: 15500,   durationSec: 600 },
  7:  { reqWave: 42,  goldCost: 29000,   durationSec: 1200 },
  8:  { reqWave: 52,  goldCost: 54000,   durationSec: 2100 },
  9:  { reqWave: 64,  goldCost: 100000,  durationSec: 3300 },
  10: { reqWave: 76,  goldCost: 185000,  durationSec: 4800 },
  11: { reqWave: 90,  goldCost: 325000,  durationSec: 6600 },
  12: { reqWave: 105, goldCost: 560000,  durationSec: 9000 },
  13: { reqWave: 122, goldCost: 950000,  durationSec: 12000 },
  14: { reqWave: 140, goldCost: 1600000, durationSec: 16200 },
};

export function getCrateUpgradeStep(currentLevel) {
  return CRATE_UPGRADE_STEPS[currentLevel] || null;
}

export const CRATE_MULTI_UNLOCKS = [
  { multi: 1, reqLevel: 1 },
  { multi: 2, reqLevel: 3 },
  { multi: 3, reqLevel: 5 },
  { multi: 4, reqLevel: 7 },
  { multi: 5, reqLevel: 10 },
];

export function getMaxCrateMultiForLevel(crateLevel = 1) {
  const lv = Math.max(1, Math.floor(crateLevel || 1));
  let best = 1;
  for (const tier of CRATE_MULTI_UNLOCKS) {
    if (lv >= tier.reqLevel) best = tier.multi;
  }
  return best;
}

export function getNextCrateMultiUnlock(crateLevel = 1) {
  const lv = Math.max(1, Math.floor(crateLevel || 1));
  return CRATE_MULTI_UNLOCKS.find((t) => t.reqLevel > lv) || null;
}

export function formatDuration(totalSec) {
  const s = Math.max(0, Math.ceil(totalSec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}sa ${String(m).padStart(2, '0')}dk`;
  if (m > 0) return `${m}dk ${String(rem).padStart(2, '0')}sn`;
  return `${rem}sn`;
}

export const RARITY_UNLOCK_CRATE_LEVEL = {
  common: 1,
  uncommon: 1,
  rare: 1,
  epic: 1,
  legendary: 2,
  mythic: 4,
  ancient: 7,
  chaos: 10,
  cosmic: 12,
};

// 9-tier smooth probability table for Crate Levels 1..15
export function getCrateWeightsForLevel(level) {
  const lv = Math.max(1, Math.min(MAX_CRATE_LEVEL, level));
  return {
    common: Math.max(2, 56 - (lv - 1) * 4.4),
    uncommon: Math.max(6, 30 - Math.max(0, lv - 3) * 2.1),
    rare: Math.max(10, Math.min(30, 11 + (lv - 1) * 2.2 - Math.max(0, lv - 8) * 1.8)),
    epic: Math.min(25, 2.5 + (lv - 1) * 2.0),
    legendary: lv >= 2 ? Math.min(18, 0.5 + (lv - 2) * 1.5) : 0,
    mythic: lv >= 4 ? Math.min(12, 0.4 + (lv - 4) * 1.1) : 0,
    ancient: lv >= 7 ? Math.min(8, 0.3 + (lv - 7) * 0.95) : 0,
    chaos: lv >= 10 ? Math.min(5, 0.25 + (lv - 10) * 0.9) : 0,
    cosmic: lv >= 12 ? Math.min(3, 0.2 + (lv - 12) * 0.85) : 0,
  };
}

export function getCratePercentages(level) {
  const weights = getCrateWeightsForLevel(level);
  const total = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const out = {};
  for (const rId of RARITY_ORDER) {
    out[rId] = Math.round(((weights[rId] || 0) / total) * 1000) / 10;
  }
  return out;
}

export function rollWeaponByWeights(weights) {
  const entries = Object.entries(weights).filter(([, w]) => w > 0);
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  let r = Math.random() * total;
  let pickedRarity = entries[0][0];
  for (const [rarity, weight] of entries) {
    r -= weight;
    if (r <= 0) {
      pickedRarity = rarity;
      break;
    }
  }
  const pool = WEAPONS.filter((w) => w.rarity === pickedRarity);
  return pool[Math.floor(Math.random() * pool.length)];
}

export const MAX_WORKSHOP_LEVEL = 10;
export const MAX_WORKSHOP_SLOTS = 3;
export const MAX_SPECIAL_RANK = 5;

export const WEAPON_SHORT_LABELS = {
  pistol: 'Tabanca',
  smg: 'MP5',
  uzi: 'Uzi',
  shotgun: 'Pompalı',
  ak47: 'AK-47',
  carbine: 'M4A1',
  sniper: 'Keskin .50',
  rpg: 'RPG',
  lmg: 'Tambur LMG',
  heavy_shotgun: 'Yıkım Pompalı',
  minigun: 'Minigun',
  railgun: 'Raylı Tüfek',
  thermobaric: 'Termobarik',
  starbreaker: 'Yıldız Yıkıcı',
};

const SPECIAL_NAME_OVERRIDES = {
  'pistol:gold': 'Midas Susturucu Namlu',
  'shotgun:fire': 'Ejderha Nefesi Pompalı Fişeği',
  'ak47:ice': 'Sibirya Buzul AK-47 Şarjörü',
  'sniper:pierce': 'Zırh Delen .50 Wolfram Çekirdek',
  'rpg:poison': 'Biyokimyasal RPG Savaş Başlığı',
  'minigun:electric': 'Tesla Cehennem Döner Bobini',
  'railgun:pierce': 'Hiper-Tungsten Raylı Sabot',
  'thermobaric:fire': 'Kıyamet Termobarik Napalmı',
  'starbreaker:cosmic': 'Süpernova Yıldız Çekirdeği',
};

const SPECIAL_EDITION_TEMPLATES = {
  ice: (w) => `Kutup Buzul ${w} Çekirdeği`,
  fire: (w) => `Cehennem Alevi ${w} Fişeği`,
  electric: (w) => `Fırtına Bobinli ${w} Ateşleyici`,
  poison: (w) => `Veba Toksinli ${w} Kapsülü`,
  gold: (w) => `Altın Kral ${w} Namlusu`,
  pierce: (w) => `Elmas Uçlu ${w} Delici`,
  cosmic: (w) => `Galaktik ${w} Plazma Reaktörü`,
};

export function getSpecialAttachmentName(weaponId, attId) {
  const key = `${weaponId}:${attId}`;
  if (SPECIAL_NAME_OVERRIDES[key]) return SPECIAL_NAME_OVERRIDES[key];
  const shortW = WEAPON_SHORT_LABELS[weaponId] || WEAPONS_BY_ID[weaponId]?.name || weaponId;
  const tpl = SPECIAL_EDITION_TEMPLATES[attId];
  return tpl ? tpl(shortW) : `${shortW} Özel Modülü`;
}

export const WORKSHOP_ATTACHMENTS = [
  {
    id: 'ice',
    name: 'Buz Çekirdeği',
    color: '#38bdf8',
    unlockCoreCost: 1,
    baseCost: 1200,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'İsabet eden zombileri yavaşlatır',
  },
  {
    id: 'fire',
    name: 'Alev Mermisi',
    color: '#fb923c',
    unlockCoreCost: 1,
    baseCost: 2800,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: '3 sn boyunca ek yanık hasarı verir',
  },
  {
    id: 'gold',
    name: 'Altın Namlu',
    color: '#fbbf24',
    unlockCoreCost: 2,
    baseCost: 6500,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'Zombilerden düşen altın ödülünü artırır',
  },
  {
    id: 'electric',
    name: 'Elektrik Bobini',
    color: '#60a5fa',
    unlockCoreCost: 2,
    baseCost: 13500,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'Yakındaki zombilere zincir yıldırım sıçratır',
  },
  {
    id: 'poison',
    name: 'Zehir Kapsülü',
    color: '#4ade80',
    unlockCoreCost: 3,
    baseCost: 26000,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'Maks. can yüzdesi eritir + hedefi zayıflatır',
  },
  {
    id: 'pierce',
    name: 'Delici Çekirdek',
    color: '#e2e8f0',
    unlockCoreCost: 3,
    baseCost: 50000,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'Mermilere ekstra delme ve hasar ekler',
  },
  {
    id: 'cosmic',
    name: 'Kozmik Reaktör',
    color: '#c084fc',
    unlockCoreCost: 5,
    baseCost: 95000,
    costScale: 1.56,
    maxLevel: MAX_WORKSHOP_LEVEL,
    shortDesc: 'Kozmik kritik patlama ve yüksek hasar çarpanı',
  },
];

export const WORKSHOP_BY_ID = Object.fromEntries(WORKSHOP_ATTACHMENTS.map((a) => [a.id, a]));

export function getWorkshopUpgradeCost(att, currentLevel) {
  return currentLevel === 0 ? att.baseCost : roundNiceCost(att.baseCost * Math.pow(att.costScale, currentLevel));
}

export function getSpecialCraftCost(att, currentRank = 0) {
  return {
    cores: 1 + currentRank,
    gold: roundNiceCost(att.baseCost * 1.6 * Math.pow(1.75, currentRank)),
  };
}

export const BOSS_TIERS = {
  1: {
    tier: 1,
    enemyTypeId: 'boss',
    code: 'KADEME I',
    stamp: 'KADEME I • SINIF-X',
    name: 'Kanyon Dev Zombisi',
    shortLabel: 'Kademe I',
    difficultyTag: 'STANDART',
    sprite: './assets/units/boss.png?v=67',
    keyCost: 1,
    escortBonus: 0,
    coreBonus: 0,
    theme: 't1',
  },
  2: {
    tier: 2,
    enemyTypeId: 'boss_t2',
    code: 'KADEME II',
    stamp: 'KADEME II • ELİT',
    name: 'Kristal Kuşatma Devi',
    shortLabel: 'Kademe II',
    difficultyTag: 'ZOR • +ÖDÜL',
    sprite: './assets/units/boss_t2.png?v=67',
    keyCost: 1,
    escortBonus: 2,
    coreBonus: 2,
    theme: 't2',
  },
};

export const CAMPAIGN_REGIONS = [
  {
    id: 'desert',
    name: 'Çöl Kanyonu',
    shortName: 'Çöl',
    startWave: 1,
    endWave: 10,
    lordName: 'Kanyon Dev Zombisi',
    vanguardName: 'Kanyon Öncüsü',
    lordBossType: 'boss',
    vanguardBossType: 'boss',
    accent: '#f5be38',
    enemyMix: null,
    signatureType: null,
    signatureShareMin: 0,
    signatureShareMax: 0,
    stageHpMult: 1.00,
  },
  {
    id: 'crystal',
    name: 'Kristal Yarığı',
    shortName: 'Kristal',
    startWave: 11,
    endWave: 30,
    lordName: 'Kristal Kuşatma Devi',
    vanguardName: 'Kristal Muhafızı',
    lordBossType: 'boss_t2',
    vanguardBossType: 'boss_t2',
    accent: '#38d4ff',
    enemyMix: { walker: 0.44, runner: 0.24, armored: 0.32 },
    signatureType: 'crystal_shield',
    signatureShareMin: 0.14,
    signatureShareMax: 0.24,
    stageHpMult: 1.00,
  },
  {
    id: 'radioactive',
    name: 'Radyoaktif Çorak',
    shortName: 'Radyoaktif',
    startWave: 31,
    endWave: 50,
    lordName: 'Biyo-Titan Lordu',
    vanguardName: 'Radyoaktif Öncü',
    lordBossType: 'boss_bio',
    vanguardBossType: 'boss_bio',
    accent: '#76e043',
    enemyMix: { walker: 0.34, runner: 0.42, armored: 0.24 },
    signatureType: 'bio_carrier',
    signatureShareMin: 0.14,
    signatureShareMax: 0.24,
    stageHpMult: 1.04,
  },
  {
    id: 'magma',
    name: 'Magma Kalesi',
    shortName: 'Magma',
    startWave: 51,
    endWave: 70,
    lordName: 'Magma Lordu',
    vanguardName: 'Magma Muhafızı',
    lordBossType: 'boss_magma',
    vanguardBossType: 'boss_magma',
    accent: '#fb7e3c',
    enemyMix: { walker: 0.32, runner: 0.24, armored: 0.44 },
    signatureType: 'magma_brute',
    signatureShareMin: 0.14,
    signatureShareMax: 0.25,
    stageHpMult: 1.08,
  },
  {
    id: 'cosmic',
    name: 'Kozmik Yarık',
    shortName: 'Kozmik',
    startWave: 71,
    endWave: 90,
    lordName: 'Kozmik Hükümdar',
    vanguardName: 'Kozmik Öncü',
    lordBossType: 'boss_cosmic',
    vanguardBossType: 'boss_cosmic',
    accent: '#c084fc',
    enemyMix: { walker: 0.28, runner: 0.36, armored: 0.36 },
    signatureType: 'cosmic_shifter',
    signatureShareMin: 0.15,
    signatureShareMax: 0.26,
    stageHpMult: 1.12,
  },
];

export const CAMPAIGN_REGIONS_BY_ID = Object.fromEntries(CAMPAIGN_REGIONS.map((r) => [r.id, r]));

export const FIRST_CLEAR_LORD_REWARD = {
  bossCores: 3,
  bones: 5,
};

export function isRegionLordWave(wave = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  return w === 10 || (w >= 30 && (w - 10) % 20 === 0);
}

export function getRegionProgressForWave(wave = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  let regionIndex = 0;
  let cycle = 1;
  let localWave = w;
  let regionLength = 10;

  if (w <= 10) {
    regionIndex = 0;
    cycle = 1;
    localWave = w;
    regionLength = 10;
  } else if (w <= 90) {
    const offset = w - 11;
    regionIndex = 1 + Math.floor(offset / 20);
    cycle = 1;
    localWave = (offset % 20) + 1;
    regionLength = 20;
  } else {
    const offset = w - 91;
    cycle = 2 + Math.floor(offset / 100);
    regionIndex = Math.floor((offset % 100) / 20);
    localWave = (offset % 20) + 1;
    regionLength = 20;
  }

  const region = CAMPAIGN_REGIONS[regionIndex] || CAMPAIGN_REGIONS[0];
  const isBossWave = w % 10 === 0;
  const isRegionLord = isBossWave && isRegionLordWave(w);
  const isVanguardBoss = isBossWave && !isRegionLord;
  const nextBossWave = isBossWave ? w : Math.ceil(w / 10) * 10;
  const nextBossIsLord = isRegionLordWave(nextBossWave);
  const nextBossLabel = nextBossIsLord ? 'Bölge Lordu' : 'Öncü Boss';

  const bossTypeId = isRegionLord ? region.lordBossType : region.vanguardBossType;
  const bossDisplayName = isRegionLord ? region.lordName : region.vanguardName;

  return {
    wave: w,
    region,
    regionIndex,
    cycle,
    isNightmare: cycle >= 2,
    localWave,
    regionLength,
    isBossWave,
    isRegionLord,
    isVanguardBoss,
    nextBossWave,
    nextBossIsLord,
    nextBossLabel,
    bossTypeId,
    bossDisplayName,
  };
}

export function getCampaignBossCoreDropCount(wave = 1, isRegionLord = false) {
  const w = Math.max(1, Math.floor(wave || 1));
  const base = 3 + Math.min(3, Math.floor(w / 25));
  const lordBonus = isRegionLord ? 2 + Math.min(2, Math.floor(w / 40)) : 0;
  return base + lordBonus;
}

export function getBossTierConfig(tier = 1) {
  return BOSS_TIERS[Number(tier) >= 2 ? 2 : 1];
}

export function getBossHuntCoreDropCount(wave = 1, tier = 1) {
  const cfg = getBossTierConfig(tier);
  const base = 3 + Math.min(3, Math.floor((wave || 1) / 25));
  const tierExtra = cfg.coreBonus + (cfg.tier >= 2 ? Math.min(2, Math.floor((wave || 1) / 30)) : 0);
  return base + tierExtra;
}

export function getWaveNormalScale(wave = 1) {
  const w = Math.max(1, Math.floor(wave));
  return 1 + (w - 1) * 0.42 + (Math.pow(1.078, w - 1) - 1);
}

export function getWaveBossScale(wave = 1) {
  const w = Math.max(1, Math.floor(wave));
  return 1 + (w - 1) * 0.55 + (Math.pow(1.084, w - 1) - 1);
}

export function getStageWaveProfile(wave = 1) {
  const regInfo = getRegionProgressForWave(wave);
  const reg = regInfo.region;
  const progressT = Math.max(0, Math.min(1, (regInfo.localWave - 1) / Math.max(1, regInfo.regionLength - 1)));
  const signatureType = reg.signatureType || null;
  const signatureShare = signatureType
    ? (reg.signatureShareMin || 0.14) + ((reg.signatureShareMax || 0.24) - (reg.signatureShareMin || 0.14)) * progressT
    : 0;
  // Smooth intra-region curve: 0.95x entry breather -> 1.10x climax at Bölge Lordu
  const intraMult = reg.id === 'desert' ? 1.0 : 0.95 + progressT * 0.15;
  const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.10 : 1;
  const stageDifficultyMult = intraMult * (reg.stageHpMult || 1) * cycleMult;
  return {
    regInfo,
    signatureType,
    signatureShare,
    stageDifficultyMult,
  };
}

export function getRecommendedWaveDps(wave = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  const { regInfo, signatureType, signatureShare, stageDifficultyMult } = getStageWaveProfile(w);
  const normalScale = getWaveNormalScale(w) * stageDifficultyMult;
  const bossScale = getWaveBossScale(w);
  const count = 6 + Math.min(34, Math.floor(w * 2.3));
  const mix = regInfo.region.enemyMix;

  let pWalker = 1;
  let pRunner = 0;
  let pArmored = 0;
  if (mix) {
    pRunner = mix.runner || 0;
    pArmored = mix.armored || 0;
    pWalker = Math.max(0, 1 - pRunner - pArmored);
  } else {
    pRunner = w >= 3 ? 0.25 : 0;
    pArmored = w >= 4 ? 0.24 : 0;
    pWalker = Math.max(0, 1 - pRunner - pArmored);
  }

  const baseMixHp =
    pWalker * (ENEMY_TYPES.walker?.hp || 26) +
    pRunner * (ENEMY_TYPES.runner?.hp || 18) +
    pArmored * (ENEMY_TYPES.armored?.hp || 75);

  const SIG_EFF_MULT = {
    crystal_shield: 1.32,
    bio_carrier: 1.18,
    magma_brute: 1.43,
    cosmic_shifter: 1.35,
  };
  const sigDef = signatureType ? ENEMY_TYPES[signatureType] : null;
  const sigEffHp = sigDef ? (sigDef.hp || 50) * (SIG_EFF_MULT[signatureType] || 1.2) : 0;
  const avgBaseHp = baseMixHp * (1 - signatureShare) + sigEffHp * signatureShare;

  const totalNormalHp = count * avgBaseHp * normalScale;
  const spawnDur = count * Math.max(0.28, 1.0 - w * 0.035);
  const normalReq = Math.max(10, Math.round((totalNormalHp / (spawnDur + 10.5)) * 1.18));

  if (w % 10 === 0) {
    const bossDef = ENEMY_TYPES[regInfo.bossTypeId] || ENEMY_TYPES.boss;
    const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.12 : 1;
    const roleMult = regInfo.isRegionLord ? 1.0 : 0.86;
    const bossHp = (bossDef?.hp || 420) * bossScale * roleMult * cycleMult;
    const bossReq = Math.round(((totalNormalHp + bossHp * 1.15) / (spawnDur + 26)) * 1.15);
    return Math.max(normalReq, bossReq);
  }
  return normalReq;
}

export function getPowerReadinessState(currentDps = 0, recommendedDps = 1) {
  const rec = Math.max(1, recommendedDps || 1);
  const ratio = Math.max(0, currentDps || 0) / rec;
  const pct = Math.round(ratio * 100);
  if (ratio >= 1.05) {
    return { ratio, pct, tier: 'good', label: 'RAHAT' };
  }
  if (ratio >= 0.75) {
    return { ratio, pct, tier: 'warn', label: 'SINIRDA' };
  }
  return { ratio, pct, tier: 'danger', label: 'ZOR' };
}

export const MAX_TOTAL_GOLD_BONUS = 1.50; // Additive gold cap: +150% (2.50x max multiplier)

export function getWaveRewardScale(wave = 1) {
  const w = Math.max(1, Math.floor(wave));
  const s1 = Math.min(w - 1, 14);               // W1..15: brisk early game
  const s2 = Math.max(0, Math.min(w - 15, 35)); // W15..50: steady mid-game
  const s3 = Math.max(0, w - 50);               // W50..140+: damped late-game
  const linear = 1 + (w - 1) * 0.055;
  return linear * Math.pow(1.045, s1) * Math.pow(1.032, s2) * Math.pow(1.018, s3);
}

export function getGoldAttachmentBonus(level = 1, specialRank = 0) {
  const lv = Math.max(1, Math.min(MAX_WORKSHOP_LEVEL, Math.floor(level || 1)));
  const isSpecial = (specialRank || 0) > 0;
  const goldPowerMult = isSpecial ? 1.25 + (specialRank - 1) * 0.10 : 1.0;
  return Math.min(1.0, (0.06 + lv * 0.05) * goldPowerMult);
}

export function getSummonedBossPreview(wave = 1, tier = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  const cfg = getBossTierConfig(tier);
  const enemyDef = ENEMY_TYPES[cfg.enemyTypeId] || ENEMY_TYPES.boss;
  const bossScale = getWaveBossScale(w);
  const hp = Math.round(enemyDef.hp * bossScale);
  const escort = 4 + Math.min(8, Math.floor(w / 2)) + cfg.escortBonus;
  const coreDrops = getBossHuntCoreDropCount(w, cfg.tier);
  const nextKeyWave = w % 10 === 0 ? w : Math.ceil(w / 10) * 10;
  return {
    wave: w,
    tier: cfg.tier,
    config: cfg,
    hp,
    escort,
    coreDrops,
    keyCost: cfg.keyCost,
    nextKeyWave,
  };
}

export function getWeaponAttachmentState(workshop, weaponId) {
  if (!workshop || !weaponId) return null;
  const attId = workshop.equippedByWeapon?.[weaponId] || null;
  if (!attId || !WORKSHOP_BY_ID[attId]) return null;
  const baseLv = Math.max(0, workshop.levels?.[attId] || 0);
  if (baseLv < 1) return null;
  const specialRank = Math.max(0, workshop.specials?.[weaponId]?.[attId] || 0);
  const isSpecial = specialRank > 0;
  const powerMult = isSpecial ? 1.55 + (specialRank - 1) * 0.15 : 1.0;
  return { id: attId, level: baseLv, specialRank, isSpecial, powerMult };
}

export function getWorkshopActiveLevel(workshop, id) {
  if (!workshop || !id) return 0;
  return Math.max(0, workshop.levels?.[id] || 0);
}

export function getSpecialCount(workshop) {
  if (!workshop?.specials) return 0;
  let total = 0;
  for (const wMap of Object.values(workshop.specials)) {
    if (!wMap || typeof wMap !== 'object') continue;
    for (const rank of Object.values(wMap)) {
      if (rank > 0) total += 1;
    }
  }
  return total;
}

export function getEquippedWeaponCount(workshop, slots) {
  if (!workshop?.equippedByWeapon || !Array.isArray(slots)) return 0;
  let count = 0;
  for (const s of slots) {
    if (s.unlocked && s.level >= 1 && getWeaponAttachmentState(workshop, s.weaponId)) {
      count += 1;
    }
  }
  return count;
}

export function getWorkshopEffectSummary(att, level, specialRank = 0) {
  const lv = Math.max(1, Math.min(MAX_WORKSHOP_LEVEL, level || 1));
  const isSpecial = specialRank > 0;
  const mult = isSpecial ? 1.55 + (specialRank - 1) * 0.15 : 1.0;

  if (att.id === 'ice') {
    const slowPct = Math.round(Math.min(0.68, (0.21 + lv * 0.03) * mult) * 100);
    const dur = isSpecial ? '3.0' : '2.4';
    return `%${slowPct} yavaşlatma (${dur} sn)`;
  }
  if (att.id === 'fire') {
    const burnPct = Math.round((0.19 + lv * 0.05) * mult * 100);
    return `+%${burnPct} yanık hasarı (3 sn)`;
  }
  if (att.id === 'electric') {
    const chance = Math.round(Math.min(0.70, (0.19 + lv * 0.03) * (isSpecial ? 1.25 : 1)) * 100);
    const targets = (lv >= 5 ? 3 : 2) + (isSpecial ? 1 : 0);
    const dmgPct = Math.round((0.37 + lv * 0.05) * mult * 100);
    return `%${chance} şans • ${targets} hedef • %${dmgPct} hasar`;
  }
  if (att.id === 'poison') {
    const pctSec = ((0.014 + lv * 0.004) * mult * 100).toFixed(1);
    const vulnPct = Math.round(Math.min(0.55, (0.08 + lv * 0.02) * mult) * 100);
    return `%${pctSec} can/sn • +%${vulnPct} alınan hasar`;
  }
  if (att.id === 'gold') {
    const goldPct = Math.round(getGoldAttachmentBonus(lv, specialRank) * 100);
    return `+%${goldPct} düşman altını`;
  }
  if (att.id === 'pierce') {
    const extraPierce = Math.min(4, 1 + Math.floor((lv - 1) / 3)) + (isSpecial ? 1 : 0);
    const dmgPct = Math.round((0.05 + lv * 0.05) * mult * 100);
    return `+${extraPierce} delme • +%${dmgPct} hasar`;
  }
  if (att.id === 'cosmic') {
    const critChance = Math.round(Math.min(0.65, (0.12 + lv * 0.03) * (isSpecial ? 1.25 : 1)) * 100);
    const critMult = ((2.05 + lv * 0.15) * (isSpecial ? 1.35 : 1)).toFixed(2);
    const dmgPct = Math.round((0.06 + lv * 0.06) * mult * 100);
    return `%${critChance} kritik (${critMult}x) • +%${dmgPct} hasar`;
  }
  return att.shortDesc;
}

export const COMMANDER_UPGRADES = [
  {
    id: 'speed',
    name: 'Komutan Koşu Hızı',
    desc: 'Komutanın altın, sandık toplama ve silah kurma hızını artırır',
    baseCost: 75,
    costScale: 1.75,
    maxLevel: 8,
  },
  {
    id: 'drone',
    name: 'Toplayıcı Drone',
    desc: 'Komutana ek olarak sahada uçup altın toplayan yardımcı drone',
    baseCost: 350,
    costScale: 2.6,
    maxLevel: 3,
  },
];

export const UPGRADES = COMMANDER_UPGRADES;

export function getUpgradeCost(upg, level) {
  return Math.round(upg.baseCost * Math.pow(upg.costScale, level));
}

export const ENEMY_TYPES = {
  walker: {
    id: 'walker',
    name: 'Zombi',
    radius: 12,
    speed: 36,
    hp: 26,
    reward: 3,
    damage: 10,
    attackInterval: 1.0,
    color: '#4ade80',
    shirtColor: '#f472b6',
  },
  runner: {
    id: 'runner',
    name: 'Hızlı Zombi',
    radius: 10,
    speed: 62,
    hp: 18,
    reward: 4,
    damage: 8,
    attackInterval: 0.85,
    color: '#86efac',
    shirtColor: '#fb923c',
  },
  armored: {
    id: 'armored',
    name: 'Zırhlı Zombi',
    radius: 15,
    speed: 27,
    hp: 75,
    reward: 8,
    damage: 22,
    attackInterval: 1.25,
    color: '#34d399',
    shirtColor: '#334155',
    helmet: true,
  },
  crystal_shield: {
    id: 'crystal_shield',
    rigId: 'armored',
    visualScale: 0.96,
    name: 'Kristal Kalkanlı',
    radius: 15,
    speed: 30,
    hp: 54,
    reward: 7,
    damage: 14,
    attackInterval: 1.05,
    color: '#38d4ff',
    shirtColor: '#0e7490',
    shieldHits: 4,
    biomeSignature: 'crystal',
  },
  bio_carrier: {
    id: 'bio_carrier',
    rigId: 'walker',
    visualScale: 1.12,
    name: 'Radyoaktif Taşıyıcı',
    radius: 14,
    speed: 34,
    hp: 62,
    reward: 8,
    damage: 13,
    attackInterval: 1.0,
    color: '#76e043',
    shirtColor: '#365314',
    deathBuffRadius: 76,
    biomeSignature: 'radioactive',
  },
  magma_brute: {
    id: 'magma_brute',
    rigId: 'armored',
    visualScale: 1.24,
    name: 'Magma Devi',
    radius: 18,
    speed: 20,
    hp: 135,
    reward: 12,
    damage: 28,
    attackInterval: 1.35,
    color: '#fb7e3c',
    shirtColor: '#7c2d12',
    armorPct: 30,
    fireImmune: true,
    biomeSignature: 'magma',
  },
  cosmic_shifter: {
    id: 'cosmic_shifter',
    rigId: 'runner',
    visualScale: 1.08,
    name: 'Kozmik Gezgin',
    radius: 12,
    speed: 44,
    hp: 48,
    reward: 11,
    damage: 14,
    attackInterval: 0.90,
    color: '#c084fc',
    shirtColor: '#4c1d95',
    canShiftSplit: true,
    biomeSignature: 'cosmic',
  },
  boss: {
    id: 'boss',
    name: 'Kanyon Dev Zombisi',
    radius: 25,
    speed: 14,
    hp: 420,
    reward: 50,
    damage: 34,
    attackInterval: 1.35,
    color: '#22c55e',
    shirtColor: '#7f1d1d',
    isBoss: true,
    bossTier: 1,
  },
  boss_t2: {
    id: 'boss_t2',
    name: 'Kristal Kuşatma Devi',
    radius: 28,
    speed: 15.5,
    hp: 780,
    reward: 95,
    damage: 38,
    attackInterval: 1.35,
    color: '#22d3ee',
    shirtColor: '#4c1d95',
    isBoss: true,
    bossTier: 2,
    bossArchetype: 'crystal',
  },
  boss_bio: {
    id: 'boss_bio',
    name: 'Biyo-Titan Lordu',
    radius: 29,
    speed: 14.8,
    hp: 860,
    reward: 110,
    damage: 38,
    attackInterval: 1.30,
    color: '#76e043',
    shirtColor: '#3f6212',
    isBoss: true,
    bossTier: 3,
    bossArchetype: 'bio',
  },
  boss_magma: {
    id: 'boss_magma',
    name: 'Magma Lordu',
    radius: 30,
    speed: 13.8,
    hp: 960,
    reward: 125,
    damage: 44,
    attackInterval: 1.40,
    color: '#fb7e3c',
    shirtColor: '#7c2d12',
    isBoss: true,
    bossTier: 4,
    bossArchetype: 'magma',
  },
  boss_cosmic: {
    id: 'boss_cosmic',
    name: 'Kozmik Hükümdar',
    radius: 29,
    speed: 15.8,
    hp: 1020,
    reward: 145,
    damage: 42,
    attackInterval: 1.25,
    color: '#c084fc',
    shirtColor: '#581c87',
    isBoss: true,
    bossTier: 5,
    bossArchetype: 'cosmic',
  },
};

export const ONBOARDING_MISSIONS = [
  { id: 'open_crates_3', title: '3 Silah Sandığı Aç', target: 3, reward: { gold: 200 }, hint: 'crate' },
  { id: 'reach_wave_3', title: "Dalga 3'e Ulaş", target: 3, reward: { bones: 2 }, hint: 'wave' },
  { id: 'crate_lv_2', title: 'Cephane Sv.2 Yap', target: 2, reward: { gold: 300 }, hint: 'crate-level' },
  { id: 'upgrade_weapon_1', title: '1 Silah Seviye Yükselt', target: 1, reward: { bones: 3 }, hint: 'arsenal' },
  { id: 'reach_wave_5', title: "Dalga 5'e Ulaş", target: 5, reward: { keys: 1 }, hint: 'wave' },
  { id: 'win_boss_1', title: '1 Dalga Bossunu Yen', target: 1, reward: { gold: 1500 }, hint: 'wave' },
  { id: 'unlock_workshop_1', title: "Atölye'de 1 Element Aç", target: 1, reward: { bones: 5 }, hint: 'workshop' },
  { id: 'unlock_weapons_4', title: '4 Farklı Silah Aç', target: 4, reward: { gold: 2500 }, hint: 'crate' },
  { id: 'reach_wave_10', title: "Dalga 10 Bölge Lordu'nu Geç", target: 11, reward: { bossCores: 2 }, hint: 'wave' },
  { id: 'reach_wave_20', title: "Dalga 20'ye Ulaş", target: 20, reward: { keys: 1, bones: 5 }, hint: 'wave' },
];

export function formatMissionRewardLabel(reward = {}) {
  const parts = [];
  if (reward.gold) parts.push(`+${reward.gold.toLocaleString('tr-TR')} 🪙`);
  if (reward.bones) parts.push(`+${reward.bones} 🦴`);
  if (reward.keys) parts.push(`+${reward.keys} 🔑`);
  if (reward.bossCores) parts.push(`+${reward.bossCores} 🔷`);
  return parts.join(' ');
}

export function getActiveMissionState(state) {
  const mission = state?.mission || {};
  const mIndex = Math.max(0, Math.floor(mission.index || 0));
  const stats = mission.stats || {};
  const unlockedWeapons = Array.isArray(state?.slots)
    ? state.slots.filter((s) => s.unlocked && s.level >= 1).length
    : 0;
  const unlockedWorkshop = state?.workshop?.levels
    ? Object.values(state.workshop.levels).filter((lv) => lv >= 1).length
    : 0;

  if (mIndex < ONBOARDING_MISSIONS.length) {
    const def = ONBOARDING_MISSIONS[mIndex];
    let current = 0;
    if (def.id === 'open_crates_3') current = state?.crateOpens || 0;
    else if (def.id === 'reach_wave_3' || def.id === 'reach_wave_5' || def.id === 'reach_wave_10' || def.id === 'reach_wave_20') {
      current = state?.wave || 1;
    } else if (def.id === 'crate_lv_2') current = state?.crateLevel || 1;
    else if (def.id === 'upgrade_weapon_1') current = stats.weaponUpgrades || 0;
    else if (def.id === 'win_boss_1') current = stats.bossHuntsWon || 0;
    else if (def.id === 'unlock_workshop_1') current = unlockedWorkshop;
    else if (def.id === 'unlock_weapons_4') current = unlockedWeapons;

    const clamped = Math.min(def.target, Math.max(0, current));
    return {
      number: mIndex + 1,
      isRepeatable: false,
      id: def.id,
      title: def.title,
      current: clamped,
      target: def.target,
      done: current >= def.target,
      reward: def.reward,
      rewardLabel: formatMissionRewardLabel(def.reward),
      hint: def.hint,
    };
  }

  const repeatSlot = (mIndex - ONBOARDING_MISSIONS.length) % 4;
  const base = mission.repeatBase || {};
  const waveMultGold = (mult) => roundNiceCost(mult * getWaveRewardScale(state?.wave || 1));

  let id = 'rep_waves';
  let title = '3 Dalga Temizle';
  let current = Math.max(0, (stats.wavesCleared || 0) - (base.wavesCleared || 0));
  let target = 3;
  let reward = { gold: waveMultGold(180), bones: 3 };
  let hint = 'wave';

  if (repeatSlot === 1) {
    id = 'rep_crates';
    title = '12 Silah Sandığı Aç';
    current = Math.max(0, (state?.crateOpens || 0) - (base.crateOpens || 0));
    target = 12;
    reward = { gold: waveMultGold(240) };
    hint = 'crate';
  } else if (repeatSlot === 2) {
    id = 'rep_upgrade';
    title = '1 Silah Seviye Yükselt';
    current = Math.max(0, (stats.weaponUpgrades || 0) - (base.weaponUpgrades || 0));
    target = 1;
    reward = { bones: 4, gold: waveMultGold(160) };
    hint = 'arsenal';
  } else if (repeatSlot === 3) {
    id = 'rep_boss';
    title = '1 Dalga Bossunu Yen';
    current = Math.max(0, (stats.bossHuntsWon || 0) - (base.bossHuntsWon || 0));
    target = 1;
    reward = { bossCores: 2 };
    hint = 'wave';
  }

  return {
    number: mIndex + 1,
    isRepeatable: true,
    id,
    title,
    current: Math.min(target, current),
    target,
    done: current >= target,
    reward,
    rewardLabel: formatMissionRewardLabel(reward),
    hint,
  };
}

// ============================================================================
// KOMUTAN 2.0 — RÜTBE, 4 EKİPMAN YUVASI, SET BONUSLARI & NADİR BOSS GANİMETİ
// ============================================================================
export const MAX_COMMANDER_RANK = 11;
export const MAX_GEAR_LEVEL = 5;

export const COMMANDER_RANKS = [
  { rank: 0, title: 'Er', armyDmgPct: 0, firePowerMult: 1.0 },
  { rank: 1, title: 'Onbaşı', armyDmgPct: 3, firePowerMult: 1.28 },
  { rank: 2, title: 'Çavuş', armyDmgPct: 6, firePowerMult: 1.60 },
  { rank: 3, title: 'Üstçavuş', armyDmgPct: 10, firePowerMult: 1.98 },
  { rank: 4, title: 'Başçavuş', armyDmgPct: 14, firePowerMult: 2.42 },
  { rank: 5, title: 'Asteğmen', armyDmgPct: 19, firePowerMult: 2.95 },
  { rank: 6, title: 'Teğmen', armyDmgPct: 25, firePowerMult: 3.55 },
  { rank: 7, title: 'Üsteğmen', armyDmgPct: 32, firePowerMult: 4.25 },
  { rank: 8, title: 'Yüzbaşı', armyDmgPct: 40, firePowerMult: 5.10 },
  { rank: 9, title: 'Binbaşı', armyDmgPct: 50, firePowerMult: 6.15 },
  { rank: 10, title: 'Albay', armyDmgPct: 62, firePowerMult: 7.45 },
  { rank: 11, title: 'General', armyDmgPct: 75, firePowerMult: 9.00 },
];

export function getCommanderRankInfo(rank = 0) {
  const idx = Math.max(0, Math.min(MAX_COMMANDER_RANK, Math.floor(rank || 0)));
  return COMMANDER_RANKS[idx];
}

export function getCommanderRankCost(currentRank = 0) {
  const r = Math.max(0, Math.floor(currentRank || 0));
  return r === 0 ? 350 : roundNiceCost(350 * Math.pow(2.26, r));
}

export const COMMANDER_GEAR_SLOTS = [
  { id: 'helmet', label: 'Miğfer', shortStat: 'Kritik' },
  { id: 'armor', label: 'Zırh', shortStat: 'Hasar' },
  { id: 'weapon', label: 'Silah', shortStat: 'Barikat Ateşi' },
  { id: 'accessory', label: 'Aksesuar', shortStat: 'Altın & Hız' },
];

export const COMMANDER_GEAR_SETS = {
  canyon: {
    id: 'canyon',
    name: 'Kanyon Avcısı',
    sourceLabel: 'Kademe I Boss Avı (%18)',
    dropBossTier: 1,
    dropChance: 0.18,
    accent: '#d9772b',
    palette: {
      helmetTop: '#b9894a',
      helmetMid: '#8c6131',
      helmetDark: '#5e3d1a',
      vestTop: '#c46835',
      vestMid: '#96471f',
      vestDark: '#662d11',
      visor: '#ffe054',
      trim: '#eab32e',
    },
    bonuses: [
      { count: 2, label: '2/4: Tüm Ordu +%12 Atış Hızı', armyFireRatePct: 12 },
      { count: 4, label: '4/4: Bosslara +%30 Hasar & +1 Delici Mermi', bossDmgPct: 30, cmdPierce: 1 },
    ],
  },
  crystal: {
    id: 'crystal',
    name: 'Kristal Kuşatma',
    sourceLabel: 'Kademe II Boss Avı (%35)',
    dropBossTier: 2,
    dropChance: 0.35,
    accent: '#38d4ff',
    palette: {
      helmetTop: '#5b7299',
      helmetMid: '#374969',
      helmetDark: '#202b40',
      vestTop: '#4c6082',
      vestMid: '#2e3c57',
      vestDark: '#1b2436',
      visor: '#5bf0ff',
      trim: '#38d4ff',
    },
    bonuses: [
      { count: 2, label: '2/4: Tüm Ordu +%18 Hasar & +%6 Kritik', armyDmgPct: 18, critChance: 6 },
      { count: 4, label: '4/4: Bosslara +%45 Hasar & Kristal Patlama Mermisi', bossDmgPct: 45, cmdSplash: 38 },
    ],
  },
};

export const COMMANDER_GEAR_ITEMS = [
  // Kanyon Avcısı Seti (Epik — Kademe I Boss Avı)
  {
    id: 'canyon_helmet',
    setId: 'canyon',
    slot: 'helmet',
    rarity: 'epic',
    name: 'Kanyon Çelik Miğferi',
    desc: 'Tüm orduya kritik şansı ve barikata ek Zırh koruma desteği kazandırır.',
    stats: { critChance: 6, critDmgPct: 20, barricadeArmorPct: 8 },
  },
  {
    id: 'canyon_armor',
    setId: 'canyon',
    slot: 'armor',
    rarity: 'epic',
    name: 'Kanyon Hücum Yeleği',
    desc: 'Tüm taretlerin hasarını ve Barikat azami canını yükseltir.',
    stats: { armyDmgPct: 14, barricadeHpPct: 25 },
  },
  {
    id: 'canyon_weapon',
    setId: 'canyon',
    slot: 'weapon',
    rarity: 'epic',
    name: 'Kanyon Karabin Tüfeği',
    desc: 'Komutanın barikattan delici ve güçlü atış yapmasını sağlar.',
    stats: { cmdPowerMult: 1.65, cmdFireRate: 3.1, cmdPierce: 1 },
  },
  {
    id: 'canyon_accessory',
    setId: 'canyon',
    slot: 'accessory',
    rarity: 'epic',
    name: 'Çöl Keşif Telsizi',
    desc: 'Düşman altın kazancını ve ordu atış hızını yükseltir.',
    stats: { goldPct: 12, armyFireRatePct: 6 },
  },

  // Kristal Kuşatma Seti (Efsanevi — Kademe II Boss Avı)
  {
    id: 'crystal_helmet',
    setId: 'crystal',
    slot: 'helmet',
    rarity: 'legendary',
    name: 'Kristal Vizör Miğferi',
    desc: 'Yüksek kritik isabeti ve güçlü Barikat Zırhı sağlar.',
    stats: { critChance: 10, critDmgPct: 35, barricadeArmorPct: 14 },
  },
  {
    id: 'crystal_armor',
    setId: 'crystal',
    slot: 'armor',
    rarity: 'legendary',
    name: 'Kuşatma Kristal Zırhı',
    desc: 'Tüm savunma hattına devasa hasar artışı ve Barikat Canı takviyesi verir.',
    stats: { armyDmgPct: 24, barricadeHpPct: 40 },
  },
  {
    id: 'crystal_weapon',
    setId: 'crystal',
    slot: 'weapon',
    rarity: 'legendary',
    name: 'Kristal Darbe Tüfeği',
    desc: 'Komutanın hızlı, delici ve enerji patlamalı ateş açmasını sağlar.',
    stats: { cmdPowerMult: 2.35, cmdFireRate: 3.7, cmdPierce: 1, cmdSplash: 26 },
  },
  {
    id: 'crystal_accessory',
    setId: 'crystal',
    slot: 'accessory',
    rarity: 'legendary',
    name: 'Çekirdek Güç Rozeti',
    desc: 'Altın akışını ve tüm silahların atış hızını ciddi oranda artırır.',
    stats: { goldPct: 20, armyFireRatePct: 10 },
  },
];

export const COMMANDER_GEAR_BY_ID = Object.fromEntries(COMMANDER_GEAR_ITEMS.map((g) => [g.id, g]));

export function getGearLevelScale(level = 1) {
  return 1 + Math.max(0, Math.min(MAX_GEAR_LEVEL, Math.floor(level || 1)) - 1) * 0.25;
}

export function getGearUpgradeRequirement(item, currentLevel = 1) {
  if (!item || currentLevel >= MAX_GEAR_LEVEL) return null;
  const isLegend = item.rarity === 'legendary';
  const base = isLegend ? 14000 : 4000;
  const scale = isLegend ? 2.73 : 2.60;
  return {
    copies: currentLevel,
    goldCost: roundNiceCost(base * Math.pow(scale, currentLevel - 1)),
    nextLevel: currentLevel + 1,
  };
}

export function formatGearStatSummary(item, level = 1) {
  if (!item || !item.stats) return '';
  const sc = getGearLevelScale(level);
  const s = item.stats;
  const parts = [];
  if (s.armyDmgPct) parts.push(`+%${Math.round(s.armyDmgPct * sc)} Ordu Hasarı`);
  if (s.armyFireRatePct) parts.push(`+%${Math.round(s.armyFireRatePct * sc)} Atış Hızı`);
  if (s.critChance) parts.push(`+%${Math.round(s.critChance * sc)} Kritik`);
  if (s.critDmgPct) parts.push(`+%${Math.round(s.critDmgPct * sc)} Kritik Hasar`);
  if (s.goldPct) parts.push(`+%${Math.round(s.goldPct * sc)} Altın`);
  if (s.cmdPowerMult) parts.push(`×${(s.cmdPowerMult * (1 + (sc - 1) * 0.6)).toFixed(2)} Komutan Gücü`);
  if (s.barricadeArmorPct) parts.push(`+%${Math.round(s.barricadeArmorPct * sc)} Barikat Zırhı`);
  if (s.barricadeHpPct) parts.push(`+%${Math.round(s.barricadeHpPct * sc)} Barikat Canı`);
  if (s.cmdPierce) parts.push(`+${s.cmdPierce} Delme`);
  if (s.cmdSplash) parts.push('Alan Patlaması');
  return parts.join(' • ');
}

export function computeCommanderBonuses(state) {
  const cmd = state?.commander || { rank: 0, equipped: {}, owned: {} };
  const rankInfo = getCommanderRankInfo(cmd.rank || 0);

  let armyDmgPct = rankInfo.armyDmgPct;
  let armyFireRatePct = 0;
  let critChance = 0;
  let critDmgPct = 50; // Base +50% (1.5x) on crit when critChance > 0
  let goldPct = 0;
  let bossDmgPct = 0;
  let cmdPowerMult = rankInfo.firePowerMult;
  let cmdFireRate = 2.4;
  let cmdPierce = 0;
  let cmdSplash = 0;
  let barricadeHpPct = 0;
  let gearBarricadeArmor = 0;

  const setCounts = {};
  const equipped = cmd.equipped || {};
  const owned = cmd.owned || {};

  for (const slotDef of COMMANDER_GEAR_SLOTS) {
    const itemId = equipped[slotDef.id];
    const item = itemId ? COMMANDER_GEAR_BY_ID[itemId] : null;
    if (!item || !owned[itemId]) continue;
    const lv = Math.max(1, Math.min(MAX_GEAR_LEVEL, owned[itemId].level || 1));
    const sc = getGearLevelScale(lv);
    const s = item.stats || {};
    if (s.armyDmgPct) armyDmgPct += Math.round(s.armyDmgPct * sc);
    if (s.armyFireRatePct) armyFireRatePct += Math.round(s.armyFireRatePct * sc);
    if (s.critChance) critChance += Math.round(s.critChance * sc);
    if (s.critDmgPct) critDmgPct += Math.round(s.critDmgPct * sc);
    if (s.goldPct) goldPct += Math.round(s.goldPct * sc);
    if (s.barricadeHpPct) barricadeHpPct += Math.round(s.barricadeHpPct * sc);
    if (s.barricadeArmorPct) gearBarricadeArmor += Math.round(s.barricadeArmorPct * sc);
    if (s.cmdPowerMult) cmdPowerMult *= s.cmdPowerMult * (1 + (sc - 1) * 0.6);
    if (s.cmdFireRate) cmdFireRate = Math.max(cmdFireRate, s.cmdFireRate + (lv - 1) * 0.15);
    if (s.cmdPierce) cmdPierce += s.cmdPierce;
    if (s.cmdSplash) cmdSplash = Math.max(cmdSplash, s.cmdSplash);
    if (item.setId) {
      setCounts[item.setId] = (setCounts[item.setId] || 0) + 1;
    }
  }

  const activeSetBonuses = [];
  for (const [setId, count] of Object.entries(setCounts)) {
    const setDef = COMMANDER_GEAR_SETS[setId];
    if (!setDef) continue;
    for (const b of setDef.bonuses) {
      if (count >= b.count) {
        activeSetBonuses.push({ setId, setName: setDef.name, ...b });
        if (b.armyDmgPct) armyDmgPct += b.armyDmgPct;
        if (b.armyFireRatePct) armyFireRatePct += b.armyFireRatePct;
        if (b.critChance) critChance += b.critChance;
        if (b.bossDmgPct) bossDmgPct += b.bossDmgPct;
        if (b.cmdPierce) cmdPierce += b.cmdPierce;
        if (b.cmdSplash) cmdSplash = Math.max(cmdSplash, b.cmdSplash);
      }
    }
  }

  // Pick dominant equipped visual theme (helmet/armor sets Commander appearance!)
  const helmetItem = equipped.helmet ? COMMANDER_GEAR_BY_ID[equipped.helmet] : null;
  const armorItem = equipped.armor ? COMMANDER_GEAR_BY_ID[equipped.armor] : null;
  const weaponItem = equipped.weapon ? COMMANDER_GEAR_BY_ID[equipped.weapon] : null;
  const visualSetId = armorItem?.setId || helmetItem?.setId || weaponItem?.setId || 'default';

  const rankNum = Math.max(0, cmd.rank || 0);
  const rankBarricadeHp = rankNum * 20;
  const rankBarricadeArmor = Math.floor(rankNum * 1.5);
  const barricadeArmorPct = Math.min(60, rankBarricadeArmor + gearBarricadeArmor);
  const barricadeMaxHp = Math.max(100, Math.round((100 + rankBarricadeHp) * (1 + barricadeHpPct / 100)));

  return {
    rankInfo,
    armyDmgPct,
    armyDmgMult: 1 + armyDmgPct / 100,
    armyFireRatePct,
    armyFireRateMult: 1 + armyFireRatePct / 100,
    critChance: Math.min(60, critChance),
    critDmgPct,
    critDmgMult: 1 + critDmgPct / 100,
    goldPct,
    goldMult: 1 + goldPct / 100,
    bossDmgPct,
    bossDmgMult: 1 + bossDmgPct / 100,
    cmdPowerMult,
    cmdFireRate,
    cmdPierce,
    cmdSplash,
    barricadeHpPct,
    barricadeArmorPct,
    barricadeMaxHp,
    setCounts,
    activeSetBonuses,
    visualSetId,
    helmetSetId: helmetItem?.setId || 'default',
    armorSetId: armorItem?.setId || 'default',
    weaponSetId: weaponItem?.setId || 'default',
  };
}

export function getCommanderBarricadeShotDamage(state, bonuses = null) {
  const b = bonuses || computeCommanderBonuses(state);
  // Scales meaningfully with both current wave & equipped turret power + Commander Rank & Rifle!
  let teamDps = 0;
  if (Array.isArray(state?.slots)) {
    for (const s of state.slots) {
      if (s.unlocked && s.level >= 1) {
        const def = WEAPONS_BY_ID[s.weaponId];
        if (def) teamDps += getWeaponDps(def, s.level, state.workshop);
      }
    }
  }
  const baseShot = Math.max(10, (teamDps * 0.085) / Math.max(1.2, b.cmdFireRate));
  return Math.max(8, Math.round(baseShot * b.cmdPowerMult * b.armyDmgMult));
}

export function rollCommanderGearDrop(bossTier = 1) {
  const tier = Number(bossTier) >= 2 ? 2 : 1;
  const setDef = tier >= 2 ? COMMANDER_GEAR_SETS.crystal : COMMANDER_GEAR_SETS.canyon;
  if (!setDef || Math.random() > setDef.dropChance) return null;
  const pool = COMMANDER_GEAR_ITEMS.filter((g) => g.setId === setDef.id);
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const BESTIARY_ENTRIES = [
  {
    id: 'walker',
    category: 'unit',
    roleTag: 'STANDART SÜRÜ',
    regionId: null,
    regionLabel: 'Tüm Bölgeler',
    unlockWave: 1,
    danger: 1,
    accent: '#76e043',
    portrait: './assets/units/arcade_rigs/walker_portrait.png?v=135',
    speedLabel: 'Orta (36)',
    traits: [
      'En yaygın sürü birimidir; kalabalık gruplar hâlinde barikata yürür.',
      'Altın ve Kemik akışının temel kaynağıdır; her dalgada öne çıkar.',
    ],
    weakness: 'Alan etkili patlayıcılar (RPG, Termobarik) ve Yıldırım zincirleme sıçraması kalabalığı hızla eritir.',
    rewardBones: 1,
  },
  {
    id: 'runner',
    category: 'unit',
    roleTag: 'HIZLI AKINCI',
    regionId: null,
    regionLabel: 'Dalga 3+ & Boss Takviyesi',
    unlockWave: 3,
    danger: 2,
    accent: '#fb923c',
    portrait: './assets/units/arcade_rigs/runner_portrait.png?v=135',
    speedLabel: 'Çok Hızlı (62)',
    traits: [
      'Düşük canına rağmen yüksek koşu hızıyla barikata en hızlı ulaşan zombidir.',
      'Bazı Bossların Faz 2/3 takviye çağrılarında kanatlardan fırlayabilir.',
    ],
    weakness: 'Buz modülü ile yavaşlatmak ve yüksek atış hızlı (SMG, Uzi, Minigun) taretlerle erken durdurmak en etkilidir.',
    rewardBones: 1,
  },
  {
    id: 'armored',
    category: 'unit',
    roleTag: 'AĞIR TANK',
    regionId: null,
    regionLabel: 'Dalga 6+ & Biyo-Sürü',
    unlockWave: 6,
    danger: 3,
    accent: '#94a3b8',
    portrait: './assets/units/arcade_rigs/armored_portrait.png?v=135',
    speedLabel: 'Yavaş (27)',
    traits: [
      'Çelik miğferi ve göğüs zırhıyla normal zombilerden ~3 kat fazla can taşır.',
      'Arkasındaki Hızlı Zombilere siper olup barikat ateşini üzerine çeker.',
    ],
    weakness: 'Tek hedef delici ve yüksek kritik hasarlı silahlar (Keskin Nişancı, Raylı Tüfek) ile Zehir yüzdelik hasarı zırhını delip geçer.',
    rewardBones: 1,
  },
  {
    id: 'crystal_shield',
    category: 'unit',
    roleTag: 'BÖLGE 2 İMZA',
    regionId: 'crystal',
    regionLabel: 'Kristal Yarığı (D.11+)',
    unlockWave: 11,
    danger: 3,
    accent: '#38d4ff',
    portrait: './assets/units/arcade_rigs/crystal_shield_portrait.png?v=138',
    speedLabel: 'Orta (30)',
    traits: [
      'Üzerindeki 4 katmanlı Kristal Bariyer, isabet eden ilk 4 mermiyi hasarsız emer.',
      'Kalkan parçalandıktan sonra diğer düşmanlara kıyasla hızla düşer.',
    ],
    weakness: 'Tek atışlık yavaş keskin nişancılar yerine yüksek atış hızlı silahlar (SMG, Uzi, Minigun) kalkanı saniyeler içinde kırar.',
    rewardBones: 1,
  },
  {
    id: 'bio_carrier',
    category: 'unit',
    roleTag: 'BÖLGE 3 İMZA',
    regionId: 'radioactive',
    regionLabel: 'Radyoaktif Çorak (D.31+)',
    unlockWave: 31,
    danger: 3,
    accent: '#76e043',
    portrait: './assets/units/arcade_rigs/bio_carrier_portrait.png?v=138',
    speedLabel: 'Orta (34)',
    traits: [
      'Öldüğünde toksik patlama yayarak 76px yakınındaki müttefiklerini %20 iyileştirir.',
      'Patlamadan etkilenen tüm yakındaki zombiler 3.5 saniyeliğine +%35 hız kazanır.',
    ],
    weakness: 'Kalabalığa karışıp barikata yaklaşmadan keskin menzil veya Buz yavaşlatmasıyla sürüden ayrıkken indirmeye odaklan.',
    rewardBones: 1,
  },
  {
    id: 'magma_brute',
    category: 'unit',
    roleTag: 'BÖLGE 4 İMZA',
    regionId: 'magma',
    regionLabel: 'Magma Kalesi (D.51+)',
    unlockWave: 51,
    danger: 4,
    accent: '#fb7e3c',
    portrait: './assets/units/arcade_rigs/magma_brute_portrait.png?v=138',
    speedLabel: 'Ağır (20)',
    traits: [
      'Erimiş bazalt kabuğu sayesinde Ateş yakma hasarına tamamen dirençlidir.',
      '%30 fiziksel zırh taşır ve barikata ulaştığında çok ağır darbeler vurur.',
    ],
    weakness: 'Zırhı delip geçen Zehir (% max HP) modülü ve yüksek tek hedef kritik vuran silahlar en hızlı çözümdür.',
    rewardBones: 2,
  },
  {
    id: 'cosmic_shifter',
    category: 'unit',
    roleTag: 'BÖLGE 5 İMZA',
    regionId: 'cosmic',
    regionLabel: 'Kozmik Yarık (D.71+)',
    unlockWave: 71,
    danger: 4,
    accent: '#c084fc',
    portrait: './assets/units/arcade_rigs/cosmic_shifter_portrait.png?v=138',
    speedLabel: 'Hızlı (44)',
    traits: [
      'Yolun ortasında hedefleme çizgisi açıp kısa sıçrama ile şerit değiştirir.',
      'Sıçrama anında yanına %35 canlı hızlı bir Kozmik Kopya bölünerek çıkartır.',
    ],
    weakness: 'Yıldırım zincirleme arkı, alan hasarlı patlayıcılar ve geniş menzilli taretler bölünen kopyaları anında süpürür.',
    rewardBones: 2,
  },
  {
    id: 'boss',
    category: 'boss',
    roleTag: 'BÖLGE 1 LORDU',
    regionId: 'canyon',
    regionLabel: 'Çöl Kanyonu (D.10)',
    unlockWave: 10,
    danger: 3,
    accent: '#f5be38',
    portrait: './assets/units/arcade_rigs/boss_portrait.png?v=135',
    speedLabel: 'Ağır (14)',
    traits: [
      'Faz 2 (%70 can) geçici zırh kuşanıp yanına 3 Hızlı Zombi takviyesi indirir.',
      'Faz 3 (%35 can) Öfke Moduna girerek yürüme hızını %35 artırır.',
    ],
    weakness: 'Faz 2 başında çıkan Hızlı Zombi eskortlarını hızlı temizle ve Komutan kritik/boss hasarı bonuslarıyla bitirici vuruşu yap.',
    rewardBones: 2,
  },
  {
    id: 'boss_t2',
    category: 'boss',
    roleTag: 'BÖLGE 2 LORDU',
    regionId: 'crystal',
    regionLabel: 'Kristal Yarığı (D.20–30)',
    unlockWave: 20,
    danger: 4,
    accent: '#38d4ff',
    portrait: './assets/units/arcade_rigs/boss_t2_portrait.png?v=135',
    speedLabel: 'Kararlı (15.5)',
    traits: [
      'Faz 2 (%70 can) yüksek kapasiteli mavi Kristal Enerji Kalkanı aktive eder.',
      'Kalkan kırıldığında kısa süreli sersemler ve +35% savunmasız duruma düşer.',
    ],
    weakness: 'Kalkanını yüksek sürekli DPS silahlarla hızlı kır; sersemlediği pencere boyunca ağır tek hedef hasarını odakla.',
    rewardBones: 2,
  },
  {
    id: 'boss_bio',
    category: 'boss',
    roleTag: 'BÖLGE 3 LORDU',
    regionId: 'radioactive',
    regionLabel: 'Radyoaktif Çorak (D.40–50)',
    unlockWave: 40,
    danger: 4,
    accent: '#76e043',
    portrait: './assets/units/arcade_rigs/boss_bio_portrait.png?v=135',
    speedLabel: 'Toksik (14.8)',
    traits: [
      'Faz 2 ve Faz 3’te aktif Biyo-Yenilenme başlatarak saniyede max canının bir kısmını onarır.',
      'Aynı anda yanına Hızlı ve Zırhlı Zombi sürüsü çağırıp taret hedeflemesini böler.',
    ],
    weakness: 'Yenilenme açıldığında sürü eskortlarını alan hasarıyla hemen süpür ve yüksek yoğunluklu ateşle can onarımını bastır.',
    rewardBones: 2,
  },
  {
    id: 'boss_magma',
    category: 'boss',
    roleTag: 'BÖLGE 4 LORDU',
    regionId: 'magma',
    regionLabel: 'Magma Kalesi (D.60–70)',
    unlockWave: 60,
    danger: 5,
    accent: '#fb7e3c',
    portrait: './assets/units/arcade_rigs/boss_magma_portrait.png?v=135',
    speedLabel: 'Tank (13.8)',
    traits: [
      'Faz 2’de kırılabilir Lav Zırhı örer; zırh aktifken gelen hasarı belirgin ölçüde azaltır.',
      'Lav Zırhı kırıldığında ağır sersemler ve +40% Aşırı Isınma hasar zafiyetine girer (Faz 3: Erimiş Öfke).',
    ],
    weakness: 'Lav Zırhı kalkana vurup parçalamaya odaklan; kırıldığı anda açılan uzun Aşırı Isınma penceresinde tüm gücü boşalt.',
    rewardBones: 3,
  },
  {
    id: 'boss_cosmic',
    category: 'boss',
    roleTag: 'BÖLGE 5 LORDU',
    regionId: 'cosmic',
    regionLabel: 'Kozmik Yarık (D.80–90)',
    unlockWave: 80,
    danger: 5,
    accent: '#c084fc',
    portrait: './assets/units/arcade_rigs/boss_cosmic_portrait.png?v=135',
    speedLabel: 'Sıçrayıcı (15.8)',
    traits: [
      'Faz 2 (%70) ve Faz 3 (%35) aşamalarında Çift Kozmik Kalkan yükselterek iki kez bariyer kurar.',
      'Hedefleme çizgisi gösterip kısa süreli ışınlanma ile şerit değiştirerek öne sıçrar.',
    ],
    weakness: 'İki ayrı kalkanı da hızla kırabilmek için uzun menzilli (Keskin Nişancı, Raylı) ve yüksek sürekli DPS taretleri birlikte kullan.',
    rewardBones: 3,
  },
];

export const BESTIARY_BY_ID = Object.fromEntries(BESTIARY_ENTRIES.map((e) => [e.id, e]));

export function getUnclaimedBestiaryCount(state) {
  const discovered = state?.bestiary?.discovered || {};
  const claimed = state?.bestiary?.claimed || {};
  let count = 0;
  for (const entry of BESTIARY_ENTRIES) {
    if (discovered[entry.id] && !claimed[entry.id]) count += 1;
  }
  return count;
}
