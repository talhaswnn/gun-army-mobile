// ============================================================================
// ARCADE VEKTÖR — CONCEPT-ART ARTICULATED SPRITE RIGS & BIOMECHANICAL GAIT
// Uses high-resolution transparent PNG atlases cut from approved concept art
// with rigid-body torso joint attachment, 3/4 stepping & Boss cape wave
// ============================================================================

export const ARCADE_RIG_IDS = ['walker', 'runner', 'armored', 'boss', 'boss_t2', 'boss_bio', 'boss_magma', 'boss_cosmic', 'boss_bone'];

export const ARCADE_RIG_SPECS = {
  walker: {
    aspect: 0.5953,
    bodyCenterY: -0.6872,
    atlasW: 280,
    atlasH: 149,
    torso: { wFrac: 0.7519, hFrac: 0.6295, px: 0.4816, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 100, sh: 141 },
    arm_l: { wFrac: 0.3008, hFrac: 0.3616, px: 0.7442, py: 0.1856, ax: -0.2857, ay: 0.0796, sx: 108, sy: 4, sw: 40, sh: 81 },
    arm_r: { wFrac: 0.2932, hFrac: 0.317, px: 0.125, py: 0.2826, ax: 0.2442, ay: 0.07, sx: 152, sy: 4, sw: 39, sh: 71 },
    leg_l: { wFrac: 0.2632, hFrac: 0.4286, px: 0.4696, py: 0.164, ax: -0.1382, ay: 0.3333, sx: 195, sy: 4, sw: 35, sh: 96, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.3158, hFrac: 0.308, px: 0.4559, py: 0.2277, ax: 0.1336, ay: 0.3333, sx: 234, sy: 4, sw: 42, sh: 69, soleGapFrac: 0.1193 },
  },
  runner: {
    aspect: 0.7641,
    bodyCenterY: -0.6852,
    atlasW: 297,
    atlasH: 148,
    torso: { wFrac: 0.5476, hFrac: 0.6364, px: 0.5672, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 92, sh: 140 },
    arm_l: { wFrac: 0.2381, hFrac: 0.4364, px: 0.7521, py: 0.0681, ax: -0.274, ay: 0.0242, sx: 100, sy: 4, sw: 40, sh: 96 },
    arm_r: { wFrac: 0.369, hFrac: 0.3364, px: 0.0447, py: 0.2047, ax: 0.2045, ay: -0.0227, sx: 144, sy: 4, sw: 62, sh: 74 },
    leg_l: { wFrac: 0.25, hFrac: 0.4318, px: 0.4628, py: 0.1818, ax: -0.1022, ay: 0.3367, sx: 210, sy: 4, sw: 42, sh: 95, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2202, hFrac: 0.2682, px: 0.367, py: 0.2807, ax: 0.1022, ay: 0.3336, sx: 256, sy: 4, sw: 37, sh: 59, soleGapFrac: 0.1625 },
  },
  armored: {
    aspect: 0.7721,
    bodyCenterY: -0.6866,
    atlasW: 341,
    atlasH: 162,
    torso: { wFrac: 0.5585, hFrac: 0.6311, px: 0.4986, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 105, sh: 154 },
    arm_l: { wFrac: 0.3191, hFrac: 0.582, px: 0.7109, py: 0.2371, ax: -0.2771, ay: -0.0587, sx: 113, sy: 4, sw: 60, sh: 142 },
    arm_r: { wFrac: 0.3191, hFrac: 0.582, px: 0.2857, py: 0.2371, ax: 0.2771, ay: -0.0587, sx: 177, sy: 4, sw: 60, sh: 142 },
    leg_l: { wFrac: 0.2447, hFrac: 0.418, px: 0.472, py: 0.1816, ax: -0.1235, ay: 0.3483, sx: 241, sy: 4, sw: 46, sh: 102, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2447, hFrac: 0.3402, px: 0.5217, py: 0.2234, ax: 0.1235, ay: 0.3483, sx: 291, sy: 4, sw: 46, sh: 83, soleGapFrac: 0.0779 },
  },
  boss: {
    aspect: 0.8405,
    bodyCenterY: -0.6543,
    atlasW: 569,
    atlasH: 217,
    torso: { wFrac: 0.4943, hFrac: 0.6742, px: 0.4766, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 129, sh: 209 },
    arm_l: { wFrac: 0.2912, hFrac: 0.629, px: 0.7725, py: 0.2314, ax: -0.222, ay: -0.072, sx: 137, sy: 4, sw: 76, sh: 195 },
    arm_r: { wFrac: 0.364, hFrac: 0.6548, px: 0.1695, py: 0.2282, ax: 0.236, ay: -0.072, sx: 217, sy: 4, sw: 95, sh: 203 },
    leg_l: { wFrac: 0.2261, hFrac: 0.3677, px: 0.4726, py: 0.2183, ax: -0.0833, ay: 0.369, sx: 316, sy: 4, sw: 59, sh: 114, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2184, hFrac: 0.2677, px: 0.3759, py: 0.2802, ax: 0.0941, ay: 0.3625, sx: 379, sy: 4, sw: 57, sh: 83, soleGapFrac: 0.1012 },
    cape:  { wFrac: 0.4789, hFrac: 0.3742, px: 0.3045, py: 0.6007, ax: 0.3827, ay: -0.1239, sx: 440, sy: 4, sw: 125, sh: 116 },
  },
  boss_t2: {
    aspect: 0.9258,
    bodyCenterY: -0.6811,
    atlasW: 499,
    atlasH: 243,
    torso: { wFrac: 0.4503, hFrac: 0.6442, px: 0.5013, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 136, sh: 210 },
    arm_l: { wFrac: 0.351, hFrac: 0.7209, px: 0.8235, py: 0.2687, ax: -0.209, ay: -0.0534, sx: 144, sy: 4, sw: 106, sh: 235 },
    arm_r: { wFrac: 0.3543, hFrac: 0.7209, px: 0.1581, py: 0.2625, ax: 0.209, ay: -0.0534, sx: 254, sy: 4, sw: 107, sh: 235 },
    leg_l: { wFrac: 0.2086, hFrac: 0.411, px: 0.5146, py: 0.1918, ax: -0.0996, ay: 0.3515, sx: 365, sy: 4, sw: 63, sh: 134, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2086, hFrac: 0.3497, px: 0.4444, py: 0.2283, ax: 0.0875, ay: 0.3515, sx: 432, sy: 4, sw: 63, sh: 114, soleGapFrac: 0.0619 },
  },
  boss_bio: {
    aspect: 0.9367,
    bodyCenterY: -0.692,
    atlasW: 386,
    atlasH: 152,
    torso: { wFrac: 0.4495, hFrac: 0.614, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 96, sh: 140 },
    arm_l: { wFrac: 0.3465, hFrac: 0.6316, px: 0.78, py: 0.24, ax: -0.2301, ay: -0.0193, sx: 104, sy: 4, sw: 74, sh: 144 },
    arm_r: { wFrac: 0.3465, hFrac: 0.6316, px: 0.22, py: 0.24, ax: 0.2299, ay: -0.0193, sx: 182, sy: 4, sw: 74, sh: 144 },
    leg_l: { wFrac: 0.2903, hFrac: 0.4474, px: 0.5, py: 0.19, ax: -0.1321, ay: 0.3297, soleGapFrac: 0.0, sx: 260, sy: 4, sw: 62, sh: 102 },
    leg_r: { wFrac: 0.2622, hFrac: 0.4474, px: 0.5, py: 0.19, ax: 0.1197, ay: 0.3297, soleGapFrac: 0.0, sx: 326, sy: 4, sw: 56, sh: 102 },
  },
  boss_magma: {
    aspect: 0.9802,
    bodyCenterY: -0.6736,
    atlasW: 401,
    atlasH: 158,
    torso: { wFrac: 0.4347, hFrac: 0.6522, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 98, sh: 150 },
    arm_l: { wFrac: 0.3726, hFrac: 0.5565, px: 0.78, py: 0.24, ax: -0.2096, ay: -0.0439, sx: 106, sy: 4, sw: 84, sh: 128 },
    arm_r: { wFrac: 0.3726, hFrac: 0.5565, px: 0.22, py: 0.24, ax: 0.2102, ay: -0.0439, sx: 194, sy: 4, sw: 84, sh: 128 },
    leg_l: { wFrac: 0.2573, hFrac: 0.413, px: 0.5, py: 0.19, ax: -0.1159, ay: 0.3414, soleGapFrac: 0.0, sx: 282, sy: 4, sw: 58, sh: 95 },
    leg_r: { wFrac: 0.2351, hFrac: 0.4087, px: 0.5, py: 0.19, ax: 0.1063, ay: 0.341, soleGapFrac: 0.0022, sx: 344, sy: 4, sw: 53, sh: 94 },
  },
  boss_cosmic: {
    aspect: 0.811,
    bodyCenterY: -0.6822,
    atlasW: 332,
    atlasH: 158,
    torso: { wFrac: 0.4232, hFrac: 0.6356, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 81, sh: 150 },
    arm_l: { wFrac: 0.3553, hFrac: 0.4237, px: 0.78, py: 0.24, ax: -0.2238, ay: -0.0174, sx: 89, sy: 4, sw: 68, sh: 100 },
    arm_r: { wFrac: 0.3553, hFrac: 0.4237, px: 0.22, py: 0.24, ax: 0.2235, ay: -0.0174, sx: 161, sy: 4, sw: 68, sh: 100 },
    leg_l: { wFrac: 0.2456, hFrac: 0.4237, px: 0.5, py: 0.19, ax: -0.1087, ay: 0.3383, soleGapFrac: 0.0, sx: 233, sy: 4, sw: 47, sh: 100 },
    leg_r: { wFrac: 0.2299, hFrac: 0.4237, px: 0.5, py: 0.19, ax: 0.1016, ay: 0.3383, soleGapFrac: 0.0, sx: 284, sy: 4, sw: 44, sh: 100 },
  },
  boss_bone: {
    aspect: 0.9765,
    bodyCenterY: -0.6124,
    atlasW: 320,
    atlasH: 158,
    torso: { wFrac: 0.433, hFrac: 0.7752, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 4, sy: 4, sw: 82, sh: 150 },
    arm_l: { wFrac: 0.3553, hFrac: 0.5914, px: 0.78, py: 0.26, ax: -0.2231, ay: -0.1187, sx: 90, sy: 4, sw: 67, sh: 114 },
    arm_r: { wFrac: 0.3542, hFrac: 0.5914, px: 0.22, py: 0.26, ax: 0.2235, ay: -0.1187, sx: 161, sy: 4, sw: 67, sh: 114 },
    leg_l: { wFrac: 0.2101, hFrac: 0.3846, px: 0.5, py: 0.16, ax: -0.1751, ay: 0.2893, soleGapFrac: 0.0, sx: 232, sy: 4, sw: 40, sh: 74 },
    leg_r: { wFrac: 0.2101, hFrac: 0.3846, px: 0.5, py: 0.16, ax: 0.1751, ay: 0.2893, soleGapFrac: 0.0, sx: 276, sy: 4, sw: 40, sh: 74 },
  },
};

// Character-tuned 3/4 perspective gait profiles (all sockets strictly locked to torso!)
export const ARCADE_GAIT_PROFILES = {
  walker: {
    dwell: 1.35,
    limp: 0.28,
    limpLean: 0.042,
    lift: 0.042,
    strideY: 0.020,
    strideDepthScale: 0.08,
    kneeBendShrink: 0.15,
    legRot: 0.14,
    outwardFlare: 0.05,
    armRot: 0.17,
    armReach: 0.015,
    armScale: 0.065,
    bounce: 0.036,
    plantSquash: 0.032,
    swayX: 0.040,
    roll: 0.082,
  },
  runner: {
    dwell: 1.08,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.056,
    strideY: 0.024,
    strideDepthScale: 0.12,
    kneeBendShrink: 0.19,
    legRot: 0.19,
    outwardFlare: 0.075,
    armRot: 0.25,
    armReach: 0.020,
    armScale: 0.085,
    bounce: 0.058,
    plantSquash: 0.052,
    swayX: 0.028,
    roll: 0.078,
  },
  armored: {
    dwell: 1.85,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.032,
    strideY: 0.016,
    strideDepthScale: 0.06,
    kneeBendShrink: 0.11,
    legRot: 0.10,
    outwardFlare: 0.03,
    armRot: 0.11,
    armReach: 0.012,
    armScale: 0.04,
    bounce: 0.026,
    plantSquash: 0.036,
    swayX: 0.032,
    roll: 0.046,
  },
  boss: {
    dwell: 1.90,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.040,
    strideY: 0.018,
    strideDepthScale: 0.075,
    kneeBendShrink: 0.13,
    legRot: 0.12,
    outwardFlare: 0.035,
    armRot: 0.15,
    armReach: 0.014,
    armScale: 0.05,
    bounce: 0.034,
    plantSquash: 0.042,
    swayX: 0.030,
    roll: 0.050,
  },
  boss_t2: {
    dwell: 2.0,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.038,
    strideY: 0.018,
    strideDepthScale: 0.07,
    kneeBendShrink: 0.12,
    legRot: 0.11,
    outwardFlare: 0.03,
    armRot: 0.14,
    armReach: 0.014,
    armScale: 0.045,
    bounce: 0.030,
    plantSquash: 0.040,
    swayX: 0.028,
    roll: 0.044,
  },
  boss_bio: {
    dwell: 1.75,
    limp: 0.14,
    limpLean: 0.024,
    lift: 0.042,
    strideY: 0.020,
    strideDepthScale: 0.08,
    kneeBendShrink: 0.13,
    legRot: 0.125,
    outwardFlare: 0.035,
    armRot: 0.16,
    armReach: 0.016,
    armScale: 0.052,
    bounce: 0.034,
    plantSquash: 0.042,
    swayX: 0.034,
    roll: 0.056,
  },
  boss_magma: {
    dwell: 2.18,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.034,
    strideY: 0.016,
    strideDepthScale: 0.065,
    kneeBendShrink: 0.10,
    legRot: 0.10,
    outwardFlare: 0.028,
    armRot: 0.12,
    armReach: 0.012,
    armScale: 0.038,
    bounce: 0.028,
    plantSquash: 0.048,
    swayX: 0.026,
    roll: 0.040,
  },
  boss_cosmic: {
    dwell: 1.55,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.046,
    strideY: 0.022,
    strideDepthScale: 0.08,
    kneeBendShrink: 0.14,
    legRot: 0.13,
    outwardFlare: 0.04,
    armRot: 0.16,
    armReach: 0.016,
    armScale: 0.055,
    bounce: 0.024,
    plantSquash: 0.028,
    swayX: 0.022,
    roll: 0.036,
  },
  boss_bone: {
    dwell: 2.1,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.036,
    strideY: 0.017,
    strideDepthScale: 0.068,
    kneeBendShrink: 0.11,
    legRot: 0.105,
    outwardFlare: 0.03,
    armRot: 0.13,
    armReach: 0.014,
    armScale: 0.042,
    bounce: 0.028,
    plantSquash: 0.046,
    swayX: 0.026,
    roll: 0.042,
  },
};

function computeArcadeBounce(e, drawH) {
  if (e.isEntering) return 0;
  const gait = ARCADE_GAIT_PROFILES[e.rigId || e.typeId] || ARCADE_GAIT_PROFILES.walker;
  const stunFrac = e.landingStun > 0 ? Math.min(1, e.landingStun / 0.28) : 0;
  if (stunFrac > 0) return stunFrac * 0.055 * drawH;
  const p = e.walkPhase ?? e.wobble ?? 0;
  const blend = e.walkBlend ?? 1;
  // Center of mass dips to 0 on extended foot-plant (p=0.5pi, 1.5pi) and rises smoothly at passing mid-stride (0, pi)
  const plantImpulse = Math.pow(Math.abs(Math.cos(p)), 1.35);
  return -plantImpulse * gait.bounce * drawH * blend;
}

export function getArcadeEnemyHopY(e, drawH = null) {
  const estH = drawH || (e.isBoss ? ((e.bossTier || 1) >= 2 ? 128 : 114) : 44);
  return computeArcadeBounce(e, estH);
}

const ENEMY_GLOW_CACHE = new Map();

function _getEnemyGlowCanvas(key, c0, c1) {
  let c = ENEMY_GLOW_CACHE.get(key);
  if (c) return c;
  if (typeof document === 'undefined') return null;
  c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const gctx = c.getContext('2d');
  if (!gctx) return null;
  const g = gctx.createRadialGradient(32, 32, 2, 32, 32, 32);
  g.addColorStop(0, c0);
  g.addColorStop(1, c1);
  gctx.fillStyle = g;
  gctx.fillRect(0, 0, 64, 64);
  ENEMY_GLOW_CACHE.set(key, c);
  return c;
}

function drawAtlasPart(ctx, atlasImg, part, dx, dy, w, h, rot = 0, scaleX = 1, scaleY = 1) {
  ctx.save();
  ctx.translate(dx, dy);
  if (rot !== 0) ctx.rotate(rot);
  if (scaleX !== 1 || scaleY !== 1) ctx.scale(scaleX, scaleY);
  ctx.drawImage(
    atlasImg,
    part.sx,
    part.sy,
    part.sw,
    part.sh,
    -w * part.px,
    -h * part.py,
    w,
    h
  );
  ctx.restore();
}

/**
 * Compute articulated Arcade Vektör enemy / Boss rigid-body pose shared by
 * both the PixiJS WebGL renderer and the legacy Canvas2D fallback renderer.
 */
export function computeArcadeEnemyPose(e, bw, bh, depthScale, anchorY, time, isAirborne = false) {
  const rigKey = e.rigId || e.typeId;
  const sp = ARCADE_RIG_SPECS[rigKey] || ARCADE_RIG_SPECS.walker;
  const gait = ARCADE_GAIT_PROFILES[rigKey] || ARCADE_GAIT_PROFILES.walker;

  const p = e.walkPhase ?? e.wobble ?? 0;
  const blend = isAirborne ? 0 : (e.walkBlend ?? 1);
  const pL = p;
  const pR = p + Math.PI;

  const rawL = Math.sin(pL) + gait.limp * Math.sin(pL * 2);
  const rawR = Math.sin(pR) + gait.limp * Math.sin(pR * 2);
  const strideL = Math.tanh(rawL * gait.dwell) * blend;
  const strideR = Math.tanh(rawR * gait.dwell) * blend;

  const liftNormL = Math.pow(Math.max(0, Math.cos(pL)), 1.25) * blend;
  const liftNormR = Math.pow(Math.max(0, Math.cos(pR)), 1.25) * blend;
  const liftL = liftNormL * gait.lift * bh;
  const liftR = liftNormR * gait.lift * bh;

  const stunFrac = e.landingStun > 0 ? Math.min(1, e.landingStun / 0.28) : 0;
  const bounceY = isAirborne ? 0 : computeArcadeBounce(e, bh);
  const swayX = isAirborne ? 0 : Math.sin(p) * gait.swayX * bw * blend;
  const torsoRoll = isAirborne
    ? 0
    : Math.sin(p) * gait.roll * blend + gait.limpLean * blend + (e.hitRecoil || 0);

  const plantFrac = isAirborne ? 0 : Math.pow(Math.abs(Math.sin(p)), 2.2) * blend;
  const squash = (e.hitSquash || 0) * (e.isBoss ? 0.13 : 0.15)
    + stunFrac * 0.11
    + plantFrac * gait.plantSquash * 0.65;
  const bodySx = 1 + squash;
  const bodySy = Math.max(0.81, 1 - squash * 0.78);

  const squashDropY = (1 - bodySy) * Math.max(0.28, sp.leg_l.ay) * bh * 0.85;
  const bodyCx = e.x + swayX;
  const bodyCy = anchorY + bounceY + (e.hitKnockY || 0) + sp.bodyCenterY * bh + squashDropY;
  const cosR = Math.cos(torsoRoll);
  const sinR = Math.sin(torsoRoll);

  // Transform a local torso socket point rigidly with torsoRoll + squash/stretch
  const getSocketPos = (part) => {
    const rx = part.ax * bw * bodySx;
    const ry = part.ay * bh * bodySy;
    return {
      x: bodyCx + rx * cosR - ry * sinR,
      y: bodyCy + rx * sinR + ry * cosR,
    };
  };

  // Precompute both leg poses so grounded shadows align pixel-accurately under actual boot soles
  const computeLegPose = (part, strd, liftPx, liftNorm, sideSign) => {
    const j = getSocketPos(part);
    const soleDrop = isAirborne
      ? 0
      : (part.soleGapFrac || 0) * Math.max(0, 0.08 + strd * 0.10) * bh * blend;
    const soleStretch = isAirborne
      ? 0
      : (part.soleGapFrac || 0) * Math.max(0, 0.42 + strd * 0.65) * blend;
    const lx = j.x;
    const plantedLy = j.y + soleDrop + (isAirborne ? -0.025 * bh : strd * gait.strideY * bh);
    const ly = plantedLy - liftPx;
    const rot = isAirborne
      ? sideSign * -0.14
      : -strd * gait.legRot + sideSign * liftNorm * gait.outwardFlare + torsoRoll * 0.25;
    const plantedLenScale = isAirborne
      ? 0.88
      : 1 + soleStretch + strd * gait.strideDepthScale;
    const lenScale = isAirborne
      ? 0.88
      : plantedLenScale - liftNorm * gait.kneeBendShrink;
    const plantedSoleRelY = part.hFrac * bh * (1 - part.py) * (bodySy * plantedLenScale) * Math.cos(rot);
    const soleRelY = part.hFrac * bh * (1 - part.py) * (bodySy * lenScale) * Math.cos(rot);
    const bootCx = lx + (0.5 - part.px) * part.wFrac * bw * bodySx - Math.sin(rot) * soleRelY * 0.48;
    const plantedSoleY = plantedLy + plantedSoleRelY;
    return {
      part,
      x: lx,
      y: ly,
      lx,
      ly,
      w: part.wFrac * bw,
      h: part.hFrac * bh,
      rot,
      lenScale,
      scaleX: bodySx,
      scaleY: bodySy * lenScale,
      bootCx,
      plantedSoleY,
      strd,
      liftNorm,
    };
  };

  const legPoseL = computeLegPose(sp.leg_l, strideL, liftL, liftNormL, -1);
  const legPoseR = computeLegPose(sp.leg_r, strideR, liftR, liftNormR, 1);

  const buildShadow = (pose) => {
    const airShrink = Math.max(0.54, 1 - pose.liftNorm * 0.36);
    return {
      x: pose.bootCx,
      y: pose.plantedSoleY - 1.2 * depthScale,
      rx: (e.isBoss ? 11.4 : 5.1) * depthScale * airShrink,
      ry: (e.isBoss ? 4.3 : 2.1) * depthScale * airShrink,
      alpha: 0.44 * airShrink,
    };
  };

  let capePose = null;
  if (sp.cape) {
    const cp = sp.cape;
    const j = getSocketPos(cp);
    const waveRot = isAirborne
      ? -0.22
      : Math.sin(time * 4.4 + p * 0.65) * 0.095 - Math.cos(p) * 0.03 * blend + torsoRoll * 0.65;
    const waveScaleX = isAirborne ? 1.06 : 1 + Math.sin(time * 5.2 + 0.7) * 0.055;
    capePose = {
      part: cp,
      x: j.x,
      y: j.y,
      w: cp.wFrac * bw,
      h: cp.hFrac * bh,
      rot: waveRot,
      scaleX: bodySx * waveScaleX,
      scaleY: bodySy,
    };
  }

  const buildArmPose = (part, oppStride, sideSign) => {
    const j = getSocketPos(part);
    const reach = isAirborne ? -0.02 * bh : oppStride * gait.armReach * bh;
    const rot = isAirborne
      ? sideSign * -0.24
      : sideSign * oppStride * gait.armRot + torsoRoll;
    const stretchY = isAirborne ? 0.94 : 1 + oppStride * gait.armScale;
    return {
      part,
      x: j.x,
      y: j.y + reach,
      w: part.wFrac * bw,
      h: part.hFrac * bh,
      rot,
      scaleX: bodySx,
      scaleY: bodySy * stretchY,
    };
  };

  const torsoPose = {
    part: sp.torso,
    x: bodyCx,
    y: bodyCy,
    w: sp.torso.wFrac * bw,
    h: sp.torso.hFrac * bh,
    rot: torsoRoll,
    scaleX: bodySx,
    scaleY: bodySy,
  };

  return {
    rigKey,
    spec: sp,
    strideL,
    strideR,
    legFirst: strideL <= strideR ? 'L' : 'R',
    bodyCx,
    bodyCy,
    torsoRoll,
    bodySx,
    bodySy,
    torsoPose,
    legPoseL,
    legPoseR,
    armPoseL: buildArmPose(sp.arm_l, strideR, -1),
    armPoseR: buildArmPose(sp.arm_r, strideL, 1),
    capePose,
    footShadowL: isAirborne ? null : buildShadow(legPoseL),
    footShadowR: isAirborne ? null : buildShadow(legPoseR),
  };
}

/**
 * Draw an articulated Arcade Vektör enemy or Boss from its high-res transparent rig atlas.
 */
export function drawArcadeEnemy(ctx, atlasImg, e, bw, bh, depthScale, anchorY, time, isAirborne = false) {
  if (!atlasImg || !atlasImg.complete || atlasImg.naturalWidth === 0) {
    ctx.fillStyle = e.color || '#4ade80';
    ctx.strokeStyle = '#0e1116';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(e.x, anchorY - bh * 0.45, bw * 0.34, bh * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    return;
  }

  const pose = computeArcadeEnemyPose(e, bw, bh, depthScale, anchorY, time, isAirborne);
  const { spec: sp, bodyCx, bodyCy, torsoRoll, bodySx, bodySy } = pose;

  // Individual grounded foot contact shadows hugging actual boot soles
  if (!isAirborne) {
    const drawFootShadow = (sh) => {
      if (!sh) return;
      ctx.fillStyle = `rgba(6, 8, 12, ${sh.alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(sh.x, sh.y, sh.rx, sh.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawFootShadow(pose.footShadowL);
    drawFootShadow(pose.footShadowR);
  }

  const drawPartPose = (pp) => {
    drawAtlasPart(ctx, atlasImg, pp.part, pp.x, pp.y, pp.w, pp.h, pp.rot, pp.scaleX, pp.scaleY);
  };

  // 0. Independent fluttering tattered cape behind Boss T1 torso & right arm
  if (pose.capePose) drawPartPose(pose.capePose);

  // 1. Legs locked tightly to hip sockets with exact precomputed poses
  if (pose.legFirst === 'L') {
    drawPartPose(pose.legPoseL);
    drawPartPose(pose.legPoseR);
  } else {
    drawPartPose(pose.legPoseR);
    drawPartPose(pose.legPoseL);
  }

  // 2. Torso + Head
  drawPartPose(pose.torsoPose);

  // 3. Arms strictly welded to rotating torso shoulder sockets in contra-lateral opposition
  drawPartPose(pose.armPoseL);
  drawPartPose(pose.armPoseR);

  // Boss chest reactor / core energy pulse keyed by boss archetype (cached glow sprite — 0 per-frame gradients)
  if (e.isBoss && (e.bossTier || 1) >= 2) {
    const chestGlowMeta = e.typeId === 'boss_bio'
      ? { key: 'bio_reactor', inner: 'rgba(155, 255, 90, 0.90)', outer: 'rgba(118, 224, 67, 0)', oy: 0.03 }
      : e.typeId === 'boss_magma'
        ? { key: 'magma_reactor', inner: 'rgba(255, 165, 50, 0.95)', outer: 'rgba(249, 115, 22, 0)', oy: 0.04 }
        : e.typeId === 'boss_cosmic'
          ? { key: 'cosmic_reactor', inner: 'rgba(216, 132, 252, 0.92)', outer: 'rgba(168, 85, 247, 0)', oy: 0.02 }
          : e.typeId === 'boss_bone'
            ? { key: 'bone_reactor', inner: 'rgba(127, 255, 224, 0.92)', outer: 'rgba(94, 234, 212, 0)', oy: 0.05 }
            : { key: 't2_reactor', inner: 'rgba(140, 248, 255, 0.9)', outer: 'rgba(34, 211, 238, 0)', oy: 0.04 };
    const pulse = 0.5 + 0.5 * Math.sin(time * 4.8);
    const glow = _getEnemyGlowCanvas(chestGlowMeta.key, chestGlowMeta.inner, chestGlowMeta.outer);
    if (glow) {
      const r = bw * 0.18;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.25 + pulse * 0.18;
      ctx.drawImage(glow, bodyCx - r, bodyCy + chestGlowMeta.oy * bh - r, r * 2, r * 2);
      ctx.restore();
    }
  }

  // Crisp frost glow sheen when chilled by Ice attachment (cached glow sprite)
  if (e.slowTimer > 0) {
    const frost = _getEnemyGlowCanvas('frost_sheen', 'rgba(125, 211, 252, 0.85)', 'rgba(56, 189, 248, 0)');
    if (frost) {
      const rx = bw * 0.46;
      const ry = bh * 0.48;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.24;
      ctx.drawImage(frost, bodyCx - rx, bodyCy - ry, rx * 2, ry * 2);
      ctx.restore();
    }
  }

  // Lightweight torso-only additive impact flash (cuts hit-flash drawImage count nearly in half)
  if (e.hitFlash > 0.14) {
    const tr = sp.torso;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.52, (e.hitFlash - 0.10) * 1.25);
    drawAtlasPart(ctx, atlasImg, tr, bodyCx, bodyCy, tr.wFrac * bw, tr.hFrac * bh, torsoRoll, bodySx, bodySy);
    ctx.restore();
  }
}
