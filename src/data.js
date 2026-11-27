export const RARITIES = {
  common: { id: 'common', label: 'Sıradan', color: '#94a3b8', salvage: 18 },
  rare: { id: 'rare', label: 'Nadir', color: '#38bdf8', salvage: 45 },
  epic: { id: 'epic', label: 'Epik', color: '#c084fc', salvage: 120 },
  legendary: { id: 'legendary', label: 'Efsanevi', color: '#fbbf24', salvage: 320 },
  mythic: { id: 'mythic', label: 'Mitik', color: '#fb7185', salvage: 850 },
};

export const WEAPONS = [
  {
    id: 'pistol',
    name: 'Taktik Tabanca',
    rarity: 'common',
    damage: 10,
    fireRate: 1.4,
    range: 185,
    projectileSpeed: 540,
    projectileColor: '#fde047',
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
    name: 'MP5 Hafif Makineli',
    rarity: 'common',
    damage: 7,
    fireRate: 3.6,
    range: 195,
    projectileSpeed: 600,
    projectileColor: '#fef08a',
    pellets: 1,
    spread: 0.09,
    splash: 0,
    pierce: 0,
    bodyColor: '#64748b',
    barrelLen: 17,
    barrelWidth: 5,
  },
  {
    id: 'shotgun',
    name: 'Savaş Pompalısı',
    rarity: 'rare',
    damage: 16,
    fireRate: 1.05,
    range: 165,
    projectileSpeed: 520,
    projectileColor: '#fb923c',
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
    name: 'AK-47 Taarruz',
    rarity: 'rare',
    damage: 22,
    fireRate: 3.8,
    range: 220,
    projectileSpeed: 660,
    projectileColor: '#fde047',
    pellets: 1,
    spread: 0.06,
    splash: 0,
    pierce: 0,
    bodyColor: '#b45309',
    barrelLen: 21,
    barrelWidth: 5,
  },
  {
    id: 'sniper',
    name: 'Ağır Keskin Nişancı',
    rarity: 'epic',
    damage: 145,
    fireRate: 0.8,
    range: 310,
    projectileSpeed: 980,
    projectileColor: '#38e8ff',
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
    name: 'Dörtlü RPG',
    rarity: 'epic',
    damage: 195,
    fireRate: 0.65,
    range: 270,
    projectileSpeed: 370,
    projectileColor: '#f97316',
    pellets: 1,
    spread: 0.04,
    splash: 58,
    pierce: 0,
    bodyColor: '#16a34a',
    barrelLen: 22,
    barrelWidth: 8,
  },
  {
    id: 'lmg',
    name: 'Tamburlu LMG',
    rarity: 'legendary',
    damage: 62,
    fireRate: 7.5,
    range: 255,
    projectileSpeed: 740,
    projectileColor: '#fbbf24',
    pellets: 1,
    spread: 0.1,
    splash: 0,
    pierce: 0,
    bodyColor: '#f59e0b',
    barrelLen: 24,
    barrelWidth: 7,
  },
  {
    id: 'minigun',
    name: 'Cehennem Minigun',
    rarity: 'mythic',
    damage: 115,
    fireRate: 13.0,
    range: 290,
    projectileSpeed: 840,
    projectileColor: '#fb7185',
    pellets: 1,
    spread: 0.11,
    splash: 0,
    pierce: 1,
    bodyColor: '#e11d48',
    barrelLen: 26,
    barrelWidth: 9,
  },
];

export const WEAPONS_BY_ID = Object.fromEntries(WEAPONS.map((w) => [w.id, w]));

export function getWeaponDps(weaponDef, stars = 1) {
  const starMult = 1 + (stars - 1) * 0.55;
  return Math.round(weaponDef.damage * starMult * weaponDef.fireRate * weaponDef.pellets);
}

export function getWeaponSalvageValue(weaponDef, stars = 1) {
  const rar = RARITIES[weaponDef.rarity] || RARITIES.common;
  return Math.round(rar.salvage * (1 + (stars - 1) * 0.6));
}

// Smithing Master style Crate Level (Anvil Level) progression: Lv 1 -> Lv 10
export const MAX_CRATE_LEVEL = 10;

export function getCrateWeightsForLevel(level, useKey = false) {
  if (useKey) {
    // Dungeon Key Crate: Guaranteed Epic+ with scaling Legendary/Mythic
    const bonus = Math.min(20, (level - 1) * 2.5);
    return {
      common: 0,
      rare: 0,
      epic: Math.max(25, 58 - bonus),
      legendary: 32 + bonus * 0.65,
      mythic: 10 + bonus * 0.35,
    };
  }
  const lv = Math.max(1, Math.min(MAX_CRATE_LEVEL, level));
  return {
    common: Math.max(8, 66 - (lv - 1) * 6.5),
    rare: Math.min(44, 28 + (lv - 1) * 1.8),
    epic: Math.min(34, 5 + (lv - 1) * 3.1),
    legendary: Math.min(18, 1 + Math.max(0, lv - 2) * 2.1),
    mythic: Math.min(8, Math.max(0, lv - 4) * 1.3),
  };
}

export function getMainCrateGoldCost(level, opensCount) {
  const base = 35 + (level - 1) * 25;
  return Math.round(base + opensCount * 4);
}

export function getCrateLevelUpgradeCost(currentLevel) {
  return Math.round(110 * Math.pow(1.9, currentLevel - 1));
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

export const UPGRADES = [
  {
    id: 'slots',
    name: 'Yeni Silah Slotu Aç',
    desc: 'Savunma hattına +1 yeni yerleştirme slotu ekler',
    baseCost: 60,
    costScale: 1.85,
    maxLevel: 8,
  },
  {
    id: 'speed',
    name: 'Komutan Koşu Hızı',
    desc: 'Komutanın altın, sandık toplama ve silah kurma hızını artırır',
    baseCost: 40,
    costScale: 1.55,
    maxLevel: 8,
  },
  {
    id: 'drone',
    name: 'Toplayıcı Drone',
    desc: 'Komutana ek olarak sahada uçup altın toplayan yardımcı drone',
    baseCost: 180,
    costScale: 2.2,
    maxLevel: 3,
  },
  {
    id: 'baseHp',
    name: 'Üs Zırhı',
    desc: 'Üs barikatının maksimum canını artırır ve onarır',
    baseCost: 50,
    costScale: 1.5,
    maxLevel: 10,
  },
];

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
    reward: 9,
    damage: 10,
    color: '#4ade80',
    shirtColor: '#f472b6',
  },
  runner: {
    id: 'runner',
    name: 'Hızlı Zombi',
    radius: 10,
    speed: 62,
    hp: 18,
    reward: 12,
    damage: 8,
    color: '#86efac',
    shirtColor: '#fb923c',
  },
  armored: {
    id: 'armored',
    name: 'Zırhlı Zombi',
    radius: 15,
    speed: 27,
    hp: 75,
    reward: 24,
    damage: 18,
    color: '#34d399',
    shirtColor: '#334155',
    helmet: true,
  },
  boss: {
    id: 'boss',
    name: 'Kanyon Dev Zombisi',
    radius: 25,
    speed: 19,
    hp: 420,
    reward: 130,
    damage: 45,
    color: '#22c55e',
    shirtColor: '#7f1d1d',
    isBoss: true,
  },
};
