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

// Single-source lane & turret mount geometry (shared by engine, effective DPS, and wave recommendations)
export const LANE_BASE_Y = 474;
export const LANE_WALK_SPEED_SCALE = LANE_BASE_Y / 528; // Compensates -54px shorter lane behind barricade
export const SLOT_START_Y = 30;
export const SLOT_SPACING_Y = 64;
export const SLOT_LEFT_X = 74;
export const SLOT_RIGHT_X = 316;
export const LANE_ROAD_LEFT = 116;
export const LANE_ROAD_RIGHT = 274;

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

export const TARGET_PRIORITY_MODES = [
  { id: 'first', label: 'Öndeki', short: 'Ön' },
  { id: 'strongest', label: 'En Canlı', short: 'Canlı' },
  { id: 'armored', label: 'Zırhlı', short: 'Zırhlı' },
  { id: 'weakest', label: 'En Zayıf', short: 'Zayıf' },
  { id: 'special', label: 'Özel', short: 'Özel' },
];

export const TARGET_PRIORITY_BY_ID = Object.fromEntries(
  TARGET_PRIORITY_MODES.map((m) => [m.id, m])
);

export const DEFAULT_TARGET_PRIORITY = 'first';
export const MAX_FORMATION_PRESETS = 5;
export const FORMATION_UNLOCK_WAVE = 50;

export function getActiveFormationPreset(state) {
  const f = state?.formations;
  if (!f || !Array.isArray(f.presets) || f.presets.length === 0) return null;
  const idx = Math.max(0, Math.min(f.presets.length - 1, Math.floor(f.activeIndex || 0)));
  return f.presets[idx] || f.presets[0] || null;
}

export function getWeaponTargetPriority(state, weaponId) {
  const preset = getActiveFormationPreset(state);
  const mode = preset?.priorities?.[weaponId];
  return TARGET_PRIORITY_BY_ID[mode] ? mode : DEFAULT_TARGET_PRIORITY;
}

export function getCommanderTargetPriority(state) {
  const preset = getActiveFormationPreset(state);
  const mode = preset?.commanderPriority;
  return TARGET_PRIORITY_BY_ID[mode] ? mode : DEFAULT_TARGET_PRIORITY;
}

// Handcrafted Mini Skill Trees (Sv. 10 / Sv. 20 / Sv. 25) per weapon
export const WEAPON_SPEC_TIERS = [10, 20, 25];

export const WEAPON_SPEC_TIER_META = {
  10: { label: 'TEMEL UZMANLIK', short: 'Sv.10' },
  20: { label: 'GELİŞMİŞ UZMANLIK', short: 'Sv.20' },
  25: { label: 'NİHAİ USTALIK', short: 'Sv.25' },
};

export const WEAPON_SPECIALIZATIONS = {
  pistol: {
    10: [
      { id: 'a', name: 'Çift Tetik', icon: '🔫', desc: '+%25 Atış Hızı • +%10 Hasar', effects: { fireRatePct: 0.25, dmgPct: 0.10 } },
      { id: 'b', name: 'Nişancı Ucu', icon: '🎯', desc: '+%22 Kritik Şansı • +%16 Menzil', effects: { critChance: 0.22, rangePct: 0.16 } },
    ],
    20: [
      { id: 'a', name: 'İkiz Atış', icon: '⚡', desc: '%30 Çift Mermi Şansı • +%14 Atış Hızı', effects: { doubleShotChance: 0.30, fireRatePct: 0.14 } },
      { id: 'b', name: 'Zırh Avcısı', icon: '🛡️', desc: '%50 Zırh Delme • +%18 Hasar', effects: { armorIgnore: 0.50, dmgPct: 0.18 } },
    ],
    25: [
      { id: 'a', name: 'Kritik İnfaz', icon: '💀', desc: '+%45 Zayıf (<%35 Can) • +%55 Kritik Hasarı • +%15 Hasar', effects: { executePct: 0.45, critDmgPct: 0.55, dmgPct: 0.15 } },
      { id: 'b', name: 'Hızlı Çekim Ustası', icon: '💨', desc: '%25 Çift Mermi Şansı • +%24 Atış Hızı • +%20 Hasar', effects: { doubleShotChance: 0.25, fireRatePct: 0.24, dmgPct: 0.20 } },
    ],
  },
  smg: {
    10: [
      { id: 'a', name: 'Hızlı Şarjör', icon: '💨', desc: '+%26 Atış Hızı • +%10 Hasar', effects: { fireRatePct: 0.26, dmgPct: 0.10 } },
      { id: 'b', name: 'Delici Namlu', icon: '🗡️', desc: '+1 Delme • +%15 Hasar', effects: { extraPierce: 1, dmgPct: 0.15 } },
    ],
    20: [
      { id: 'a', name: 'Sekme Çekirdeği', icon: '🎯', desc: '+2 Delme • +%14 Menzil', effects: { extraPierce: 2, rangePct: 0.14 } },
      { id: 'b', name: 'Çelik Şerit', icon: '🛡️', desc: '%50 Zırh Delme • +%18 Atış Hızı', effects: { armorIgnore: 0.50, fireRatePct: 0.18 } },
    ],
    25: [
      { id: 'a', name: 'Mermi Sağanağı', icon: '⚡', desc: '%34 Çift Mermi Şansı • +%22 Hasar', effects: { doubleShotChance: 0.34, dmgPct: 0.22 } },
      { id: 'b', name: 'Sürü Avcısı', icon: '💀', desc: '+%40 Zayıf (<%35 Can) • +1 Delme • +%24 Hasar', effects: { executePct: 0.40, extraPierce: 1, dmgPct: 0.24 } },
    ],
  },
  uzi: {
    10: [
      { id: 'a', name: 'Aşırı Seri', icon: '⚡', desc: '+%30 Atış Hızı • +%8 Hasar', effects: { fireRatePct: 0.30, dmgPct: 0.08 } },
      { id: 'b', name: 'Kritik Yağmur', icon: '🎯', desc: '+%24 Kritik Şansı • +%10 Hasar', effects: { critChance: 0.24, dmgPct: 0.10 } },
    ],
    20: [
      { id: 'a', name: 'İkiz Namlu', icon: '🔫', desc: '+1 Ek Mermi (Saçma) • +%10 Menzil', effects: { extraPellets: 1, rangePct: 0.10 } },
      { id: 'b', name: 'Acımasız Tarama', icon: '💀', desc: '+%38 Zayıf (<%35 Can) • +%16 Kritik Şansı', effects: { executePct: 0.38, critChance: 0.16 } },
    ],
    25: [
      { id: 'a', name: 'Saf Kritik Fırtına', icon: '💎', desc: '+%24 Kritik Şansı • +%70 Kritik Hasarı • +%18 Hasar', effects: { critChance: 0.24, critDmgPct: 0.70, dmgPct: 0.18 } },
      { id: 'b', name: 'Hızlı Çift Tetik', icon: '💨', desc: '%32 Çift Mermi Şansı • +%26 Atış Hızı • +%16 Hasar', effects: { doubleShotChance: 0.32, fireRatePct: 0.26, dmgPct: 0.16 } },
    ],
  },
  shotgun: {
    10: [
      { id: 'a', name: 'Geri İtme Fişeği', icon: '💨', desc: 'Geri İtme (14) • +%14 Hasar', effects: { knockback: 14, dmgPct: 0.14 } },
      { id: 'b', name: 'Ejderha Nefesi', icon: '🔥', desc: '%38 Yakma Hasarı • +1 Saçma', effects: { burnPct: 0.38, extraPellets: 1 } },
    ],
    20: [
      { id: 'a', name: 'Geniş Saçma', icon: '💥', desc: '+2 Saçma • +%16 Atış Hızı', effects: { extraPellets: 2, fireRatePct: 0.16 } },
      { id: 'b', name: 'Zırh Kıran Fişek', icon: '🛡️', desc: '%55 Zırh Delme • +1 Delme • +%18 Hasar', effects: { armorIgnore: 0.55, extraPierce: 1, dmgPct: 0.18 } },
    ],
    25: [
      { id: 'a', name: 'Çift Namlu Pompa', icon: '⚡', desc: '%34 Çift Atış Şansı • +1 Saçma • +%20 Hasar', effects: { doubleShotChance: 0.34, extraPellets: 1, dmgPct: 0.20 } },
      { id: 'b', name: 'Cehennem Fişeği', icon: '🔥', desc: '%52 Yakma • +%22 Kritik Şansı • +%22 Hasar', effects: { burnPct: 0.52, critChance: 0.22, dmgPct: 0.22 } },
    ],
  },
  ak47: {
    10: [
      { id: 'a', name: 'Çelik Çekirdek', icon: '🛡️', desc: '%50 Zırh Delme • +1 Delme • +%10 Hasar', effects: { armorIgnore: 0.50, extraPierce: 1, dmgPct: 0.10 } },
      { id: 'b', name: 'Ağır Mühimmat', icon: '💥', desc: '+%26 Hasar • +%12 Menzil', effects: { dmgPct: 0.26, rangePct: 0.12 } },
    ],
    20: [
      { id: 'a', name: 'Sürekli Taarruz', icon: '⚡', desc: '+%24 Atış Hızı • +%20 Boss Hasarı', effects: { fireRatePct: 0.24, bossDmgPct: 0.20 } },
      { id: 'b', name: 'Zırh Parçalayıcı', icon: '🗡️', desc: '%35 Zırh Delme • +2 Delme • +%16 Hasar', effects: { armorIgnore: 0.35, extraPierce: 2, dmgPct: 0.16 } },
    ],
    25: [
      { id: 'a', name: 'Çift Kurşun', icon: '🔫', desc: '%35 Çift Mermi Şansı • +%22 Hasar', effects: { doubleShotChance: 0.35, dmgPct: 0.22 } },
      { id: 'b', name: 'İnfaz Timi', icon: '💀', desc: '+%48 Zayıf (<%35 Can) • +%24 Kritik Şansı • +%20 Hasar', effects: { executePct: 0.48, critChance: 0.24, dmgPct: 0.20 } },
    ],
  },
  carbine: {
    10: [
      { id: 'a', name: 'Taktik Dürbün', icon: '🎯', desc: '+%22 Kritik Şansı • +%18 Menzil', effects: { critChance: 0.22, rangePct: 0.18 } },
      { id: 'b', name: 'Seri Atış Modu', icon: '💨', desc: '+%26 Atış Hızı • +%10 Hasar', effects: { fireRatePct: 0.26, dmgPct: 0.10 } },
    ],
    20: [
      { id: 'a', name: 'Zırh Delici Mühimmat', icon: '🛡️', desc: '%55 Zırh Delme • +1 Delme • +%18 Hasar', effects: { armorIgnore: 0.55, extraPierce: 1, dmgPct: 0.18 } },
      { id: 'b', name: 'Krio Mühimmat', icon: '❄️', desc: '%22 Yavaşlatma • +%12 Menzil • +%16 Hasar', effects: { slowPct: 0.22, rangePct: 0.12, dmgPct: 0.16 } },
    ],
    25: [
      { id: 'a', name: 'Nokta Atışı', icon: '💎', desc: '+%34 Boss Hasarı • +%65 Kritik Hasarı • +%20 Hasar', effects: { bossDmgPct: 0.34, critDmgPct: 0.65, dmgPct: 0.20 } },
      { id: 'b', name: 'Hiper Şarjör', icon: '⚡', desc: '%34 Çift Mermi Şansı • +%22 Atış Hızı • +%14 Hasar', effects: { doubleShotChance: 0.34, fireRatePct: 0.22, dmgPct: 0.14 } },
    ],
  },
  sniper: {
    10: [
      { id: 'a', name: 'Boss Avcısı', icon: '👑', desc: '+%38 Boss Hasarı • +%14 Hasar', effects: { bossDmgPct: 0.38, dmgPct: 0.14 } },
      { id: 'b', name: 'Zırh Delici Nişan', icon: '🛡️', desc: '%65 Zırh Delme • +2 Delme', effects: { armorIgnore: 0.65, extraPierce: 2 } },
    ],
    20: [
      { id: 'a', name: 'İnfaz Atışı', icon: '💀', desc: '+%55 Zayıf (<%35 Can) • +%22 Kritik Şansı', effects: { executePct: 0.55, critChance: 0.22 } },
      { id: 'b', name: 'Hızlı Sürgü', icon: '⚡', desc: '+%32 Atış Hızı • +%16 Menzil', effects: { fireRatePct: 0.32, rangePct: 0.16 } },
    ],
    25: [
      { id: 'a', name: 'Kafadan Vuruş', icon: '🎯', desc: '+%28 Kritik Şansı • +%80 Kritik Hasarı • +%22 Hasar', effects: { critChance: 0.28, critDmgPct: 0.80, dmgPct: 0.22 } },
      { id: 'b', name: 'Çift Nişan', icon: '🔫', desc: '%36 Çift Atış Şansı • +%28 Boss Hasarı • +%20 Hasar', effects: { doubleShotChance: 0.36, bossDmgPct: 0.28, dmgPct: 0.20 } },
    ],
  },
  rpg: {
    10: [
      { id: 'a', name: 'Dev Patlama', icon: '💣', desc: '+%36 Patlama Yarıçapı • +%15 Hasar', effects: { splashPct: 0.36, dmgPct: 0.15 } },
      { id: 'b', name: 'Napalm Başlığı', icon: '🔥', desc: '%50 Yakma Hasarı • +%14 Hasar', effects: { burnPct: 0.50, dmgPct: 0.14 } },
    ],
    20: [
      { id: 'a', name: 'Çift Roket', icon: '🚀', desc: '%34 Çift Roket Şansı • +%14 Atış Hızı', effects: { doubleShotChance: 0.34, fireRatePct: 0.14 } },
      { id: 'b', name: 'Termit Başlık', icon: '🛡️', desc: '%60 Zırh Delme • +%26 Boss Hasarı • +%14 Hasar', effects: { armorIgnore: 0.60, bossDmgPct: 0.26, dmgPct: 0.14 } },
    ],
    25: [
      { id: 'a', name: 'Halı Bombardımanı', icon: '☄️', desc: '+%45 Patlama Alanı • %26 Çift Roket • +%20 Hasar', effects: { splashPct: 0.45, doubleShotChance: 0.26, dmgPct: 0.20 } },
      { id: 'b', name: 'Cehennem Napalmi', icon: '🔥', desc: '%45 Yakma • +%25 Patlama Alanı • +%26 Hasar', effects: { burnPct: 0.45, splashPct: 0.25, dmgPct: 0.26 } },
    ],
  },
  lmg: {
    10: [
      { id: 'a', name: 'Tambur Yükleme', icon: '💨', desc: '+%28 Atış Hızı • +%10 Hasar', effects: { fireRatePct: 0.28, dmgPct: 0.10 } },
      { id: 'b', name: 'Ağır Kalibre', icon: '🛡️', desc: '%52 Zırh Delme • +%20 Hasar', effects: { armorIgnore: 0.52, dmgPct: 0.20 } },
    ],
    20: [
      { id: 'a', name: 'Baskı Ateşi', icon: '❄️', desc: '%25 Yavaşlatma • +%14 Menzil • +%16 Hasar', effects: { slowPct: 0.25, rangePct: 0.14, dmgPct: 0.16 } },
      { id: 'b', name: 'Sürü Delici', icon: '🗡️', desc: '+2 Delme • +%22 Kritik Şansı', effects: { extraPierce: 2, critChance: 0.22 } },
    ],
    25: [
      { id: 'a', name: 'Çift Şerit Barajı', icon: '⚡', desc: '%34 Çift Mermi Şansı • +%20 Atış Hızı • +%18 Hasar', effects: { doubleShotChance: 0.34, fireRatePct: 0.20, dmgPct: 0.18 } },
      { id: 'b', name: 'Boss Avcı Şeridi', icon: '👑', desc: '+%40 Boss Hasarı • %35 Zırh Delme • +%24 Hasar', effects: { bossDmgPct: 0.40, armorIgnore: 0.35, dmgPct: 0.24 } },
    ],
  },
  heavy_shotgun: {
    10: [
      { id: 'a', name: 'Ağır Şok Fişeği', icon: '💨', desc: 'Güçlü Geri İtme (16) • +%16 Hasar', effects: { knockback: 16, dmgPct: 0.16 } },
      { id: 'b', name: 'Altın Saçma', icon: '💥', desc: '+2 Saçma • +%12 Hasar', effects: { extraPellets: 2, dmgPct: 0.12 } },
    ],
    20: [
      { id: 'a', name: 'Sekizli Saçma', icon: '🔫', desc: '+3 Saçma • +%14 Menzil', effects: { extraPellets: 3, rangePct: 0.14 } },
      { id: 'b', name: 'Tungsten Fişek', icon: '🛡️', desc: '%65 Zırh Delme • +2 Delme • +%20 Hasar', effects: { armorIgnore: 0.65, extraPierce: 2, dmgPct: 0.20 } },
    ],
    25: [
      { id: 'a', name: 'Çift Tetik Yıkım', icon: '⚡', desc: '%36 Çift Atış Şansı • +%24 Hasar', effects: { doubleShotChance: 0.36, dmgPct: 0.24 } },
      { id: 'b', name: 'Altın Yargı', icon: '💎', desc: '+%28 Kritik Şansı • +%75 Kritik Hasarı • +%22 Hasar', effects: { critChance: 0.28, critDmgPct: 0.75, dmgPct: 0.22 } },
    ],
  },
  minigun: {
    10: [
      { id: 'a', name: 'Aşırı Devir', icon: '⚙️', desc: '+%32 Atış Hızı • +%10 Hasar', effects: { fireRatePct: 0.32, dmgPct: 0.10 } },
      { id: 'b', name: 'Zırh Kemirici', icon: '🛡️', desc: '%58 Zırh Delme • +1 Delme • +%14 Hasar', effects: { armorIgnore: 0.58, extraPierce: 1, dmgPct: 0.14 } },
    ],
    20: [
      { id: 'a', name: 'Kritik Fırtına', icon: '🎯', desc: '+%24 Kritik Şansı • +%50 Kritik Hasarı', effects: { critChance: 0.24, critDmgPct: 0.50 } },
      { id: 'b', name: 'Kıyım Modu', icon: '💀', desc: '+%45 Zayıf (<%35 Can) • +%20 Atış Hızı • +%14 Hasar', effects: { executePct: 0.45, fireRatePct: 0.20, dmgPct: 0.14 } },
    ],
    25: [
      { id: 'a', name: 'Cehennem Çekirdeği', icon: '👑', desc: '+%44 Boss Hasarı • +%26 Atış Hızı • +%22 Hasar', effects: { bossDmgPct: 0.44, fireRatePct: 0.26, dmgPct: 0.22 } },
      { id: 'b', name: 'Çift Şerit Fırtına', icon: '⚡', desc: '%38 Çift Mermi Şansı • +1 Delme • +%24 Hasar', effects: { doubleShotChance: 0.38, extraPierce: 1, dmgPct: 0.24 } },
    ],
  },
  railgun: {
    10: [
      { id: 'a', name: 'Sonsuz Deliş', icon: '⚡', desc: '+4 Delme • %72 Zırh Delme', effects: { extraPierce: 4, armorIgnore: 0.72 } },
      { id: 'b', name: 'Aşırı Şarj', icon: '💥', desc: '+%28 Hasar • +%32 Boss Hasarı', effects: { dmgPct: 0.28, bossDmgPct: 0.32 } },
    ],
    20: [
      { id: 'a', name: 'Hızlı Kondansatör', icon: '💨', desc: '+%32 Atış Hızı • +%16 Menzil', effects: { fireRatePct: 0.32, rangePct: 0.16 } },
      { id: 'b', name: 'Yüksek Voltaj İnfazı', icon: '💀', desc: '+%52 Zayıf (<%35 Can) • +%24 Kritik Şansı • +%14 Hasar', effects: { executePct: 0.52, critChance: 0.24, dmgPct: 0.14 } },
    ],
    25: [
      { id: 'a', name: 'Kuantum Vuruş', icon: '💎', desc: '+%30 Kritik Şansı • +%90 Kritik Hasarı • +%24 Hasar', effects: { critChance: 0.30, critDmgPct: 0.90, dmgPct: 0.24 } },
      { id: 'b', name: 'İkiz Ray', icon: '🔫', desc: '%38 Çift Atış Şansı • +3 Delme • +%22 Hasar', effects: { doubleShotChance: 0.38, extraPierce: 3, dmgPct: 0.22 } },
    ],
  },
  thermobaric: {
    10: [
      { id: 'a', name: 'Nükleer Yarıçap', icon: '☢️', desc: '+%40 Patlama Yarıçapı • +%16 Hasar', effects: { splashPct: 0.40, dmgPct: 0.16 } },
      { id: 'b', name: 'Kızgın Plazma', icon: '🔥', desc: '%65 Yakma Hasarı • %60 Zırh Delme', effects: { burnPct: 0.65, armorIgnore: 0.60 } },
    ],
    20: [
      { id: 'a', name: 'İkiz Füze', icon: '🚀', desc: '%34 Çift Füze Şansı • +%18 Atış Hızı', effects: { doubleShotChance: 0.34, fireRatePct: 0.18 } },
      { id: 'b', name: 'Kaos Çekirdeği', icon: '💥', desc: '+%26 Hasar • +%22 Kritik Şansı • +%20 Alan', effects: { dmgPct: 0.26, critChance: 0.22, splashPct: 0.20 } },
    ],
    25: [
      { id: 'a', name: 'Kaos Kıyameti', icon: '💀', desc: '+%55 Zayıf (<%35 Can) • +%45 Boss Hasarı • +%24 Hasar', effects: { executePct: 0.55, bossDmgPct: 0.45, dmgPct: 0.24 } },
      { id: 'b', name: 'Süpernova Ateşi', icon: '☄️', desc: '+%45 Patlama Alanı • +%70 Kritik Hasarı • +%26 Hasar', effects: { splashPct: 0.45, critDmgPct: 0.70, dmgPct: 0.26 } },
    ],
  },
  starbreaker: {
    10: [
      { id: 'a', name: 'Yıldız Delici', icon: '🗡️', desc: '+3 Delme • %75 Zırh Delme • +%14 Hasar', effects: { extraPierce: 3, armorIgnore: 0.75, dmgPct: 0.14 } },
      { id: 'b', name: 'Kozmik Fırtına', icon: '⚡', desc: '+%30 Atış Hızı • +%18 Menzil', effects: { fireRatePct: 0.30, rangePct: 0.18 } },
    ],
    20: [
      { id: 'a', name: 'Yerçekimi Çöküşü', icon: '❄️', desc: '%30 Yavaşlatma • +%24 Hasar', effects: { slowPct: 0.30, dmgPct: 0.24 } },
      { id: 'b', name: 'Galaktik Yargı', icon: '👑', desc: '+%44 Boss Hasarı • +%26 Kritik Şansı', effects: { bossDmgPct: 0.44, critChance: 0.26 } },
    ],
    25: [
      { id: 'a', name: 'Evren Çöküşü', icon: '💎', desc: '+%30 Kritik Şansı • +%90 Kritik Hasarı • +%26 Hasar', effects: { critChance: 0.30, critDmgPct: 0.90, dmgPct: 0.26 } },
      { id: 'b', name: 'Çift Yörünge', icon: '🌌', desc: '%40 Çift Mermi Şansı • +2 Delme • +%24 Hasar', effects: { doubleShotChance: 0.40, extraPierce: 2, dmgPct: 0.24 } },
    ],
  },
};

export function getWeaponSpecBonuses(weaponId, level = 1, weaponSpecs = null) {
  const out = {
    dmgPct: 0,
    fireRatePct: 0,
    rangePct: 0,
    extraPellets: 0,
    extraPierce: 0,
    splashPct: 0,
    critChance: 0,
    critDmgPct: 0,
    bossDmgPct: 0,
    armorIgnore: 0,
    knockback: 0,
    burnPct: 0,
    slowPct: 0,
    executePct: 0,
    doubleShotChance: 0,
  };
  const tree = WEAPON_SPECIALIZATIONS[weaponId];
  const chosen = weaponSpecs?.[weaponId];
  if (!tree || !chosen) return out;

  for (const tier of WEAPON_SPEC_TIERS) {
    if (level < tier) continue;
    const pickId = chosen[tier] || chosen[String(tier)];
    if (!pickId) continue;
    const opt = (tree[tier] || []).find((o) => o.id === pickId);
    if (!opt?.effects) continue;
    for (const [k, v] of Object.entries(opt.effects)) {
      if (typeof out[k] === 'number' && Number.isFinite(v)) {
        out[k] += v;
      }
    }
  }
  out.armorIgnore = Math.min(0.95, out.armorIgnore);
  out.slowPct = Math.min(0.38, out.slowPct);
  out.doubleShotChance = Math.min(0.85, out.doubleShotChance);
  return out;
}

export function getActiveWeaponSpecs(weaponId, level = 1, weaponSpecs = null) {
  const tree = WEAPON_SPECIALIZATIONS[weaponId];
  const chosen = weaponSpecs?.[weaponId];
  if (!tree || !chosen) return [];
  const list = [];
  for (const tier of WEAPON_SPEC_TIERS) {
    if (level < tier) continue;
    const pickId = chosen[tier] || chosen[String(tier)];
    if (!pickId) continue;
    const opt = (tree[tier] || []).find((o) => o.id === pickId);
    if (opt) list.push({ tier, opt });
  }
  return list;
}

export function getUnpickedWeaponSpecCount(weaponId, level = 1, weaponSpecs = null) {
  const tree = WEAPON_SPECIALIZATIONS[weaponId];
  if (!tree || level < 10) return 0;
  const chosen = weaponSpecs?.[weaponId] || {};
  let count = 0;
  for (const tier of WEAPON_SPEC_TIERS) {
    if (level < tier) continue;
    const pickId = chosen[tier] || chosen[String(tier)];
    if (pickId !== 'a' && pickId !== 'b') count += 1;
  }
  return count;
}

export function getTotalUnpickedWeaponSpecCount(state) {
  if (!state?.slots) return 0;
  let total = 0;
  for (const slot of state.slots) {
    if (!slot.unlocked || slot.level < 10) continue;
    total += getUnpickedWeaponSpecCount(slot.weaponId, slot.level, state.weaponSpecs);
  }
  return total;
}

export function getTotalActiveWeaponSpecCount(state) {
  if (!state?.slots) return 0;
  let total = 0;
  for (const slot of state.slots) {
    if (!slot.unlocked || slot.level < 10) continue;
    total += getActiveWeaponSpecs(slot.weaponId, slot.level, state.weaponSpecs).length;
  }
  return total;
}

export function getTotalUnlockedWeaponSpecSlots(state) {
  if (!state?.slots) return 0;
  let total = 0;
  for (const slot of state.slots) {
    if (!slot.unlocked || slot.level < 10) continue;
    for (const tier of WEAPON_SPEC_TIERS) {
      if (slot.level >= tier) total += 1;
    }
  }
  return total;
}

export function computeLegacyWorkshopRefund(rawWorkshop) {
  if (!rawWorkshop || typeof rawWorkshop !== 'object') {
    return { goldRefund: 0, coreRefund: 0 };
  }
  let goldRefund = 0;
  let coreRefund = 0;

  for (const att of WORKSHOP_ATTACHMENTS) {
    const lv = Math.max(0, Math.min(MAX_WORKSHOP_LEVEL, Math.floor(rawWorkshop.levels?.[att.id] || 0)));
    if (lv >= 1) {
      coreRefund += att.unlockCoreCost || 0;
      for (let i = 0; i < lv; i++) {
        goldRefund += getWorkshopUpgradeCost(att, i);
      }
    }
  }

  if (rawWorkshop.specials && typeof rawWorkshop.specials === 'object') {
    for (const wMap of Object.values(rawWorkshop.specials)) {
      if (!wMap || typeof wMap !== 'object') continue;
      for (const [attId, rawRank] of Object.entries(wMap)) {
        const att = WORKSHOP_BY_ID[attId];
        if (!att || !Number.isFinite(rawRank)) continue;
        const rank = Math.max(0, Math.min(MAX_SPECIAL_RANK, Math.floor(rawRank)));
        for (let r = 0; r < rank; r++) {
          const c = getSpecialCraftCost(att, r);
          coreRefund += c.cores;
          goldRefund += c.gold;
        }
      }
    }
  }

  return { goldRefund, coreRefund };
}

export function getWeaponDamage(weaponDef, level = 1, workshop = null, weaponSpecs = null) {
  const lvMult = 1 + (Math.max(1, level) - 1) * 0.45;
  const milestoneMult = getWeaponMilestoneMultiplier(level);
  const spec = getWeaponSpecBonuses(weaponDef.id, level, weaponSpecs);
  const bonus = spec.dmgPct || 0;
  return Math.round(weaponDef.damage * lvMult * milestoneMult * (1 + bonus));
}

export function getWeaponFireRate(weaponDef, level = 1, weaponSpecs = null) {
  const tiers = Math.floor(Math.max(0, level) / 5);
  const spec = getWeaponSpecBonuses(weaponDef.id, level, weaponSpecs);
  return weaponDef.fireRate * (1 + tiers * 0.06) * (1 + (spec.fireRatePct || 0));
}

export function getWeaponDps(weaponDef, level = 1, workshop = null, weaponSpecs = null) {
  const dmg = getWeaponDamage(weaponDef, level, workshop, weaponSpecs);
  const rate = getWeaponFireRate(weaponDef, level, weaponSpecs);
  const spec = getWeaponSpecBonuses(weaponDef.id, level, weaponSpecs);
  const pellets = (weaponDef.pellets || 1) + (spec.extraPellets || 0);
  const doubleFactor = 1 + (spec.doubleShotChance || 0);

  const critChance = spec.critChance || 0;
  const critMult = 1.8 + (spec.critDmgPct || 0);
  const critFactor = critChance > 0 ? 1 + Math.min(0.95, critChance) * (critMult - 1) : 1;
  const burnFactor = 1 + (spec.burnPct || 0) * 0.65;
  const execFactor = 1 + (spec.executePct || 0) * 0.35;
  const armorFactor = 1 + (spec.armorIgnore || 0) * 0.18;
  const bossFactor = 1 + (spec.bossDmgPct || 0) * 0.15;
  return Math.round(dmg * rate * pellets * doubleFactor * critFactor * burnFactor * execFactor * armorFactor * bossFactor);
}

export function getWeaponEffectiveWaveDps(weaponDef, level = 1, weaponSpecs = null, wave = 1, cmdBonuses = null, opts = null) {
  const dmg = getWeaponDamage(weaponDef, level, null, weaponSpecs);
  const rate = getWeaponFireRate(weaponDef, level, weaponSpecs);
  const spec = getWeaponSpecBonuses(weaponDef.id, level, weaponSpecs);
  const pellets = (weaponDef.pellets || 1) + (spec.extraPellets || 0);
  const extraOnDouble = pellets > 1 ? Math.ceil(pellets * 0.5) / pellets : 1;
  const doubleFactor = 1 + (spec.doubleShotChance || 0) * extraOnDouble;

  const totalCritChance = Math.min(0.95, ((cmdBonuses?.critChance || 0) / 100) + (spec.critChance || 0));
  const critMult = Math.max(1.8, cmdBonuses?.critDmgMult || 1.8) + (spec.critDmgPct || 0);
  const critFactor = totalCritChance > 0 ? 1 + totalCritChance * (critMult - 1) : 1;

  const w = Math.max(1, Math.floor(wave || 1));
  const isBossWave = w % 10 === 0;
  const count = 6 + Math.min(34, Math.floor(w * 2.3));
  const density = Math.max(0.2, Math.min(1, (count - 4) / 36));

  // Realistic pellet hit factor for wide-cone spreads (closer cluster & boss hitbox improve accuracy)
  const spread = weaponDef.spread || 0;
  const spreadPenalty = isBossWave ? 1.15 : (1.45 - density * 0.25);
  const spreadHitFactor = spread > 0.06 ? Math.max(0.64, 1 - (spread - 0.06) * spreadPenalty) : 1;

  const stageProf = getStageWaveProfile(w);
  const regMix = stageProf.regInfo.region.enemyMix;
  const pArmoredWave = regMix ? (regMix.armored || 0) : (w >= 4 ? 0.24 : 0);
  const magmaShareWave = stageProf.signatureType === 'magma_brute' ? stageProf.signatureShare : 0;
  const fireActiveShare = Math.max(0.35, 1 - magmaShareWave * 1.15);

  // 4-stack additive burn calibrated to per-target hit rate (3s refresh window, magma immunity)
  const rawBurnPct = spec.burnPct || 0;
  let burnFactor = 1;
  if (rawBurnPct > 0) {
    const pelletTargetSpread = (pellets > 1 && !isBossWave) ? (1 + (pellets - 1) * 0.22 * density) : 1;
    const hitsPerTargetSec = Math.max(0.25, (rate * pellets * doubleFactor) / pelletTargetSpread);
    const stackRetention = Math.min(1, 4 / (hitsPerTargetSec * 3.0));
    const burnRealization = isBossWave ? 0.90 : 0.75;
    burnFactor = 1 + Math.min(1.10, rawBurnPct * stackRetention * burnRealization * fireActiveShare);
  }
  const execFactor = (spec.executePct || 0) > 0 ? 1 / (0.65 + 0.35 / (1 + spec.executePct)) : 1;

  // Real wave armor reduction discounted by weapon armorIgnore
  const weightedArmorShare = Math.min(0.45, pArmoredWave * (1 - stageProf.signatureShare) * 0.20 + magmaShareWave * 0.30);
  const effArmorMitigation = weightedArmorShare * Math.max(0, 1 - (spec.armorIgnore || 0));
  const armorFactor = Math.max(0.55, 1 - effArmorMitigation);

  // Depth-weighted 3-lane road coverage uptime (rear Rows 5-6 stay active when enemies press the barricade)
  const slotRow = Number.isFinite(opts?.slotRow)
    ? opts.slotRow
    : (WEAPON_SLOT_LAYOUT.find((s) => s.weaponId === weaponDef.id)?.row ?? 3);
  const slotY = SLOT_START_Y + slotRow * SLOT_SPACING_Y;
  const effRange = weaponDef.range * (1 + (spec.rangePct || 0));
  const yUp = LANE_BASE_Y * 0.45;
  const yMid = LANE_BASE_Y * 0.72;
  const overlapLen = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
  let weightedCovSum = 0;
  for (const dx of [74, 121, 168]) {
    const dy = effRange > dx ? Math.sqrt(effRange * effRange - dx * dx) : 0;
    const minY = Math.max(0, slotY - dy);
    const maxY = Math.min(LANE_BASE_Y, slotY + dy);
    const wCov = (
      overlapLen(minY, maxY, 0, yUp) * 1.28 +
      overlapLen(minY, maxY, yUp, yMid) * 1.00 +
      overlapLen(minY, maxY, yMid, LANE_BASE_Y) * 0.56
    ) / (LANE_BASE_Y * 1.003);
    weightedCovSum += Math.min(1, wCov);
  }
  const roadCoverage = weightedCovSum / 3;
  const uptimeFactor = 0.12 + 0.82 * roadCoverage;

  const effSplash = weaponDef.splash > 0 ? weaponDef.splash * (1 + (spec.splashPct || 0)) : 0;
  const splashMult = effSplash > 0 ? 1 + Math.min(3.50, (effSplash / 22) * density) : 1;
  const totalPierce = (weaponDef.pierce || 0) + (spec.extraPierce || 0);
  const pierceMult = totalPierce > 0 ? 1 + Math.min(2.10, Math.sqrt(totalPierce) * 0.62 * density) : 1;
  const multiTargetFactor = effSplash > 0 ? splashMult : pierceMult;

  const fullBossMult = (cmdBonuses?.bossDmgMult || 1) * (1 + (spec.bossDmgPct || 0));
  const waveTargetFactor = isBossWave
    ? (0.35 * multiTargetFactor + 0.65 * fullBossMult)
    : multiTargetFactor;

  const ccFactor = opts?.includePersonalCc
    ? (1 + Math.min(0.14, Math.min(0.38, spec.slowPct || 0) * 0.22 + Math.min(25, spec.knockback || 0) * 0.0025))
    : 1;

  return Math.round(
    dmg * rate * pellets * spreadHitFactor * doubleFactor * critFactor *
    burnFactor * execFactor * armorFactor * uptimeFactor * waveTargetFactor * ccFactor
  );
}

function getWaveTravelMetrics(wave = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  const { regInfo, signatureType, signatureShare, stageDifficultyMult } = getStageWaveProfile(w);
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

  // Raw HP (do NOT divide by armor here — armorFactor in getWeaponEffectiveWaveDps already accounts for armor!)
  const armoredEffHp = ENEMY_TYPES.armored?.hp || 60;
  const baseMixHp =
    pWalker * (ENEMY_TYPES.walker?.hp || 26) +
    pRunner * (ENEMY_TYPES.runner?.hp || 18) +
    pArmored * armoredEffHp;

  const SIG_EFF_MULT = {
    crystal_shield: 1.22,
    bio_carrier: 1.20,
    magma_brute: 1.00,
    cosmic_shifter: 1.35,
  };
  const sigDef = signatureType ? ENEMY_TYPES[signatureType] : null;
  const sigEffHp = sigDef ? (sigDef.hp || 50) * (SIG_EFF_MULT[signatureType] || 1.25) : 0;
  const baseWithSigHp = baseMixHp * (1 - signatureShare) + sigEffHp * signatureShare;

  const travelSec = (def) => {
    const r = def?.radius || 14;
    const spd = Math.max(10, (def?.speed || 30) * LANE_WALK_SPEED_SCALE);
    const stopY = LANE_BASE_Y - Math.max(12, r * 0.72) - 4;
    const startY = -r - 10;
    return (stopY - startY) / spd;
  };
  const normWeightSum = Math.max(1, baseMixHp);
  const baseMixTravel =
    (pWalker * (ENEMY_TYPES.walker?.hp || 26) * travelSec(ENEMY_TYPES.walker) +
      pRunner * (ENEMY_TYPES.runner?.hp || 18) * travelSec(ENEMY_TYPES.runner) +
      pArmored * armoredEffHp * travelSec(ENEMY_TYPES.armored)) /
    normWeightSum;
  const sigTravel = sigDef ? travelSec(sigDef) : baseMixTravel;
  const baseWithSigTravel =
    (baseMixHp * (1 - signatureShare) * baseMixTravel + sigEffHp * signatureShare * sigTravel) /
    Math.max(1, baseWithSigHp);

  const tacMix = getTacticalWaveMix(w);
  let avgBaseHp = baseWithSigHp;
  let avgTravelSec = baseWithSigTravel;
  if (tacMix.totalShare > 0) {
    const podHp = (ENEMY_TYPES.swarm_pod?.hp || 74) * 1.54;
    const spitterHp = (ENEMY_TYPES.acid_spitter?.hp || 46) * 1.12;
    const bannerHp = (ENEMY_TYPES.banner_bearer?.hp || 96) * 1.28;
    const podTravel = travelSec(ENEMY_TYPES.swarm_pod);
    const spitterTravel = travelSec(ENEMY_TYPES.acid_spitter) * 0.85;
    const bannerTravel = travelSec(ENEMY_TYPES.banner_bearer);
    const remW = Math.max(0, 1 - tacMix.totalShare);
    avgBaseHp =
      baseWithSigHp * remW +
      podHp * tacMix.swarm_pod +
      spitterHp * tacMix.acid_spitter +
      bannerHp * tacMix.banner_bearer;
    avgTravelSec = (
      baseWithSigHp * remW * baseWithSigTravel +
      podHp * tacMix.swarm_pod * podTravel +
      spitterHp * tacMix.acid_spitter * spitterTravel +
      bannerHp * tacMix.banner_bearer * bannerTravel
    ) / Math.max(1, avgBaseHp);
  }

  let fastTravelSec = avgTravelSec;
  if (pRunner >= 0.15) {
    fastTravelSec = travelSec(ENEMY_TYPES.runner) * (signatureType === 'bio_carrier' ? 0.86 : 1.0);
  } else if (signatureType === 'cosmic_shifter') {
    const csSpd = Math.max(10, (ENEMY_TYPES.cosmic_shifter?.speed || 44) * LANE_WALK_SPEED_SCALE);
    fastTravelSec = Math.max(6, travelSec(ENEMY_TYPES.cosmic_shifter) - 36 / csSpd);
  }

  return {
    regInfo,
    signatureType,
    signatureShare,
    stageDifficultyMult,
    pWalker,
    pRunner,
    pArmored,
    armoredEffHp,
    avgBaseHp,
    avgTravelSec,
    fastTravelSec,
  };
}

export function computeTeamDefenseWindowMult(state, wave = 1, bonuses = null, reachInfo = null) {
  const b = bonuses || computeCommanderBonuses(state);
  const w = Math.max(1, Math.floor(wave || 1));
  const isBossWave = w % 10 === 0;
  const count = 6 + Math.min(34, Math.floor(w * 2.3));
  const spawnDur = count * Math.max(0.28, 1.0 - w * 0.035);
  const travel = getWaveTravelMetrics(w);
  let baseTravel = travel.avgTravelSec;
  if (isBossWave) {
    const bossDef = ENEMY_TYPES[travel.regInfo.bossTypeId] || ENEMY_TYPES.boss;
    const br = bossDef?.radius || 28;
    const walkDist = Math.max(
      120,
      (LANE_BASE_Y - Math.max(12, br * 0.72) - 4 - 68) -
      (bossDef?.id === 'boss_cosmic' ? (travel.regInfo.isRegionLord ? 66 : 22) : 0)
    );
    const bossEffSpeed = Math.max(10, (bossDef?.speed || 15) * LANE_WALK_SPEED_SCALE * (travel.regInfo.isRegionLord ? 1.11 : 1.0));
    baseTravel = (walkDist / bossEffSpeed) + 0.30;
  }

  let maxSlow = 0;
  let slowCoverageRate = 0;
  let maxKb = 0;
  let kbTriggerRate = 0;
  let totalSlotWeight = 0;
  let reachSlotWeight = 0;

  if (Array.isArray(state?.slots)) {
    for (const slot of state.slots) {
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;
      const spec = getWeaponSpecBonuses(def.id, slot.level, state?.weaponSpecs);
      const effRange = def.range * (1 + (spec.rangePct || 0));

      if (!reachInfo) {
        const slotY = SLOT_START_Y + slot.row * SLOT_SPACING_Y;
        const wDps = getWeaponEffectiveWaveDps(def, slot.level, state?.weaponSpecs, w, b, {
          slotRow: slot.row,
          includePersonalCc: false,
        });
        totalSlotWeight += wDps;
        const distToBarricade = Math.hypot(121, (LANE_BASE_Y - 16) - slotY);
        if (distToBarricade <= effRange) {
          reachSlotWeight += wDps;
        }
      }

      if (!(spec.slowPct > 0 || spec.knockback > 0)) continue;

      const rate = getWeaponFireRate(def, slot.level, state?.weaponSpecs) * (b.armyFireRateMult || 1);
      const pellets = (def.pellets || 1) + (spec.extraPellets || 0);
      const extraOnDouble = pellets > 1 ? Math.ceil(pellets * 0.5) / pellets : 1;
      const hitsPerSec = rate * pellets * (1 + (spec.doubleShotChance || 0) * extraOnDouble);
      const effSplash = def.splash > 0 ? def.splash * (1 + (spec.splashPct || 0)) : 0;
      const totalPierce = (def.pierce || 0) + (spec.extraPierce || 0);

      if (spec.slowPct > 0) {
        maxSlow = Math.max(maxSlow, spec.slowPct);
        const cov = isBossWave ? 0.90 : (effSplash > 0 ? 0.85 : Math.min(0.65, 0.16 + totalPierce * 0.10));
        slowCoverageRate += hitsPerSec * cov;
      }
      if (spec.knockback > 0) {
        maxKb = Math.max(maxKb, spec.knockback);
        const cov = isBossWave
          ? 0.70
          : (effSplash > 0 ? Math.min(0.80, effSplash / 90) : Math.min(0.60, (1 + totalPierce) * 0.12));
        // Simultaneous pellets share the enemy kbCooldown ICD, so use shot rate rather than pellet rate
        kbTriggerRate += rate * (1 + (spec.doubleShotChance || 0) * 0.5) * cov;
      }
    }
  }

  let barricadeReachShare = 1;
  if (reachInfo && Number.isFinite(reachInfo.barricadeReachShare)) {
    barricadeReachShare = Math.max(0, Math.min(1, reachInfo.barricadeReachShare));
  } else {
    const cmdEst = getCommanderBarricadeShotDamage(state, b) * (b.cmdFireRate || 2.4) * (b.armyFireRateMult || 1);
    const denom = totalSlotWeight + cmdEst;
    barricadeReachShare = denom > 0 ? Math.max(0, Math.min(1, (reachSlotWeight + cmdEst) / denom)) : 1;
  }

  const slowUptime = slowCoverageRate > 0 ? 1 - Math.exp(-slowCoverageRate * 0.65) : 0;
  const slowCap = isBossWave ? 0.20 : 0.34;
  const effSlow = Math.min(slowCap, maxSlow * slowUptime);
  const roadSlowFrac = isBossWave ? 0.68 : 0.52;
  const slowWalkMult = 1 / (1 - effSlow * roadSlowFrac);

  const kbUptime = kbTriggerRate > 0 ? 1 - Math.exp(-kbTriggerRate * 0.55) : 0;
  const kbBonus = isBossWave
    ? Math.min(0.035, (maxKb / 28) * 0.03 * kbUptime)
    : Math.min(0.09, (maxKb / 28) * 0.08 * kbUptime);

  const ccWalkCap = isBossWave ? 1.18 : 1.28;
  const ccWalkMult = Math.min(ccWalkCap, slowWalkMult * (1 + kbBonus));

  const barricadeEhp = (b.barricadeMaxHp || 100) / (1 - Math.min(0.60, (b.barricadeArmorPct || 0) / 100));
  const cycleMult = travel.regInfo.cycle > 1 ? 1 + (travel.regInfo.cycle - 1) * 0.15 : 1;
  let siegeDpsBase = 34 * cycleMult;
  if (isBossWave) {
    const bossDef = ENEMY_TYPES[travel.regInfo.bossTypeId] || ENEMY_TYPES.boss;
    const roleMult = travel.regInfo.isRegionLord ? 1.0 : 0.82;
    siegeDpsBase = ((bossDef?.damage || 34) / Math.max(0.7, bossDef?.attackInterval || 1.35) * roleMult + 12) * cycleMult;
  }
  // Model siege-ramped survival seconds (first 2 hits 1.0x, then +12%/hit capped at 2.20x)
  const estimateSiegeSec = (ehp) => {
    let hpLeft = Math.max(0, ehp);
    let sec = 0;
    let hitIdx = 0;
    while (hpLeft > 0 && sec < 20) {
      hitIdx += 1;
      const ramp = 1 + Math.min(1.20, Math.max(0, hitIdx - 2) * 0.12);
      hpLeft -= siegeDpsBase * ramp;
      sec += 1;
    }
    return sec;
  };
  const baseSurvival = estimateSiegeSec(100);
  const curSurvival = estimateSiegeSec(barricadeEhp);
  const maxExtra = isBossWave ? 11.5 : 7.5;
  const rawBarricadeSec = Math.min(
    maxExtra,
    Math.max(0, curSurvival - baseSurvival) * 0.90 + Math.min(2.2, baseSurvival * 0.35)
  );
  const extraBarricadeSec = rawBarricadeSec * barricadeReachShare;

  const mult = (spawnDur + baseTravel * ccWalkMult + extraBarricadeSec) / (spawnDur + baseTravel);
  return { mult, ccWalkMult, extraBarricadeSec, effSlow, barricadeReachShare };
}

export function getWeaponSalvageValue(weaponDef, level = 1) {
  const rar = RARITIES[weaponDef.rarity] || RARITIES.common;
  return Math.round(rar.salvage * (1 + (Math.max(1, level) - 1) * 0.35));
}

// Crate Level progression: Lv 1 -> Lv 20 (wave-gated, multi-stage funding, real idle timers)
export const MAX_CRATE_LEVEL = 20;

export const CRATE_UPGRADE_STEPS = {
  1:  { reqWave: 3,   stages: 1, goldCost: 350,        durationSec: 30 },
  2:  { reqWave: 8,   stages: 1, goldCost: 1800,       durationSec: 120 },
  3:  { reqWave: 15,  stages: 1, goldCost: 8500,       durationSec: 300 },
  4:  { reqWave: 24,  stages: 2, goldCost: 25000,      durationSec: 600 },
  5:  { reqWave: 34,  stages: 2, goldCost: 70000,      durationSec: 1200 },
  6:  { reqWave: 45,  stages: 2, goldCost: 180000,     durationSec: 2100 },
  7:  { reqWave: 58,  stages: 2, goldCost: 450000,     durationSec: 3600 },
  8:  { reqWave: 72,  stages: 3, goldCost: 1050000,    durationSec: 6300 },
  9:  { reqWave: 88,  stages: 3, goldCost: 2250000,    durationSec: 10800 },
  10: { reqWave: 106, stages: 3, goldCost: 4800000,    durationSec: 16200 },
  11: { reqWave: 126, stages: 3, goldCost: 10200000,   durationSec: 25200 },
  12: { reqWave: 148, stages: 3, goldCost: 21600000,   durationSec: 36000 },
  13: { reqWave: 172, stages: 4, goldCost: 46000000,   durationSec: 50400 },
  14: { reqWave: 198, stages: 4, goldCost: 96000000,   durationSec: 64800 },
  15: { reqWave: 225, stages: 4, goldCost: 208000000,  durationSec: 86400 },
  16: { reqWave: 255, stages: 4, goldCost: 460000000,  durationSec: 129600 },
  17: { reqWave: 285, stages: 4, goldCost: 1000000000, durationSec: 172800 },
  18: { reqWave: 318, stages: 5, goldCost: 2300000000, durationSec: 216000 },
  19: { reqWave: 350, stages: 5, goldCost: 5000000000, durationSec: 259200 },
};

export function getCrateUpgradeStep(currentLevel) {
  return CRATE_UPGRADE_STEPS[currentLevel] || null;
}

export function getCrateStageGoldCost(step) {
  if (!step) return 0;
  return roundNiceCost(step.goldCost / Math.max(1, step.stages || 1));
}

export function getCrateWaveShaveSec(durationSec, opts = {}) {
  const dur = Math.max(1, Number(durationSec) || 0);
  if (opts.isBoss) {
    return Math.max(60, Math.min(1800, Math.round(dur * 0.05)));
  }
  if (opts.isFarming) {
    return Math.max(3, Math.min(30, Math.round(dur * 0.005)));
  }
  return Math.max(5, Math.min(60, Math.round(dur * 0.01)));
}

export const AUTO_CRATE_UNLOCK_LEVEL = 3;

export const CRATE_MULTI_UNLOCKS = [
  { multi: 1,  reqLevel: 3 },
  { multi: 2,  reqLevel: 5 },
  { multi: 3,  reqLevel: 7 },
  { multi: 4,  reqLevel: 9 },
  { multi: 5,  reqLevel: 11 },
  { multi: 8,  reqLevel: 13 },
  { multi: 10, reqLevel: 15 },
  { multi: 15, reqLevel: 17 },
  { multi: 20, reqLevel: 20 },
];

export function isAutoCrateUnlocked(crateLevel = 1) {
  return Math.max(1, Math.floor(crateLevel || 1)) >= AUTO_CRATE_UNLOCK_LEVEL;
}

export function getMaxCrateMultiForLevel(crateLevel = 1) {
  const lv = Math.max(1, Math.floor(crateLevel || 1));
  let best = 0;
  for (const tier of CRATE_MULTI_UNLOCKS) {
    if (lv >= tier.reqLevel) best = tier.multi;
  }
  return best;
}

export function getNextCrateMultiUnlock(crateLevel = 1) {
  const lv = Math.max(1, Math.floor(crateLevel || 1));
  return CRATE_MULTI_UNLOCKS.find((t) => t.reqLevel > lv) || null;
}

export function sanitizeAutoCrateMulti(multi, crateLevel = 1) {
  const lv = Math.max(1, Math.floor(crateLevel || 1));
  if (!isAutoCrateUnlocked(lv)) return 1;
  const raw = Math.max(1, Math.floor(multi || 1));
  let chosen = 1;
  for (const tier of CRATE_MULTI_UNLOCKS) {
    if (lv >= tier.reqLevel && tier.multi <= raw) {
      chosen = tier.multi;
    }
  }
  return chosen;
}

export function formatDuration(totalSec) {
  const s = Math.max(0, Math.ceil(totalSec));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (d > 0) return `${d}g ${String(h).padStart(2, '0')}sa`;
  if (h > 0) return `${h}sa ${String(m).padStart(2, '0')}dk`;
  if (m > 0) return `${m}dk ${String(rem).padStart(2, '0')}sn`;
  return `${rem}sn`;
}

export const RARITY_UNLOCK_CRATE_LEVEL = {
  common: 1,
  uncommon: 2,
  rare: 3,
  epic: 5,
  legendary: 7,
  mythic: 9,
  ancient: 11,
  chaos: 13,
  cosmic: 15,
};

export const CRATE_OVERFLOW_COST = 3;

export function getMaxWeaponOverflowGold(rarityId, wave = 1) {
  const tier = RARITIES[rarityId]?.tier || 1;
  return roundNiceCost(tier * 30 * getWaveRewardScale(wave));
}

// Deterministic Bulk Copy Drops so lower rarities never starve at high Crate Levels
export function getCrateCopyYield(crateLevel = 1, rarity = 'common') {
  const lv = Math.max(1, Math.min(MAX_CRATE_LEVEL, Math.floor(crateLevel || 1)));
  if (rarity === 'common') {
    if (lv >= 18) return 8;
    if (lv >= 15) return 6;
    if (lv >= 12) return 4;
    if (lv >= 9) return 3;
    if (lv >= 6) return 2;
    return 1;
  }
  if (rarity === 'uncommon') {
    if (lv >= 18) return 6;
    if (lv >= 15) return 4;
    if (lv >= 12) return 3;
    if (lv >= 8) return 2;
    return 1;
  }
  if (rarity === 'rare') {
    if (lv >= 18) return 4;
    if (lv >= 15) return 3;
    if (lv >= 11) return 2;
    return 1;
  }
  if (rarity === 'epic') {
    if (lv >= 18) return 3;
    if (lv >= 14) return 2;
    return 1;
  }
  if (rarity === 'legendary') {
    return lv >= 17 ? 2 : 1;
  }
  return 1;
}

// Explicit 20-level probability table (every row sums to 100.0% exactly)
const CRATE_ODDS_TABLE = {
  1:  { common: 100 },
  2:  { common: 72,   uncommon: 28 },
  3:  { common: 56,   uncommon: 32,   rare: 12 },
  4:  { common: 46,   uncommon: 34,   rare: 20 },
  5:  { common: 38,   uncommon: 32,   rare: 24,   epic: 6 },
  6:  { common: 32,   uncommon: 30,   rare: 26,   epic: 12 },
  7:  { common: 26,   uncommon: 27,   rare: 26,   epic: 17,   legendary: 4 },
  8:  { common: 21,   uncommon: 24,   rare: 26,   epic: 20,   legendary: 9 },
  9:  { common: 16.5, uncommon: 21,   rare: 24.5, epic: 22,   legendary: 13,   mythic: 3 },
  10: { common: 13,   uncommon: 18,   rare: 23,   epic: 23,   legendary: 16,   mythic: 7 },
  11: { common: 10.5, uncommon: 15,   rare: 21,   epic: 23,   legendary: 18,   mythic: 10,   ancient: 2.5 },
  12: { common: 8.5,  uncommon: 13,   rare: 19,   epic: 22.5, legendary: 19.5, mythic: 12,   ancient: 5.5 },
  13: { common: 8.0,  uncommon: 11.5, rare: 17,   epic: 21,   legendary: 19.5, mythic: 13,   ancient: 8,    chaos: 2 },
  14: { common: 7.5,  uncommon: 10.5, rare: 15.5, epic: 19.5, legendary: 19.5, mythic: 14,   ancient: 9.5,  chaos: 4 },
  15: { common: 7.0,  uncommon: 9.5,  rare: 14.0, epic: 18.0, legendary: 19.0, mythic: 15.0, ancient: 11.0, chaos: 5.5,  cosmic: 1.0 },
  16: { common: 6.8,  uncommon: 9.0,  rare: 13.2, epic: 16.8, legendary: 18.5, mythic: 15.5, ancient: 12.0, chaos: 6.7,  cosmic: 1.5 },
  17: { common: 6.6,  uncommon: 8.6,  rare: 12.4, epic: 15.6, legendary: 18.0, mythic: 16.0, ancient: 12.8, chaos: 7.9,  cosmic: 2.1 },
  18: { common: 6.5,  uncommon: 8.4,  rare: 11.7, epic: 14.5, legendary: 17.4, mythic: 16.3, ancient: 13.5, chaos: 9.0,  cosmic: 2.7 },
  19: { common: 6.5,  uncommon: 8.2,  rare: 11.1, epic: 13.5, legendary: 16.7, mythic: 16.5, ancient: 14.0, chaos: 10.2, cosmic: 3.3 },
  20: { common: 6.5,  uncommon: 8.0,  rare: 10.5, epic: 12.5, legendary: 16.0, mythic: 16.5, ancient: 14.5, chaos: 11.5, cosmic: 4.0 },
};

export function getCrateWeightsForLevel(level, fundedStage = 0) {
  const lv = Math.max(1, Math.min(MAX_CRATE_LEVEL, Math.floor(level || 1)));
  const baseRow = CRATE_ODDS_TABLE[lv] || CRATE_ODDS_TABLE[1];
  const out = {};
  for (const rId of RARITY_ORDER) {
    out[rId] = baseRow[rId] || 0;
  }

  const stage = Math.max(0, Math.floor(fundedStage || 0));
  const step = CRATE_UPGRADE_STEPS[lv];
  if (stage > 0 && lv < MAX_CRATE_LEVEL && step && (step.stages || 1) > 1) {
    const nextRow = CRATE_ODDS_TABLE[lv + 1] || baseRow;
    const clampedStage = Math.min(stage, step.stages - 1);
    const t = (clampedStage / step.stages) * 0.65;
    let sum = 0;
    for (const rId of RARITY_ORDER) {
      if (out[rId] > 0) {
        const target = nextRow[rId] || 0;
        out[rId] = Math.max(0.1, out[rId] + (target - out[rId]) * t);
        sum += out[rId];
      }
    }
    if (sum > 0) {
      for (const rId of RARITY_ORDER) {
        if (out[rId] > 0) out[rId] = (out[rId] / sum) * 100;
      }
    }
  }
  return out;
}

export function getCratePercentages(level, fundedStage = 0) {
  const weights = getCrateWeightsForLevel(level, fundedStage);
  const total = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const out = {};
  for (const rId of RARITY_ORDER) {
    out[rId] = Math.round(((weights[rId] || 0) / total) * 1000) / 10;
  }
  return out;
}

export function rollWeaponByWeights(weights, slots = null) {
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
  if (pool.length > 1 && Array.isArray(slots)) {
    const slotById = Object.fromEntries(slots.map((s) => [s.weaponId, s]));
    const locked = pool.filter((w) => !slotById[w.id]?.unlocked || (slotById[w.id]?.level || 0) < 1);
    const unlocked = pool.filter((w) => slotById[w.id]?.unlocked && (slotById[w.id]?.level || 0) >= 1);
    if (locked.length > 0 && unlocked.length > 0) {
      const targetPool = Math.random() < 0.70 ? locked : unlocked;
      return targetPool[Math.floor(Math.random() * targetPool.length)];
    }
  }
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

export const BOSS_HUNT_DAILY_ATTEMPTS = 2;
export const BOSS_HUNT_DURATION_SEC = 60;
export const BOSS_HUNT_SWEEP_POWER_RATIO = 1.25;

export const BOSS_HUNT_BOSSES = [
  {
    id: 'bone_lord',
    name: 'Kemik Lordu',
    subtitle: 'Kemik Çukuru Muhafızı',
    biomeId: 'bone',
    enemyTypeId: 'boss_bone',
    portrait: './assets/units/arcade_rigs/boss_bone_portrait.png?v=1',
    accent: '#7fffe0',
    unlockWave: 70,
    maxStage: 10,
    baseBoneReward: 25,
    boneRewardStep: 5,
    durationSec: BOSS_HUNT_DURATION_SEC,
    description: 'Yerden kırılabilir dikenli kemik sütunları yükseltir. 60 sn içinde devir!',
  },
];

export const BOSS_HUNT_BOSSES_BY_ID = Object.fromEntries(BOSS_HUNT_BOSSES.map((b) => [b.id, b]));

export function getLocalDateKey(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMsUntilLocalMidnight(now = new Date()) {
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
  return Math.max(0, next.getTime() - now.getTime());
}

export function syncBossHuntDailyReset(state, now = new Date()) {
  if (!state || typeof state !== 'object') return false;
  const todayKey = getLocalDateKey(now);
  let changed = false;
  if (!state.bossHunt || typeof state.bossHunt !== 'object') {
    state.bossHunt = { dateKey: todayKey, attemptsUsed: 0, bosses: {} };
    changed = true;
  }
  if (!state.bossHunt.bosses || typeof state.bossHunt.bosses !== 'object') {
    state.bossHunt.bosses = {};
    changed = true;
  }
  for (const b of BOSS_HUNT_BOSSES) {
    const entry = state.bossHunt.bosses[b.id];
    if (!entry || typeof entry !== 'object') {
      state.bossHunt.bosses[b.id] = { maxClearedStage: 0 };
      changed = true;
    } else {
      const clamped = Number.isFinite(entry.maxClearedStage)
        ? Math.max(0, Math.min(b.maxStage, Math.floor(entry.maxClearedStage)))
        : 0;
      if (clamped !== entry.maxClearedStage) {
        entry.maxClearedStage = clamped;
        changed = true;
      }
    }
  }
  if (state.bossHunt.dateKey !== todayKey) {
    state.bossHunt.dateKey = todayKey;
    state.bossHunt.attemptsUsed = 0;
    changed = true;
  } else {
    const clampedUsed = Number.isFinite(state.bossHunt.attemptsUsed)
      ? Math.max(0, Math.min(BOSS_HUNT_DAILY_ATTEMPTS, Math.floor(state.bossHunt.attemptsUsed)))
      : 0;
    if (clampedUsed !== state.bossHunt.attemptsUsed) {
      state.bossHunt.attemptsUsed = clampedUsed;
      changed = true;
    }
  }
  return changed;
}

export function getBossHuntStageConfig(bossId = 'bone_lord', stage = 1) {
  const boss = BOSS_HUNT_BOSSES_BY_ID[bossId] || BOSS_HUNT_BOSSES[0];
  const s = Math.max(1, Math.min(boss.maxStage, Math.floor(stage || 1)));
  const rewardBones = boss.baseBoneReward + (s - 1) * boss.boneRewardStep;
  const anchorWave = boss.unlockWave + (s - 1) * 8;
  const recommendedDps = Math.max(100, Math.round(getRecommendedWaveDps(anchorWave) * 1.05));
  const bossHp = Math.max(5000, Math.round(recommendedDps * 36));
  const bossDamage = Math.round(26 + s * 5);
  return {
    boss,
    stage: s,
    anchorWave,
    rewardBones,
    recommendedDps,
    bossHp,
    bossDamage,
    durationSec: boss.durationSec || BOSS_HUNT_DURATION_SEC,
  };
}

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
  bones: 8,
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

// Piecewise damped exponential scaling:
// - D.1–90: untouched early/mid curve (earlyBase^(w-1))
// - D.91–150: damped to 1.045^ per wave
// - D.151+: softly damped to 1.028^ per wave to avoid mathematical hard-walls against capped upgrades
function getDampedExpFactor(wave, earlyBase, midBase = 1.045, lateBase = 1.028) {
  const w = Math.max(1, Math.floor(wave));
  if (w <= 90) return Math.pow(earlyBase, w - 1);
  const at90 = Math.pow(earlyBase, 89);
  if (w <= 150) return at90 * Math.pow(midBase, w - 90);
  return at90 * Math.pow(midBase, 60) * Math.pow(lateBase, w - 150);
}

export function getWaveNormalScale(wave = 1) {
  const w = Math.max(1, Math.floor(wave));
  return 1 + (w - 1) * 0.42 + (getDampedExpFactor(w, 1.078, 1.045, 1.028) - 1);
}

export function getWaveBossScale(wave = 1) {
  const w = Math.max(1, Math.floor(wave));
  return 1 + (w - 1) * 0.55 + (getDampedExpFactor(w, 1.084, 1.045, 1.028) - 1);
}

export function getTacticalWaveMix(wave = 1) {
  const w = Math.max(1, Math.floor(wave || 1));
  if (w < 25) {
    return { swarm_pod: 0, acid_spitter: 0, banner_bearer: 0, totalShare: 0 };
  }
  if (w >= 91) {
    return { swarm_pod: 0.07, acid_spitter: 0.07, banner_bearer: 0.06, totalShare: 0.20 };
  }
  const swarm_pod = w >= 55 ? 0.06 : 0.08;
  const acid_spitter = w >= 71 ? 0.07 : (w >= 51 ? 0.06 : 0);
  const banner_bearer = w >= 61 ? 0.05 : 0;
  return {
    swarm_pod,
    acid_spitter,
    banner_bearer,
    totalShare: swarm_pod + acid_spitter + banner_bearer,
  };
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
  const travel = getWaveTravelMetrics(w);
  const { regInfo, stageDifficultyMult, avgBaseHp, avgTravelSec, fastTravelSec } = travel;
  const normalScale = getWaveNormalScale(w) * stageDifficultyMult;
  const bossScale = getWaveBossScale(w);
  const count = 6 + Math.min(34, Math.floor(w * 2.3));

  const totalNormalHp = count * avgBaseHp * normalScale;
  const spawnDur = count * Math.max(0.28, 1.0 - w * 0.035);

  // Calibrated clear window matched to headless combat boundary (avgTravel + barricade soak)
  const effNormalWindow = spawnDur + 1.15 * avgTravelSec + 0.15 * fastTravelSec;
  const normalReq = Math.max(10, Math.round(totalNormalHp / effNormalWindow));

  if (w % 10 === 0) {
    const bossDef = ENEMY_TYPES[regInfo.bossTypeId] || ENEMY_TYPES.boss;
    const cycleMult = regInfo.cycle > 1 ? 1 + (regInfo.cycle - 1) * 0.12 : 1;
    const roleMult = regInfo.isRegionLord ? 1.0 : 0.86;
    const bossHp = (bossDef?.hp || 420) * bossScale * roleMult * cycleMult;
    const BOSS_PHASE_MULT = { boss: 1.12, boss_t2: 1.18, boss_bio: 1.26, boss_magma: 1.24, boss_cosmic: 1.24 };
    const basePhaseEff = BOSS_PHASE_MULT[bossDef?.id] || 1.12;
    const bossPhaseEff = regInfo.isRegionLord
      ? basePhaseEff
      : (bossDef?.id === 'boss_t2' ? 1.15 : 1 + (basePhaseEff - 1) * 0.72);
    const br = bossDef?.radius || 28;
    const walkDist = Math.max(
      120,
      (LANE_BASE_Y - Math.max(12, br * 0.72) - 4 - 68) -
      (bossDef?.id === 'boss_cosmic' ? (regInfo.isRegionLord ? 66 : 22) : 0)
    );
    const bossEffSpeed = Math.max(10, (bossDef?.speed || 15) * LANE_WALK_SPEED_SCALE * (regInfo.isRegionLord ? 1.11 : 1.0));
    const bossTravelSec = (walkDist / bossEffSpeed) + 0.30;
    const bossReq = Math.round((totalNormalHp * 0.92 + bossHp * bossPhaseEff) / (spawnDur + bossTravelSec + 10.5));
    const minBossFloor = Math.round(normalReq * (regInfo.isRegionLord ? 1.12 : 1.06));
    return Math.max(minBossFloor, bossReq);
  }
  return normalReq;
}

export function getPowerReadinessState(currentDps = 0, recommendedDps = 1) {
  const rec = Math.max(1, recommendedDps || 1);
  const ratio = Math.max(0, currentDps || 0) / rec;
  const pct = Math.round(ratio * 100);
  if (ratio >= 1.25) {
    return { ratio, pct, tier: 'good', label: 'RAHAT' };
  }
  if (ratio >= 1.00) {
    return { ratio, pct, tier: 'balanced', label: 'DENGELİ' };
  }
  if (ratio >= 0.78) {
    return { ratio, pct, tier: 'warn', label: 'RİSKLİ' };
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

export function getWeaponAttachmentState() {
  return null;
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
    hp: 60,
    armorPct: 20,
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
  swarm_pod: {
    id: 'swarm_pod',
    rigId: 'swarm_pod',
    visualScale: 1.14,
    name: 'Sürü Kapsülü',
    radius: 16,
    speed: 26,
    hp: 74,
    reward: 10,
    damage: 15,
    attackInterval: 1.15,
    color: '#f43f5e',
    shirtColor: '#3b1d38',
    tacticalRole: 'splitter',
    splitCount: 3,
    splitType: 'swarm_mite',
    splitHpRatio: 0.18,
  },
  swarm_mite: {
    id: 'swarm_mite',
    rigId: 'runner',
    visualScale: 0.66,
    name: 'Sürü Paraziti',
    radius: 7.5,
    speed: 68,
    hp: 14,
    reward: 0,
    damage: 5,
    attackInterval: 0.78,
    color: '#fb7185',
    shirtColor: '#4c1d3d',
    isSwarmMite: true,
  },
  acid_spitter: {
    id: 'acid_spitter',
    rigId: 'acid_spitter',
    visualScale: 1.04,
    name: 'Asit Tüküren',
    radius: 13,
    speed: 32,
    hp: 46,
    reward: 9,
    damage: 11,
    attackInterval: 2.15,
    color: '#a3e635',
    shirtColor: '#27272a',
    tacticalRole: 'ranged',
    rangedStopYMin: 180,
    rangedStopYMax: 215,
    acidArmorShredPct: 10,
    acidArmorDuration: 4.0,
    acidArmorMaxStacks: 2,
  },
  banner_bearer: {
    id: 'banner_bearer',
    rigId: 'banner_bearer',
    visualScale: 1.08,
    name: 'Sancaktar',
    radius: 15,
    speed: 25,
    hp: 96,
    armorPct: 15,
    reward: 13,
    damage: 18,
    attackInterval: 1.25,
    color: '#f59e0b',
    shirtColor: '#991b1b',
    tacticalRole: 'aura',
    auraRadius: 92,
    auraArmorPct: 22,
    auraSpeedPct: 0.15,
    auraBossArmorPct: 10,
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
  boss_bone: {
    id: 'boss_bone',
    name: 'Kemik Lordu',
    radius: 32,
    speed: 9.5,
    hp: 1000,
    reward: 0,
    damage: 30,
    attackInterval: 1.25,
    color: '#7fffe0',
    shirtColor: '#2c3038',
    isBoss: true,
    bossTier: 5,
    bossArchetype: 'bone',
  },
  bone_pillar: {
    id: 'bone_pillar',
    name: 'Kemik Dikeni',
    radius: 16,
    speed: 0,
    hp: 100,
    reward: 0,
    damage: 0,
    armorPct: 10,
    color: '#e4dac4',
    shirtColor: '#2c3038',
    isBoss: false,
    isObstacle: true,
    isBonePillar: true,
  },
};

export const ONBOARDING_MISSIONS = [
  { id: 'open_crates_3', title: '3 Silah Sandığı Aç', target: 3, reward: { gold: 200 }, hint: 'crate' },
  { id: 'reach_wave_3', title: "Dalga 3'e Ulaş", target: 3, reward: { bones: 2 }, hint: 'wave' },
  { id: 'crate_lv_2', title: 'Cephane Sv.2 Yap', target: 2, reward: { gold: 300 }, hint: 'crate-level' },
  { id: 'upgrade_weapon_1', title: '1 Silah Seviye Yükselt', target: 1, reward: { bones: 3 }, hint: 'arsenal' },
  { id: 'reach_wave_5', title: "Dalga 5'e Ulaş", target: 5, reward: { bones: 3 }, hint: 'wave' },
  { id: 'win_boss_1', title: '1 Dalga Bossunu Yen', target: 1, reward: { gold: 1500 }, hint: 'wave' },
  { id: 'unlock_workshop_1', title: "Atölye'de 1 Uzmanlık Aç", target: 1, reward: { bones: 5 }, hint: 'workshop' },
  { id: 'unlock_weapons_4', title: '4 Farklı Silah Aç', target: 4, reward: { gold: 2500 }, hint: 'crate' },
  { id: 'reach_wave_10', title: "Dalga 10 Bölge Lordu'nu Geç", target: 11, reward: { bones: 5 }, hint: 'wave' },
  { id: 'reach_wave_20', title: "Dalga 20'ye Ulaş", target: 20, reward: { bones: 8 }, hint: 'wave' },
];

export function formatMissionRewardLabel(reward = {}) {
  const parts = [];
  if (reward.gold) parts.push(`+${reward.gold.toLocaleString('tr-TR')} 🪙`);
  if (reward.bones) parts.push(`+${reward.bones} 🦴`);
  return parts.join(' ');
}

export function getActiveMissionState(state) {
  const mission = state?.mission || {};
  const mIndex = Math.max(0, Math.floor(mission.index || 0));
  const stats = mission.stats || {};
  const unlockedWeapons = Array.isArray(state?.slots)
    ? state.slots.filter((s) => s.unlocked && s.level >= 1).length
    : 0;
  const unlockedWorkshop = getTotalActiveWeaponSpecCount(state);

  if (mIndex < ONBOARDING_MISSIONS.length) {
    const def = ONBOARDING_MISSIONS[mIndex];
    let current = 0;
    if (def.id === 'open_crates_3') current = state?.crateOpens || 0;
    else if (def.id === 'reach_wave_3' || def.id === 'reach_wave_5' || def.id === 'reach_wave_10' || def.id === 'reach_wave_20') {
      current = Math.max(state?.wave || 1, state?.maxWave || 1);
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
    const crateTarget = 12 + Math.floor((state?.crateLevel || 1) * 2);
    id = 'rep_crates';
    title = `${crateTarget} Silah Sandığı Aç`;
    current = Math.max(0, (state?.crateOpens || 0) - (base.crateOpens || 0));
    target = crateTarget;
    reward = { gold: waveMultGold(240) };
    hint = 'crate';
  } else if (repeatSlot === 2) {
    const allMaxed = Array.isArray(state?.slots) && state.slots.length > 0
      && state.slots.every((s) => s.unlocked && (s.level || 0) >= MAX_WEAPON_LEVEL);
    if (allMaxed) {
      id = 'rep_waves_2';
      title = '6 Dalga Temizle';
      current = Math.max(0, (stats.wavesCleared || 0) - (base.wavesCleared || 0));
      target = 6;
      reward = { bones: 5, gold: waveMultGold(220) };
      hint = 'wave';
    } else {
      id = 'rep_upgrade';
      title = '1 Silah Seviye Yükselt';
      current = Math.max(0, (stats.weaponUpgrades || 0) - (base.weaponUpgrades || 0));
      target = 1;
      reward = { bones: 4, gold: waveMultGold(160) };
      hint = 'arsenal';
    }
  } else if (repeatSlot === 3) {
    id = 'rep_boss';
    title = '1 Dalga Bossunu Yen';
    current = Math.max(0, (stats.bossHuntsWon || 0) - (base.bossHuntsWon || 0));
    target = 1;
    reward = { bones: 5, gold: waveMultGold(200) };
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
  { rank: 0, title: 'Er', armyDmgPct: 0, firePowerMult: 1.00 },
  { rank: 1, title: 'Onbaşı', armyDmgPct: 4, firePowerMult: 1.22 },
  { rank: 2, title: 'Çavuş', armyDmgPct: 9, firePowerMult: 1.46 },
  { rank: 3, title: 'Üstçavuş', armyDmgPct: 15, firePowerMult: 1.72 },
  { rank: 4, title: 'Başçavuş', armyDmgPct: 22, firePowerMult: 2.00 },
  { rank: 5, title: 'Asteğmen', armyDmgPct: 30, firePowerMult: 2.32 },
  { rank: 6, title: 'Teğmen', armyDmgPct: 40, firePowerMult: 2.66 },
  { rank: 7, title: 'Üsteğmen', armyDmgPct: 51, firePowerMult: 3.04 },
  { rank: 8, title: 'Yüzbaşı', armyDmgPct: 63, firePowerMult: 3.44 },
  { rank: 9, title: 'Binbaşı', armyDmgPct: 76, firePowerMult: 3.88 },
  { rank: 10, title: 'Albay', armyDmgPct: 90, firePowerMult: 4.32 },
  { rank: 11, title: 'General', armyDmgPct: 105, firePowerMult: 4.80 },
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
    sourceLabel: '10. Dalga Bossları (%18)',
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
    sourceLabel: 'D.30+ Bölge Lordları (%35)',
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

// ============================================================================
// COMMANDER PETS / YOLDAŞ SİSTEMİ (Passive Aura + Live Animated Companion)
// ============================================================================
export const MAX_PET_LEVEL = 10;
export const PET_COLLECTION_BONUS_RATIO = 0.15;

export const PET_MOVE_MODES = [
  { id: 'companion', label: 'Komutanın Yanında' },
  { id: 'roam', label: 'Serbest Gezgin' },
];

export const PET_STAT_KEYS = [
  'armyDmgPct',
  'armyFireRatePct',
  'critChance',
  'critDmgPct',
  'goldPct',
  'bossDmgPct',
  'barricadeHpPct',
  'barricadeArmorPct',
];

export const PET_DEFS = [
  {
    id: 'k9_dog',
    name: 'K9 Taktik Köpek',
    rarity: 'common',
    roleLabel: 'Ordu Hasarı',
    desc: 'Barikatın sadık K9 yoldaşı; tüm taretlerin hasarını güçlendirir.',
    baseStats: { armyDmgPct: 6 },
    perLevel: { armyDmgPct: 2 },
    renderScale: 1.0,
  },
  {
    id: 'sentry_cat',
    name: 'Nöbetçi Kedi',
    rarity: 'common',
    roleLabel: 'Altın Kazancı',
    desc: 'Keskin gözlü gözcü; düşen altın ödüllerini artırır.',
    baseStats: { goldPct: 8 },
    perLevel: { goldPct: 3 },
    renderScale: 0.96,
  },
  {
    id: 'cargo_fox',
    name: 'Kargo Tilki',
    rarity: 'uncommon',
    roleLabel: 'Altın & Kritik',
    desc: 'Altın kesesiyle dolaşan çevik tilki; ganimet ve kritik vuruş kazandırır.',
    baseStats: { goldPct: 10, critChance: 2 },
    perLevel: { goldPct: 3, critChance: 1 },
    renderScale: 0.98,
  },
  {
    id: 'armor_turtle',
    name: 'Zırhlı Kaplumbağa',
    rarity: 'rare',
    roleLabel: 'Barikat & Zırh',
    desc: 'Çelik kabuklu savunmacı; barikat canını ve zırhını tahkim eder.',
    baseStats: { barricadeHpPct: 15, barricadeArmorPct: 4 },
    perLevel: { barricadeHpPct: 5, barricadeArmorPct: 1 },
    renderScale: 0.95,
  },
  {
    id: 'war_falcon',
    name: 'Savaş Şahini',
    rarity: 'rare',
    roleLabel: 'Kritik Uzmanı',
    desc: 'Hedef monoküllü hava gözcüsü; kritik şansını ve kritik hasarı artırır.',
    baseStats: { critChance: 4, critDmgPct: 16 },
    perLevel: { critChance: 1, critDmgPct: 4 },
    renderScale: 0.98,
  },
  {
    id: 'steel_bear',
    name: 'Çelik Ayı',
    rarity: 'epic',
    roleLabel: 'Hasar & Barikat',
    desc: 'Zırhlı yavru ayı; hem ordu ateş gücünü hem barikat direncini artırır.',
    baseStats: { armyDmgPct: 12, barricadeHpPct: 12, barricadeArmorPct: 4 },
    perLevel: { armyDmgPct: 3, barricadeHpPct: 4, barricadeArmorPct: 1 },
    renderScale: 1.08,
  },
  {
    id: 'cyber_wolf',
    name: 'Siber Kurt',
    rarity: 'legendary',
    roleLabel: 'Hız & Boss Avı',
    desc: 'Siber zırhlı avcı kurt; ateş hızı, boss hasarı ve ordu hasarını artırır.',
    baseStats: { armyFireRatePct: 8, bossDmgPct: 15, armyDmgPct: 14 },
    perLevel: { armyFireRatePct: 2, bossDmgPct: 4, armyDmgPct: 4 },
    renderScale: 1.06,
  },
  {
    id: 'cosmic_dragon',
    name: 'Kozmik Ejder',
    rarity: 'mythic',
    roleLabel: 'Mitik Çoklu Aura',
    desc: 'Yıldız tozuyla parlayan mitik yoldaş; hasar, boss hasarı, kritik ve altını birlikte coşturur.',
    baseStats: { armyDmgPct: 20, bossDmgPct: 18, critChance: 6, goldPct: 15 },
    perLevel: { armyDmgPct: 5, bossDmgPct: 5, critChance: 1, goldPct: 5 },
    renderScale: 1.12,
  },
];

export const PETS_BY_ID = Object.fromEntries(PET_DEFS.map((p) => [p.id, p]));

export const PET_EGG_TIERS = {
  standard: {
    id: 'standard',
    name: 'Standart Yumurta',
    reqWave: 50,
    goldCost: 50000,
    pityEpicEvery: 10,
    pityLegEvery: 0,
    pityMythicEvery: 0,
    weights: { common: 40, uncommon: 24, rare: 18, epic: 10, legendary: 6, mythic: 2 },
  },
  elite: {
    id: 'elite',
    name: 'Elit Yumurta',
    reqWave: 100,
    goldCost: 400000,
    pityEpicEvery: 0,
    pityLegEvery: 10,
    pityMythicEvery: 20,
    weights: { uncommon: 14, rare: 26, epic: 26, legendary: 22, mythic: 12 },
  },
};

const PET_UPGRADE_BASE_GOLD = {
  common: 15000,
  uncommon: 25000,
  rare: 40000,
  epic: 65000,
  legendary: 100000,
  mythic: 160000,
};

function createEmptyPetStats() {
  return {
    armyDmgPct: 0,
    armyFireRatePct: 0,
    critChance: 0,
    critDmgPct: 0,
    goldPct: 0,
    bossDmgPct: 0,
    barricadeHpPct: 0,
    barricadeArmorPct: 0,
  };
}

export function getPetStatsAtLevel(petDef, level = 1) {
  const out = createEmptyPetStats();
  if (!petDef) return out;
  const lv = Math.max(1, Math.min(MAX_PET_LEVEL, Math.floor(level || 1)));
  const extra = lv - 1;
  for (const k of PET_STAT_KEYS) {
    const base = petDef.baseStats?.[k] || 0;
    const perLv = petDef.perLevel?.[k] || 0;
    const val = base + perLv * extra;
    if (val > 0) out[k] = val;
  }
  return out;
}

export function getPetCollectionStats(petDef, level = 1) {
  const base = getPetStatsAtLevel(petDef, level);
  const out = createEmptyPetStats();
  for (const k of PET_STAT_KEYS) {
    if (base[k] > 0) {
      out[k] = Math.max(1, Math.round(base[k] * PET_COLLECTION_BONUS_RATIO));
    }
  }
  return out;
}

export function getPetUpgradeRequirement(petDef, currentLevel = 1) {
  if (!petDef) return null;
  const lv = Math.max(1, Math.floor(currentLevel || 1));
  if (lv >= MAX_PET_LEVEL) return null;
  const baseGold = PET_UPGRADE_BASE_GOLD[petDef.rarity] || 25000;
  return {
    copies: Math.min(12, 1 + lv),
    goldCost: roundNiceCost(baseGold * Math.pow(1.49, lv - 1)),
    nextLevel: lv + 1,
  };
}

export function formatPetStatChips(stats) {
  if (!stats) return [];
  const chips = [];
  if (stats.armyDmgPct > 0) chips.push(`+%${stats.armyDmgPct} Ordu Hasarı`);
  if (stats.armyFireRatePct > 0) chips.push(`+%${stats.armyFireRatePct} Atış Hızı`);
  if (stats.bossDmgPct > 0) chips.push(`+%${stats.bossDmgPct} Boss Hasarı`);
  if (stats.critChance > 0) chips.push(`+%${stats.critChance} Kritik`);
  if (stats.critDmgPct > 0) chips.push(`+%${stats.critDmgPct} Kritik Hasar`);
  if (stats.goldPct > 0) chips.push(`+%${stats.goldPct} Altın`);
  if (stats.barricadeHpPct > 0) chips.push(`+%${stats.barricadeHpPct} Barikat HP`);
  if (stats.barricadeArmorPct > 0) chips.push(`+%${stats.barricadeArmorPct} Barikat Zırhı`);
  return chips;
}

export function rollPetFromEgg(eggId, pityState = null, rng = Math.random) {
  const egg = PET_EGG_TIERS[eggId] || PET_EGG_TIERS.standard;
  const prevStd = Math.max(0, Math.floor(pityState?.standard || 0));
  const prevElite = Math.max(0, Math.floor(pityState?.elite || 0));
  const prevMythic = Math.max(0, Math.floor(pityState?.mythic || 0));

  const nextPity = {
    standard: prevStd,
    elite: prevElite,
    mythic: prevMythic,
  };

  let curEpicCount = egg.id === 'elite' ? prevElite + 1 : prevStd + 1;
  let curMythicCount = egg.id === 'elite' ? prevMythic + 1 : prevMythic;
  let pityTriggered = null;

  const pickByRarities = (allowedRarities, useWeights = false) => {
    const valid = allowedRarities.filter((r) => PET_DEFS.some((p) => p.rarity === r));
    if (valid.length === 0) return PET_DEFS[0];
    let chosenRarity = valid[0];
    if (useWeights) {
      let totalW = 0;
      for (const r of valid) totalW += Math.max(0, egg.weights[r] || 0);
      if (totalW > 0) {
        let roll = rng() * totalW;
        for (const r of valid) {
          roll -= Math.max(0, egg.weights[r] || 0);
          if (roll <= 0) {
            chosenRarity = r;
            break;
          }
        }
      }
    } else {
      chosenRarity = valid[Math.min(valid.length - 1, Math.floor(rng() * valid.length))];
    }
    const pool = PET_DEFS.filter((p) => p.rarity === chosenRarity);
    return pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))];
  };

  let petDef;
  if (egg.pityMythicEvery > 0 && curMythicCount >= egg.pityMythicEvery) {
    petDef = pickByRarities(['mythic'], false);
    pityTriggered = 'mythic';
  } else if (egg.pityLegEvery > 0 && curEpicCount >= egg.pityLegEvery) {
    petDef = pickByRarities(['legendary', 'mythic'], true);
    pityTriggered = 'legendary';
  } else if (egg.pityEpicEvery > 0 && curEpicCount >= egg.pityEpicEvery) {
    petDef = pickByRarities(['epic', 'legendary', 'mythic'], true);
    pityTriggered = 'epic';
  } else {
    petDef = pickByRarities(Object.keys(egg.weights), true);
  }

  const rarTier = RARITIES[petDef.rarity]?.tier || 1;
  const isEpicPlus = rarTier >= (RARITIES.epic?.tier || 4);
  const isLegPlus = rarTier >= (RARITIES.legendary?.tier || 5);
  const isMythicPlus = rarTier >= (RARITIES.mythic?.tier || 6);

  if (egg.id === 'elite') {
    nextPity.elite = isLegPlus ? 0 : curEpicCount;
    nextPity.mythic = isMythicPlus ? 0 : curMythicCount;
  } else {
    nextPity.standard = isEpicPlus ? 0 : curEpicCount;
  }

  return { petDef, nextPity, pityTriggered };
}

export function computePetBonuses(state) {
  const pets = state?.pets;
  const owned = pets?.owned && typeof pets.owned === 'object' ? pets.owned : {};
  const activeId = pets?.activeId && PETS_BY_ID[pets.activeId] && owned[pets.activeId]
    ? pets.activeId
    : null;

  const totals = createEmptyPetStats();
  const activeStats = createEmptyPetStats();
  const collectionStats = createEmptyPetStats();
  let ownedCount = 0;

  for (const petDef of PET_DEFS) {
    const entry = owned[petDef.id];
    if (!entry) continue;
    ownedCount += 1;
    const lv = Math.max(1, Math.min(MAX_PET_LEVEL, Math.floor(entry.level || 1)));
    if (petDef.id === activeId) {
      const s = getPetStatsAtLevel(petDef, lv);
      for (const k of PET_STAT_KEYS) {
        activeStats[k] += s[k];
        totals[k] += s[k];
      }
    } else {
      const s = getPetCollectionStats(petDef, lv);
      for (const k of PET_STAT_KEYS) {
        collectionStats[k] += s[k];
        totals[k] += s[k];
      }
    }
  }

  const activePet = activeId ? PETS_BY_ID[activeId] : null;
  const activeLevel = activeId
    ? Math.max(1, Math.min(MAX_PET_LEVEL, Math.floor(owned[activeId]?.level || 1)))
    : 0;

  return {
    activePet,
    activeLevel,
    ownedCount,
    totalCount: PET_DEFS.length,
    totals,
    activeStats,
    collectionStats,
  };
}

export function computeCommanderBonuses(state) {
  const cmd = state?.commander || { rank: 0, equipped: {}, owned: {} };
  const rankInfo = getCommanderRankInfo(cmd.rank || 0);

  let armyDmgPct = rankInfo.armyDmgPct;
  let armyFireRatePct = 0;
  let critChance = 0;
  let critDmgPct = 80; // Base +80% (1.8x) matching combat critDmgMult floor so every gear/pet +critDmgPct counts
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

  // Fold Commander Pet / Yoldaş passive aura (active 100% + owned collection 15%)
  const petBonuses = computePetBonuses(state);
  const pt = petBonuses.totals;
  armyDmgPct += pt.armyDmgPct;
  armyFireRatePct += pt.armyFireRatePct;
  critChance += pt.critChance;
  critDmgPct += pt.critDmgPct;
  goldPct += pt.goldPct;
  bossDmgPct += pt.bossDmgPct;
  barricadeHpPct += pt.barricadeHpPct;
  gearBarricadeArmor += pt.barricadeArmorPct;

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
    petBonuses,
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
        if (def) teamDps += getWeaponDps(def, s.level, state.workshop, state.weaponSpecs);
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
    portrait: './assets/units/arcade_rigs/walker_portrait.png?v=192',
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
    portrait: './assets/units/arcade_rigs/runner_portrait.png?v=192',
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
    portrait: './assets/units/arcade_rigs/armored_portrait.png?v=192',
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
    id: 'swarm_pod',
    category: 'unit',
    roleTag: 'TAKTİKSEL • BÖLÜNEN',
    regionId: null,
    regionLabel: 'Dalga 25+ & Kâbus',
    unlockWave: 25,
    danger: 3,
    accent: '#f43f5e',
    portrait: './assets/units/arcade_rigs/swarm_pod_portrait.png?v=1',
    speedLabel: 'Yavaş (26) → Hızlı (68)',
    traits: [
      'Öldüğünde yanlara açılarak 3 küçük ve çok hızlı Sürü Paraziti bırakır.',
      'Parazitler ekstra ödül vermez; ancak kalabalıklaşıp barikatı hızla yıpratabilir.',
    ],
    weakness: 'Alan hasarlı silahlar (RPG, Termobarik) ve delici/saçmalı taretler bölünen sürüyü tek hamlede temizler.',
    rewardBones: 2,
  },
  {
    id: 'acid_spitter',
    category: 'unit',
    roleTag: 'TAKTİKSEL • MENZİLLİ',
    regionId: null,
    regionLabel: 'Dalga 51+ & Kâbus',
    unlockWave: 51,
    danger: 4,
    accent: '#a3e635',
    portrait: './assets/units/arcade_rigs/acid_spitter_portrait.png?v=1',
    speedLabel: 'Orta (32) • Menzilli',
    traits: [
      'Yolun üst-ortasında (180–215px) durarak barikata uzaktan asit topu fırlatır.',
      'Her isabet barikat zırhını 4 sn boyunca -%10 aşındırır (en fazla 2 katman -%20).',
    ],
    weakness: 'Arka sıra kısa menzilli taretler yetişemez; uzun menzilli silahlarla veya Özel hedef önceliğiyle hemen indir.',
    rewardBones: 2,
  },
  {
    id: 'banner_bearer',
    category: 'unit',
    roleTag: 'TAKTİKSEL • AURA',
    regionId: null,
    regionLabel: 'Dalga 61+ & Kâbus',
    unlockWave: 61,
    danger: 4,
    accent: '#f59e0b',
    portrait: './assets/units/arcade_rigs/banner_bearer_portrait.png?v=1',
    speedLabel: 'Yavaş (25) • Aura',
    traits: [
      '92px yarıçapındaki zombilere +%22 Zırh ve +%15 Hız aurası verir (Boss: +%10 Zırh).',
      'Aura diğer Sancaktarları etkilemez, üst üste birikmez ve öldüğü an söner.',
    ],
    weakness: 'Kalabalık güçlenmeden Özel hedef önceliğini açıp Sancaktar’ı birincil hedef olarak kes.',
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
