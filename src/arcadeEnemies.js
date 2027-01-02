// ============================================================================
// ARCADE VEKTÖR — CONCEPT-ART ARTICULATED SPRITE RIGS & BIOMECHANICAL GAIT
// Uses high-resolution transparent PNG atlases cut from approved concept art
// with rigid-body torso joint attachment, 3/4 stepping & Boss cape wave
// ============================================================================

export const ARCADE_RIG_IDS = ['walker', 'runner', 'armored', 'acid_spitter', 'banner_bearer', 'swarm_pod', 'boss', 'boss_t2', 'boss_bio', 'boss_magma', 'boss_cosmic', 'boss_bone'];

export const ARCADE_RIG_SPECS = {
  walker: {
    aspect: 0.6882,
    bodyCenterY: -0.5296,
    atlasW: 324,
    atlasH: 92,
    head: { wFrac: 0.5234, hFrac: 0.3871, px: 0.4925, py: 0.8912, ax: -0.0039, ay: -0.1254, sx: 4, sy: 4, sw: 67, sh: 72 },
    torso: { wFrac: 0.4609, hFrac: 0.3387, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 75, sy: 4, sw: 59, sh: 63 },
    arm_l: { wFrac: 0.3203, hFrac: 0.4516, px: 0.8898, py: 0.1271, ax: -0.2189, ay: -0.0904, sx: 138, sy: 4, sw: 41, sh: 84 },
    arm_r: { wFrac: 0.3125, hFrac: 0.4516, px: 0.088, py: 0.1271, ax: 0.2111, ay: -0.0904, sx: 183, sy: 4, sw: 40, sh: 84 },
    leg_l: { wFrac: 0.3516, hFrac: 0.414, px: 0.608, py: 0.0942, ax: -0.1339, ay: 0.1546, sx: 227, sy: 4, sw: 45, sh: 77, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.3438, hFrac: 0.414, px: 0.3782, py: 0.0942, ax: 0.1261, ay: 0.1546, sx: 276, sy: 4, sw: 44, sh: 77, soleGapFrac: 0.0 },
  },
  runner: {
    aspect: 0.7097,
    bodyCenterY: -0.5887,
    atlasW: 350,
    atlasH: 96,
    head: { wFrac: 0.4924, hFrac: 0.3387, px: 0.4923, py: 0.871, ax: -0.0038, ay: -0.1163, sx: 4, sy: 4, sw: 65, sh: 63 },
    torso: { wFrac: 0.447, hFrac: 0.3387, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 73, sy: 4, sw: 59, sh: 63 },
    arm_l: { wFrac: 0.3409, hFrac: 0.4731, px: 0.8653, py: 0.1317, ax: -0.2088, ay: -0.0963, sx: 136, sy: 4, sw: 45, sh: 88 },
    arm_r: { wFrac: 0.3333, hFrac: 0.4731, px: 0.115, py: 0.1317, ax: 0.2012, ay: -0.0963, sx: 185, sy: 4, sw: 44, sh: 88 },
    leg_l: { wFrac: 0.4167, hFrac: 0.4677, px: 0.6698, py: 0.0914, ax: -0.1338, ay: 0.1637, sx: 233, sy: 4, sw: 55, sh: 87, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.4091, hFrac: 0.4677, px: 0.3178, py: 0.0914, ax: 0.1262, ay: 0.1637, sx: 292, sy: 4, sw: 54, sh: 87, soleGapFrac: 0.0 },
  },
  armored: {
    aspect: 0.7784,
    bodyCenterY: -0.5567,
    atlasW: 379,
    atlasH: 120,
    head: { wFrac: 0.5298, hFrac: 0.3557, px: 0.4938, py: 0.8857, ax: -0.0033, ay: -0.1283, sx: 4, sy: 4, sw: 80, sh: 69 },
    torso: { wFrac: 0.5033, hFrac: 0.4433, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 88, sy: 4, sw: 76, sh: 86 },
    arm_l: { wFrac: 0.3046, hFrac: 0.5773, px: 0.8042, py: 0.2775, ax: -0.2583, ay: -0.1233, sx: 168, sy: 4, sw: 46, sh: 112 },
    arm_r: { wFrac: 0.298, hFrac: 0.5773, px: 0.1779, py: 0.2775, ax: 0.2517, ay: -0.1233, sx: 218, sy: 4, sw: 45, sh: 112 },
    leg_l: { wFrac: 0.351, hFrac: 0.3969, px: 0.5728, py: 0.093, ax: -0.1433, ay: 0.1967, sx: 267, sy: 4, sw: 53, sh: 77, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.3377, hFrac: 0.3969, px: 0.4047, py: 0.093, ax: 0.1367, ay: 0.1967, sx: 324, sy: 4, sw: 51, sh: 77, soleGapFrac: 0.0 },
  },
  acid_spitter: {
    aspect: 0.7527,
    bodyCenterY: -0.5296,
    atlasW: 327,
    atlasH: 127,
    head: { wFrac: 0.5214, hFrac: 0.4194, px: 0.4932, py: 0.8465, ax: -0.0036, ay: -0.1154, sx: 4, sy: 4, sw: 73, sh: 78 },
    torso: { wFrac: 0.4929, hFrac: 0.3817, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 81, sy: 4, sw: 69, sh: 71 },
    arm_l: { wFrac: 0.2643, hFrac: 0.6398, px: 0.8514, py: 0.3712, ax: -0.2786, ay: -0.1254, sx: 154, sy: 4, sw: 37, sh: 119 },
    arm_r: { wFrac: 0.2571, hFrac: 0.6344, px: 0.125, py: 0.3743, ax: 0.2714, ay: -0.1254, sx: 195, sy: 4, sw: 36, sh: 118 },
    leg_l: { wFrac: 0.3, hFrac: 0.3978, px: 0.5429, py: 0.0951, ax: -0.1336, ay: 0.1696, sx: 235, sy: 4, sw: 42, sh: 74, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.3, hFrac: 0.3226, px: 0.4333, py: 0.1173, ax: 0.1264, ay: 0.1696, sx: 281, sy: 4, sw: 42, sh: 60, soleGapFrac: 0.0753 },
  },
  banner_bearer: {
    aspect: 0.6799,
    bodyCenterY: -0.5007,
    atlasW: 452,
    atlasH: 154,
    head: { wFrac: 0.6822, hFrac: 0.4164, px: 0.4943, py: 0.8673, ax: -0.0039, ay: -0.1396, sx: 4, sy: 4, sw: 88, sh: 79 },
    torso: { wFrac: 0.5736, hFrac: 0.3689, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 96, sy: 4, sw: 74, sh: 70 },
    arm_l: { wFrac: 0.2636, hFrac: 0.4902, px: 0.8347, py: 0.1718, ax: -0.2839, ay: -0.1108, sx: 174, sy: 4, sw: 34, sh: 93 },
    arm_r: { wFrac: 0.2481, hFrac: 0.3847, px: 0.1444, py: 0.2188, ax: 0.2761, ay: -0.1108, sx: 212, sy: 4, sw: 32, sh: 73 },
    leg_l: { wFrac: 0.2713, hFrac: 0.3795, px: 0.5066, py: 0.1279, ax: -0.1339, ay: 0.1698, sx: 248, sy: 4, sw: 35, sh: 72, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2791, hFrac: 0.2793, px: 0.4797, py: 0.1738, ax: 0.1261, ay: 0.1698, sx: 287, sy: 4, sw: 36, sh: 53, soleGapFrac: 0.1001 },
    cape: { wFrac: 0.938, hFrac: 0.7695, px: 0.1578, py: 0.9349, ax: -0.2939, ay: -0.2187, sx: 327, sy: 4, sw: 121, sh: 146 },
  },
  swarm_pod: {
    aspect: 0.8041,
    bodyCenterY: -0.5541,
    atlasW: 357,
    atlasH: 125,
    head: { wFrac: 0.4808, hFrac: 0.3454, px: 0.4933, py: 0.8687, ax: -0.0032, ay: -0.1459, sx: 4, sy: 4, sw: 75, sh: 67 },
    torso: { wFrac: 0.5321, hFrac: 0.4278, px: 0.5, py: 0.5, ax: 0.0, ay: 0.0, sx: 83, sy: 4, sw: 83, sh: 83 },
    arm_l: { wFrac: 0.2756, hFrac: 0.6031, px: 0.8888, py: 0.2822, ax: -0.2582, ay: -0.1159, sx: 170, sy: 4, sw: 43, sh: 117 },
    arm_r: { wFrac: 0.2692, hFrac: 0.6031, px: 0.09, py: 0.2822, ax: 0.2518, ay: -0.1159, sx: 217, sy: 4, sw: 42, sh: 117 },
    leg_l: { wFrac: 0.2756, hFrac: 0.4021, px: 0.5051, py: 0.1046, ax: -0.1332, ay: 0.1941, sx: 263, sy: 4, sw: 43, sh: 78, soleGapFrac: 0.0 },
    leg_r: { wFrac: 0.2756, hFrac: 0.3299, px: 0.4716, py: 0.1275, ax: 0.1268, ay: 0.1941, sx: 310, sy: 4, sw: 43, sh: 64, soleGapFrac: 0.0722 },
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
    dwell: 1.42,
    limp: 0.36,
    limpLean: 0.062,
    lift: 0.068,
    strideY: 0.032,
    strideDepthScale: 0.11,
    kneeBendShrink: 0.22,
    legRot: 0.24,
    outwardFlare: 0.075,
    armRot: 0.28,
    armReach: 0.024,
    armScale: 0.085,
    bounce: 0.052,
    plantSquash: 0.048,
    swayX: 0.056,
    roll: 0.118,
    headRot: 0.125,
    headBob: 0.015,
  },
  runner: {
    dwell: 1.12,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.088,
    strideY: 0.040,
    strideDepthScale: 0.15,
    kneeBendShrink: 0.26,
    legRot: 0.32,
    outwardFlare: 0.105,
    armRot: 0.38,
    armReach: 0.030,
    armScale: 0.110,
    bounce: 0.082,
    plantSquash: 0.068,
    swayX: 0.042,
    roll: 0.105,
    headRot: 0.11,
    headBob: 0.018,
  },
  armored: {
    dwell: 1.95,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.054,
    strideY: 0.026,
    strideDepthScale: 0.085,
    kneeBendShrink: 0.16,
    legRot: 0.18,
    outwardFlare: 0.048,
    armRot: 0.18,
    armReach: 0.018,
    armScale: 0.060,
    bounce: 0.040,
    plantSquash: 0.056,
    swayX: 0.044,
    roll: 0.072,
    headRot: 0.065,
    headBob: 0.009,
  },
  acid_spitter: {
    dwell: 1.38,
    limp: 0.16,
    limpLean: 0.028,
    lift: 0.064,
    strideY: 0.030,
    strideDepthScale: 0.105,
    kneeBendShrink: 0.20,
    legRot: 0.22,
    outwardFlare: 0.068,
    armRot: 0.24,
    armReach: 0.022,
    armScale: 0.075,
    bounce: 0.048,
    plantSquash: 0.045,
    swayX: 0.050,
    roll: 0.102,
    headRot: 0.115,
    headBob: 0.014,
  },
  banner_bearer: {
    dwell: 1.92,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.056,
    strideY: 0.027,
    strideDepthScale: 0.088,
    kneeBendShrink: 0.165,
    legRot: 0.19,
    outwardFlare: 0.050,
    armRot: 0.17,
    armReach: 0.018,
    armScale: 0.058,
    bounce: 0.042,
    plantSquash: 0.054,
    swayX: 0.042,
    roll: 0.068,
    headRot: 0.068,
    headBob: 0.010,
  },
  swarm_pod: {
    dwell: 1.72,
    limp: 0.18,
    limpLean: 0.030,
    lift: 0.052,
    strideY: 0.025,
    strideDepthScale: 0.082,
    kneeBendShrink: 0.155,
    legRot: 0.175,
    outwardFlare: 0.045,
    armRot: 0.19,
    armReach: 0.018,
    armScale: 0.062,
    bounce: 0.046,
    plantSquash: 0.060,
    swayX: 0.054,
    roll: 0.086,
    headRot: 0.095,
    headBob: 0.012,
  },
  boss: {
    dwell: 1.90,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.058,
    strideY: 0.026,
    strideDepthScale: 0.10,
    kneeBendShrink: 0.18,
    legRot: 0.19,
    outwardFlare: 0.050,
    armRot: 0.22,
    armReach: 0.020,
    armScale: 0.070,
    bounce: 0.048,
    plantSquash: 0.060,
    swayX: 0.042,
    roll: 0.074,
  },
  boss_t2: {
    dwell: 2.0,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.054,
    strideY: 0.025,
    strideDepthScale: 0.095,
    kneeBendShrink: 0.165,
    legRot: 0.17,
    outwardFlare: 0.044,
    armRot: 0.20,
    armReach: 0.019,
    armScale: 0.064,
    bounce: 0.043,
    plantSquash: 0.056,
    swayX: 0.039,
    roll: 0.066,
  },
  boss_bio: {
    dwell: 1.75,
    limp: 0.20,
    limpLean: 0.036,
    lift: 0.060,
    strideY: 0.028,
    strideDepthScale: 0.108,
    kneeBendShrink: 0.18,
    legRot: 0.195,
    outwardFlare: 0.050,
    armRot: 0.23,
    armReach: 0.022,
    armScale: 0.072,
    bounce: 0.048,
    plantSquash: 0.060,
    swayX: 0.046,
    roll: 0.080,
  },
  boss_magma: {
    dwell: 2.18,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.048,
    strideY: 0.023,
    strideDepthScale: 0.088,
    kneeBendShrink: 0.145,
    legRot: 0.155,
    outwardFlare: 0.040,
    armRot: 0.18,
    armReach: 0.017,
    armScale: 0.054,
    bounce: 0.040,
    plantSquash: 0.068,
    swayX: 0.036,
    roll: 0.060,
  },
  boss_cosmic: {
    dwell: 1.55,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.064,
    strideY: 0.030,
    strideDepthScale: 0.108,
    kneeBendShrink: 0.19,
    legRot: 0.20,
    outwardFlare: 0.056,
    armRot: 0.23,
    armReach: 0.022,
    armScale: 0.076,
    bounce: 0.034,
    plantSquash: 0.040,
    swayX: 0.032,
    roll: 0.054,
  },
  boss_bone: {
    dwell: 2.1,
    limp: 0.0,
    limpLean: 0.0,
    lift: 0.052,
    strideY: 0.024,
    strideDepthScale: 0.092,
    kneeBendShrink: 0.155,
    legRot: 0.165,
    outwardFlare: 0.044,
    armRot: 0.19,
    armReach: 0.019,
    armScale: 0.060,
    bounce: 0.040,
    plantSquash: 0.064,
    swayX: 0.036,
    roll: 0.062,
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
  const wounded = (!e.isBoss && !isAirborne && (e.maxHp || 0) > 0 && (e.hp / e.maxHp) < 0.35)
    ? (1 - Math.max(0, (e.hp / e.maxHp) / 0.35))
    : 0;
  const bounceY = isAirborne ? 0 : computeArcadeBounce(e, bh);
  const swayX = isAirborne
    ? 0
    : Math.sin(p) * gait.swayX * bw * blend + Math.cos(p) * 0.022 * bw * wounded * blend;
  const torsoRoll = isAirborne
    ? 0
    : Math.sin(p) * gait.roll * blend + gait.limpLean * blend + (e.hitRecoil || 0)
      + (Math.sin(p + 0.45) * 0.065 + 0.045) * wounded * blend;

  // Attack windup -> strike poses driven by attackCooldown / attackLunge
  const isAttackingPos = !isAirborne && (e.atBarricade || e.atRangedPos);
  const windup = (isAttackingPos && (e.attackCooldown ?? 1) > 0 && e.attackCooldown <= 0.24 && (e.attackLunge || 0) < 0.25)
    ? Math.max(0, Math.min(1, 1 - e.attackCooldown / 0.24))
    : 0;
  const strike = isAirborne ? 0 : Math.pow(Math.max(0, Math.min(1, e.attackLunge || 0)), 0.72);
  const isRangedRole = e.tacticalRole === 'ranged';
  const extraSx = isRangedRole ? (windup * 0.11 - strike * 0.08) : (-windup * 0.06 + strike * 0.13);
  const extraSy = isRangedRole ? (-windup * 0.07 + strike * 0.12) : (windup * 0.08 - strike * 0.10);
  const attackOffsetY = isRangedRole
    ? (-windup * bh * 0.04 + strike * bh * 0.05)
    : (-windup * bh * 0.05 + strike * bh * 0.045);

  const plantFrac = isAirborne ? 0 : Math.pow(Math.abs(Math.sin(p)), 2.2) * blend;
  const squash = (e.hitSquash || 0) * (e.isBoss ? 0.13 : 0.15)
    + stunFrac * 0.11
    + plantFrac * gait.plantSquash * 0.65;
  const bodySx = 1 + squash + extraSx;
  const bodySy = Math.max(0.78, 1 - squash * 0.78 + extraSy);

  const squashDropY = (1 - bodySy) * Math.max(0.28, sp.leg_l.ay) * bh * 0.85;
  const bodyCx = e.x + swayX;
  const bodyCy = anchorY + bounceY + (e.hitKnockY || 0) + sp.bodyCenterY * bh + squashDropY + attackOffsetY;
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
    const armAttackRot = isRangedRole
      ? sideSign * (windup * 0.34 - strike * 0.24)
      : (-sideSign * windup * 0.56 + sideSign * strike * 0.62);
    const armAttackReach = isRangedRole
      ? (-windup * 0.03 + strike * 0.04) * bh
      : (-windup * 0.05 + strike * 0.075) * bh;
    const bannerHold = (e.tacticalRole === 'aura' && sideSign === 1) ? -0.20 : 0;
    const rot = isAirborne
      ? sideSign * -0.24
      : sideSign * oppStride * gait.armRot + torsoRoll + armAttackRot + bannerHold;
    const stretchY = isAirborne ? 0.94 : 1 + oppStride * gait.armScale;
    return {
      part,
      x: j.x,
      y: j.y + reach + (isAirborne ? 0 : armAttackReach),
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

  let headPose = null;
  if (sp.head) {
    const hp = sp.head;
    const hj = getSocketPos(hp);
    const headPhase = p - 0.55;
    const headGaitRot = Math.sin(headPhase) * (gait.headRot ?? 0.085) * blend;
    const headGaitBob = Math.cos(headPhase * 2) * (gait.headBob ?? 0.012) * bh * blend;
    const headWounded = wounded * 0.14 * blend;
    const headHitSnap = -(e.hitRecoil || 0) * 2.2;
    const headAttackRot = isRangedRole ? (-windup * 0.16 + strike * 0.24) : (-windup * 0.18 + strike * 0.22);
    const headAttackScale = isRangedRole ? (1 + windup * 0.09 - strike * 0.04) : 1;
    headPose = {
      part: hp,
      x: hj.x,
      y: hj.y + (isAirborne ? 0 : headGaitBob) + (isRangedRole ? (-windup * 0.02 + strike * 0.035) * bh : 0),
      w: hp.wFrac * bw,
      h: hp.hFrac * bh,
      rot: isAirborne ? 0 : (torsoRoll * 0.65 + headGaitRot + headWounded + headHitSnap + headAttackRot),
      scaleX: bodySx * headAttackScale,
      scaleY: bodySy * headAttackScale,
    };
  }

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
    headPose,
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

  // 4. Independent bobbing head layered cleanly over collar & neck overlap
  if (pose.headPose) drawPartPose(pose.headPose);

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

  // Lightweight torso+head additive impact flash (cuts hit-flash drawImage count nearly in half)
  if (e.hitFlash > 0.14) {
    const tr = sp.torso;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.52, (e.hitFlash - 0.10) * 1.25);
    drawAtlasPart(ctx, atlasImg, tr, bodyCx, bodyCy, tr.wFrac * bw, tr.hFrac * bh, torsoRoll, bodySx, bodySy);
    if (pose.headPose) drawPartPose(pose.headPose);
    ctx.restore();
  } else if (e.blastFlash > 0.08) {
    const tr = sp.torso;
    const bGlow = _getEnemyGlowCanvas('blast_flash_warm', 'rgba(253, 224, 71, 0.85)', 'rgba(251, 146, 60, 0)');
    if (bGlow) {
      const r = bw * 0.56;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(0.55, e.blastFlash * 0.62);
      ctx.drawImage(bGlow, bodyCx - r, bodyCy - r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = Math.min(0.32, e.blastFlash * 0.36);
    drawAtlasPart(ctx, atlasImg, tr, bodyCx, bodyCy, tr.wFrac * bw, tr.hFrac * bh, torsoRoll, bodySx, bodySy);
    if (pose.headPose) drawPartPose(pose.headPose);
    ctx.restore();
  }
}
