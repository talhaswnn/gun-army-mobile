// ============================================================================
// Gun Army — Unified PixiJS v8 2.5D WebGL Renderer (with Legacy Canvas2D fallback)
// Reuses existing assets/, procedural biome terrain baker, articulated enemy
// rigs (computeArcadeEnemyPose), and 14 Arcade Vektör weapon sprites.
// ============================================================================

import * as PIXI from '../vendor/pixi.min.js';
import {
  COMMANDER_GEAR_SETS,
  computeCommanderBonuses,
  getActiveWeaponSpecs,
  getRegionProgressForWave,
  PET_DEFS,
  PETS_BY_ID,
  WEAPONS_BY_ID,
} from './data.js?v=191';
import { BASE_Y, getSlotPosition, ROAD_LEFT, ROAD_RIGHT, WORLD_H, WORLD_W } from './engine.js?v=193';
import { getArcadeWeaponSprite } from './arcadeWeapons.js?v=133';
import { ARCADE_RIG_IDS, ARCADE_RIG_SPECS, computeArcadeEnemyPose } from './arcadeEnemies.js?v=190';
import { getArcadeCoreDataUrl } from './arcadeUiArt.js?v=184';
import {
  BASE_WEAPON_SPRITES,
  BENCH_CORNER_OVERLAP,
  BIOME_ARCADE_PALETTES,
  ENEMY_ASPECT,
  getSlotEvoTier,
  LegacyCanvasRenderer,
  TERRAIN_SHAKE_BLEED,
  WEAPON_DRAW_WIDTH,
} from './rendererLegacy.js?v=193';
import {
  bakeCommanderBodyTexture,
  bakeCommanderRifleTexture,
  BIOME_AMBIENT_PROFILES,
  cleanArcadeText,
  createFxTextureAtlas,
  makeCanvasTexture,
  parseCssColor,
} from './rendererTextures.js?v=188';

const INK_HEX = 0x0e1116;
const DARK_INK_HEX = 0x0d0f14;
const WHITE_HEX = 0xffffff;

const DEFAULT_HELM_PAL = {
  helmetTop: '#9aa864',
  helmetMid: '#778548',
  helmetDark: '#556032',
  visor: '#4fd1ff',
  trim: '#c2ce8e',
};
const DEFAULT_ARMOR_PAL = {
  vestTop: '#899657',
  vestMid: '#6d7a42',
  vestDark: '#515c2f',
  trim: '#465028',
};

const PAD_RARITY_GLOW_HEX = {
  common: 0x9ca3af,
  uncommon: 0x4ade80,
  rare: 0x38bdf8,
  epic: 0xc084fc,
  legendary: 0xfbbf24,
  mythic: 0xfb7185,
  ancient: 0xfb923c,
  chaos: 0xe879f9,
  cosmic: 0x2dd4bf,
};

const MAX_AMBIENT_POOL = 50;

function makeSpritePool(container, defaultTex, blendMode = 'normal') {
  const items = [];
  let count = 0;
  return {
    begin() {
      count = 0;
    },
    next(tex = defaultTex) {
      let s = items[count];
      if (!s) {
        s = new PIXI.Sprite(tex);
        s.anchor.set(0.5);
        s.blendMode = blendMode;
        container.addChild(s);
        items.push(s);
      } else if (s.texture !== tex) {
        s.texture = tex;
      }
      s.visible = true;
      count++;
      return s;
    },
    end() {
      for (let i = count; i < items.length; i++) {
        items[i].visible = false;
      }
    },
    get activeCount() {
      return count;
    },
    items,
  };
}

function setTextCached(textObj, nextText, fillHex, fontSize, strokeWidth) {
  if (textObj._lastText !== nextText) {
    textObj.text = nextText;
    textObj._lastText = nextText;
  }
  const style = textObj.style;
  if (fillHex !== undefined && textObj._lastFill !== fillHex) {
    style.fill = fillHex;
    textObj._lastFill = fillHex;
  }
  if (fontSize !== undefined && textObj._lastSize !== fontSize) {
    style.fontSize = fontSize;
    textObj._lastSize = fontSize;
  }
  if (strokeWidth !== undefined && textObj._lastStrokeW !== strokeWidth) {
    style.stroke = { color: 0x090d16, width: strokeWidth, join: 'round' };
    textObj._lastStrokeW = strokeWidth;
  }
}

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.viewW = 0;
    this.viewH = 0;
    this.theme = 'arcade';
    this.biomeId = 'desert';
    this.previewBiomeId = null;

    this._ready = false;
    this._initFailed = false;
    this._fallback = null;
    this.app = null;
    this.terrainCache = null;
    this.terrainCacheBleed = TERRAIN_SHAKE_BLEED;
    this.terrainCacheDirty = true;
    this._terrainTexture = null;

    // Asset HTML Images (shared directly with offscreen terrain baker!)
    this.weaponSprites = {};
    for (const id of BASE_WEAPON_SPRITES) {
      const img = new Image();
      img.src = `./assets/weapons/${id}.png`;
      this.weaponSprites[id] = img;
    }

    this.unitSprites = {};
    for (const id of ['drone', 'boss_chest']) {
      const img = new Image();
      img.src = `./assets/units/${id}.png?v=67`;
      this.unitSprites[id] = img;
    }

    this.arcadeRigSprites = {};
    for (const id of ARCADE_RIG_IDS) {
      const img = new Image();
      img.src = `./assets/units/arcade_rigs/${id}_rig.png?v=192`;
      this.arcadeRigSprites[id] = img;
    }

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

    this.coreSprite = new Image();
    this.coreSprite.src = './assets/ui/icon_core.png?v=67';
    this.arcadeCoreSprite = new Image();
    this.arcadeCoreSprite.src = getArcadeCoreDataUrl();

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

    this.biomeSprites = {};
    for (const id of ['desert', 'crystal', 'radioactive', 'magma', 'cosmic', 'bone']) {
      const img = new Image();
      img.onload = () => {
        this.terrainCacheDirty = true;
      };
      img.src = `./assets/biomes/${id}.webp?v=188`;
      this.biomeSprites[id] = img;
    }

    // GPU Texture caches
    this._rigTextures = new Map();
    this._weaponTextures = new Map();
    this._slotTextures = new Map();
    this._petTextures = new Map();
    this._unitTextures = new Map();
    this._coreTexture = null;
    this._cmdBodyCache = new Map();
    this._cmdRifleCache = new Map();
    this._sortedEnemies = [];

    // Atmospheric ambient particle state
    this._ambientParticles = [];
    this._ambientBiome = null;
    this._lastAmbientTime = 0;

    // Offscreen procedural terrain & slot-pad baker (never calls getContext('2d') on this.canvas!)
    this._baker = new LegacyCanvasRenderer(null);
    this._baker.biomeSprites = this.biomeSprites;
    this._baker.baseSprites = this.baseSprites;

    // Initialize PixiJS v8 WebGL asynchronously
    this._initPromise = this._initPixi();
  }

  async _initPixi() {
    try {
      const rect = this.canvas.parentElement?.getBoundingClientRect();
      const initW = Math.max(1, Math.round(rect?.width || 400));
      const initH = Math.max(1, Math.round(rect?.height || 600));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      const app = new PIXI.Application();
      await app.init({
        canvas: this.canvas,
        preference: 'webgl',
        antialias: true,
        autoDensity: false,
        width: initW,
        height: initH,
        resolution: this.dpr,
        backgroundAlpha: 1,
        backgroundColor: 0xebbf71,
        powerPreference: 'high-performance',
        autoStart: false,
        sharedTicker: false,
      });

      this.app = app;
      this.fx = createFxTextureAtlas(PIXI);
      this._buildSceneGraph();
      this._initAmbientParticles('desert');
      this._ready = true;
      this.resize();
      this.ensureTerrainCache();
    } catch (err) {
      console.warn('[Gun Army] PixiJS WebGL başlatılamadı, Canvas2D yedek çiziciye geçiliyor:', err);
      this._initFailed = true;
      this._fallback = new LegacyCanvasRenderer(this.canvas);
      this._fallback.previewBiomeId = this.previewBiomeId;
      this._fallback.resize();
      this._fallback.setBiome(this.biomeId);
      this._fallback.ensureTerrainCache();
    }
  }

  _buildSceneGraph() {
    const stage = this.app.stage;
    stage.removeChildren();

    // Backdrop terrain sprite (with 18px shake bleed)
    this.terrainSprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
    stage.addChild(this.terrainSprite);

    // Unified world-space container
    this.worldContainer = new PIXI.Container();
    stage.addChild(this.worldContainer);

    // L0: Barricade cracks, hit-flash & <30% danger glow
    this.barricadeGfx = new PIXI.Graphics();
    this.worldContainer.addChild(this.barricadeGfx);

    // L1: Ground FX (craters, splats, dual-ring 2.5D shockwaves)
    this.groundFxLayer = new PIXI.Container();
    this.craterLayer = new PIXI.Container();
    this.splatLayer = new PIXI.Container();
    this.shockwaveLayer = new PIXI.Container();
    this.groundFxLayer.addChild(this.craterLayer, this.splatLayer, this.shockwaveLayer);
    this.worldContainer.addChild(this.groundFxLayer);

    this.craterPool = makeSpritePool(this.craterLayer, this.fx.crater, 'normal');
    this.splatPool = makeSpritePool(this.splatLayer, this.fx.splat, 'normal');
    this.shockPool = makeSpritePool(this.shockwaveLayer, this.fx.shockRing, 'add');

    // L2: Turret mount slots + high-rarity aura + range circle
    this.slotsLayer = new PIXI.Container();
    this.slotAuraLayer = new PIXI.Container();
    this.slotPadLayer = new PIXI.Container();
    this.slotRangeGfx = new PIXI.Graphics();
    this.slotsLayer.addChild(this.slotAuraLayer, this.slotPadLayer, this.slotRangeGfx);
    this.worldContainer.addChild(this.slotsLayer);

    this.slotAuraPool = makeSpritePool(this.slotAuraLayer, this.fx.softGlow, 'add');
    this.slotPadPool = makeSpritePool(this.slotPadLayer, this.fx.white, 'normal');

    // L3: 2.5D directional cast shadows, per-foot boot shadows & elevation shadows
    this.shadowsLayer = new PIXI.Container();
    this.worldContainer.addChild(this.shadowsLayer);
    this.shadowPool = makeSpritePool(this.shadowsLayer, this.fx.softShadow, 'normal');

    // L4: Ground auras & tactical rings (boss rings, status rings, telegraphs)
    this.groundAuraLayer = new PIXI.Container();
    this.groundGlowPoolLayer = new PIXI.Container();
    this.groundRingGfx = new PIXI.Graphics();
    this.groundAuraLayer.addChild(this.groundGlowPoolLayer, this.groundRingGfx);
    this.worldContainer.addChild(this.groundAuraLayer);
    this.groundGlowPool = makeSpritePool(this.groundGlowPoolLayer, this.fx.softGlow, 'add');

    // L5: Dynamic additive ground illumination lights (2.5D WebGL centerpiece!)
    this.groundLightsLayer = new PIXI.Container();
    this.worldContainer.addChild(this.groundLightsLayer);
    this.lightPool = makeSpritePool(this.groundLightsLayer, this.fx.softGlow, 'add');

    // L6: Unified Y-sorted Actors Layer (enemies, weapons, commander, pet, drops, drones)
    this.actorsLayer = new PIXI.Container();
    this.actorsLayer.sortableChildren = true;
    this.worldContainer.addChild(this.actorsLayer);

    this._enemyViews = [];
    this._deathViews = [];
    this._weaponViews = [];
    this._dropViews = [];
    this._droneViews = [];

    // Commander actor (persistent Y-sorted container)
    this.cmdContainer = new PIXI.Container();
    this.cmdBodySprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
    this.cmdRiflePivot = new PIXI.Container();
    this.cmdRifleSprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
    this.cmdMuzzleSprite = new PIXI.Sprite(this.fx.muzzleFlash);
    this.cmdMuzzleSprite.anchor.set(4 / 64, 0.5);
    this.cmdMuzzleSprite.blendMode = 'add';
    this.cmdMuzzleSprite.visible = false;
    this.cmdRiflePivot.addChild(this.cmdRifleSprite, this.cmdMuzzleSprite);
    this.cmdContainer.addChild(this.cmdRiflePivot, this.cmdBodySprite);
    this.cmdContainer.visible = false;
    this.actorsLayer.addChild(this.cmdContainer);

    // Pet actor (persistent Y-sorted container)
    this.petContainer = new PIXI.Container();
    this.petSprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
    this.petSprite.anchor.set(0.5, 1);
    this.petContainer.addChild(this.petSprite);
    this.petContainer.visible = false;
    this.actorsLayer.addChild(this.petContainer);

    // L7: Actor overlays & HUD (boss/biome shields, arcs, HP bars, phase ticks, entry streaks)
    this.actorOverlayGlowLayer = new PIXI.Container();
    this.actorHudGfx = new PIXI.Graphics();
    this.worldContainer.addChild(this.actorOverlayGlowLayer, this.actorHudGfx);
    this.actorOverlayGlowPool = makeSpritePool(this.actorOverlayGlowLayer, this.fx.softGlow, 'add');

    // L8: Projectiles (additive wakes + flames + crisp 2x warhead/bullet sprites)
    this.projectilesLayer = new PIXI.Container();
    this.projWakeLayer = new PIXI.Container();
    this.projFlameLayer = new PIXI.Container();
    this.projBodyLayer = new PIXI.Container();
    this.projectilesLayer.addChild(this.projWakeLayer, this.projFlameLayer, this.projBodyLayer);
    this.worldContainer.addChild(this.projectilesLayer);

    this.projWakePool = makeSpritePool(this.projWakeLayer, this.fx.tracerWake, 'add');
    this.projFlamePool = makeSpritePool(this.projFlameLayer, this.fx.flameCone, 'add');
    this.projBodyPool = makeSpritePool(this.projBodyLayer, this.fx.white, 'normal');

    // L9: VFX (smoke, shells, chunks, dots, additive sparks/motes, lightning, ambient biome FX, petFx)
    this.vfxNormalLayer = new PIXI.Container();
    this.vfxAddLayer = new PIXI.Container();
    this.lightningGfx = new PIXI.Graphics();
    this.ambientNormalLayer = new PIXI.Container();
    this.ambientAddLayer = new PIXI.Container();
    this.petFxLayer = new PIXI.Container();
    this.worldContainer.addChild(
      this.ambientNormalLayer,
      this.ambientAddLayer,
      this.vfxNormalLayer,
      this.vfxAddLayer,
      this.lightningGfx,
      this.petFxLayer
    );

    this.vfxNormalPool = makeSpritePool(this.vfxNormalLayer, this.fx.white, 'normal');
    this.vfxAddPool = makeSpritePool(this.vfxAddLayer, this.fx.spark, 'add');
    this.ambientNormalPool = makeSpritePool(this.ambientNormalLayer, this.fx.softGlow, 'normal');
    this.ambientAddPool = makeSpritePool(this.ambientAddLayer, this.fx.softGlow, 'add');
    this.petFxPool = makeSpritePool(this.petFxLayer, this.fx.petFx.heart, 'normal');

    // L10: Overlays (floating damage/loot texts, combo banner, boss vignette & banner)
    this.overlayLayer = new PIXI.Container();
    this.floatingTextLayer = new PIXI.Container();
    this.floatingDotGfx = new PIXI.Graphics();
    this.bannerGfx = new PIXI.Graphics();
    this.bannerTextLayer = new PIXI.Container();
    this.overlayLayer.addChild(this.floatingTextLayer, this.floatingDotGfx, this.bannerGfx, this.bannerTextLayer);
    this.worldContainer.addChild(this.overlayLayer);

    this._floatingTexts = [];

    this.comboText = new PIXI.Text({
      text: '',
      resolution: 4,
      style: {
        fontFamily: '"Segoe UI", sans-serif',
        fontSize: 12,
        fontWeight: '900',
        fill: 0xffe164,
        stroke: { color: 0x0d0f14, width: 3, join: 'round' },
      },
    });
    this.comboText.anchor.set(0.5);
    this.comboText.visible = false;

    this.bossKickerText = new PIXI.Text({
      text: '',
      resolution: 4,
      style: {
        fontFamily: '"Segoe UI", sans-serif',
        fontSize: 9.2,
        fontWeight: '900',
        fill: 0xffe47a,
        stroke: { color: 0x0d0f14, width: 2.6, join: 'round' },
      },
    });
    this.bossKickerText.anchor.set(0.5);
    this.bossKickerText.visible = false;

    this.bossNameText = new PIXI.Text({
      text: '',
      resolution: 4,
      style: {
        fontFamily: '"Segoe UI", sans-serif',
        fontSize: 12.5,
        fontWeight: '900',
        fill: 0xfff9e6,
        stroke: { color: 0x0d0f14, width: 3, join: 'round' },
      },
    });
    this.bossNameText.anchor.set(0.5);
    this.bossNameText.visible = false;

    this.bannerTextLayer.addChild(this.comboText, this.bossKickerText, this.bossNameText);
  }

  _initAmbientParticles(biomeId) {
    const profile = BIOME_AMBIENT_PROFILES[biomeId] || BIOME_AMBIENT_PROFILES.desert;
    this._ambientBiome = biomeId;
    this._ambientParticles.length = 0;
    const count = Math.min(MAX_AMBIENT_POOL, profile.count);
    for (let i = 0; i < count; i++) {
      this._ambientParticles.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * (BASE_Y + 40),
        vx: profile.vxMin + Math.random() * (profile.vxMax - profile.vxMin),
        vy: profile.vyMin + Math.random() * (profile.vyMax - profile.vyMin),
        size: profile.sizeMin + Math.random() * (profile.sizeMax - profile.sizeMin),
        alpha: profile.alphaMin + Math.random() * (profile.alphaMax - profile.alphaMin),
        color: profile.colors[i % profile.colors.length],
        phase: Math.random() * Math.PI * 2,
      });
    }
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
    const both = Promise.all([this._initPromise, ...pending]);
    const timer = new Promise((resolve) => setTimeout(resolve, timeoutMs));
    return Promise.race([both, timer]);
  }

  resize() {
    if (this._fallback) {
      this._fallback.resize();
      this.scale = this._fallback.scale;
      this.offsetX = this._fallback.offsetX;
      this.offsetY = this._fallback.offsetY;
      this.viewW = this._fallback.viewW;
      this.viewH = this._fallback.viewH;
      this.dpr = this._fallback.dpr;
      return;
    }

    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewW = Math.max(1, rect.width);
    const viewH = Math.max(1, rect.height);

    const benchEl = typeof document !== 'undefined' ? document.querySelector('.crate-station') : null;
    const rawMarginTop = benchEl ? parseFloat(getComputedStyle(benchEl).marginTop) : NaN;
    const benchOverlap = Number.isFinite(rawMarginTop) && rawMarginTop < 0
      ? Math.max(0, Math.min(80, Math.round(-rawMarginTop)))
      : BENCH_CORNER_OVERLAP;
    const usableH = Math.max(120, viewH - benchOverlap);
    const sx = viewW / WORLD_W;
    const sy = usableH / WORLD_H;
    this.scale = Math.min(sx, sy);
    this.offsetX = (viewW - WORLD_W * this.scale) / 2;
    this.offsetY = usableH - WORLD_H * this.scale;
    this.dpr = dpr;
    this.viewW = viewW;
    this.viewH = viewH;
    this.terrainCacheDirty = true;

    if (this._ready && this.app?.renderer) {
      this.app.renderer.resolution = dpr;
      this.app.renderer.resize(Math.max(1, Math.round(viewW)), Math.max(1, Math.round(viewH)));
    }
  }

  clientToWorld(clientX, clientY) {
    if (this._fallback) return this._fallback.clientToWorld(clientX, clientY);
    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    return {
      x: (lx - this.offsetX) / (this.scale || 1),
      y: (ly - this.offsetY) / (this.scale || 1),
    };
  }

  worldToClient(wx, wy) {
    if (this._fallback) return this._fallback.worldToClient(wx, wy);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: rect.left + this.offsetX + wx * this.scale,
      y: rect.top + this.offsetY + wy * this.scale,
    };
  }

  setBiome(biomeId) {
    if (this._fallback) {
      this._fallback.setBiome(biomeId);
      this.biomeId = this._fallback.biomeId;
      return;
    }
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
    this._initAmbientParticles(next);
  }

  ensureTerrainCache() {
    if (this._fallback) {
      this._fallback.ensureTerrainCache();
      return;
    }
    if (!this._ready || !this.terrainCacheDirty || !this.viewW || !this.viewH) return;

    this._baker.biomeId = this.biomeId;
    this._baker.viewW = this.viewW;
    this._baker.viewH = this.viewH;
    this._baker.dpr = this.dpr;
    this._baker.scale = this.scale;
    this._baker.offsetX = this.offsetX;
    this._baker.offsetY = this.offsetY;
    this._baker.terrainCacheDirty = true;
    this._baker.ensureTerrainCache();

    if (this._baker.terrainCache) {
      if (this._terrainTexture) {
        this._terrainTexture.destroy(true);
        this._terrainTexture = null;
      }
      this.terrainCache = this._baker.terrainCache;
      this.terrainCacheBleed = this._baker.terrainCacheBleed || TERRAIN_SHAKE_BLEED;
      this._terrainTexture = makeCanvasTexture(PIXI, this.terrainCache, this.dpr);
      this.terrainSprite.texture = this._terrainTexture;
      this.terrainCacheDirty = false;
    }

    const pal = BIOME_ARCADE_PALETTES[this.biomeId] || BIOME_ARCADE_PALETTES.desert;
    if (this.app?.renderer) {
      this.app.renderer.background.color = parseCssColor(pal.fallbackBg, 0xebbf71).hex;
    }
  }

  // ---- Lazy GPU Texture Accessors ----

  _getRigSubTextures(rigId) {
    const cached = this._rigTextures.get(rigId);
    if (cached) return cached;
    const img = this.arcadeRigSprites[rigId];
    if (!img || !img.complete || img.naturalWidth <= 0) return null;
    const sp = ARCADE_RIG_SPECS[rigId] || ARCADE_RIG_SPECS.walker;
    const baseSource = new PIXI.ImageSource({ resource: img });
    const slice = (part) => {
      if (!part) return null;
      return new PIXI.Texture({
        source: baseSource,
        frame: new PIXI.Rectangle(part.sx, part.sy, part.sw, part.sh),
      });
    };
    const bundle = {
      baseSource,
      head: sp.head ? slice(sp.head) : null,
      torso: slice(sp.torso),
      arm_l: slice(sp.arm_l),
      arm_r: slice(sp.arm_r),
      leg_l: slice(sp.leg_l),
      leg_r: slice(sp.leg_r),
      cape: sp.cape ? slice(sp.cape) : null,
    };
    this._rigTextures.set(rigId, bundle);
    return bundle;
  }

  _getWeaponTexture(id) {
    let entry = this._weaponTextures.get(id);
    if (entry) return entry;
    const raw = getArcadeWeaponSprite(id);
    if (!raw || !raw.canvas) return null;
    const tex = makeCanvasTexture(PIXI, raw.canvas, 2);
    entry = {
      texture: tex,
      anchorX: raw.originX / raw.logicalW,
      anchorY: raw.originY / raw.logicalH,
      muzzle: raw.muzzle,
    };
    this._weaponTextures.set(id, entry);
    return entry;
  }

  _getSlotTexture(rarityId, evoTier, unlocked) {
    const key = unlocked ? `${rarityId}|t${evoTier}` : 'locked';
    let tex = this._slotTextures.get(key);
    if (tex) return tex;
    const c = this._baker._getArcadeSlotSprite(rarityId, evoTier, unlocked);
    if (!c) return this.fx.white;
    tex = makeCanvasTexture(PIXI, c, 2);
    this._slotTextures.set(key, tex);
    return tex;
  }

  _getPetTexture(petId, angle) {
    const key = `${petId}|${angle}`;
    let tex = this._petTextures.get(key);
    if (tex) return tex;
    const img = this.petSprites?.[petId]?.[angle];
    if (!img || !img.complete || img.naturalWidth <= 0) return null;
    tex = new PIXI.Texture({ source: new PIXI.ImageSource({ resource: img }) });
    this._petTextures.set(key, tex);
    return tex;
  }

  _getUnitTexture(id) {
    let tex = this._unitTextures.get(id);
    if (tex) return tex;
    const img = this.unitSprites?.[id];
    if (!img || !img.complete || img.naturalWidth <= 0) return null;
    tex = new PIXI.Texture({ source: new PIXI.ImageSource({ resource: img }) });
    this._unitTextures.set(id, tex);
    return tex;
  }

  _getCoreTexture() {
    if (this._coreTexture) return this._coreTexture;
    const img = this.arcadeCoreSprite;
    if (img && img.complete && img.naturalWidth > 0) {
      this._coreTexture = new PIXI.Texture({ source: new PIXI.ImageSource({ resource: img }) });
      return this._coreTexture;
    }
    return this.fx.drops.coreFallback;
  }

  _getCommanderBody(bonuses) {
    const rankNum = Math.max(0, Math.min(11, Math.floor(bonuses.rankInfo?.rank || 0)));
    const key = `${bonuses.helmetSetId || 'std'}|${bonuses.armorSetId || 'std'}|r${rankNum}`;
    let entry = this._cmdBodyCache.get(key);
    if (entry) return entry;
    const helmPal = COMMANDER_GEAR_SETS[bonuses.helmetSetId]?.palette || DEFAULT_HELM_PAL;
    const armorPal = COMMANDER_GEAR_SETS[bonuses.armorSetId]?.palette || DEFAULT_ARMOR_PAL;
    entry = bakeCommanderBodyTexture(PIXI, helmPal, armorPal, bonuses);
    this._cmdBodyCache.set(key, entry);
    return entry;
  }

  _getCommanderRifle(weaponSetId) {
    const key = weaponSetId || 'std';
    let entry = this._cmdRifleCache.get(key);
    if (entry) return entry;
    entry = bakeCommanderRifleTexture(PIXI, key);
    this._cmdRifleCache.set(key, entry);
    return entry;
  }

  // ---- Actor View Pools ----

  _getEnemyView(idx) {
    let v = this._enemyViews[idx];
    if (!v) {
      const container = new PIXI.Container();
      const cape = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const legBack = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const legFront = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const torso = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const armL = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const armR = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const head = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const torsoFlash = new PIXI.Sprite(PIXI.Texture.EMPTY);
      torsoFlash.blendMode = 'add';
      const headFlash = new PIXI.Sprite(PIXI.Texture.EMPTY);
      headFlash.blendMode = 'add';
      const sheen = new PIXI.Sprite(this.fx.softGlow);
      sheen.anchor.set(0.5);
      sheen.blendMode = 'add';
      const reactor = new PIXI.Sprite(this.fx.softGlow);
      reactor.anchor.set(0.5);
      reactor.blendMode = 'add';
      const fallbackCircle = new PIXI.Graphics();

      container.addChild(cape, legBack, legFront, torso, armL, armR, head, reactor, sheen, torsoFlash, headFlash, fallbackCircle);
      this.actorsLayer.addChild(container);
      v = { container, cape, legBack, legFront, torso, armL, armR, head, reactor, sheen, torsoFlash, headFlash, fallbackCircle };
      this._enemyViews.push(v);
    }
    v.container.visible = true;
    return v;
  }

  _getDeathView(idx) {
    let v = this._deathViews[idx];
    if (!v) {
      const container = new PIXI.Container();
      const cape = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const legL = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const legR = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const torso = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const armL = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const armR = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const head = new PIXI.Sprite(PIXI.Texture.EMPTY);
      container.addChild(cape, legL, legR, torso, armL, armR, head);
      container.visible = false;
      this.actorsLayer.addChild(container);
      v = { container, cape, legL, legR, torso, armL, armR, head };
      this._deathViews.push(v);
    }
    v.container.visible = true;
    return v;
  }

  _getEnemyBodyTint(e) {
    if (e.isBoss) return WHITE_HEX;
    if (e.biomeSignature === 'crystal') return 0xc4f2ff;
    if (e.biomeSignature === 'radioactive') return 0xc2ff96;
    if (e.biomeSignature === 'magma') return 0xffb085;
    if (e.biomeSignature === 'cosmic') return 0xe2bfff;
    if (e.isSwarmMite) return 0xff96b6;
    return WHITE_HEX;
  }

  _renderDeathCorpses(engine) {
    const list = engine.deathCorpses || [];
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const rigTex = this._getRigSubTextures(c.rigKey);
      const sp = ARCADE_RIG_SPECS[c.rigKey];
      const v = this._getDeathView(i);
      if (!rigTex || !sp) {
        v.container.visible = false;
        continue;
      }
      const depthT = Math.max(0, Math.min(1, c.y / BASE_Y));
      const depthScale = 0.9 + depthT * 0.22;
      const isT2 = (c.bossTier || 1) >= 2;
      const bossScale = c.isBoss ? (c.bossScaleMult || 1) : (c.visualScale || 1);
      const sizeMult = (c.isBoss ? (isT2 ? 3.75 : 3.55) : 2.95) * bossScale * 1.28;
      const baseSize = c.radius * sizeMult * depthScale;
      const aspect = sp.aspect || ENEMY_ASPECT[c.rigKey] || 1;
      const drawW = aspect >= 1 ? baseSize : baseSize * aspect;
      const drawH = aspect >= 1 ? baseSize / aspect : baseSize;
      const footY = c.y + c.radius * 0.58 * depthScale;
      const fade = Math.max(0, Math.min(1, (c.life / Math.max(0.01, c.maxLife)) / 0.40));
      const zScale = Math.max(0.45, 1 - c.z / 160);
      this._addShadow(c.x, footY + 2, c.radius * depthScale * zScale, c.radius * 0.44 * depthScale * zScale, 0.34 * zScale * fade);

      v.container.position.set(c.x, footY - c.z - drawH * 0.38);
      v.container.rotation = c.rot;
      v.container.alpha = fade;
      v.container.scale.set(0.88 + fade * 0.12);
      v.container.zIndex = footY - 2;

      const bodyTint = this._getEnemyBodyTint(c);
      const offY = (sp.bodyCenterY ?? -0.68) * drawH + drawH * 0.38;
      const place = (sprite, tex, part, isTorso = false) => {
        if (!tex || !part) {
          sprite.visible = false;
          return;
        }
        sprite.visible = true;
        if (sprite.texture !== tex) sprite.texture = tex;
        sprite.anchor.set(part.px, part.py);
        sprite.position.set(isTorso ? 0 : part.ax * drawW, offY + (isTorso ? 0 : part.ay * drawH));
        sprite.rotation = 0;
        sprite.width = part.wFrac * drawW;
        sprite.height = part.hFrac * drawH;
        sprite.tint = bodyTint;
        sprite.alpha = 1;
      };
      place(v.cape, rigTex.cape, sp.cape);
      place(v.legL, rigTex.leg_l, sp.leg_l);
      place(v.legR, rigTex.leg_r, sp.leg_r);
      place(v.torso, rigTex.torso, sp.torso, true);
      place(v.armL, rigTex.arm_l, sp.arm_l);
      place(v.armR, rigTex.arm_r, sp.arm_r);
      place(v.head, rigTex.head, sp.head);
    }
    for (let i = list.length; i < this._deathViews.length; i++) {
      this._deathViews[i].container.visible = false;
    }
  }

  _getWeaponView(idx) {
    let v = this._weaponViews[idx];
    if (!v) {
      const container = new PIXI.Container();
      const pivot = new PIXI.Container();
      const gun = new PIXI.Sprite(PIXI.Texture.EMPTY);
      const charge = new PIXI.Sprite(this.fx.white);
      charge.tint = 0xfff9d6;
      charge.blendMode = 'add';
      charge.visible = false;
      const heatGlow = new PIXI.Sprite(this.fx.softGlow);
      heatGlow.anchor.set(0.5);
      heatGlow.blendMode = 'add';
      heatGlow.visible = false;
      const muzzle = new PIXI.Sprite(this.fx.muzzleFlash);
      muzzle.anchor.set(4 / 64, 0.5);
      muzzle.blendMode = 'add';
      muzzle.visible = false;
      pivot.addChild(gun, charge, heatGlow, muzzle);

      const badgeBg = new PIXI.Graphics();
      const lvText = new PIXI.Text({
        text: '',
        resolution: 4,
        style: {
          fontFamily: '"Segoe UI", sans-serif',
          fontSize: 7.8,
          fontWeight: '900',
          fill: 0xe6e0d2,
        },
      });
      lvText.anchor.set(0.5);

      container.addChild(pivot, badgeBg, lvText);
      this.actorsLayer.addChild(container);
      v = { container, pivot, gun, charge, heatGlow, muzzle, badgeBg, lvText, _lastBadgeKey: '' };
      this._weaponViews.push(v);
    }
    v.container.visible = true;
    return v;
  }

  _getDropView(idx) {
    let v = this._dropViews[idx];
    if (!v) {
      const container = new PIXI.Container();
      const halo = new PIXI.Sprite(this.fx.softGlow);
      halo.anchor.set(0.5);
      halo.blendMode = 'add';
      const sprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
      sprite.anchor.set(0.5);
      container.addChild(halo, sprite);
      this.actorsLayer.addChild(container);
      v = { container, halo, sprite };
      this._dropViews.push(v);
    }
    v.container.visible = true;
    return v;
  }

  _getDroneView(idx) {
    let v = this._droneViews[idx];
    if (!v) {
      const container = new PIXI.Container();
      const glow = new PIXI.Sprite(this.fx.softGlow);
      glow.anchor.set(0.5);
      glow.blendMode = 'add';
      const sprite = new PIXI.Sprite(PIXI.Texture.EMPTY);
      sprite.anchor.set(0.5);
      container.addChild(glow, sprite);
      this.actorsLayer.addChild(container);
      v = { container, glow, sprite };
      this._droneViews.push(v);
    }
    v.container.visible = true;
    return v;
  }

  _getFloatingText(idx) {
    let t = this._floatingTexts[idx];
    if (!t) {
      t = new PIXI.Text({
        text: '',
        resolution: 4,
        style: {
          fontFamily: '"Segoe UI", sans-serif',
          fontSize: 10,
          fontWeight: '900',
          fill: 0xffffff,
          stroke: { color: 0x090d16, width: 2.2, join: 'round' },
        },
      });
      t.anchor.set(0.5);
      this.floatingTextLayer.addChild(t);
      this._floatingTexts.push(t);
    }
    t.visible = true;
    return t;
  }

  // ---- Main Render Loop ----

  render(engine) {
    if (this._fallback) {
      this._fallback.previewBiomeId = this.previewBiomeId;
      this._fallback.render(engine);
      return;
    }
    if (!this._ready || !this.app) return;
    if (!this.viewW || !this.viewH) this.resize();

    const activeBiome = engine.bossHunt?.biomeId || this.previewBiomeId || getRegionProgressForWave(engine.state?.wave || 1).region.id;
    this.setBiome(activeBiome);
    this.ensureTerrainCache();

    const allowShake = engine.state?.screenShakeEnabled !== false;
    const activeShake = allowShake ? (engine.screenShake || 0) : 0;
    const bleed = this.terrainCacheBleed || TERRAIN_SHAKE_BLEED;
    const shakeX = activeShake > 0
      ? Math.max(-bleed, Math.min(bleed, (Math.random() - 0.5) * activeShake))
      : 0;
    const shakeY = activeShake > 0
      ? Math.max(-bleed, Math.min(bleed, (Math.random() - 0.5) * activeShake))
      : 0;

    // Position terrain & world container
    if (this._terrainTexture) {
      this.terrainSprite.position.set(shakeX - bleed, shakeY - bleed);
      this.terrainSprite.width = this.viewW + bleed * 2;
      this.terrainSprite.height = this.viewH + bleed * 2;
    }

    this.worldContainer.position.set(this.offsetX + shakeX, this.offsetY + shakeY);
    this.worldContainer.scale.set(this.scale);

    const lowFx = Boolean(engine.state?.lowFxMode);
    const time = engine.time || 0;

    // Reset dynamic pools & Graphics
    this.barricadeGfx.clear();
    this.slotRangeGfx.clear();
    this.groundRingGfx.clear();
    this.actorHudGfx.clear();
    this.lightningGfx.clear();
    this.floatingDotGfx.clear();
    this.bannerGfx.clear();

    this.craterPool.begin();
    this.splatPool.begin();
    this.shockPool.begin();
    this.slotAuraPool.begin();
    this.slotPadPool.begin();
    this.shadowPool.begin();
    this.groundGlowPool.begin();
    this.lightPool.begin();
    this.actorOverlayGlowPool.begin();
    this.projWakePool.begin();
    this.projFlamePool.begin();
    this.projBodyPool.begin();
    this.vfxNormalPool.begin();
    this.vfxAddPool.begin();
    this.ambientNormalPool.begin();
    this.ambientAddPool.begin();
    this.petFxPool.begin();

    // L0: Barricade damage & critical pulse
    this._renderBarricadeShield(engine, lowFx, time);

    // L1: Craters, Splats, Shockwaves
    if (!lowFx) {
      this._renderCraters(engine);
      this._renderSplats(engine);
    }
    this._renderShockwaves(engine, lowFx);

    // L2: Slots & selection range
    this._renderSlots(engine, lowFx);

    // L6 (mixed with L3 shadows, L4 auras, L5 dynamic lights, L7 HUD)
    this._renderBoneSpikeTelegraphs(engine, time);
    this._renderDrops(engine, time, lowFx);
    this._renderDeathCorpses(engine);
    this._renderEnemies(engine, time, lowFx);
    this._renderWeapons(engine, time, lowFx);
    this._renderCommander(engine, time, lowFx);
    this._renderPet(engine, time);
    this._renderDrones(engine, time, lowFx);

    // L8: Projectiles + additive wakes + dynamic projectile lights
    this._renderProjectiles(engine, time, lowFx);

    // L9: Lightning arcs, pooled GPU particles, ambient biome FX, pet FX
    this._renderLightningArcs(engine, time, lowFx);
    this._renderParticles(engine);
    this._renderAmbientParticles(time, lowFx);
    this._renderPetFx(engine);

    // L10: Floating texts, combo banner, boss vignette & entrance banner
    this._renderFloatingTexts(engine);
    this._renderComboBanner(engine);
    this._renderBossEntranceOverlay(engine);

    // End pools (hide unused sprites cleanly)
    this.craterPool.end();
    this.splatPool.end();
    this.shockPool.end();
    this.slotAuraPool.end();
    this.slotPadPool.end();
    this.shadowPool.end();
    this.groundGlowPool.end();
    this.lightPool.end();
    this.actorOverlayGlowPool.end();
    this.projWakePool.end();
    this.projFlamePool.end();
    this.projBodyPool.end();
    this.vfxNormalPool.end();
    this.vfxAddPool.end();
    this.ambientNormalPool.end();
    this.ambientAddPool.end();
    this.petFxPool.end();

    this.app.renderer.render(this.app.stage);
  }

  _addShadow(x, y, rx, ry, alpha = 0.36) {
    const s = this.shadowPool.next(this.fx.softShadow);
    s.position.set(x, y);
    s.width = rx * 2.2;
    s.height = ry * 2.2;
    s.alpha = Math.max(0, Math.min(1, alpha));
  }

  _addGroundLight(x, y, radius, colorHex, alpha) {
    if (alpha <= 0.01) return;
    const s = this.lightPool.next(this.fx.softGlow);
    s.position.set(x, y);
    s.width = radius * 2;
    s.height = radius * 2;
    s.tint = colorHex;
    s.alpha = Math.min(1, alpha);
  }

  // ---- Layer Implementations ----

  _renderBarricadeShield(engine, lowFx, time) {
    const maxHp = Math.max(1, engine.barricadeMaxHp || 100);
    const hp = Math.max(0, engine.barricadeHp ?? maxHp);
    const hpPct = Math.max(0, Math.min(1, hp / maxHp));
    const hitFlash = engine.barricadeHitFlash || 0;
    if (hpPct >= 0.70 && hitFlash <= 0 && !(hpPct < 0.30 && hp > 0) && !(engine.barricadeAcidStacks > 0)) return;

    const g = this.barricadeGfx;
    const barW = ROAD_RIGHT - ROAD_LEFT + 38;
    const barH = 25;
    const cx = WORLD_W / 2;
    const cy = BASE_Y + 3;
    const ang = -0.048;
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const pt = (lx, ly) => ({ x: cx + lx * cos - ly * sin, y: cy + lx * sin + ly * cos });

    if (hpPct < 0.30 && hp > 0) {
      const pulse = 0.45 + 0.55 * Math.sin(time * 10);
      if (!lowFx) {
        this._addGroundLight(cx, cy, barW * 0.55, 0xef4444, 0.22 + pulse * 0.24);
      }
      const p1 = pt(-barW / 2 - 2, -barH / 2 - 2);
      const p2 = pt(barW / 2 + 2, -barH / 2 - 2);
      const p3 = pt(barW / 2 + 2, barH / 2 + 2);
      const p4 = pt(-barW / 2 - 2, barH / 2 + 2);
      g.moveTo(p1.x, p1.y).lineTo(p2.x, p2.y).lineTo(p3.x, p3.y).lineTo(p4.x, p4.y).closePath();
      g.stroke({ width: 2.6, color: 0xf87171, alpha: 0.55 + pulse * 0.42, join: 'round' });
    }

    if (hpPct < 0.70) {
      const strokeSeg = (segs) => {
        const s0 = pt(segs[0][0], segs[0][1]);
        g.moveTo(s0.x, s0.y);
        for (let i = 1; i < segs.length; i++) {
          const sp = pt(segs[i][0], segs[i][1]);
          g.lineTo(sp.x, sp.y);
        }
      };
      strokeSeg([[-48, -11], [-42, -2], [-46, 5], [-39, 11]]);
      strokeSeg([[-42, -2], [-31, 2]]);
      strokeSeg([[42, -11], [35, -1], [40, 6], [32, 11]]);
      if (hpPct < 0.35) {
        strokeSeg([[-6, -12], [2, -3], [-3, 5], [5, 12]]);
        strokeSeg([[2, -3], [13, 1]]);
        strokeSeg([[-76, -8], [-71, 3], [-75, 10]]);
        strokeSeg([[74, -9], [68, 2], [73, 11]]);
      }
      g.stroke({ width: 2.3, color: DARK_INK_HEX, alpha: 1, cap: 'round', join: 'round' });
    }

    if (hitFlash > 0) {
      const p1 = pt(-barW / 2, -barH / 2);
      const p2 = pt(barW / 2, -barH / 2);
      const p3 = pt(barW / 2, barH / 2);
      const p4 = pt(-barW / 2, barH / 2);
      g.moveTo(p1.x, p1.y).lineTo(p2.x, p2.y).lineTo(p3.x, p3.y).lineTo(p4.x, p4.y).closePath();
      g.fill({ color: 0xfff0be, alpha: Math.min(1, hitFlash) * 0.56 });
    }

    if (hpPct < 0.30 && hp > 0 && !lowFx) {
      const vigA = 0.10 + 0.10 * Math.sin(time * 10);
      g.rect(ROAD_LEFT, BASE_Y - 38, ROAD_RIGHT - ROAD_LEFT, 48);
      g.fill({ color: 0xdc2626, alpha: vigA });
    }

    if (engine.barricadeAcidStacks > 0) {
      const stacks = Math.min(2, engine.barricadeAcidStacks);
      const pulse = 0.55 + 0.45 * Math.sin(time * 8);
      const acidA = Math.min(0.92, (0.45 + stacks * 0.20) * (0.78 + pulse * 0.22));
      const aL = pt(-barW / 2 + 4, -barH / 2 + 1);
      const aR = pt(barW / 2 - 4, -barH / 2 + 1);
      g.moveTo(aL.x, aL.y).lineTo(aR.x, aR.y);
      g.stroke({ width: 2.2 + stacks * 0.9, color: 0xa3e635, alpha: acidA, cap: 'round' });
      const dropCount = 2 + stacks;
      for (let d = 0; d < dropCount; d++) {
        const lx = -barW * 0.36 + (barW * 0.72 * d) / Math.max(1, dropCount - 1) + Math.sin(time * 3 + d * 2.1) * 4;
        const ly = -barH / 2 + 2 + ((time * 10 + d * 5) % 8);
        const dp = pt(lx, ly);
        g.circle(dp.x, dp.y, 1.9 + (d % 2) * 0.9);
        g.fill({ color: 0xd9f99d, alpha: acidA });
      }
    }
  }

  _renderCraters(engine) {
    const list = engine.craters;
    if (!list || list.length === 0) return;
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const s = this.craterPool.next(c.isT2 ? this.fx.craterT2 : this.fx.crater);
      s.position.set(c.x, c.y);
      s.width = c.radius * 2.15;
      s.height = c.radius * 1.06;
      s.rotation = (c.seed || 0) * Math.PI * 2 * 0.04;
      s.alpha = Math.min(1, (c.life / c.maxLife) * 2.2);
    }
  }

  _renderSplats(engine) {
    const list = engine.splats;
    if (!list || list.length === 0) return;
    for (let i = 0; i < list.length; i++) {
      const sp = list[i];
      const s = this.splatPool.next(this.fx.splat);
      const col = parseCssColor(sp.color, 0x3f6212, 0.85);
      s.position.set(sp.x, sp.y);
      s.rotation = sp.rot || 0;
      s.width = sp.rx * 2.8;
      s.height = sp.ry * 2.9;
      s.tint = col.hex;
      s.alpha = Math.min(1, sp.life / Math.min(2.2, sp.maxLife)) * col.alpha;
    }
  }

  _renderShockwaves(engine, lowFx) {
    const list = engine.shockwaves;
    if (!list || list.length === 0) return;
    for (let i = 0; i < list.length; i++) {
      const sw = list[i];
      const progress = Math.max(0, Math.min(1, 1 - sw.life / sw.maxLife));
      const r = Math.max(0.5, sw.radius * progress);
      const col = parseCssColor(sw.color, 0xfbbf24, 1);
      const alpha = Math.max(0, (1 - progress) * 0.88);

      const outer = this.shockPool.next(this.fx.shockRing);
      outer.position.set(sw.x, sw.y);
      outer.width = r * 2.35;
      outer.height = (sw.perspective ? r * 0.48 : r) * 2.35;
      outer.tint = col.hex;
      outer.alpha = alpha;

      if (!lowFx) {
        // Dynamic ground illumination cast by every expanding blast/shockwave!
        this._addGroundLight(sw.x, sw.y, r * 1.65, col.hex, (1 - progress) * 0.54);
        if (sw.perspective && r > 12) {
          const inner = this.shockPool.next(this.fx.shockRing);
          inner.position.set(sw.x, sw.y);
          inner.width = r * 1.55;
          inner.height = r * 1.55 * 0.48;
          inner.tint = WHITE_HEX;
          inner.alpha = Math.max(0, (1 - progress) * 0.46);
        }
      }
    }
  }

  _renderSlots(engine, lowFx) {
    const slots = engine.state.slots;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      const pos = getSlotPosition(slot);
      const wDef = WEAPONS_BY_ID[slot.weaponId];
      const unlocked = Boolean(slot.unlocked && slot.level >= 1);
      const rarityId = wDef?.rarity || 'common';
      const evoTier = getSlotEvoTier(slot.level || 1);

      const pad = this.slotPadPool.next(this._getSlotTexture(rarityId, evoTier, unlocked));
      pad.position.set(pos.x, pos.y);
      pad.width = 72;
      pad.height = 72;
      pad.alpha = 1;

      if (unlocked && !lowFx && rarityId !== 'common') {
        const glow = this.slotAuraPool.next(this.fx.softGlow);
        glow.position.set(pos.x, pos.y);
        const auraSize = 68 + evoTier * 6;
        glow.width = auraSize;
        glow.height = auraSize;
        glow.tint = PAD_RARITY_GLOW_HEX[rarityId] || 0xfbbf24;
        glow.alpha = 0.14 + evoTier * 0.045;
      }

      if (unlocked && engine.selectedSlotIndex === slot.index && wDef) {
        this.slotRangeGfx.circle(pos.x, pos.y, wDef.range);
        this.slotRangeGfx.fill({ color: 0xf2c138, alpha: 0.14 });
        this.slotRangeGfx.stroke({ width: 1.6, color: 0x14171c, alpha: 0.55 });
      }
    }
  }

  _renderDrops(engine, time, lowFx) {
    const list = engine.drops || [];
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      const v = this._getDropView(i);
      const floatY = Math.sin(time * 6 + d.x) * 2.5;
      v.container.position.set(d.x, d.y + floatY);
      v.container.zIndex = d.y;

      if (d.kind === 'coin') {
        this._addShadow(d.x, d.y + 6, 5.5, 2.8, 0.42);
        v.sprite.texture = this.fx.drops.coin;
        v.sprite.width = 20;
        v.sprite.height = 20;
        v.halo.visible = !lowFx;
        if (!lowFx) {
          v.halo.width = 22;
          v.halo.height = 22;
          v.halo.tint = 0xfde047;
          v.halo.alpha = 0.25 + Math.sin(time * 6 + d.x) * 0.1;
        }
      } else if (d.kind === 'bone') {
        this._addShadow(d.x, d.y + 7, 8, 3.2, 0.42);
        v.sprite.texture = this.fx.drops.bone;
        v.sprite.width = 28;
        v.sprite.height = 28;
        v.halo.visible = !lowFx;
        if (!lowFx) {
          v.halo.width = 28;
          v.halo.height = 28;
          v.halo.tint = 0xe0f2fe;
          v.halo.alpha = 0.22;
        }
      } else if (d.kind === 'core') {
        this._addShadow(d.x, d.y + 9, 8.5, 3.6, 0.44);
        v.sprite.texture = this._getCoreTexture();
        v.sprite.width = 24;
        v.sprite.height = 24;
        v.halo.visible = !lowFx;
        if (!lowFx) {
          const pulse = 32 + Math.sin(time * 8 + d.x) * 8;
          v.halo.width = pulse;
          v.halo.height = pulse;
          v.halo.tint = 0x38e8ff;
          v.halo.alpha = 0.45;
          this._addGroundLight(d.x, d.y + 6, 26, 0x38e8ff, 0.24);
        }
      } else {
        v.container.visible = false;
      }
    }
    for (let i = list.length; i < this._dropViews.length; i++) {
      this._dropViews[i].container.visible = false;
    }
  }

  _renderBoneSpikeTelegraphs(engine, time) {
    const tgs = engine.boneSpikeTelegraphs;
    if (!Array.isArray(tgs) || tgs.length === 0) return;
    const gr = this.groundRingGfx;
    for (let i = 0; i < tgs.length; i++) {
      const tg = tgs[i];
      const frac = 1 - Math.max(0, Math.min(1, tg.timer / Math.max(0.01, tg.maxTimer || 1)));
      const rx = tg.radius * (0.95 + Math.sin(time * 24) * 0.08);
      gr.ellipse(tg.x, tg.y + 4, rx, rx * 0.46);
      gr.fill({ color: 0x7fffe0, alpha: 0.14 + frac * 0.24 });
      gr.stroke({ width: 2.2, color: 0xf43f5e, alpha: 0.6 + frac * 0.4 });
      const innerR = rx * (0.2 + frac * 0.72);
      gr.ellipse(tg.x, tg.y + 4, innerR, innerR * 0.46);
      gr.stroke({ width: 1.6, color: 0xe4dac4, alpha: 0.8 });
    }
  }

  _renderEnemies(engine, time, lowFx) {
    const sorted = this._sortedEnemies;
    sorted.length = 0;
    for (let i = 0; i < engine.enemies.length; i++) sorted.push(engine.enemies[i]);
    if (sorted.length > 1) sorted.sort((a, b) => a.y - b.y);

    const gr = this.groundRingGfx;
    const hg = this.actorHudGfx;

    for (let i = 0; i < sorted.length; i++) {
      const e = sorted[i];
      const v = this._getEnemyView(i);
      if (e.isBonePillar) {
        const eruptScale = Math.max(0.15, 1 - (e.eruptAnim || 0));
        const footY = e.y + 6;
        this._addShadow(e.x, footY + 2, 18, 7.5, 0.46);
        v.container.visible = true;
        v.container.position.set(0, 0);
        v.cape.visible = false;
        v.legBack.visible = false;
        v.legFront.visible = false;
        v.armL.visible = false;
        v.armR.visible = false;
        v.head.visible = false;
        v.reactor.visible = false;
        v.sheen.visible = false;
        v.torsoFlash.visible = false;
        v.headFlash.visible = false;
        v.fallbackCircle.visible = false;
        v.torso.visible = true;
        if (v.torso.texture !== this.fx.bonePillar) v.torso.texture = this.fx.bonePillar;
        v.torso.anchor.set(0.5, 0.88);
        v.torso.position.set(e.x, footY);
        v.torso.rotation = 0;
        v.torso.width = 48;
        v.torso.height = 56 * eruptScale;
        v.torso.tint = 0xffffff;
        v.torso.alpha = 1;
        if (e.hitFlash > 0.14) {
          v.torsoFlash.visible = true;
          v.torsoFlash.texture = this.fx.bonePillar;
          v.torsoFlash.anchor.set(0.5, 0.88);
          v.torsoFlash.position.set(e.x, footY);
          v.torsoFlash.width = 48;
          v.torsoFlash.height = 56 * eruptScale;
          v.torsoFlash.alpha = Math.min(0.65, e.hitFlash);
        }
        const barW = 30;
        const pct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
        hg.rect(e.x - barW / 2 - 1, footY - 46, barW + 2, 5.5);
        hg.fill({ color: 0x0d0f14 });
        hg.rect(e.x - barW / 2, footY - 45, barW * pct, 3.5);
        hg.fill({ color: 0x7fffe0 });
        continue;
      }
      const depthT = Math.max(0, Math.min(1, e.y / BASE_Y));
      const depthScale = 0.9 + depthT * 0.22;
      const isT2 = (e.bossTier || 1) >= 2;
      const bossScale = e.isBoss ? (e.bossScaleMult || 1) : (e.visualScale || 1);
      const sizeMult = (e.isBoss ? (isT2 ? 3.75 : 3.55) : 2.95) * bossScale * 1.28;
      const baseSize = e.radius * sizeMult * depthScale;
      const lungeY = (e.attackLunge || 0) * (e.isBoss ? 7 : 5);
      const footY = e.y + lungeY + e.radius * 0.58 * depthScale;
      const rigKey = e.rigId || e.typeId;
      const aspect = ARCADE_RIG_SPECS[rigKey]?.aspect || ENEMY_ASPECT[rigKey] || 1;
      const drawW = aspect >= 1 ? baseSize : baseSize * aspect;
      const drawH = aspect >= 1 ? baseSize / aspect : baseSize;

      const isEntering = Boolean(e.isEntering);
      let anchorY = footY;
      let rigX = e.x;
      let scaleBoost = 1;
      if (isEntering) {
        const dropFrac = Math.max(0, Math.min(1, e.dropZ / 245));
        const shadowScale = 0.35 + (1 - dropFrac) * 0.85;
        const ringPulse = 1 + Math.sin(time * 22) * 0.08;
        const targetR = e.radius * 1.35 * ringPulse;
        const retCol = isT2 ? 0x22d3ee : 0xf97316;

        gr.ellipse(e.x, footY, targetR, targetR * 0.48);
        gr.stroke({ width: 2.4, color: retCol, alpha: 0.92 });
        gr.ellipse(e.x, footY, targetR * 0.65, targetR * 0.65 * 0.48);
        gr.stroke({ width: 1.4, color: retCol, alpha: 0.65 });
        this._addShadow(e.x, footY, e.radius * 1.15 * shadowScale, e.radius * 0.55 * shadowScale, 0.22 + (1 - dropFrac) * 0.52);

        const airY = footY - e.dropZ;
        const streaks = [-22, -8, 10, 24];
        const stCol = isT2 ? 0x67e8f9 : 0xfb923c;
        for (let k = 0; k < streaks.length; k++) {
          const sx = streaks[k];
          hg.moveTo(e.x + sx, airY - drawH * 0.8);
          hg.lineTo(e.x + sx, airY - drawH * 0.8 - 28 - Math.abs(sx) * 0.6);
        }
        hg.stroke({ width: 2, color: stCol, alpha: 0.58, cap: 'round' });

        anchorY = airY;
        scaleBoost = 1 + e.dropZ * 0.0014;
      }

      // Compute shared articulated rig pose
      const pose = computeArcadeEnemyPose(
        e,
        drawW,
        drawH,
        depthScale * scaleBoost,
        isEntering ? 0 : footY,
        time,
        isEntering
      );

      // Shadows (grounded enemies only)
      if (!isEntering) {
        const hopLift = Math.max(0.75, 1 - Math.abs(pose.bodyCy - (footY - drawH * 0.68)) * 0.006);
        // Directional 2.5D cast shadow
        this._addShadow(
          e.x + (e.isBoss ? 7 : 4.5) * depthScale,
          footY + 3.5,
          e.radius * (e.isBoss ? 1.32 : 1.08) * depthScale * hopLift,
          e.radius * (e.isBoss ? 0.52 : 0.44) * depthScale * hopLift,
          0.34
        );
        if (pose.footShadowL) {
          this._addShadow(pose.footShadowL.x, pose.footShadowL.y, pose.footShadowL.rx, pose.footShadowL.ry, pose.footShadowL.alpha);
        }
        if (pose.footShadowR) {
          this._addShadow(pose.footShadowR.x, pose.footShadowR.y, pose.footShadowR.rx, pose.footShadowR.ry, pose.footShadowR.alpha);
        }
      }

      // Ground boss aura & status rings
      if (!isEntering) {
        if (e.isBoss) {
          const auraR = e.radius * 1.48 * depthScale + Math.sin(time * 6) * 2.5;
          const arch = e.bossArchetype || (isT2 ? 'crystal' : 'canyon');
          const auraHex = arch === 'bio' ? 0x76e043
            : arch === 'magma' ? 0xfb7e3c
              : arch === 'cosmic' ? 0xc084fc
                : arch === 'bone' ? 0x7fffe0
                  : isT2 ? 0x22d3ee : 0xef4444;
          const auraDir = arch === 'bio' ? 1.15 : arch === 'magma' ? -1.1 : arch === 'cosmic' ? 1.55 : arch === 'bone' ? -1.25 : isT2 ? 1.4 : -1.0;

          const ag = this.groundGlowPool.next(this.fx.softGlow);
          ag.position.set(e.x, footY);
          ag.width = auraR * 2.1;
          ag.height = auraR * 2.1 * 0.46;
          ag.tint = auraHex;
          ag.alpha = 0.42;

          // Segmented rotating dashed ellipse ring
          const ringR = auraR * 0.88;
          const segCount = 10;
          const baseAng = time * auraDir;
          for (let s = 0; s < segCount; s++) {
            const a0 = baseAng + (s * Math.PI * 2) / segCount;
            const a1 = a0 + 0.36;
            gr.moveTo(e.x + Math.cos(a0) * ringR, footY + Math.sin(a0) * ringR * 0.46);
            gr.lineTo(e.x + Math.cos(a1) * ringR, footY + Math.sin(a1) * ringR * 0.46);
          }
          gr.stroke({ width: 2.1, color: auraHex, alpha: 0.84, cap: 'round' });

          if (!lowFx) {
            this._addGroundLight(e.x, footY, auraR * 1.15, auraHex, 0.22);
          }
        }

        if (e.slowTimer > 0) {
          const rx = e.radius * depthScale + 4;
          gr.ellipse(e.x, footY, rx, rx * 0.48);
          gr.fill({ color: 0x38bdf8, alpha: 0.20 });
          gr.stroke({ width: 1.4, color: 0x7dd3fc, alpha: 0.80 });
        }
        if (e.burnTimer > 0) {
          const rx = e.radius * depthScale + 6;
          gr.ellipse(e.x, footY, rx, rx * 0.48);
          gr.stroke({ width: 1.7, color: 0xfb923c, alpha: 0.85 });
          if (!lowFx) {
            this._addGroundLight(e.x, footY, rx * 1.8, 0xf97316, 0.24);
          }
        }
        if (e.poisonTimer > 0) {
          const rx = e.radius * depthScale + 7.5;
          gr.ellipse(e.x, footY, rx, rx * 0.48);
          gr.stroke({ width: 1.5, color: 0x4ade80, alpha: 0.78 });
        }
        if (e.goldTagged) {
          const rx = e.radius * depthScale + 2;
          gr.ellipse(e.x, footY, rx, rx * 0.48);
          gr.stroke({ width: 1.2, color: 0xfacc15, alpha: 0.65 });
        }

        if (e.tacticalRole === 'aura') {
          const auraR = 92;
          const auraPulse = 0.55 + 0.45 * Math.sin(time * 4.2 + e.id * 5);
          gr.ellipse(e.x, footY, auraR, auraR * 0.48);
          gr.fill({ color: 0xf59e0b, alpha: 0.08 + auraPulse * 0.04 });
          gr.stroke({ width: 1.8, color: 0xf59e0b, alpha: 0.46 + auraPulse * 0.24 });
        }
        if (e.bannerBuffed) {
          const brx = e.radius * depthScale * 1.18 + 3;
          gr.ellipse(e.x, footY, brx, brx * 0.48);
          gr.stroke({ width: 1.5, color: 0xfbbf24, alpha: 0.78 });
        }
        if (!e.isBoss && (e.biomeSignature || e.tacticalRole || e.hasteTimer > 0)) {
          const sigKey = e.biomeSignature || e.tacticalRole || 'haste';
          const sigHex = sigKey === 'crystal' ? 0x38d4ff
            : sigKey === 'radioactive' ? 0x76e043
              : sigKey === 'magma' ? 0xfb7e3c
                : sigKey === 'cosmic' ? 0xc084fc
                  : sigKey === 'ranged' ? 0xa3e635
                    : sigKey === 'aura' ? 0xf59e0b
                      : sigKey === 'splitter' ? 0xf43f5e : 0x4ade80;
          const rx = e.radius * depthScale * 1.28;
          const sg = this.groundGlowPool.next(this.fx.softGlow);
          sg.position.set(e.x, footY);
          sg.width = rx * 2;
          sg.height = rx * 0.96;
          sg.tint = sigHex;
          sg.alpha = 0.34;
          gr.ellipse(e.x, footY, rx * 0.86, rx * 0.86 * 0.48);
          gr.stroke({ width: (e.hasteTimer > 0 || e.tacticalRole) ? 1.9 : 1.5, color: sigHex, alpha: 0.86 });
        }
      }

      // Position Y-sorted enemy container
      v.container.zIndex = isEntering ? footY + 600 : footY;
      if (isEntering) {
        v.container.position.set(rigX, anchorY);
        v.container.scale.set(scaleBoost);
      } else {
        v.container.position.set(0, 0);
        v.container.scale.set(1);
      }

      const rigTex = this._getRigSubTextures(rigKey);
      if (!rigTex) {
        v.cape.visible = false;
        v.legBack.visible = false;
        v.legFront.visible = false;
        v.torso.visible = false;
        v.armL.visible = false;
        v.armR.visible = false;
        v.head.visible = false;
        v.reactor.visible = false;
        v.sheen.visible = false;
        v.torsoFlash.visible = false;
        v.headFlash.visible = false;
        v.fallbackCircle.visible = true;
        v.fallbackCircle.clear();
        const col = parseCssColor(e.color || '#4ade80', 0x4ade80).hex;
        v.fallbackCircle.ellipse(isEntering ? 0 : e.x, (isEntering ? 0 : footY) - drawH * 0.45, drawW * 0.34, drawH * 0.42);
        v.fallbackCircle.fill({ color: col });
        v.fallbackCircle.stroke({ width: 2.5, color: INK_HEX });
      } else {
        v.fallbackCircle.visible = false;
        const bodyTint = e.slowTimer > 0 ? 0x9be7ff : this._getEnemyBodyTint(e);
        const applyPart = (sprite, tex, pp) => {
          if (!tex || !pp) {
            sprite.visible = false;
            return;
          }
          sprite.visible = true;
          if (sprite.texture !== tex) sprite.texture = tex;
          sprite.anchor.set(pp.part.px, pp.part.py);
          sprite.position.set(isEntering ? (pp.x - e.x) : pp.x, pp.y);
          sprite.rotation = pp.rot;
          sprite.width = pp.w * pp.scaleX;
          sprite.height = pp.h * pp.scaleY;
          sprite.tint = bodyTint;
          sprite.alpha = 1;
        };

        applyPart(v.cape, rigTex.cape, pose.capePose);
        if (pose.legFirst === 'L') {
          applyPart(v.legBack, rigTex.leg_l, pose.legPoseL);
          applyPart(v.legFront, rigTex.leg_r, pose.legPoseR);
        } else {
          applyPart(v.legBack, rigTex.leg_r, pose.legPoseR);
          applyPart(v.legFront, rigTex.leg_l, pose.legPoseL);
        }
        applyPart(v.torso, rigTex.torso, pose.torsoPose);
        applyPart(v.armL, rigTex.arm_l, pose.armPoseL);
        applyPart(v.armR, rigTex.arm_r, pose.armPoseR);
        applyPart(v.head, rigTex.head, pose.headPose);

        // Boss chest reactor pulse
        if (e.isBoss && isT2) {
          const rMeta = e.typeId === 'boss_bio'
            ? { hex: 0x9bff5a, oy: 0.03 }
            : e.typeId === 'boss_magma'
              ? { hex: 0xffa532, oy: 0.04 }
              : e.typeId === 'boss_cosmic'
                ? { hex: 0xd884fc, oy: 0.02 }
                : e.typeId === 'boss_bone'
                  ? { hex: 0x7fffe0, oy: 0.05 }
                  : { hex: 0x8cf8ff, oy: 0.04 };
          const pulse = 0.5 + 0.5 * Math.sin(time * 4.8);
          v.reactor.visible = true;
          v.reactor.position.set(isEntering ? (pose.bodyCx - e.x) : pose.bodyCx, pose.bodyCy + rMeta.oy * drawH);
          v.reactor.width = drawW * 0.42;
          v.reactor.height = drawW * 0.42;
          v.reactor.tint = rMeta.hex;
          v.reactor.alpha = 0.30 + pulse * 0.24;
        } else {
          v.reactor.visible = false;
        }

        // Frost / burn body sheen
        if (e.slowTimer > 0) {
          v.sheen.visible = true;
          v.sheen.position.set(isEntering ? (pose.bodyCx - e.x) : pose.bodyCx, pose.bodyCy);
          v.sheen.width = drawW * 0.96;
          v.sheen.height = drawH * 0.96;
          v.sheen.tint = 0x7dd3fc;
          v.sheen.alpha = 0.28;
        } else if (e.burnTimer > 0 && !lowFx) {
          v.sheen.visible = true;
          v.sheen.position.set(isEntering ? (pose.bodyCx - e.x) : pose.bodyCx, pose.bodyCy);
          v.sheen.width = drawW * 0.88;
          v.sheen.height = drawH * 0.88;
          v.sheen.tint = 0xfb923c;
          v.sheen.alpha = 0.22 + Math.sin(time * 18 + e.x) * 0.08;
        } else {
          v.sheen.visible = false;
        }

        // GPU additive white hit-flash or warm blast-light overlay on torso + head
        const syncFlash = (flashSprite, tex, pp, tintHex, alphaVal) => {
          if (!tex || !pp) {
            flashSprite.visible = false;
            return;
          }
          flashSprite.visible = true;
          if (flashSprite.texture !== tex) flashSprite.texture = tex;
          flashSprite.anchor.set(pp.part.px, pp.part.py);
          flashSprite.position.set(isEntering ? (pp.x - e.x) : pp.x, pp.y);
          flashSprite.rotation = pp.rot;
          flashSprite.width = pp.w * pp.scaleX;
          flashSprite.height = pp.h * pp.scaleY;
          flashSprite.tint = tintHex;
          flashSprite.alpha = alphaVal;
        };
        if (e.hitFlash > 0.12) {
          const fAlpha = Math.min(0.68, (e.hitFlash - 0.08) * 1.45);
          syncFlash(v.torsoFlash, rigTex.torso, pose.torsoPose, 0xfff5e0, fAlpha);
          syncFlash(v.headFlash, rigTex.head, pose.headPose, 0xfff5e0, fAlpha * 0.9);
        } else if (e.blastFlash > 0.08) {
          const bHex = parseCssColor(e.blastColor || '#fb923c', 0xfb923c).hex;
          const bAlpha = Math.min(0.62, e.blastFlash * 0.68);
          syncFlash(v.torsoFlash, rigTex.torso, pose.torsoPose, bHex, bAlpha);
          syncFlash(v.headFlash, rigTex.head, pose.headPose, bHex, bAlpha * 0.85);
        } else {
          v.torsoFlash.visible = false;
          v.headFlash.visible = false;
        }
      }

      if (isEntering) continue;

      // Biome signature mid-body badges
      const bodyY = footY - drawH * 0.48;
      if (!e.isBoss && e.biomeSignature) {
        if (e.biomeSignature === 'crystal' && e.hitShield > 0) {
          const shR = drawW * 0.58;
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = shR * 2.1;
          g.height = shR * 2.1;
          g.tint = 0x38d4ff;
          g.alpha = 0.26;
          hg.circle(e.x, bodyY, shR);
          hg.stroke({ width: 2.0, color: 0x67e8f9, alpha: 0.92 });
        } else if (e.biomeSignature === 'radioactive') {
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = drawW * 0.48;
          g.height = drawW * 0.48;
          g.tint = 0xa3e635;
          g.alpha = 0.55;
        } else if (e.biomeSignature === 'magma') {
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = drawW * 0.54;
          g.height = drawW * 0.54;
          g.tint = 0xffa532;
          g.alpha = 0.58;
        } else if (e.biomeSignature === 'cosmic' && e.shiftTelegraphTimer > 0) {
          const tFootY = e.shiftTargetY + e.radius * 0.58 * depthScale;
          hg.moveTo(e.x, footY).lineTo(e.shiftTargetX, tFootY);
          hg.stroke({ width: 1.8, color: 0xd8b4fe, alpha: 0.85 });
          hg.ellipse(e.shiftTargetX, tFootY, e.radius * 1.15, e.radius * 1.15 * 0.48);
          hg.fill({ color: 0xc084fc, alpha: 0.26 });
          hg.stroke({ width: 1.8, color: 0xe879f9, alpha: 0.9 });
        }
      }

      // Boss phase overlays
      if (e.isBoss) {
        if (e.blinkTelegraphTimer > 0) {
          const tFootY = e.blinkTargetY + e.radius * 0.58 * depthScale;
          const pulse = 0.55 + 0.45 * Math.sin(time * 24);
          hg.moveTo(e.x, footY).lineTo(e.blinkTargetX, tFootY);
          hg.stroke({ width: 2.4, color: 0xd8b4fe, alpha: 0.55 + pulse * 0.35 });
          const rr = e.radius * 1.25 * (0.94 + pulse * 0.12);
          hg.ellipse(e.blinkTargetX, tFootY, rr, rr * 0.48);
          hg.fill({ color: 0xc084fc, alpha: 0.22 });
          hg.stroke({ width: 2.2, color: 0xe879f9, alpha: 0.9 });
        }
        if (e.regenTimer > 0) {
          const regR = drawW * 0.64 * (1 + Math.sin(time * 9) * 0.08);
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = regR * 2;
          g.height = regR * 2;
          g.tint = 0x4ade80;
          g.alpha = 0.30;
          hg.circle(e.x, bodyY, drawW * 0.56);
          hg.stroke({ width: 2.2, color: 0x86efac, alpha: 0.85 });
        }
        if (e.enraged) {
          const rageR = drawW * 0.68 * (1 + Math.sin(time * 12) * 0.08);
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = rageR * 2;
          g.height = rageR * 2;
          g.tint = 0xef4444;
          g.alpha = 0.32;
        }
        if (e.armorBuffTimer > 0) {
          hg.circle(e.x, bodyY, drawW * 0.56);
          hg.stroke({ width: 2.6, color: 0xfb923c, alpha: 0.85 });
        }
        if (e.vulnerableTimer > 0) {
          hg.circle(e.x, bodyY, drawW * 0.58);
          hg.stroke({ width: 2.6, color: e.bossArchetype === 'magma' ? 0xfbbf24 : 0xfacc15, alpha: 0.94 });
        }
        if (e.shield > 0) {
          const shR = drawW * 0.62;
          const isLava = e.shieldType === 'lava';
          const isCosmic = e.shieldType === 'cosmic';
          const shHex = isLava ? 0xfb7e3c : isCosmic ? 0xc084fc : 0x38e8ff;
          const strokeHex = isLava ? 0xfdba74 : isCosmic ? 0xe879f9 : 0xa5f3fc;
          const g = this.actorOverlayGlowPool.next(this.fx.softGlow);
          g.position.set(e.x, bodyY);
          g.width = shR * 2.15;
          g.height = shR * 2.15;
          g.tint = shHex;
          g.alpha = 0.30;
          hg.circle(e.x, bodyY, shR);
          hg.stroke({ width: isLava ? 3.0 : 2.2, color: strokeHex, alpha: 0.94 });

          const arcAng = time * (isCosmic ? -3.0 : 2.6);
          hg.moveTo(
            e.x + Math.cos(arcAng - 0.5) * (shR - 2),
            bodyY + Math.sin(arcAng - 0.5) * (shR - 2)
          );
          hg.arc(e.x, bodyY, shR - 2, arcAng - 0.5, arcAng + 0.5);
          hg.stroke({ width: 2.2, color: isLava ? 0xfde047 : isCosmic ? 0xf0abfc : WHITE_HEX, alpha: 0.96, cap: 'round' });
        }
      }

      // Soft accent glows for custom 6-part tactical rigs (no crude overlay shapes)
      if (!e.isBoss && e.tacticalRole === 'ranged') {
        const sacGlow = this.actorOverlayGlowPool.next(this.fx.softGlow);
        sacGlow.position.set(e.x, bodyY - 2);
        sacGlow.width = drawW * 0.90;
        sacGlow.height = drawW * 0.62;
        sacGlow.tint = 0xa3e635;
        sacGlow.alpha = 0.28;
      } else if (!e.isBoss && e.tacticalRole === 'splitter') {
        const podGlow = this.actorOverlayGlowPool.next(this.fx.softGlow);
        podGlow.position.set(e.x, bodyY);
        podGlow.width = drawW * 0.90;
        podGlow.height = drawW * 0.68;
        podGlow.tint = 0xf43f5e;
        podGlow.alpha = 0.26;
      }

      // Armored overhead HP bar with smooth trailing damage fill
      const barW = e.isBoss ? 72 : e.isSwarmMite ? 16 : 26;
      const barH = e.isBoss ? 7 : 4;
      const bx = e.x - barW / 2;
      const topFrac = e.isBoss ? (isT2 ? 1.04 : 1.03) : 1.02;
      const arcTopPad = e.isBoss ? 11 : 7;
      const specCenterY = (ARCADE_RIG_SPECS[rigKey]?.bodyCenterY ?? -0.68) * drawH;
      const hopY = pose.bodyCy - (footY + specCenterY);
      const by = footY + Math.min(4, Math.max(-14, hopY)) - drawH * topFrac - arcTopPad;
      const pct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
      const dispPct = Math.max(pct, Math.min(1, (e.displayHp ?? e.hp) / Math.max(1, e.maxHp)));

      hg.roundRect(bx - 1.5, by - 1.5, barW + 3, barH + 3, 2.5);
      hg.fill({ color: DARK_INK_HEX });
      hg.roundRect(bx, by, barW, barH, 1.4);
      hg.fill({ color: 0x252a34 });

      if (dispPct > pct) {
        hg.roundRect(bx, by, barW * dispPct, barH, 1.4);
        hg.fill({ color: 0xfde68a });
      }

      const bossHpHex = e.enraged ? 0xef4444
        : e.bossArchetype === 'bio' ? 0x76e043
          : e.bossArchetype === 'magma' ? 0xfb7e3c
            : e.bossArchetype === 'cosmic' ? 0xc084fc
              : isT2 ? 0x22d3ee : 0xf97316;
      const unitHpHex = e.biomeSignature === 'crystal' ? 0x38d4ff
        : e.biomeSignature === 'radioactive' ? 0x76e043
          : e.biomeSignature === 'magma' ? 0xfb7e3c
            : e.biomeSignature === 'cosmic' ? 0xc084fc
              : e.tacticalRole === 'ranged' ? 0xa3e635
                : e.tacticalRole === 'aura' ? 0xf59e0b
                  : e.tacticalRole === 'splitter' ? 0xf43f5e
                    : e.isSwarmMite ? 0xfb7185 : 0xef3e36;

      if (pct > 0) {
        hg.roundRect(bx, by, barW * pct, barH, 1.4);
        hg.fill({ color: e.isBoss ? bossHpHex : unitHpHex });
      }
      if (pct > 0.04) {
        hg.rect(bx + 1, by + 0.5, Math.max(0, barW * pct - 2), 1.1);
        hg.fill({ color: WHITE_HEX, alpha: 0.28 });
      }

      if (!e.isBoss && e.hitShield > 0 && e.maxHitShield > 0) {
        const totalPips = e.maxHitShield;
        const pipSize = 4;
        const gap = 2;
        const rowW = totalPips * pipSize + (totalPips - 1) * gap;
        const sx0 = e.x - rowW / 2;
        const sy0 = by - 7;
        for (let p = 0; p < totalPips; p++) {
          hg.rect(sx0 + p * (pipSize + gap), sy0, pipSize, pipSize);
          hg.fill({ color: p < e.hitShield ? 0x67e8f9 : 0x1e293b });
          hg.stroke({ width: 1.1, color: DARK_INK_HEX });
        }
      }

      if (e.isBoss) {
        if (e.bossRole === 'vanguard') {
          hg.rect(bx + barW * 0.55, by, 1.2, barH);
          hg.fill({ color: WHITE_HEX, alpha: 0.62 });
        } else {
          hg.rect(bx + barW * 0.35, by, 1.2, barH);
          hg.rect(bx + barW * 0.70, by, 1.2, barH);
          hg.fill({ color: WHITE_HEX, alpha: 0.62 });
        }
        if (e.shield > 0 && e.maxShield > 0) {
          const shPct = Math.max(0, Math.min(1, e.shield / e.maxShield));
          const sby = by - 6;
          hg.rect(bx - 1, sby - 1, barW + 2, 5);
          hg.fill({ color: 0x081622, alpha: 0.92 });
          hg.rect(bx, sby, barW * shPct, 3);
          hg.fill({ color: e.shieldType === 'lava' ? 0xfb923c : e.shieldType === 'cosmic' ? 0xc084fc : 0x38e8ff });
        }
      }
    }

    for (let i = sorted.length; i < this._enemyViews.length; i++) {
      this._enemyViews[i].container.visible = false;
    }
  }

  _renderWeapons(engine, time, lowFx) {
    const slots = engine.state.slots;
    let used = 0;
    for (let i = 0; i < slots.length; i++) {
      const slot = slots[i];
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;

      const v = this._getWeaponView(used++);
      const pos = getSlotPosition(slot);
      const rt = engine.turretRuntime[i] || { angle: 0, recoil: 0, flash: 0 };

      this._addShadow(pos.x, pos.y + 4, 11, 5, 0.46);

      v.container.position.set(pos.x, pos.y);
      v.container.zIndex = pos.y + 20;

      const aimingLeft = Math.abs(rt.angle) > Math.PI / 2;
      const kick = rt.kickPitch || 0;
      const effAngle = rt.angle + (aimingLeft ? kick : -kick);
      const wTex = this._getWeaponTexture(def.id);
      v.pivot.rotation = effAngle;
      const rec = rt.recoil || 0;
      v.pivot.position.set(-Math.cos(effAngle) * rec, -Math.sin(effAngle) * rec);
      v.pivot.scale.set(1, aimingLeft ? -1 : 1);

      let muzzleOffset = 30;
      if (wTex) {
        if (v.gun.texture !== wTex.texture) v.gun.texture = wTex.texture;
        v.gun.anchor.set(wTex.anchorX, wTex.anchorY);
        v.gun.position.set(0, 0);
        muzzleOffset = wTex.muzzle || 30;
      }

      const ammo = def.ammoType || 'pistol';
      const chargeAmt = rt.charge || 0;
      const heatAmt = rt.heat || 0;
      if (def.id === 'railgun' || ammo === 'cosmic') {
        const pulse = Math.max(chargeAmt, def.id === 'railgun' ? (0.20 + Math.sin(time * 9) * 0.16) : 0);
        if (pulse > 0.08) {
          v.charge.visible = true;
          v.charge.anchor.set(0, 0.5);
          v.charge.position.set(-7.5, -1.2);
          v.charge.width = 7 + pulse * 10;
          v.charge.height = 2.0 + pulse * 1.4;
          v.charge.tint = ammo === 'cosmic' ? 0x2dd4bf : 0xfb923c;
          v.charge.alpha = Math.min(0.95, 0.25 + pulse * 0.7);
        } else {
          v.charge.visible = false;
        }
      } else {
        v.charge.visible = false;
      }

      // Barrel overheat glow (Minigun/LMG/rapid fire) OR railgun/starbreaker muzzle charge core
      if ((ammo === 'railgun' || ammo === 'cosmic') && chargeAmt > 0.35) {
        v.heatGlow.visible = true;
        v.heatGlow.position.set(muzzleOffset - 2, 0);
        const s = 6 + chargeAmt * 14;
        v.heatGlow.width = s;
        v.heatGlow.height = s;
        v.heatGlow.tint = ammo === 'cosmic' ? 0x2dd4bf : 0xfb923c;
        v.heatGlow.alpha = Math.min(0.92, chargeAmt * 0.85);
      } else if (heatAmt > 0.14) {
        v.heatGlow.visible = true;
        v.heatGlow.position.set(muzzleOffset - 3, 0);
        const spinFlicker = def.id === 'minigun' ? (0.85 + Math.sin(time * 48 + i) * 0.2) : 1.0;
        const s = (10 + heatAmt * 14) * spinFlicker;
        v.heatGlow.width = s;
        v.heatGlow.height = s;
        v.heatGlow.tint = 0xff5518;
        v.heatGlow.alpha = Math.min(0.72, heatAmt * 0.78);
      } else {
        v.heatGlow.visible = false;
      }

      if (rt.flash > 0.1) {
        const f = rt.flash;
        const seed = rt.flashSeed || 0.5;
        const isCosmic = ammo === 'cosmic';
        const isHeavy = ammo === 'sniper' || ammo === 'buckshot' || ammo === 'slug_buck' || ammo === 'rocket' || ammo === 'thermobaric' || ammo === 'railgun';
        const scaleLen = (isHeavy ? 0.78 : 0.55) * f * (0.85 + seed * 0.35);
        const scaleWid = (isHeavy ? 0.68 : 0.46) * f;
        v.muzzle.visible = true;
        v.muzzle.position.set(muzzleOffset, 0);
        v.muzzle.scale.set(scaleLen, scaleWid);
        v.muzzle.tint = isCosmic ? 0x2dd4bf : 0xffcb5c;
        v.muzzle.alpha = Math.min(1, f * 1.25);

        if (!lowFx) {
          const mx = pos.x + Math.cos(effAngle) * (muzzleOffset + 6 - rec);
          const my = pos.y + Math.sin(effAngle) * (muzzleOffset + 6 - rec);
          this._addGroundLight(mx, my, isHeavy ? 68 : 46, isCosmic ? 0x2dd4bf : 0xffa838, Math.min(0.72, f * 0.62));
          if (f > 0.25 && (ammo === 'rocket' || ammo === 'thermobaric')) {
            const bx = pos.x - Math.cos(effAngle) * 16;
            const by = pos.y - Math.sin(effAngle) * 16;
            this._addGroundLight(bx, by, 38, 0xf97316, Math.min(0.50, f * 0.42));
          }
        }
      } else {
        v.muzzle.visible = false;
      }

      // Level pill + 1-3 tier specialization evolution pips (dirty-checked!)
      const activeSpecs = getActiveWeaponSpecs(slot.weaponId, slot.level, engine.state.weaponSpecs);
      const specCount = activeSpecs.length;
      const badgeKey = `${slot.level > 1 ? 1 : 0}|${specCount}|${slot.side}`;
      if (v._lastBadgeKey !== badgeKey) {
        v._lastBadgeKey = badgeKey;
        const padHalf = 28;
        const bg = v.badgeBg;
        bg.clear();
        bg.roundRect(-12.5, padHalf - 3.5, 25, 10.5, 3);
        bg.fill({ color: 0x111317 });
        bg.stroke({ width: 1, color: 0x111317 });
        if (specCount > 0) {
          const pipOff = padHalf - 7.5;
          const dir = slot.side === 'left' ? 1 : -1;
          for (let p = 0; p < Math.min(3, specCount); p++) {
            const gx = (slot.side === 'left' ? -pipOff : pipOff) + dir * p * 6.5;
            const gy = -pipOff;
            bg.circle(gx, gy, 3.1);
            bg.fill({ color: INK_HEX });
            bg.circle(gx, gy, 1.9);
            bg.fill({ color: p === 2 ? 0x4ade80 : 0xf2c849 });
          }
        }
      }
      // Subtle rotating evolution energy arcs on pad perimeter for Lv.20+ (2-3 perks)
      if (specCount >= 2 && !lowFx) {
        const arcCol = specCount >= 3 ? 0x4ade80 : 0xfbbf24;
        const aBase = time * (specCount >= 3 ? 1.45 : 0.95) + i * 1.1;
        for (let k = 0; k < 2; k++) {
          const a0 = aBase + k * Math.PI;
          const a1 = a0 + 0.92;
          this.slotRangeGfx.moveTo(pos.x + Math.cos(a0) * 27, pos.y + Math.sin(a0) * 27);
          this.slotRangeGfx.arc(pos.x, pos.y, 27, a0, a1);
        }
        this.slotRangeGfx.stroke({ width: 1.6, color: arcCol, alpha: 0.45, cap: 'round' });
      }
      v.lvText.position.set(0, 30.0);
      setTextCached(v.lvText, `Sv.${slot.level}`, slot.level > 1 ? 0xf5da82 : 0xe6e0d2);
    }

    for (let i = used; i < this._weaponViews.length; i++) {
      this._weaponViews[i].container.visible = false;
    }
  }

  _renderCommander(engine, time, lowFx) {
    const c = engine.commander;
    if (!c) {
      this.cmdContainer.visible = false;
      return;
    }
    this.cmdContainer.visible = true;
    const recoil = c.recoil || 0;
    const flash = c.flash || 0;
    const aimAngle = c.aimAngle ?? -Math.PI / 2;
    const bonuses = computeCommanderBonuses(engine.state);
    const body = this._getCommanderBody(bonuses);
    const rifle = this._getCommanderRifle(bonuses.weaponSetId);
    const breathe = Math.sin(time * 3.4) * 0.65;

    this._addShadow(c.x, c.y + 15.2, 13.8, 5.4, 0.48);

    this.cmdContainer.position.set(c.x, c.y);
    this.cmdContainer.zIndex = c.y + 10;

    if (this.cmdBodySprite.texture !== body.texture) this.cmdBodySprite.texture = body.texture;
    this.cmdBodySprite.anchor.set(body.anchorX, body.anchorY);
    this.cmdBodySprite.position.set(0, breathe * 0.75);

    const kick = recoil * 0.58;
    this.cmdRiflePivot.position.set(0, -3 + breathe * 0.4);
    this.cmdRiflePivot.rotation = aimAngle;
    if (this.cmdRifleSprite.texture !== rifle.texture) this.cmdRifleSprite.texture = rifle.texture;
    this.cmdRifleSprite.anchor.set(rifle.anchorX, rifle.anchorY);
    this.cmdRifleSprite.position.set(-kick, rifle.offsetY);

    if (flash > 0.12) {
      const isCrystalWep = bonuses.weaponSetId === 'crystal';
      this.cmdMuzzleSprite.visible = true;
      this.cmdMuzzleSprite.position.set(rifle.muzzleX - kick, rifle.offsetY);
      this.cmdMuzzleSprite.scale.set(0.40 + flash * 0.28, 0.34 + flash * 0.22);
      this.cmdMuzzleSprite.tint = isCrystalWep ? 0x5bf0ff : 0xffcb5c;
      this.cmdMuzzleSprite.alpha = Math.min(1, flash * 1.25);
      if (!lowFx) {
        const bx = c.x + Math.cos(aimAngle) * (rifle.muzzleX + 4 - kick) - Math.sin(aimAngle) * rifle.offsetY;
        const by = c.y - 3 + Math.sin(aimAngle) * (rifle.muzzleX + 4 - kick) + Math.cos(aimAngle) * rifle.offsetY;
        this._addGroundLight(bx, by, 50, isCrystalWep ? 0x5bf0ff : 0xffb82e, Math.min(0.60, flash * 0.54));
      }
    } else {
      this.cmdMuzzleSprite.visible = false;
    }
  }

  _renderPet(engine, time) {
    const activeId = engine?.state?.pets?.activeId;
    if (!activeId || !engine.state.pets?.owned?.[activeId]) {
      this.petContainer.visible = false;
      return;
    }
    const def = PETS_BY_ID[activeId];
    const p = engine.pet;
    const tex = def && p
      ? (this._getPetTexture(activeId, p.dir) || this._getPetTexture(activeId, 'front') || this._getPetTexture(activeId, 'portrait'))
      : null;
    if (!tex) {
      this.petContainer.visible = false;
      return;
    }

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
    const aspect = tex.width / Math.max(1, tex.height);
    const drawW = aspect >= 1 ? baseSize : baseSize * aspect;
    const drawH = aspect >= 1 ? baseSize / aspect : baseSize;

    const shadowScale = Math.max(0.55, 1 - hopY * 0.028);
    this._addShadow(p.x, p.y + 4, (drawW * 0.38) * shadowScale, 4.6 * shadowScale, 0.36);

    this.petContainer.visible = true;
    this.petContainer.position.set(p.x, p.y + 6 - hopY);
    this.petContainer.rotation = tilt;
    this.petContainer.zIndex = p.y + 8;

    if (this.petSprite.texture !== tex) this.petSprite.texture = tex;
    this.petSprite.width = drawW * (1 - breath * 0.55) * turnSquashX * (p.dir === 'side' && p.flipX ? -1 : 1);
    this.petSprite.height = drawH * (1 + breath) * turnStretchY;
  }

  _renderDrones(engine, time, lowFx) {
    const list = engine.drones || [];
    const droneTex = this._getUnitTexture('drone');
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      const v = this._getDroneView(i);
      const hoverY = Math.sin(time * 9 + d.angle) * 2.2;
      this._addShadow(d.x, d.y + 13, 9, 4, 0.28);

      v.container.position.set(d.x, d.y + hoverY);
      v.container.zIndex = d.y + 200;
      if (droneTex) {
        v.sprite.texture = droneTex;
        v.sprite.width = 28;
        v.sprite.height = 28;
        v.sprite.rotation = Math.sin(time * 3 + d.angle) * 0.2;
      }
      v.glow.visible = !lowFx;
      if (!lowFx) {
        v.glow.width = 34;
        v.glow.height = 34;
        v.glow.tint = 0x38bdf8;
        v.glow.alpha = 0.28;
      }
    }
    for (let i = list.length; i < this._droneViews.length; i++) {
      this._droneViews[i].container.visible = false;
    }
  }

  _renderProjectiles(engine, time, lowFx) {
    const list = engine.projectiles || [];
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const ang = p.angle !== undefined ? p.angle : Math.atan2(p.vy, p.vx);
      const ammo = p.ammoType || (p.isRocket ? 'rocket' : 'pistol');
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);

      // Projectile body sprite
      const projKey = ammo === 'buckshot' || ammo === 'slug_buck' || ammo === 'rocket' || ammo === 'thermobaric' || ammo === 'sniper' || ammo === 'railgun' || ammo === 'cosmic' || ammo === 'pistol' || ammo === 'minigun'
        ? ammo
        : 'rifle';
      const bodyTex = this.fx.projectiles[projKey] || this.fx.projectiles.rifle;
      const body = this.projBodyPool.next(bodyTex);
      body.position.set(p.x, p.y);
      body.rotation = ang;
      body.scale.set(1, 1);
      body.tint = WHITE_HEX;
      body.alpha = 1;

      // Glowing additive tracer wakes + dynamic lights
      if (ammo === 'buckshot' || ammo === 'slug_buck') {
        const w = this.projWakePool.next(this.fx.tracerWake);
        w.anchor.set(1, 0.5);
        w.position.set(p.x - cos * 1, p.y - sin * 1);
        w.rotation = ang;
        w.width = 11;
        w.height = ammo === 'slug_buck' ? 2.8 : 2.1;
        w.tint = ammo === 'slug_buck' ? 0xfbbf24 : 0xd6d3d1;
        w.alpha = 0.42;
      } else if (ammo === 'rocket' || ammo === 'thermobaric') {
        const isThermo = ammo === 'thermobaric';
        const flicker = 0.8 + Math.sin(time * 65 + p.x) * 0.25;
        const fl = this.projFlamePool.next(this.fx.flameCone);
        fl.anchor.set(1, 0.5);
        fl.position.set(p.x - cos * 7.5, p.y - sin * 7.5);
        fl.rotation = ang;
        fl.width = (isThermo ? 14 : 11) * flicker;
        fl.height = isThermo ? 6.5 : 5.0;
        fl.alpha = 0.95;
        if (!lowFx) {
          this._addGroundLight(p.x, p.y, isThermo ? 52 : 42, isThermo ? 0xff7828 : 0xf97316, isThermo ? 0.52 : 0.46);
        }
      } else if (ammo === 'sniper') {
        const w = this.projWakePool.next(this.fx.tracerWake);
        w.anchor.set(1, 0.5);
        w.position.set(p.x - cos * 4, p.y - sin * 4);
        w.rotation = ang;
        w.width = 38;
        w.height = 3.2;
        w.tint = 0xe2e8f0;
        w.alpha = 0.62;
      } else if (ammo === 'railgun') {
        const w = this.projWakePool.next(this.fx.tracerWake);
        w.anchor.set(1, 0.5);
        w.position.set(p.x - cos * 4, p.y - sin * 4);
        w.rotation = ang;
        w.width = 40;
        w.height = 4.2;
        w.tint = 0xfb923c;
        w.alpha = 0.82;
        if (!lowFx) this._addGroundLight(p.x, p.y, 44, 0xfb923c, 0.48);
      } else if (ammo === 'cosmic') {
        const w = this.projWakePool.next(this.fx.tracerWake);
        w.anchor.set(1, 0.5);
        w.position.set(p.x - cos * 3, p.y - sin * 3);
        w.rotation = ang;
        w.width = 26;
        w.height = 3.8;
        w.tint = 0x2dd4bf;
        w.alpha = 0.72;
        if (!lowFx) this._addGroundLight(p.x, p.y, 36, 0x2dd4bf, 0.44);
      } else {
        const isPistol = ammo === 'pistol';
        const isMinigun = ammo === 'minigun';
        const w = this.projWakePool.next(this.fx.tracerWake);
        w.anchor.set(1, 0.5);
        w.position.set(p.x - cos * (isPistol ? 4 : 5.5), p.y - sin * (isPistol ? 4 : 5.5));
        w.rotation = ang;
        w.width = isPistol ? 26 : isMinigun ? 40 : 34;
        w.height = isPistol ? 3.0 : 3.6;
        w.tint = isMinigun ? 0xfdba74 : 0xfff7d6;
        w.alpha = 0.88;
        if (isMinigun && !lowFx) {
          this._addGroundLight(p.x, p.y, 22, 0xfb923c, 0.22);
        }
      }
    }

    // Enemy acid projectiles (drawn on L9 lightningGfx so they remain vivid above actors)
    const eProj = engine.enemyProjectiles || [];
    if (eProj.length > 0) {
      const ag = this.lightningGfx;
      for (let i = 0; i < eProj.length; i++) {
        const p = eProj[i];
        const ang = Math.atan2(p.vy, p.vx);
        const tx = p.x - Math.cos(ang) * 11;
        const ty = p.y - Math.sin(ang) * 11;
        ag.moveTo(tx, ty).lineTo(p.x, p.y);
        ag.stroke({ width: 4.0, color: 0x84cc16, alpha: 0.45, cap: 'round' });
        ag.circle(p.x, p.y, 5.2);
        ag.fill({ color: DARK_INK_HEX });
        ag.circle(p.x, p.y, 3.8);
        ag.fill({ color: 0xa3e635 });
        ag.circle(p.x - 1, p.y - 1, 1.6);
        ag.fill({ color: 0xecfccb });
        if (!lowFx) {
          this._addGroundLight(p.x, p.y, 26, 0xa3e635, 0.35);
        }
      }
    }
  }

  _renderLightningArcs(engine, time, lowFx) {
    const list = engine.lightningArcs;
    if (!list || list.length === 0) return;
    const g = this.lightningGfx;
    for (let i = 0; i < list.length; i++) {
      const arc = list[i];
      const alpha = Math.max(0, arc.life / arc.maxLife);
      const dx = arc.x2 - arc.x1;
      const dy = arc.y2 - arc.y1;
      const len = Math.max(1, Math.hypot(dx, dy));
      const nx = -dy / len;
      const ny = dx / len;
      const segs = 4;

      const ptsX = [arc.x1];
      const ptsY = [arc.y1];
      for (let s = 1; s < segs; s++) {
        const t = s / segs;
        const jag = Math.sin(arc.seed * 40 + s * 7.3 + time * 45) * 6.5;
        ptsX.push(arc.x1 + dx * t + nx * jag);
        ptsY.push(arc.y1 + dy * t + ny * jag);
      }
      ptsX.push(arc.x2);
      ptsY.push(arc.y2);

      // Outer cyan halo
      g.moveTo(ptsX[0], ptsY[0]);
      for (let k = 1; k < ptsX.length; k++) g.lineTo(ptsX[k], ptsY[k]);
      g.stroke({ width: 4.4, color: 0x38bdf8, alpha: alpha * 0.72, cap: 'round', join: 'round' });

      // Crisp hot white core
      g.moveTo(ptsX[0], ptsY[0]);
      for (let k = 1; k < ptsX.length; k++) g.lineTo(ptsX[k], ptsY[k]);
      g.stroke({ width: 1.5, color: 0xf0f9ff, alpha, cap: 'round', join: 'round' });

      if (!lowFx) {
        this._addGroundLight((arc.x1 + arc.x2) * 0.5, (arc.y1 + arc.y2) * 0.5, Math.min(72, len * 0.65), 0x38bdf8, alpha * 0.34);
      }
    }
  }

  _renderParticles(engine) {
    const list = engine.particles || [];
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      const alpha = Math.max(0, p.life / Math.max(0.001, p.maxLife));
      const col = parseCssColor(p.color, 0xffffff, 1);

      if (p.isSmoke) {
        const s = this.vfxNormalPool.next(this.fx.smoke);
        s.anchor.set(0.5);
        s.position.set(p.x, p.y);
        s.width = p.size * 2.2;
        s.height = p.size * 2.2;
        s.rotation = (p.seed || i * 0.7) % 6.28;
        s.tint = col.hex;
        s.alpha = alpha * 0.42;
      } else if (p.isShell) {
        const z = p.z || 0;
        const a = Math.min(1, alpha * 1.6);
        if (z > 0.5) {
          this._addShadow(p.x, p.y + 1.5, 2.2, 1.0, a * 0.36);
        }
        const s = this.vfxNormalPool.next(this.fx.white);
        s.anchor.set(0.5);
        s.position.set(p.x, p.y - z);
        s.rotation = p.rot || 0;
        s.width = p.size || 3.2;
        s.height = p.isShotgunHull ? 2.2 : 1.65;
        s.tint = col.hex;
        s.alpha = a;
      } else if (p.isChunk) {
        const z = p.z || 0;
        const a = Math.min(1, alpha * 1.45);
        if (z > 0.5) {
          this._addShadow(p.x, p.y + 2, p.size * 0.58, p.size * 0.28, a * 0.36);
        }
        const s = this.vfxNormalPool.next(this.fx.white);
        s.anchor.set(0.5);
        s.position.set(p.x, p.y - z);
        s.rotation = p.rot || 0;
        s.width = (p.size || 3.4) * 0.96;
        s.height = (p.size || 3.4) * 0.64;
        s.tint = col.hex;
        s.alpha = a;
      } else if (p.isSpark) {
        const vx = p.vx || 0;
        const vy = p.vy || 0;
        const len = Math.max(4, Math.hypot(vx, vy) * 0.036);
        const s = this.vfxAddPool.next(this.fx.spark);
        s.anchor.set(1, 0.5);
        s.position.set(p.x, p.y);
        s.rotation = Math.atan2(vy, vx);
        s.width = len;
        s.height = 3.2;
        s.tint = col.hex;
        s.alpha = alpha;
      } else if (p.isMote) {
        const sz = p.size * (0.65 + alpha * 0.55) * 3.4;
        const s = this.vfxAddPool.next(this.fx.mote);
        s.anchor.set(0.5);
        s.position.set(p.x, p.y);
        s.rotation = 0;
        s.width = sz;
        s.height = sz * 1.15;
        s.tint = col.hex;
        s.alpha = alpha * 0.95;
      } else {
        const s = this.vfxAddPool.next(this.fx.softGlow);
        s.anchor.set(0.5);
        s.position.set(p.x, p.y);
        s.rotation = 0;
        const sz = Math.max(2, p.size * alpha * 3.2);
        s.width = sz;
        s.height = sz;
        s.tint = col.hex;
        s.alpha = alpha;
      }
    }
  }

  _renderAmbientParticles(time, lowFx) {
    if (lowFx) return;
    if (this._ambientBiome !== this.biomeId) {
      this._initAmbientParticles(this.biomeId);
    }
    const profile = BIOME_AMBIENT_PROFILES[this.biomeId] || BIOME_AMBIENT_PROFILES.desert;
    const dt = Math.min(0.05, Math.max(0.001, time - this._lastAmbientTime));
    this._lastAmbientTime = time;
    const pool = profile.additive ? this.ambientAddPool : this.ambientNormalPool;

    const list = this._ambientParticles;
    for (let i = 0; i < list.length; i++) {
      const p = list[i];
      p.x += (p.vx + Math.sin(time * 1.8 + p.phase) * 6) * dt;
      p.y += p.vy * dt;
      if (p.x > WORLD_W + 16) p.x = -16;
      else if (p.x < -16) p.x = WORLD_W + 16;
      if (p.y > BASE_Y + 48) p.y = -12;
      else if (p.y < -16) p.y = BASE_Y + 44;

      const s = pool.next(this.fx.softGlow);
      s.position.set(p.x, p.y);
      const pulse = 0.65 + 0.35 * Math.sin(time * profile.twinkle + p.phase);
      const sz = p.size * (0.85 + pulse * 0.25);
      s.width = sz;
      s.height = sz;
      s.tint = p.color;
      s.alpha = p.alpha * pulse;

      if (profile.additive) {
        const core = pool.next(this.fx.softGlow);
        core.position.set(p.x, p.y);
        core.width = sz * 0.38;
        core.height = sz * 0.38;
        core.tint = 0xffffff;
        core.alpha = Math.min(0.85, p.alpha * pulse * 1.1);
      }
    }
  }

  _renderPetFx(engine) {
    const list = engine?.petFx;
    if (!list || list.length === 0) return;
    for (let i = 0; i < list.length; i++) {
      const fx = list[i];
      const tex = fx.kind === 'heart' ? this.fx.petFx.heart : this.fx.petFx.sparkle;
      const s = this.petFxPool.next(tex);
      s.position.set(fx.x, fx.y);
      s.scale.set(fx.scale || 1);
      s.alpha = Math.max(0, Math.min(1, fx.life / Math.max(0.001, fx.maxLife)));
    }
  }

  _renderFloatingTexts(engine) {
    const rawList = engine.floatingTexts || [];
    const startIdx = rawList.length > 10 ? rawList.length - 10 : 0;
    let used = 0;

    for (let i = startIdx; i < rawList.length; i++) {
      const ft = rawList[i];
      const prog = 1 - ft.life / Math.max(0.001, ft.maxLife);
      const alpha = Math.max(0, Math.min(1, (ft.life / Math.max(0.001, ft.maxLife)) * 1.45));
      const pop = prog < 0.16
        ? (ft.isCrit ? 1.48 - (prog / 0.16) * 0.42 : 1.22 - (prog / 0.16) * 0.22)
        : (ft.isCrit ? 1.06 : 1.0);
      const fontSize = ft.isCrit ? 12 : ft.isBig ? 10.5 : 9.2;
      const strokeW = ft.isCrit ? 2.6 : 2.0;

      if (!ft._parsedPixi) {
        ft._parsedPixi = cleanArcadeText(ft.text);
      }
      const parsed = ft._parsedPixi;
      const t = this._getFloatingText(used++);
      const fillHex = parseCssColor(ft.color, 0xffffff).hex;
      setTextCached(t, parsed.text, fillHex, fontSize, strokeW);
      t.position.set(ft.x, ft.y - 10);
      t.scale.set(pop);
      t.alpha = alpha;

      if (parsed.hasCoin || parsed.hasCore) {
        const halfScaledW = t.width * 0.5;
        const dotX = ft.x + halfScaledW + 5 * pop;
        const dotY = ft.y - 10;
        const dg = this.floatingDotGfx;
        if (parsed.hasCore) {
          dg.moveTo(dotX, dotY - 3.5 * pop);
          dg.lineTo(dotX + 3.2 * pop, dotY);
          dg.lineTo(dotX, dotY + 3.5 * pop);
          dg.lineTo(dotX - 3.2 * pop, dotY);
          dg.closePath();
          dg.fill({ color: 0x4ad8ff, alpha });
          dg.stroke({ width: 1.6, color: DARK_INK_HEX, alpha });
        } else {
          dg.circle(dotX, dotY, 3.2 * pop);
          dg.fill({ color: 0xf7c844, alpha });
          dg.stroke({ width: 1.6, color: DARK_INK_HEX, alpha });
        }
      }
    }

    for (let i = used; i < this._floatingTexts.length; i++) {
      this._floatingTexts[i].visible = false;
    }
  }

  _renderComboBanner(engine) {
    const b = engine.comboBanner;
    if (!b) {
      this.comboText.visible = false;
      return;
    }
    const elapsed = b.maxLife - b.life;
    const pop = elapsed < 0.14 ? 0.65 + (elapsed / 0.14) * 0.48 : Math.max(1.0, 1.13 - (elapsed - 0.14) * 0.4);
    const alpha = Math.max(0, Math.min(1, b.life / 0.28));
    const y = 78 - elapsed * 14;
    const cleanBanner = b.text.replace(/[💥🛡⚡🔥]/gu, '').replace(/\uFE0F/g, '').trim();
    const accentHex = parseCssColor(b.color || '#ffe164', 0xffe164).hex;

    this.comboText.visible = true;
    setTextCached(this.comboText, cleanBanner, accentHex, 12, 3);
    const pillW = Math.min(184, Math.max(120, this.comboText.width / Math.max(0.1, this.comboText.scale.x) + 26)) * pop;
    const pillH = 26 * pop;

    const g = this.bannerGfx;
    g.roundRect(WORLD_W / 2 - pillW * 0.5, y - pillH * 0.5, pillW, pillH, 9 * pop);
    g.fill({ color: 0x242934, alpha });
    g.stroke({ width: 2.4, color: DARK_INK_HEX, alpha });
    g.rect(WORLD_W / 2 - pillW * 0.5 + 3 * pop, y - pillH * 0.5 + 3 * pop, 4 * pop, pillH - 6 * pop);
    g.fill({ color: accentHex, alpha });

    this.comboText.position.set(WORLD_W / 2 + 2 * pop, y + 0.5);
    this.comboText.scale.set(pop);
    this.comboText.alpha = alpha;
  }

  _renderBossEntranceOverlay(engine) {
    const g = this.bannerGfx;
    // Subtle biome atmosphere edge vignette (0 FPS cost, skipped in lowFxMode)
    if (!engine.state?.lowFxMode) {
      const atmMap = {
        desert: 0xf59e0b,
        crystal: 0x38bdf8,
        radioactive: 0x84cc16,
        magma: 0xf97316,
        cosmic: 0xa855f7,
        bone: 0x2dd4bf,
      };
      const atmHex = atmMap[this.biomeId] ?? 0xf59e0b;
      g.rect(0, 0, WORLD_W, 18);
      g.rect(0, WORLD_H - 18, WORLD_W, 18);
      g.fill({ color: atmHex, alpha: 0.09 });
      g.rect(0, 18, WORLD_W, 12);
      g.rect(0, WORLD_H - 30, WORLD_W, 12);
      g.fill({ color: atmHex, alpha: 0.04 });
    }
    if (engine.bossVignette > 0) {
      const vigHex = engine.bossVignetteColor === '#22d3ee' ? 0x0ea5e9 : 0xdc2626;
      const a = engine.bossVignette * 0.22;
      g.rect(0, 0, WORLD_W, 28);
      g.rect(0, WORLD_H - 28, WORLD_W, 28);
      g.rect(0, 28, 18, WORLD_H - 56);
      g.rect(WORLD_W - 18, 28, 18, WORLD_H - 56);
      g.fill({ color: vigHex, alpha: a });
    }

    const banner = engine.bossBanner;
    if (!banner) {
      this.bossKickerText.visible = false;
      this.bossNameText.visible = false;
      return;
    }

    const elapsed = banner.maxLife - banner.life;
    const enterT = Math.min(1, elapsed / 0.22);
    const exitT = Math.min(1, banner.life / 0.30);
    const alpha = Math.max(0, Math.min(enterT, exitT));
    const slideOffset = (1 - enterT) * -28;
    const isT2 = banner.tier >= 2;
    const boxW = 190;
    const boxH = 48;
    const bx = (WORLD_W - boxW) / 2;
    const by = 104 + slideOffset;

    g.roundRect(bx, by + 3, boxW, boxH, 11);
    g.fill({ color: DARK_INK_HEX, alpha });

    g.roundRect(bx, by, boxW, boxH, 11);
    g.fill({ color: isT2 ? 0x1c63ab : 0xb73227, alpha });
    g.stroke({ width: 2.6, color: DARK_INK_HEX, alpha });

    g.roundRect(bx + 4, by + 2.5, boxW - 8, 5, 3);
    g.fill({ color: 0xfffae0, alpha: alpha * 0.24 });

    // Badge icon on left
    const badgeX = bx + 20;
    const badgeY = by + boxH / 2;
    if (isT2) {
      g.moveTo(badgeX, badgeY - 10)
        .lineTo(badgeX + 9, badgeY - 3)
        .lineTo(badgeX + 6, badgeY + 9)
        .lineTo(badgeX - 6, badgeY + 9)
        .lineTo(badgeX - 9, badgeY - 3)
        .closePath();
      g.fill({ color: 0x5ce8ff, alpha });
      g.stroke({ width: 2, color: DARK_INK_HEX, alpha });
    } else {
      g.moveTo(badgeX, badgeY - 9.5)
        .lineTo(badgeX + 10, badgeY + 8.5)
        .lineTo(badgeX - 10, badgeY + 8.5)
        .closePath();
      g.fill({ color: 0xfbbf24, alpha });
      g.stroke({ width: 2, color: DARK_INK_HEX, alpha });
      g.rect(badgeX - 1.3, badgeY - 3.5, 2.6, 5.5);
      g.fill({ color: DARK_INK_HEX, alpha });
      g.circle(badgeX, badgeY + 5, 1.4);
      g.fill({ color: DARK_INK_HEX, alpha });
    }

    const tx = bx + boxW * 0.56;
    const kickerTxt = banner.role === 'lord'
      ? 'BÖLGE LORDU İNDİ'
      : banner.role === 'vanguard'
        ? 'ÖNCÜ BOSS İNDİ'
        : isT2 ? 'KADEME II • ELİT BOSS' : 'KADEME I • BOSS İNDİ';
    const bossLabel = (banner.name || 'BOSS').toLocaleUpperCase('tr-TR');

    this.bossKickerText.visible = true;
    setTextCached(this.bossKickerText, kickerTxt, isT2 ? 0xa8f5ff : 0xffe47a, 9.2, 2.6);
    this.bossKickerText.position.set(tx, by + 17.5);
    this.bossKickerText.alpha = alpha;

    this.bossNameText.visible = true;
    setTextCached(this.bossNameText, bossLabel, 0xfff9e6, 12.5, 3);
    this.bossNameText.position.set(tx, by + 36);
    this.bossNameText.alpha = alpha;
  }
}
