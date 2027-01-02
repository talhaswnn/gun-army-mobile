import { COMMANDER_GEAR_SETS, computeCommanderBonuses, getActiveWeaponSpecs, getRegionProgressForWave, PET_DEFS, PETS_BY_ID, RARITIES, WEAPONS_BY_ID } from './data.js?v=191';
import { BASE_Y, getSlotPosition, ROAD_LEFT, ROAD_RIGHT, WORLD_H, WORLD_W } from './engine.js?v=193';
import { drawArcadeWeapon } from './arcadeWeapons.js?v=133';
import { ARCADE_RIG_IDS, ARCADE_RIG_SPECS, drawArcadeEnemy, getArcadeEnemyHopY } from './arcadeEnemies.js?v=190';
import { getArcadeCoreDataUrl } from './arcadeUiArt.js?v=184';
import { drawCommanderRankInsignia } from './rendererTextures.js?v=188';

export const ENEMY_ASPECT = {
  walker: 128 / 127,
  runner: 117 / 128,
  armored: 128 / 119,
  boss: 312 / 320,
  boss_t2: 266 / 320,
  boss_bio: 0.9367,
  boss_magma: 0.9802,
  boss_cosmic: 0.811,
  boss_bone: 0.9765,
};

export const TERRAIN_SHAKE_BLEED = 18;
export const BENCH_CORNER_OVERLAP = 0;

// Precomputed deterministic desert pebbles & asphalt cracks for crisp zero-flicker texture
const DESERT_ROCKS = [
  { x: 18, y: 22, r: 4, c: '#a67c46' },
  { x: 108, y: 68, r: 3, c: '#9e723d' },
  { x: 25, y: 192, r: 3.5, c: '#a67c46' },
  { x: 112, y: 318, r: 4, c: '#9e723d' },
  { x: 368, y: 36, r: 4.5, c: '#a67c46' },
  { x: 278, y: 145, r: 3, c: '#9e723d' },
  { x: 372, y: 266, r: 3.5, c: '#a67c46' },
  { x: 284, y: 334, r: 4, c: '#9e723d' },
];

export const WEAPON_DRAW_WIDTH = {
  pistol: 34,
  smg: 44,
  uzi: 43,
  shotgun: 53,
  ak47: 50,
  carbine: 52,
  sniper: 56,
  rpg: 48,
  lmg: 52,
  heavy_shotgun: 54,
  minigun: 54,
  railgun: 58,
  thermobaric: 52,
  starbreaker: 58,
};

export const BASE_WEAPON_SPRITES = [
  'pistol',
  'smg',
  'uzi',
  'shotgun',
  'ak47',
  'carbine',
  'sniper',
  'rpg',
  'lmg',
  'heavy_shotgun',
  'minigun',
  'railgun',
  'thermobaric',
  'starbreaker',
];

export const BIOME_ARCADE_PALETTES = {
  desert: {
    fallbackBg: '#ebbf71',
    ground: ['#f8d27d', '#f0be61', '#e3aa4d'],
    duneL: ['#dfa44b', '#dca046', '#d7983f'],
    duneR: ['#dfa34a', '#da9c43', '#d4953d'],
    duneDeep: ['rgba(196, 132, 44, 0.28)', 'rgba(190, 124, 40, 0.28)', 'rgba(182, 116, 34, 0.30)'],
    ripple: 'rgba(148, 92, 28, 0.11)',
    crest: 'rgba(255, 236, 174, 0.56)',
    speckDark: 'rgba(154, 96, 30, 0.14)',
    speckLight: 'rgba(255, 246, 210, 0.24)',
    roadShadow: 'rgba(116, 72, 20, 0.22)',
    road: ['#3e434b', '#4a5059', '#525862'],
    curbDust: 'rgba(224, 178, 102, 0.24)',
    curb: '#dfd8c6',
    curbHi: 'rgba(255, 252, 240, 0.35)',
    dash: '#f3ebd5',
    bag: ['#e5c68c', '#cea76a', '#a98048'],
    bagShadow: 'rgba(64, 40, 14, 0.34)',
    dock: { rim: '#f5c431', glow: 'rgba(248, 210, 125, 0.24)', shadow: 'rgba(28, 16, 6, 0.52)' },
  },
  crystal: {
    fallbackBg: '#7fb2cf',
    ground: ['#a8d3ea', '#89bad6', '#6b9dbe'],
    duneL: ['#79abc9', '#70a2c1', '#6596b6'],
    duneR: ['#78aac8', '#6da0bf', '#6293b3'],
    duneDeep: ['rgba(58, 106, 142, 0.28)', 'rgba(52, 98, 134, 0.28)', 'rgba(46, 90, 126, 0.30)'],
    ripple: 'rgba(46, 94, 132, 0.14)',
    crest: 'rgba(228, 249, 255, 0.65)',
    speckDark: 'rgba(45, 88, 124, 0.16)',
    speckLight: 'rgba(232, 250, 255, 0.34)',
    roadShadow: 'rgba(26, 56, 84, 0.26)',
    road: ['#364356', '#435369', '#4d5f78'],
    curbDust: 'rgba(176, 224, 248, 0.25)',
    curb: '#cfe7f5',
    curbHi: 'rgba(240, 252, 255, 0.5)',
    dash: '#e2f4ff',
    bag: ['#a9c2d4', '#85a1b8', '#637e96'],
    bagShadow: 'rgba(18, 38, 58, 0.38)',
    dock: { rim: '#67e8f9', glow: 'rgba(103, 232, 249, 0.26)', shadow: 'rgba(10, 22, 36, 0.56)' },
  },
  radioactive: {
    fallbackBg: '#7e864c',
    ground: ['#a6ad6b', '#8d9654', '#727b41'],
    duneL: ['#7d8649', '#757e43', '#6b743d'],
    duneR: ['#7c8548', '#737c42', '#69723b'],
    duneDeep: ['rgba(68, 76, 30, 0.30)', 'rgba(62, 70, 26, 0.30)', 'rgba(56, 64, 22, 0.32)'],
    ripple: 'rgba(62, 72, 24, 0.15)',
    crest: 'rgba(220, 242, 146, 0.45)',
    speckDark: 'rgba(48, 56, 20, 0.18)',
    speckLight: 'rgba(216, 245, 130, 0.22)',
    roadShadow: 'rgba(32, 38, 16, 0.28)',
    road: ['#343b33', '#41493f', '#4b5448'],
    curbDust: 'rgba(168, 214, 92, 0.18)',
    curb: '#c7cca8',
    curbHi: 'rgba(232, 242, 186, 0.35)',
    dash: '#e2ebb4',
    bag: ['#a7ae7c', '#878f5f', '#646c43'],
    bagShadow: 'rgba(26, 32, 14, 0.42)',
    dock: { rim: '#a3e635', glow: 'rgba(163, 230, 53, 0.24)', shadow: 'rgba(14, 20, 8, 0.56)' },
  },
  magma: {
    fallbackBg: '#2c1e1e',
    ground: ['#68483f', '#523730', '#2c1e1e'],
    duneL: ['#482f29', '#422a25', '#3a2420'],
    duneR: ['#472e28', '#402924', '#38231f'],
    duneDeep: ['rgba(26, 12, 10, 0.36)', 'rgba(22, 10, 8, 0.36)', 'rgba(18, 8, 6, 0.38)'],
    ripple: 'rgba(255, 128, 48, 0.12)',
    crest: 'rgba(255, 168, 96, 0.38)',
    speckDark: 'rgba(18, 10, 8, 0.24)',
    speckLight: 'rgba(255, 152, 76, 0.20)',
    roadShadow: 'rgba(16, 8, 6, 0.34)',
    road: ['#322b2d', '#3e3538', '#493e42'],
    curbDust: 'rgba(245, 118, 46, 0.18)',
    curb: '#9c8c88',
    curbHi: 'rgba(232, 204, 194, 0.28)',
    dash: '#f5cfa0',
    bag: ['#7c6864', '#5e4c48', '#423432'],
    bagShadow: 'rgba(14, 8, 6, 0.5)',
    dock: { rim: '#fb923c', glow: 'rgba(251, 146, 60, 0.30)', shadow: 'rgba(24, 8, 6, 0.64)' },
  },
  cosmic: {
    fallbackBg: '#141126',
    ground: ['#443a6e', '#322956', '#141126'],
    duneL: ['#342b59', '#2e2651', '#282047'],
    duneR: ['#332a57', '#2d254f', '#271f45'],
    duneDeep: ['rgba(16, 12, 34, 0.38)', 'rgba(14, 10, 30, 0.38)', 'rgba(12, 8, 28, 0.40)'],
    ripple: 'rgba(168, 130, 255, 0.14)',
    crest: 'rgba(186, 238, 255, 0.36)',
    speckDark: 'rgba(14, 10, 32, 0.24)',
    speckLight: 'rgba(196, 232, 255, 0.34)',
    roadShadow: 'rgba(10, 8, 24, 0.36)',
    road: ['#2c2d42', '#373952', '#424461'],
    curbDust: 'rgba(146, 118, 248, 0.20)',
    curb: '#9ba2c9',
    curbHi: 'rgba(208, 224, 255, 0.35)',
    dash: '#d4e2ff',
    bag: ['#6d6e8f', '#515270', '#383952'],
    bagShadow: 'rgba(10, 8, 24, 0.52)',
    dock: { rim: '#c084fc', glow: 'rgba(192, 132, 252, 0.28)', shadow: 'rgba(12, 8, 28, 0.64)' },
  },
  bone: {
    fallbackBg: '#1c2028',
    ground: ['#353a44', '#272b34', '#161920'],
    duneL: ['#282c36', '#232730', '#1e222a'],
    duneR: ['#282c36', '#232730', '#1e222a'],
    duneDeep: ['rgba(10, 12, 16, 0.42)', 'rgba(8, 10, 14, 0.42)', 'rgba(6, 8, 12, 0.46)'],
    ripple: 'rgba(127, 255, 224, 0.12)',
    crest: 'rgba(228, 218, 196, 0.32)',
    speckDark: 'rgba(10, 12, 16, 0.28)',
    speckLight: 'rgba(228, 218, 196, 0.24)',
    roadShadow: 'rgba(6, 8, 12, 0.40)',
    road: ['#2a2e36', '#333842', '#3d434f'],
    curbDust: 'rgba(228, 218, 196, 0.18)',
    curb: '#9a9386',
    curbHi: 'rgba(228, 218, 196, 0.32)',
    dash: '#cfc5b2',
    bag: ['#6c6f78', '#52555f', '#393c44'],
    bagShadow: 'rgba(6, 8, 12, 0.54)',
    dock: { rim: '#7fffe0', glow: 'rgba(127, 255, 224, 0.24)', shadow: 'rgba(8, 14, 18, 0.64)' },
  },
};

const PAD_RARITY_PALETTES = {
  common:    { top: '#b0b8c5', mid: '#86909e', bot: '#606875', bolt: '#e2e8f0', glow: 'rgba(156, 163, 175, 0.36)' },
  uncommon:  { top: '#6fe87b', mid: '#3eb951', bot: '#288239', bolt: '#bbf7d0', glow: 'rgba(74, 222, 128, 0.42)' },
  rare:      { top: '#58b8ff', mid: '#2c82db', bot: '#1b589c', bolt: '#bae6fd', glow: 'rgba(56, 189, 248, 0.46)' },
  epic:      { top: '#c98aff', mid: '#924ed9', bot: '#6329a1', bolt: '#f3e8ff', glow: 'rgba(192, 132, 252, 0.48)' },
  legendary: { top: '#ffe263', mid: '#e8a21e', bot: '#a8690a', bolt: '#fef9c3', glow: 'rgba(251, 191, 36, 0.54)' },
  mythic:    { top: '#ff8298', mid: '#d93f5d', bot: '#991e3a', bolt: '#ffe4e6', glow: 'rgba(251, 113, 133, 0.54)' },
  ancient:   { top: '#ffa95c', mid: '#e06b22', bot: '#9c400d', bolt: '#ffedd5', glow: 'rgba(251, 146, 60, 0.54)' },
  chaos:     { top: '#f08cff', mid: '#be3ad6', bot: '#7d1b96', bolt: '#fae8ff', glow: 'rgba(232, 121, 249, 0.56)' },
  cosmic:    { top: '#5af0da', mid: '#14b3a0', bot: '#0c786e', bolt: '#ccfbf1', glow: 'rgba(45, 212, 191, 0.58)' },
};

export function getSlotEvoTier(level = 1) {
  const lv = Math.max(1, Math.floor(level || 1));
  if (lv >= 15) return 4;
  if (lv >= 10) return 3;
  if (lv >= 5) return 2;
  return 1;
}

export class LegacyCanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas || null;
    this.ctx = canvas ? canvas.getContext('2d') : null;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.theme = 'arcade';
    this.biomeId = 'desert';
    this.previewBiomeId = null;

    // Preload realistic 2D weapon sprites
    this.weaponSprites = {};
    for (const id of BASE_WEAPON_SPRITES) {
      const img = new Image();
      img.src = `./assets/weapons/${id}.png`;
      this.weaponSprites[id] = img;
    }

    // Preload 2D unit & prop sprites
    this.unitSprites = {};
    for (const id of ['drone', 'boss_chest']) {
      const img = new Image();
      img.src = `./assets/units/${id}.png?v=67`;
      this.unitSprites[id] = img;
    }

    // Preload articulated Arcade Vektör rig atlases
    this.arcadeRigSprites = {};
    for (const id of ARCADE_RIG_IDS) {
      const img = new Image();
      img.src = `./assets/units/arcade_rigs/${id}_rig.png?v=192`;
      this.arcadeRigSprites[id] = img;
    }

    // Preload base fortification & turret mount sprites
    this.baseSprites = {};
    for (const id of ['mount_active', 'mount_empty', 'mount_locked', 'sandbag']) {
      const img = new Image();
      if (id === 'sandbag') {
        img.onload = () => {
          this.terrainCacheDirty = true;
        };
      }
      img.src = `./assets/base/${id}.png`;
      this.baseSprites[id] = img;
    }

    // Preload Arcade Core crystal sprite
    this.coreSprite = new Image();
    this.coreSprite.src = './assets/ui/icon_core.png?v=67';
    this.arcadeCoreSprite = new Image();
    this.arcadeCoreSprite.src = getArcadeCoreDataUrl();

    // Preload multi-angle Commander Pet sprites (portrait / front / side / back)
    this.petSprites = {};
    for (const pet of PET_DEFS) {
      const bucket = {};
      for (const angle of ['portrait', 'front', 'side', 'back']) {
        const img = new Image();
        img.src = `./assets/pets/${pet.id}_${angle}.png?v=1`;
        bucket[angle] = img;
      }
      this.petSprites[pet.id] = bucket;
    }

    // Preload high-detail illustrated biome maps
    this.biomeSprites = {};
    for (const id of ['desert', 'crystal', 'radioactive', 'magma', 'cosmic', 'bone']) {
      const img = new Image();
      img.onload = () => {
        this.terrainCacheDirty = true;
      };
      img.src = `./assets/biomes/${id}.webp?v=188`;
      this.biomeSprites[id] = img;
    }

    // Offscreen cache for locked weapon silhouettes & static terrain
    this.lockedWeaponSilhouettes = {};
    this.terrainCache = null;
    this.terrainCacheBleed = TERRAIN_SHAKE_BLEED;
    this.terrainCacheDirty = true;
    this._sortedEnemies = [];
    this._glowSprites = new Map();
    this._projGradCache = new Map();
    this._slotGradCache = new Map();
    this._slotSpriteCache = new Map();
  }

  _getGlowSprite(key, stops) {
    let c = this._glowSprites.get(key);
    if (c) return c;
    c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const gctx = c.getContext('2d');
    if (!gctx) return null;
    const g = gctx.createRadialGradient(32, 32, 2, 32, 32, 32);
    for (const [offset, color] of stops) {
      g.addColorStop(offset, color);
    }
    gctx.fillStyle = g;
    gctx.fillRect(0, 0, 64, 64);
    this._glowSprites.set(key, c);
    return c;
  }

  _getProjWakeGrad(ctx, key, x0, x1, stops) {
    let g = this._projGradCache.get(key);
    if (g) return g;
    g = ctx.createLinearGradient(x0, 0, x1, 0);
    for (const [offset, color] of stops) {
      g.addColorStop(offset, color);
    }
    this._projGradCache.set(key, g);
    return g;
  }

  _getSlotPadGrad(ctx, key, half, stops) {
    const cacheKey = `${key}|${half}`;
    let g = this._slotGradCache.get(cacheKey);
    if (g) return g;
    g = ctx.createLinearGradient(0, -half, 0, half);
    for (const [offset, color] of stops) {
      g.addColorStop(offset, color);
    }
    this._slotGradCache.set(cacheKey, g);
    return g;
  }

  _getArcadeSlotSprite(rarityId = 'common', evoTier = 1, unlocked = true) {
    const rarKey = PAD_RARITY_PALETTES[rarityId] ? rarityId : 'common';
    const tier = unlocked ? Math.max(1, Math.min(4, Math.floor(evoTier || 1))) : 0;
    const key = unlocked ? `${rarKey}|t${tier}` : 'locked';
    const cached = this._slotSpriteCache.get(key);
    if (cached) return cached;

    const c = document.createElement('canvas');
    c.width = 144;
    c.height = 144;
    const gctx = c.getContext('2d');
    if (!gctx) return null;

    gctx.save();
    gctx.scale(2, 2);
    gctx.translate(36, 36);

    const size = 56;
    const half = size / 2;

    if (!unlocked) {
      // Chunky dark drop shadow
      gctx.fillStyle = '#0e1116';
      gctx.beginPath();
      gctx.roundRect(-half, -half + 4.2, size, size, 9);
      gctx.fill();

      // Slate steel chamfer frame
      const fg = gctx.createLinearGradient(0, -half, 0, half);
      fg.addColorStop(0, '#7d8694');
      fg.addColorStop(0.55, '#5e6673');
      fg.addColorStop(1, '#454c57');
      gctx.fillStyle = fg;
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 2.8;
      gctx.beginPath();
      gctx.roundRect(-half, -half, size, size, 9);
      gctx.fill();
      gctx.stroke();

      // Top & bottom hazard stripe recesses
      const drawHazardStrip = (sy) => {
        gctx.save();
        gctx.beginPath();
        gctx.roundRect(-half + 10, sy, size - 20, 4.2, 1.5);
        gctx.clip();
        gctx.fillStyle = '#f5c431';
        gctx.fillRect(-half + 10, sy, size - 20, 4.2);
        gctx.fillStyle = '#181c24';
        for (let sx = -half + 6; sx < half; sx += 7) {
          gctx.beginPath();
          gctx.moveTo(sx, sy + 4.2);
          gctx.lineTo(sx + 3.2, sy);
          gctx.lineTo(sx + 6.4, sy);
          gctx.lineTo(sx + 3.2, sy + 4.2);
          gctx.closePath();
          gctx.fill();
        }
        gctx.restore();
      };
      drawHazardStrip(-half + 2.6);
      drawHazardStrip(half - 6.8);

      // Inner riveted steel hatch plate
      const innerHalf = half - 8;
      gctx.fillStyle = '#4e5664';
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 1.9;
      gctx.beginPath();
      gctx.roundRect(-innerHalf, -innerHalf, innerHalf * 2, innerHalf * 2, 5.5);
      gctx.fill();
      gctx.stroke();

      // 4 dark corner rivets on hatch
      const rv = half - 11.5;
      gctx.fillStyle = '#8b94a3';
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 1.1;
      for (const [rx, ry] of [[-rv, -rv], [rv, -rv], [-rv, rv], [rv, rv]]) {
        gctx.beginPath();
        gctx.arc(rx, ry, 2.0, 0, Math.PI * 2);
        gctx.fill();
        gctx.stroke();
      }

      // Centered crisp metallic padlock icon
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 4.2;
      gctx.beginPath();
      gctx.arc(0, -3.5, 4.8, Math.PI, 0);
      gctx.stroke();
      gctx.strokeStyle = '#cbd5e1';
      gctx.lineWidth = 2.0;
      gctx.beginPath();
      gctx.arc(0, -3.5, 4.8, Math.PI, 0);
      gctx.stroke();

      const lg = gctx.createLinearGradient(0, -3, 0, 8);
      lg.addColorStop(0, '#dbe2ec');
      lg.addColorStop(1, '#94a3b8');
      gctx.fillStyle = lg;
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 1.9;
      gctx.beginPath();
      gctx.roundRect(-6.8, -2.5, 13.6, 10.5, 2.4);
      gctx.fill();
      gctx.stroke();

      gctx.fillStyle = '#0e1116';
      gctx.beginPath();
      gctx.arc(0, 2.2, 1.7, 0, Math.PI * 2);
      gctx.fill();
      gctx.fillRect(-0.85, 2.5, 1.7, 3.0);

      gctx.restore();
      this._slotSpriteCache.set(key, c);
      return c;
    }

    const pal = PAD_RARITY_PALETTES[rarKey];

    // 1. Thick black comic drop shadow
    gctx.fillStyle = '#0e1116';
    gctx.beginPath();
    gctx.roundRect(-half, -half + 4.2, size, size, 9);
    gctx.fill();

    // 2. Tier 2+ outer riveted clamp ears & Tier 3+ hydraulic side stabilizers (drawn under main rim bezel)
    if (tier >= 2) {
      const clampFill = tier >= 4 ? '#f5b92a' : tier === 3 ? '#d4a13e' : '#7b8494';
      gctx.fillStyle = clampFill;
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 2.0;
      const clampH = tier >= 3 ? 18 : 13;
      for (const sx of [-half - 3.2, half - 1.8]) {
        gctx.beginPath();
        gctx.roundRect(sx, -clampH / 2, 5.0, clampH, 2.2);
        gctx.fill();
        gctx.stroke();
      }
      if (tier >= 3) {
        gctx.fillStyle = tier >= 4 ? '#fef08a' : '#94a3b8';
        for (const [bx, by] of [[-half - 1.5, -5.2], [-half - 1.5, 5.2], [half + 1.5, -5.2], [half + 1.5, 5.2]]) {
          gctx.beginPath();
          gctx.arc(bx, by, 1.3, 0, Math.PI * 2);
          gctx.fill();
        }
      }
    }

    // 3. Konsept 1: Chamfered Rarity-Colored Outer Rim
    const rimGrad = gctx.createLinearGradient(0, -half, 0, half);
    rimGrad.addColorStop(0, pal.top);
    rimGrad.addColorStop(0.58, pal.mid);
    rimGrad.addColorStop(1, pal.bot);
    gctx.fillStyle = rimGrad;
    gctx.strokeStyle = '#0e1116';
    gctx.lineWidth = 2.8;
    gctx.beginPath();
    gctx.roundRect(-half, -half, size, size, 9);
    gctx.fill();
    gctx.stroke();

    // Specular bevel sheen along top edge
    gctx.fillStyle = 'rgba(255, 255, 240, 0.30)';
    gctx.beginPath();
    gctx.roundRect(-half + 4, -half + 2.8, size - 8, 4.4, 2.2);
    gctx.fill();

    // Tier 3-4 diagonal armored corner reinforcement caps
    if (tier >= 3) {
      gctx.fillStyle = tier >= 4 ? '#f59e0b' : '#475569';
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 1.4;
      const cap = 7.5;
      for (const [cxSign, cySign] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        gctx.beginPath();
        gctx.roundRect(
          cxSign < 0 ? -half - 0.6 : half - cap + 0.6,
          cySign < 0 ? -half - 0.6 : half - cap + 0.6,
          cap,
          cap,
          2.2
        );
        gctx.fill();
        gctx.stroke();
      }
    }

    // 4. Konsept 3: Recessed Gunmetal Steel Inner Deck (darkens & fortifies cleanly with Evo Tier 1 -> 4)
    const deckColors = tier === 4
      ? ['#242638', '#151624']
      : tier === 3
        ? ['#323949', '#212633']
        : tier === 2
          ? ['#3f4857', '#2b323e']
          : ['#4c5564', '#37404e'];
    const deckHalf = half - 6.2;
    const deckGrad = gctx.createLinearGradient(0, -deckHalf, 0, deckHalf);
    deckGrad.addColorStop(0, deckColors[0]);
    deckGrad.addColorStop(1, deckColors[1]);
    gctx.fillStyle = deckGrad;
    gctx.strokeStyle = '#0e1116';
    gctx.lineWidth = 1.9;
    gctx.beginPath();
    gctx.roundRect(-deckHalf, -deckHalf, deckHalf * 2, deckHalf * 2, 5.5);
    gctx.fill();
    gctx.stroke();

    // 5. Geared Rotary Turret Ring & Level-Evolving Inner Core
    if (tier >= 2) {
      const toothCount = 8;
      const gearOuterR = 17.6;
      const gearFill = tier === 4 ? '#f5b92a' : tier === 3 ? '#6b7588' : '#586170';
      gctx.fillStyle = gearFill;
      gctx.strokeStyle = '#0e1116';
      gctx.lineWidth = 1.6;
      for (let t = 0; t < toothCount; t++) {
        gctx.save();
        gctx.rotate((Math.PI * 2 * t) / toothCount + Math.PI / 8);
        gctx.beginPath();
        gctx.roundRect(-2.6, -gearOuterR, 5.2, 4.5, 1.2);
        gctx.fill();
        gctx.stroke();
        gctx.restore();
      }
    }

    // Main circular swivel ring
    const ringR = tier >= 2 ? 14.5 : 13.5;
    gctx.fillStyle = tier === 4 ? '#1e2030' : '#282f3b';
    gctx.strokeStyle = '#0e1116';
    gctx.lineWidth = 2.0;
    gctx.beginPath();
    gctx.arc(0, 0, ringR, 0, Math.PI * 2);
    gctx.fill();
    gctx.stroke();

    // Concentric mechanical / energy accent ring (Subtle steel T1 -> metallic T2 -> rarity glow T3 -> radiant core T4)
    if (tier === 1) {
      gctx.strokeStyle = '#647082';
      gctx.lineWidth = 1.5;
      gctx.beginPath();
      gctx.arc(0, 0, 10.2, 0, Math.PI * 2);
      gctx.stroke();
    } else if (tier === 2) {
      gctx.strokeStyle = '#8b96a8';
      gctx.lineWidth = 2.0;
      gctx.beginPath();
      gctx.arc(0, 0, 10.6, 0, Math.PI * 2);
      gctx.stroke();
    } else if (tier === 3) {
      gctx.strokeStyle = pal.top;
      gctx.lineWidth = 2.2;
      gctx.beginPath();
      gctx.arc(0, 0, 10.8, 0, Math.PI * 2);
      gctx.stroke();
    } else {
      const cg = gctx.createRadialGradient(0, 0, 2, 0, 0, 13.5);
      cg.addColorStop(0, pal.glow);
      cg.addColorStop(0.72, 'rgba(0,0,0,0)');
      gctx.fillStyle = cg;
      gctx.beginPath();
      gctx.arc(0, 0, 13.5, 0, Math.PI * 2);
      gctx.fill();

      gctx.strokeStyle = '#fde047';
      gctx.lineWidth = 1.8;
      gctx.beginPath();
      gctx.arc(0, 0, 12.2, 0, Math.PI * 2);
      gctx.stroke();

      gctx.strokeStyle = pal.top;
      gctx.lineWidth = 2.3;
      gctx.beginPath();
      gctx.arc(0, 0, 9.2, 0, Math.PI * 2);
      gctx.stroke();
    }

    // 6. Four glowing rarity-tinted corner bolts
    const rv = half - 3.8;
    gctx.fillStyle = pal.bolt;
    gctx.strokeStyle = '#0e1116';
    gctx.lineWidth = 1.25;
    for (const [rx, ry] of [[-rv, -rv], [rv, -rv], [-rv, rv], [rv, rv]]) {
      gctx.beginPath();
      gctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
      gctx.fill();
      gctx.stroke();
    }

    gctx.restore();
    this._slotSpriteCache.set(key, c);
    return c;
  }

  waitForCoreAssets(timeoutMs = 1800) {
    const imgs = [
      ...Object.values(this.baseSprites),
      ...Object.values(this.weaponSprites),
      ...Object.values(this.arcadeRigSprites),
      ...Object.values(this.unitSprites),
      ...Object.values(this.biomeSprites),
      this.arcadeCoreSprite,
    ];
    const pending = imgs.map((img) => {
      if (img.complete && img.naturalWidth > 0) {
        return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise((resolve) => {
        const done = () => {
          img.removeEventListener('load', done);
          img.removeEventListener('error', done);
          if (typeof img.decode === 'function') {
            img.decode().catch(() => {}).finally(resolve);
          } else {
            resolve();
          }
        };
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    });
    const timer = new Promise((resolve) => setTimeout(resolve, timeoutMs));
    return Promise.race([Promise.all(pending), timer]);
  }

  getLockedWeaponSilhouette(id, sprite) {
    if (!sprite || !sprite.complete || sprite.naturalWidth <= 0) return null;
    if (this.lockedWeaponSilhouettes[id]) return this.lockedWeaponSilhouettes[id];
    const off = document.createElement('canvas');
    off.width = sprite.naturalWidth;
    off.height = sprite.naturalHeight;
    const octx = off.getContext('2d');
    if (!octx) return null;
    octx.drawImage(sprite, 0, 0);
    octx.globalCompositeOperation = 'source-in';
    octx.fillStyle = 'rgba(10, 14, 22, 0.50)';
    octx.fillRect(0, 0, off.width, off.height);
    this.lockedWeaponSilhouettes[id] = off;
    return off;
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const benchEl = typeof document !== 'undefined' ? document.querySelector('.crate-station') : null;
    const rawMarginTop = benchEl ? parseFloat(getComputedStyle(benchEl).marginTop) : NaN;
    const benchOverlap = Number.isFinite(rawMarginTop) && rawMarginTop < 0
      ? Math.max(0, Math.min(80, Math.round(-rawMarginTop)))
      : BENCH_CORNER_OVERLAP;
    const usableH = Math.max(120, rect.height - benchOverlap);
    const sx = rect.width / WORLD_W;
    const sy = usableH / WORLD_H;
    this.scale = Math.min(sx, sy);
    this.offsetX = (rect.width - WORLD_W * this.scale) / 2;
    // Anchor bottom barricade cleanly above the 2.5D workbench top lip
    this.offsetY = usableH - WORLD_H * this.scale;
    this.dpr = dpr;
    this.viewW = rect.width;
    this.viewH = rect.height;
    this.terrainCacheDirty = true;
  }

  clientToWorld(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    return {
      x: (lx - this.offsetX) / this.scale,
      y: (ly - this.offsetY) / this.scale,
    };
  }

  worldToClient(wx, wy) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left + this.offsetX + wx * this.scale,
      y: rect.top + this.offsetY + wy * this.scale,
    };
  }

  setBiome(biomeId) {
    const next = BIOME_ARCADE_PALETTES[biomeId] ? biomeId : 'desert';
    const pal = BIOME_ARCADE_PALETTES[next];
    if (pal && this._appliedBiomeBg !== pal.ground[2]) {
      this._appliedBiomeBg = pal.ground[2];
      document.documentElement.style.setProperty('--arcade-biome-bg', pal.ground[2]);
    }
    if (pal?.dock && this._appliedDockBiome !== next) {
      this._appliedDockBiome = next;
      document.documentElement.dataset.biome = next;
      document.documentElement.style.setProperty('--biome-rim-tint', pal.dock.rim);
      document.documentElement.style.setProperty('--biome-ambient-glow', pal.dock.glow);
      document.documentElement.style.setProperty('--biome-dock-shadow', pal.dock.shadow);
    }
    if (this._appliedDesktopImg !== next) {
      this._appliedDesktopImg = next;
      document.documentElement.style.setProperty(
        '--desktop-biome-img',
        `url('./assets/biomes/${next}.webp?v=188')`
      );
    }
    if (this.biomeId === next) return;
    this.biomeId = next;
    this.terrainCacheDirty = true;
  }

  ensureTerrainCache() {
    if (!this.terrainCacheDirty) return;
    if (this.canvas && (this.canvas.width <= 0 || this.canvas.height <= 0)) return;
    if (!this.viewW || !this.viewH) return;
    if (!this.terrainCache) {
      this.terrainCache = document.createElement('canvas');
    }
    const bleed = TERRAIN_SHAKE_BLEED;
    const cacheW = Math.max(1, Math.ceil((this.viewW + bleed * 2) * this.dpr));
    const cacheH = Math.max(1, Math.ceil((this.viewH + bleed * 2) * this.dpr));
    if (this.terrainCache.width !== cacheW || this.terrainCache.height !== cacheH) {
      this.terrainCache.width = cacheW;
      this.terrainCache.height = cacheH;
    }
    const cctx = this.terrainCache.getContext('2d');
    if (!cctx) return;

    cctx.save();
    cctx.setTransform(1, 0, 0, 1, 0, 0);
    cctx.clearRect(0, 0, cacheW, cacheH);
    cctx.scale(this.dpr, this.dpr);

    const pal = BIOME_ARCADE_PALETTES[this.biomeId] || BIOME_ARCADE_PALETTES.desert;
    cctx.fillStyle = pal.fallbackBg;
    cctx.fillRect(0, 0, this.viewW + bleed * 2, this.viewH + bleed * 2);

    cctx.translate(this.offsetX + bleed, this.offsetY + bleed);
    cctx.scale(this.scale, this.scale);
    this.drawTerrain(cctx, bleed);
    cctx.restore();

    this.terrainCacheBleed = bleed;
    this.terrainCacheDirty = false;
  }

  render(engine) {
    if (!this.viewW || !this.viewH) {
      this.resize();
    }
    const activeBiome = engine.bossHunt?.biomeId || this.previewBiomeId || getRegionProgressForWave(engine.state?.wave || 1).region.id;
    this.setBiome(activeBiome);
    this.ensureTerrainCache();
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    const allowShake = engine.state?.screenShakeEnabled !== false;
    const activeShake = allowShake ? engine.screenShake : 0;
    const bleed = this.terrainCacheBleed || TERRAIN_SHAKE_BLEED;
    const shakeX = activeShake > 0
      ? Math.max(-bleed, Math.min(bleed, (Math.random() - 0.5) * activeShake))
      : 0;
    const shakeY = activeShake > 0
      ? Math.max(-bleed, Math.min(bleed, (Math.random() - 0.5) * activeShake))
      : 0;
    const fallbackBg = (BIOME_ARCADE_PALETTES[this.biomeId] || BIOME_ARCADE_PALETTES.desert).fallbackBg;

    if (this.terrainCache && !this.terrainCacheDirty) {
      ctx.drawImage(this.terrainCache, shakeX - bleed, shakeY - bleed, this.viewW + bleed * 2, this.viewH + bleed * 2);
      ctx.translate(this.offsetX + shakeX, this.offsetY + shakeY);
      ctx.scale(this.scale, this.scale);
      this.drawBarricadeShield(ctx, engine);
    } else {
      ctx.fillStyle = fallbackBg;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.translate(this.offsetX + shakeX, this.offsetY + shakeY);
      ctx.scale(this.scale, this.scale);
      this.drawTerrain(ctx, TERRAIN_SHAKE_BLEED);
      this.drawBarricadeShield(ctx, engine);
    }

    if (!engine.state?.lowFxMode) {
      this.drawCraters(ctx, engine);
      this.drawSplats(ctx, engine);
    }
    this.drawSlots(ctx, engine);
    this.drawShockwaves(ctx, engine);
    this.drawDrops(ctx, engine);
    this.drawEnemies(ctx, engine);
    this.drawWeapons(ctx, engine);
    if (engine.pet && engine.pet.y < engine.commander.y) {
      this.drawPet(ctx, engine);
      this.drawCommander(ctx, engine);
    } else {
      this.drawCommander(ctx, engine);
      this.drawPet(ctx, engine);
    }
    this.drawDrones(ctx, engine);
    this.drawProjectiles(ctx, engine);
    this.drawLightningArcs(ctx, engine);
    this.drawParticles(ctx, engine);
    this.drawPetFx(ctx, engine);
    this.drawFloatingTexts(ctx, engine);
    this.drawComboBanner(ctx, engine);
    this.drawBossEntranceOverlay(ctx, engine);

    ctx.restore();
  }

  drawBarricadeShield(ctx, engine) {
    if (!engine) return;
    const maxHp = Math.max(1, engine.barricadeMaxHp || 100);
    const hp = Math.max(0, engine.barricadeHp ?? maxHp);
    const hpPct = Math.max(0, Math.min(1, hp / maxHp));
    const hitFlash = engine.barricadeHitFlash || 0;
    const lowFx = engine.state?.lowFxMode;

    if (hpPct >= 0.70 && hitFlash <= 0 && !(hpPct < 0.30 && hp > 0) && !(engine.barricadeAcidStacks > 0)) return;

    const barW = ROAD_RIGHT - ROAD_LEFT + 38;
    const barH = 25;

    ctx.save();
    ctx.translate(WORLD_W / 2, BASE_Y + 3);
    ctx.rotate(-0.048);

    // Critical <30% danger pulse glow behind & around the hazard plank
    if (hpPct < 0.30 && hp > 0) {
      const pulse = 0.45 + 0.55 * Math.sin(engine.time * 10);
      if (!lowFx) {
        ctx.fillStyle = `rgba(239, 68, 68, ${(0.16 + pulse * 0.22).toFixed(3)})`;
        ctx.beginPath();
        ctx.roundRect(-barW / 2 - 8, -barH / 2 - 8, barW + 16, barH + 16, 10);
        ctx.fill();
      }
      ctx.strokeStyle = `rgba(248, 113, 113, ${(0.55 + pulse * 0.42).toFixed(3)})`;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-barW / 2 - 2, -barH / 2 - 2, barW + 4, barH + 4, 6);
      ctx.stroke();
    }

    // Comic impact cracks when damaged (<70%, extra fractures <35%)
    if (hpPct < 0.70) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#0d0f14';
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-48, -11);
      ctx.lineTo(-42, -2);
      ctx.lineTo(-46, 5);
      ctx.lineTo(-39, 11);
      ctx.moveTo(-42, -2);
      ctx.lineTo(-31, 2);

      ctx.moveTo(42, -11);
      ctx.lineTo(35, -1);
      ctx.lineTo(40, 6);
      ctx.lineTo(32, 11);
      if (hpPct < 0.35) {
        ctx.moveTo(-6, -12);
        ctx.lineTo(2, -3);
        ctx.lineTo(-3, 5);
        ctx.lineTo(5, 12);
        ctx.moveTo(2, -3);
        ctx.lineTo(13, 1);
        ctx.moveTo(-76, -8);
        ctx.lineTo(-71, 3);
        ctx.lineTo(-75, 10);
        ctx.moveTo(74, -9);
        ctx.lineTo(68, 2);
        ctx.lineTo(73, 11);
      }
      ctx.stroke();
    }

    // Crisp hit flash overlay along the plank when struck
    if (hitFlash > 0) {
      ctx.fillStyle = `rgba(255, 240, 190, ${(Math.min(1, hitFlash) * 0.56).toFixed(3)})`;
      ctx.beginPath();
      ctx.roundRect(-barW / 2, -barH / 2, barW, barH, 5);
      ctx.fill();
    }

    ctx.restore();

    // Subtle bottom red vignette band when critical (<30%)
    if (hpPct < 0.30 && hp > 0 && !lowFx) {
      const vigA = (0.10 + 0.10 * Math.sin(engine.time * 10)).toFixed(3);
      ctx.fillStyle = `rgba(220, 38, 38, ${vigA})`;
      ctx.fillRect(ROAD_LEFT, BASE_Y - 38, ROAD_RIGHT - ROAD_LEFT, 48);
    }

    if (engine.barricadeAcidStacks > 0) {
      const stacks = Math.min(2, engine.barricadeAcidStacks);
      const pulse = 0.55 + 0.45 * Math.sin(engine.time * 8);
      const acidA = Math.min(0.92, (0.45 + stacks * 0.20) * (0.78 + pulse * 0.22));
      ctx.save();
      ctx.translate(WORLD_W / 2, BASE_Y + 3);
      ctx.rotate(-0.048);
      ctx.strokeStyle = `rgba(163, 230, 53, ${acidA.toFixed(3)})`;
      ctx.lineWidth = 2.2 + stacks * 0.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-barW / 2 + 4, -barH / 2 + 1);
      ctx.lineTo(barW / 2 - 4, -barH / 2 + 1);
      ctx.stroke();
      ctx.fillStyle = `rgba(217, 249, 157, ${acidA.toFixed(3)})`;
      const dropCount = 2 + stacks;
      for (let d = 0; d < dropCount; d++) {
        const lx = -barW * 0.36 + (barW * 0.72 * d) / Math.max(1, dropCount - 1) + Math.sin(engine.time * 3 + d * 2.1) * 4;
        const ly = -barH / 2 + 2 + ((engine.time * 10 + d * 5) % 8);
        ctx.beginPath();
        ctx.arc(lx, ly, 1.9 + (d % 2) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  drawTerrain(ctx, bleedPx = 0) {
    this.drawTerrainArcade(ctx, bleedPx);
  }

  drawOrganicCrack(ctx, x0, y0, baseAngle, segs, len, startW, color, seed = 1) {
    let s = seed * 9301 + 49297;
    const rand = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const drawBranch = (bx, by, ang, steps, stepLen, w, depth) => {
      let cx = bx;
      let cy = by;
      let curA = ang;
      ctx.strokeStyle = color;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 0; i < steps; i++) {
        curA += (rand() - 0.5) * 0.85;
        const sl = stepLen * (0.65 + rand() * 0.7);
        const nx = cx + Math.cos(curA) * sl;
        const ny = cy + Math.sin(curA) * sl;
        ctx.lineWidth = Math.max(0.65, w * (1 - i / (steps + 1.5)));
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        if (depth > 0 && i >= 1 && i < steps - 1 && rand() < 0.62) {
          const bSign = rand() < 0.5 ? -1 : 1;
          drawBranch(nx, ny, curA + bSign * (0.45 + rand() * 0.55), Math.max(2, steps - i - 1), stepLen * 0.72, w * 0.62, depth - 1);
        }
        cx = nx;
        cy = ny;
      }
    };
    drawBranch(x0, y0, baseAngle, segs, len, startW, 1);
  }

  drawBiomePropsArcade(ctx, biome) {
    const drawCrystalCluster = (cx, cy, scale = 1, flip = 1, variant = 'ice') => {
      const isCosmic = variant === 'cosmic';
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(flip * scale, scale);
      // Soft crystal glow & ground shadow
      ctx.fillStyle = isCosmic ? 'rgba(192, 132, 252, 0.28)' : 'rgba(56, 224, 255, 0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 6, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      const shards = isCosmic
        ? [
            { pts: [[-10, 5], [-14, -7], [-7, -14], [-3, 4]], c1: '#a855f7', c2: '#f0abfc' },
            { pts: [[4, 5], [7, -11], [13, -5], [9, 5]], c1: '#7e22ce', c2: '#c084fc' },
            { pts: [[-4, 6], [-5, -15], [1, -21], [5, -12], [4, 6]], c1: '#9333ea', c2: '#f5d0fe' },
          ]
        : [
            { pts: [[-10, 5], [-14, -7], [-7, -14], [-3, 4]], c1: '#38bdf8', c2: '#7ef9ff' },
            { pts: [[4, 5], [7, -11], [13, -5], [9, 5]], c1: '#0284c7', c2: '#38bdf8' },
            { pts: [[-4, 6], [-5, -15], [1, -21], [5, -12], [4, 6]], c1: '#0ea5e9', c2: '#befaff' },
          ];
      for (const s of shards) {
        ctx.fillStyle = s.c1;
        ctx.strokeStyle = '#0e1116';
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        s.pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Bright left crystal facet
        ctx.fillStyle = s.c2;
        ctx.beginPath();
        ctx.moveTo(s.pts[0][0], s.pts[0][1]);
        ctx.lineTo(s.pts[1][0], s.pts[1][1]);
        ctx.lineTo(s.pts[2][0], s.pts[2][1]);
        ctx.lineTo((s.pts[0][0] + s.pts[3][0]) * 0.5, s.pts[0][1] - 1);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    };

    const drawToxicPool = (cx, cy, rx = 14, ry = 8, rot = 0.2) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      // Mud rim
      ctx.fillStyle = '#3b421e';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx + 2.5, ry + 2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Glowing toxic core
      const tg = ctx.createRadialGradient(-2, -1, 1, 0, 0, rx);
      tg.addColorStop(0, '#d9f99d');
      tg.addColorStop(0.55, '#84cc16');
      tg.addColorStop(1, '#4d7c0f');
      ctx.fillStyle = tg;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      // Bubbles
      ctx.fillStyle = '#ecfccb';
      ctx.strokeStyle = '#1a2e05';
      ctx.lineWidth = 1.1;
      for (const [bx, by, br] of [[-4, -1, 2.2], [4.5, 1.5, 1.8], [1, -3, 1.4]]) {
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawHazmatDrum = (cx, cy, rot = -0.35) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(18, 22, 10, 0.38)';
      ctx.beginPath();
      ctx.roundRect(-8, -4.5, 17, 11, 3);
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-8, -6, 16, 10.5, 2.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#14171c';
      ctx.fillRect(-3.5, -5.5, 7, 9.5);
      ctx.fillStyle = '#a3e635';
      ctx.beginPath();
      ctx.arc(0, -0.8, 2.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawLavaFissure = (cx, cy, scale = 1, flip = 1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(flip * scale, scale);
      // Warm ember glow halo
      const hg = ctx.createRadialGradient(0, 0, 2, 0, 0, 19);
      hg.addColorStop(0, 'rgba(255, 140, 36, 0.45)');
      hg.addColorStop(1, 'rgba(255, 80, 16, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 19, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Jagged volcanic crack pool
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-12, 2);
      ctx.lineTo(-6, -6);
      ctx.lineTo(3, -7);
      ctx.lineTo(13, -1);
      ctx.lineTo(8, 6);
      ctx.lineTo(-4, 7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Molten orange-white core
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(0, 0, 7.5, 3.6, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(-1, -0.4, 3.8, 1.7, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawObsidianRock = (cx, cy, scale = 1) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#291f1e';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-9, 4);
      ctx.lineTo(-6, -6);
      ctx.lineTo(3, -8);
      ctx.lineTo(9, 1);
      ctx.lineTo(4, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#573c36';
      ctx.beginPath();
      ctx.moveTo(-5, -5);
      ctx.lineTo(2, -6.5);
      ctx.lineTo(0, -1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawVoidRift = (cx, cy, scale = 1, rot = 0.25) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.scale(scale, scale);
      const vg = ctx.createRadialGradient(0, 0, 1, 0, 0, 18);
      vg.addColorStop(0, 'rgba(192, 132, 252, 0.55)');
      vg.addColorStop(0.55, 'rgba(126, 34, 206, 0.26)');
      vg.addColorStop(1, 'rgba(45, 212, 191, 0)');
      ctx.fillStyle = vg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#7e22ce';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-13, 0);
      ctx.lineTo(-4, -5);
      ctx.lineTo(4, -4);
      ctx.lineTo(13, 0);
      ctx.lineTo(5, 5);
      ctx.lineTo(-5, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f5d0fe';
      ctx.beginPath();
      ctx.ellipse(0, 0, 6.8, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#2dd4bf';
      ctx.fillRect(-10, -7, 2.2, 2.2);
      ctx.fillRect(8, 4.5, 2.2, 2.2);
      ctx.restore();
    };

    if (biome === 'crystal') {
      drawCrystalCluster(22, 142, 0.88, 1);
      drawCrystalCluster(22, 358, 0.82, -1);
      drawCrystalCluster(368, 214, 0.86, -1);
      drawCrystalCluster(368, 358, 0.82, 1);
    } else if (biome === 'radioactive') {
      drawToxicPool(22, 142, 10.5, 5.8, 0.2);
      drawHazmatDrum(22, 358, -0.28);
      drawToxicPool(368, 214, 10.5, 5.8, -0.18);
      drawToxicPool(368, 358, 11, 6, 0.14);
    } else if (biome === 'magma') {
      drawLavaFissure(22, 142, 0.84, 1);
      drawObsidianRock(22, 358, 0.94);
      drawObsidianRock(368, 214, 0.9);
      drawLavaFissure(368, 358, 0.86, -1);
    } else if (biome === 'cosmic') {
      drawVoidRift(22, 142, 0.88, 0.22);
      drawCrystalCluster(22, 358, 0.78, 1, 'cosmic');
      drawVoidRift(368, 214, 0.86, -0.2);
      drawVoidRift(368, 358, 0.88, 0.18);
    }
  }

  drawTerrainArcade(ctx, bleedPx = 0) {
    const biome = BIOME_ARCADE_PALETTES[this.biomeId] ? this.biomeId : 'desert';
    const pal = BIOME_ARCADE_PALETTES[biome];
    const biomeImg = this.biomeSprites?.[biome];
    const hasBiomeArt = Boolean(biomeImg && biomeImg.complete && biomeImg.naturalWidth > 0);

    if (hasBiomeArt) {
      const sc = this.scale || 1;
      const worldBleed = bleedPx / sc;
      const viewLeft = Math.min(0, -this.offsetX / sc) - worldBleed;
      const viewRight = Math.max(WORLD_W, (this.viewW - this.offsetX) / sc) + worldBleed;
      const viewTop = Math.min(0, -this.offsetY / sc) - worldBleed;
      const viewBottom = Math.max(WORLD_H, (this.viewH - this.offsetY) / sc) + worldBleed;
      const artLeft = Math.max(-72, viewLeft);
      const artRight = Math.min(WORLD_W + 72, viewRight);
      const artTop = Math.max(-80, viewTop);
      const sy = Math.max(0, 160 + artTop * 2);
      const sh = Math.max(1, biomeImg.naturalHeight - sy);
      const drawH = WORLD_H - artTop;
      const totalSpanH = Math.max(drawH, viewBottom - artTop);

      const prevSmooth = ctx.imageSmoothingEnabled;
      const prevQual = ctx.imageSmoothingQuality;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';

      if (viewLeft < artLeft || viewRight > artRight) {
        // Ultra-short/wide viewports (e.g. mobile address bar or embedded preview):
        // Fill extra side space with rich atmospheric darkened biome texture instead of flat solid bars
        ctx.fillStyle = '#0d121a';
        ctx.fillRect(-520, -500, WORLD_W + 1040, WORLD_H + 960);

        const spanW = (viewRight - viewLeft) + 4;
        const coverH = Math.max(totalSpanH + 4, spanW * (1112 / 780));
        const coverY = viewTop + (totalSpanH - coverH) * 0.5;
        ctx.save();
        ctx.globalAlpha = 0.55;
        ctx.drawImage(biomeImg, 120, 160, 780, 1112, viewLeft - 2, coverY, spanW, coverH);
        ctx.restore();

        // Dark framing edge gradients flanking the main battleground plate
        const fadeL = ctx.createLinearGradient(artLeft - 42, 0, artLeft, 0);
        fadeL.addColorStop(0, 'rgba(9, 13, 20, 0.72)');
        fadeL.addColorStop(1, 'rgba(9, 13, 20, 0.36)');
        ctx.fillStyle = fadeL;
        ctx.fillRect(viewLeft - 2, viewTop - 2, artLeft - viewLeft + 2, viewBottom - viewTop + 4);

        const fadeR = ctx.createLinearGradient(artRight, 0, artRight + 42, 0);
        fadeR.addColorStop(0, 'rgba(9, 13, 20, 0.36)');
        fadeR.addColorStop(1, 'rgba(9, 13, 20, 0.72)');
        ctx.fillStyle = fadeR;
        ctx.fillRect(artRight, viewTop - 2, viewRight - artRight + 2, viewBottom - viewTop + 4);
      } else {
        ctx.fillStyle = pal.fallbackBg;
        ctx.fillRect(-520, -500, WORLD_W + 1040, WORLD_H + 960);
      }

      // Expand left & right shoulders cleanly to frame edge (zero mirror artifacts!), keeping road fixed to lane
      const leftW = ROAD_LEFT - artLeft + 0.6;
      const rightW = artRight - ROAD_RIGHT + 0.6;
      const roadW = ROAD_RIGHT - ROAD_LEFT;
      ctx.drawImage(biomeImg, 120, sy, 232, sh, artLeft, artTop, leftW, drawH);
      ctx.drawImage(biomeImg, 668, sy, 232, sh, ROAD_RIGHT - 0.6, artTop, rightW, drawH);
      ctx.drawImage(biomeImg, 352, sy, 316, sh, ROAD_LEFT, artTop, roadW, drawH);

      // Seamless vertically-mirrored top bleed if viewport overscan extends above artTop
      if (viewTop < artTop) {
        const topExtraH = artTop - viewTop + 1;
        const srcTopH = Math.min(48, Math.max(8, Math.round(topExtraH * 2)));
        ctx.save();
        ctx.translate(0, artTop);
        ctx.scale(1, -1);
        ctx.drawImage(biomeImg, 120, sy, 232, srcTopH, artLeft, -0.5, leftW, topExtraH);
        ctx.drawImage(biomeImg, 668, sy, 232, srcTopH, ROAD_RIGHT - 0.6, -0.5, rightW, topExtraH);
        ctx.drawImage(biomeImg, 352, sy, 316, srcTopH, ROAD_LEFT, -0.5, roadW, topExtraH);
        ctx.restore();
      }

      // Seamless vertically-mirrored bottom bleed so screen shake & angled 2.5D bench never expose flat fallback color
      if (viewBottom > WORLD_H) {
        const botExtraH = viewBottom - WORLD_H + 1;
        const srcBotH = Math.min(200, Math.max(8, Math.round(botExtraH * 2)));
        const srcBotY = Math.max(0, biomeImg.naturalHeight - srcBotH);
        ctx.save();
        ctx.translate(0, WORLD_H + botExtraH);
        ctx.scale(1, -1);
        ctx.drawImage(biomeImg, 120, srcBotY, 232, srcBotH, artLeft, 0, leftW, botExtraH + 0.6);
        ctx.drawImage(biomeImg, 668, srcBotY, 232, srcBotH, ROAD_RIGHT - 0.6, 0, rightW, botExtraH + 0.6);
        ctx.drawImage(biomeImg, 352, srcBotY, 316, srcBotH, ROAD_LEFT, 0, roadW, botExtraH + 0.6);
        ctx.restore();
      }

      if (viewLeft < artLeft || viewRight > artRight) {
        ctx.fillStyle = '#0e1116';
        ctx.fillRect(artLeft - 1.5, viewTop - 2, 2.5, viewBottom - viewTop + 4);
        ctx.fillRect(artRight - 1, viewTop - 2, 2.5, viewBottom - viewTop + 4);
      }
      ctx.imageSmoothingEnabled = prevSmooth;
      if (prevQual) ctx.imageSmoothingQuality = prevQual;
    } else {
      // Seeded deterministic PRNG for zero-flicker comic terrain & asphalt realism
      let seed = 246813;
      const rnd = () => {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
      };

      // 1. Biome-matched ground base gradient (extends seamlessly across wide desktop flanks)
      const desertGrad = ctx.createLinearGradient(0, -160, 0, WORLD_H + 40);
      desertGrad.addColorStop(0, pal.ground[0]);
      desertGrad.addColorStop(0.5, pal.ground[1]);
      desertGrad.addColorStop(1, pal.ground[2]);
      ctx.fillStyle = desertGrad;
      ctx.fillRect(-520, -500, WORLD_W + 1040, WORLD_H + 960);

    // 2. Organic, asymmetric wind-sculpted crescent dunes / terrain shelves
    const drawCrescentDune = (drawOuterPath, drawCrestCurve, shadowCol, deepCol, rippleCenter) => {
      ctx.save();
      drawOuterPath();
      ctx.fillStyle = shadowCol;
      ctx.fill();

      ctx.save();
      ctx.clip();
      ctx.translate(0, 12);
      drawOuterPath();
      ctx.fillStyle = deepCol;
      ctx.fill();
      ctx.translate(0, -12);

      ctx.strokeStyle = pal.ripple;
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      for (let r = 0; r < 3; r++) {
        const rx = rippleCenter[0] + (r - 1) * 14;
        const ry = rippleCenter[1] + r * 11;
        ctx.beginPath();
        ctx.moveTo(rx - 20, ry + 4);
        ctx.quadraticCurveTo(rx, ry - 4, rx + 22, ry + 3);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = pal.crest;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      drawCrestCurve();
      ctx.stroke();
      ctx.restore();
    };

    // LEFT FLANK: 3 organic terrain waves
    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(-220, 22);
        ctx.bezierCurveTo(-90, 8, 8, 30, 62, 74);
        ctx.bezierCurveTo(22, 72, -32, 92, -220, 108);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(-140, 18);
        ctx.bezierCurveTo(-48, 16, 18, 36, 60, 73);
      },
      pal.duneL[0], pal.duneDeep[0], [16, 56]
    );

    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(-220, 186);
        ctx.bezierCurveTo(-110, 166, -12, 212, 84, 248);
        ctx.bezierCurveTo(44, 276, -8, 294, -220, 316);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(-120, 188);
        ctx.bezierCurveTo(-28, 194, 34, 224, 82, 248);
      },
      pal.duneL[1], pal.duneDeep[1], [28, 246]
    );

    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(-220, 412);
        ctx.bezierCurveTo(-96, 400, -6, 368, 72, 392);
        ctx.bezierCurveTo(92, 434, 36, 466, -220, 494);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(-110, 404);
        ctx.bezierCurveTo(-24, 386, 28, 376, 70, 392);
      },
      pal.duneL[2], pal.duneDeep[2], [22, 422]
    );

    // RIGHT FLANK: 3 organic terrain waves
    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(610, 74);
        ctx.bezierCurveTo(486, 68, 382, 92, 304, 136);
        ctx.bezierCurveTo(368, 152, 456, 178, 610, 174);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(510, 78);
        ctx.bezierCurveTo(426, 82, 354, 104, 306, 135);
      },
      pal.duneR[0], pal.duneDeep[0], [366, 134]
    );

    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(610, 232);
        ctx.bezierCurveTo(494, 214, 398, 248, 324, 282);
        ctx.bezierCurveTo(372, 314, 464, 326, 610, 336);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(520, 228);
        ctx.bezierCurveTo(438, 232, 374, 256, 326, 281);
      },
      pal.duneR[1], pal.duneDeep[1], [374, 282]
    );

    drawCrescentDune(
      () => {
        ctx.beginPath();
        ctx.moveTo(610, 396);
        ctx.bezierCurveTo(490, 378, 388, 412, 312, 454);
        ctx.bezierCurveTo(364, 492, 470, 504, 610, 514);
        ctx.closePath();
      },
      () => {
        ctx.beginPath();
        ctx.moveTo(515, 394);
        ctx.bezierCurveTo(432, 398, 362, 422, 314, 453);
      },
      pal.duneR[2], pal.duneDeep[2], [368, 452]
    );

    // 3. Delicate micro-grain / astral star speckles
    for (let i = 0; i < 320; i++) {
      const sx = -180 + rnd() * (WORLD_W + 360);
      const sy = -40 + rnd() * (WORLD_H + 60);
      if (sx > ROAD_LEFT - 10 && sx < ROAD_RIGHT + 10) continue;
      ctx.fillStyle = rnd() > 0.45 ? pal.speckDark : pal.speckLight;
      ctx.fillRect(sx, sy, 1.4, 1.4);
    }

    // 4 & 5. Desert pebbles + twin blast scorch OR handcrafted Biome Props
    if (biome === 'desert') {
      const drawOrganicPebbleCluster = (cx, cy, flip = 1) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(flip, 1);
        ctx.fillStyle = 'rgba(138, 86, 26, 0.24)';
        ctx.beginPath();
        ctx.ellipse(2, 3.2, 10.5, 4.2, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#cf9e60';
        ctx.strokeStyle = '#4c3318';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(-1.5, 0, 6.2, 4.1, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e6c288';
        ctx.beginPath();
        ctx.ellipse(-2.8, -1.2, 3.2, 1.5, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c49256';
        ctx.beginPath();
        ctx.ellipse(6.5, 1.8, 3.4, 2.3, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      };
      drawOrganicPebbleCluster(18, 148, 1);
      drawOrganicPebbleCluster(20, 356, -1);
      drawOrganicPebbleCluster(370, 178, -1);

      ctx.save();
      ctx.translate(364, 294);
      ctx.rotate(-0.56);
      const scorchGrad1 = ctx.createRadialGradient(0, 0, 1, 0, 0, 14);
      scorchGrad1.addColorStop(0, 'rgba(34, 30, 26, 0.62)');
      scorchGrad1.addColorStop(0.55, 'rgba(56, 48, 38, 0.34)');
      scorchGrad1.addColorStop(1, 'rgba(56, 48, 38, 0)');
      ctx.fillStyle = scorchGrad1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(22, 20, 18, 0.68)';
      ctx.beginPath();
      ctx.ellipse(-2, 0, 5.2, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(5, 9);
      const scorchGrad2 = ctx.createRadialGradient(0, 0, 1, 0, 0, 10);
      scorchGrad2.addColorStop(0, 'rgba(34, 30, 26, 0.54)');
      scorchGrad2.addColorStop(0.6, 'rgba(56, 48, 38, 0.28)');
      scorchGrad2.addColorStop(1, 'rgba(56, 48, 38, 0)');
      ctx.fillStyle = scorchGrad2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 10.5, 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      this.drawBiomePropsArcade(ctx, biome);
    }

    // 6. Soft shadow embedding the raised road into terrain
    ctx.fillStyle = pal.roadShadow;
    ctx.fillRect(ROAD_LEFT - 11, -500, 6, WORLD_H + 540);
    ctx.fillRect(ROAD_RIGHT + 6, -500, 6, WORLD_H + 540);

    // 7. Crowned weathered asphalt road surface
    const roadGrad = ctx.createLinearGradient(ROAD_LEFT, 0, ROAD_RIGHT, 0);
    roadGrad.addColorStop(0, pal.road[0]);
    roadGrad.addColorStop(0.22, pal.road[1]);
    roadGrad.addColorStop(0.5, pal.road[2]);
    roadGrad.addColorStop(0.78, pal.road[1]);
    roadGrad.addColorStop(1, pal.road[0]);
    ctx.fillStyle = roadGrad;
    ctx.fillRect(ROAD_LEFT, -500, ROAD_RIGHT - ROAD_LEFT, WORLD_H + 540);

    // Dual longitudinal wheel-wear darkening bands along left & right lanes
    ctx.fillStyle = 'rgba(16, 19, 24, 0.13)';
    ctx.fillRect(ROAD_LEFT + 20, -500, 28, WORLD_H + 540);
    ctx.fillRect(ROAD_RIGHT - 48, -500, 28, WORLD_H + 540);

    // Subtle cached asphalt aggregate mineral grain
    for (let i = 0; i < 460; i++) {
      const ax = ROAD_LEFT + 4 + rnd() * (ROAD_RIGHT - ROAD_LEFT - 8);
      const ay = -40 + rnd() * (WORLD_H + 60);
      ctx.fillStyle = rnd() > 0.5 ? 'rgba(18, 21, 26, 0.14)' : 'rgba(205, 212, 222, 0.08)';
      ctx.fillRect(ax, ay, 1.3, 1.3);
    }

    // Subtle biome dust/frost feathering 4-5px inward along both curbs
    const dustL = ctx.createLinearGradient(ROAD_LEFT, 0, ROAD_LEFT + 7, 0);
    dustL.addColorStop(0, pal.curbDust);
    dustL.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = dustL;
    ctx.fillRect(ROAD_LEFT, -500, 7, WORLD_H + 540);

    const dustR = ctx.createLinearGradient(ROAD_RIGHT, 0, ROAD_RIGHT - 7, 0);
    dustR.addColorStop(0, pal.curbDust);
    dustR.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = dustR;
    ctx.fillRect(ROAD_RIGHT - 7, -500, 7, WORLD_H + 540);

    // 8. Crisp curved dual tire-tread tracks with clear ladder/chevron tread blocks (exact Reference #1!)
    const drawCurvedTireTrack = (x0, y0, cx, cy, x1, y1, laneGap) => {
      const steps = 42;
      for (const offset of [0, -laneGap]) {
        // Subtle continuous dark rubber band
        ctx.save();
        ctx.strokeStyle = 'rgba(16, 19, 24, 0.13)';
        ctx.lineWidth = 6.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0 + offset, y0);
        ctx.quadraticCurveTo(cx + offset, cy, x1 + offset, y1);
        ctx.stroke();

        // Stamped crisp perpendicular chevron/rib tread notches fading smoothly at ends
        for (let i = 2; i < steps - 1; i++) {
          const t = i / steps;
          const fade = Math.sin(t * Math.PI);
          const mt = 1 - t;
          const px = mt * mt * (x0 + offset) + 2 * mt * t * (cx + offset) + t * t * (x1 + offset);
          const py = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
          const dx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
          const dy = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
          const ang = Math.atan2(dy, dx);
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(ang);
          ctx.strokeStyle = `rgba(14, 17, 22, ${(0.29 * fade).toFixed(3)})`;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(-1, -3.1);
          ctx.lineTo(1.2, 0);
          ctx.lineTo(-1, 3.1);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }
    };
    drawCurvedTireTrack(ROAD_RIGHT - 28, -10, ROAD_RIGHT - 14, 118, ROAD_RIGHT - 32, 232, 13);
    drawCurvedTireTrack(ROAD_RIGHT - 48, 336, ROAD_RIGHT - 32, 420, ROAD_RIGHT - 22, BASE_Y - 14, 13);

    // 9. Iconic bold road shoulder curbs + slightly organic thick black comic borders
    ctx.fillStyle = pal.curb;
    ctx.fillRect(ROAD_LEFT - 6, -500, 6, WORLD_H + 540);
    ctx.fillRect(ROAD_RIGHT, -500, 6, WORLD_H + 540);
    ctx.fillStyle = pal.curbHi;
    ctx.fillRect(ROAD_LEFT - 5, -500, 1.8, WORLD_H + 540);
    ctx.fillRect(ROAD_RIGHT + 1, -500, 1.8, WORLD_H + 540);

    const drawInkBorder = (bx, lw) => {
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = lw;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let y = -480; y <= WORLD_H + 30; y += 22) {
        const j = Math.sin(y * 0.037 + bx * 0.7) * 0.75 + Math.cos(y * 0.081 + bx) * 0.3;
        if (y === -480) ctx.moveTo(bx + j, y);
        else ctx.lineTo(bx + j, y);
      }
      ctx.stroke();
    };
    drawInkBorder(ROAD_LEFT - 6, 3.0);
    drawInkBorder(ROAD_LEFT, 2.1);
    drawInkBorder(ROAD_RIGHT, 2.1);
    drawInkBorder(ROAD_RIGHT + 6, 3.0);

    // 10. Crisp painted rectangular center highway dashes (stop cleanly in front of the barricade)
    for (let dy = -480; dy < BASE_Y - 16; dy += 50) {
      ctx.fillStyle = 'rgba(14, 17, 22, 0.38)';
      ctx.beginPath();
      ctx.roundRect(WORLD_W / 2 - 3.6, dy + 1.4, 7.2, 28, 1.6);
      ctx.fill();
      ctx.fillStyle = pal.dash;
      ctx.beginPath();
      ctx.roundRect(WORLD_W / 2 - 3.6, dy, 7.2, 28, 1.6);
      ctx.fill();
    }

    // 11. 3 compact, angular, tapering comic asphalt crack clusters (thick trunks -> sharp zig-zag tips!)
    const drawAngularComicCrack = (segments) => {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'miter';
      for (const [pts, w] of segments) {
        // Subtle fractured edge highlight
        ctx.strokeStyle = 'rgba(195, 202, 214, 0.16)';
        ctx.lineWidth = Math.max(0.7, w * 0.75);
        ctx.beginPath();
        pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x + 0.8, y + 0.8) : ctx.lineTo(x + 0.8, y + 0.8)));
        ctx.stroke();
        // Bold comic ink crack
        ctx.strokeStyle = '#0e1116';
        ctx.lineWidth = w;
        ctx.beginPath();
        pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
        ctx.stroke();
      }
      ctx.restore();
    };
    // Cluster 1: Upper-left curb crack
    drawAngularComicCrack([
      [[[ROAD_LEFT, 108], [ROAD_LEFT + 8, 114], [ROAD_LEFT + 17, 113], [ROAD_LEFT + 25, 119]], 2.4],
      [[[ROAD_LEFT + 8, 114], [ROAD_LEFT + 12, 123]], 1.4],
      [[[ROAD_LEFT + 17, 113], [ROAD_LEFT + 21, 107]], 1.1],
    ]);
    // Cluster 2: Mid-right iconic multi-forked comic road crack (exact Reference #1 centerpiece!)
    drawAngularComicCrack([
      [[[ROAD_RIGHT, 224], [ROAD_RIGHT - 12, 219], [ROAD_RIGHT - 24, 211], [ROAD_RIGHT - 36, 216], [ROAD_RIGHT - 47, 208]], 2.7],
      [[[ROAD_RIGHT - 12, 219], [ROAD_RIGHT - 18, 232], [ROAD_RIGHT - 27, 239]], 1.9],
      [[[ROAD_RIGHT - 24, 211], [ROAD_RIGHT - 28, 198], [ROAD_RIGHT - 22, 191]], 1.5],
      [[[ROAD_RIGHT - 36, 216], [ROAD_RIGHT - 42, 226]], 1.2],
      [[[ROAD_RIGHT - 18, 232], [ROAD_RIGHT - 11, 240]], 1.0],
    ]);
      // Cluster 3: Lower-left curb crack
      drawAngularComicCrack([
        [[[ROAD_LEFT, 392], [ROAD_LEFT + 11, 388], [ROAD_LEFT + 23, 394], [ROAD_LEFT + 34, 389]], 2.6],
        [[[ROAD_LEFT + 11, 388], [ROAD_LEFT + 16, 377], [ROAD_LEFT + 24, 374]], 1.7],
        [[[ROAD_LEFT + 23, 394], [ROAD_LEFT + 28, 405], [ROAD_LEFT + 35, 409]], 1.4],
      ]);
    }

    // 11b. Subtle fortified Command Post floor pad behind the barricade (cached in terrainCache)
    const cpX = ROAD_LEFT + 6;
    const cpY = BASE_Y + 13;
    const cpW = (ROAD_RIGHT - 6) - cpX;
    const cpH = (WORLD_H - 5) - cpY;
    if (cpH > 12) {
      ctx.save();
      ctx.fillStyle = 'rgba(16, 20, 28, 0.32)';
      ctx.strokeStyle = 'rgba(14, 17, 22, 0.52)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(cpX, cpY, cpW, cpH, 8);
      ctx.fill();
      ctx.stroke();

      // Subtle warm-gold corner tactical brackets
      ctx.strokeStyle = 'rgba(248, 204, 50, 0.42)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const bLen = 9;
      const bIn = 5;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(cpX + bIn, cpY + bIn + bLen);
      ctx.lineTo(cpX + bIn, cpY + bIn);
      ctx.lineTo(cpX + bIn + bLen, cpY + bIn);
      // Top-right
      ctx.moveTo(cpX + cpW - bIn - bLen, cpY + bIn);
      ctx.lineTo(cpX + cpW - bIn, cpY + bIn);
      ctx.lineTo(cpX + cpW - bIn, cpY + bIn + bLen);
      // Bottom-left
      ctx.moveTo(cpX + bIn, cpY + cpH - bIn - bLen);
      ctx.lineTo(cpX + bIn, cpY + cpH - bIn);
      ctx.lineTo(cpX + bIn + bLen, cpY + cpH - bIn);
      // Bottom-right
      ctx.moveTo(cpX + cpW - bIn - bLen, cpY + cpH - bIn);
      ctx.lineTo(cpX + cpW - bIn, cpY + cpH - bIn);
      ctx.lineTo(cpX + cpW - bIn, cpY + cpH - bIn - bLen);
      ctx.stroke();
      ctx.restore();
    }

    // 12. Tall (~44px) plump 3-tier pyramidal bunkers flanking BOTH sides of the bottom road
    const drawArcadeSandbag = (x, y, w, h, rot = 0) => {
      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate(rot);
      ctx.fillStyle = pal.bagShadow;
      ctx.beginPath();
      ctx.roundRect(-w / 2 + 1, -h / 2 + 3.5, w, h, 7);
      ctx.fill();
      const bg = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
      bg.addColorStop(0, pal.bag[0]);
      bg.addColorStop(0.5, pal.bag[1]);
      bg.addColorStop(1, pal.bag[2]);
      ctx.fillStyle = bg;
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 7);
      ctx.fill();
      ctx.stroke();
      // Top sunlit pillow highlight
      ctx.strokeStyle = 'rgba(255, 244, 208, 0.48)';
      ctx.lineWidth = 1.7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-w * 0.28, -h * 0.22);
      ctx.lineTo(w * 0.26, -h * 0.22);
      ctx.stroke();
      // Central burlap fold & pinched corner stitch marks
      ctx.strokeStyle = 'rgba(20, 23, 28, 0.45)';
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(-w * 0.24, 1.5);
      ctx.quadraticCurveTo(0, 3.6, w * 0.24, 1.2);
      ctx.moveTo(-w * 0.41, -2); ctx.lineTo(-w * 0.33, 0); ctx.lineTo(-w * 0.41, 2.5);
      ctx.moveTo(w * 0.41, -2); ctx.lineTo(w * 0.33, 0); ctx.lineTo(w * 0.41, 2.5);
      ctx.stroke();
      ctx.restore();
    };
    // Left tall 3-tier pyramidal bunker (base row -> mid row -> proud crown bag!)
    drawArcadeSandbag(-40, BASE_Y + 7, 46, 16, 0.03);
    drawArcadeSandbag(2, BASE_Y + 7, 44, 16, -0.02);
    drawArcadeSandbag(40, BASE_Y + 8, 44, 16, 0.03);
    drawArcadeSandbag(76, BASE_Y + 7, 44, 16, -0.03);
    drawArcadeSandbag(-18, BASE_Y - 5, 42, 15, 0.03);
    drawArcadeSandbag(16, BASE_Y - 6, 46, 16, -0.04);
    drawArcadeSandbag(58, BASE_Y - 5, 46, 16, 0.04);
    drawArcadeSandbag(38, BASE_Y - 19, 46, 17, -0.03); // Proud top pyramidal crown bag!

    // Right tall 3-tier pyramidal bunker (mirroring Reference #1!)
    drawArcadeSandbag(WORLD_W - 120, BASE_Y + 7, 44, 16, 0.03);
    drawArcadeSandbag(WORLD_W - 84, BASE_Y + 8, 44, 16, -0.03);
    drawArcadeSandbag(WORLD_W - 46, BASE_Y + 7, 44, 16, 0.02);
    drawArcadeSandbag(WORLD_W - 6, BASE_Y + 7, 46, 16, -0.03);
    drawArcadeSandbag(WORLD_W - 104, BASE_Y - 5, 46, 16, -0.04);
    drawArcadeSandbag(WORLD_W - 62, BASE_Y - 6, 46, 16, 0.04);
    drawArcadeSandbag(WORLD_W - 24, BASE_Y - 5, 42, 15, -0.03);
    drawArcadeSandbag(WORLD_W - 84, BASE_Y - 19, 46, 17, 0.03); // Proud top pyramidal crown bag!

    // 13. Chunkier, taller tilted (-2.8deg) yellow-black hazard barricade plank IN FRONT of sandbags!
    ctx.save();
    ctx.translate(WORLD_W / 2, BASE_Y + 3);
    ctx.rotate(-0.048);
    const barW = ROAD_RIGHT - ROAD_LEFT + 38;
    const barH = 25;
    // Grounded dark drop shadow cast onto asphalt beneath the plank
    ctx.fillStyle = 'rgba(14, 17, 22, 0.56)';
    ctx.beginPath();
    ctx.roundRect(-barW / 2 + 1.5, -barH / 2 + 5.5, barW, barH, 4);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-barW / 2, -barH / 2, barW, barH, 4);
    ctx.clip();
    ctx.fillStyle = '#f8cc32';
    ctx.fillRect(-barW / 2, -barH / 2, barW, barH);
    ctx.fillStyle = '#14171c';
    for (let x = -barW / 2 - 26; x < barW / 2 + 28; x += 27) {
      ctx.beginPath();
      ctx.moveTo(x, barH / 2);
      ctx.lineTo(x + 14, -barH / 2);
      ctx.lineTo(x + 26, -barH / 2);
      ctx.lineTo(x + 12, barH / 2);
      ctx.closePath();
      ctx.fill();
    }
    // Crisp sunlit yellow top bevel & grounded lower shade
    ctx.fillStyle = 'rgba(255, 252, 220, 0.28)';
    ctx.fillRect(-barW / 2, -barH / 2, barW, 4.5);
    ctx.fillStyle = 'rgba(14, 17, 22, 0.28)';
    ctx.fillRect(-barW / 2, barH / 2 - 4.5, barW, 4.5);
    ctx.restore();

    ctx.beginPath();
    ctx.roundRect(-barW / 2, -barH / 2, barW, barH, 4);
    ctx.strokeStyle = '#0e1116';
    ctx.lineWidth = 3.1;
    ctx.stroke();
    ctx.restore();

    // 14. Baked bottom contact-occlusion seam anchoring the arena into the 3-bay armored dock
    const seamScale = this.scale || 1;
    const seamBleed = bleedPx / seamScale;
    const seamLeft = Math.min(0, -this.offsetX / seamScale) - seamBleed - 8;
    const seamRight = Math.max(WORLD_W, (this.viewW - this.offsetX) / seamScale) + seamBleed + 8;
    const seamW = seamRight - seamLeft;
    const seamShadow = pal.dock?.shadow || 'rgba(11, 14, 20, 0.56)';
    const seamGrad = ctx.createLinearGradient(0, WORLD_H - 16, 0, WORLD_H + 2);
    seamGrad.addColorStop(0, 'rgba(11, 14, 20, 0)');
    seamGrad.addColorStop(0.75, seamShadow);
    seamGrad.addColorStop(1, 'rgba(11, 14, 20, 0.84)');
    ctx.fillStyle = seamGrad;
    ctx.fillRect(seamLeft, WORLD_H - 16, seamW, 18);
    ctx.fillStyle = '#0d0f14';
    ctx.fillRect(seamLeft, WORLD_H - 1.5, seamW, 2.5);
  }

  drawSlots(ctx, engine) {
    const isArcade = this.theme === 'arcade';

    for (const slot of engine.state.slots) {
      const pos = getSlotPosition(slot);
      const size = isArcade ? 56 : 54;
      const half = size / 2;
      const wDef = WEAPONS_BY_ID[slot.weaponId];
      const unlocked = Boolean(slot.unlocked && slot.level >= 1);

      if (isArcade) {
        const rarityId = wDef?.rarity || 'common';
        const evoTier = getSlotEvoTier(slot.level || 1);
        const padSprite = this._getArcadeSlotSprite(rarityId, evoTier, unlocked);
        if (padSprite) {
          ctx.drawImage(padSprite, pos.x - 36, pos.y - 36, 72, 72);
        }
      } else {
        // Exact Style #3: Weathered olive-drab steel gun mount plates — clean riveted plates when empty (NO ghosts!)
        ctx.fillStyle = 'rgba(10, 12, 12, 0.48)';
        ctx.beginPath();
        ctx.roundRect(pos.x - half + 2, pos.y - half + 3.5, size, size, 4);
        ctx.fill();

        ctx.fillStyle = unlocked ? '#626756' : '#585c51';
        ctx.strokeStyle = '#1b1d19';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(pos.x - half, pos.y - half, size, size, 4);
        ctx.fill();
        ctx.stroke();

        // Recessed inner metal plate border + top bevel sheen
        ctx.strokeStyle = 'rgba(18, 20, 16, 0.62)';
        ctx.lineWidth = 1.3;
        ctx.strokeRect(pos.x - half + 4.5, pos.y - half + 4.5, size - 9, size - 9);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pos.x - half + 5.5, pos.y - half + 5.5);
        ctx.lineTo(pos.x + half - 5.5, pos.y - half + 5.5);
        ctx.stroke();

        // 4 recessed matte steel corner bolts
        const rv = half - 6.5;
        for (const [rx, ry] of [[-rv, -rv], [rv, -rv], [-rv, rv], [rv, rv]]) {
          ctx.beginPath();
          ctx.arc(pos.x + rx, pos.y + ry, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#8b9080';
          ctx.fill();
          ctx.strokeStyle = '#1a1d18';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!unlocked) continue;

      if (engine.selectedSlotIndex === slot.index && wDef) {
        ctx.save();
        ctx.fillStyle = isArcade ? 'rgba(242, 193, 56, 0.14)' : 'rgba(223, 106, 32, 0.09)';
        ctx.strokeStyle = isArcade ? 'rgba(20, 23, 28, 0.55)' : 'rgba(223, 106, 32, 0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, wDef.range, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  drawWeapons(ctx, engine) {
    for (let i = 0; i < engine.state.slots.length; i++) {
      const slot = engine.state.slots[i];
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;

      const pos = getSlotPosition(slot);
      const rt = engine.turretRuntime[i] || { angle: 0, recoil: 0, flash: 0 };
      const rarity = RARITIES[def.rarity];

      // Subtle tight shadow directly on the turret mount pivot
      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 4, 10, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      const aimingLeft = Math.abs(rt.angle) > Math.PI / 2;
      const kick = rt.kickPitch || 0;
      const effAngle = rt.angle + (aimingLeft ? kick : -kick);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(effAngle);
      ctx.translate(-rt.recoil, 0);

      // Flip vertically when aiming left so weapon silhouette stays right-side-up
      if (aimingLeft) ctx.scale(1, -1);

      const sprite = this.weaponSprites[def.spriteId || def.id];
      const isArcade = this.theme === 'arcade';
      const isCustomSide = isArcade || def.id === 'pistol' || def.id === 'rpg';
      if (!isCustomSide && (!sprite || !sprite.complete || sprite.naturalWidth <= 0)) {
        ctx.restore();
        continue;
      }

      let muzzleOffset = 30;
      const customScale = 1.12;
      if (isArcade) {
        muzzleOffset = drawArcadeWeapon(ctx, def.id, engine.time, aimingLeft);
      } else if (def.id === 'pistol') {
        // Crisp side-profile tactical pistol scaled boldly for chunky 58x58 plates
        ctx.save();
        ctx.scale(customScale, customScale);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        // Angled textured grip
        ctx.fillStyle = isArcade ? '#3d444d' : '#32363a';
        ctx.strokeStyle = '#0e1116';
        ctx.lineWidth = isArcade ? 2.1 : 1.5;
        ctx.beginPath();
        ctx.moveTo(-14, 1);
        ctx.lineTo(-4, 1);
        ctx.lineTo(-8, 15);
        ctx.lineTo(-18, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Trigger guard & trigger
        ctx.fillStyle = 'transparent';
        ctx.beginPath();
        ctx.moveTo(-4, 2);
        ctx.lineTo(5, 2);
        ctx.lineTo(4, 8);
        ctx.lineTo(-5, 8);
        ctx.stroke();
        // Slide & receiver
        ctx.fillStyle = isArcade ? '#6b7582' : '#585e63';
        ctx.beginPath();
        ctx.roundRect(-15, -7, 34, 10, 2);
        ctx.fill();
        ctx.stroke();
        // Top highlight, ejection port & slide serrations
        ctx.fillStyle = 'rgba(255,255,255,0.24)';
        ctx.fillRect(-13, -5.5, 30, 2.2);
        ctx.fillStyle = '#25292e';
        ctx.fillRect(-1, -5.5, 7, 3.5);
        ctx.strokeStyle = '#1d2126';
        ctx.lineWidth = 1.1;
        for (let sx = -12; sx <= -7; sx += 2.2) {
          ctx.beginPath(); ctx.moveTo(sx, -5); ctx.lineTo(sx, 1); ctx.stroke();
        }
        // Front sight
        ctx.fillStyle = '#0e1116';
        ctx.fillRect(15, -9, 2.5, 2.5);
        ctx.restore();
        muzzleOffset = 21 * customScale;
      } else if (def.id === 'rpg') {
        // Iconic side-profile RPG-7 rocket launcher scaled boldly for 58x58 plates
        ctx.save();
        ctx.scale(customScale, customScale);
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#0e1116';
        ctx.lineWidth = isArcade ? 2.1 : 1.5;
        // Flared rear exhaust bell
        ctx.fillStyle = '#3f454a';
        ctx.beginPath();
        ctx.moveTo(-28, -5.5);
        ctx.lineTo(-20, -3);
        ctx.lineTo(-20, 3);
        ctx.lineTo(-28, 5.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Main launcher steel tube
        ctx.fillStyle = '#5c644b';
        ctx.beginPath();
        ctx.rect(-21, -3.5, 38, 7);
        ctx.fill();
        ctx.stroke();
        // Wooden heat-shield mid wrap
        ctx.fillStyle = '#a8602c';
        ctx.beginPath();
        ctx.roundRect(-8, -4.4, 16, 8.8, 2);
        ctx.fill();
        ctx.stroke();
        // Pistol grip & iron sight
        ctx.fillStyle = '#3a342c';
        ctx.beginPath();
        ctx.moveTo(2, 4); ctx.lineTo(7, 4); ctx.lineTo(5, 12); ctx.lineTo(0, 12); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#25292c';
        ctx.fillRect(-1, -8, 3, 4);
        ctx.fillRect(12, -8, 2.5, 4);
        // Iconic pointed olive-green RPG warhead protruding from front!
        ctx.fillStyle = '#75854d';
        ctx.beginPath();
        ctx.moveTo(16, -3);
        ctx.lineTo(22, -6.5);
        ctx.lineTo(31, 0);
        ctx.lineTo(22, 6.5);
        ctx.lineTo(16, 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Brass fuse tip
        ctx.fillStyle = '#d4a448';
        ctx.beginPath();
        ctx.arc(30.5, 0, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        muzzleOffset = 32 * customScale;
      } else {
        const weaponScale = isArcade ? 1.56 : 1.42;
        const drawW = (WEAPON_DRAW_WIDTH[def.id] || 48) * weaponScale;
        const drawH = drawW * (sprite.naturalHeight / sprite.naturalWidth);
        if (def.tintFilter) ctx.filter = def.tintFilter;
        ctx.shadowColor = isArcade ? 'rgba(10, 12, 16, 0.72)' : 'rgba(0, 0, 0, 0.52)';
        ctx.shadowOffsetY = isArcade ? 2.2 : 0;
        ctx.shadowBlur = isArcade ? 0.8 : 2.5;
        ctx.drawImage(sprite, -drawW * 0.44, -drawH / 2, drawW, drawH);
        ctx.filter = 'none';
        ctx.shadowOffsetY = 0;
        ctx.shadowBlur = 0;
        muzzleOffset = drawW * 0.56;
      }

      // Realistic directional jagged military muzzle flash at barrel tip
      if (rt.flash > 0.1) {
        const f = rt.flash;
        const seed = rt.flashSeed || 0.5;
        const ammo = def.ammoType || 'pistol';
        const isCosmic = ammo === 'cosmic';
        const isHeavy = ammo === 'sniper' || ammo === 'buckshot' || ammo === 'slug_buck' || ammo === 'rocket' || ammo === 'thermobaric' || ammo === 'railgun';
        const len = (isHeavy ? 14 : 9.5) * f * (0.85 + seed * 0.35);
        const wid = (isHeavy ? 5.2 : 3.4) * f;
        const outerCol = isCosmic ? `rgba(45, 212, 191, ${f * 0.9})` : `rgba(249, 115, 22, ${f * 0.92})`;
        const midCol = isCosmic ? `rgba(153, 246, 228, ${f})` : `rgba(253, 224, 71, ${f})`;
        const coreCol = `rgba(255, 253, 240, ${f})`;

        ctx.save();
        ctx.translate(muzzleOffset, 0);
        // Forward spear flame + side muzzle-brake vents
        ctx.fillStyle = outerCol;
        ctx.beginPath();
        ctx.moveTo(-1, -wid * 0.35);
        ctx.lineTo(len * 0.45, -wid * 0.95);
        ctx.lineTo(len * 0.38, -wid * 0.3);
        ctx.lineTo(len, 0);
        ctx.lineTo(len * 0.38, wid * 0.3);
        ctx.lineTo(len * 0.45, wid * 0.95);
        ctx.lineTo(-1, wid * 0.35);
        ctx.closePath();
        ctx.fill();

        // Bright inner flame
        ctx.fillStyle = midCol;
        ctx.beginPath();
        ctx.moveTo(0, -wid * 0.28);
        ctx.lineTo(len * 0.68, 0);
        ctx.lineTo(0, wid * 0.28);
        ctx.closePath();
        ctx.fill();

        // White-hot barrel core
        ctx.fillStyle = coreCol;
        ctx.beginPath();
        ctx.ellipse(len * 0.16, 0, len * 0.22, wid * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if ((rt.heat || 0) > 0.14) {
        const ha = Math.min(0.72, rt.heat * 0.78);
        ctx.fillStyle = `rgba(255, 85, 24, ${ha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(muzzleOffset - 3, 0, 3.2 + rt.heat * 4.2, 0, Math.PI * 2);
        ctx.fill();
      } else if ((def.ammoType === 'railgun' || def.ammoType === 'cosmic') && (rt.charge || 0) > 0.15) {
        const ca = Math.min(0.88, rt.charge * 0.85);
        ctx.fillStyle = def.ammoType === 'cosmic'
          ? `rgba(45, 212, 191, ${ca.toFixed(2)})`
          : `rgba(251, 146, 60, ${ca.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(muzzleOffset - 2, 0, 2.4 + rt.charge * 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Crisp micro level tag tucked cleanly on bottom rim of chunky 56x56 square mount
      const lvLabel = `Sv.${slot.level}`;
      const padHalf = this.theme === 'arcade' ? 28 : 27;
      ctx.save();
      ctx.fillStyle = this.theme === 'arcade' ? '#111317' : 'rgba(20, 22, 23, 0.88)';
      ctx.strokeStyle = this.theme === 'arcade' ? '#111317' : '#4a5054';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pos.x - 12.5, pos.y + padHalf - 3.5, 25, 10.5, 3);
      ctx.fill();
      ctx.stroke();
      ctx.font = '900 7.8px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = slot.level > 1 ? '#f5da82' : '#e6e0d2';
      ctx.fillText(lvLabel, pos.x, pos.y + padHalf + 2.0);
      ctx.restore();

      // Subtle gold specialization indicator tucked onto outer top corner when any Sv.10/20/25 perk is active
      const activeSpecs = getActiveWeaponSpecs(slot.weaponId, slot.level, engine.state.weaponSpecs);
      if (activeSpecs.length > 0) {
        const pipOff = padHalf - 7.5;
        const gx = pos.x + (slot.side === 'left' ? -pipOff : pipOff);
        const gy = pos.y - pipOff;
        ctx.save();
        ctx.fillStyle = '#0e1116';
        ctx.beginPath();
        ctx.arc(gx, gy, 3.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = activeSpecs.length >= 3 ? '#4ade80' : '#f2c849';
        ctx.beginPath();
        ctx.arc(gx, gy, 2.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  drawEnemies(ctx, engine) {
    const isArcade = this.theme === 'arcade' || engine.state?.visualTheme === 'arcade';
    const sorted = this._sortedEnemies;
    sorted.length = 0;
    for (let i = 0; i < engine.enemies.length; i++) {
      sorted.push(engine.enemies[i]);
    }
    if (Array.isArray(engine.boneSpikeTelegraphs) && engine.boneSpikeTelegraphs.length > 0) {
      for (let t = 0; t < engine.boneSpikeTelegraphs.length; t++) {
        const tg = engine.boneSpikeTelegraphs[t];
        const frac = 1 - Math.max(0, Math.min(1, tg.timer / Math.max(0.01, tg.maxTimer || 1)));
        const rx = tg.radius * (0.95 + Math.sin(engine.time * 24) * 0.08);
        ctx.save();
        ctx.fillStyle = `rgba(127, 255, 224, ${(0.14 + frac * 0.24).toFixed(2)})`;
        ctx.strokeStyle = `rgba(244, 63, 94, ${(0.6 + frac * 0.4).toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.ellipse(tg.x, tg.y + 4, rx, rx * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        const innerR = rx * (0.2 + frac * 0.72);
        ctx.strokeStyle = 'rgba(228, 218, 196, 0.8)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(tg.x, tg.y + 4, innerR, innerR * 0.46, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
    if (sorted.length > 1) {
      sorted.sort((a, b) => a.y - b.y);
    }

    // 0. Death corpse topple/launch pool beneath live enemies
    if (Array.isArray(engine.deathCorpses) && engine.deathCorpses.length > 0) {
      for (const c of engine.deathCorpses) {
        const sp = ARCADE_RIG_SPECS[c.rigKey];
        const atlasImg = this.arcadeRigSprites[c.rigKey];
        if (!sp || !atlasImg || !atlasImg.complete || atlasImg.naturalWidth === 0) continue;
        const depthT = Math.max(0, Math.min(1, c.y / BASE_Y));
        const depthScale = 0.9 + depthT * 0.22;
        const isT2 = (c.bossTier || 1) >= 2;
        const themeUnitBoost = this.theme === 'arcade' ? 1.28 : 1.05;
        const bossScale = c.isBoss ? (c.bossScaleMult || 1) : (c.visualScale || 1);
        const sizeMult = (c.isBoss ? (isT2 ? 3.75 : 3.55) : 2.95) * bossScale * themeUnitBoost;
        const baseSize = c.radius * sizeMult * depthScale;
        const aspect = sp.aspect || ENEMY_ASPECT[c.rigKey] || 1;
        const drawW = aspect >= 1 ? baseSize : baseSize * aspect;
        const drawH = aspect >= 1 ? baseSize / aspect : baseSize;
        const footY = c.y + c.radius * 0.58 * depthScale;
        const fade = Math.max(0, Math.min(1, (c.life / Math.max(0.01, c.maxLife)) / 0.40));
        const zScale = Math.max(0.45, 1 - c.z / 160);

        ctx.save();
        ctx.fillStyle = `rgba(6, 8, 12, ${(0.34 * zScale * fade).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(c.x, footY + 2, c.radius * depthScale * zScale, c.radius * 0.44 * depthScale * zScale, 0, 0, Math.PI * 2);
        ctx.fill();

        const sc = 0.88 + fade * 0.12;
        ctx.translate(c.x, footY - c.z - drawH * 0.38);
        ctx.rotate(c.rot);
        ctx.scale(sc, sc);
        ctx.globalAlpha = fade;
        const offY = (sp.bodyCenterY ?? -0.68) * drawH + drawH * 0.38;
        const drawCorpsePart = (part, isTorso = false) => {
          if (!part) return;
          const pw = part.wFrac * drawW;
          const ph = part.hFrac * drawH;
          const dx = isTorso ? 0 : part.ax * drawW;
          const dy = offY + (isTorso ? 0 : part.ay * drawH);
          ctx.drawImage(atlasImg, part.sx, part.sy, part.sw, part.sh, dx - pw * part.px, dy - ph * part.py, pw, ph);
        };
        drawCorpsePart(sp.cape);
        drawCorpsePart(sp.leg_l);
        drawCorpsePart(sp.leg_r);
        drawCorpsePart(sp.torso, true);
        drawCorpsePart(sp.arm_l);
        drawCorpsePart(sp.arm_r);
        drawCorpsePart(sp.head);
        ctx.restore();
      }
    }

    for (const e of sorted) {
      const depthT = Math.max(0, Math.min(1, e.y / BASE_Y));
      const depthScale = 0.9 + depthT * 0.22;
      const isT2 = (e.bossTier || 1) >= 2;
      const themeUnitBoost = this.theme === 'arcade' ? 1.28 : 1.05;
      const bossScale = e.isBoss ? (e.bossScaleMult || 1) : (e.visualScale || 1);
      const sizeMult = (e.isBoss ? (isT2 ? 3.75 : 3.55) : 2.95) * bossScale * themeUnitBoost;
      const baseSize = e.radius * sizeMult * depthScale;
      const lungeY = (e.attackLunge || 0) * (e.isBoss ? 7 : 5);
      const footY = e.y + lungeY + e.radius * 0.58 * depthScale;

      const rigKey = e.rigId || e.typeId;
      const aspect = isArcade
        ? (ARCADE_RIG_SPECS[rigKey]?.aspect || 1)
        : (ENEMY_ASPECT[rigKey] || 1);
      const drawW = aspect >= 1 ? baseSize : baseSize * aspect;
      const drawH = aspect >= 1 ? baseSize / aspect : baseSize;

      if (e.isEntering) {
        // Target landing reticle + growing drop shadow on the asphalt before Boss slam
        const dropFrac = Math.max(0, Math.min(1, e.dropZ / 245));
        const shadowScale = 0.35 + (1 - dropFrac) * 0.85;
        const ringPulse = 1 + Math.sin(engine.time * 22) * 0.08;
        const targetR = e.radius * 1.35 * ringPulse;

        ctx.save();
        ctx.translate(e.x, footY);
        ctx.scale(1, 0.48);
        ctx.strokeStyle = isT2 ? 'rgba(34, 211, 238, 0.92)' : 'rgba(249, 115, 22, 0.92)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, targetR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, targetR * 0.65, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = `rgba(6, 8, 12, ${0.22 + (1 - dropFrac) * 0.52})`;
        ctx.beginPath();
        ctx.arc(0, 0, e.radius * 1.15 * shadowScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Falling air-rush speed streaks
        const airY = footY - e.dropZ;
        ctx.save();
        ctx.strokeStyle = isT2 ? 'rgba(103, 232, 249, 0.58)' : 'rgba(251, 146, 60, 0.55)';
        ctx.lineWidth = 2;
        for (const sx of [-22, -8, 10, 24]) {
          ctx.beginPath();
          ctx.moveTo(e.x + sx, airY - drawH * 0.8);
          ctx.lineTo(e.x + sx, airY - drawH * 0.8 - 28 - Math.abs(sx) * 0.6);
          ctx.stroke();
        }
        ctx.restore();

        const airScale = 1 + e.dropZ * 0.0014;
        const rigImg = this.arcadeRigSprites[e.typeId];
        ctx.save();
        ctx.translate(e.x, airY);
        ctx.scale(airScale, airScale);
        drawArcadeEnemy(ctx, rigImg, { ...e, x: 0 }, drawW, drawH, depthScale * airScale, 0, engine.time, true);
        ctx.restore();
        continue;
      }

      const walkPhase = e.walkPhase ?? e.wobble ?? 0;
      const walkBlend = e.walkBlend ?? 1;
      const stride = Math.abs(Math.sin(walkPhase)) * walkBlend;
      const hopY = isArcade
        ? getArcadeEnemyHopY(e, drawH)
        : e.landingStun > 0
          ? 0
          : -stride * (e.isBoss ? 5.0 : e.typeId === 'runner' ? 3.8 : 2.5);
      const tilt = e.landingStun > 0 ? 0 : Math.sin(walkPhase) * (e.isBoss ? 0.065 : e.typeId === 'runner' ? 0.11 : 0.08) * walkBlend;
      const squash = (e.isBoss ? 0.055 : 0.048) * (1 - stride) + (e.hitSquash || 0) * (e.isBoss ? 0.14 : 0.16);
      const sx = 1 + squash;
      const sy = Math.max(0.76, 1 - squash * 0.85);
      const liftShrink = 1 + hopY * 0.018;

      // 1. Directional sunlight cast shadow (bottom-right offset)
      ctx.fillStyle = isArcade ? 'rgba(12, 10, 14, 0.22)' : 'rgba(12, 10, 14, 0.34)';
      ctx.beginPath();
      ctx.ellipse(
        e.x + (e.isBoss ? 7 : 4.5) * depthScale,
        footY + 3.5,
        e.radius * (e.isBoss ? 1.32 : 1.08) * depthScale * liftShrink,
        e.radius * (e.isBoss ? 0.52 : 0.44) * depthScale * liftShrink,
        0.15,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // 2. Tight dark ambient-occlusion contact shadow directly under boots (Tactical only; Arcade uses per-foot boot shadows)
      if (!isArcade) {
        ctx.fillStyle = 'rgba(6, 8, 12, 0.64)';
        ctx.beginPath();
        ctx.ellipse(
          e.x,
          footY + 1,
          e.radius * (e.isBoss ? 1.12 : 0.92) * depthScale * liftShrink,
          e.radius * (e.isBoss ? 0.44 : 0.36) * depthScale * liftShrink,
          0,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      // 3. Perspective ground aura & tactical rotating ring for Bosses (cached radial glow)
      if (e.isBoss) {
        const auraR = e.radius * 1.48 * depthScale + Math.sin(engine.time * 6) * 2.5;
        const arch = e.bossArchetype || (isT2 ? 'crystal' : 'canyon');
        const auraMeta = arch === 'bio'
          ? { key: 'boss_aura_bio', fill: 'rgba(118, 224, 67, 0.36)', stroke: 'rgba(134, 239, 172, 0.84)', dir: 1.15 }
          : arch === 'magma'
            ? { key: 'boss_aura_magma', fill: 'rgba(251, 126, 60, 0.38)', stroke: 'rgba(253, 186, 116, 0.86)', dir: -1.1 }
            : arch === 'cosmic'
              ? { key: 'boss_aura_cosmic', fill: 'rgba(192, 132, 252, 0.38)', stroke: 'rgba(232, 121, 249, 0.86)', dir: 1.55 }
              : arch === 'bone'
                ? { key: 'boss_aura_bone', fill: 'rgba(127, 255, 224, 0.34)', stroke: 'rgba(228, 218, 196, 0.86)', dir: -1.25 }
                : isT2
                  ? { key: 'boss_aura_t2', fill: 'rgba(34, 211, 238, 0.36)', stroke: 'rgba(103, 232, 249, 0.8)', dir: 1.4 }
                  : { key: 'boss_aura_t1', fill: 'rgba(239, 68, 68, 0.34)', stroke: 'rgba(248, 113, 113, 0.72)', dir: -1.0 };
        ctx.save();
        ctx.translate(e.x, footY);
        ctx.scale(1, 0.46);
        const auraImg = this._getGlowSprite(
          auraMeta.key,
          [[0.25, auraMeta.fill], [1, 'rgba(0, 0, 0, 0)']]
        );
        if (auraImg) {
          ctx.drawImage(auraImg, -auraR, -auraR, auraR * 2, auraR * 2);
        }

        ctx.rotate(engine.time * auraMeta.dir);
        ctx.strokeStyle = auraMeta.stroke;
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(0, 0, auraR * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Foreshortened ground status rings (Ice, Fire, Poison, Gold)
      if (e.slowTimer > 0) {
        const rx = e.radius * depthScale + 4;
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.78)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(e.x, footY, rx, rx * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      if (e.burnTimer > 0) {
        const rx = e.radius * depthScale + 6;
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.82)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(e.x, footY, rx, rx * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (e.poisonTimer > 0) {
        const rx = e.radius * depthScale + 7.5;
        ctx.save();
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.78)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(e.x, footY, rx, rx * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      if (e.goldTagged) {
        const rx = e.radius * depthScale + 2;
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.62)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(e.x, footY, rx, rx * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4.4 Banner Bearer ground aura & buffed ally ring
      if (e.tacticalRole === 'aura') {
        const auraR = 92;
        const auraPulse = 0.55 + 0.45 * Math.sin(engine.time * 4.2 + e.id * 5);
        ctx.save();
        ctx.translate(e.x, footY);
        ctx.scale(1, 0.48);
        ctx.fillStyle = `rgba(245, 158, 11, ${(0.08 + auraPulse * 0.04).toFixed(3)})`;
        ctx.strokeStyle = `rgba(245, 158, 11, ${(0.46 + auraPulse * 0.24).toFixed(3)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 0, auraR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      if (e.bannerBuffed) {
        const brx = e.radius * depthScale * 1.18 + 3;
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.78)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(e.x, footY, brx, brx * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4.5 Biome signature unit ground auras & haste glow (cached _getGlowSprite)
      if (!e.isBoss && (e.biomeSignature || e.tacticalRole || e.hasteTimer > 0)) {
        const sigKey = e.biomeSignature || e.tacticalRole || 'haste';
        const sigCfg = sigKey === 'crystal'
          ? { key: 'sig_crystal', fill: 'rgba(56, 212, 255, 0.30)', stroke: 'rgba(103, 232, 249, 0.85)' }
          : sigKey === 'radioactive'
            ? { key: 'sig_bio', fill: 'rgba(118, 224, 67, 0.34)', stroke: 'rgba(163, 230, 53, 0.88)' }
            : sigKey === 'magma'
              ? { key: 'sig_magma', fill: 'rgba(251, 126, 60, 0.36)', stroke: 'rgba(253, 186, 116, 0.86)' }
              : sigKey === 'cosmic'
                ? { key: 'sig_cosmic', fill: 'rgba(192, 132, 252, 0.34)', stroke: 'rgba(232, 121, 249, 0.86)' }
                : sigKey === 'ranged'
                  ? { key: 'sig_ranged', fill: 'rgba(163, 230, 53, 0.34)', stroke: 'rgba(190, 242, 100, 0.90)' }
                  : sigKey === 'aura'
                    ? { key: 'sig_aura', fill: 'rgba(245, 158, 11, 0.34)', stroke: 'rgba(252, 211, 77, 0.90)' }
                    : sigKey === 'splitter'
                      ? { key: 'sig_splitter', fill: 'rgba(244, 63, 94, 0.34)', stroke: 'rgba(251, 113, 133, 0.90)' }
                      : { key: 'sig_haste', fill: 'rgba(74, 222, 128, 0.24)', stroke: 'rgba(134, 239, 172, 0.82)' };
        const rx = e.radius * depthScale * 1.28;
        ctx.save();
        ctx.translate(e.x, footY);
        ctx.scale(1, 0.48);
        const auraImg = this._getGlowSprite(sigCfg.key, [[0.25, sigCfg.fill], [1, 'rgba(0,0,0,0)']]);
        if (auraImg) ctx.drawImage(auraImg, -rx, -rx, rx * 2, rx * 2);
        ctx.strokeStyle = sigCfg.stroke;
        ctx.lineWidth = (e.hasteTimer > 0 || e.tacticalRole) ? 1.9 : 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, rx * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (e.isBonePillar) {
        const eruptScale = Math.max(0.15, 1 - (e.eruptAnim || 0));
        ctx.save();
        ctx.translate(e.x, footY);
        ctx.fillStyle = 'rgba(6, 8, 12, 0.56)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 18, 7.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.scale(1, eruptScale);
        const drawSpike = (xb, h, w, tilt, shade) => {
          ctx.save();
          ctx.translate(xb, 1);
          ctx.rotate(tilt);
          ctx.beginPath();
          ctx.moveTo(-w * 0.5, 0);
          ctx.lineTo(-w * 0.24, -h * 0.55);
          ctx.lineTo(0, -h);
          ctx.lineTo(w * 0.32, -h * 0.48);
          ctx.lineTo(w * 0.5, 0);
          ctx.closePath();
          ctx.fillStyle = e.hitFlash > 0.2 ? '#ffffff' : shade;
          ctx.fill();
          ctx.strokeStyle = '#0d0f14';
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.restore();
        };
        drawSpike(-9.5, 24, 9.5, -0.26, '#c7b89c');
        drawSpike(9.5, 22, 9.2, 0.28, '#bfb094');
        drawSpike(0, 38, 12.5, 0.02, '#e4dac4');
        ctx.restore();
        const barW = 30;
        const pct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
        ctx.fillStyle = '#0d0f14';
        ctx.fillRect(e.x - barW / 2 - 1, footY - 46, barW + 2, 5.5);
        ctx.fillStyle = '#7fffe0';
        ctx.fillRect(e.x - barW / 2, footY - 45, barW * pct, 3.5);
        continue;
      }

      // 5. Enemy Character Sprite (Arcade Vektör articulated concept rig)
      const arcadeRigImg = this.arcadeRigSprites[rigKey];
      drawArcadeEnemy(ctx, arcadeRigImg, e, drawW, drawH, depthScale, footY, engine.time, false);

      // 5.2 Biome signature mid-body visual badges (Crystal hitShield ring, Bio core, Magma armor core, Cosmic shift telegraph)
      if (!e.isBoss && e.biomeSignature) {
        const bodyY = footY - drawH * 0.48;
        if (e.biomeSignature === 'crystal' && e.hitShield > 0) {
          const shR = drawW * 0.58;
          ctx.save();
          const cImg = this._getGlowSprite('unit_crystal_shield', [
            [0.2, 'rgba(56, 212, 255, 0.06)'],
            [0.82, 'rgba(56, 212, 255, 0.25)'],
            [0.92, 'rgba(165, 243, 252, 0.44)'],
            [1, 'rgba(165, 243, 252, 0)'],
          ]);
          if (cImg) ctx.drawImage(cImg, e.x - shR, bodyY - shR, shR * 2, shR * 2);
          ctx.strokeStyle = 'rgba(103, 232, 249, 0.92)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.arc(e.x, bodyY, shR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (e.biomeSignature === 'radioactive') {
          const bioGlow = this._getGlowSprite('unit_bio_core', [[0, 'rgba(163, 230, 53, 0.90)'], [1, 'rgba(118, 224, 67, 0)']]);
          if (bioGlow) {
            const cr = drawW * 0.22;
            ctx.drawImage(bioGlow, e.x - cr, bodyY - cr, cr * 2, cr * 2);
          }
        } else if (e.biomeSignature === 'magma') {
          const magGlow = this._getGlowSprite('unit_magma_core', [[0, 'rgba(255, 165, 50, 0.92)'], [1, 'rgba(249, 115, 22, 0)']]);
          if (magGlow) {
            const cr = drawW * 0.26;
            ctx.drawImage(magGlow, e.x - cr, bodyY - cr, cr * 2, cr * 2);
          }
        } else if (e.biomeSignature === 'cosmic' && e.shiftTelegraphTimer > 0) {
          const targetFootY = e.shiftTargetY + e.radius * 0.58 * depthScale;
          ctx.save();
          ctx.strokeStyle = 'rgba(216, 180, 254, 0.85)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(e.x, footY);
          ctx.lineTo(e.shiftTargetX, targetFootY);
          ctx.stroke();
          ctx.translate(e.shiftTargetX, targetFootY);
          ctx.scale(1, 0.48);
          ctx.fillStyle = 'rgba(192, 132, 252, 0.26)';
          ctx.strokeStyle = '#e879f9';
          ctx.beginPath();
          ctx.arc(0, 0, e.radius * 1.15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }

      // 5.5 Boss Phase Visual Overlays (Blink telegraph, Regen aura, Lava/Cosmic/Crystal shields, Enrage)
      if (e.isBoss) {
        const centerY = footY - drawH * 0.48;
        if (e.blinkTelegraphTimer > 0) {
          const targetFootY = e.blinkTargetY + e.radius * 0.58 * depthScale;
          const pulse = 0.55 + 0.45 * Math.sin(engine.time * 24);
          ctx.save();
          ctx.strokeStyle = `rgba(216, 180, 254, ${0.55 + pulse * 0.35})`;
          ctx.setLineDash([6, 5]);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(e.x, footY);
          ctx.lineTo(e.blinkTargetX, targetFootY);
          ctx.stroke();

          ctx.translate(e.blinkTargetX, targetFootY);
          ctx.scale(1, 0.48);
          ctx.fillStyle = 'rgba(192, 132, 252, 0.22)';
          ctx.strokeStyle = '#e879f9';
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, e.radius * 1.25 * (0.94 + pulse * 0.12), 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        if (e.regenTimer > 0) {
          const regPulse = 1 + Math.sin(engine.time * 9) * 0.08;
          const regR = drawW * 0.64 * regPulse;
          const regImg = this._getGlowSprite('boss_regen', [
            [0.2, 'rgba(74, 222, 128, 0.06)'],
            [0.75, 'rgba(74, 222, 128, 0.28)'],
            [1, 'rgba(134, 239, 172, 0)'],
          ]);
          if (regImg) {
            ctx.drawImage(regImg, e.x - regR, centerY - regR, regR * 2, regR * 2);
          }
          ctx.save();
          ctx.strokeStyle = 'rgba(134, 239, 172, 0.85)';
          ctx.setLineDash([6, 5]);
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(e.x, centerY, drawW * 0.56, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        if (e.enraged) {
          const pulse = 1 + Math.sin(engine.time * 12) * 0.08;
          const rageR = drawW * 0.68 * pulse;
          const rageImg = this._getGlowSprite('boss_enrage', [
            [0, 'rgba(239, 68, 68, 0.04)'],
            [0.7, 'rgba(239, 68, 68, 0.28)'],
            [1, 'rgba(239, 68, 68, 0)'],
          ]);
          if (rageImg) {
            ctx.drawImage(rageImg, e.x - rageR, centerY - rageR, rageR * 2, rageR * 2);
          }
        }
        if (e.armorBuffTimer > 0) {
          ctx.save();
          ctx.strokeStyle = 'rgba(251, 146, 60, 0.85)';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(e.x, centerY, drawW * 0.56, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        if (e.vulnerableTimer > 0) {
          ctx.save();
          ctx.strokeStyle = e.bossArchetype === 'magma' ? 'rgba(251, 191, 36, 0.96)' : 'rgba(250, 204, 21, 0.9)';
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(e.x, centerY, drawW * 0.58, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        if (e.shield > 0) {
          const shR = drawW * 0.62;
          const isLava = e.shieldType === 'lava';
          const isCosmic = e.shieldType === 'cosmic';
          ctx.save();
          const shKey = isLava ? 'boss_shield_lava' : isCosmic ? 'boss_shield_cosmic' : 'boss_shield';
          const shStops = isLava
            ? [[0.2, 'rgba(251, 126, 60, 0.06)'], [0.80, 'rgba(251, 126, 60, 0.28)'], [0.92, 'rgba(253, 224, 71, 0.42)'], [1, 'rgba(253, 224, 71, 0)']]
            : isCosmic
              ? [[0.2, 'rgba(192, 132, 252, 0.06)'], [0.80, 'rgba(168, 85, 247, 0.26)'], [0.92, 'rgba(240, 171, 252, 0.42)'], [1, 'rgba(240, 171, 252, 0)']]
              : [[0.2, 'rgba(56, 232, 255, 0.06)'], [0.80, 'rgba(56, 232, 255, 0.24)'], [0.92, 'rgba(103, 232, 249, 0.40)'], [1, 'rgba(103, 232, 249, 0)']];
          const shImg = this._getGlowSprite(shKey, shStops);
          if (shImg) {
            ctx.drawImage(shImg, e.x - shR, centerY - shR, shR * 2, shR * 2);
          }
          ctx.strokeStyle = isLava
            ? 'rgba(253, 186, 116, 0.95)'
            : isCosmic
              ? 'rgba(232, 121, 249, 0.94)'
              : 'rgba(165, 243, 252, 0.92)';
          ctx.lineWidth = isLava ? 3.0 : 2.2;
          ctx.beginPath();
          ctx.arc(e.x, centerY, shR, 0, Math.PI * 2);
          ctx.stroke();

          if (isCosmic) {
            ctx.strokeStyle = 'rgba(216, 180, 254, 0.72)';
            ctx.setLineDash([7, 5]);
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(e.x, centerY, shR * 0.87, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Rotating energy arc highlight
          ctx.translate(e.x, centerY);
          ctx.rotate(engine.time * (isCosmic ? -3.0 : 2.6));
          ctx.strokeStyle = isLava ? '#fde047' : isCosmic ? '#f0abfc' : '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(0, 0, shR - 2, -0.5, 0.5);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 6. Armored overhead health bar with smooth trailing damage fill
      const bw = isArcade ? (e.isBoss ? 72 : e.isSwarmMite ? 16 : 26) : (e.isBoss ? 76 : e.isSwarmMite ? 18 : 30);
      const bh = isArcade ? (e.isBoss ? 7 : 4) : (e.isBoss ? 7 : 4);
      const bx = e.x - bw / 2;
      const topFrac = isArcade
        ? (e.isBoss ? (isT2 ? 1.04 : 1.03) : 1.02)
        : 0.94;
      const arcTopPad = isArcade ? (e.isBoss ? 11 : 7) : (e.isBoss ? 12 : 8);
      const by = footY + hopY - drawH * topFrac - arcTopPad;
      const pct = Math.max(0, Math.min(1, e.hp / e.maxHp));
      const dispPct = Math.max(pct, Math.min(1, (e.displayHp ?? e.hp) / e.maxHp));

      if (isArcade) {
        // Chunky bold-ink Arcade Vektör HP bar matching reference
        ctx.fillStyle = '#0d0f14';
        ctx.beginPath();
        ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, 2.5);
        ctx.fill();

        ctx.fillStyle = '#252a34';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, 1.4);
        ctx.fill();

        if (dispPct > pct) {
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.roundRect(bx, by, bw * dispPct, bh, 1.4);
          ctx.fill();
        }

        const bossHpFill = e.enraged
          ? '#ef4444'
          : e.bossArchetype === 'bio'
            ? '#76e043'
            : e.bossArchetype === 'magma'
              ? '#fb7e3c'
              : e.bossArchetype === 'cosmic'
                ? '#c084fc'
                : isT2 ? '#22d3ee' : '#f97316';
        const unitHpFill = e.biomeSignature === 'crystal'
          ? '#38d4ff'
          : e.biomeSignature === 'radioactive'
            ? '#76e043'
            : e.biomeSignature === 'magma'
              ? '#fb7e3c'
              : e.biomeSignature === 'cosmic'
                ? '#c084fc'
                : e.tacticalRole === 'ranged'
                  ? '#a3e635'
                  : e.tacticalRole === 'aura'
                    ? '#f59e0b'
                    : e.tacticalRole === 'splitter'
                      ? '#f43f5e'
                      : e.isSwarmMite
                        ? '#fb7185'
                        : '#ef3e36';
        ctx.fillStyle = e.isBoss ? bossHpFill : unitHpFill;
        ctx.beginPath();
        ctx.roundRect(bx, by, bw * pct, bh, 1.4);
        ctx.fill();

        if (!e.isBoss && e.hitShield > 0 && e.maxHitShield > 0) {
          const totalPips = e.maxHitShield;
          const pipSize = 4;
          const gap = 2;
          const rowW = totalPips * pipSize + (totalPips - 1) * gap;
          const sx0 = e.x - rowW / 2;
          const sy0 = by - 7;
          for (let p = 0; p < totalPips; p++) {
            ctx.fillStyle = p < e.hitShield ? '#67e8f9' : '#1e293b';
            ctx.strokeStyle = '#0d0f14';
            ctx.lineWidth = 1.1;
            ctx.fillRect(sx0 + p * (pipSize + gap), sy0, pipSize, pipSize);
            ctx.strokeRect(sx0 + p * (pipSize + gap), sy0, pipSize, pipSize);
          }
        }

        if (pct > 0.04) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.28)';
          ctx.fillRect(bx + 1, by + 0.5, Math.max(0, bw * pct - 2), 1.1);
        }
      } else {
        ctx.fillStyle = 'rgba(10, 14, 22, 0.92)';
        ctx.beginPath();
        ctx.roundRect(bx - 1.5, by - 1.5, bw + 3, bh + 3, 2.5);
        ctx.fill();

        if (dispPct > pct) {
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.roundRect(bx, by, bw * dispPct, bh, 1.5);
          ctx.fill();
        }

        ctx.fillStyle = e.isBoss ? (e.enraged ? '#ef4444' : isT2 ? '#22d3ee' : '#fb7185') : '#ef4444';
        ctx.beginPath();
        ctx.roundRect(bx, by, bw * pct, bh, 1.5);
        ctx.fill();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
        ctx.fillRect(bx + 1, by + 0.5, Math.max(0, bw * pct - 2), 1);
      }

      // Boss phase threshold ticks (35% & 70% for Lord, 55% for Öncü) + overhead energy shield bar
      if (e.isBoss) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
        if (e.bossRole === 'vanguard') {
          ctx.fillRect(bx + bw * 0.55, by, 1.2, bh);
        } else {
          ctx.fillRect(bx + bw * 0.35, by, 1.2, bh);
          ctx.fillRect(bx + bw * 0.70, by, 1.2, bh);
        }
        if (e.shield > 0 && e.maxShield > 0) {
          const shPct = Math.max(0, Math.min(1, e.shield / e.maxShield));
          const sby = by - 6;
          ctx.fillStyle = 'rgba(8, 22, 34, 0.92)';
          ctx.fillRect(bx - 1, sby - 1, bw + 2, 5);
          ctx.fillStyle = e.shieldType === 'lava' ? '#fb923c' : e.shieldType === 'cosmic' ? '#c084fc' : '#38e8ff';
          ctx.fillRect(bx, sby, bw * shPct, 3);
        }
      }
    }
  }

  drawDrops(ctx, engine) {
    const isArcade = this.theme === 'arcade';
    for (const d of engine.drops) {
      const floatY = Math.sin(engine.time * 6 + d.x) * 2.5;
      if (d.kind === 'coin') {
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 6, 5.5, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = isArcade ? '#0d0f14' : '#78350f';
        ctx.lineWidth = isArcade ? 1.8 : 1.4;
        ctx.beginPath();
        ctx.arc(d.x, d.y + floatY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(d.x, d.y + floatY, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.arc(d.x - 1.5, d.y + floatY - 1.5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.kind === 'bone') {
        // Stylized bone drop (1 Bone = 1 Crate)
        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 7, 8, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(d.x, d.y + floatY);
        ctx.rotate(-0.45);
        if (!isArcade) {
          ctx.shadowColor = '#e0f2fe';
          ctx.shadowBlur = 7;
        }

        // Dark ink outline
        ctx.fillStyle = isArcade ? '#0d0f14' : '#0f172a';
        ctx.fillRect(-7.5, -3.2, 15, 6.4);
        for (const [kx, ky] of [[-7.5, -2.6], [-7.5, 2.6], [7.5, -2.6], [7.5, 2.6]]) {
          ctx.beginPath();
          ctx.arc(kx, ky, 3.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Warm ivory bone fill
        ctx.shadowBlur = 0;
        ctx.fillStyle = isArcade ? '#faf2dc' : '#f8fafc';
        ctx.fillRect(-6.5, -2, 13, 4);
        for (const [kx, ky] of [[-7, -2.3], [-7, 2.3], [7, -2.3], [7, 2.3]]) {
          ctx.beginPath();
          ctx.arc(kx, ky, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      } else if (d.kind === 'core') {
        // Hand-inked Boss Core crystal drop
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 9, 8.5, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();

        const pulse = 10 + Math.sin(engine.time * 8 + d.x) * 4;
        ctx.save();
        ctx.translate(d.x, d.y + floatY);
        if (!isArcade) {
          ctx.shadowColor = '#38e8ff';
          ctx.shadowBlur = pulse;
        }

        const coreImg = isArcade ? this.arcadeCoreSprite : this.coreSprite;
        if (coreImg && coreImg.complete && coreImg.naturalWidth > 0) {
          ctx.drawImage(coreImg, -12, -12, 24, 24);
        } else {
          ctx.fillStyle = isArcade ? '#0d0f14' : '#0f172a';
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(7.5, -3.5);
          ctx.lineTo(7.5, 3.5);
          ctx.lineTo(0, 10);
          ctx.lineTo(-7.5, 3.5);
          ctx.lineTo(-7.5, -3.5);
          ctx.closePath();
          ctx.fill();

          const coreGrad = ctx.createLinearGradient(-6, -8, 6, 8);
          coreGrad.addColorStop(0, '#67e8f9');
          coreGrad.addColorStop(0.55, '#0284c7');
          coreGrad.addColorStop(1, '#7c3aed');
          ctx.shadowBlur = 0;
          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.moveTo(0, -8.3);
          ctx.lineTo(5.8, -2.8);
          ctx.lineTo(5.8, 2.8);
          ctx.lineTo(0, 8.3);
          ctx.lineTo(-5.8, 2.8);
          ctx.lineTo(-5.8, -2.8);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
    }
  }

  drawPet(ctx, engine) {
    const activeId = engine?.state?.pets?.activeId;
    if (!activeId || !engine.state.pets?.owned?.[activeId]) return;
    const def = PETS_BY_ID[activeId];
    const bucket = this.petSprites?.[activeId];
    if (!def || !bucket) return;

    const p = engine.pet;
    const sprite = bucket[p.dir] || bucket.front || bucket.portrait;
    if (!sprite || !sprite.complete || sprite.naturalWidth <= 0) return;

    const moving = Math.hypot(p.vx || 0, p.vy || 0) > 4;
    const isHappy = p.celebrateTimer > 0 || p.heartTimer > 0;
    const turnT = p.turnTimer > 0 ? Math.sin((p.turnTimer / (p.turnDuration || 0.14)) * Math.PI) : 0;
    const turnHop = turnT * 3.2;
    const turnSquashX = 1 - turnT * 0.22;
    const turnStretchY = 1 + turnT * 0.08;
    const walkBounce = moving ? Math.abs(Math.sin(p.walkPhase)) * 5.2 : 0;
    const hopY = walkBounce + (p.joyHop || 0) + turnHop;
    const breath = isHappy
      ? Math.sin(p.bobPhase * 2.3) * 0.08
      : moving
        ? Math.sin(p.walkPhase * 2) * 0.05
        : Math.sin(p.bobPhase) * 0.025;
    const tilt = moving && p.dir === 'side' ? Math.sin(p.walkPhase) * 0.07 : 0;

    const baseSize = 38 * (def.renderScale || 1.0);
    const aspect = sprite.naturalWidth / Math.max(1, sprite.naturalHeight);
    let drawW = baseSize;
    let drawH = baseSize;
    if (aspect >= 1) {
      drawH = baseSize / aspect;
    } else {
      drawW = baseSize * aspect;
    }

    // Soft grounded shadow scaled subtly by jump height
    const shadowScale = Math.max(0.55, 1 - hopY * 0.028);
    ctx.save();
    ctx.fillStyle = 'rgba(10, 12, 16, 0.34)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 4, (drawW * 0.38) * shadowScale, 4.6 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(p.x, p.y + 4 - hopY);
    if (tilt) ctx.rotate(tilt);
    if (p.dir === 'side' && p.flipX) ctx.scale(-1, 1);
    ctx.scale((1 - breath * 0.55) * turnSquashX, (1 + breath) * turnStretchY);
    ctx.drawImage(sprite, -drawW / 2, -drawH + 2, drawW, drawH);
    ctx.restore();
  }

  drawPetFx(ctx, engine) {
    const list = engine?.petFx;
    if (!list || list.length === 0) return;
    ctx.save();
    for (let i = 0; i < list.length; i++) {
      const fx = list[i];
      const alpha = Math.max(0, Math.min(1, fx.life / fx.maxLife));
      ctx.globalAlpha = alpha;
      ctx.save();
      ctx.translate(fx.x, fx.y);
      ctx.scale(fx.scale, fx.scale);
      if (fx.kind === 'heart') {
        ctx.fillStyle = '#fb7185';
        ctx.strokeStyle = '#0d0f14';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 4.5);
        ctx.bezierCurveTo(-7, -0.5, -7, -6.5, -3.2, -6.5);
        ctx.bezierCurveTo(-1.1, -6.5, 0, -4.5, 0, -4.2);
        ctx.bezierCurveTo(0, -4.5, 1.1, -6.5, 3.2, -6.5);
        ctx.bezierCurveTo(7, -6.5, 7, -0.5, 0, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#0d0f14';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(0, -5.5);
        ctx.lineTo(1.6, -1.6);
        ctx.lineTo(5.5, 0);
        ctx.lineTo(1.6, 1.6);
        ctx.lineTo(0, 5.5);
        ctx.lineTo(-1.6, 1.6);
        ctx.lineTo(-5.5, 0);
        ctx.lineTo(-1.6, -1.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  drawCommander(ctx, engine) {
    const c = engine.commander;
    const recoil = c.recoil || 0;
    const flash = c.flash || 0;
    const aimAngle = c.aimAngle ?? -Math.PI / 2;

    if (this.theme === 'arcade') {
      // Exact Reference Arcade Vektör Barricade Defender (olive-helmet soldier facing up road + active rifle!)
      const bonuses = computeCommanderBonuses(engine.state);
      const helmPal = COMMANDER_GEAR_SETS[bonuses.helmetSetId]?.palette || {
        helmetTop: '#9aa864',
        helmetMid: '#778548',
        helmetDark: '#556032',
        visor: '#4fd1ff',
        trim: '#c2ce8e',
      };
      const armorPal = COMMANDER_GEAR_SETS[bonuses.armorSetId]?.palette || {
        vestTop: '#899657',
        vestMid: '#6d7a42',
        vestDark: '#515c2f',
        trim: '#465028',
      };
      const isCrystalWep = bonuses.weaponSetId === 'crystal';
      const isCanyonWep = bonuses.weaponSetId === 'canyon';
      const breathe = Math.sin(engine.time * 3.4) * 0.65;

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      // Crisp grounded asphalt shadow beneath planted boots
      ctx.fillStyle = 'rgba(10, 12, 16, 0.40)';
      ctx.beginPath();
      ctx.ellipse(0, 15.2, 13.8, 5.4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Active aiming rifle extending past Commander's right shoulder toward incoming zombies
      ctx.save();
      ctx.translate(0, -3 + breathe * 0.4);
      ctx.rotate(aimAngle);
      const kick = recoil * 0.58;
      // Rifle receiver + handguard
      ctx.fillStyle = isCrystalWep ? '#3b4f70' : '#4a5360';
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(2.5 - kick, 5.7, 17.5, 4.8, 1.8);
      ctx.fill();
      ctx.stroke();
      // Rifle barrel tip
      ctx.fillStyle = isCrystalWep ? '#5bf0ff' : isCanyonWep ? '#f59e0b' : '#2c323b';
      ctx.beginPath();
      ctx.roundRect(19 - kick, 6.5, 6.5, 3.2, 1.1);
      ctx.fill();
      ctx.stroke();
      // Anchored 3-spike arcade muzzle flare (seamlessly connected to barrel tip & bullet tracer!)
      if (flash > 0.12) {
        const fLen = 8.5 + flash * 8.5;
        const bx = 25.0 - kick;
        const by = 8.1;
        // Outer warm flare spikes
        ctx.fillStyle = isCrystalWep ? 'rgba(91, 240, 255, 0.92)' : '#ffb82e';
        ctx.beginPath();
        ctx.moveTo(bx - 1, by - 1.8);
        ctx.lineTo(bx + fLen * 0.52, by - 5.2);
        ctx.lineTo(bx + fLen * 0.46, by - 1.8);
        ctx.lineTo(bx + fLen, by);
        ctx.lineTo(bx + fLen * 0.46, by + 1.8);
        ctx.lineTo(bx + fLen * 0.52, by + 5.2);
        ctx.lineTo(bx - 1, by + 1.8);
        ctx.closePath();
        ctx.fill();
        // Bright white-yellow inner core
        ctx.fillStyle = isCrystalWep ? '#e6fcff' : '#fff8b8';
        ctx.beginPath();
        ctx.moveTo(bx, by - 1.2);
        ctx.lineTo(bx + fLen * 0.62, by);
        ctx.lineTo(bx, by + 1.2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Sturdy military trouser legs & rounded brown combat boots (matching reference soldier!)
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.3;
      // Rounded brown combat boots
      ctx.fillStyle = '#6b4c32';
      ctx.beginPath();
      ctx.roundRect(-8.4, 9.8, 6.2, 6.6, 3);
      ctx.roundRect(2.2, 9.8, 6.2, 6.6, 3);
      ctx.fill();
      ctx.stroke();
      // Olive trouser legs connecting jacket to boots
      ctx.fillStyle = armorPal.vestDark;
      ctx.beginPath();
      ctx.roundRect(-8.0, 5.2, 5.6, 6.4, 2.2);
      ctx.roundRect(2.4, 5.2, 5.6, 6.4, 2.2);
      ctx.fill();
      ctx.stroke();

      // Articulated left & right armored shoulder / arm sleeves flanking the torso
      ctx.fillStyle = armorPal.vestMid;
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      // Left bracing arm sleeve
      ctx.roundRect(-14.8, -4.4 + breathe, 6.6, 10.6, 3.3);
      // Right rifle-supporting arm sleeve
      ctx.roundRect(8.2, -4.4 + breathe, 6.6, 10.6, 3.3);
      ctx.fill();
      ctx.stroke();

      // Military jacket torso (rear 3/4 view matching reference!)
      const vestGrad = ctx.createLinearGradient(0, -7, 0, 10);
      vestGrad.addColorStop(0, armorPal.vestTop);
      vestGrad.addColorStop(0.6, armorPal.vestMid);
      vestGrad.addColorStop(1, armorPal.vestDark);
      ctx.fillStyle = vestGrad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(-10.4, -5.6 + breathe, 20.8, 13.8, 4.8);
      ctx.fill();
      ctx.stroke();

      // Iconic detailed military backpack on back (top flap + center pouch pocket + strap seams!)
      ctx.fillStyle = armorPal.vestMid;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.roundRect(-7.6, -2.2 + breathe, 15.2, 11.4, 3);
      ctx.fill();
      ctx.stroke();
      // Backpack top lid flap
      ctx.fillStyle = armorPal.vestTop;
      ctx.beginPath();
      ctx.roundRect(-7.6, -2.2 + breathe, 15.2, 4.4, 2.2);
      ctx.fill();
      ctx.stroke();
      // Lower rear pouch pocket & buckle detail
      ctx.fillStyle = armorPal.vestDark;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.roundRect(-5.0, 3.2 + breathe, 10.0, 4.6, 1.5);
      ctx.fill();
      ctx.stroke();
      if (bonuses.armorSetId === 'crystal') {
        ctx.fillStyle = '#5bf0ff';
        ctx.beginPath();
        ctx.arc(0, 5.5 + breathe, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (bonuses.armorSetId === 'canyon') {
        ctx.fillStyle = '#f5b82e';
        ctx.fillRect(-3.0, 4.2 + breathe, 6.0, 2.2);
      } else {
        // Subtle twin pack straps on top lid
        ctx.fillStyle = armorPal.trim || '#465028';
        ctx.fillRect(-4.4, -1.2 + breathe, 1.8, 3.0);
        ctx.fillRect(2.6, -1.2 + breathe, 1.8, 3.0);
      }

      // Sculpted M1 Military Helmet (domed crown + flared ear-guards + curved bottom rim matching reference!)
      const hy = breathe * 0.65;
      const helmGrad = ctx.createLinearGradient(0, -22 + hy, 0, -3 + hy);
      helmGrad.addColorStop(0, helmPal.helmetTop);
      helmGrad.addColorStop(0.58, helmPal.helmetMid);
      helmGrad.addColorStop(1, helmPal.helmetDark);
      ctx.fillStyle = helmGrad;
      ctx.strokeStyle = '#0e1116';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-11.0, -7.2 + hy);
      ctx.bezierCurveTo(-11.4, -15.8 + hy, -7.6, -21.4 + hy, 0, -21.4 + hy);
      ctx.bezierCurveTo(7.6, -21.4 + hy, 11.4, -15.8 + hy, 11.0, -7.2 + hy);
      ctx.quadraticCurveTo(11.9, -5.2 + hy, 9.6, -4.6 + hy);
      ctx.quadraticCurveTo(0, -3.2 + hy, -9.6, -4.6 + hy);
      ctx.quadraticCurveTo(-11.9, -5.2 + hy, -11.0, -7.2 + hy);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle M1 helmet rim band along back lip
      ctx.strokeStyle = 'rgba(14, 17, 22, 0.32)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-9.4, -6.5 + hy);
      ctx.quadraticCurveTo(0, -5.2 + hy, 9.4, -6.5 + hy);
      ctx.stroke();

      // Soft top-left specular dome highlight
      ctx.strokeStyle = helmPal.trim || '#c3cf91';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(-0.6, -11.2 + hy, 7.2, -Math.PI * 0.84, -Math.PI * 0.28);
      ctx.stroke();

      if (bonuses.helmetSetId === 'crystal') {
        // Crystal crown accent on helmet
        ctx.fillStyle = '#5bf0ff';
        ctx.strokeStyle = '#0e1116';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(0, -23.0 + hy);
        ctx.lineTo(3.8, -15.2 + hy);
        ctx.lineTo(-3.8, -15.2 + hy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      drawCommanderRankInsignia(ctx, bonuses.rankInfo?.rank || 0, hy);

      ctx.restore();
      return;
    }
  }

  drawDrones(ctx, engine) {
    const droneSprite = this.unitSprites.drone;
    for (const d of engine.drones) {
      const hoverY = Math.sin(engine.time * 9 + d.angle) * 2.2;
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath();
      ctx.ellipse(d.x, d.y + 13, 9, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      if (droneSprite && droneSprite.complete && droneSprite.naturalWidth > 0) {
        ctx.save();
        ctx.translate(d.x, d.y + hoverY);
        ctx.rotate(Math.sin(engine.time * 3 + d.angle) * 0.2);
        ctx.drawImage(droneSprite, -14, -14, 28, 28);
        ctx.restore();
      } else {
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.arc(d.x, d.y + hoverY, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  drawCraters(ctx, engine) {
    if (!engine.craters || engine.craters.length === 0) return;
    for (const c of engine.craters) {
      const alpha = Math.min(1, (c.life / c.maxLife) * 2.2);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(c.x, c.y);

      // Foreshortened scorched crater bowl
      ctx.save();
      ctx.scale(1, 0.48);
      const rimGrad = ctx.createRadialGradient(0, 0, c.radius * 0.2, 0, 0, c.radius);
      rimGrad.addColorStop(0, 'rgba(8, 10, 14, 0.82)');
      rimGrad.addColorStop(0.58, 'rgba(20, 24, 34, 0.58)');
      rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = c.isT2 ? 'rgba(56, 189, 248, 0.45)' : 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.6;
      const cracks = 8;
      for (let i = 0; i < cracks; i++) {
        const ang = (Math.PI * 2 * i) / cracks + c.seed * 6;
        const rInner = c.radius * 0.25;
        const rMid = c.radius * (0.58 + ((i * 7) % 3) * 0.08);
        const rOuter = c.radius * 0.96;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * rInner, Math.sin(ang) * rInner);
        ctx.lineTo(Math.cos(ang + 0.14) * rMid, Math.sin(ang + 0.14) * rMid);
        ctx.lineTo(Math.cos(ang - 0.08) * rOuter, Math.sin(ang - 0.08) * rOuter);
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
    }
  }

  drawShockwaves(ctx, engine) {
    if (!engine.shockwaves) return;
    for (const sw of engine.shockwaves) {
      const progress = Math.max(0, Math.min(1, 1 - sw.life / sw.maxLife));
      const r = Math.max(0.1, sw.radius * progress);
      ctx.save();
      ctx.strokeStyle = sw.color;
      ctx.globalAlpha = Math.max(0, (1 - progress) * 0.78);
      ctx.lineWidth = 3.2 * (1 - progress) + 1;
      ctx.beginPath();
      if (sw.perspective) {
        ctx.ellipse(sw.x, sw.y, r, r * 0.48, 0, 0, Math.PI * 2);
      } else {
        ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      }
      ctx.stroke();
      if (sw.perspective && r > 12) {
        ctx.globalAlpha = Math.max(0, (1 - progress) * 0.42);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(sw.x, sw.y, r * 0.68, r * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawProjectiles(ctx, engine) {
    for (const p of engine.projectiles) {
      const ang = p.angle !== undefined ? p.angle : Math.atan2(p.vy, p.vx);
      const ammo = p.ammoType || (p.isRocket ? 'rocket' : 'pistol');

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang);

      if (ammo === 'buckshot' || ammo === 'slug_buck') {
        // Real lead/steel shotgun buckshot pellets with smoky powder streak
        const isGold = ammo === 'slug_buck';
        const wakeGrad = this._getProjWakeGrad(
          ctx,
          isGold ? 'buck_gold' : 'buck_lead',
          -11,
          0,
          [
            [0, 'rgba(180, 172, 160, 0)'],
            [1, isGold ? 'rgba(251, 191, 36, 0.34)' : 'rgba(214, 211, 209, 0.32)'],
          ]
        );
        ctx.strokeStyle = wakeGrad;
        ctx.lineWidth = isGold ? 1.8 : 1.4;
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.lineTo(-1, 0);
        ctx.stroke();

        const r = isGold ? 2.45 : 2.15;
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(0, 0, r + 0.65, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isGold ? '#d97706' : '#52525b';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isGold ? '#fef08a' : '#d4d4d8';
        ctx.beginPath();
        ctx.arc(0.55, -0.65, r * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (ammo === 'rocket') {
        // Real RPG-7 physical warhead with rear stabilizer fins & thruster flame
        const flicker = 0.8 + Math.sin(engine.time * 65 + p.x) * 0.25;
        // Rocket thruster flame cone
        ctx.fillStyle = 'rgba(249, 115, 22, 0.85)';
        ctx.beginPath();
        ctx.moveTo(-8, -2.2);
        ctx.lineTo(-8 - 9 * flicker, 0);
        ctx.lineTo(-8, 2.2);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.moveTo(-8, -1.2);
        ctx.lineTo(-8 - 4.8 * flicker, 0);
        ctx.lineTo(-8, 1.2);
        ctx.closePath();
        ctx.fill();

        // Stabilizer fins
        ctx.fillStyle = '#334155';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(-8.5, -1.2);
        ctx.lineTo(-10.5, -4.4);
        ctx.lineTo(-6.2, -1.4);
        ctx.moveTo(-8.5, 1.2);
        ctx.lineTo(-10.5, 4.4);
        ctx.lineTo(-6.2, 1.4);
        ctx.fill();
        ctx.stroke();

        // Tail propellant tube
        ctx.fillStyle = '#64748b';
        ctx.fillRect(-8.5, -1.4, 7.5, 2.8);

        // Flared olive-drab RPG warhead body
        ctx.fillStyle = '#4d6b3c';
        ctx.strokeStyle = '#141a12';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(-1.5, -1.7);
        ctx.lineTo(1.8, -3.3);
        ctx.lineTo(6.8, -1.2);
        ctx.lineTo(8.5, 0);
        ctx.lineTo(6.8, 1.2);
        ctx.lineTo(1.8, 3.3);
        ctx.lineTo(-1.5, 1.7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Steel nose fuse tip & highlight
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(6.2, -1.0);
        ctx.lineTo(9.0, 0);
        ctx.lineTo(6.2, 1.0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(0.8, -2.0, 4.2, 0.85);
      } else if (ammo === 'thermobaric') {
        // Heavy dark-gunmetal bunker-buster thermobaric shell
        const flicker = 0.8 + Math.cos(engine.time * 58 + p.y) * 0.26;
        ctx.fillStyle = 'rgba(234, 88, 12, 0.88)';
        ctx.beginPath();
        ctx.moveTo(-8.5, -2.8);
        ctx.lineTo(-8.5 - 11.5 * flicker, 0);
        ctx.lineTo(-8.5, 2.8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.moveTo(-8.5, -1.5);
        ctx.lineTo(-8.5 - 6 * flicker, 0);
        ctx.lineTo(-8.5, 1.5);
        ctx.closePath();
        ctx.fill();

        // Heavy steel fins
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.moveTo(-8.5, -2);
        ctx.lineTo(-10.5, -5.2);
        ctx.lineTo(-5.5, -2.2);
        ctx.moveTo(-8.5, 2);
        ctx.lineTo(-10.5, 5.2);
        ctx.lineTo(-5.5, 2.2);
        ctx.fill();

        // Heavy ordnance casing
        ctx.fillStyle = '#27272a';
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-8.5, -2.6);
        ctx.lineTo(4.5, -3.4);
        ctx.quadraticCurveTo(9.5, -2.2, 10.2, 0);
        ctx.quadraticCurveTo(9.5, 2.2, 4.5, 3.4);
        ctx.lineTo(-8.5, 2.6);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Glowing thermobaric charge band & copper nose cap
        ctx.fillStyle = '#f97316';
        ctx.fillRect(0.8, -3.1, 2.6, 6.2);
        ctx.fillStyle = '#e879f9';
        ctx.fillRect(1.5, -2.4, 1.2, 4.8);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(8.0, 0, 1.8, -Math.PI / 2, Math.PI / 2);
        ctx.fill();
      } else if (ammo === 'sniper') {
        // .50 BMG Armor-Piercing round + crisp supersonic vapor wake
        const wakeGrad = this._getProjWakeGrad(ctx, 'sniper', -38, -4, [
          [0, 'rgba(226, 232, 240, 0)'],
          [0.65, 'rgba(226, 232, 240, 0.24)'],
          [1, 'rgba(248, 250, 252, 0.5)'],
        ]);
        ctx.strokeStyle = wakeGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-38, 0);
        ctx.lineTo(-5, 0);
        ctx.stroke();

        // Subtle supersonic mach shock arc
        ctx.strokeStyle = 'rgba(241, 245, 249, 0.42)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(-5, 0, 4.5, -0.75, 0.75);
        ctx.stroke();

        // Heavy .50 cal physical round (brass jacket + hardened dark-steel AP tip)
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.moveTo(-6.2, -2.1);
        ctx.lineTo(1.5, -2.1);
        ctx.lineTo(8.2, 0);
        ctx.lineTo(1.5, 2.1);
        ctx.lineTo(-6.2, 2.1);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#d4a24c';
        ctx.fillRect(-5.4, -1.45, 6.8, 2.9);

        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.moveTo(1.2, -1.45);
        ctx.lineTo(7.2, 0);
        ctx.lineTo(1.2, 1.45);
        ctx.closePath();
        ctx.fill();

        // Metallic glint + hot rear base
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-4.0, -1.0, 5.2, 0.65);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-6.0, -1.0, 1.4, 2.0);
      } else if (ammo === 'railgun') {
        // Superheated hypervelocity tungsten dart + ionized mach rings
        const wakeGrad = this._getProjWakeGrad(ctx, 'railgun', -34, -4, [
          [0, 'rgba(251, 146, 60, 0)'],
          [1, 'rgba(254, 215, 170, 0.55)'],
        ]);
        ctx.strokeStyle = wakeGrad;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(-34, 0);
        ctx.lineTo(-5, 0);
        ctx.stroke();

        // Ionized shock rings trailing behind the sabot
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.55)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.ellipse(-6, 0, 1.5, 4.2, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(253, 186, 116, 0.32)';
        ctx.beginPath();
        ctx.ellipse(-15, 0, 1.2, 3.0, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Physical white-hot tungsten penetrator dart
        ctx.fillStyle = '#9a3412';
        ctx.beginPath();
        ctx.moveTo(-6.5, -2.2);
        ctx.lineTo(2.5, -1.8);
        ctx.lineTo(9.5, 0);
        ctx.lineTo(2.5, 1.8);
        ctx.lineTo(-6.5, 2.2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.moveTo(-5.2, -1.3);
        ctx.lineTo(3.0, -1.1);
        ctx.lineTo(8.5, 0);
        ctx.lineTo(3.0, 1.1);
        ctx.lineTo(-5.2, 1.3);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-3.5, -0.55, 9.0, 1.1);
      } else if (ammo === 'cosmic') {
        // Starbreaker compact physical-crystalline dart with stabilizer barbs
        const wakeGrad = this._getProjWakeGrad(ctx, 'cosmic', -22, -3, [
          [0, 'rgba(45, 212, 191, 0)'],
          [1, 'rgba(94, 234, 212, 0.45)'],
        ]);
        ctx.strokeStyle = wakeGrad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-22, 0);
        ctx.lineTo(-3, 0);
        ctx.stroke();

        // Dark obsidian-steel dart with teal crystalline core
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.moveTo(-6.0, -2.8);
        ctx.lineTo(-1.5, -1.6);
        ctx.lineTo(7.5, 0);
        ctx.lineTo(-1.5, 1.6);
        ctx.lineTo(-6.0, 2.8);
        ctx.lineTo(-3.8, 0);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#2dd4bf';
        ctx.beginPath();
        ctx.moveTo(-3.2, -1.2);
        ctx.lineTo(6.2, 0);
        ctx.lineTo(-3.2, 1.2);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#f0fdfa';
        ctx.beginPath();
        ctx.moveTo(-1.5, -0.55);
        ctx.lineTo(5.0, 0);
        ctx.lineTo(-1.5, 0.55);
        ctx.closePath();
        ctx.fill();
      } else {
        // Conventional brass & copper jacketed bullets: pistol (9mm/.45), rifle (5.56/7.62), minigun (hot tracer)
        const isPistol = ammo === 'pistol';
        const isMinigun = ammo === 'minigun';
        const isArcade = this.theme === 'arcade';
        const wakeLen = isArcade ? (isPistol ? 26 : isMinigun ? 40 : 34) : (isPistol ? 14 : isMinigun ? 24 : 20);
        const bodyLen = isPistol ? 4.2 : 5.8;
        const tipLen = isPistol ? 3.8 : 5.0;
        const halfH = isPistol ? 1.65 : 1.6;

        // Crisp tapered comic cream-gold tracer streak in Arcade (matching Reference #1!)
        const wakeKey = `${isArcade ? 'a' : 't'}_${isPistol ? 'p' : isMinigun ? 'm' : 'r'}`;
        const wakeGrad = this._getProjWakeGrad(ctx, wakeKey, -bodyLen - wakeLen, -bodyLen, [
          [0, 'rgba(255, 248, 220, 0)'],
          [
            1,
            isArcade
              ? 'rgba(255, 247, 214, 0.85)'
              : isMinigun ? 'rgba(251, 146, 60, 0.48)' : isPistol ? 'rgba(245, 224, 175, 0.28)' : 'rgba(253, 224, 130, 0.36)',
          ],
        ]);
        ctx.strokeStyle = wakeGrad;
        ctx.lineWidth = isArcade ? (isPistol ? 1.8 : 2.2) : (isPistol ? 1.3 : 1.55);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-bodyLen - wakeLen, 0);
        ctx.lineTo(-bodyLen + 0.5, 0);
        ctx.stroke();

        // Dark steel outline for crisp readability against desert asphalt
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.moveTo(-bodyLen - 0.6, -halfH - 0.55);
        ctx.lineTo(0.4, -halfH - 0.55);
        ctx.quadraticCurveTo(tipLen * 0.72, -halfH * 0.65, tipLen + 0.7, 0);
        ctx.quadraticCurveTo(tipLen * 0.72, halfH * 0.65, 0.4, halfH + 0.55);
        ctx.lineTo(-bodyLen - 0.6, halfH + 0.55);
        ctx.closePath();
        ctx.fill();

        // Brass rear jacket
        ctx.fillStyle = '#d4a24c';
        ctx.fillRect(-bodyLen, -halfH, bodyLen + 0.4, halfH * 2);

        // Copper pointed FMJ ogive nose
        ctx.fillStyle = isMinigun ? '#ea580c' : '#d97736';
        ctx.beginPath();
        ctx.moveTo(0.2, -halfH);
        ctx.quadraticCurveTo(tipLen * 0.68, -halfH * 0.58, tipLen, 0);
        ctx.quadraticCurveTo(tipLen * 0.68, halfH * 0.58, 0.2, halfH);
        ctx.closePath();
        ctx.fill();

        // Top metallic specular glint
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(-bodyLen + 0.6, -halfH + 0.25, bodyLen + tipLen * 0.35, 0.65);

        // Subtle incandescent tracer base on rifle & minigun rounds
        if (!isPistol) {
          ctx.fillStyle = isMinigun ? '#fb923c' : '#fde047';
          ctx.fillRect(-bodyLen - 0.6, -halfH * 0.68, 1.3, halfH * 1.36);
        }
      }

      ctx.restore();
    }

    // Enemy acid projectiles
    if (Array.isArray(engine.enemyProjectiles) && engine.enemyProjectiles.length > 0) {
      for (const p of engine.enemyProjectiles) {
        const ang = Math.atan2(p.vy, p.vx);
        const tx = p.x - Math.cos(ang) * 11;
        const ty = p.y - Math.sin(ang) * 11;
        ctx.save();
        ctx.strokeStyle = 'rgba(132, 204, 22, 0.45)';
        ctx.lineWidth = 4.0;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.fillStyle = '#0d0f14';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#a3e635';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ecfccb';
        ctx.beginPath();
        ctx.arc(p.x - 1, p.y - 1, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  drawLightningArcs(ctx, engine) {
    if (!engine.lightningArcs || engine.lightningArcs.length === 0) return;
    for (const arc of engine.lightningArcs) {
      const alpha = Math.max(0, arc.life / arc.maxLife);
      const dx = arc.x2 - arc.x1;
      const dy = arc.y2 - arc.y1;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len;
      const ny = dx / len;
      const pts = [{ x: arc.x1, y: arc.y1 }];
      const segs = 4;
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const jag = Math.sin(arc.seed * 40 + s * 7.3 + engine.time * 45) * 6.5;
        pts.push({
          x: arc.x1 + dx * t + nx * jag,
          y: arc.y1 + dy * t + ny * jag,
        });
      }
      pts.push({ x: arc.x2, y: arc.y2 });

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.lineWidth = 3.6;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
      ctx.stroke();

      ctx.strokeStyle = '#f0f9ff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawParticles(ctx, engine) {
    for (const p of engine.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      if (p.isSmoke) {
        ctx.save();
        ctx.globalAlpha = alpha * 0.34;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.isShell) {
        const z = p.z || 0;
        const a = Math.min(1, alpha * 1.6);
        // Ground shadow beneath airborne shell casing
        if (z > 0.5) {
          ctx.save();
          ctx.globalAlpha = a * 0.34;
          ctx.fillStyle = '#090d14';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y + 1.5, 2.2, 1.0, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(p.x, p.y - z);
        ctx.rotate(p.rot || 0);
        const w = p.size || 3.2;
        const h = p.isShotgunHull ? 2.2 : 1.65;
        ctx.fillStyle = '#1c1917';
        ctx.fillRect(-w / 2 - 0.5, -h / 2 - 0.5, w + 1, h + 1);
        ctx.fillStyle = p.color;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        // Brass primer base on shotgun hulls / highlight on brass shells
        ctx.fillStyle = p.isShotgunHull ? '#eab308' : '#fef3c7';
        ctx.fillRect(-w / 2, -h / 2, w * 0.35, h);
        ctx.restore();
      } else if (p.isChunk) {
        const z = p.z || 0;
        const a = Math.min(1, alpha * 1.45);
        if (z > 0.5) {
          ctx.save();
          ctx.globalAlpha = a * 0.36;
          ctx.fillStyle = '#090d14';
          ctx.beginPath();
          ctx.ellipse(p.x, p.y + 2, p.size * 0.58, p.size * 0.28, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(p.x, p.y - z);
        ctx.rotate(p.rot || 0);
        const s = p.size || 3.4;
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-s * 0.62, -s * 0.44, s * 1.24, s * 0.88);
        ctx.fillStyle = p.color;
        ctx.fillRect(-s * 0.48, -s * 0.32, s * 0.96, s * 0.64);
        ctx.restore();
      } else if (p.isSpark) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.028, p.y - p.vy * 0.028);
        ctx.stroke();
        ctx.restore();
      } else if (p.isMote) {
        const s = p.size * (0.6 + alpha * 0.5);
        const sOuter = s * 1.65;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.28;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - sOuter * 1.3);
        ctx.lineTo(p.x + sOuter, p.y);
        ctx.lineTo(p.x, p.y + sOuter * 1.3);
        ctx.lineTo(p.x - sOuter, p.y);
        ctx.closePath();
        ctx.fill();

        ctx.globalAlpha = alpha * 0.92;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - s * 1.3);
        ctx.lineTo(p.x + s, p.y);
        ctx.lineTo(p.x, p.y + s * 1.3);
        ctx.lineTo(p.x - s, p.y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  drawSplats(ctx, engine) {
    if (!engine.splats || engine.splats.length === 0) return;
    for (const s of engine.splats) {
      const fade = Math.min(1, s.life / Math.min(2.2, s.maxLife));
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      // Secondary organic droplets around main splat
      const d1 = s.rx * 0.85;
      const d2 = s.ry * 0.9;
      ctx.beginPath();
      ctx.ellipse(d1 * (s.seed > 0.5 ? 1 : -1), d2 * 0.45, s.rx * 0.36, s.ry * 0.34, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-d1 * 0.65, -d2 * 0.55, s.rx * 0.28, s.ry * 0.25, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawFloatingTexts(ctx, engine) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const isArcade = this.theme === 'arcade';
    const list = isArcade && engine.floatingTexts.length > 10
      ? engine.floatingTexts.slice(-10)
      : engine.floatingTexts;
    for (const ft of list) {
      const prog = 1 - ft.life / ft.maxLife;
      const alpha = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.45));
      const pop = prog < 0.16
        ? (ft.isCrit ? 1.48 - (prog / 0.16) * 0.42 : 1.22 - (prog / 0.16) * 0.22)
        : (ft.isCrit ? 1.06 : 1.0);
      const fontSize = isArcade
        ? (ft.isCrit ? 12 : ft.isBig ? 10.5 : 9.2)
        : (ft.isCrit ? 15 : ft.isBig ? 13 : 11.5);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(ft.x, ft.y - (isArcade ? 10 : 0));
      ctx.scale(pop, pop);
      ctx.font = `900 ${fontSize}px "Segoe UI", sans-serif`;
      ctx.lineWidth = isArcade ? (ft.isCrit ? 2.6 : 2.0) : (ft.isCrit ? 3.2 : 2.4);
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(9, 13, 22, 0.92)';

      if (isArcade) {
        let parsed = ft._parsed;
        if (!parsed) {
          const raw = ft.text;
          const hasCoin = /🪙/.test(raw);
          const hasCore = /🔷/.test(raw);
          const cleaned = raw
            .replace(/🪙/g, '')
            .replace(/🦴/g, ' KEMİK')
            .replace(/🔷/g, ' ÇEKİRDEK')
            .replace(/🔑/g, ' ANAHTAR')
            .replace(/[🛡⚡🔥💥🎖️]/gu, '')
            .replace(/\uFE0F/g, '')
            .replace(/\s{2,}/g, ' ')
            .trim();
          const halfW = (hasCoin || hasCore) ? ctx.measureText(cleaned).width * 0.5 : 0;
          parsed = { text: cleaned, hasCoin, hasCore, halfW };
          ft._parsed = parsed;
        }

        ctx.strokeText(parsed.text, 0, 0);
        ctx.fillStyle = ft.color;
        ctx.fillText(parsed.text, 0, 0);

        if (parsed.hasCoin || parsed.hasCore) {
          const dotX = parsed.halfW + 5;
          ctx.fillStyle = parsed.hasCore ? '#4ad8ff' : '#f7c844';
          ctx.strokeStyle = '#0d0f14';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          if (parsed.hasCore) {
            ctx.moveTo(dotX, -3.5);
            ctx.lineTo(dotX + 3.2, 0);
            ctx.lineTo(dotX, 3.5);
            ctx.lineTo(dotX - 3.2, 0);
            ctx.closePath();
          } else {
            ctx.arc(dotX, 0, 3.2, 0, Math.PI * 2);
          }
          ctx.fill();
          ctx.stroke();
        }
      } else {
        ctx.strokeText(ft.text, 0, 0);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, 0, 0);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.textBaseline = 'alphabetic';
  }

  drawComboBanner(ctx, engine) {
    const b = engine.comboBanner;
    if (!b) return;
    const isArcade = this.theme === 'arcade';
    const elapsed = b.maxLife - b.life;
    const pop = elapsed < 0.14 ? 0.65 + (elapsed / 0.14) * 0.48 : Math.max(1.0, 1.13 - (elapsed - 0.14) * 0.4);
    const alpha = Math.max(0, Math.min(1, b.life / 0.28));
    const y = 78 - elapsed * 14;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(WORLD_W / 2, y);
    ctx.scale(pop, pop);
    if (isArcade) {
      const cleanBanner = b.text.replace(/[💥🛡⚡🔥]/gu, '').replace(/\uFE0F/g, '').trim();
      ctx.font = '900 12px "Segoe UI", sans-serif';
      const pillW = Math.min(184, Math.max(120, ctx.measureText(cleanBanner).width + 26));
      const pillH = 26;
      ctx.fillStyle = '#242934';
      ctx.strokeStyle = '#0d0f14';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect(-pillW * 0.5, -pillH * 0.5, pillW, pillH, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = b.color || '#ffe164';
      ctx.fillRect(-pillW * 0.5 + 3, -pillH * 0.5 + 3, 4, pillH - 6);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#0d0f14';
      ctx.strokeText(cleanBanner, 2, 0.5);
      ctx.fillStyle = b.color || '#fff8de';
      ctx.fillText(cleanBanner, 2, 0.5);
    } else {
      ctx.font = '900 17px "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(10, 14, 24, 0.94)';
      ctx.strokeText(b.text, 0, 0);
      ctx.fillStyle = b.color;
      ctx.fillText(b.text, 0, 0);
    }
    ctx.restore();
  }

  drawBossEntranceOverlay(ctx, engine) {
    if (engine.bossVignette > 0) {
      ctx.save();
      const vigGrad = ctx.createRadialGradient(WORLD_W / 2, WORLD_H / 2, WORLD_W * 0.28, WORLD_W / 2, WORLD_H / 2, WORLD_H * 0.72);
      vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vigGrad.addColorStop(1, engine.bossVignetteColor === '#22d3ee'
        ? `rgba(14, 165, 233, ${engine.bossVignette * 0.34})`
        : `rgba(220, 38, 38, ${engine.bossVignette * 0.34})`);
      ctx.fillStyle = vigGrad;
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.restore();
    }

    const banner = engine.bossBanner;
    if (!banner) return;
    const elapsed = banner.maxLife - banner.life;
    const enterT = Math.min(1, elapsed / 0.22);
    const exitT = Math.min(1, banner.life / 0.30);
    const alpha = Math.max(0, Math.min(enterT, exitT));
    const slideOffset = (1 - enterT) * -28;
    const isT2 = banner.tier >= 2;
    const isArcade = this.theme === 'arcade';

    if (isArcade) {
      const boxW = 190;
      const boxH = 48;
      const bx = (WORLD_W - boxW) / 2;
      const by = 104 + slideOffset;
      ctx.save();
      ctx.globalAlpha = alpha;
      // Offset bottom comic shadow lip
      ctx.fillStyle = '#0d0f14';
      ctx.beginPath();
      ctx.roundRect(bx, by + 3, boxW, boxH, 11);
      ctx.fill();

      const grad = ctx.createLinearGradient(bx, by, bx, by + boxH);
      if (isT2) {
        grad.addColorStop(0, '#2a85d4');
        grad.addColorStop(0.6, '#1c63ab');
        grad.addColorStop(1, '#12467c');
      } else {
        grad.addColorStop(0, '#df4c3d');
        grad.addColorStop(0.6, '#b73227');
        grad.addColorStop(1, '#8b2119');
      }
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#0d0f14';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.roundRect(bx, by, boxW, boxH, 11);
      ctx.fill();
      ctx.stroke();

      // Top highlight gloss strip
      ctx.fillStyle = 'rgba(255, 250, 224, 0.24)';
      ctx.beginPath();
      ctx.roundRect(bx + 4, by + 2.5, boxW - 8, 5, 3);
      ctx.fill();

      // Drawn canvas badge on left (no OS emojis!)
      const badgeX = bx + 20;
      const badgeY = by + boxH / 2;
      ctx.fillStyle = isT2 ? '#5ce8ff' : '#fbbf24';
      ctx.strokeStyle = '#0d0f14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (isT2) {
        ctx.moveTo(badgeX, badgeY - 10);
        ctx.lineTo(badgeX + 9, badgeY - 3);
        ctx.lineTo(badgeX + 6, badgeY + 9);
        ctx.lineTo(badgeX - 6, badgeY + 9);
        ctx.lineTo(badgeX - 9, badgeY - 3);
        ctx.closePath();
      } else {
        ctx.moveTo(badgeX, badgeY - 9.5);
        ctx.lineTo(badgeX + 10, badgeY + 8.5);
        ctx.lineTo(badgeX - 10, badgeY + 8.5);
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
      if (!isT2) {
        ctx.fillStyle = '#0d0f14';
        ctx.fillRect(badgeX - 1.3, badgeY - 3.5, 2.6, 5.5);
        ctx.beginPath();
        ctx.arc(badgeX, badgeY + 5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      const tx = bx + boxW * 0.56;
      ctx.textAlign = 'center';
      ctx.lineJoin = 'round';
      ctx.font = '900 9.2px "Segoe UI", sans-serif';
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = '#0d0f14';
      const kickerTxt = banner.role === 'lord'
        ? 'BÖLGE LORDU İNDİ'
        : banner.role === 'vanguard'
          ? 'ÖNCÜ BOSS İNDİ'
          : isT2 ? 'KADEME II • ELİT BOSS' : 'KADEME I • BOSS İNDİ';
      ctx.strokeText(kickerTxt, tx, by + 17.5);
      ctx.fillStyle = isT2 ? '#a8f5ff' : '#ffe47a';
      ctx.fillText(kickerTxt, tx, by + 17.5);

      ctx.font = '900 12.5px "Segoe UI", sans-serif';
      ctx.lineWidth = 3;
      const bossLabel = banner.name.toLocaleUpperCase('tr-TR');
      ctx.strokeText(bossLabel, tx, by + 36);
      ctx.fillStyle = '#fff9e6';
      ctx.fillText(bossLabel, tx, by + 36);
      ctx.restore();
      return;
    }

    const accent = isT2 ? '#22d3ee' : '#ef4444';
    const boxW = 248;
    const boxH = 44;
    const bx = (WORLD_W - boxW) / 2;
    const by = 108 + slideOffset;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(12, 16, 24, 0.92)';
    ctx.strokeStyle = '#090b10';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, boxW, boxH, 7);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(bx + 2, by + 2, boxW - 4, boxH - 4, 5.5);
    ctx.stroke();

    // Accent side stripes
    ctx.fillStyle = accent;
    ctx.fillRect(bx + 4, by + 6, 4, boxH - 12);
    ctx.fillRect(bx + boxW - 8, by + 6, 4, boxH - 12);

    ctx.textAlign = 'center';
    ctx.font = '900 9.5px "Segoe UI", sans-serif';
    ctx.fillStyle = isT2 ? '#67e8f9' : '#fca5a5';
    ctx.fillText(
      banner.role === 'lord'
        ? '⚠️ BÖLGE LORDU İNDİ'
        : banner.role === 'vanguard'
          ? '⚠️ ÖNCÜ BOSS İNDİ'
          : isT2 ? '💎 KADEME II • ELİT BOSS İNDİ' : '⚠️ KADEME I • BOSS İNDİ',
      WORLD_W / 2,
      by + 16.5
    );

    ctx.font = '900 13px "Segoe UI", sans-serif';
    ctx.fillStyle = '#fffaf0';
    ctx.fillText(banner.name.toLocaleUpperCase('tr-TR'), WORLD_W / 2, by + 34);
    ctx.restore();
  }
}
