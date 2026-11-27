import { GameEngine } from './engine.js';
import { GameRenderer } from './renderer.js';
import { loadState, saveState } from './state.js';
import { UIController } from './ui.js';

const canvas = document.getElementById('game-canvas');
const renderer = new GameRenderer(canvas);

let state = loadState();
let saveTimeout = null;

function scheduleSave() {
  if (saveTimeout) return;
  saveTimeout = setTimeout(() => {
    saveState(state);
    saveTimeout = null;
  }, 600);
}

let ui = null;
let engine = null;

function initGame(initialState) {
  state = initialState;
  engine = new GameEngine(state, {
    onHudDirty: () => ui?.refreshHud(),
    onWaveStateChanged: () => ui?.refreshWaveControls(),
    onBossUpdate: (boss) => ui?.updateBossBar(boss),
    onDefeatShown: () => {
      ui?.showDefeat(true);
      ui?.refreshWaveControls();
    },
    onDefeatHidden: () => ui?.showDefeat(false),
    onToast: (msg) => ui?.showToast(msg),
    onSaveRequest: scheduleSave,
  });

  if (!ui) {
    ui = new UIController(state, engine, (freshState) => {
      saveState(freshState);
      initGame(freshState);
      ui.state = freshState;
      ui.engine = engine;
      ui.refreshAll();
    });
  } else {
    ui.state = state;
    ui.engine = engine;
    ui.refreshAll();
  }
}

initGame(state);

renderer.resize();
window.addEventListener('resize', () => renderer.resize());

// Tap any slot on the live arena to inspect or swap its weapon
canvas.addEventListener('pointerup', (e) => {
  const w = renderer.clientToWorld(e.clientX, e.clientY);
  const hitSlot = engine.hitTestSlot(w.x, w.y);
  if (hitSlot !== -1) {
    ui.openSlotPlacement(hitSlot);
  }
});

// Main Game Loop
let lastTs = performance.now();
function loop(ts) {
  const dt = (ts - lastTs) / 1000;
  lastTs = ts;

  engine.update(dt);
  renderer.render(engine);

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
