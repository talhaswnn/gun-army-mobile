// ============================================================================
// Gun Army — PixiJS v8 GPU Texture Bakers, Color Parser & Biome VFX Profiles
// All procedural FX/projectile/drop/commander textures are baked once onto
// small offscreen canvases and uploaded to the GPU (zero per-frame allocations).
// ============================================================================

const COLOR_CACHE = new Map();

/**
 * Parse #rgb, #rrggbb, rgb(...), rgba(...) into { hex: 0xRRGGBB, alpha: 0..1 }.
 * Cached for zero per-frame allocations.
 */
export function parseCssColor(str, fallbackHex = 0xffffff, fallbackAlpha = 1) {
  if (typeof str !== 'string' || !str) {
    return { hex: fallbackHex, alpha: fallbackAlpha };
  }
  const cached = COLOR_CACHE.get(str);
  if (cached) return cached;

  let hex = fallbackHex;
  let alpha = fallbackAlpha;
  const s = str.trim();

  if (s[0] === '#') {
    if (s.length === 4) {
      const r = parseInt(s[1] + s[1], 16);
      const g = parseInt(s[2] + s[2], 16);
      const b = parseInt(s[3] + s[3], 16);
      if (Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b)) {
        hex = (r << 16) | (g << 8) | b;
      }
    } else if (s.length >= 7) {
      const parsed = parseInt(s.slice(1, 7), 16);
      if (Number.isFinite(parsed)) hex = parsed;
      if (s.length === 9) {
        const a = parseInt(s.slice(7, 9), 16);
        if (Number.isFinite(a)) alpha = a / 255;
      }
    }
  } else if (s.startsWith('rgba(') || s.startsWith('rgb(')) {
    const inner = s.slice(s.indexOf('(') + 1, s.indexOf(')'));
    const parts = inner.split(',');
    if (parts.length >= 3) {
      const r = Math.max(0, Math.min(255, Math.round(parseFloat(parts[0]) || 0)));
      const g = Math.max(0, Math.min(255, Math.round(parseFloat(parts[1]) || 0)));
      const b = Math.max(0, Math.min(255, Math.round(parseFloat(parts[2]) || 0)));
      hex = (r << 16) | (g << 8) | b;
      if (parts.length >= 4) {
        const a = parseFloat(parts[3]);
        if (Number.isFinite(a)) alpha = Math.max(0, Math.min(1, a));
      }
    }
  }

  const out = { hex, alpha };
  if (COLOR_CACHE.size < 256) COLOR_CACHE.set(str, out);
  return out;
}

export function makeCanvasTexture(PIXI, canvas, resolution = 1) {
  const source = new PIXI.CanvasSource({
    resource: canvas,
    resolution,
  });
  return new PIXI.Texture({ source });
}

function makeOffscreen(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return { canvas: c, ctx: c.getContext('2d') };
}

/**
 * Strip OS emojis from arcade floating texts and return vector icon flags.
 */
export function cleanArcadeText(raw) {
  const str = String(raw ?? '');
  const hasCoin = /🪙/.test(str);
  const hasCore = /🔷/.test(str);
  const text = str
    .replace(/🪙/g, '')
    .replace(/🦴/g, ' KEMİK')
    .replace(/🔷/g, ' ÇEKİRDEK')
    .replace(/🔑/g, ' ANAHTAR')
    .replace(/[🛡⚡🔥💥🎖️]/gu, '')
    .replace(/\uFE0F/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return { text, hasCoin, hasCore };
}

/**
 * Biome-specific atmospheric ambient GPU particle profiles (desert dust, frost
 * glints, rising radioactive spores, magma embers, cosmic stardust).
 */
export const BIOME_AMBIENT_PROFILES = {
  desert: {
    count: 38,
    colors: [0xffe7a8, 0xf3c978, 0xfff5d4],
    vxMin: 12, vxMax: 32,
    vyMin: 4, vyMax: 16,
    sizeMin: 7, sizeMax: 17,
    alphaMin: 0.24, alphaMax: 0.44,
    twinkle: 1.9,
    additive: false,
  },
  crystal: {
    count: 46,
    colors: [0xbef0ff, 0x67e8f9, 0xffffff],
    vxMin: -12, vxMax: 12,
    vyMin: 12, vyMax: 28,
    sizeMin: 6, sizeMax: 15,
    alphaMin: 0.34, alphaMax: 0.66,
    twinkle: 3.6,
    additive: true,
  },
  radioactive: {
    count: 42,
    colors: [0xa3e635, 0x76e043, 0xd9f99d],
    vxMin: -10, vxMax: 12,
    vyMin: -22, vyMax: -8,
    sizeMin: 7, sizeMax: 18,
    alphaMin: 0.30, alphaMax: 0.58,
    twinkle: 2.8,
    additive: true,
  },
  magma: {
    count: 48,
    colors: [0xfb923c, 0xfde047, 0xff5a1f],
    vxMin: -14, vxMax: 16,
    vyMin: -52, vyMax: -20,
    sizeMin: 6, sizeMax: 16,
    alphaMin: 0.38, alphaMax: 0.74,
    twinkle: 5.0,
    additive: true,
  },
  cosmic: {
    count: 50,
    colors: [0xc084fc, 0x67e8f9, 0xf0abfc, 0xffffff],
    vxMin: -8, vxMax: 8,
    vyMin: -14, vyMax: 10,
    sizeMin: 6, sizeMax: 16,
    alphaMin: 0.34, alphaMax: 0.72,
    twinkle: 4.1,
    additive: true,
  },
  bone: {
    count: 42,
    colors: [0x7fffe0, 0xe4dac4, 0x5eead4],
    vxMin: -9, vxMax: 9,
    vyMin: -20, vyMax: -6,
    sizeMin: 5, sizeMax: 13,
    alphaMin: 0.24, alphaMax: 0.56,
    twinkle: 3.0,
    additive: true,
  },
};

function bakeSoftGlow(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 64);
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,0.72)');
  g.addColorStop(0.62, 'rgba(255,255,255,0.22)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return makeCanvasTexture(PIXI, canvas, 1);
}

function bakeSoftShadow(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 64);
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 32);
  g.addColorStop(0, 'rgba(8,10,14,0.92)');
  g.addColorStop(0.55, 'rgba(8,10,14,0.68)');
  g.addColorStop(0.85, 'rgba(8,10,14,0.22)');
  g.addColorStop(1, 'rgba(8,10,14,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return makeCanvasTexture(PIXI, canvas, 1);
}

function bakeSmoke(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 64);
  const lobes = [
    [32, 32, 22, 0.72],
    [22, 28, 16, 0.55],
    [42, 30, 15, 0.52],
    [28, 40, 15, 0.45],
    [39, 39, 13, 0.42],
  ];
  for (const [cx, cy, r, a] of lobes) {
    const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.65, `rgba(255,255,255,${(a * 0.45).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return makeCanvasTexture(PIXI, canvas, 1);
}

function bakeSpark(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 16);
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.65, 'rgba(255,255,255,0.75)');
  g.addColorStop(1, 'rgba(255,255,255,1)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.lineTo(54, 4);
  ctx.lineTo(64, 8);
  ctx.lineTo(54, 12);
  ctx.closePath();
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeMote(PIXI) {
  const { canvas, ctx } = makeOffscreen(48, 48);
  const glow = ctx.createRadialGradient(24, 24, 1, 24, 24, 22);
  glow.addColorStop(0, 'rgba(255,255,255,0.75)');
  glow.addColorStop(0.45, 'rgba(255,255,255,0.22)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 48, 48);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(24, 6);
  ctx.lineTo(31, 24);
  ctx.lineTo(24, 42);
  ctx.lineTo(17, 24);
  ctx.closePath();
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeShockRing(PIXI) {
  const { canvas, ctx } = makeOffscreen(128, 128);
  const cx = 64;
  const cy = 64;
  const halo = ctx.createRadialGradient(cx, cy, 34, cx, cy, 62);
  halo.addColorStop(0, 'rgba(255,255,255,0)');
  halo.addColorStop(0.55, 'rgba(255,255,255,0.18)');
  halo.addColorStop(0.78, 'rgba(255,255,255,0.88)');
  halo.addColorStop(0.90, 'rgba(255,255,255,0.24)');
  halo.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 51, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 36, 0, Math.PI * 2);
  ctx.stroke();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeCrater(PIXI, isT2 = false) {
  const { canvas, ctx } = makeOffscreen(128, 64);
  ctx.save();
  ctx.translate(64, 32);
  ctx.scale(1, 0.48);
  const r = 56;
  const rimGrad = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r);
  rimGrad.addColorStop(0, 'rgba(8, 10, 14, 0.84)');
  rimGrad.addColorStop(0.58, 'rgba(20, 24, 34, 0.58)');
  rimGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = isT2 ? 'rgba(56, 189, 248, 0.52)' : 'rgba(148, 163, 184, 0.38)';
  ctx.lineWidth = 2.6;
  const cracks = 8;
  for (let i = 0; i < cracks; i++) {
    const ang = (Math.PI * 2 * i) / cracks + 0.3;
    const rInner = r * 0.24;
    const rMid = r * (0.58 + ((i * 7) % 3) * 0.08);
    const rOuter = r * 0.96;
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * rInner, Math.sin(ang) * rInner);
    ctx.lineTo(Math.cos(ang + 0.14) * rMid, Math.sin(ang + 0.14) * rMid);
    ctx.lineTo(Math.cos(ang - 0.08) * rOuter, Math.sin(ang - 0.08) * rOuter);
    ctx.stroke();
  }
  ctx.restore();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeSplat(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 48);
  ctx.fillStyle = '#ffffff';
  ctx.translate(32, 24);
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(15, 5, 6.5, 4.2, 0.4, 0, Math.PI * 2);
  ctx.ellipse(-12, -6, 5.2, 3.4, -0.5, 0, Math.PI * 2);
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeMuzzleFlash(PIXI) {
  // White-tinted directional spear flame oriented along +X from origin x=4, y=20
  const { canvas, ctx } = makeOffscreen(64, 40);
  const ox = 4;
  const oy = 20;
  // Soft outer glow
  const glow = ctx.createRadialGradient(ox + 16, oy, 2, ox + 16, oy, 28);
  glow.addColorStop(0, 'rgba(255,255,255,0.65)');
  glow.addColorStop(0.6, 'rgba(255,255,255,0.18)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 40);

  // Outer jagged spear + muzzle-brake side vents
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath();
  ctx.moveTo(ox - 2, oy - 5.5);
  ctx.lineTo(ox + 18, oy - 16);
  ctx.lineTo(ox + 15, oy - 5);
  ctx.lineTo(ox + 56, oy);
  ctx.lineTo(ox + 15, oy + 5);
  ctx.lineTo(ox + 18, oy + 16);
  ctx.lineTo(ox - 2, oy + 5.5);
  ctx.closePath();
  ctx.fill();

  // Bright core
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(ox + 12, oy, 13, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeTracerWake(PIXI) {
  const { canvas, ctx } = makeOffscreen(64, 12);
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,1)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.lineTo(62, 2.5);
  ctx.lineTo(64, 6);
  ctx.lineTo(62, 9.5);
  ctx.closePath();
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeFlameCone(PIXI) {
  const { canvas, ctx } = makeOffscreen(48, 20);
  ctx.fillStyle = 'rgba(249, 115, 22, 0.90)';
  ctx.beginPath();
  ctx.moveTo(44, 4);
  ctx.lineTo(4, 10);
  ctx.lineTo(44, 16);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.moveTo(44, 6.5);
  ctx.lineTo(18, 10);
  ctx.lineTo(44, 13.5);
  ctx.closePath();
  ctx.fill();
  return makeCanvasTexture(PIXI, canvas, 2);
}

function bakeProjectileTextures(PIXI) {
  const tex = {};
  const bake = (w, h, fn) => {
    const { canvas, ctx } = makeOffscreen(w * 2, h * 2);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(w / 2, h / 2);
    fn(ctx);
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  };

  // Buckshot lead & gold slug
  for (const isGold of [false, true]) {
    tex[isGold ? 'slug_buck' : 'buckshot'] = bake(12, 12, (ctx) => {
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
    });
  }

  // RPG-7 warhead body (thruster flame drawn separately for dynamic flicker)
  tex.rocket = bake(28, 16, (ctx) => {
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

    ctx.fillStyle = '#64748b';
    ctx.fillRect(-8.5, -1.4, 7.5, 2.8);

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

    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(6.2, -1.0);
    ctx.lineTo(9.0, 0);
    ctx.lineTo(6.2, 1.0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(0.8, -2.0, 4.2, 0.85);
  });

  // Heavy thermobaric shell
  tex.thermobaric = bake(30, 18, (ctx) => {
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.moveTo(-8.5, -2);
    ctx.lineTo(-10.5, -5.2);
    ctx.lineTo(-5.5, -2.2);
    ctx.moveTo(-8.5, 2);
    ctx.lineTo(-10.5, 5.2);
    ctx.lineTo(-5.5, 2.2);
    ctx.fill();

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

    ctx.fillStyle = '#f97316';
    ctx.fillRect(0.8, -3.1, 2.6, 6.2);
    ctx.fillStyle = '#e879f9';
    ctx.fillRect(1.5, -2.4, 1.2, 4.8);
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.arc(8.0, 0, 1.8, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
  });

  // .50 BMG Sniper AP round + mach shock arc
  tex.sniper = bake(26, 14, (ctx) => {
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(-5, 0, 4.5, -0.75, 0.75);
    ctx.stroke();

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

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-4.0, -1.0, 5.2, 0.65);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-6.0, -1.0, 1.4, 2.0);
  });

  // Superheated Railgun tungsten dart + ionized mach rings
  tex.railgun = bake(44, 16, (ctx) => {
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.62)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-6, 0, 1.5, 4.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(253, 186, 116, 0.36)';
    ctx.beginPath();
    ctx.ellipse(-15, 0, 1.2, 3.0, 0, 0, Math.PI * 2);
    ctx.stroke();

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
  });

  // Starbreaker cosmic crystalline dart
  tex.cosmic = bake(22, 12, (ctx) => {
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
  });

  // Conventional brass & copper jacketed rounds
  for (const kind of ['pistol', 'rifle', 'minigun']) {
    const isPistol = kind === 'pistol';
    const isMinigun = kind === 'minigun';
    const bodyLen = isPistol ? 4.2 : 5.8;
    const tipLen = isPistol ? 3.8 : 5.0;
    const halfH = isPistol ? 1.65 : 1.6;
    tex[kind] = bake(20, 10, (ctx) => {
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.moveTo(-bodyLen - 0.6, -halfH - 0.55);
      ctx.lineTo(0.4, -halfH - 0.55);
      ctx.quadraticCurveTo(tipLen * 0.72, -halfH * 0.65, tipLen + 0.7, 0);
      ctx.quadraticCurveTo(tipLen * 0.72, halfH * 0.65, 0.4, halfH + 0.55);
      ctx.lineTo(-bodyLen - 0.6, halfH + 0.55);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#d4a24c';
      ctx.fillRect(-bodyLen, -halfH, bodyLen + 0.4, halfH * 2);

      ctx.fillStyle = isMinigun ? '#ea580c' : '#d97736';
      ctx.beginPath();
      ctx.moveTo(0.2, -halfH);
      ctx.quadraticCurveTo(tipLen * 0.68, -halfH * 0.58, tipLen, 0);
      ctx.quadraticCurveTo(tipLen * 0.68, halfH * 0.58, 0.2, halfH);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(-bodyLen + 0.6, -halfH + 0.25, bodyLen + tipLen * 0.35, 0.65);

      if (!isPistol) {
        ctx.fillStyle = isMinigun ? '#fb923c' : '#fde047';
        ctx.fillRect(-bodyLen - 0.6, -halfH * 0.68, 1.3, halfH * 1.36);
      }
    });
  }

  return tex;
}

function bakeDropTextures(PIXI) {
  const coin = (() => {
    const { canvas, ctx } = makeOffscreen(40, 40);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(10, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fffbeb';
    ctx.beginPath();
    ctx.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  })();

  const bone = (() => {
    const { canvas, ctx } = makeOffscreen(56, 56);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(14, 14);
    ctx.rotate(-0.45);
    ctx.fillStyle = '#0d0f14';
    ctx.fillRect(-7.5, -3.2, 15, 6.4);
    for (const [kx, ky] of [[-7.5, -2.6], [-7.5, 2.6], [7.5, -2.6], [7.5, 2.6]]) {
      ctx.beginPath();
      ctx.arc(kx, ky, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#faf2dc';
    ctx.fillRect(-6.5, -2, 13, 4);
    for (const [kx, ky] of [[-7, -2.3], [-7, 2.3], [7, -2.3], [7, 2.3]]) {
      ctx.beginPath();
      ctx.arc(kx, ky, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  })();

  const coreFallback = (() => {
    const { canvas, ctx } = makeOffscreen(48, 48);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(12, 12);
    ctx.fillStyle = '#0d0f14';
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
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  })();

  return { coin, bone, coreFallback };
}

function bakePetFxTextures(PIXI) {
  const heart = (() => {
    const { canvas, ctx } = makeOffscreen(36, 36);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(9, 10);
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
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  })();

  const sparkle = (() => {
    const { canvas, ctx } = makeOffscreen(32, 32);
    ctx.save();
    ctx.scale(2, 2);
    ctx.translate(8, 8);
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
    ctx.restore();
    return makeCanvasTexture(PIXI, canvas, 2);
  })();

  return { heart, sparkle };
}

/**
 * Bake all reusable procedural GPU textures once at renderer startup.
 */
function bakeBonePillarTexture(PIXI) {
  const { canvas, ctx } = makeOffscreen(96, 112);
  ctx.save();
  ctx.scale(2, 2);
  ctx.translate(24, 48);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Cracked ossuary base crater with faint teal glow
  ctx.fillStyle = '#1b1f27';
  ctx.strokeStyle = '#0d0f14';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 0, 17, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(127, 255, 224, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawSpike = (xBase, h, w, tilt, shade) => {
    ctx.save();
    ctx.translate(xBase, 1);
    ctx.rotate(tilt);
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.24, -h * 0.55);
    ctx.lineTo(0, -h);
    ctx.lineTo(w * 0.32, -h * 0.48);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fillStyle = shade;
    ctx.fill();
    ctx.strokeStyle = '#0d0f14';
    ctx.lineWidth = 2.3;
    ctx.stroke();

    // Ivory cel highlight edge
    ctx.fillStyle = '#f7f1e3';
    ctx.beginPath();
    ctx.moveTo(-w * 0.3, -1);
    ctx.lineTo(-w * 0.14, -h * 0.58);
    ctx.lineTo(0, -h + 2.5);
    ctx.lineTo(w * 0.04, -1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawSpike(-9.5, 24, 9.5, -0.26, '#c7b89c');
  drawSpike(9.5, 22, 9.2, 0.28, '#bfb094');
  drawSpike(0, 38, 12.5, 0.02, '#e4dac4');

  // Foreground dark rock rim chunks
  ctx.fillStyle = '#333944';
  ctx.strokeStyle = '#0d0f14';
  ctx.lineWidth = 2.0;
  for (const [cx, cy, rx, ry] of [[-12, 2.2, 4.5, 2.5], [11.5, 2.0, 4.8, 2.6], [-2, 3.8, 5.2, 2.4]]) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  return makeCanvasTexture(PIXI, canvas, 2);
}

export function createFxTextureAtlas(PIXI) {
  return {
    white: PIXI.Texture.WHITE,
    softGlow: bakeSoftGlow(PIXI),
    softShadow: bakeSoftShadow(PIXI),
    smoke: bakeSmoke(PIXI),
    spark: bakeSpark(PIXI),
    mote: bakeMote(PIXI),
    shockRing: bakeShockRing(PIXI),
    crater: bakeCrater(PIXI, false),
    craterT2: bakeCrater(PIXI, true),
    splat: bakeSplat(PIXI),
    muzzleFlash: bakeMuzzleFlash(PIXI),
    tracerWake: bakeTracerWake(PIXI),
    flameCone: bakeFlameCone(PIXI),
    projectiles: bakeProjectileTextures(PIXI),
    drops: bakeDropTextures(PIXI),
    petFx: bakePetFxTextures(PIXI),
    bonePillar: bakeBonePillarTexture(PIXI),
  };
}

/**
 * Bake crisp 2x Commander rear 3/4 body sprite matching legacy Arcade Vektör art.
 * Origin sits at logical (24, 28) inside 48x52 logical canvas (so anchor matches feet/torso center).
 */
export function bakeCommanderBodyTexture(PIXI, helmPal, armorPal, bonuses) {
  const w = 48;
  const h = 52;
  const ox = 24;
  const oy = 30;
  const { canvas, ctx } = makeOffscreen(w * 2, h * 2);

  ctx.save();
  ctx.scale(2, 2);
  ctx.translate(ox, oy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Boots
  ctx.strokeStyle = '#0e1116';
  ctx.lineWidth = 2.3;
  ctx.fillStyle = '#6b4c32';
  ctx.beginPath();
  ctx.roundRect(-8.4, 9.8, 6.2, 6.6, 3);
  ctx.roundRect(2.2, 9.8, 6.2, 6.6, 3);
  ctx.fill();
  ctx.stroke();

  // Olive trouser legs
  ctx.fillStyle = armorPal.vestDark;
  ctx.beginPath();
  ctx.roundRect(-8.0, 5.2, 5.6, 6.4, 2.2);
  ctx.roundRect(2.4, 5.2, 5.6, 6.4, 2.2);
  ctx.fill();
  ctx.stroke();

  // Flanking shoulder / arm sleeves
  ctx.fillStyle = armorPal.vestMid;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-14.8, -4.4, 6.6, 10.6, 3.3);
  ctx.roundRect(8.2, -4.4, 6.6, 10.6, 3.3);
  ctx.fill();
  ctx.stroke();

  // Military jacket torso
  const vestGrad = ctx.createLinearGradient(0, -7, 0, 10);
  vestGrad.addColorStop(0, armorPal.vestTop);
  vestGrad.addColorStop(0.6, armorPal.vestMid);
  vestGrad.addColorStop(1, armorPal.vestDark);
  ctx.fillStyle = vestGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-10.4, -5.6, 20.8, 13.8, 4.8);
  ctx.fill();
  ctx.stroke();

  // Backpack
  ctx.fillStyle = armorPal.vestMid;
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.roundRect(-7.6, -2.2, 15.2, 11.4, 3);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = armorPal.vestTop;
  ctx.beginPath();
  ctx.roundRect(-7.6, -2.2, 15.2, 4.4, 2.2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = armorPal.vestDark;
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.roundRect(-5.0, 3.2, 10.0, 4.6, 1.5);
  ctx.fill();
  ctx.stroke();
  if (bonuses.armorSetId === 'crystal') {
    ctx.fillStyle = '#5bf0ff';
    ctx.beginPath();
    ctx.arc(0, 5.5, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (bonuses.armorSetId === 'canyon') {
    ctx.fillStyle = '#f5b82e';
    ctx.fillRect(-3.0, 4.2, 6.0, 2.2);
  } else {
    ctx.fillStyle = armorPal.trim || '#465028';
    ctx.fillRect(-4.4, -1.2, 1.8, 3.0);
    ctx.fillRect(2.6, -1.2, 1.8, 3.0);
  }

  // Sculpted M1 helmet
  const helmGrad = ctx.createLinearGradient(0, -22, 0, -3);
  helmGrad.addColorStop(0, helmPal.helmetTop);
  helmGrad.addColorStop(0.58, helmPal.helmetMid);
  helmGrad.addColorStop(1, helmPal.helmetDark);
  ctx.fillStyle = helmGrad;
  ctx.strokeStyle = '#0e1116';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(-11.0, -7.2);
  ctx.bezierCurveTo(-11.4, -15.8, -7.6, -21.4, 0, -21.4);
  ctx.bezierCurveTo(7.6, -21.4, 11.4, -15.8, 11.0, -7.2);
  ctx.quadraticCurveTo(11.9, -5.2, 9.6, -4.6);
  ctx.quadraticCurveTo(0, -3.2, -9.6, -4.6);
  ctx.quadraticCurveTo(-11.9, -5.2, -11.0, -7.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(14, 17, 22, 0.32)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(-9.4, -6.5);
  ctx.quadraticCurveTo(0, -5.2, 9.4, -6.5);
  ctx.stroke();

  ctx.strokeStyle = helmPal.trim || '#c3cf91';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(-0.6, -11.2, 7.2, -Math.PI * 0.84, -Math.PI * 0.28);
  ctx.stroke();

  if (bonuses.helmetSetId === 'crystal') {
    ctx.fillStyle = '#5bf0ff';
    ctx.strokeStyle = '#0e1116';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, -23.0);
    ctx.lineTo(3.8, -15.2);
    ctx.lineTo(-3.8, -15.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  drawCommanderRankInsignia(ctx, bonuses.rankInfo?.rank || 0, 0);

  ctx.restore();
  return {
    texture: makeCanvasTexture(PIXI, canvas, 2),
    anchorX: ox / w,
    anchorY: oy / h,
  };
}

function drawMiniStar(ctx, cx, cy, outerR, innerR, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.strokeStyle = '#0e1116';
  ctx.lineWidth = 1.3;
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.fill();
}

function drawMiniChevron(ctx, cx, cy, halfW, dropH, fill) {
  ctx.beginPath();
  ctx.moveTo(cx - halfW, cy + dropH);
  ctx.lineTo(cx, cy);
  ctx.lineTo(cx + halfW, cy + dropH);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#0e1116';
  ctx.lineWidth = 3.2;
  ctx.stroke();
  ctx.strokeStyle = fill;
  ctx.lineWidth = 1.65;
  ctx.stroke();
}

/**
 * Draw Commander rank insignia (0..11) on the back of the helmet for both PixiJS & Legacy renderers.
 */
export function drawCommanderRankInsignia(ctx, rank = 0, yOffset = 0) {
  const r = Math.max(0, Math.min(11, Math.floor(rank || 0)));
  if (r <= 0) return;

  const baseY = -11.4 + yOffset;
  ctx.save();

  if (r === 11) {
    // General: gold helmet rim band + 4 bright gold stars
    ctx.strokeStyle = '#0e1116';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-9.5, -6.5 + yOffset);
    ctx.quadraticCurveTo(0, -5.0 + yOffset, 9.5, -6.5 + yOffset);
    ctx.stroke();
    ctx.strokeStyle = '#ffd94a';
    ctx.lineWidth = 1.75;
    ctx.stroke();
  }

  if (r === 1) {
    drawMiniChevron(ctx, 0, baseY - 0.8, 4.0, 2.3, '#e2a856');
  } else if (r === 2) {
    drawMiniChevron(ctx, 0, baseY - 2.3, 4.0, 2.2, '#e2a856');
    drawMiniChevron(ctx, 0, baseY + 0.5, 4.0, 2.2, '#e2a856');
  } else if (r === 3) {
    drawMiniChevron(ctx, 0, baseY - 3.6, 4.0, 2.0, '#e2e8f0');
    drawMiniChevron(ctx, 0, baseY - 1.0, 4.0, 2.0, '#e2e8f0');
    drawMiniChevron(ctx, 0, baseY + 1.6, 4.0, 2.0, '#e2e8f0');
  } else if (r === 4) {
    drawMiniStar(ctx, 0, baseY - 3.1, 2.7, 1.25, '#f1f5f9');
    drawMiniChevron(ctx, 0, baseY - 0.4, 4.0, 2.0, '#e2e8f0');
    drawMiniChevron(ctx, 0, baseY + 2.2, 4.0, 2.0, '#e2e8f0');
  } else if (r === 5) {
    drawMiniStar(ctx, 0, baseY, 3.2, 1.45, '#f1f5f9');
  } else if (r === 6) {
    drawMiniStar(ctx, -2.9, baseY, 2.7, 1.22, '#f1f5f9');
    drawMiniStar(ctx, 2.9, baseY, 2.7, 1.22, '#f1f5f9');
  } else if (r === 7) {
    drawMiniStar(ctx, -4.6, baseY + 0.6, 2.4, 1.08, '#f1f5f9');
    drawMiniStar(ctx, 0, baseY - 0.8, 2.6, 1.18, '#f1f5f9');
    drawMiniStar(ctx, 4.6, baseY + 0.6, 2.4, 1.08, '#f1f5f9');
  } else if (r === 8) {
    drawMiniStar(ctx, 0, baseY, 3.4, 1.55, '#ffd94a');
  } else if (r === 9) {
    drawMiniStar(ctx, -3.1, baseY, 2.85, 1.3, '#ffd94a');
    drawMiniStar(ctx, 3.1, baseY, 2.85, 1.3, '#ffd94a');
  } else if (r === 10) {
    drawMiniStar(ctx, -4.9, baseY + 0.7, 2.55, 1.15, '#ffd94a');
    drawMiniStar(ctx, 0, baseY - 0.9, 2.8, 1.28, '#ffd94a');
    drawMiniStar(ctx, 4.9, baseY + 0.7, 2.55, 1.15, '#ffd94a');
  } else if (r === 11) {
    drawMiniStar(ctx, -6.1, baseY + 0.9, 2.25, 1.02, '#ffe566');
    drawMiniStar(ctx, -2.1, baseY - 0.6, 2.35, 1.06, '#ffe566');
    drawMiniStar(ctx, 2.1, baseY - 0.6, 2.35, 1.06, '#ffe566');
    drawMiniStar(ctx, 6.1, baseY + 0.9, 2.25, 1.02, '#ffe566');
  }

  ctx.restore();
}

/**
 * Bake crisp 2x Commander active rifle sprite pointing +X.
 */
export function bakeCommanderRifleTexture(PIXI, weaponSetId) {
  const isCrystalWep = weaponSetId === 'crystal';
  const isCanyonWep = weaponSetId === 'canyon';
  const w = 36;
  const h = 24;
  const ox = 4;
  const oy = 12;
  const { canvas, ctx } = makeOffscreen(w * 2, h * 2);

  ctx.save();
  ctx.scale(2, 2);
  ctx.translate(ox, oy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.fillStyle = isCrystalWep ? '#3b4f70' : '#4a5360';
  ctx.strokeStyle = '#0e1116';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(2.5, 5.7 - 8.1, 17.5, 4.8, 1.8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isCrystalWep ? '#5bf0ff' : isCanyonWep ? '#f59e0b' : '#2c323b';
  ctx.beginPath();
  ctx.roundRect(19, 6.5 - 8.1, 6.5, 3.2, 1.1);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  return {
    texture: makeCanvasTexture(PIXI, canvas, 2),
    anchorX: ox / w,
    anchorY: oy / h,
    muzzleX: 25.0,
    offsetY: 8.1,
  };
}
