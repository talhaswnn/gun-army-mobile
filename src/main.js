import { CAMPAIGN_REGIONS_BY_ID, MAX_CRATE_LEVEL } from './data.js?v=161';
import { GameEngine, getSlotPosition } from './engine.js?v=161';
import { GameRenderer } from './renderer.js?v=161';
import { loadState, saveState } from './state.js?v=161';
import { UIController } from './ui.js?v=162';

const canvas = document.getElementById('game-canvas');
const renderer = new GameRenderer(canvas);
const bootSplash = document.getElementById('boot-splash');

let state = loadState();
let saveTimeout = null;
let saveIdleId = null;
let saveIdleFallbackTimer = null;

function flushSaveNow() {
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    saveTimeout = null;
  }
  if (saveIdleId !== null && typeof window.cancelIdleCallback === 'function') {
    window.cancelIdleCallback(saveIdleId);
    saveIdleId = null;
  }
  if (saveIdleFallbackTimer) {
    clearTimeout(saveIdleFallbackTimer);
    saveIdleFallbackTimer = null;
  }
  saveState(state);
}

function scheduleSave() {
  if (saveTimeout || saveIdleId !== null || saveIdleFallbackTimer) return;
  saveTimeout = setTimeout(() => {
    saveTimeout = null;
    if (typeof window.requestIdleCallback === 'function') {
      saveIdleId = window.requestIdleCallback(() => {
        saveIdleId = null;
        saveState(state);
      }, { timeout: 1000 });
    } else {
      saveIdleFallbackTimer = setTimeout(() => {
        saveIdleFallbackTimer = null;
        saveState(state);
      }, 0);
    }
  }, 2500);
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') flushSaveNow();
});
window.addEventListener('pagehide', flushSaveNow);
window.addEventListener('beforeunload', flushSaveNow);

let ui = null;
let engine = null;

function initGame(initialState) {
  state = initialState;
  state.theme = 'arcade';
  document.documentElement.setAttribute('data-theme', 'arcade');
  engine = new GameEngine(state, {
    onHudDirty: () => ui?.markHudDirty(),
    onWaveStateChanged: () => ui?.markWaveDirty(),
    onBossUpdate: (boss) => ui?.updateBossBar(boss),
    onToast: (msg) => ui?.showToast(msg),
    onSaveRequest: scheduleSave,
  });

  if (!ui) {
    ui = new UIController(
      state,
      engine,
      (freshState) => {
        saveState(freshState);
        initGame(freshState);
        ui.state = freshState;
        ui.engine = engine;
        ui.resetCaches();
        ui.refreshAll();
      }
    );
    ui.getSlotClientPoint = (slot) => {
      const p = getSlotPosition(slot);
      return renderer.worldToClient(p.x, p.y);
    };
  } else {
    ui.state = state;
    ui.engine = engine;
    ui.resetCaches();
    ui.refreshAll();
  }
}

initGame(state);

try {
  const qs = new URLSearchParams(window.location.search);
  const previewParam = qs.get('previewBiome');
  if (previewParam && CAMPAIGN_REGIONS_BY_ID[previewParam]) {
    renderer.previewBiomeId = previewParam;
    if (ui) {
      ui.previewBiomeId = previewParam;
      ui.refreshHud();
    }
  }
  const previewBossParam = qs.get('previewBoss');
  if (previewBossParam && engine) {
    const previewRole = qs.get('previewRole') === 'vanguard' ? 'vanguard' : 'lord';
    const spawned = engine.previewBossSpawn(previewBossParam, previewRole);
    if (spawned) {
      if (spawned.regionId && CAMPAIGN_REGIONS_BY_ID[spawned.regionId]) {
        renderer.previewBiomeId = spawned.regionId;
        if (ui) ui.previewBiomeId = spawned.regionId;
      }
      const previewPhase = Number(qs.get('previewPhase'));
      if (previewPhase === 2) {
        spawned.hp = Math.max(1, Math.round(spawned.maxHp * (previewRole === 'vanguard' ? 0.52 : 0.68)));
        engine.checkBossPhaseTransition(spawned);
      } else if (previewPhase === 3) {
        spawned.hp = Math.max(1, Math.round(spawned.maxHp * 0.33));
        engine.checkBossPhaseTransition(spawned);
      }
      if (qs.get('previewBlink') === '1' && spawned.bossArchetype === 'cosmic') {
        spawned.blinkUsesLeft = Math.max(1, spawned.blinkUsesLeft || 1);
        spawned.blinkCooldown = 0.05;
      }
      ui?.updateBossBar(spawned);
    }
    if (ui) {
      ui.refreshHud();
      ui.refreshWaveControls();
    }
  }
  const previewBarricadePct = Number(qs.get('previewBarricadePct'));
  if (Number.isFinite(previewBarricadePct) && previewBarricadePct > 0 && engine) {
    engine.waveActive = true;
    engine.spawnEnemy('walker', 25, { isPreview: true });
    const w = engine.enemies[engine.enemies.length - 1];
    if (w) {
      w.y = 505;
      w.atBarricade = true;
      w.attackCooldown = 99;
    }
    engine.previewBarricadeHit(previewBarricadePct / 100);
    if (ui) {
      ui.refreshHud();
      ui.refreshWaveControls();
    }
  }
  const previewUnitsParam = qs.get('previewBiomeUnits');
  if (previewUnitsParam && CAMPAIGN_REGIONS_BY_ID[previewUnitsParam] && engine) {
    renderer.previewBiomeId = previewUnitsParam;
    if (ui) ui.previewBiomeId = previewUnitsParam;
    engine.previewBiomeUnits(previewUnitsParam);
    if (ui) {
      ui.refreshHud();
      ui.refreshWaveControls();
    }
  }
  const crateLvParam = Number(qs.get('previewCrateLv'));
  if (Number.isInteger(crateLvParam) && crateLvParam >= 1 && crateLvParam <= MAX_CRATE_LEVEL && ui) {
    ui.previewCrateLv = crateLvParam;
    ui.refreshBench();
  }
} catch (_) {
  // Ignore URL param parsing failures
}

renderer.resize();
window.addEventListener('resize', () => {
  renderer.resize();
  if (engine) renderer.render(engine);
  ui?.positionQuickWeaponCard();
});
if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
  const ro = new ResizeObserver(() => {
    renderer.resize();
    if (engine) renderer.render(engine);
    ui?.positionQuickWeaponCard();
  });
  ro.observe(canvas.parentElement);
}

// Tap any slot (or the active pet!) on the live arena
canvas.addEventListener('click', (e) => {
  if (!ui || !engine) return;
  const w = renderer.clientToWorld(e.clientX, e.clientY);
  if (!ui.activeModalId && engine.hitTestPet(w.x, w.y)) {
    engine.petInteract();
    return;
  }
  const hitSlot = engine.hitTestSlot(w.x, w.y);
  if (hitSlot !== -1) {
    ui.openQuickWeaponCard(hitSlot);
  } else if (ui.quickWeaponSlotIndex !== null) {
    ui.closeQuickWeaponCard();
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!ui || !engine || ui.activeModalId) {
    if (canvas.style.cursor) canvas.style.cursor = '';
    return;
  }
  const w = renderer.clientToWorld(e.clientX, e.clientY);
  const hitSlot = engine.hitTestSlot(w.x, w.y);
  const hitPet = engine.hitTestPet(w.x, w.y);
  const nextCursor = (hitSlot !== -1 || hitPet) ? 'pointer' : '';
  if (canvas.style.cursor !== nextCursor) canvas.style.cursor = nextCursor;
});

canvas.addEventListener('pointerleave', () => {
  if (canvas.style.cursor) canvas.style.cursor = '';
});

// Main Game Loop — start cleanly once core sprites are decoded so zero fallback flash occurs
let lastTs = performance.now();
let timerAccum = 0;
function loop(ts) {
  const dt = (ts - lastTs) / 1000;
  lastTs = ts;

  engine.update(dt);
  renderer.render(engine);

  ui?.flushPendingHud(ts);

  timerAccum += dt;
  if (timerAccum >= 0.25) {
    timerAccum = 0;
    ui?.tickCrateTimer();
  }

  requestAnimationFrame(loop);
}

renderer.waitForCoreAssets(1800).then(() => {
  renderer.ensureTerrainCache();
  renderer.render(engine);
  if (bootSplash) {
    bootSplash.classList.add('is-done');
    setTimeout(() => bootSplash.remove(), 220);
  }
  lastTs = performance.now();
  requestAnimationFrame(loop);
});
