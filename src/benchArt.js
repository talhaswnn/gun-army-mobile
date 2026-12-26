// ============================================================================
// HIGH-DPI PROCEDURAL CANVAS2D 2.5D WORKBENCH & PROPS ENGINE
// Deterministic seeded Canvas2D painting (2x DPR) for:
//   1. Open 2.5D Oiled-Oak Workbench + Vertical Wood Lip + Riveted Steel Apron
//   2. Front-Facing 2.5D Hero Weapon Chest (Closed & Open, locked footprint)
//   3. Front-Facing 2.5D Tactical Cephane Crates (Tiers 1–7, Levels 1–20)
//   4. Front-Facing 2.5D Mechanical Tabletop OTO Lever Box (Locked/Ready/Active)
// Zero external raster PNGs, zero aspect-ratio stretching, zero <feTurbulence>.
// ============================================================================

import { getCrateVisualTier } from './arcadeUiArt.js?v=184';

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

function drawBenchCrateStars(ctx, sub, baseY = 122) {
  if (sub <= 0) return;
  const starLayouts = {
    1: [[100, baseY, 11.5]],
    2: [[85, baseY, 10.0], [115, baseY, 10.0]],
    3: [[76, baseY + 1, 8.8], [100, baseY - 3, 10.0], [124, baseY + 1, 8.8]],
    4: [[70, baseY + 1, 7.8], [90, baseY - 2, 8.6], [110, baseY - 2, 8.6], [130, baseY + 1, 7.8]],
  };
  const pts = starLayouts[sub] || starLayouts[4];
  for (const [sx, sy, sr] of pts) {
    const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr);
    sg.addColorStop(0, '#fff9bd');
    sg.addColorStop(0.5, '#f7be2e');
    sg.addColorStop(1, '#b86c08');
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    drawStarPolygon(ctx, sx, sy, sr, sr * 0.45);
    ctx.fill();
    ctx.stroke();
  }
}

function drawMetalWearTexture(ctx, x, y, w, h, seed, opts = {}) {
  const rng = mulberry32(seed);
  const grainCount = opts.grainCount ?? 18;
  const scuffCount = opts.scuffCount ?? 8;
  const sheenAlpha = opts.sheenAlpha ?? 0.08;
  const darkAlpha = opts.darkAlpha ?? 0.14;
  const lightAlpha = opts.lightAlpha ?? 0.11;
  const lightCol = opts.lightCol || '255, 255, 255';

  ctx.save();
  // Diagonal soft sheen band
  const sheen = ctx.createLinearGradient(x, y, x + w, y + h);
  sheen.addColorStop(0, `rgba(${lightCol}, ${sheenAlpha})`);
  sheen.addColorStop(0.28, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.55, `rgba(${lightCol}, ${sheenAlpha * 0.6})`);
  sheen.addColorStop(0.75, 'rgba(0,0,0,0)');
  sheen.addColorStop(1, `rgba(0, 0, 0, ${darkAlpha})`);
  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, w, h);

  // Subtle horizontal brushed-metal micro grain
  ctx.lineWidth = 0.7;
  for (let i = 0; i < grainCount; i++) {
    const gy = y + rng() * h;
    const gx = x + rng() * (w * 0.4);
    const gl = (0.25 + rng() * 0.55) * w;
    ctx.strokeStyle = i % 2 === 0
      ? `rgba(8, 10, 14, ${darkAlpha * (0.35 + rng() * 0.4)})`
      : `rgba(${lightCol}, ${lightAlpha * (0.3 + rng() * 0.45)})`;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(Math.min(x + w, gx + gl), gy);
    ctx.stroke();
  }

  // Crisp subtle wear scuffs & tiny dings
  ctx.lineWidth = 0.9;
  for (let i = 0; i < scuffCount; i++) {
    const sx = x + 4 + rng() * (w - 8);
    const sy = y + 3 + rng() * (h - 6);
    const len = 3 + rng() * 7;
    const ang = (rng() - 0.5) * 0.55;
    ctx.strokeStyle = `rgba(${lightCol}, ${lightAlpha * (0.55 + rng() * 0.6)})`;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCrateFeet(ctx, colors = ['#6b7b8f', '#414c5c', '#212731']) {
  for (const fx of [31, 145]) {
    ctx.save();
    // Soft sole contact shadow under each foot
    ctx.fillStyle = 'rgba(6, 8, 12, 0.52)';
    ctx.beginPath();
    ctx.ellipse(fx + 12, 151.8, 13.5, 2.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chunky beveled armored foot block (sits right under bottom body corners)
    const fg = ctx.createLinearGradient(0, 142.5, 0, 151);
    fg.addColorStop(0, colors[0]);
    fg.addColorStop(0.55, colors[1]);
    fg.addColorStop(1, colors[2]);
    ctx.fillStyle = fg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(fx, 142.5);
    ctx.lineTo(fx + 24, 142.5);
    ctx.lineTo(fx + 26, 149.5);
    ctx.quadraticCurveTo(fx + 26, 151.5, fx + 23.5, 151.5);
    ctx.lineTo(fx + 0.5, 151.5);
    ctx.quadraticCurveTo(fx - 2, 151.5, fx - 2, 149.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Upper bevel highlight ridge & sole rubber line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(fx + 2.5, 144.8);
    ctx.lineTo(fx + 21.5, 144.8);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(8, 10, 14, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(fx + 1, 149.2);
    ctx.lineTo(fx + 23, 149.2);
    ctx.stroke();
    drawRivet3D(ctx, fx + 12, 146.9, 1.35, false);
    ctx.restore();
  }
}

function drawCrateSideFlanks(ctx, leftGradColors, rightGradColors) {
  ctx.save();
  // Left 3D bevel flank (warm top-left key light)
  const lg = ctx.createLinearGradient(26, 76, 33, 76);
  lg.addColorStop(0, leftGradColors[0]);
  lg.addColorStop(1, leftGradColors[1]);
  ctx.fillStyle = lg;
  ctx.fillRect(26, 76, 7, 70);
  // Crisp vertical chamfer highlight line
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(28.5, 82);
  ctx.lineTo(28.5, 140);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(13, 15, 20, 0.30)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(32.5, 82);
  ctx.lineTo(32.5, 140);
  ctx.stroke();

  // Right 3D bevel flank (deep shadowed side wall)
  const rg = ctx.createLinearGradient(167, 76, 174, 76);
  rg.addColorStop(0, rightGradColors[0]);
  rg.addColorStop(1, rightGradColors[1]);
  ctx.fillStyle = rg;
  ctx.fillRect(167, 76, 7, 70);
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.42)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(167.5, 82);
  ctx.lineTo(167.5, 140);
  ctx.stroke();
  ctx.restore();
}

function drawCrateRearHinges(ctx, colors = ['#9aa8ba', '#5c6b7e', '#2f3845']) {
  for (const hx of [46, 138]) {
    ctx.save();
    const hg = ctx.createLinearGradient(0, 40.5, 0, 46.5);
    hg.addColorStop(0, colors[0]);
    hg.addColorStop(0.5, colors[1]);
    hg.addColorStop(1, colors[2]);
    ctx.fillStyle = hg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.roundRect(hx, 40.5, 16, 5.8, 2.5);
    ctx.fill();
    ctx.stroke();

    // Cylindrical specular highlight stripe
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.46)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hx + 2.5, 42.3);
    ctx.lineTo(hx + 13.5, 42.3);
    ctx.stroke();

    // Machined end caps & barrel seam rings
    ctx.strokeStyle = 'rgba(13, 15, 20, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hx + 4.8, 41.2);
    ctx.lineTo(hx + 4.8, 45.6);
    ctx.moveTo(hx + 11.2, 41.2);
    ctx.lineTo(hx + 11.2, 45.6);
    ctx.stroke();
    ctx.restore();
  }
}

function drawCrateCornerPlate(ctx, x, y, w, h, flipX, flipY, colors, isBrass = false, lw = 2.8) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  const legW = Math.round(w * 0.44);
  const armH = Math.round(h * 0.42);
  const buildPath = (ox = 0, oy = 0) => {
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(w + ox, oy);
    ctx.lineTo(w + ox, armH + oy);
    ctx.lineTo(legW + ox, armH + oy);
    ctx.lineTo(legW + ox, h + oy);
    ctx.lineTo(ox, h + oy);
    ctx.closePath();
  };

  // Cast drop shadow behind bracket onto crate body
  ctx.fillStyle = 'rgba(8, 10, 14, 0.38)';
  buildPath(1.6, 2.1);
  ctx.fill();

  const g = ctx.createLinearGradient(0, 0, w * 0.45, h);
  g.addColorStop(0, colors[0]);
  g.addColorStop(0.5, colors[1]);
  g.addColorStop(1, colors[2] || colors[1]);
  ctx.fillStyle = g;
  buildPath(0, 0);
  ctx.fill();

  // Diagonal 2-layer metallic specular band clipped to bracket face
  ctx.save();
  buildPath(0, 0);
  ctx.clip();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.beginPath();
  ctx.moveTo(-2, 10);
  ctx.lineTo(14, -4);
  ctx.lineTo(20, -4);
  ctx.lineTo(2, 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(15, -4);
  ctx.lineTo(18, -4);
  ctx.lineTo(2, 19);
  ctx.lineTo(-1, 19);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  buildPath(0, 0);
  ctx.stroke();

  // Chamfered inner light bevel (top + outer edge)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.40)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(2.4, h - 2.6);
  ctx.lineTo(2.4, 2.4);
  ctx.lineTo(w - 2.6, 2.4);
  ctx.stroke();

  // Crisp metallic edge-wear chip catchlight at outer apex
  ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.fillRect(1.8, 1.8, 3.2, 1.5);
  ctx.fillRect(1.8, 1.8, 1.5, 3.2);

  // Inner dark shadow bevel along lower cutout
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.42)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(w - 2.2, armH - 1.8);
  ctx.lineTo(legW - 1.8, armH - 1.8);
  ctx.lineTo(legW - 1.8, h - 2.2);
  ctx.stroke();

  drawRivet3D(ctx, Math.round(w * 0.23), Math.round(h * 0.22), 2.15, isBrass);
  drawRivet3D(ctx, Math.round(w * 0.74), Math.round(h * 0.21), 1.9, isBrass);
  drawRivet3D(ctx, Math.round(w * 0.22), Math.round(h * 0.74), 1.9, isBrass);
  ctx.restore();
}

function drawBenchCrateTier1(ctx, sub) {
  // Grounded horizontal contact shadow aligned to armored feet
  drawContactShadow(ctx, 100, 151, 80, 8.5);
  drawCrateRearHinges(ctx, ['#9aa9bc', '#5c6b7e', '#2f3845']);

  // Lower 2.5D olive-drab front case body (with 3D side flanks, wear & AO)
  const fGrad = ctx.createLinearGradient(0, 76, 0, 146);
  fGrad.addColorStop(0, '#7c8b55');
  fGrad.addColorStop(0.42, '#606d41');
  fGrad.addColorStop(1, '#3d4727');
  ctx.fillStyle = fGrad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 26, 76, 148, 70, 1011, {
    grainCount: 22,
    scuffCount: 9,
    sheenAlpha: 0.08,
    darkAlpha: 0.16,
    lightCol: '226, 236, 190',
  });
  drawCrateSideFlanks(ctx, ['rgba(182, 198, 128, 0.34)', 'rgba(182, 198, 128, 0)'], ['rgba(18, 24, 10, 0)', 'rgba(14, 18, 8, 0.42)']);
  // Bottom rim ambient occlusion
  const botAo = ctx.createLinearGradient(0, 134, 0, 146);
  botAo.addColorStop(0, 'rgba(8,10,14,0)');
  botAo.addColorStop(1, 'rgba(8,10,14,0.34)');
  ctx.fillStyle = botAo;
  ctx.fillRect(26, 134, 148, 12);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.stroke();

  // Chunky bolted armored steel feet
  drawCrateFeet(ctx, ['#7b8b9f', '#4c596a', '#242c37']);

  // Recessed armored front inner panel with stepped bevel
  ctx.save();
  const panG = ctx.createLinearGradient(0, 86, 0, 138);
  panG.addColorStop(0, '#4f5b35');
  panG.addColorStop(0.55, '#58653c');
  panG.addColorStop(1, '#444f2d');
  ctx.fillStyle = panG;
  ctx.strokeStyle = '#252c18';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(35, 86, 130, 51, 5);
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 35, 86, 130, 51, 1022, {
    grainCount: 16,
    scuffCount: 7,
    sheenAlpha: 0.06,
    darkAlpha: 0.14,
    lightCol: '215, 228, 172',
  });
  // Top inner shadow cast into recess
  const recTopSh = ctx.createLinearGradient(0, 86, 0, 95);
  recTopSh.addColorStop(0, 'rgba(8,10,14,0.44)');
  recTopSh.addColorStop(1, 'rgba(8,10,14,0)');
  ctx.fillStyle = recTopSh;
  ctx.fillRect(35, 86, 130, 9);
  ctx.restore();
  ctx.stroke();
  // Bottom inner panel catchlight ridge
  ctx.strokeStyle = 'rgba(220, 232, 178, 0.24)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(40, 135.5);
  ctx.lineTo(160, 135.5);
  ctx.stroke();
  ctx.restore();

  // Subtle side vertical ribs inside front panel
  for (const rx of [43.5, 156.5]) {
    ctx.strokeStyle = 'rgba(13, 15, 20, 0.35)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(rx, 94);
    ctx.lineTo(rx, 130);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(218, 232, 176, 0.16)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(rx + 1.4, 94);
    ctx.lineTo(rx + 1.4, 130);
    ctx.stroke();
  }

  // Sculpted 3D embossed X-rib reinforcement with real cast shadow & weld plate
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  // Soft cast drop shadow beneath X-ribs
  ctx.strokeStyle = 'rgba(12, 15, 8, 0.42)';
  ctx.lineWidth = 13.0;
  ctx.beginPath();
  ctx.moveTo(49, 98.5);
  ctx.lineTo(153, 131.5);
  ctx.moveTo(153, 98.5);
  ctx.lineTo(49, 131.5);
  ctx.stroke();
  // Dark stamped outer bevel
  ctx.strokeStyle = '#252b17';
  ctx.lineWidth = 12.2;
  ctx.beginPath();
  ctx.moveTo(48, 96);
  ctx.lineTo(152, 129);
  ctx.moveTo(152, 96);
  ctx.lineTo(48, 129);
  ctx.stroke();
  // Rib raised olive body
  ctx.strokeStyle = '#7e8e56';
  ctx.lineWidth = 7.4;
  ctx.stroke();
  // Lower dark shade bevel
  ctx.strokeStyle = 'rgba(32, 40, 20, 0.45)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(48, 98.3);
  ctx.lineTo(152, 131.3);
  ctx.moveTo(152, 98.3);
  ctx.lineTo(48, 131.3);
  ctx.stroke();
  // Crisp olive-yellow top bevel catchlight
  ctx.strokeStyle = '#b4c486';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(48, 94.0);
  ctx.lineTo(152, 127.0);
  ctx.moveTo(152, 94.0);
  ctx.lineTo(48, 127.0);
  ctx.stroke();
  // Sculpted center metallic weld plate with 4 micro rivets
  ctx.fillStyle = '#5c693d';
  ctx.strokeStyle = '#252b17';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(90, 106.5, 20, 12, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(218, 232, 178, 0.34)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(92, 108);
  ctx.lineTo(108, 108);
  ctx.stroke();
  drawRivet3D(ctx, 93.5, 109.5, 1.05, false);
  drawRivet3D(ctx, 106.5, 109.5, 1.05, false);
  drawRivet3D(ctx, 93.5, 115.5, 1.05, false);
  drawRivet3D(ctx, 106.5, 115.5, 1.05, false);
  ctx.restore();

  // Overhanging cast shadow thrown by lid rim onto front face
  const lidCast = ctx.createLinearGradient(0, 79, 0, 88);
  lidCast.addColorStop(0, 'rgba(8, 10, 14, 0.52)');
  lidCast.addColorStop(1, 'rgba(8, 10, 14, 0)');
  ctx.fillStyle = lidCast;
  ctx.fillRect(28, 79, 144, 9);

  // 2.5D Angled Lid Top Plane (with brushed olive texture & cast shadow under handle)
  ctx.save();
  const topG = ctx.createLinearGradient(0, 44, 0, 66);
  topG.addColorStop(0, '#a3b377');
  topG.addColorStop(0.55, '#899860');
  topG.addColorStop(1, '#6c7a49');
  ctx.fillStyle = topG;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 22, 44, 156, 22, 1033, {
    grainCount: 14,
    scuffCount: 5,
    sheenAlpha: 0.14,
    darkAlpha: 0.12,
    lightCol: '240, 248, 210',
  });
  // Recessed stamped groove rectangle on lid top
  ctx.strokeStyle = 'rgba(28, 35, 18, 0.32)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(41, 61);
  ctx.lineTo(50, 49);
  ctx.lineTo(150, 49);
  ctx.lineTo(159, 61);
  ctx.closePath();
  ctx.stroke();
  // Realistic cast shadow of handle across lid top
  ctx.fillStyle = 'rgba(12, 16, 10, 0.32)';
  ctx.beginPath();
  ctx.ellipse(101, 51, 30, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(248, 252, 222, 0.44)';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(42, 46.8);
  ctx.lineTo(158, 46.8);
  ctx.stroke();
  ctx.restore();

  // Riveted top mounting plates + 3D hinge knuckles + folded ribbed carry handle
  for (const hx of [62, 120]) {
    const mpG = ctx.createLinearGradient(hx, 40, hx, 49);
    mpG.addColorStop(0, '#8d9cb0');
    mpG.addColorStop(1, '#4b5768');
    ctx.fillStyle = mpG;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(hx, 40, 18, 8.5, 2.2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(hx + 2.5, 42);
    ctx.lineTo(hx + 15.5, 42);
    ctx.stroke();
    drawRivet3D(ctx, hx + 4.3, 44.5, 1.35, false);
    drawRivet3D(ctx, hx + 13.7, 44.5, 1.35, false);
  }
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9.0;
  ctx.beginPath();
  ctx.moveTo(71, 42.5);
  ctx.lineTo(75.5, 29);
  ctx.lineTo(124.5, 29);
  ctx.lineTo(129, 42.5);
  ctx.stroke();
  ctx.strokeStyle = '#738397';
  ctx.lineWidth = 4.6;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(226, 236, 246, 0.48)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(71.5, 41);
  ctx.lineTo(75.8, 28.2);
  ctx.moveTo(124.2, 28.2);
  ctx.lineTo(128.5, 41);
  ctx.stroke();

  // Contoured ribbed grip sleeve
  const gripG = ctx.createLinearGradient(0, 22.5, 0, 34);
  gripG.addColorStop(0, '#a4b4c7');
  gripG.addColorStop(0.35, '#738296');
  gripG.addColorStop(1, '#394350');
  ctx.fillStyle = gripG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(79, 23.5, 42, 10, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.48)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(83.5, 25.8);
  ctx.lineTo(116.5, 25.8);
  ctx.stroke();
  // Subtle rubber grip ridges
  ctx.strokeStyle = 'rgba(13, 15, 20, 0.34)';
  ctx.lineWidth = 1.2;
  for (let gx = 89; gx <= 111; gx += 5.5) {
    ctx.beginPath();
    ctx.moveTo(gx, 26);
    ctx.lineTo(gx, 32);
    ctx.stroke();
  }
  ctx.restore();

  // Front vertical lid rim (with chamfer highlight & crisp seam)
  const lidFG = ctx.createLinearGradient(0, 64, 0, 80);
  lidFG.addColorStop(0, '#89985e');
  lidFG.addColorStop(0.45, '#687645');
  lidFG.addColorStop(1, '#444e2d');
  ctx.fillStyle = lidFG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.roundRect(22, 64, 156, 16, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(244, 250, 210, 0.34)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(27, 66.5);
  ctx.lineTo(173, 66.5);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(24, 80);
  ctx.lineTo(176, 80);
  ctx.stroke();

  // 4 Bolted Matte Slate-Steel Corner Armor Brackets (with cast shadows & bevels)
  const slateCol = ['#95a5b8', '#627185', '#394352'];
  drawCrateCornerPlate(ctx, 22, 64, 25, 22, false, false, slateCol, false, 2.7);
  drawCrateCornerPlate(ctx, 178, 64, 25, 22, true, false, slateCol, false, 2.7);
  drawCrateCornerPlate(ctx, 25, 146, 25, 22, false, true, slateCol, false, 2.7);
  drawCrateCornerPlate(ctx, 175, 146, 25, 22, true, true, slateCol, false, 2.7);

  // Small rear top corner brackets
  for (const [bx, skew] of [[37, -1], [163, 1]]) {
    ctx.fillStyle = '#6c7c8f';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    if (skew < 0) {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx + 18, 44);
      ctx.lineTo(bx + 14, 51);
      ctx.lineTo(bx - 5, 51);
    } else {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx - 18, 44);
      ctx.lineTo(bx - 14, 51);
      ctx.lineTo(bx + 5, 51);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Heavy-duty Central Hinged Steel Military Clasp (with deeper shadow cavity & 2-layer specular)
  ctx.fillStyle = 'rgba(6, 8, 12, 0.56)';
  ctx.beginPath();
  ctx.roundRect(87, 79, 29, 27, 4.5);
  ctx.fill();

  const topPlateG = ctx.createLinearGradient(0, 61, 0, 78);
  topPlateG.addColorStop(0, '#adc0d4');
  topPlateG.addColorStop(0.45, '#738294');
  topPlateG.addColorStop(1, '#465161');
  ctx.fillStyle = topPlateG;
  ctx.beginPath();
  ctx.roundRect(86, 61, 28, 17, 3);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath();
  ctx.moveTo(86, 72);
  ctx.lineTo(100, 59);
  ctx.lineTo(106, 59);
  ctx.lineTo(92, 75);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(86, 61, 28, 17, 3);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.44)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(89, 63.2);
  ctx.lineTo(111, 63.2);
  ctx.stroke();
  drawRivet3D(ctx, 90.5, 66.2, 1.55, false);
  drawRivet3D(ctx, 109.5, 66.2, 1.55, false);

  // Lower latch base plate with recessed shadow pocket
  const botPlateG = ctx.createLinearGradient(0, 78, 0, 102);
  botPlateG.addColorStop(0, '#8292a5');
  botPlateG.addColorStop(0.55, '#596678');
  botPlateG.addColorStop(1, '#39424f');
  ctx.fillStyle = botPlateG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(88, 78, 24, 24, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1b2028';
  ctx.beginPath();
  ctx.roundRect(92, 81, 16, 15, 2);
  ctx.fill();
  drawRivet3D(ctx, 92, 97.5, 1.45, false);
  drawRivet3D(ctx, 108, 97.5, 1.45, false);

  // Horizontal steel hinge pin cylinder at lid seam
  const pinG = ctx.createLinearGradient(0, 76, 0, 81);
  pinG.addColorStop(0, '#dbe4ef');
  pinG.addColorStop(0.5, '#8b99ab');
  pinG.addColorStop(1, '#3d4754');
  ctx.fillStyle = pinG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(89.5, 76, 21, 5, 2);
  ctx.fill();
  ctx.stroke();

  // Rectangular hinged latch loop
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.4;
  ctx.beginPath();
  ctx.roundRect(92.5, 71, 15, 17, 2.5);
  ctx.stroke();
  ctx.strokeStyle = '#c1cfde';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Inner toggle tongue with specular tip
  const togG = ctx.createLinearGradient(0, 81, 0, 94);
  togG.addColorStop(0, '#8d9cb0');
  togG.addColorStop(1, '#414b59');
  ctx.fillStyle = togG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.roundRect(95.5, 81, 9, 13, 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#c9d6e4';
  ctx.fillRect(97, 83, 6, 2.6);

  drawBenchCrateStars(ctx, sub, 123);
}

function drawBenchCrateTier5(ctx, sub) {
  // Subtle crimson-orange reactor aura
  const aura = ctx.createRadialGradient(100, 96, 14, 100, 96, 86);
  aura.addColorStop(0, 'rgba(239, 68, 68, 0.36)');
  aura.addColorStop(0.55, 'rgba(244, 63, 94, 0.14)');
  aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(100, 96, 86, 0, Math.PI * 2);
  ctx.fill();

  drawContactShadow(ctx, 100, 151, 80, 8.5);
  drawCrateRearHinges(ctx, ['#f87171', '#b91c1c', '#4c0519']);

  // Lower 2.5D dark obsidian-plum forged metal body
  const fGrad = ctx.createLinearGradient(0, 76, 0, 146);
  fGrad.addColorStop(0, '#4b2a46');
  fGrad.addColorStop(0.45, '#2b1729');
  fGrad.addColorStop(1, '#140a14');
  ctx.fillStyle = fGrad;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 26, 76, 148, 70, 5011, {
    grainCount: 22,
    scuffCount: 8,
    sheenAlpha: 0.09,
    darkAlpha: 0.22,
    lightCol: '248, 175, 190',
  });
  drawCrateSideFlanks(ctx, ['rgba(244, 114, 182, 0.22)', 'rgba(244, 114, 182, 0)'], ['rgba(12, 4, 10, 0)', 'rgba(8, 3, 8, 0.52)']);
  // Crimson bounce lighting illuminating body edges around vents
  const bounce = ctx.createRadialGradient(100, 112, 10, 100, 112, 74);
  bounce.addColorStop(0, 'rgba(239, 68, 68, 0.32)');
  bounce.addColorStop(0.6, 'rgba(220, 38, 38, 0.12)');
  bounce.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bounce;
  ctx.fillRect(26, 76, 148, 70);
  // Bottom ambient occlusion
  const botAo = ctx.createLinearGradient(0, 134, 0, 146);
  botAo.addColorStop(0, 'rgba(6,4,8,0)');
  botAo.addColorStop(1, 'rgba(6,4,8,0.44)');
  ctx.fillStyle = botAo;
  ctx.fillRect(26, 134, 148, 12);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.stroke();

  // Chunky forged crimson-obsidian armored feet
  drawCrateFeet(ctx, ['#ef4444', '#7f1d1d', '#2b0b12']);

  // Recessed stepped armored reactor inner bay
  const bayG = ctx.createLinearGradient(0, 85, 0, 138);
  bayG.addColorStop(0, '#1d0f1c');
  bayG.addColorStop(0.55, '#251223');
  bayG.addColorStop(1, '#110811');
  ctx.fillStyle = bayG;
  ctx.strokeStyle = '#0a050b';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.roundRect(34, 85, 132, 53, 5);
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Soft inner crimson ambient glow across the bay
  const bayGlow = ctx.createRadialGradient(100, 110, 6, 100, 110, 64);
  bayGlow.addColorStop(0, 'rgba(251, 146, 60, 0.24)');
  bayGlow.addColorStop(0.45, 'rgba(239, 68, 68, 0.22)');
  bayGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = bayGlow;
  ctx.fillRect(34, 85, 132, 53);
  // Subtle diagonal forged panel seam lines inside bay
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(64, 86);
  ctx.lineTo(136, 137);
  ctx.moveTo(136, 86);
  ctx.lineTo(64, 137);
  ctx.stroke();
  ctx.restore();
  ctx.stroke();

  // Multi-layer blazing crimson-orange reactor vents
  const drawGlowLine = (x1, y1, x2, y2, outerW = 8.5, midW = 4.6, coreW = 1.9) => {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.32)';
    ctx.lineWidth = outerW + 6.0;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = outerW + 2.4;
    ctx.stroke();
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = outerW;
    ctx.stroke();
    ctx.strokeStyle = '#fb923c';
    ctx.lineWidth = midW;
    ctx.stroke();
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = coreW * 1.35;
    ctx.stroke();
    ctx.strokeStyle = '#fff7ed';
    ctx.lineWidth = coreW * 0.72;
    ctx.stroke();
    ctx.restore();
  };

  // Crossed X reactor energy channels
  drawGlowLine(67, 94, 133, 124, 6.2, 3.4, 1.5);
  drawGlowLine(133, 94, 67, 124, 6.2, 3.4, 1.5);

  // Twin vertical glowing reactor vents in outer bays (left & right)
  drawGlowLine(40.5, 97, 40.5, 122, 4.4, 2.4, 1.1);
  drawGlowLine(46.5, 97, 46.5, 122, 4.4, 2.4, 1.1);
  drawGlowLine(153.5, 97, 153.5, 122, 4.4, 2.4, 1.1);
  drawGlowLine(159.5, 97, 159.5, 122, 4.4, 2.4, 1.1);

  // Metallic louver grill bars crossing over the side vents for industrial depth
  ctx.strokeStyle = '#1d0f1c';
  ctx.lineWidth = 2.0;
  for (const ly of [104, 111, 117]) {
    ctx.beginPath();
    ctx.moveTo(37, ly);
    ctx.lineTo(50, ly);
    ctx.moveTo(150, ly);
    ctx.lineTo(163, ly);
    ctx.stroke();
  }

  // Stacked horizontal cooling vents at bottom center
  drawGlowLine(79, 127, 121, 127, 3.8, 2.1, 1.0);
  drawGlowLine(85, 132.5, 115, 132.5, 3.4, 1.9, 0.9);

  // Sculpted dark forged center shield over the X-junction with 4 glowing micro-bolts
  ctx.fillStyle = 'rgba(6, 4, 8, 0.5)';
  ctx.beginPath();
  ctx.roundRect(88.5, 103.5, 25, 14.5, 3);
  ctx.fill();
  const shG = ctx.createLinearGradient(0, 102, 0, 116);
  shG.addColorStop(0, '#452641');
  shG.addColorStop(1, '#1e0f1d');
  ctx.fillStyle = shG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(88, 102, 24, 14, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(252, 165, 165, 0.35)';
  ctx.lineWidth = 1.0;
  ctx.beginPath();
  ctx.moveTo(91, 104);
  ctx.lineTo(109, 104);
  ctx.stroke();
  for (const [bx, by] of [[92, 106], [108, 106], [92, 112], [108, 112]]) {
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(bx, by, 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff7ed';
    ctx.beginPath();
    ctx.arc(bx - 0.25, by - 0.25, 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Twin vertical beveled crimson-red armor straps with cast shadows & chevron caps
  for (const sx of [51, 134]) {
    ctx.fillStyle = 'rgba(8, 5, 10, 0.44)';
    ctx.beginPath();
    ctx.moveTo(sx + 1.8, 78);
    ctx.lineTo(sx + 16.8, 78);
    ctx.lineTo(sx + 16.8, 142);
    ctx.lineTo(sx + 9.3, 147.5);
    ctx.lineTo(sx + 1.8, 142);
    ctx.closePath();
    ctx.fill();

    const sg = ctx.createLinearGradient(sx, 76, sx + 15, 146);
    sg.addColorStop(0, '#f87171');
    sg.addColorStop(0.42, '#dc2626');
    sg.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(sx, 76);
    ctx.lineTo(sx + 15, 76);
    ctx.lineTo(sx + 15, 140);
    ctx.lineTo(sx + 7.5, 146);
    ctx.lineTo(sx, 140);
    ctx.closePath();
    ctx.fill();

    // 2-layer diagonal metallic specular bands across strap face
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.beginPath();
    ctx.moveTo(sx - 2, 104);
    ctx.lineTo(sx + 17, 92);
    ctx.lineTo(sx + 17, 98);
    ctx.lineTo(sx - 2, 110);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(sx - 2, 122);
    ctx.lineTo(sx + 17, 112);
    ctx.lineTo(sx + 17, 115);
    ctx.lineTo(sx - 2, 125);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.9;
    ctx.beginPath();
    ctx.moveTo(sx, 76);
    ctx.lineTo(sx + 15, 76);
    ctx.lineTo(sx + 15, 140);
    ctx.lineTo(sx + 7.5, 146);
    ctx.lineTo(sx, 140);
    ctx.closePath();
    ctx.stroke();

    // Faceted left chamfer highlight & right shade edge
    ctx.strokeStyle = 'rgba(254, 226, 226, 0.42)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sx + 2.8, 82);
    ctx.lineTo(sx + 2.8, 138);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(70, 10, 16, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx + 12.2, 82);
    ctx.lineTo(sx + 12.2, 138);
    ctx.stroke();

    // Pointed top chevron tip
    ctx.fillStyle = '#b91c1c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(sx + 1.5, 84);
    ctx.lineTo(sx + 13.5, 84);
    ctx.lineTo(sx + 13.5, 92);
    ctx.lineTo(sx + 7.5, 96);
    ctx.lineTo(sx + 1.5, 92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawRivet3D(ctx, sx + 7.5, 114, 1.85, false);
    drawRivet3D(ctx, sx + 7.5, 135, 1.85, false);
  }

  // Cast shadow beneath overhanging lid rim
  const lidCast = ctx.createLinearGradient(0, 79, 0, 88);
  lidCast.addColorStop(0, 'rgba(6, 4, 8, 0.56)');
  lidCast.addColorStop(1, 'rgba(6, 4, 8, 0)');
  ctx.fillStyle = lidCast;
  ctx.fillRect(28, 79, 144, 9);

  // 2.5D Angled Lid Top Plane (forged obsidian texture + seam panel)
  ctx.save();
  const topG = ctx.createLinearGradient(0, 44, 0, 66);
  topG.addColorStop(0, '#623a5b');
  topG.addColorStop(0.55, '#462643');
  topG.addColorStop(1, '#2b162a');
  ctx.fillStyle = topG;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 22, 44, 156, 22, 5022, {
    grainCount: 14,
    scuffCount: 5,
    sheenAlpha: 0.12,
    darkAlpha: 0.18,
    lightCol: '248, 175, 205',
  });
  // Top armor groove & handle shadow
  ctx.strokeStyle = 'rgba(10, 6, 12, 0.42)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(41, 61);
  ctx.lineTo(50, 49);
  ctx.lineTo(150, 49);
  ctx.lineTo(159, 61);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = 'rgba(10, 4, 12, 0.36)';
  ctx.beginPath();
  ctx.ellipse(101, 51, 31, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(244, 114, 182, 0.32)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(42, 46.8);
  ctx.lineTo(158, 46.8);
  ctx.stroke();
  ctx.restore();

  // Angled red mounting guards + chunky crimson reactor handle
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const hx of [60, 122]) {
    const mpG = ctx.createLinearGradient(hx, 40, hx, 48);
    mpG.addColorStop(0, '#f87171');
    mpG.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = mpG;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(hx, 40, 18, 8.5, 2.2);
    ctx.fill();
    ctx.stroke();
    drawRivet3D(ctx, hx + 4.5, 44.3, 1.3, false);
    drawRivet3D(ctx, hx + 13.5, 44.3, 1.3, false);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10.8;
  ctx.beginPath();
  ctx.moveTo(68, 43);
  ctx.lineTo(74, 29);
  ctx.lineTo(126, 29);
  ctx.lineTo(132, 43);
  ctx.stroke();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 5.6;
  ctx.stroke();
  const gripG = ctx.createLinearGradient(0, 22.5, 0, 34);
  gripG.addColorStop(0, '#fca5a5');
  gripG.addColorStop(0.32, '#ef4444');
  gripG.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = gripG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(78, 23.2, 44, 10.2, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 228, 230, 0.62)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(82.5, 25.6);
  ctx.lineTo(117.5, 25.6);
  ctx.stroke();
  ctx.restore();

  // Front vertical lid rim
  const lidFG = ctx.createLinearGradient(0, 64, 0, 80);
  lidFG.addColorStop(0, '#4f2c4b');
  lidFG.addColorStop(0.55, '#331b31');
  lidFG.addColorStop(1, '#1b0d1a');
  ctx.fillStyle = lidFG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.roundRect(22, 64, 156, 16, 4);
  ctx.fill();
  ctx.stroke();

  // Lid strap continuations across angled top plane & vertical rim
  for (const [tx, bx] of [[58, 51], [127, 134]]) {
    const sg = ctx.createLinearGradient(0, 44, 0, 80);
    sg.addColorStop(0, '#f87171');
    sg.addColorStop(0.55, '#dc2626');
    sg.addColorStop(1, '#7f1d1d');
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.7;
    ctx.beginPath();
    ctx.moveTo(tx, 44);
    ctx.lineTo(tx + 15, 44);
    ctx.lineTo(bx + 15, 64);
    ctx.lineTo(bx, 64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(bx, 64, 15, 16);
    ctx.strokeRect(bx, 64, 15, 16);
    ctx.strokeStyle = 'rgba(254, 226, 226, 0.36)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(tx + 3, 45.5);
    ctx.lineTo(bx + 3, 63);
    ctx.stroke();
    drawRivet3D(ctx, bx + 7.5, 72, 1.5, false);
  }

  // Blazing crimson-orange lid closure seam with inner hot filament
  ctx.save();
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.42)';
  ctx.lineWidth = 9.0;
  ctx.beginPath();
  ctx.moveTo(26, 80);
  ctx.lineTo(174, 80);
  ctx.stroke();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 4.6;
  ctx.stroke();
  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.strokeStyle = '#fff7ed';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  ctx.restore();

  // 4 Angular Crimson-Red Armor Corner Brackets (cohesive with straps)
  const redCol = ['#f87171', '#dc2626', '#7f1d1d'];
  drawCrateCornerPlate(ctx, 22, 64, 24, 22, false, false, redCol, false, 2.7);
  drawCrateCornerPlate(ctx, 178, 64, 24, 22, true, false, redCol, false, 2.7);
  drawCrateCornerPlate(ctx, 25, 146, 24, 22, false, true, redCol, false, 2.7);
  drawCrateCornerPlate(ctx, 175, 146, 24, 22, true, true, redCol, false, 2.7);

  // Rear top crimson corner tabs
  for (const [bx, skew] of [[37, -1], [163, 1]]) {
    ctx.fillStyle = '#dc2626';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    if (skew < 0) {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx + 17, 44);
      ctx.lineTo(bx + 13, 51);
      ctx.lineTo(bx - 5, 51);
    } else {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx - 17, 44);
      ctx.lineTo(bx - 13, 51);
      ctx.lineTo(bx + 5, 51);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Top crimson hinge plate above reactor gear lock
  const tpG = ctx.createLinearGradient(0, 61, 0, 75);
  tpG.addColorStop(0, '#f87171');
  tpG.addColorStop(1, '#991b1b');
  ctx.fillStyle = tpG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.7;
  ctx.beginPath();
  ctx.roundRect(85, 61, 30, 14, 3);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(254, 226, 226, 0.38)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(88, 63);
  ctx.lineTo(112, 63);
  ctx.stroke();
  drawRivet3D(ctx, 90, 66.5, 1.5, false);
  drawRivet3D(ctx, 110, 66.5, 1.5, false);

  // Iconic 8-Tooth Circular Gear Reactor Clasp (with cast shadow, faceted bezel & plasma core)
  const cx = 100;
  const cy = 84;
  ctx.save();
  ctx.translate(cx, cy);
  const teeth = 8;
  const outerR = 16.8;
  const innerR = 12.6;
  const traceGear = (ox = 0, oy = 0) => {
    ctx.beginPath();
    for (let i = 0; i < teeth * 2; i++) {
      const a = (i * Math.PI) / teeth - Math.PI / 8;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = Math.cos(a) * r + ox;
      const py = Math.sin(a) * r + oy;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  // Deeper recessed shadow cavity behind gear onto front body
  ctx.fillStyle = 'rgba(4, 2, 6, 0.72)';
  traceGear(0, 1.5);
  ctx.fill();
  ctx.fillStyle = 'rgba(6, 4, 8, 0.52)';
  traceGear(2.2, 3.6);
  ctx.fill();

  const gearG = ctx.createRadialGradient(-3.5, -4.5, 2, 0, 0, 19);
  gearG.addColorStop(0, '#fca5a5');
  gearG.addColorStop(0.45, '#dc2626');
  gearG.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = gearG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.9;
  traceGear(0, 0);
  ctx.fill();
  ctx.stroke();

  // Crisp metallic specular facets on upper gear teeth
  ctx.strokeStyle = 'rgba(255, 240, 242, 0.62)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, 12.2, -Math.PI * 0.88, -Math.PI * 0.12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.1;
  for (const angDeg of [-135, -90, -45]) {
    const a = (angDeg * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 12.4, Math.sin(a) * 12.4);
    ctx.lineTo(Math.cos(a) * 15.8, Math.sin(a) * 15.8);
    ctx.stroke();
  }

  // Inner dark mechanical bezel + 4 lock notches
  ctx.fillStyle = '#1b0b11';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(0, 0, 9.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    const a = i * (Math.PI / 2) + Math.PI / 4;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 7.6, Math.sin(a) * 7.6);
    ctx.lineTo(Math.cos(a) * 9.5, Math.sin(a) * 9.5);
    ctx.stroke();
  }

  // Radiant multi-ring plasma reactor core
  const coreHalo = ctx.createRadialGradient(0, 0, 2, 0, 0, 13.5);
  coreHalo.addColorStop(0, 'rgba(254, 240, 138, 0.52)');
  coreHalo.addColorStop(0.55, 'rgba(239, 68, 68, 0.25)');
  coreHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = coreHalo;
  ctx.beginPath();
  ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
  ctx.fill();

  const coreG = ctx.createRadialGradient(-1.6, -1.6, 0.4, 0, 0, 8.2);
  coreG.addColorStop(0, '#fff7ed');
  coreG.addColorStop(0.28, '#fde047');
  coreG.addColorStop(0.58, '#fb923c');
  coreG.addColorStop(0.84, '#ef4444');
  coreG.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = coreG;
  ctx.beginPath();
  ctx.arc(0, 0, 7.6, 0, Math.PI * 2);
  ctx.fill();

  // Crisp inner star specular flare
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  drawStarPolygon(ctx, -1.2, -1.2, 3.6, 1.0);
  ctx.fill();
  ctx.restore();

  drawBenchCrateStars(ctx, sub, 121);
}

function drawBenchCrateGlowLine(ctx, x1, y1, x2, y2, outerHalo, outerCol, midCol, hiCol, outerW = 6.2, midW = 3.2, coreW = 1.4) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = outerHalo;
  ctx.lineWidth = outerW + 5.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.strokeStyle = outerCol;
  ctx.lineWidth = outerW;
  ctx.stroke();
  ctx.strokeStyle = midCol;
  ctx.lineWidth = midW;
  ctx.stroke();
  ctx.strokeStyle = hiCol;
  ctx.lineWidth = coreW;
  ctx.stroke();
  ctx.restore();
}

function drawBenchCrateStyled(ctx, sub, cfg) {
  if (cfg.aura) {
    const aura = ctx.createRadialGradient(100, 96, 14, 100, 96, 86);
    aura.addColorStop(0, cfg.aura[0]);
    if (cfg.aura[1]) aura.addColorStop(0.55, cfg.aura[1]);
    aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(100, 96, 86, 0, Math.PI * 2);
    ctx.fill();
  }

  drawContactShadow(ctx, 100, 151, 80, 8.5);
  drawCrateRearHinges(ctx, cfg.hinge);

  // Lower 2.5D body
  const fGrad = ctx.createLinearGradient(0, 76, 0, 146);
  fGrad.addColorStop(0, cfg.body[0]);
  fGrad.addColorStop(0.45, cfg.body[1]);
  fGrad.addColorStop(1, cfg.body[2]);
  ctx.fillStyle = fGrad;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 26, 76, 148, 70, cfg.seed, {
    grainCount: 22,
    scuffCount: 8,
    sheenAlpha: 0.09,
    darkAlpha: cfg.darkAlpha ?? 0.18,
    lightCol: cfg.wearLight || '255, 255, 255',
  });
  drawCrateSideFlanks(ctx, cfg.flankL, cfg.flankR);
  if (cfg.bounce) {
    for (const [bx, by, br, col] of cfg.bounce) {
      const b = ctx.createRadialGradient(bx, by, 8, bx, by, br);
      b.addColorStop(0, col);
      b.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = b;
      ctx.fillRect(26, 76, 148, 70);
    }
  }
  const botAo = ctx.createLinearGradient(0, 134, 0, 146);
  botAo.addColorStop(0, 'rgba(6,4,8,0)');
  botAo.addColorStop(1, 'rgba(6,4,8,0.40)');
  ctx.fillStyle = botAo;
  ctx.fillRect(26, 134, 148, 12);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4.0;
  ctx.beginPath();
  ctx.roundRect(26, 76, 148, 70, 7);
  ctx.stroke();

  drawCrateFeet(ctx, cfg.feet);

  // Recessed armored front inner bay
  const bayG = ctx.createLinearGradient(0, 85, 0, 138);
  bayG.addColorStop(0, cfg.panel[0]);
  bayG.addColorStop(0.55, cfg.panel[1]);
  bayG.addColorStop(1, cfg.panel[2]);
  ctx.fillStyle = bayG;
  ctx.strokeStyle = cfg.panelStroke || '#11161f';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(34, 85, 132, 53, 5);
  ctx.fill();
  ctx.save();
  ctx.clip();
  const recSh = ctx.createLinearGradient(0, 85, 0, 94);
  recSh.addColorStop(0, 'rgba(6,8,12,0.46)');
  recSh.addColorStop(1, 'rgba(6,8,12,0)');
  ctx.fillStyle = recSh;
  ctx.fillRect(34, 85, 132, 9);
  if (cfg.drawPanel) cfg.drawPanel(ctx);
  ctx.restore();
  ctx.stroke();

  // Twin vertical beveled armor straps
  for (const sx of [51, 134]) {
    ctx.fillStyle = 'rgba(8, 5, 10, 0.42)';
    ctx.beginPath();
    ctx.moveTo(sx + 1.8, 78);
    ctx.lineTo(sx + 16.8, 78);
    ctx.lineTo(sx + 16.8, 142);
    ctx.lineTo(sx + 9.3, 147.5);
    ctx.lineTo(sx + 1.8, 142);
    ctx.closePath();
    ctx.fill();

    const sg = ctx.createLinearGradient(sx, 76, sx + 15, 146);
    sg.addColorStop(0, cfg.strap[0]);
    sg.addColorStop(0.45, cfg.strap[1]);
    sg.addColorStop(1, cfg.strap[2]);
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(sx, 76);
    ctx.lineTo(sx + 15, 76);
    ctx.lineTo(sx + 15, 140);
    ctx.lineTo(sx + 7.5, 146);
    ctx.lineTo(sx, 140);
    ctx.closePath();
    ctx.fill();

    // 2-layer metallic specular bands
    ctx.save();
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.beginPath();
    ctx.moveTo(sx - 2, 104);
    ctx.lineTo(sx + 17, 92);
    ctx.lineTo(sx + 17, 98);
    ctx.lineTo(sx - 2, 110);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.moveTo(sx - 2, 122);
    ctx.lineTo(sx + 17, 112);
    ctx.lineTo(sx + 17, 115);
    ctx.lineTo(sx - 2, 125);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.9;
    ctx.beginPath();
    ctx.moveTo(sx, 76);
    ctx.lineTo(sx + 15, 76);
    ctx.lineTo(sx + 15, 140);
    ctx.lineTo(sx + 7.5, 146);
    ctx.lineTo(sx, 140);
    ctx.closePath();
    ctx.stroke();

    // Pointed top chevron collar
    ctx.fillStyle = cfg.strap[1];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(sx + 1.5, 84);
    ctx.lineTo(sx + 13.5, 84);
    ctx.lineTo(sx + 13.5, 92);
    ctx.lineTo(sx + 7.5, 96);
    ctx.lineTo(sx + 1.5, 92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawRivet3D(ctx, sx + 7.5, 114, 1.85, cfg.isBrass);
    drawRivet3D(ctx, sx + 7.5, 135, 1.85, cfg.isBrass);
  }

  // Lid cast shadow
  const lidCast = ctx.createLinearGradient(0, 79, 0, 88);
  lidCast.addColorStop(0, 'rgba(6, 4, 8, 0.52)');
  lidCast.addColorStop(1, 'rgba(6, 4, 8, 0)');
  ctx.fillStyle = lidCast;
  ctx.fillRect(28, 79, 144, 9);

  // 2.5D Angled Lid Top Plane
  ctx.save();
  const topG = ctx.createLinearGradient(0, 44, 0, 66);
  topG.addColorStop(0, cfg.top[0]);
  topG.addColorStop(1, cfg.top[1]);
  ctx.fillStyle = topG;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  drawMetalWearTexture(ctx, 22, 44, 156, 22, cfg.seed + 11, {
    grainCount: 14,
    scuffCount: 5,
    sheenAlpha: 0.14,
    darkAlpha: 0.14,
    lightCol: cfg.wearLight || '255, 255, 255',
  });
  ctx.fillStyle = 'rgba(10, 6, 12, 0.34)';
  ctx.beginPath();
  ctx.ellipse(101, 51, 31, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(22, 66);
  ctx.lineTo(38, 44);
  ctx.lineTo(162, 44);
  ctx.lineTo(178, 66);
  ctx.closePath();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(42, 46.8);
  ctx.lineTo(158, 46.8);
  ctx.stroke();
  ctx.restore();

  // Top carry handle
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const hx of [60, 122]) {
    const mpG = ctx.createLinearGradient(hx, 40, hx, 48);
    mpG.addColorStop(0, cfg.strap[0]);
    mpG.addColorStop(1, cfg.strap[2]);
    ctx.fillStyle = mpG;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(hx, 40, 18, 8.5, 2.2);
    ctx.fill();
    ctx.stroke();
    drawRivet3D(ctx, hx + 4.5, 44.3, 1.3, cfg.isBrass);
    drawRivet3D(ctx, hx + 13.5, 44.3, 1.3, cfg.isBrass);
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10.6;
  ctx.beginPath();
  ctx.moveTo(68, 43);
  ctx.lineTo(74, 29);
  ctx.lineTo(126, 29);
  ctx.lineTo(132, 43);
  ctx.stroke();
  ctx.strokeStyle = cfg.handle[1];
  ctx.lineWidth = 5.4;
  ctx.stroke();
  const gripG = ctx.createLinearGradient(0, 22.5, 0, 34);
  gripG.addColorStop(0, cfg.handle[0]);
  gripG.addColorStop(0.45, cfg.handle[1]);
  gripG.addColorStop(1, cfg.handle[2]);
  ctx.fillStyle = gripG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  ctx.roundRect(78, 23.2, 44, 10.2, 4);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.56)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(82.5, 25.6);
  ctx.lineTo(117.5, 25.6);
  ctx.stroke();
  if (cfg.drawHandleExtra) cfg.drawHandleExtra(ctx);
  ctx.restore();

  // Front vertical lid rim
  const lidFG = ctx.createLinearGradient(0, 64, 0, 80);
  lidFG.addColorStop(0, cfg.lidFront[0]);
  lidFG.addColorStop(0.55, cfg.lidFront[1]);
  lidFG.addColorStop(1, cfg.lidFront[2]);
  ctx.fillStyle = lidFG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.roundRect(22, 64, 156, 16, 4);
  ctx.fill();
  ctx.stroke();

  // Lid strap continuations
  for (const [tx, bx] of [[58, 51], [127, 134]]) {
    const sg = ctx.createLinearGradient(0, 44, 0, 80);
    sg.addColorStop(0, cfg.strap[0]);
    sg.addColorStop(0.55, cfg.strap[1]);
    sg.addColorStop(1, cfg.strap[2]);
    ctx.fillStyle = sg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.7;
    ctx.beginPath();
    ctx.moveTo(tx, 44);
    ctx.lineTo(tx + 15, 44);
    ctx.lineTo(bx + 15, 64);
    ctx.lineTo(bx, 64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(bx, 64, 15, 16);
    ctx.strokeRect(bx, 64, 15, 16);
    drawRivet3D(ctx, bx + 7.5, 72, 1.5, cfg.isBrass);
  }

  // Lid closure glowing seam
  if (cfg.seamDual) {
    drawBenchCrateGlowLine(ctx, 26, 80, 100, 80, 'rgba(244, 114, 182, 0.35)', '#db2777', '#f472b6', '#fdf2f8', 4.6, 2.4, 1.0);
    drawBenchCrateGlowLine(ctx, 100, 80, 174, 80, 'rgba(34, 211, 238, 0.35)', '#0891b2', '#67e8f9', '#ecfeff', 4.6, 2.4, 1.0);
  } else if (cfg.seam) {
    drawBenchCrateGlowLine(ctx, 26, 80, 174, 80, cfg.seam[0], cfg.seam[1], cfg.seam[2], cfg.seam[3], 4.4, 2.3, 1.0);
  }

  // 4 Bolted Corner Armor Plates
  drawCrateCornerPlate(ctx, 22, 64, 24, 22, false, false, cfg.corner, cfg.isBrass, 2.7);
  drawCrateCornerPlate(ctx, 178, 64, 24, 22, true, false, cfg.corner, cfg.isBrass, 2.7);
  drawCrateCornerPlate(ctx, 25, 146, 24, 22, false, true, cfg.corner, cfg.isBrass, 2.7);
  drawCrateCornerPlate(ctx, 175, 146, 24, 22, true, true, cfg.corner, cfg.isBrass, 2.7);

  // Rear top corner tabs
  for (const [bx, skew] of [[37, -1], [163, 1]]) {
    ctx.fillStyle = cfg.strap[1];
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    if (skew < 0) {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx + 17, 44);
      ctx.lineTo(bx + 13, 51);
      ctx.lineTo(bx - 5, 51);
    } else {
      ctx.moveTo(bx, 44);
      ctx.lineTo(bx - 17, 44);
      ctx.lineTo(bx - 13, 51);
      ctx.lineTo(bx + 5, 51);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Top hinge plate + unique signature clasp
  const tpG = ctx.createLinearGradient(0, 61, 0, 75);
  tpG.addColorStop(0, cfg.strap[0]);
  tpG.addColorStop(1, cfg.strap[2]);
  ctx.fillStyle = tpG;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.7;
  ctx.beginPath();
  ctx.roundRect(85, 61, 30, 14, 3);
  ctx.fill();
  ctx.stroke();
  drawRivet3D(ctx, 90, 66.5, 1.45, cfg.isBrass);
  drawRivet3D(ctx, 110, 66.5, 1.45, cfg.isBrass);

  cfg.drawClasp(ctx);
  drawBenchCrateStars(ctx, sub, 121);
}

function drawEmbossedX(ctx, darkCol, bodyCol, hiCol) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = 'rgba(8, 10, 14, 0.36)';
  ctx.lineWidth = 11.8;
  ctx.beginPath();
  ctx.moveTo(68, 97.5);
  ctx.lineTo(132, 128.5);
  ctx.moveTo(132, 97.5);
  ctx.lineTo(68, 128.5);
  ctx.stroke();
  ctx.strokeStyle = darkCol;
  ctx.lineWidth = 10.6;
  ctx.beginPath();
  ctx.moveTo(68, 95);
  ctx.lineTo(132, 126);
  ctx.moveTo(132, 95);
  ctx.lineTo(68, 126);
  ctx.stroke();
  ctx.strokeStyle = bodyCol;
  ctx.lineWidth = 6.2;
  ctx.stroke();
  ctx.strokeStyle = hiCol;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(68, 93.4);
  ctx.lineTo(132, 124.4);
  ctx.moveTo(132, 93.4);
  ctx.lineTo(68, 124.4);
  ctx.stroke();
  ctx.restore();
}

function drawClaspWings(ctx, colors = ['#fde047', '#d97706']) {
  for (const dir of [-1, 1]) {
    ctx.save();
    ctx.translate(100, 84);
    ctx.scale(dir, 1);
    const wg = ctx.createLinearGradient(0, -10, 0, 8);
    wg.addColorStop(0, colors[0]);
    wg.addColorStop(1, colors[1]);
    ctx.fillStyle = wg;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(10, -4);
    ctx.lineTo(24, -10);
    ctx.lineTo(20, -2);
    ctx.lineTo(23, 3);
    ctx.lineTo(11, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawBenchCrateTier2(ctx, sub) {
  drawBenchCrateStyled(ctx, sub, {
    seed: 2022,
    aura: ['rgba(56, 189, 248, 0.24)'],
    body: ['#5594cc', '#346391', '#1c3959'],
    top: ['#7cb8eb', '#4176ab'],
    lidFront: ['#5c9cd4', '#366898', '#1e3e61'],
    panel: ['#284c70', '#2e5882', '#203c59'],
    panelStroke: '#122436',
    strap: ['#e2e8f0', '#94a3b8', '#475569'],
    corner: ['#f1f5f9', '#94a3b8', '#475569'],
    hinge: ['#e2e8f0', '#64748b', '#334155'],
    feet: ['#94a3b8', '#475569', '#1e293b'],
    handle: ['#f1f5f9', '#94a3b8', '#334155'],
    seam: ['rgba(56, 189, 248, 0.45)', '#0284c7', '#38bdf8', '#e0f2fe'],
    flankL: ['rgba(186, 230, 253, 0.34)', 'rgba(186, 230, 253, 0)'],
    flankR: ['rgba(8, 18, 34, 0)', 'rgba(8, 18, 34, 0.46)'],
    wearLight: '224, 242, 254',
    isBrass: false,
    drawPanel: (c) => drawEmbossedX(c, '#15293e', '#467cb0', '#8bc4f2'),
    drawClasp: (c) => {
      c.fillStyle = 'rgba(6, 10, 18, 0.56)';
      c.beginPath();
      c.roundRect(87, 79, 29, 26, 4);
      c.fill();
      const lg = c.createLinearGradient(0, 74, 0, 102);
      lg.addColorStop(0, '#e2e8f0');
      lg.addColorStop(0.55, '#64748b');
      lg.addColorStop(1, '#334155');
      c.fillStyle = lg;
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.beginPath();
      c.roundRect(87, 74, 26, 26, 4);
      c.fill();
      c.stroke();
      // Glowing cyan bolt core
      c.fillStyle = '#0f2942';
      c.beginPath();
      c.arc(100, 86, 6.2, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      const gem = c.createRadialGradient(99, 85, 0.6, 100, 86, 5.2);
      gem.addColorStop(0, '#f0f9ff');
      gem.addColorStop(0.5, '#38bdf8');
      gem.addColorStop(1, '#0369a1');
      c.fillStyle = gem;
      c.beginPath();
      c.arc(100, 86, 4.6, 0, Math.PI * 2);
      c.fill();
      drawRivet3D(c, 91.5, 96, 1.35, false);
      drawRivet3D(c, 108.5, 96, 1.35, false);
    },
  });
}

function drawBenchCrateTier3(ctx, sub) {
  drawBenchCrateStyled(ctx, sub, {
    seed: 3033,
    aura: ['rgba(245, 190, 56, 0.34)', 'rgba(217, 119, 6, 0.14)'],
    body: ['#e08914', '#a85908', '#683004'],
    top: ['#f7b731', '#c26f0a'],
    lidFront: ['#eab32e', '#b45d09', '#6e3405'],
    panel: ['#7d4008', '#964f0a', '#633005'],
    panelStroke: '#3b1d03',
    strap: ['#fef08a', '#f5be38', '#a16207'],
    corner: ['#fff3a8', '#f5be38', '#a16207'],
    hinge: ['#fef08a', '#d99518', '#713f12'],
    feet: ['#f5be38', '#a16207', '#451a03'],
    handle: ['#fff7b2', '#f5be38', '#92400e'],
    seam: ['rgba(253, 224, 71, 0.45)', '#ca8a04', '#fde047', '#fffde0'],
    flankL: ['rgba(254, 240, 138, 0.36)', 'rgba(254, 240, 138, 0)'],
    flankR: ['rgba(40, 18, 2, 0)', 'rgba(40, 18, 2, 0.48)'],
    wearLight: '254, 243, 199',
    isBrass: true,
    drawPanel: (c) => drawEmbossedX(c, '#4f2704', '#c97812', '#fcd34d'),
    drawClasp: (c) => {
      c.fillStyle = 'rgba(28, 14, 2, 0.56)';
      c.beginPath();
      c.moveTo(101, 70);
      c.lineTo(116, 75);
      c.lineTo(114, 94);
      c.lineTo(101, 105);
      c.lineTo(88, 94);
      c.lineTo(86, 75);
      c.closePath();
      c.fill();
      // Crowned golden shield emblem
      const sg = c.createLinearGradient(0, 68, 0, 102);
      sg.addColorStop(0, '#fff7b2');
      sg.addColorStop(0.5, '#f5be38');
      sg.addColorStop(1, '#b45309');
      c.fillStyle = sg;
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.beginPath();
      c.moveTo(100, 69);
      c.lineTo(115, 74);
      c.lineTo(113, 92);
      c.lineTo(100, 102);
      c.lineTo(87, 92);
      c.lineTo(85, 74);
      c.closePath();
      c.fill();
      c.stroke();
      // Inner shield face
      c.fillStyle = '#92400e';
      c.beginPath();
      c.moveTo(100, 74);
      c.lineTo(109, 77.5);
      c.lineTo(108, 89);
      c.lineTo(100, 96);
      c.lineTo(92, 89);
      c.lineTo(91, 77.5);
      c.closePath();
      c.fill();
      c.stroke();
      // Crown peaks on top
      c.fillStyle = '#fde047';
      c.beginPath();
      c.moveTo(91, 71);
      c.lineTo(92, 62);
      c.lineTo(96.5, 67);
      c.lineTo(100, 60);
      c.lineTo(103.5, 67);
      c.lineTo(108, 62);
      c.lineTo(109, 71);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#fff9d6';
      c.beginPath();
      c.arc(100, 84, 3.2, 0, Math.PI * 2);
      c.fill();
    },
  });
}

function drawBenchCrateTier4(ctx, sub) {
  drawBenchCrateStyled(ctx, sub, {
    seed: 4044,
    aura: ['rgba(168, 85, 247, 0.36)', 'rgba(126, 34, 206, 0.14)'],
    body: ['#9061f5', '#5e2aa8', '#331563'],
    top: ['#b18cff', '#6d35b8'],
    lidFront: ['#986cf5', '#6432ad', '#3b1870'],
    panel: ['#47217d', '#542894', '#361763'],
    panelStroke: '#210c40',
    strap: ['#fde047', '#eab32e', '#92400e'],
    corner: ['#fef08a', '#eab32e', '#92400e'],
    hinge: ['#fef08a', '#ca8a04', '#713f12'],
    feet: ['#eab32e', '#92400e', '#3b1c63'],
    handle: ['#fef08a', '#eab32e', '#854d0e'],
    seam: ['rgba(192, 132, 252, 0.48)', '#9333ea', '#d8b4fe', '#faf5ff'],
    flankL: ['rgba(233, 213, 255, 0.34)', 'rgba(233, 213, 255, 0)'],
    flankR: ['rgba(22, 8, 44, 0)', 'rgba(22, 8, 44, 0.50)'],
    wearLight: '243, 232, 255',
    isBrass: true,
    drawPanel: (c) => drawEmbossedX(c, '#2c1254', '#7744c7', '#c4a4ff'),
    drawClasp: (c) => {
      drawClaspWings(c, ['#fef08a', '#ca8a04']);
      c.fillStyle = 'rgba(18, 6, 36, 0.6)';
      c.beginPath();
      c.moveTo(100, 70);
      c.lineTo(114, 85);
      c.lineTo(100, 102);
      c.lineTo(86, 85);
      c.closePath();
      c.fill();
      // Gold bezel diamond
      const bg = c.createLinearGradient(0, 68, 0, 101);
      bg.addColorStop(0, '#fef08a');
      bg.addColorStop(1, '#a16207');
      c.fillStyle = bg;
      c.strokeStyle = INK;
      c.lineWidth = 2.7;
      c.beginPath();
      c.moveTo(100, 68);
      c.lineTo(114, 84);
      c.lineTo(100, 100);
      c.lineTo(86, 84);
      c.closePath();
      c.fill();
      c.stroke();
      // Faceted glowing violet crystal gem
      const gg = c.createLinearGradient(94, 74, 106, 94);
      gg.addColorStop(0, '#faf5ff');
      gg.addColorStop(0.35, '#d8b4fe');
      gg.addColorStop(0.7, '#9333ea');
      gg.addColorStop(1, '#4c1d95');
      c.fillStyle = gg;
      c.strokeStyle = INK;
      c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(100, 73);
      c.lineTo(108, 84);
      c.lineTo(100, 95);
      c.lineTo(92, 84);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.8)';
      c.beginPath();
      c.moveTo(100, 75);
      c.lineTo(103.5, 81);
      c.lineTo(96.5, 81);
      c.closePath();
      c.fill();
    },
  });
}

function drawBenchCrateTier6(ctx, sub) {
  drawBenchCrateStyled(ctx, sub, {
    seed: 6066,
    aura: ['rgba(34, 211, 238, 0.36)', 'rgba(67, 56, 202, 0.16)'],
    body: ['#3933a3', '#232461', '#111233'],
    top: ['#524ae0', '#27296b'],
    lidFront: ['#3f39a8', '#252666', '#131438'],
    panel: ['#151842', '#1c2052', '#0d0f2b'],
    panelStroke: '#090a21',
    strap: ['#fef08a', '#f5be38', '#a16207'],
    corner: ['#fff3a8', '#f5be38', '#a16207'],
    hinge: ['#fef08a', '#d99518', '#713f12'],
    feet: ['#f5be38', '#a16207', '#1e1b4b'],
    handle: ['#a5f3fc', '#22d3ee', '#0e7490'],
    seam: ['rgba(34, 211, 238, 0.48)', '#0891b2', '#22d3ee', '#ecfeff'],
    flankL: ['rgba(103, 232, 249, 0.28)', 'rgba(103, 232, 249, 0)'],
    flankR: ['rgba(8, 10, 30, 0)', 'rgba(8, 10, 30, 0.54)'],
    bounce: [[100, 112, 74, 'rgba(34, 211, 238, 0.30)']],
    wearLight: '165, 243, 252',
    darkAlpha: 0.24,
    isBrass: true,
    drawPanel: (c) => {
      drawBenchCrateGlowLine(c, 67, 94, 133, 124, 'rgba(34,211,238,0.34)', '#0891b2', '#22d3ee', '#ecfeff', 5.8, 3.0, 1.3);
      drawBenchCrateGlowLine(c, 133, 94, 67, 124, 'rgba(34,211,238,0.34)', '#0891b2', '#22d3ee', '#ecfeff', 5.8, 3.0, 1.3);
      drawBenchCrateGlowLine(c, 40.5, 97, 40.5, 122, 'rgba(34,211,238,0.32)', '#0891b2', '#22d3ee', '#ecfeff', 4.2, 2.2, 1.0);
      drawBenchCrateGlowLine(c, 46.5, 97, 46.5, 122, 'rgba(34,211,238,0.32)', '#0891b2', '#22d3ee', '#ecfeff', 4.2, 2.2, 1.0);
      drawBenchCrateGlowLine(c, 153.5, 97, 153.5, 122, 'rgba(34,211,238,0.32)', '#0891b2', '#22d3ee', '#ecfeff', 4.2, 2.2, 1.0);
      drawBenchCrateGlowLine(c, 159.5, 97, 159.5, 122, 'rgba(34,211,238,0.32)', '#0891b2', '#22d3ee', '#ecfeff', 4.2, 2.2, 1.0);
      c.strokeStyle = '#12153d';
      c.lineWidth = 2.0;
      for (const ly of [104, 111, 117]) {
        c.beginPath();
        c.moveTo(37, ly); c.lineTo(50, ly);
        c.moveTo(150, ly); c.lineTo(163, ly);
        c.stroke();
      }
      drawBenchCrateGlowLine(c, 79, 127, 121, 127, 'rgba(34,211,238,0.28)', '#0891b2', '#22d3ee', '#ecfeff', 3.6, 1.9, 0.9);
      drawBenchCrateGlowLine(c, 85, 132.5, 115, 132.5, 'rgba(34,211,238,0.28)', '#0891b2', '#22d3ee', '#ecfeff', 3.2, 1.7, 0.8);
      c.fillStyle = '#252666';
      c.strokeStyle = INK;
      c.lineWidth = 2.0;
      c.beginPath();
      c.roundRect(88, 102, 24, 14, 3);
      c.fill();
      c.stroke();
      for (const [bx, by] of [[92, 106], [108, 106], [92, 112], [108, 112]]) {
        c.fillStyle = '#22d3ee';
        c.beginPath();
        c.arc(bx, by, 1.2, 0, Math.PI * 2);
        c.fill();
      }
    },
    drawClasp: (c) => {
      c.save();
      c.translate(100, 84);
      const drawHex = (r, ox = 0, oy = 0) => {
        c.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3 - Math.PI / 6;
          const px = Math.cos(a) * r + ox;
          const py = Math.sin(a) * r + oy;
          if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
        }
        c.closePath();
      };
      c.fillStyle = 'rgba(6, 8, 22, 0.65)';
      drawHex(16, 1.2, 2.2);
      c.fill();
      const hg = c.createLinearGradient(0, -16, 0, 16);
      hg.addColorStop(0, '#fef08a');
      hg.addColorStop(1, '#a16207');
      c.fillStyle = hg;
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      drawHex(15.5, 0, 0);
      c.fill();
      c.stroke();
      const cg = c.createRadialGradient(-2, -2, 0.6, 0, 0, 10);
      cg.addColorStop(0, '#ffffff');
      cg.addColorStop(0.35, '#67e8f9');
      cg.addColorStop(0.75, '#0891b2');
      cg.addColorStop(1, '#164e63');
      c.fillStyle = cg;
      c.strokeStyle = INK;
      c.lineWidth = 1.9;
      drawHex(9.6, 0, 0);
      c.fill();
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.92)';
      drawStarPolygon(c, -1.2, -1.2, 3.6, 1.0);
      c.fill();
      c.restore();
    },
  });
}

function drawBenchCrateTier7(ctx, sub) {
  drawBenchCrateStyled(ctx, sub, {
    seed: 7077,
    aura: ['rgba(244, 114, 182, 0.40)', 'rgba(34, 211, 238, 0.20)'],
    body: ['#4d1e96', '#26104a', '#100621'],
    top: ['#6624bd', '#33126e'],
    lidFront: ['#5320a1', '#2b1254', '#14082b'],
    panel: ['#180b30', '#210f42', '#0f061f'],
    panelStroke: '#090314',
    strap: ['#fef08a', '#f5be38', '#b45309'],
    corner: ['#fff7b2', '#f5be38', '#b45309'],
    hinge: ['#fef08a', '#f5be38', '#854d0e'],
    feet: ['#f5be38', '#a16207', '#2e1065'],
    handle: ['#a5f3fc', '#22d3ee', '#7e22ce'],
    seamDual: true,
    flankL: ['rgba(244, 114, 182, 0.30)', 'rgba(244, 114, 182, 0)'],
    flankR: ['rgba(10, 4, 24, 0)', 'rgba(34, 211, 238, 0.22)'],
    bounce: [
      [70, 112, 62, 'rgba(244, 114, 182, 0.28)'],
      [130, 112, 62, 'rgba(34, 211, 238, 0.26)'],
    ],
    wearLight: '245, 208, 254',
    darkAlpha: 0.25,
    isBrass: true,
    drawHandleExtra: (c) => {
      for (const [wx, dir] of [[76, -1], [124, 1]]) {
        c.fillStyle = '#fde047';
        c.strokeStyle = INK;
        c.lineWidth = 2.0;
        c.beginPath();
        c.moveTo(wx, 25);
        c.lineTo(wx + dir * 7, 19);
        c.lineTo(wx + dir * 3, 28);
        c.closePath();
        c.fill();
        c.stroke();
      }
    },
    drawPanel: (c) => {
      // Crossed dual neon magenta & cyan supernova arcs
      drawBenchCrateGlowLine(c, 67, 94, 133, 124, 'rgba(244,114,182,0.36)', '#db2777', '#f472b6', '#fdf2f8', 5.6, 2.8, 1.2);
      drawBenchCrateGlowLine(c, 133, 94, 67, 124, 'rgba(34,211,238,0.36)', '#0891b2', '#67e8f9', '#ecfeff', 5.6, 2.8, 1.2);
      // Jagged plasma lightning cracks
      const drawCrack = (pts, col, hi) => {
        c.save();
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.strokeStyle = col;
        c.lineWidth = 2.6;
        c.beginPath();
        pts.forEach(([px, py], i) => (i === 0 ? c.moveTo(px, py) : c.lineTo(px, py)));
        c.stroke();
        c.strokeStyle = hi;
        c.lineWidth = 1.0;
        c.stroke();
        c.restore();
      };
      drawCrack([[38, 108], [46, 102], [43, 112], [50, 118]], '#67e8f9', '#ecfeff');
      drawCrack([[162, 108], [154, 102], [157, 112], [150, 118]], '#f472b6', '#fdf2f8');
      drawCrack([[80, 132], [92, 127], [104, 133], [120, 126]], '#f472b6', '#fff');
    },
    drawClasp: (c) => {
      drawClaspWings(c, ['#fff7b2', '#d97706']);
      c.save();
      c.translate(100, 84);
      c.fillStyle = 'rgba(10, 4, 24, 0.72)';
      c.beginPath();
      c.moveTo(1, -16); c.lineTo(16, 1); c.lineTo(1, 18); c.lineTo(-14, 1);
      c.closePath();
      c.fill();
      const bg = c.createLinearGradient(0, -16, 0, 16);
      bg.addColorStop(0, '#fff7b2');
      bg.addColorStop(0.5, '#f5be38');
      bg.addColorStop(1, '#b45309');
      c.fillStyle = bg;
      c.strokeStyle = INK;
      c.lineWidth = 2.8;
      c.beginPath();
      c.moveTo(0, -16); c.lineTo(15, 0); c.lineTo(0, 16); c.lineTo(-15, 0);
      c.closePath();
      c.fill();
      c.stroke();
      const cg = c.createLinearGradient(-8, -8, 8, 8);
      cg.addColorStop(0, '#67e8f9');
      cg.addColorStop(0.5, '#ffffff');
      cg.addColorStop(1, '#f472b6');
      c.fillStyle = cg;
      c.strokeStyle = INK;
      c.lineWidth = 1.9;
      c.beginPath();
      c.moveTo(0, -10); c.lineTo(9.5, 0); c.lineTo(0, 10); c.lineTo(-9.5, 0);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#ffffff';
      drawStarPolygon(c, 0, 0, 5.2, 1.4);
      c.fill();
      c.restore();
    },
  });
}

const BENCH_CRATE_DRAWERS = {
  1: drawBenchCrateTier1,
  2: drawBenchCrateTier2,
  3: drawBenchCrateTier3,
  4: drawBenchCrateTier4,
  5: drawBenchCrateTier5,
  6: drawBenchCrateTier6,
  7: drawBenchCrateTier7,
};

export function getBenchCrateDataUrl(level = 1) {
  const lv = Math.max(1, Math.min(20, Math.floor(level || 1)));
  if (_crateDataUrlCache.has(lv)) return _crateDataUrlCache.get(lv);

  const tier = getCrateVisualTier(lv);
  const sub = Math.max(0, Math.min(4, lv - tier.min));

  // 2x supersampled offscreen canvas (logical coordinate space stays 200x164)
  const c = makeOffscreen(400, 328);
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const drawTier = BENCH_CRATE_DRAWERS[tier.id] || drawBenchCrateTier1;
  drawTier(ctx, sub);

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
