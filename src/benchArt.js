// ============================================================================
// HIGH-DPI PROCEDURAL CANVAS2D 2.5D WORKBENCH & PROPS ENGINE
// Deterministic seeded Canvas2D painting (2x DPR) for:
//   1. Open 2.5D Oiled-Oak Workbench + Vertical Wood Lip + Riveted Steel Apron
//   2. Front-Facing 2.5D Hero Weapon Chest (Closed & Open, locked footprint)
//   3. Front-Facing 2.5D Tactical Cephane Crates (Tiers 1–7, Levels 1–20)
//   4. Front-Facing 2.5D Mechanical Tabletop OTO Lever Box (Locked/Ready/Active)
// Zero external raster PNGs, zero aspect-ratio stretching, zero <feTurbulence>.
// ============================================================================

import { getCrateVisualTier } from './arcadeUiArt.js?v=140';

const INK = '#0d0f14';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeOffscreen(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function drawRivet3D(ctx, cx, cy, r, isBrass = false) {
  ctx.save();
  // Cast shadow
  ctx.fillStyle = 'rgba(8, 10, 14, 0.56)';
  ctx.beginPath();
  ctx.arc(cx + r * 0.25, cy + r * 0.42, r * 1.02, 0, Math.PI * 2);
  ctx.fill();

  // Metallic dome gradient
  const g = ctx.createRadialGradient(
    cx - r * 0.35, cy - r * 0.35, r * 0.15,
    cx, cy, r
  );
  if (isBrass) {
    g.addColorStop(0, '#fff4b0');
    g.addColorStop(0.45, '#e8b032');
    g.addColorStop(1, '#7a4a0c');
  } else {
    g.addColorStop(0, '#e2e8f0');
    g.addColorStop(0.42, '#8b96a8');
    g.addColorStop(0.85, '#475569');
    g.addColorStop(1, '#1e2633');
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.2, r * 0.42);
  ctx.stroke();

  // Specular dot
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.beginPath();
  ctx.arc(cx - r * 0.32, cy - r * 0.32, Math.max(0.7, r * 0.28), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWoodPlankGrain(ctx, x, y, w, h, seed, grainCount = 9, darkCol = 'rgba(52, 24, 6, 0.24)', lightCol = 'rgba(255, 214, 150, 0.15)') {
  const rand = mulberry32(seed);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  for (let i = 0; i < grainCount; i++) {
    const gy = y + (i + 0.35 + (rand() - 0.5) * 0.5) * (h / grainCount);
    const wave1 = (rand() - 0.5) * h * 0.28;
    const wave2 = (rand() - 0.5) * h * 0.28;
    ctx.beginPath();
    ctx.moveTo(x - 6, gy);
    ctx.bezierCurveTo(
      x + w * 0.33, gy + wave1,
      x + w * 0.67, gy + wave2,
      x + w + 6, gy + (rand() - 0.5) * h * 0.16
    );
    ctx.strokeStyle = i % 3 === 0 ? lightCol : darkCol;
    ctx.lineWidth = 0.85 + rand() * 1.35;
    ctx.stroke();
  }

  // Subtle wood knot
  if (rand() > 0.35) {
    const kx = x + w * (0.14 + rand() * 0.72);
    const ky = y + h * (0.28 + rand() * 0.44);
    const rx = 5 + rand() * 6;
    const ry = 2.0 + rand() * 2.0;
    ctx.strokeStyle = 'rgba(44, 20, 6, 0.30)';
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.ellipse(kx, ky, rx, ry, (rand() - 0.5) * 0.15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(38, 16, 4, 0.24)';
    ctx.beginPath();
    ctx.ellipse(kx, ky, rx * 0.45, ry * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawContactShadow(ctx, cx, cy, rx, ry) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 6, 3, 0.42)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry * 0.28, rx * 1.08, ry * 1.25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(8, 5, 2, 0.78)';
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.90, ry * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawStarPolygon(ctx, cx, cy, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (-Math.PI / 2) + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// ----------------------------------------------------------------------------
// 1. OPEN 2.5D OILED-OAK WORKBENCH + VERTICAL LIP + RIVETED STEEL APRON
// ----------------------------------------------------------------------------
export function renderWorkbenchCanvas(canvas, opts = {}) {
  if (!canvas) return;
  const W = Math.max(120, Math.round(canvas.clientWidth || canvas.parentElement?.clientWidth || 390));
  const H = Math.max(76, Math.round(canvas.clientHeight || canvas.parentElement?.clientHeight || 122));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const bw = Math.round(W * dpr);
  const bh = Math.round(H * dpr);
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const apronH = Math.max(22, Math.min(H - 36, Number(opts.apronH) || 30));
  const lipH = Math.max(5, Math.min(12, Number(opts.lipH) || 8));
  const apronY = H - apronH;
  const lipY = apronY - lipH;
  const deckH = Math.max(20, lipY);
  const rimTint = opts.rimTint || '#f5c431';
  const ambientGlow = opts.ambientGlow || 'rgba(248, 210, 125, 0.24)';
  const lowFx = Boolean(opts.lowFx);

  ctx.save();
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  // --- LAYER 1: 2.5D PERSPECTIVE OILED-OAK WORKBENCH TABLETOP (0 .. lipY) ---
  const plankCount = 4;
  const plankTones = [
    ['#a96e3a', '#975e2d'],
    ['#9c6332', '#8a5325'],
    ['#925b2c', '#7e4a20'],
    ['#844f24', '#6d3f1a'],
  ];

  // Overall base fill
  const deckGrad = ctx.createLinearGradient(0, 0, 0, deckH);
  deckGrad.addColorStop(0, '#a86d39');
  deckGrad.addColorStop(0.55, '#8b5426');
  deckGrad.addColorStop(1, '#6e401b');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, 0, W, deckH);

  // Horizontal oak planks with Bezier wood grain & knots
  const plankHeights = [0.22, 0.25, 0.26, 0.27];
  let py = 0;
  for (let i = 0; i < plankCount; i++) {
    const ph = i === plankCount - 1 ? deckH - py : Math.round(deckH * plankHeights[i]);
    const [topCol, botCol] = plankTones[i];
    const pg = ctx.createLinearGradient(0, py, 0, py + ph);
    pg.addColorStop(0, topCol);
    pg.addColorStop(1, botCol);
    ctx.fillStyle = pg;
    ctx.fillRect(0, py, W, ph);

    // Seeded wood grain & knot per plank
    drawWoodPlankGrain(ctx, 0, py, W, ph, 1337 + i * 271, 7);

    // Subtle upper plank specular catchlight
    ctx.fillStyle = i === 0 ? 'rgba(255, 228, 178, 0.26)' : 'rgba(255, 218, 160, 0.16)';
    ctx.fillRect(0, py + (i === 0 ? 2 : 1), W, 1.5);

    // Plank seam line (comic ink)
    if (i > 0) {
      ctx.fillStyle = INK;
      ctx.fillRect(0, py - 0.9, W, 1.8);
      // Small hand-inked chip notch on seam
      const notchX = W * (i === 1 ? 0.28 : i === 2 ? 0.72 : 0.42);
      ctx.fillStyle = '#3c1e0b';
      ctx.beginPath();
      ctx.moveTo(notchX - 5, py);
      ctx.lineTo(notchX, py + 2.4);
      ctx.lineTo(notchX + 4, py);
      ctx.closePath();
      ctx.fill();
    }

    // Converging perspective vertical board joints + recessed nails
    const t0 = py / Math.max(1, deckH);
    const t1 = (py + ph) / Math.max(1, deckH);
    const leftTop = W * (0.215 - t0 * 0.032);
    const leftBot = W * (0.215 - t1 * 0.032);
    const rightTop = W * (0.785 + t0 * 0.032);
    const rightBot = W * (0.785 + t1 * 0.032);

    ctx.strokeStyle = 'rgba(13, 15, 20, 0.62)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(leftTop, py + 1);
    ctx.lineTo(leftBot, py + ph - 1);
    ctx.moveTo(rightTop, py + 1);
    ctx.lineTo(rightBot, py + ph - 1);
    ctx.stroke();

    // Recessed plank nail heads flanking the joint
    const nailY = py + ph * 0.52;
    const lxMid = (leftTop + leftBot) * 0.5;
    const rxMid = (rightTop + rightBot) * 0.5;
    for (const nx of [lxMid - 5.5, lxMid + 5.5, rxMid - 5.5, rxMid + 5.5]) {
      ctx.fillStyle = '#24150c';
      ctx.beginPath();
      ctx.arc(nx, nailY, 1.65, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 224, 175, 0.34)';
      ctx.beginPath();
      ctx.arc(nx - 0.45, nailY - 0.45, 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    py += ph;
  }

  // Subtle side vignette grounding the tabletop edges
  const sideVigL = ctx.createLinearGradient(0, 0, 26, 0);
  sideVigL.addColorStop(0, 'rgba(18, 9, 4, 0.36)');
  sideVigL.addColorStop(1, 'rgba(18, 9, 4, 0)');
  ctx.fillStyle = sideVigL;
  ctx.fillRect(0, 0, 26, deckH);

  const sideVigR = ctx.createLinearGradient(W - 26, 0, W, 0);
  sideVigR.addColorStop(0, 'rgba(18, 9, 4, 0)');
  sideVigR.addColorStop(1, 'rgba(18, 9, 4, 0.36)');
  ctx.fillStyle = sideVigR;
  ctx.fillRect(W - 26, 0, 26, deckH);

  // Subtle top arena shadow & biome-synced top rim bounce light
  if (!lowFx) {
    const rimGrad = ctx.createLinearGradient(0, 2, 0, 12);
    rimGrad.addColorStop(0, ambientGlow);
    rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(0, 2, W, 10);

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = rimTint;
    ctx.fillRect(0, 2, W, 1.5);
    ctx.restore();
  }

  // Crisp top ink border separating arena from workbench
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, 2.2);

  // --- LAYER 2: THICK 2.5D FRONT WOODEN FASCIA / LIP (lipY .. apronY) ---
  // Bright upper wood edge catchlight right above lip crease
  ctx.fillStyle = 'rgba(255, 220, 164, 0.34)';
  ctx.fillRect(0, lipY - 1.5, W, 1.5);

  const lipGrad = ctx.createLinearGradient(0, lipY, 0, apronY);
  lipGrad.addColorStop(0, '#623716');
  lipGrad.addColorStop(0.55, '#4b280e');
  lipGrad.addColorStop(1, '#331a08');
  ctx.fillStyle = lipGrad;
  ctx.fillRect(0, lipY, W, lipH);

  // Subtle wood end-grain vertical ticks on lip
  ctx.strokeStyle = 'rgba(18, 9, 4, 0.34)';
  ctx.lineWidth = 1;
  for (let gx = 14; gx < W - 10; gx += 26) {
    ctx.beginPath();
    ctx.moveTo(gx, lipY + 1.5);
    ctx.lineTo(gx, apronY - 1.5);
    ctx.stroke();
  }

  // Top & bottom comic ink borders on lip
  ctx.fillStyle = INK;
  ctx.fillRect(0, lipY - 0.5, W, 2);
  ctx.fillRect(0, apronY - 1.5, W, 2.2);

  // --- LAYER 3: RIVETED DARK STEEL FRONT APRON (apronY .. H) ---
  const steelGrad = ctx.createLinearGradient(0, apronY, 0, H);
  steelGrad.addColorStop(0, '#3e4756');
  steelGrad.addColorStop(0.45, '#2a3240');
  steelGrad.addColorStop(1, '#1a202a');
  ctx.fillStyle = steelGrad;
  ctx.fillRect(0, apronY, W, apronH);

  // Subtle brushed metal diagonal sheen
  const sheen = ctx.createLinearGradient(0, apronY, W, H);
  sheen.addColorStop(0, 'rgba(255,255,255,0.03)');
  sheen.addColorStop(0.32, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0.01)');
  sheen.addColorStop(0.82, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(1, 'rgba(255,255,255,0.02)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, apronY, W, apronH);

  // Recessed inner steel plate border lines
  ctx.strokeStyle = 'rgba(13, 15, 20, 0.52)';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(18, apronY + 3.5, W - 36, apronH - 6.5);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(19, apronY + 4.8);
  ctx.lineTo(W - 19, apronY + 4.8);
  ctx.stroke();

  // Cast shadow falling from the wooden lip onto the steel apron
  const castGrad = ctx.createLinearGradient(0, apronY, 0, apronY + 6);
  castGrad.addColorStop(0, 'rgba(8, 10, 14, 0.68)');
  castGrad.addColorStop(1, 'rgba(8, 10, 14, 0)');
  ctx.fillStyle = castGrad;
  ctx.fillRect(0, apronY, W, 6);

  // Subtle metallic wear scratches (deterministic)
  const scRand = mulberry32(9001);
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.11)';
  ctx.lineWidth = 0.9;
  for (let s = 0; s < 10; s++) {
    const sx = 24 + scRand() * (W - 48);
    const sy = apronY + 6 + scRand() * (apronH - 12);
    const sl = 6 + scRand() * 14;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + sl, sy + (scRand() - 0.5) * 2.5);
    ctx.stroke();
  }

  // 3D Domed Steel Rivets at SAFE structural anchor columns (never colliding with 3 apron pills!)
  const rivetCols = [25, Math.round(W * 0.335), Math.round(W * 0.665), W - 25];
  const rTopY = apronY + Math.max(7.5, apronH * 0.29);
  const rBotY = apronY + Math.min(apronH - 6.5, apronH * 0.75);
  const rivetR = apronH >= 28 ? 2.5 : 2.1;
  for (const rx of rivetCols) {
    drawRivet3D(ctx, rx, rTopY, rivetR, false);
    drawRivet3D(ctx, rx, rBotY, rivetR, false);
  }

  // Fixed-pixel Brass L-Corner Brackets (left & right — never squished on any viewport!)
  const bW = 17;
  const bH = Math.min(apronH - 2, 22);
  const bThick = 7.5;
  const drawBrassBracket = (isRight) => {
    ctx.save();
    if (isRight) {
      ctx.translate(W, 0);
      ctx.scale(-1, 1);
    }
    const bx = 0.5;
    const by = H - bH;
    const bg = ctx.createLinearGradient(0, by, 0, H);
    bg.addColorStop(0, '#fae078');
    bg.addColorStop(0.5, '#d99a24');
    bg.addColorStop(1, '#8c580e');

    ctx.fillStyle = bg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bThick, by);
    ctx.lineTo(bx + bThick, H - bThick);
    ctx.lineTo(bx + bW, H - bThick);
    ctx.lineTo(bx + bW, H - 0.5);
    ctx.lineTo(bx, H - 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner bevel shine
    ctx.strokeStyle = 'rgba(255, 250, 210, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx + 1.8, by + 1.8);
    ctx.lineTo(bx + bThick - 1.4, by + 1.8);
    ctx.moveTo(bx + bThick, H - bThick + 1.5);
    ctx.lineTo(bx + bW - 1.5, H - bThick + 1.5);
    ctx.stroke();

    drawRivet3D(ctx, bx + bThick * 0.52, H - bThick * 0.52, 1.8, true);
    ctx.restore();
  };
  drawBrassBracket(false);
  drawBrassBracket(true);

  ctx.restore();
}

// ----------------------------------------------------------------------------
// 2. HERO 2.5D WEAPON CHEST (CLOSED & OPEN — IDENTICAL 280x200 FOOTPRINT!)
// ----------------------------------------------------------------------------
let _weaponChestCache = null;

function drawChestLowerBody(ctx, x, y, w, h, seedBase) {
  const bodyGrad = ctx.createLinearGradient(0, y, 0, y + h);
  bodyGrad.addColorStop(0, '#e39a42');
  bodyGrad.addColorStop(0.52, '#c57727');
  bodyGrad.addColorStop(1, '#8e4c14');

  ctx.save();
  ctx.fillStyle = bodyGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();

  drawWoodPlankGrain(ctx, x + 3, y + 3, w - 6, h - 6, seedBase, 10, 'rgba(92, 42, 8, 0.24)', 'rgba(255, 232, 170, 0.22)');

  // 2 plank divider lines
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.52)';
  ctx.lineWidth = 2.4;
  for (const frac of [0.34, 0.68]) {
    const ly = y + h * frac;
    ctx.beginPath();
    ctx.moveTo(x + 3, ly);
    ctx.lineTo(x + w - 3, ly);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 230, 175, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + 3, ly + 2);
    ctx.lineTo(x + w - 3, ly + 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(20, 12, 6, 0.52)';
    ctx.lineWidth = 2.4;
  }

  // Twin vertical dark-iron reinforcing straps
  const strapW = 24;
  const strapXs = [x + 38, x + w - 38 - strapW];
  for (const sx of strapXs) {
    ctx.fillStyle = 'rgba(13, 15, 20, 0.34)';
    ctx.fillRect(sx - 2, y + 2, strapW + 6, h - 4);

    const sg = ctx.createLinearGradient(sx, y, sx + strapW, y + h);
    sg.addColorStop(0, '#6e7b8f');
    sg.addColorStop(0.45, '#465162');
    sg.addColorStop(1, '#272f3c');
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.rect(sx, y, strapW, h);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.fillRect(sx + 2.5, y + 3, 3.5, h - 6);
    drawRivet3D(ctx, sx + strapW / 2, y + h - 13, 3.4, false);
  }

  // Heavy dark-iron bottom L-corner guards
  const drawIronCorner = (isRight) => {
    ctx.save();
    if (isRight) {
      ctx.translate(x + w, 0);
      ctx.scale(-1, 1);
    } else {
      ctx.translate(x, 0);
    }
    const cg = ctx.createLinearGradient(0, y + h - 28, 0, y + h);
    cg.addColorStop(0, '#697689');
    cg.addColorStop(1, '#2b3342');
    ctx.fillStyle = cg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, y + h - 26);
    ctx.lineTo(15, y + h - 26);
    ctx.lineTo(15, y + h - 14);
    ctx.lineTo(28, y + h - 14);
    ctx.lineTo(28, y + h);
    ctx.lineTo(6, y + h);
    ctx.quadraticCurveTo(0, y + h, 0, y + h - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    drawRivet3D(ctx, 8.5, y + h - 8.5, 2.7, false);
    ctx.restore();
  };
  drawIronCorner(false);
  drawIronCorner(true);

  // Top dark-steel horizontal rim bar on lower body
  const rimGrad = ctx.createLinearGradient(0, y, 0, y + 12);
  rimGrad.addColorStop(0, '#6c798c');
  rimGrad.addColorStop(1, '#313a49');
  ctx.fillStyle = rimGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.fillRect(x, y, w, 12);
  ctx.strokeRect(x, y, w, 12);

  // Twin brass lock plates with recessed keyholes
  for (const sx of strapXs) {
    const lx = sx - 3;
    const ly = y + 3;
    const lw = strapW + 6;
    const lh = 28;
    const lg = ctx.createLinearGradient(0, ly, 0, ly + lh);
    lg.addColorStop(0, '#ffe882');
    lg.addColorStop(0.5, '#e0a224');
    lg.addColorStop(1, '#945d0c');
    ctx.fillStyle = lg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(lx, ly, lw, lh, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#473010';
    ctx.beginPath();
    ctx.roundRect(lx + 5, ly + 5, lw - 10, lh - 10, 3);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(lx + lw / 2, ly + 12.5, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(lx + lw / 2 - 2, ly + 14, 4, 8);
  }

  ctx.restore();
}

function bakeWeaponChestClosed() {
  const c = makeOffscreen(280, 200);
  const ctx = c.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Grounded two-layer AO contact shadow (bottom baseline y = 185)
  drawContactShadow(ctx, 140, 185, 118, 10);

  // Lower trunk body (y = 112..184)
  drawChestLowerBody(ctx, 26, 112, 228, 72, 4101);

  // Closed Lid: Top Perspective Plane (y = 74..102) + Front Fascia (y = 100..118)
  const lidTopG = ctx.createLinearGradient(0, 74, 0, 102);
  lidTopG.addColorStop(0, '#f3b75c');
  lidTopG.addColorStop(1, '#cf832e');
  ctx.fillStyle = lidTopG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(22, 102);
  ctx.lineTo(44, 74);
  ctx.lineTo(236, 74);
  ctx.lineTo(258, 102);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(24, 100);
  ctx.lineTo(45, 76);
  ctx.lineTo(235, 76);
  ctx.lineTo(256, 100);
  ctx.closePath();
  ctx.clip();
  drawWoodPlankGrain(ctx, 22, 74, 236, 28, 4202, 6, 'rgba(92, 42, 8, 0.22)', 'rgba(255, 240, 185, 0.26)');
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 88);
  ctx.lineTo(250, 88);
  ctx.stroke();
  ctx.restore();

  // Front vertical lid fascia
  const lidFrontG = ctx.createLinearGradient(0, 100, 0, 118);
  lidFrontG.addColorStop(0, '#d98c35');
  lidFrontG.addColorStop(1, '#9e5818');
  ctx.fillStyle = lidFrontG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.roundRect(22, 100, 236, 18, 4);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 244, 198, 0.55)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(28, 103.5);
  ctx.lineTo(252, 103.5);
  ctx.stroke();

  // Lid iron straps (matching lower body strapXs: 64..88 and 192..216)
  for (const [topX, botX] of [[76, 64], [180, 192]]) {
    const sg = ctx.createLinearGradient(0, 74, 0, 118);
    sg.addColorStop(0, '#808fa3');
    sg.addColorStop(0.6, '#4b5769');
    sg.addColorStop(1, '#2c3442');
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(topX, 74);
    ctx.lineTo(topX + 24, 74);
    ctx.lineTo(botX + 24, 100);
    ctx.lineTo(botX, 100);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillRect(botX, 100, 24, 18);
    ctx.strokeRect(botX, 100, 24, 18);
    drawRivet3D(ctx, botX + 12, 109, 3.0, false);
  }

  // Lid top-left & top-right iron corner caps
  for (const isRight of [false, true]) {
    ctx.save();
    if (isRight) {
      ctx.translate(280, 0);
      ctx.scale(-1, 1);
    }
    const cg = ctx.createLinearGradient(0, 74, 0, 118);
    cg.addColorStop(0, '#78869a');
    cg.addColorStop(1, '#303948');
    ctx.fillStyle = cg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(22, 100);
    ctx.lineTo(44, 74);
    ctx.lineTo(62, 74);
    ctx.lineTo(44, 100);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(22, 100, 22, 18);
    ctx.strokeRect(22, 100, 22, 18);
    drawRivet3D(ctx, 33, 109, 2.6, false);
    ctx.restore();
  }

  // Top heavy iron carry handle + mounting brackets
  for (const bx of [98, 162]) {
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.roundRect(bx, 78, 20, 13, 3);
    ctx.fill();
    ctx.stroke();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(108, 82);
  ctx.lineTo(108, 63);
  ctx.quadraticCurveTo(108, 56, 116, 56);
  ctx.lineTo(164, 56);
  ctx.quadraticCurveTo(172, 56, 172, 63);
  ctx.lineTo(172, 82);
  ctx.stroke();

  const hGrad = ctx.createLinearGradient(0, 52, 0, 82);
  hGrad.addColorStop(0, '#94a3b8');
  hGrad.addColorStop(0.45, '#525f73');
  hGrad.addColorStop(1, '#2d3645');
  ctx.strokeStyle = hGrad;
  ctx.lineWidth = 7.5;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(118, 54);
  ctx.lineTo(162, 54);
  ctx.stroke();

  return c.toDataURL('image/png');
}

function bakeWeaponChestOpen() {
  const c = makeOffscreen(280, 200);
  const ctx = c.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Exact same grounded contact shadow at y = 185
  drawContactShadow(ctx, 140, 185, 118, 10);

  // Top handle behind open lid (y = 14..32)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(112, 32);
  ctx.lineTo(112, 18);
  ctx.quadraticCurveTo(112, 13, 118, 13);
  ctx.lineTo(162, 13);
  ctx.quadraticCurveTo(168, 13, 168, 18);
  ctx.lineTo(168, 32);
  ctx.stroke();
  ctx.strokeStyle = '#758499';
  ctx.lineWidth = 5.5;
  ctx.stroke();

  // Open hinged lid (y = 26..92)
  const lidOutG = ctx.createLinearGradient(0, 26, 0, 92);
  lidOutG.addColorStop(0, '#784116');
  lidOutG.addColorStop(1, '#4c260a');
  ctx.fillStyle = lidOutG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(30, 26);
  ctx.lineTo(250, 26);
  ctx.lineTo(240, 92);
  ctx.lineTo(40, 92);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const lidInG = ctx.createLinearGradient(0, 34, 0, 86);
  lidInG.addColorStop(0, '#b56a25');
  lidInG.addColorStop(1, '#7a4114');
  ctx.fillStyle = lidInG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.moveTo(40, 35);
  ctx.lineTo(240, 35);
  ctx.lineTo(232, 85);
  ctx.lineTo(48, 85);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawWoodPlankGrain(ctx, 44, 36, 192, 48, 4303, 7, 'rgba(46, 18, 4, 0.28)', 'rgba(255, 224, 160, 0.16)');

  for (const sx of [68, 188]) {
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.0;
    ctx.fillRect(sx, 26, 22, 13);
    ctx.strokeRect(sx, 26, 22, 13);
    ctx.fillStyle = '#e6a825';
    ctx.beginPath();
    ctx.roundRect(sx + 2, 34, 18, 16, 4);
    ctx.fill();
    ctx.stroke();
  }
  for (const [hx, hw] of [[66, 22], [192, 22]]) {
    ctx.fillStyle = '#5a677a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(hx, 82, hw, 15, 3);
    ctx.fill();
    ctx.stroke();
  }

  // Dark recessed oak chest cavity (y = 90..114)
  ctx.fillStyle = '#381c09';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(26, 114);
  ctx.lineTo(40, 90);
  ctx.lineTo(240, 90);
  ctx.lineTo(254, 114);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  const cavGrad = ctx.createRadialGradient(140, 108, 10, 140, 104, 105);
  cavGrad.addColorStop(0, 'rgba(255, 228, 128, 0.62)');
  cavGrad.addColorStop(0.55, 'rgba(130, 74, 24, 0.45)');
  cavGrad.addColorStop(1, '#1c0e05');
  ctx.fillStyle = cavGrad;
  ctx.beginPath();
  ctx.moveTo(35, 112);
  ctx.lineTo(46, 94);
  ctx.lineTo(234, 94);
  ctx.lineTo(245, 112);
  ctx.closePath();
  ctx.fill();

  // Exact same lower trunk body (y = 112..184)
  drawChestLowerBody(ctx, 26, 112, 228, 72, 4101);

  return c.toDataURL('image/png');
}

export function getBenchWeaponChestDataUrls() {
  if (!_weaponChestCache) {
    _weaponChestCache = {
      closed: bakeWeaponChestClosed(),
      open: bakeWeaponChestOpen(),
    };
  }
  return _weaponChestCache;
}

// ----------------------------------------------------------------------------
// 3. FRONT-FACING 2.5D CEPHANE CRATES (TIERS 1–7, LEVELS 1–20)
// ----------------------------------------------------------------------------
const CRATE_25D_PALETTES = {
  1: { // Askeri
    top: ['#8e9d68', '#687648'],
    front: ['#738252', '#525f38', '#394326'],
    strap: ['#64748b', '#3b4656', '#212834'],
    corner: ['#7c8a9e', '#364050'],
    lock: ['#e8b638', '#996512'],
    seam: null,
    gem: '#d9e3b8',
  },
  2: { // Takviyeli Çelik
    top: ['#6aa7dc', '#4176ab'],
    front: ['#4f8bc2', '#325f8c', '#1e3e61'],
    strap: ['#cbd5e1', '#64748b', '#334155'],
    corner: ['#94a3b8', '#475569'],
    lock: ['#7dd3fc', '#0284c7'],
    seam: 'rgba(125, 211, 252, 0.72)',
    gem: '#e0f2fe',
  },
  3: { // Altın Zırhlı
    top: ['#ffe478', '#d99518'],
    front: ['#eab12e', '#ba7410', '#7a4508'],
    strap: ['#fef08a', '#c98512', '#713f12'],
    corner: ['#fff3a8', '#b4690e'],
    lock: ['#fff8cc', '#d97706'],
    seam: '#fef08a',
    gem: '#ffffff',
  },
  4: { // Epik Zırhlı
    top: ['#b084fc', '#6d35b8'],
    front: ['#8b5cf6', '#5b289e', '#381669'],
    strap: ['#fde047', '#ca8a04', '#713f12'],
    corner: ['#fef08a', '#a16207'],
    lock: ['#f0abfc', '#9333ea'],
    seam: '#d8b4fe',
    gem: '#fae8ff',
  },
  5: { // Kaos Reaktör
    top: ['#593246', '#331928'],
    front: ['#422234', '#291421', '#180b14'],
    strap: ['#f87171', '#dc2626', '#7f1d1d'],
    corner: ['#fca5a5', '#991b1b'],
    lock: ['#fb7185', '#be123c'],
    seam: '#f43f5e',
    gem: '#ffe4e6',
  },
  6: { // Kozmik Plazma
    top: ['#4f46e5', '#2a2a72'],
    front: ['#3730a3', '#232466', '#141740'],
    strap: ['#67e8f9', '#0891b2', '#164e63'],
    corner: ['#fde047', '#b45309'],
    lock: ['#67e8f9', '#0e7490'],
    seam: '#22d3ee',
    gem: '#ecfeff',
  },
  7: { // Süpernova Zırhlı
    top: ['#6b21a8', '#3b0764'],
    front: ['#4c1d95', '#2e1065', '#170733'],
    strap: ['#fde047', '#f472b6', '#be185d'],
    corner: ['#fef08a', '#db2777'],
    lock: ['#67e8f9', '#ec4899'],
    seam: '#f472b6',
    gem: '#ffffff',
  },
};

const _crateDataUrlCache = new Map();

export function getBenchCrateDataUrl(level = 1) {
  const lv = Math.max(1, Math.min(20, Math.floor(level || 1)));
  if (_crateDataUrlCache.has(lv)) return _crateDataUrlCache.get(lv);

  const tier = getCrateVisualTier(lv);
  const sub = Math.max(0, Math.min(4, lv - tier.min));
  const p = CRATE_25D_PALETTES[tier.id] || CRATE_25D_PALETTES[1];

  const c = makeOffscreen(200, 164);
  const ctx = c.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (tier.id >= 3) {
    const aura = ctx.createRadialGradient(100, 96, 16, 100, 96, 84);
    aura.addColorStop(0, tier.glow);
    aura.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(100, 96, 84, 0, Math.PI * 2);
    ctx.fill();
  }

  drawContactShadow(ctx, 100, 148, 78, 8.5);

  // Top carry handle
  ctx.strokeStyle = INK;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(74, 48);
  ctx.lineTo(74, 34);
  ctx.quadraticCurveTo(74, 28, 81, 28);
  ctx.lineTo(119, 28);
  ctx.quadraticCurveTo(126, 28, 126, 34);
  ctx.lineTo(126, 48);
  ctx.stroke();
  ctx.strokeStyle = p.strap[0];
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(82, 26.5);
  ctx.lineTo(118, 26.5);
  ctx.stroke();

  // Lower 2.5D Front Case Body
  const fGrad = ctx.createLinearGradient(0, 76, 0, 146);
  fGrad.addColorStop(0, p.front[0]);
  fGrad.addColorStop(0.55, p.front[1]);
  fGrad.addColorStop(1, p.front[2]);
  ctx.fillStyle = fGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 8);
  ctx.fill();
  ctx.stroke();

  // Recessed armored front inner panel
  ctx.fillStyle = 'rgba(10, 14, 20, 0.24)';
  ctx.strokeStyle = 'rgba(13, 15, 20, 0.55)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(38, 88, 124, 46, 5);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.lineWidth = 2;
  for (let rx = 50; rx <= 150; rx += 20) {
    ctx.beginPath();
    ctx.moveTo(rx, 92);
    ctx.lineTo(rx, 130);
    ctx.stroke();
  }

  // Twin vertical armored straps
  for (const sx of [46, 136]) {
    const sg = ctx.createLinearGradient(0, 76, 0, 146);
    sg.addColorStop(0, p.strap[0]);
    sg.addColorStop(0.5, p.strap[1]);
    sg.addColorStop(1, p.strap[2]);
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.fillRect(sx, 76, 18, 70);
    ctx.strokeRect(sx, 76, 18, 70);
    drawRivet3D(ctx, sx + 9, 136, 2.8, tier.id === 3 || tier.id === 4);
  }

  // Bottom corner armor plates
  for (const isRight of [false, true]) {
    ctx.save();
    if (isRight) {
      ctx.translate(200, 0);
      ctx.scale(-1, 1);
    }
    const cg = ctx.createLinearGradient(0, 124, 0, 146);
    cg.addColorStop(0, p.corner[0]);
    cg.addColorStop(1, p.corner[1]);
    ctx.fillStyle = cg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(26, 124);
    ctx.lineTo(40, 124);
    ctx.lineTo(40, 134);
    ctx.lineTo(50, 134);
    ctx.lineTo(50, 146);
    ctx.lineTo(32, 146);
    ctx.quadraticCurveTo(26, 146, 26, 140);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 2.5D Lid Top Perspective Plane
  const topG = ctx.createLinearGradient(0, 44, 0, 66);
  topG.addColorStop(0, p.top[0]);
  topG.addColorStop(1, p.top[1]);
  ctx.fillStyle = topG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(43, 47.5);
  ctx.lineTo(157, 47.5);
  ctx.stroke();

  // Front vertical lid rim
  const lidFG = ctx.createLinearGradient(0, 64, 0, 80);
  lidFG.addColorStop(0, p.front[0]);
  lidFG.addColorStop(1, p.front[2]);
  ctx.fillStyle = lidFG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(22, 64, 156, 16, 4);
  ctx.fill();
  ctx.stroke();

  // Lid strap continuations
  for (const [tx, bx] of [[54, 46], [128, 136]]) {
    const sg = ctx.createLinearGradient(0, 44, 0, 80);
    sg.addColorStop(0, p.strap[0]);
    sg.addColorStop(1, p.strap[2]);
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tx, 44);
    ctx.lineTo(tx + 18, 44);
    ctx.lineTo(bx + 18, 64);
    ctx.lineTo(bx, 64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(bx, 64, 18, 16);
    ctx.strokeRect(bx, 64, 18, 16);
  }

  if (p.seam) {
    ctx.save();
    ctx.strokeStyle = p.seam;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(28, 80);
    ctx.lineTo(172, 80);
    ctx.stroke();
    ctx.restore();
  }

  // Center tactical lock emblem / core
  const lkG = ctx.createLinearGradient(0, 72, 0, 98);
  lkG.addColorStop(0, p.lock[0]);
  lkG.addColorStop(1, p.lock[1]);
  ctx.fillStyle = lkG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.2;
  if (tier.id >= 5) {
    ctx.beginPath();
    ctx.moveTo(100, 68);
    ctx.lineTo(116, 84);
    ctx.lineTo(100, 100);
    ctx.lineTo(84, 84);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = p.gem;
    ctx.beginPath();
    ctx.moveTo(100, 75);
    ctx.lineTo(108, 84);
    ctx.lineTo(100, 93);
    ctx.lineTo(92, 84);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.roundRect(87, 71, 26, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(100, 81.5, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.gem;
    ctx.beginPath();
    ctx.arc(100, 81.5, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Sub-level golden progress stars on lower front plate (0..4 stars)
  if (sub > 0) {
    const starLayouts = {
      1: [[100, 118, 12]],
      2: [[85, 118, 10.5], [115, 118, 10.5]],
      3: [[76, 119, 9.2], [100, 115, 10.5], [124, 119, 9.2]],
      4: [[70, 119, 8.2], [90, 116, 9.0], [110, 116, 9.0], [130, 119, 8.2]],
    };
    const pts = starLayouts[sub] || starLayouts[4];
    for (const [sx, sy, sr] of pts) {
      const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr);
      sg.addColorStop(0, '#fff9bd');
      sg.addColorStop(0.5, '#f7be2e');
      sg.addColorStop(1, '#b86c08');
      ctx.fillStyle = sg;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.8;
      drawStarPolygon(ctx, sx, sy, sr, sr * 0.45);
      ctx.fill();
      ctx.stroke();
    }
  }

  const url = c.toDataURL('image/png');
  _crateDataUrlCache.set(lv, url);
  return url;
}

// ----------------------------------------------------------------------------
// 4. FRONT-FACING 2.5D MECHANICAL OTO SWITCH BOX (LOCKED / READY / ACTIVE)
// ----------------------------------------------------------------------------
const _autoBoxCache = new Map();

export function getBenchAutoBoxDataUrl(mode = 'ready', stopColor = '#a855f7') {
  const safeMode = mode === 'locked' || mode === 'active' ? mode : 'ready';
  const safeCol = stopColor || '#a855f7';
  const key = `${safeMode}|${safeCol}`;
  if (_autoBoxCache.has(key)) return _autoBoxCache.get(key);

  const c = makeOffscreen(170, 136);
  const ctx = c.getContext('2d');
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (safeMode === 'active') {
    const glow = ctx.createRadialGradient(85, 76, 12, 85, 76, 70);
    glow.addColorStop(0, 'rgba(239, 68, 68, 0.36)');
    glow.addColorStop(1, 'rgba(239, 68, 68, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(85, 76, 70, 0, Math.PI * 2);
    ctx.fill();
  }

  drawContactShadow(ctx, 85, 123, 62, 7.5);

  // Top-mounted glowing indicator dome (left-top)
  const lampColor = safeMode === 'locked' ? '#475569' : safeMode === 'active' ? '#ff5448' : safeCol;
  ctx.fillStyle = '#333d4e';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.roundRect(42, 42, 26, 12, 3);
  ctx.fill();
  ctx.stroke();

  const domeG = ctx.createRadialGradient(52, 36, 2, 55, 42, 13);
  domeG.addColorStop(0, safeMode === 'locked' ? '#94a3b8' : '#ffffff');
  domeG.addColorStop(0.42, lampColor);
  domeG.addColorStop(1, '#141922');
  ctx.fillStyle = domeG;
  ctx.beginPath();
  ctx.arc(55, 43, 11, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Physical side/top mechanical throw-lever arm (right-top)
  if (safeMode !== 'locked') {
    const isAct = safeMode === 'active';
    const baseX = 114;
    const baseY = 54;
    const tipX = isAct ? 132 : 102;
    const tipY = isAct ? 26 : 22;

    ctx.fillStyle = '#4a5568';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.roundRect(98, 43, 30, 13, 4);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(baseX, baseY - 6);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4.6;
    ctx.stroke();

    const kg = ctx.createRadialGradient(tipX - 4, tipY - 4, 2, tipX, tipY, 13);
    if (isAct) {
      kg.addColorStop(0, '#fecaca');
      kg.addColorStop(0.45, '#ef4444');
      kg.addColorStop(1, '#7f1d1d');
    } else {
      kg.addColorStop(0, '#eef7c1');
      kg.addColorStop(0.48, '#8fa354');
      kg.addColorStop(1, '#445224');
    }
    ctx.fillStyle = kg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(tipX, tipY, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.beginPath();
    ctx.arc(tipX - 3.5, tipY - 3.5, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2.5D Housing Top Plane
  const hTopG = ctx.createLinearGradient(0, 50, 0, 68);
  hTopG.addColorStop(0, safeMode === 'active' ? '#634852' : '#647285');
  hTopG.addColorStop(1, safeMode === 'active' ? '#3d2a32' : '#3d4758');
  ctx.fillStyle = hTopG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(24, 68);
  ctx.lineTo(38, 50);
  ctx.lineTo(132, 50);
  ctx.lineTo(146, 68);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // 2.5D Housing Front Face
  const hFrontG = ctx.createLinearGradient(0, 68, 0, 122);
  hFrontG.addColorStop(0, safeMode === 'active' ? '#4f353d' : '#4a5568');
  hFrontG.addColorStop(0.55, safeMode === 'active' ? '#35222a' : '#313a49');
  hFrontG.addColorStop(1, '#1d2430');
  ctx.fillStyle = hFrontG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(24, 68, 122, 54, 7);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(30, 71.5);
  ctx.lineTo(140, 71.5);
  ctx.stroke();

  for (const [cx, cy] of [[33, 77], [137, 77], [33, 113], [137, 113]]) {
    drawRivet3D(ctx, cx, cy, 2.8, safeMode !== 'locked');
  }

  // Recessed front console meter / status faceplate
  ctx.fillStyle = '#121721';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(42, 78, 86, 34, 5);
  ctx.fill();
  ctx.stroke();

  if (safeMode === 'locked') {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
    ctx.lineWidth = 3;
    for (let sx = 50; sx < 126; sx += 14) {
      ctx.beginPath();
      ctx.moveTo(sx, 80);
      ctx.lineTo(sx - 8, 110);
      ctx.stroke();
    }
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(85, 89, 8.5, Math.PI, 0);
    ctx.stroke();

    const pg = ctx.createLinearGradient(0, 88, 0, 108);
    pg.addColorStop(0, '#ffe26a');
    pg.addColorStop(1, '#b87612');
    ctx.fillStyle = pg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.roundRect(72, 89, 26, 20, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(85, 97, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(83.6, 98, 2.8, 5.5);
  } else {
    const barCol = safeMode === 'active' ? '#ef4444' : '#84cc16';
    const barCol2 = safeMode === 'active' ? '#fca5a5' : '#d9f99d';
    const segCount = 5;
    for (let i = 0; i < segCount; i++) {
      const bx = 49 + i * 14.5;
      const lit = safeMode === 'active' || i < 3;
      ctx.fillStyle = lit ? (i === segCount - 1 ? barCol2 : barCol) : '#263042';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(bx, 85, 11, 13, 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = safeCol;
    ctx.beginPath();
    ctx.roundRect(52, 102, 66, 5, 2.5);
    ctx.fill();
  }

  const url = c.toDataURL('image/png');
  _autoBoxCache.set(key, url);
  return url;
}

// ----------------------------------------------------------------------------
// 5. DOM ELEMENT BUILDERS
// ----------------------------------------------------------------------------
export function createBenchCrateImg(level = 1, className = 'armory-img bench-crate-evo-img') {
  const img = document.createElement('img');
  img.src = getBenchCrateDataUrl(level);
  img.className = className;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.draggable = false;
  return img;
}

export function createBenchAutoImg(mode = 'ready', stopColor = '#a855f7', className = 'auto-box-img') {
  const img = document.createElement('img');
  img.src = getBenchAutoBoxDataUrl(mode, stopColor);
  img.className = className;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.draggable = false;
  return img;
}

export function createBenchWeaponChestNodes() {
  const urls = getBenchWeaponChestDataUrls();
  const glowEl = document.createElement('span');
  glowEl.className = 'chest-rarity-glow';
  glowEl.setAttribute('aria-hidden', 'true');

  const closedImg = document.createElement('img');
  closedImg.src = urls.closed;
  closedImg.className = 'chest-prop-img chest-prop-closed';
  closedImg.alt = '';
  closedImg.setAttribute('aria-hidden', 'true');
  closedImg.draggable = false;

  const openImg = document.createElement('img');
  openImg.src = urls.open;
  openImg.className = 'chest-prop-img chest-prop-open';
  openImg.alt = '';
  openImg.setAttribute('aria-hidden', 'true');
  openImg.draggable = false;

  return { glowEl, closedImg, openImg };
}
