# Gun Army Defense

Mobile-first **Arcade Vektör** tower-defense / weapon-merge game built with pure static HTML5 Canvas, CSS, and ES Modules (no bundler or build step required).

## Quick Start

- **Local dev server:**
  ```bash
  python dev_server.py
  # Opens on http://localhost:8765/
  ```
- **GitHub Pages:** Static root deployment (`index.html` at repository root). Deploy directly from `main` branch (`/ (root)`).

## Architecture Map

- [`index.html`](index.html): Top HUD, live battle arena (`#game-canvas`), floating controls (Farm loop, Missions, Combat Stats, Bestiary), Command Bench, and modals.
- [`styles.css`](styles.css): Arcade Vektör ink-outlined styling, responsive mobile layout (`390×844`) and blurred ambient biome desktop backdrop.
- [`src/main.js`](src/main.js): Boot orchestration, `requestAnimationFrame` loop, idle-batched `localStorage` persistence.
- [`src/data.js`](src/data.js): Weapon definitions & rarity tiers, crate odds/evolution steps, 5 Campaign Regions (10-wave Vanguard/Lord cadence, Biome Signature enemies, stage difficulty scaling), Commander ranks & gear, Workshop modules, Bestiary entries, and Missions.
- [`src/state.js`](src/state.js): Save persistence (`localStorage` key `gun_army_mobile_save_v2`, `schemaVersion: 10`), schema migrations & backfills (`maxWave`, `isFarmingWave`, `bestiary`).
- [`src/engine.js`](src/engine.js): Simulation loop, wave spawning, Boss phase mechanics (Bio regen, Magma armor/overheat, Cosmic blink), Barricade HP/Armor melee defense, Farm retreat/loop (`enterFarmPreviousWave` / `returnToPeakWave`), drops & commander auto-collection.
- [`src/renderer.js`](src/renderer.js): Offscreen-cached illustrated biome terrains (`assets/biomes/*.webp`), rarity-framed turret pads (`_slotSpriteCache`), articulated zombie rigs, weapons, projectiles, and barricade shield/cracks.
- [`src/ui.js`](src/ui.js): Memoized DOM HUD controller (`60 FPS`), modals (Arsenal, Workshop, Boss Hunt, Commander, Crate Level, Combat Stats, Bestiary, Settings), audio toggles, and toasts.
- [`assets/`](assets/): Pre-rendered biome maps (`assets/biomes/*.webp`), articulated enemy rig atlases & portraits (`assets/units/arcade_rigs/`), weapon & UI icons.

## Rules for AI Collaborators (Antigravity / AI Studio Sync)

1. **Never break player saves:** Always preserve existing `localStorage` data under `gun_army_mobile_save_v2` (`schemaVersion: 10`) using additive migrations in [`src/state.js`](src/state.js). Never reset or drop existing progress fields.
2. **Cache-bust query strings (`?v=...`):** Whenever editing `styles.css`, any `src/*.js` module, or `assets/biomes/*.webp`, increment matching `?v=` import/link query strings in `index.html`, `src/main.js`, and dependent modules so browsers and mobile PWAs fetch updated files immediately.
3. **Preserve 60 FPS offscreen caching:** Keep static terrain (`terrainCache`), turret platforms (`_slotSpriteCache`), and glow/gradient caches off the per-frame draw hot path in [`src/renderer.js`](src/renderer.js).
4. **Zero build step:** Keep everything pure client-side ES Modules + relative `./` asset paths so GitHub Pages and local `python dev_server.py` work identically out of the box.
