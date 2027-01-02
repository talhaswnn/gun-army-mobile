import {
  AUTO_CRATE_UNLOCK_LEVEL,
  BESTIARY_BY_ID,
  BESTIARY_ENTRIES,
  BOSS_HUNT_BOSSES,
  BOSS_HUNT_BOSSES_BY_ID,
  BOSS_HUNT_DAILY_ATTEMPTS,
  BOSS_HUNT_SWEEP_POWER_RATIO,
  CAMPAIGN_REGIONS,
  CAMPAIGN_REGIONS_BY_ID,
  COMMANDER_GEAR_BY_ID,
  COMMANDER_GEAR_ITEMS,
  COMMANDER_GEAR_SETS,
  COMMANDER_GEAR_SLOTS,
  COMMANDER_RANKS,
  computeCommanderBonuses,
  computePetBonuses,
  computeTeamDefenseWindowMult,
  CRATE_MULTI_UNLOCKS,
  CRATE_OVERFLOW_COST,
  ENEMY_TYPES,
  formatDuration,
  formatGearStatSummary,
  formatMissionRewardLabel,
  formatPetStatChips,
  getActiveFormationPreset,
  getActiveMissionState,
  getActiveWeaponSpecs,
  getBossHuntStageConfig,
  getCommanderBarricadeShotDamage,
  getCommanderRankCost,
  getCommanderRankInfo,
  getCommanderTargetPriority,
  getCrateCopyYield,
  getCratePercentages,
  getCrateStageGoldCost,
  getCrateUpgradeStep,
  getCrateWaveShaveSec,
  getCrateWeightsForLevel,
  getEquippedWeaponCount,
  getGearUpgradeRequirement,
  getMaxCrateMultiForLevel,
  getMaxWeaponOverflowGold,
  getMsUntilLocalMidnight,
  getNextCrateMultiUnlock,
  getPetCollectionStats,
  getPetStatsAtLevel,
  getPetUpgradeRequirement,
  getPowerReadinessState,
  getRecommendedWaveDps,
  getRegionProgressForWave,
  getStageWaveProfile,
  getTotalActiveWeaponSpecCount,
  getTotalUnlockedWeaponSpecSlots,
  getTotalUnpickedWeaponSpecCount,
  getUnclaimedBestiaryCount,
  getUnpickedWeaponSpecCount,
  getWeaponDps,
  getWeaponEffectiveWaveDps,
  getWeaponMilestoneMultiplier,
  getWeaponSalvageValue,
  getWeaponSpecBonuses,
  getWeaponTargetPriority,
  getWeaponUpgradeRequirement,
  isAutoCrateUnlocked,
  LANE_BASE_Y,
  MAX_COMMANDER_RANK,
  MAX_CRATE_LEVEL,
  MAX_FORMATION_PRESETS,
  MAX_GEAR_LEVEL,
  MAX_PET_LEVEL,
  MAX_WEAPON_LEVEL,
  ONBOARDING_MISSIONS,
  PET_DEFS,
  PET_EGG_TIERS,
  PET_MOVE_MODES,
  PETS_BY_ID,
  RARITIES,
  RARITY_ORDER,
  RARITY_UNLOCK_CRATE_LEVEL,
  rollPetFromEgg,
  rollWeaponByWeights,
  sanitizeAutoCrateMulti,
  SLOT_SPACING_Y,
  SLOT_START_Y,
  syncBossHuntDailyReset,
  TARGET_PRIORITY_MODES,
  WEAPON_SHORT_LABELS,
  WEAPON_SLOT_LAYOUT,
  WEAPON_SPEC_TIER_META,
  WEAPON_SPEC_TIERS,
  WEAPON_SPECIALIZATIONS,
  WEAPONS,
  WEAPONS_BY_ID,
  FORMATION_UNLOCK_WAVE,
} from './data.js?v=191';
import { sound } from './sound.js?v=136';
import {
  applyActiveFormation,
  clearSave,
  createDefaultFormationPreset,
  createDefaultPetsState,
  createDefaultState,
  getSlotByWeaponId,
  getUnlockedWeaponCount,
  saveState,
} from './state.js?v=191';
import { getArcadeWeaponDataUrl } from './arcadeWeapons.js?v=133';
import {
  createArcadeAttachmentSvg,
  createArcadeBoltSvg,
  createArcadeBossIconSvg,
  createArcadeGearSvg,
  createArcadeLockSvg,
  createArcadeRankEmblemSvg,
  createArcadeTimerSvg,
  getArcadeBoneDataUrl,
  getArcadeBossDataUrl,
  getArcadeCoinDataUrl,
  getArcadeCommanderPortraitUrl,
  getArcadeCoreDataUrl,
  getCrateVisualTier,
} from './arcadeUiArt.js?v=184';
import {
  createBenchAutoImg,
  createBenchCrateImg,
  createBenchWeaponChestNodes,
  renderWorkbenchCanvas,
} from './benchArt.js?v=184';

export function computeReadinessGaugePos(ratio) {
  const r = Math.max(0, Number.isFinite(ratio) ? ratio : 0);
  let pos;
  if (r < 0.78) pos = (r / 0.78) * 25;
  else if (r < 1.0) pos = 25 + ((r - 0.78) / 0.22) * 25;
  else if (r < 1.25) pos = 50 + ((r - 1.0) / 0.25) * 25;
  else pos = 75 + Math.min(1, (r - 1.25) / 0.40) * 25;
  return Math.max(3, Math.min(97, Number(pos.toFixed(1))));
}

const TOAST_ICONS = {
  bolt: '<path d="M13.5 2.5L5.5 13h6l-1.5 8.5L18.5 10.5h-6l1-8z" fill="#ffe164" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/>',
  wave: '<path d="M12 2.5l7.5 3v6.2c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.5L12 2.5z" fill="#f7c844" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 12l2.4 2.5 4.8-5" stroke="#182412" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4z" fill="#f7c844" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/><path d="M7 5.5H4.5a1 1 0 0 0-1 1v1.2A3 3 0 0 0 7 10.5M17 5.5h2.5a1 1 0 0 1 1 1v1.2a3 3 0 0 1-3.5 2.8" stroke="#0d0f14" stroke-width="1.8" stroke-linecap="round" fill="none"/><path d="M12 14v4M8.5 20h7" stroke="#0d0f14" stroke-width="2" stroke-linecap="round"/>',
  skull: '<path d="M12 3.5c-4.2 0-7.2 2.8-7.2 6.6 0 2.3 1.1 4.1 2.7 5.2v2.2h9v-2.2c1.6-1.1 2.7-2.9 2.7-5.2 0-3.8-3-6.6-7.2-6.6z" fill="#f5ecd4" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/><circle cx="9.4" cy="10.2" r="1.5" fill="#181c24"/><circle cx="14.6" cy="10.2" r="1.5" fill="#181c24"/><path d="M10 15.5v2M14 15.5v2" stroke="#0d0f14" stroke-width="1.6" stroke-linecap="round"/>',
  warn: '<path d="M12 3.2l9 16.3H3l9-16.3z" fill="#fbbf24" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/><path d="M12 9.2v4.6" stroke="#0d0f14" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1.2" fill="#0d0f14"/>',
  check: '<circle cx="12" cy="12" r="8.5" fill="#70bd4c" stroke="#0d0f14" stroke-width="2"/><path d="M8.3 12.2l2.5 2.5 5-5.2" stroke="#fff9e6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  star: '<path d="M12 3l2.6 5.4 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.9L12 3z" fill="#f7c844" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round"/>',
  coin: '<circle cx="12" cy="12" r="8.5" fill="#f6c43c" stroke="#0d0f14" stroke-width="2"/><circle cx="12" cy="12" r="5.3" fill="#ffe16b" stroke="#9b6010" stroke-width="1.4"/><path d="M13.3 9.7a2.6 2.6 0 1 0 0 4.6" stroke="#7c4709" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
  crate: '<rect x="4" y="5" width="16" height="14" rx="2" fill="#c78b4b" stroke="#0d0f14" stroke-width="2"/><path d="M4 10h16M9.5 5v14M14.5 5v14" stroke="#0d0f14" stroke-width="1.7"/>',
  upgrade: '<circle cx="12" cy="12" r="8.5" fill="#6ab750" stroke="#0d0f14" stroke-width="2"/><path d="M12 16V8.5M8.5 11.5L12 8l3.5 3.5" stroke="#fff9e6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  timer: '<circle cx="12" cy="13" r="7.8" fill="#6fd4c7" stroke="#0d0f14" stroke-width="2"/><path d="M9.5 3h5M12 3v2M12 9.2v4l2.8 1.6" stroke="#0d0f14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  stop: '<circle cx="12" cy="12" r="8.5" fill="#8b8e99" stroke="#0d0f14" stroke-width="2"/><rect x="8.5" y="8.5" width="7" height="7" rx="1.2" fill="#fff8de" stroke="#0d0f14" stroke-width="1.6"/>',
  auto: '<rect x="5" y="6.5" width="14" height="12" rx="3" fill="#639cd9" stroke="#0d0f14" stroke-width="2"/><circle cx="9.4" cy="12" r="1.5" fill="#fff8de"/><circle cx="14.6" cy="12" r="1.5" fill="#fff8de"/><path d="M12 3.2v3.3" stroke="#0d0f14" stroke-width="2" stroke-linecap="round"/>',
  reset: '<circle cx="12" cy="12" r="8.5" fill="#e89a38" stroke="#0d0f14" stroke-width="2"/><path d="M15.8 10.5A4.4 4.4 0 1 0 15 15.2" stroke="#fff8de" stroke-width="2.2" stroke-linecap="round" fill="none"/><path d="M16 7.5v3.3h-3.3" stroke="#fff8de" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  unequip: '<circle cx="12" cy="12" r="8.5" fill="#8a92a3" stroke="#0d0f14" stroke-width="2"/><path d="M12 8v7.5M8.5 12.5L12 16l3.5-3.5" stroke="#fff9e6" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
  info: '<circle cx="12" cy="12" r="8.5" fill="#639cd9" stroke="#0d0f14" stroke-width="2"/><path d="M12 10.8v5.2" stroke="#fff9e6" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="7.8" r="1.2" fill="#fff9e6"/>',
};

function buildToastIconSvg(iconKey) {
  const body = TOAST_ICONS[iconKey] || TOAST_ICONS.info;
  return `<svg class="toast-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">${body}</svg>`;
}

const SPEC_MEDALLION_ART = {
  fire: '<path d="M12.5 2.4c1.6 3.1 5.6 5.2 5.6 10.2a6.1 6.1 0 1 1-12.2 0c0-2.6 1.2-4.8 3-6.4.1 1.7.9 2.8 1.9 3.1-.3-2.6.5-5 1.7-6.9z" fill="#ff7324" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round"/><path d="M12.1 10.2c1.2 1.5 2.6 2.8 2.6 5a2.7 2.7 0 1 1-5.4 0c0-1.4.8-2.6 2.8-5z" fill="#ffe164"/>',
  cryo: '<path d="M12 2.6v18.8M3.9 7.3l16.2 9.4M20.1 7.3L3.9 16.7" stroke="#0d0f14" stroke-width="3.6" stroke-linecap="round"/><path d="M12 2.6v18.8M3.9 7.3l16.2 9.4M20.1 7.3L3.9 16.7" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.7" fill="#e0f2fe" stroke="#0d0f14" stroke-width="1.6"/>',
  blast: '<path d="M12 2.4l2.4 4.8 5.2-1.8-2.1 4.9 4.5 2.8-4.9 1.9 1.2 5.2-4.7-2.6L9 21.6l-.5-5.3-5.2-.9 3.8-3.8-2.5-4.7 5.2 1.1L12 2.4z" fill="#fb923c" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round"/><circle cx="12" cy="12" r="3.4" fill="#fef08a" stroke="#0d0f14" stroke-width="1.4"/>',
  crit: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="#0d0f14" stroke-width="3.2"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#fda4af" stroke-width="1.8"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" stroke="#ffe164" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="12" r="2.4" fill="#f43f5e" stroke="#0d0f14" stroke-width="1.5"/>',
  boss: '<path d="M3.5 17.5L5.2 7.5l4.4 4.1L12 5.2l2.4 6.4 4.4-4.1 1.7 10H3.5z" fill="#f7c844" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round"/><rect x="4.2" y="17.5" width="15.6" height="2.8" rx="1.2" fill="#d97706" stroke="#0d0f14" stroke-width="1.7"/>',
  exec: '<path d="M12 3.2c-4.3 0-7.2 2.9-7.2 6.6 0 2.3 1.1 4.1 2.7 5.2v2.7h9V15c1.6-1.1 2.7-2.9 2.7-5.2 0-3.7-2.9-6.6-7.2-6.6z" fill="#f5ecd4" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round"/><circle cx="9.3" cy="10.2" r="1.6" fill="#0d0f14"/><circle cx="14.7" cy="10.2" r="1.6" fill="#0d0f14"/><path d="M10 15.6v2.1M14 15.6v2.1" stroke="#0d0f14" stroke-width="1.6" stroke-linecap="round"/>',
  pierce: '<path d="M4 20L18.5 5.5M18.5 5.5H11.5M18.5 5.5v7" stroke="#0d0f14" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 20L18.5 5.5M18.5 5.5H11.5M18.5 5.5v7" stroke="#67e8f9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  armor: '<path d="M12 2.8l7.5 3v6.1c0 4.6-3.2 8.1-7.5 9.6-4.3-1.5-7.5-5-7.5-9.6V5.8L12 2.8z" fill="#93c5fd" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round"/><path d="M13 6.2l-3.2 5.4h3.5l-2.3 6.2" stroke="#0d0f14" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 6.2l-3.2 5.4h3.5l-2.3 6.2" stroke="#fde047" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
  double: '<g transform="rotate(-30 12 12)"><rect x="5.6" y="5.5" width="4.4" height="12.5" rx="2" fill="#f7c844" stroke="#0d0f14" stroke-width="1.8"/><rect x="13.8" y="4.5" width="4.4" height="12.5" rx="2" fill="#fb923c" stroke="#0d0f14" stroke-width="1.8"/></g>',
  rapid: '<path d="M13.6 2.4L5.2 13h5.9l-1.4 8.6L18.8 10.6h-5.8l.6-8.2z" fill="#ffe164" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round"/>',
};

function createSpecMedallionArt(opt) {
  const fx = opt?.effects || {};
  let key = 'rapid';
  if (fx.burnPct) key = 'fire';
  else if (fx.slowPct) key = 'cryo';
  else if (fx.splashPct || fx.knockback) key = 'blast';
  else if (fx.executePct) key = 'exec';
  else if (fx.bossDmgPct) key = 'boss';
  else if (fx.critChance || fx.critDmgPct) key = 'crit';
  else if (fx.armorIgnore) key = 'armor';
  else if (fx.extraPierce) key = 'pierce';
  else if (fx.doubleShotChance || fx.extraPellets) key = 'double';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('spec-medallion-svg');
  svg.innerHTML = SPEC_MEDALLION_ART[key] || SPEC_MEDALLION_ART.rapid;
  return { svg, theme: `theme-${key}` };
}

function createVectorCrownSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 18');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('spec-tier-crown-svg');
  svg.innerHTML = '<path d="M2.2 14.8L3.8 5.2l4.4 3.9L12 2.4l3.8 6.7 4.4-3.9 1.6 9.6H2.2z" fill="#f7c844" stroke="#0d0f14" stroke-width="2.1" stroke-linejoin="round"/><rect x="3" y="14.5" width="18" height="2.4" rx="1" fill="#d97706" stroke="#0d0f14" stroke-width="1.6"/>';
  return svg;
}

function createVectorPadlockSvg() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 20 20');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('spec-lock-svg');
  svg.innerHTML = '<path d="M6.2 8.8V6.5a3.8 3.8 0 0 1 7.6 0v2.3" stroke="#0d0f14" stroke-width="3.2" stroke-linecap="round"/><path d="M6.2 8.8V6.5a3.8 3.8 0 0 1 7.6 0v2.3" stroke="#f6c43c" stroke-width="1.6" stroke-linecap="round"/><rect x="4" y="8.5" width="12" height="9" rx="2" fill="#f6c43c" stroke="#0d0f14" stroke-width="1.8"/><circle cx="10" cy="13" r="1.4" fill="#0d0f14"/>';
  return svg;
}

function stripLeadingEmoji(str) {
  return String(str || '').replace(/^[\u{1F300}-\u{1FAFF}\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF★✦]\uFE0F?\s*/u, '').trim();
}

function sanitizeToastInlineEmojis(str) {
  return String(str || '')
    .replace(/🪙/g, 'Altın')
    .replace(/Altın\s+Altın/gi, 'Altın')
    .replace(/🦴/g, 'Kemik')
    .replace(/🔑/g, 'Anahtar')
    .replace(/🔷/g, 'Çekirdek')
    .replace(/[🆕🎖️⬆️⚡💀⚠️⏳⏹️🤖🔄📤★]/gu, '')
    .replace(/\uFE0F/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function parseToastMeta(message, options = {}) {
  const raw = String(message || '').trim();
  const base = {
    type: options.type || 'info',
    icon: options.icon || 'info',
    key: options.key || '',
    kicker: options.kicker || '',
    text: sanitizeToastInlineEmojis(raw),
    sub: options.sub ? sanitizeToastInlineEmojis(options.sub) : '',
    badge: options.badge || '',
    duration: options.duration || 2200,
    rawKey: raw,
  };

  if (options.type) {
    return base;
  }

  const waveMatch = raw.match(/^(?:✅\s*)?Dalga\s+(\d+)\s+tamamlandı!(.*)$/i);
  if (waveMatch) {
    const sub = sanitizeToastInlineEmojis(waveMatch[2].replace(/^\s*•\s*/, '').trim());
    return {
      ...base,
      type: 'wave',
      icon: 'wave',
      key: 'wave',
      kicker: `DALGA ${waveMatch[1]}`,
      text: 'TAMAMLANDI!',
      sub,
      duration: 2450,
    };
  }

  if (/Boss Avı tamamlandı!/i.test(raw)) {
    return {
      ...base,
      type: 'wave',
      icon: 'trophy',
      key: 'wave',
      kicker: 'BOSS AVI',
      text: 'TAMAMLANDI!',
      duration: 2600,
    };
  }

  const speedMatch = raw.match(/^(?:⚡\s*)?Oyun\s+hızı\s+(1x|2x)$/i);
  if (speedMatch) {
    const mult = speedMatch[1].toLowerCase();
    return {
      ...base,
      type: mult === '2x' ? 'speed-2x' : 'speed-1x',
      icon: 'bolt',
      key: 'speed',
      text: 'Oyun Hızı',
      badge: mult.toUpperCase(),
      duration: 1550,
    };
  }

  const cleanText = sanitizeToastInlineEmojis(stripLeadingEmoji(raw));

  if (/^(?:💀|⚔️)/.test(raw)) {
    return { ...base, type: 'boss', icon: 'skull', text: cleanText };
  }
  if (/^(?:⚠️|🔒)/.test(raw) || /^(Yeterli |Önce )/i.test(raw)) {
    return { ...base, type: 'warn', icon: 'warn', text: cleanText };
  }
  if (/^⚡/.test(raw)) {
    return { ...base, type: 'gold', icon: 'bolt', text: cleanText };
  }
  if (/^(?:🎯|🎉|🎖️|★)/.test(raw)) {
    return { ...base, type: 'gold', icon: 'star', text: cleanText };
  }
  if (/^🪙/.test(raw)) {
    return { ...base, type: 'gold', icon: 'coin', text: cleanText };
  }
  if (/^⬆️/.test(raw)) {
    return { ...base, type: 'success', icon: 'upgrade', text: cleanText };
  }
  if (/^✅/.test(raw)) {
    return { ...base, type: 'success', icon: 'check', text: cleanText };
  }
  if (/^(?:📦|🆕|🔩)/.test(raw)) {
    return { ...base, type: 'success', icon: 'crate', text: cleanText };
  }
  if (/^⏳/.test(raw)) {
    return { ...base, type: 'info', icon: 'timer', text: cleanText };
  }
  if (/^⏹️?/.test(raw)) {
    return { ...base, type: 'info', icon: 'stop', text: cleanText };
  }
  if (/^🤖/.test(raw)) {
    return { ...base, type: 'info', icon: 'auto', text: cleanText };
  }
  if (/^🔄/.test(raw)) {
    return { ...base, type: 'info', icon: 'reset', text: cleanText };
  }
  if (/^📤/.test(raw)) {
    return { ...base, type: 'info', icon: 'unequip', text: cleanText };
  }
  if (/^♻️/.test(raw)) {
    return { ...base, type: 'info', icon: 'coin', text: cleanText };
  }
  if (/^🦴/.test(raw)) {
    return { ...base, type: 'info', icon: 'crate', text: cleanText };
  }

  return { ...base, text: cleanText };
}

// Per-weapon mathematically pixel-fitted stand architecture (measured against actual sprite alpha contours!)
const WEAPON_STAND_CONFIG = {
  pistol:        { type: 'handgun', ch: 17 },
  smg:           { type: 'forks',   lx: '25%', lh: 21, rx: '75%', rh: 19 },
  uzi:           { type: 'forks',   lx: '36%', lh: 24, rx: '64%', rh: 26 },
  shotgun:       { type: 'forks',   lx: '24%', lh: 23, rx: '74%', rh: 20 },
  ak47:          { type: 'forks',   lx: '24%', lh: 20, rx: '74%', rh: 21 },
  carbine:       { type: 'forks',   lx: '33%', lh: 24, rx: '67%', rh: 22 },
  sniper:        { type: 'forks',   lx: '23%', lh: 18, rx: '73%', rh: 21 },
  rpg:           { type: 'cradle',  cw: '52%', ch: 10 },
  lmg:           { type: 'turret',  tx: '50%', th: 6 },
  heavy_shotgun: { type: 'forks',   lx: '33%', lh: 22, rx: '67%', rh: 23 },
  minigun:       { type: 'turret',  tx: '44%', th: 5 },
  railgun:       { type: 'mag',     lx: '32%', lh: 12, rx: '68%', rh: 18 },
  thermobaric:   { type: 'cradle',  cw: '46%', ch: 9 },
  starbreaker:   { type: 'grav' },
};

function populateWeaponStand(container, weaponId) {
  const cfg = WEAPON_STAND_CONFIG[weaponId] || { type: 'forks', lx: '26%', lh: 18, rx: '74%', rh: 18 };
  const frag = document.createDocumentFragment();

  if (cfg.type === 'handgun') {
    const base = document.createElement('span');
    base.className = 'stand-handgun';
    base.style.setProperty('--ch', `${cfg.ch}px`);
    const cap = document.createElement('span');
    cap.className = 'stand-handgun-cap';
    cap.style.setProperty('--ch', `${cfg.ch}px`);
    frag.append(base, cap);
  } else if (cfg.type === 'turret') {
    const base = document.createElement('span');
    base.className = 'stand-turret-base';
    base.style.setProperty('--tx', cfg.tx || '50%');
    const neck = document.createElement('span');
    neck.className = 'stand-turret-neck';
    neck.style.setProperty('--tx', cfg.tx || '50%');
    neck.style.setProperty('--th', `${cfg.th || 6}px`);
    const collar = document.createElement('span');
    collar.className = 'stand-turret-collar';
    collar.style.setProperty('--tx', cfg.tx || '50%');
    collar.style.setProperty('--th', `${cfg.th || 6}px`);
    frag.append(base, neck, collar);
  } else if (cfg.type === 'cradle') {
    const cradle = document.createElement('span');
    cradle.className = 'stand-cradle';
    cradle.style.setProperty('--cw', cfg.cw || '52%');
    cradle.style.setProperty('--ch', `${cfg.ch || 10}px`);
    frag.append(cradle);
  } else if (cfg.type === 'mag') {
    const ml = document.createElement('span');
    ml.className = 'stand-mag left';
    ml.style.setProperty('--lx', cfg.lx);
    ml.style.setProperty('--lh', `${cfg.lh}px`);
    const mr = document.createElement('span');
    mr.className = 'stand-mag right';
    mr.style.setProperty('--rx', cfg.rx);
    mr.style.setProperty('--rh', `${cfg.rh}px`);
    frag.append(ml, mr);
  } else if (cfg.type === 'grav') {
    const field = document.createElement('span');
    field.className = 'stand-grav-field';
    const pad = document.createElement('span');
    pad.className = 'stand-grav-pad';
    frag.append(field, pad);
  } else {
    const pl = document.createElement('span');
    pl.className = 'stand-post left';
    pl.style.setProperty('--lx', cfg.lx);
    pl.style.setProperty('--lh', `${cfg.lh}px`);
    const pr = document.createElement('span');
    pr.className = 'stand-post right';
    pr.style.setProperty('--rx', cfg.rx);
    pr.style.setProperty('--rh', `${cfg.rh}px`);
    frag.append(pl, pr);
  }

  const shd = document.createElement('span');
  shd.className = 'stand-shadow';
  const shelf = document.createElement('span');
  shelf.className = 'stand-shelf';
  frag.append(shd, shelf);

  container.replaceChildren(frag);
}

const RARITY_BAR_BACKGROUNDS = {
  common: 'linear-gradient(180deg, #d7dae0 0%, #b5bac4 100%)',
  uncommon: 'linear-gradient(180deg, #5ce68a 0%, #31b860 100%)',
  rare: 'linear-gradient(180deg, #55c8fa 0%, #2496db 100%)',
  epic: 'linear-gradient(180deg, #cb8ffc 0%, #9b54e0 100%)',
  legendary: 'linear-gradient(180deg, #fcb941 0%, #e08219 100%)',
  mythic: 'linear-gradient(180deg, #f9e04b 0%, #d8ab18 100%)',
  ancient: 'linear-gradient(180deg, #f87451 0%, #d14424 100%)',
  chaos: 'linear-gradient(180deg, #f787b3 0%, #d95287 100%)',
  cosmic: 'linear-gradient(90deg, #5eead4 0%, #93c5fd 48%, #d8b4fe 100%)',
};

const CRATE_TILE_HEADER_BG = {
  common: 'linear-gradient(180deg, #8b95a5 0%, #687282 100%)',
  uncommon: 'linear-gradient(180deg, #5ec956 0%, #3ca336 100%)',
  rare: 'linear-gradient(180deg, #4eb2f5 0%, #2386d6 100%)',
  epic: 'linear-gradient(180deg, #b46df0 0%, #8a42cf 100%)',
  legendary: 'linear-gradient(180deg, #f5be38 0%, #d69315 100%)',
  mythic: 'linear-gradient(180deg, #f25574 0%, #cc3152 100%)',
  ancient: 'linear-gradient(180deg, #f08b3e 0%, #cf651b 100%)',
  chaos: 'linear-gradient(180deg, #db59b8 0%, #b33893 100%)',
  cosmic: 'linear-gradient(180deg, #45b8b0 0%, #2b918a 100%)',
};

function formatClockDuration(totalSec) {
  const s = Math.max(0, Math.ceil(totalSec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatCompactClock(totalSec) {
  const s = Math.max(0, Math.ceil(totalSec));
  const days = Math.floor(s / 86400);
  const hrs = Math.floor((s % 86400) / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (days > 0) {
    return `${days}g ${String(hrs).padStart(2, '0')}sa`;
  }
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function createCrateChipSvg(kind) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', 'crate-chip-ico');
  svg.setAttribute('aria-hidden', 'true');
  if (kind === 'check') {
    svg.innerHTML = '<circle cx="12" cy="12" r="9.5" fill="#4eb638" stroke="#0d0f14" stroke-width="2"/><path d="M8 12.4l2.7 2.8 5.4-5.8" stroke="#fff8de" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>';
  } else if (kind === 'warn') {
    svg.innerHTML = '<circle cx="12" cy="12" r="9.5" fill="#d9463e" stroke="#0d0f14" stroke-width="2"/><path d="M12 7.5v5.5M12 16.5h.01" stroke="#fff8de" stroke-width="2.5" stroke-linecap="round"/>';
  } else {
    svg.innerHTML = '<rect x="5" y="10.5" width="14" height="10" rx="2.2" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="15.5" r="1.5" fill="#0f172a"/>';
  }
  return svg;
}

function formatCompactGold(amount) {
  const n = Math.max(0, Math.round(amount || 0));
  if (n >= 1000000000000) {
    const t = n / 1000000000000;
    return `${Number.isInteger(t) ? t : t.toFixed(1)}T`;
  }
  if (n >= 1000000000) {
    const b = n / 1000000000;
    return `${Number.isInteger(b) ? b : b.toFixed(1)}B`;
  }
  if (n >= 1000000) {
    const m = n / 1000000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (n >= 10000) {
    const k = n / 1000;
    return `${Number.isInteger(k) || k >= 100 ? Math.round(k) : k.toFixed(1)}K`;
  }
  return n.toLocaleString('tr-TR');
}

export class UIController {
  constructor(state, engine, onStateReset) {
    this.state = state;
    this.engine = engine;
    this.onStateReset = onStateReset;

    this.activeModalId = null;
    this.activeSlotIndex = null;
    this.quickWeaponSlotIndex = null;
    this._quickWeaponPrevKey = '';
    this._quickWeaponOpenedAt = 0;
    this._arsenalSpotlightTimer = null;
    this.selectedWorkshopWeaponId = 'pistol';
    this.pendingRoll = null;
    this.isOpeningCrate = false;
    this.crateAnimTimers = [];
    this.autoCrateActive = false;
    this._autoCrateTimer = null;
    this._resetConfirmTimer = null;
    this._resetConfirmArmed = false;

    this._hudCache = Object.create(null);
    this._bossCache = Object.create(null);
    this._barricadeCache = Object.create(null);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.lowFx = String(Boolean(this.state?.lowFxMode));
    }
    this._benchCrateArtLv = 0;
    this._hudDirty = false;
    this._waveDirty = false;
    this._lastHudFlushTs = 0;
    this._saveTimer = null;
    this._arsenalSummaryRefs = null;
    this._arsenalCardMap = new Map();
    this.previewCrateLv = null;
    this._crateEvoKey = '';
    this._benchCrateArtLv = 0;
    this._arsenalOrderKey = '';
    this._wsChipMap = new Map();
    this._wsChipOrderKey = '';
    this._wsHeroRefs = null;
    this._commanderRowMap = new Map();
    this._crateOddsRows = null;
    this._missionHeroRefs = null;
    this._missionRowMap = new Map();
    this.previewBiomeId = null;
    this.combatStatsTab = 'live';
    this._lastStatsFlushTs = 0;

    this.elApp = document.getElementById('app');
    this.elGold = document.getElementById('hud-gold');
    this.elBones = document.getElementById('hud-bones');
    this.elWave = document.getElementById('hud-wave');
    this.elTotalDps = document.getElementById('hud-total-dps');
    this.elWaveProgText = document.getElementById('hud-wave-prog');
    this.elWaveProgFill = document.getElementById('hud-wave-fill');
    this.elHudRegionStrip = document.getElementById('hud-region-strip');
    this.elHudRegionDot = document.getElementById('hud-region-dot');
    this.elHudRegionName = document.getElementById('hud-region-name');
    this.elHudRegionCycle = document.getElementById('hud-region-cycle');
    this.elHudNextBoss = document.getElementById('hud-next-boss');
    this.elBarricadeWrap = document.getElementById('barricade-bar-wrap');
    this.elBarricadeHp = document.getElementById('hud-barricade-hp');
    this.elBarricadeArmor = document.getElementById('hud-barricade-armor');
    this.elBarricadeCrit = document.getElementById('hud-barricade-crit');
    this.elBarricadeFill = document.getElementById('hud-barricade-fill');
    this.elBarricadeTrail = document.getElementById('hud-barricade-trail');
    this.elBossWrap = document.getElementById('boss-bar-wrap');
    this.elBossName = document.getElementById('hud-boss-name');
    this.elBossHp = document.getElementById('hud-boss-hp');
    this.elBossFill = document.getElementById('hud-boss-fill');
    this.elBossShield = document.getElementById('hud-boss-shield');

    this.elBtnSound = document.getElementById('btn-sound');
    this.elBtnSpeed = document.getElementById('btn-speed');
    this.elBtnSettings = document.getElementById('btn-settings');
    sound.setMuted(this.state.muted);
    sound.setVolume(this.state.soundVolume ?? 1);
    this.elChkSettingSound = document.getElementById('chk-setting-sound');
    this.elRowSettingVolume = document.getElementById('row-setting-volume');
    this.elRangeSettingVolume = document.getElementById('range-setting-volume');
    this.elValSettingVolume = document.getElementById('val-setting-volume');
    this.elChkSettingDmgNums = document.getElementById('chk-setting-dmg-nums');
    this.elRowSettingCompactNums = document.getElementById('row-setting-compact-nums');
    this.elChkSettingCompactNums = document.getElementById('chk-setting-compact-nums');
    this.elChkSettingShake = document.getElementById('chk-setting-shake');
    this.elRowSettingFireShake = document.getElementById('row-setting-fire-shake');
    this.elChkSettingFireShake = document.getElementById('chk-setting-fire-shake');
    this.elChkSettingLowFx = document.getElementById('chk-setting-low-fx');
    this.elToastContainer = document.getElementById('toast-container');
    this.elBadgeArsenal = document.getElementById('badge-arsenal');
    this.elBadgeWorkshop = document.getElementById('badge-workshop');
    this.elNavWorkshop = document.getElementById('nav-workshop');
    this.elBadgeDungeon = document.getElementById('badge-dungeon');
    this.elBadgeSkins = document.getElementById('badge-skins');

    // Top-right Arena Missions & Combat Stats floating buttons & modals
    this.elBtnWaveFarm = document.getElementById('btn-wave-farm');
    this.elFarmIcoRetreat = document.getElementById('farm-ico-retreat');
    this.elFarmIcoReturn = document.getElementById('farm-ico-return');
    this.elFarmBtnWave = document.getElementById('farm-btn-wave');
    this.elBadgeFarmLoop = document.getElementById('badge-farm-loop');
    this.elBtnOpenFormation = document.getElementById('btn-open-formation');
    this.elBadgeFormationPreset = document.getElementById('badge-formation-preset');
    this.elFormationPresetBtns = Array.from(document.querySelectorAll('[data-preset-idx]'));
    this.elInputFormationName = document.getElementById('input-formation-name');
    this.elBtnFormationReset = document.getElementById('btn-formation-reset');
    this.elBtnFormationSave = document.getElementById('btn-formation-save');
    this.elFormationGrid = document.getElementById('formation-grid');
    this.elFormationSelLabel = document.getElementById('formation-sel-label');
    this.elFormationTurretPriority = document.getElementById('formation-turret-priority');
    this.elFormationCmdPriority = document.getElementById('formation-cmd-priority');
    this.elQwPriorityRow = document.getElementById('qw-priority-row');
    this.selectedFormationPad = null;
    this._formDragState = null;
    this._formDraft = null;
    this.elBtnOpenMissions = document.getElementById('btn-open-missions');
    this.elBadgeMissions = document.getElementById('badge-missions');
    this.elBtnOpenStats = document.getElementById('btn-open-stats');
    this.elStatsPowerDot = document.getElementById('stats-power-dot');
    this.elModalStatsWaveBadge = document.getElementById('modal-stats-wave-badge');
    this.elStatsCurDps = document.getElementById('stats-cur-dps');
    this.elStatsRecDps = document.getElementById('stats-rec-dps');
    this.elStatsReadinessPill = document.getElementById('stats-readiness-pill');
    this.elStatsReadinessPillText = document.getElementById('stats-readiness-pill-text');
    this.elStatsPowerDelta = document.getElementById('stats-power-delta');
    this.elStatsReadinessGauge = document.getElementById('stats-readiness-gauge');
    this.elStatsReadinessNeedle = document.getElementById('stats-readiness-needle');
    this.elStatsGaugeSegs = Array.from(document.querySelectorAll('.stats-gauge-seg'));
    this.elStatsMetaWeapons = document.getElementById('stats-meta-weapons');
    this.elStatsMetaCmd = document.getElementById('stats-meta-cmd');
    this.elStatsMetaMultLbl = document.getElementById('stats-meta-mult-lbl');
    this.elStatsMetaMult = document.getElementById('stats-meta-mult');
    this.elStatsSummaryMode = document.getElementById('stats-summary-mode');
    this.elStatsTabSub = document.getElementById('stats-tab-sub');
    this.elStatsBreakdownList = document.getElementById('stats-breakdown-list');
    this.elStatsTabBtns = Array.from(document.querySelectorAll('[data-stats-tab]'));
    this._statsRowMap = new Map();
    this.elBtnOpenBestiary = document.getElementById('btn-open-bestiary');
    this.elBadgeBestiary = document.getElementById('badge-bestiary');
    this.elModalBestiaryProgress = document.getElementById('modal-bestiary-progress');
    this.elBestiaryDetail = document.getElementById('bestiary-detail');
    this.elBestiaryGrid = document.getElementById('bestiary-grid');
    this.elBestiaryTabBtns = Array.from(document.querySelectorAll('[data-bestiary-tab]'));
    this.bestiaryTab = 'all';
    this.selectedBestiaryId = 'walker';
    this.elModalMissionsProgress = document.getElementById('modal-missions-progress');
    this.elMissionsActiveCard = document.getElementById('missions-active-card');
    this.elMissionsList = document.getElementById('missions-list');
    this.elMissionsChainFill = document.getElementById('missions-chain-fill');
    this.elMissionsChainCount = document.getElementById('missions-chain-count');

    // Main Crate Station elements (Smithing Master style)
    this.elCrateStation = document.querySelector('.crate-station');
    this.elBenchArtCanvas = document.getElementById('bench-art-canvas');
    this.elBenchDefault = document.getElementById('bench-default');
    this.elBtnOpenCrateLv = document.getElementById('btn-open-crate-level');
    this.elBenchArmoryStage = document.getElementById('bench-armory-stage');
    this.elCrateTimerBar = document.getElementById('crate-timer-bar');
    this.elCrateTimerFill = document.getElementById('crate-timer-fill');
    this.elCrateLvStatus = document.getElementById('crate-lv-status');
    this.elModalCrateLvBadge = document.getElementById('modal-crate-lv-badge');
    this.elBtnUpgradeCrate = document.getElementById('btn-upgrade-crate');
    this.elCrateEvoStage = document.getElementById('crate-evo-stage');
    this.elModalCrateCurArt = document.getElementById('modal-crate-cur-art');
    this.elModalCrateNextArt = document.getElementById('modal-crate-next-art');
    this.elModalCrateNewTier = document.getElementById('modal-crate-new-tier');
    this.elModalCrateCurMulti = document.getElementById('modal-crate-cur-multi');
    this.elModalCratePerkBadge = document.getElementById('modal-crate-perk-badge');
    this.elModalCrateCurLv = document.getElementById('modal-crate-cur-lv');
    this.elModalCrateNextLv = document.getElementById('modal-crate-next-lv');
    this.elCrateOddsTable = document.getElementById('crate-odds-table');
    this.elCrateSocketsRow = document.getElementById('crate-sockets-row');
    this.elCrateReqSocket = document.getElementById('crate-req-socket');
    this.elCrateCostSocket = document.getElementById('crate-cost-socket');
    this.elModalCrateReqKicker = document.getElementById('modal-crate-req-kicker');
    this.elModalCrateCostKicker = document.getElementById('modal-crate-cost-kicker');
    this.elModalCrateReqValues = document.getElementById('modal-crate-req-values');
    this.elModalCrateWaveVal = document.getElementById('modal-crate-wave-val');
    this.elModalCrateTimeVal = document.getElementById('modal-crate-time-val');
    this.elModalCrateUpgProgress = document.getElementById('modal-crate-upg-progress');
    this.elModalCrateLiveClock = document.getElementById('modal-crate-live-clock');
    this.elModalCrateProgFill = document.getElementById('modal-crate-prog-fill');
    this.elModalCrateProgText = document.getElementById('modal-crate-prog-text');
    this.elModalCrateCostBadge = document.getElementById('modal-crate-cost-badge');
    this.elBtnMainCrate = document.getElementById('btn-main-crate');
    this.elMainChestStage = document.getElementById('main-chest-stage');
    this.elBtnCrateAuto = document.getElementById('btn-crate-auto');
    this.elBenchAutoStage = document.getElementById('bench-auto-stage');
    this.elCrateAutoIcon = document.getElementById('crate-auto-icon');
    this.elCrateAutoDot = document.getElementById('crate-auto-dot');
    this.elCrateAutoLabel = document.getElementById('crate-auto-label');
    this.elCrateAutoBadge = document.getElementById('crate-auto-badge');
    this.elGunCaseStage = document.getElementById('gun-case-stage');
    this.elCaseSparks = document.getElementById('case-sparks');
    this.elCaseRevealGun = document.getElementById('case-reveal-gun');
    this.elCaseRevealTag = document.getElementById('case-reveal-tag');
    this.elMainCrateIcon = document.getElementById('main-crate-icon');
    this.elMainCrateCount = document.getElementById('main-crate-count');
    this.elBenchWaveSide = document.getElementById('bench-wave-side');
    this.elBtnStartWave = document.getElementById('btn-start-wave');
    this.elWaveBtnKicker = document.getElementById('wave-btn-kicker');
    this.elWaveBtnMain = document.getElementById('wave-btn-main');
    this.elWaveBtnSub = document.getElementById('wave-btn-sub');
    this.elWaveSideHeader = document.getElementById('wave-side-header');
    this.elWaveBtnProgFill = document.getElementById('wave-btn-prog-fill');
    this.elLblAutoWave = document.getElementById('lbl-auto-wave');
    this.elChkAutoWave = document.getElementById('chk-auto-wave');

    // Quick Compare Card
    this.elRollCard = document.getElementById('roll-compare-card');
    this.elRollStateRibbon = document.getElementById('roll-state-ribbon');
    this.elRollGunStand = document.getElementById('roll-gun-stand');
    this.elRollImg = document.getElementById('roll-weapon-img');
    this.elRollRarity = document.getElementById('roll-rarity-badge');
    this.elRollName = document.getElementById('roll-weapon-name');
    this.elRollDelta = document.getElementById('roll-dps-delta');
    this.elRollSub = document.getElementById('roll-compare-sub');
    this.elBtnRollEquip = document.getElementById('btn-roll-equip');
    this.elBtnRollSalvage = document.getElementById('btn-roll-salvage');

    // Modals
    this.elBackdrop = document.getElementById('modal-backdrop');
    this.elArsenalBody = document.querySelector('#modal-arsenal .sheet-body');
    this.elSlotContextBar = document.getElementById('slot-context-bar');
    this.elArsenalList = document.getElementById('arsenal-list');

    // Quick Weapon Card (Battlefield Tap Popover)
    this.elQuickWeaponPopover = document.getElementById('quick-weapon-popover');
    this.elQwArrow = document.getElementById('qw-arrow');
    this.getSlotClientPoint = null;
    this.elQwSprite = document.getElementById('qw-sprite');
    this.elQwRarity = document.getElementById('qw-rarity');
    this.elQwLevel = document.getElementById('qw-level');
    this.elQwName = document.getElementById('qw-name');
    this.elBtnCloseQuickWeapon = document.getElementById('btn-close-quick-weapon');
    this.elQwStatsRow = document.getElementById('qw-stats-row');
    this.elQwDps = document.getElementById('qw-dps');
    this.elQwNextGain = document.getElementById('qw-next-gain');
    this.elQwSpecsRow = document.getElementById('qw-specs-row');
    this.elQwCopyRow = document.getElementById('qw-copy-row');
    this.elQwCopyFill = document.getElementById('qw-copy-fill');
    this.elQwCopyText = document.getElementById('qw-copy-text');
    this.elQwMilestoneTag = document.getElementById('qw-milestone-tag');
    this.elQwLockedNote = document.getElementById('qw-locked-note');
    this.elBtnQwUpgrade = document.getElementById('btn-qw-upgrade');
    this.elBtnQwOpenArsenal = document.getElementById('btn-qw-open-arsenal');
    this.elBtnQwOpenWorkshop = document.getElementById('btn-qw-open-workshop');
    this.elWorkshopWeaponBar = document.getElementById('workshop-weapon-bar');
    this.elWorkshopSelectedHero = document.getElementById('workshop-selected-hero');
    this.elWorkshopList = document.getElementById('workshop-list');
    this.elCmdHeaderRank = document.getElementById('cmd-header-rank');
    this.elCmdProfileStage = document.getElementById('cmd-profile-stage');
    this.elCmdStatsStrip = document.getElementById('cmd-stats-strip');
    this.elCmdSetBanner = document.getElementById('cmd-set-banner');
    this.elCmdRankCard = document.getElementById('cmd-rank-card');
    this.elCmdGearTabs = Array.from(document.querySelectorAll('#cmd-gear-tabs .cmd-gear-tab'));
    this.elCmdGearContent = document.getElementById('cmd-gear-content');
    this.commanderTab = 'bag';
    this._cmdPrevKey = '';
    this._lastPetHatchResult = null;
    this.bossHuntView = 'lobby';
    this.selectedBossHuntId = BOSS_HUNT_BOSSES[0]?.id || 'bone_lord';
    this.selectedBossHuntStage = null;
    this._bossExitConfirmArmed = false;
    this._bossExitConfirmTimer = null;
    this.elBhViewLobby = document.getElementById('bh-view-lobby');
    this.elBhViewRoom = document.getElementById('bh-view-room');
    this.elDungeonResetTimer = document.getElementById('dungeon-reset-timer');
    this.elDungeonLobbyTokens = document.getElementById('dungeon-lobby-tokens');
    this.elDungeonRoomTokens = document.getElementById('dungeon-room-tokens');
    this.elDungeonBossList = document.getElementById('dungeon-boss-list');
    this.elDungeonRoomBiome = document.getElementById('dungeon-room-biome');
    this.elBtnBhBack = document.getElementById('btn-bh-back');
    this.elDungeonBossImg = document.getElementById('dungeon-boss-img');
    this.elDungeonBossName = document.getElementById('dungeon-boss-name');
    this.elDungeonRoomTimerTxt = document.getElementById('dungeon-room-timer-txt');
    this.elDungeonLockBanner = document.getElementById('dungeon-lock-banner');
    this.elDungeonStageGrid = document.getElementById('dungeon-stage-grid');
    this.elDungeonMyDps = document.getElementById('dungeon-my-dps');
    this.elDungeonRecDps = document.getElementById('dungeon-rec-dps');
    this.elDungeonPowerBadge = document.getElementById('dungeon-power-badge');
    this.elDungeonGaugeNeedle = document.getElementById('dungeon-gauge-needle');
    this.elDungeonRoomMech = document.getElementById('dungeon-room-mech');
    this.elBtnSummonBoss = document.getElementById('btn-summon-boss');
    this.elBtnSummonBossText = document.getElementById('btn-summon-boss-text');
    this.elBtnSweepBoss = document.getElementById('btn-sweep-boss');
    this.elBtnSweepBossText = document.getElementById('btn-sweep-boss-text');
    this.elBtnBossHuntExit = document.getElementById('btn-boss-hunt-exit');
    this.elBtnBossHuntExitText = document.getElementById('btn-boss-hunt-exit-text');
    this.elBtnResetSave = document.getElementById('btn-reset-save');
    this.elModalAutoMultiBadge = document.getElementById('modal-auto-multi-badge');
    this.elCrateAutoTierGrid = document.getElementById('crate-auto-tier-grid');
    this.elModalAutoTierHint = document.getElementById('modal-auto-tier-hint');
    this.elAutoRaritySection = document.getElementById('auto-rarity-section');
    this.elCrateAutoRarityGrid = document.getElementById('crate-auto-rarity-grid');
    this.elModalAutoNote = document.getElementById('modal-auto-note');
    this.elBtnStartAutoCrate = document.getElementById('btn-start-auto-crate');
    this.elBtnAutoGoCrateLv = document.getElementById('btn-auto-go-crate-lv');
    this.elNavModalBtns = Array.from(document.querySelectorAll('.nav-btn[data-modal]'));

    if (this.elMainChestStage) {
      const { glowEl, closedImg, openImg } = createBenchWeaponChestNodes();
      this.elMainChestStage.replaceChildren(glowEl, closedImg, openImg);
    }
    this._benchBgKey = '';
    this._benchAutoArtKey = '';
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.lowFx = String(Boolean(this.state.lowFxMode));
    }
    if (typeof ResizeObserver !== 'undefined' && this.elCrateStation) {
      this._benchRo = new ResizeObserver(() => this.renderBenchBackground());
      this._benchRo.observe(this.elCrateStation);
    }
    this.renderBenchBackground(true);

    this.bindEvents();
    this.refreshAll();
    if (this.state.pendingRoll?.weaponId && WEAPONS_BY_ID[this.state.pendingRoll.weaponId]) {
      this.showRolledWeaponCard(WEAPONS_BY_ID[this.state.pendingRoll.weaponId], true);
      this.refreshBench();
    }
    this.scheduleModalPrewarm();
  }

  scheduleModalPrewarm() {
    const run = () => {
      if (this.activeModalId) return;
      if (this._arsenalCardMap.size === 0) this.renderArsenal();
      if (this._wsChipMap.size === 0) this.renderWorkshop();
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 1200 });
    } else {
      setTimeout(run, 700);
    }
  }

  isArcadeTheme() {
    return true;
  }

  getWeaponUiSrc(def) {
    return getArcadeWeaponDataUrl(def.id);
  }

  resetCaches() {
    this._hudCache = Object.create(null);
    this._bossCache = Object.create(null);
    this._barricadeCache = Object.create(null);
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.lowFx = String(Boolean(this.state?.lowFxMode));
    }
    this._benchCrateArtLv = 0;
    this._benchAutoArtKey = '';
    this._benchBgKey = '';
    this._arsenalOrderKey = '';
    this._wsChipOrderKey = '';
    this._crateEvoKey = '';
    this.renderBenchBackground(true);
    if (this._arsenalSummaryRefs) {
      this._arsenalSummaryRefs.prevKey = '';
    }
    for (const refs of this._arsenalCardMap.values()) refs.prevKey = '';
    for (const refs of this._wsChipMap.values()) refs.prevKey = '';
    if (this._wsHeroRefs) this._wsHeroRefs.prevKey = '';
    for (const refs of this._commanderRowMap.values()) refs.prevKey = '';
    if (this._crateOddsRows) {
      for (const refs of this._crateOddsRows) refs.prevKey = '';
    }
    if (this._missionHeroRefs) this._missionHeroRefs.prevKey = '';
    for (const refs of this._missionRowMap.values()) refs.prevKey = '';
  }

  bindEvents() {
    this.elBtnSound?.addEventListener('click', () => {
      this.state.muted = !this.state.muted;
      sound.setMuted(this.state.muted);
      saveState(this.state);
      this.refreshHud();
      if (!this.state.muted) sound.playCoin();
    });

    this.elChkSettingSound?.addEventListener('change', () => {
      const enabled = Boolean(this.elChkSettingSound.checked);
      this.state.muted = !enabled;
      sound.setMuted(this.state.muted);
      if (enabled && (this.state.soundVolume ?? 1) <= 0) {
        this.state.soundVolume = 0.5;
        sound.setVolume(0.5);
      }
      saveState(this.state);
      this.renderSettingsModal();
      this.refreshHud();
      if (enabled) sound.playCoin();
    });

    this.elRangeSettingVolume?.addEventListener('input', () => {
      const pct = Math.max(0, Math.min(100, Number(this.elRangeSettingVolume.value) || 0));
      const vol = pct / 100;
      this.state.soundVolume = vol;
      if (pct > 0 && this.state.muted) {
        this.state.muted = false;
        sound.setMuted(false);
      } else if (pct === 0) {
        this.state.muted = true;
        sound.setMuted(true);
      }
      sound.setVolume(vol);
      this.renderSettingsModal();
    });

    this.elRangeSettingVolume?.addEventListener('change', () => {
      saveState(this.state);
      this.refreshHud();
      if (!this.state.muted && (this.state.soundVolume ?? 1) > 0) {
        sound.playLatchClick();
      }
    });

    this.elChkSettingDmgNums?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingDmgNums.checked);
      this.state.showDamageNumbers = on;
      sound.playSwitch(on);
      saveState(this.state);
      this.renderSettingsModal();
    });

    this.elChkSettingCompactNums?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingCompactNums.checked);
      this.state.compactDamageNumbers = on;
      sound.playSwitch(on);
      saveState(this.state);
      this.renderSettingsModal();
    });

    this.elChkSettingShake?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingShake.checked);
      this.state.screenShakeEnabled = on;
      if (!on && this.engine) this.engine.screenShake = 0;
      sound.playSwitch(on);
      saveState(this.state);
      this.renderSettingsModal();
    });

    this.elChkSettingFireShake?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingFireShake.checked);
      this.state.weaponFireShakeEnabled = on;
      if (!on && this.engine) this.engine.screenShake = 0;
      sound.playSwitch(on);
      saveState(this.state);
      this.renderSettingsModal();
    });

    this.elChkSettingLowFx?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingLowFx.checked);
      this.state.lowFxMode = on;
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.lowFx = String(on);
      }
      this.renderBenchBackground(true);
      sound.playSwitch(on);
      saveState(this.state);
      this.renderSettingsModal();
    });

    this.elBtnSpeed.addEventListener('click', () => {
      this.state.speedMult = this.state.speedMult === 1 ? 2 : 1;
      saveState(this.state);
      this.refreshHud();
      this.showToast('Oyun Hızı', {
        type: this.state.speedMult === 2 ? 'speed-2x' : 'speed-1x',
        icon: 'bolt',
        key: 'speed',
        badge: `${this.state.speedMult}X`,
        duration: 1550,
      });
    });

    this.elBtnSettings.addEventListener('click', () => {
      this.openModal('modal-settings');
    });

    this.elBtnOpenCrateLv.addEventListener('click', () => this.openModal('modal-crate-level'));
    this.elBtnUpgradeCrate.addEventListener('click', () => this.upgradeCrateLevel());
    this.elBtnMainCrate.addEventListener('click', () => this.rollMainCrate());
    this.elBtnCrateAuto?.addEventListener('click', () => this.onAutoCrateBtnClick());
    this.elBtnStartAutoCrate?.addEventListener('click', () => this.startAutoCrate());
    this.elBtnAutoGoCrateLv?.addEventListener('click', () => this.openModal('modal-crate-level'));
    this.elBtnWaveFarm?.addEventListener('click', () => {
      if (this.engine.isSummonedBoss) {
        this.showToast('⚠️ Boss Avı sırasında dalga değiştirilemez!');
        return;
      }
      const wave = this.state.wave || 1;
      const maxWave = Math.max(wave, this.state.maxWave || wave);
      const isFarming = Boolean(this.state.isFarmingWave) && wave < maxWave;
      const ok = isFarming ? this.engine.returnToPeakWave() : this.engine.enterFarmPreviousWave();
      if (ok) {
        sound.playSwitch(!isFarming);
        saveState(this.state);
        this.refreshAll();
      }
    });
    this.elBtnOpenMissions?.addEventListener('click', () => this.openModal('modal-missions'));
    this.elBtnOpenFormation?.addEventListener('click', () => {
      if (!this.isFormationUnlocked()) {
        sound.playError();
        this.showToast(`🔒 Dizilim & Taktik Dalga ${FORMATION_UNLOCK_WAVE}'de açılır!`);
        return;
      }
      this.openModal('modal-formation');
    });
    this.elFormationPresetBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-preset-idx'));
        this.switchFormationPreset(idx);
      });
    });
    this.elInputFormationName?.addEventListener('input', () => {
      const draft = this._formDraft;
      if (!draft) return;
      const preset = draft.presets[draft.activeIndex];
      if (!preset) return;
      const val = String(this.elInputFormationName.value || '').slice(0, 18);
      preset.name = val || `Dizilim ${draft.activeIndex + 1}`;
      this._updateFormationSaveButton();
    });
    this.elInputFormationName?.addEventListener('blur', () => {
      const draft = this._formDraft;
      if (!draft) return;
      const preset = draft.presets[draft.activeIndex];
      if (!preset) return;
      const trimmed = String(this.elInputFormationName.value || '').trim().slice(0, 18);
      preset.name = trimmed || `Dizilim ${draft.activeIndex + 1}`;
      this.elInputFormationName.value = preset.name;
      this._updateFormationSaveButton();
    });
    this.elBtnFormationReset?.addEventListener('click', () => this.resetActiveFormation());
    this.elBtnFormationSave?.addEventListener('click', () => this.saveAndApplyFormationDraft());
    this.elBtnOpenStats?.addEventListener('click', () => this.openModal('modal-combat-stats'));
    this.elBtnOpenBestiary?.addEventListener('click', () => this.openModal('modal-bestiary'));
    this.elBestiaryTabBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.getAttribute('data-bestiary-tab');
        const picked = raw === 'unit' || raw === 'boss' ? raw : 'all';
        if (this.bestiaryTab === picked) return;
        this.bestiaryTab = picked;
        sound.playLatchClick();
        this.renderBestiaryModal();
      });
    });
    this.elStatsTabBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = btn.getAttribute('data-stats-tab') === 'dps' ? 'dps' : 'live';
        if (this.combatStatsTab === picked) return;
        this.combatStatsTab = picked;
        sound.playLatchClick();
        this.renderCombatStatsModal();
      });
    });

    this.elBtnRollEquip.addEventListener('click', () => this.acceptPendingRoll());
    this.elBtnRollSalvage.addEventListener('click', () => this.salvagePendingRoll());

    this.elBtnStartWave.addEventListener('click', () => {
      this.closeModal();
      this.engine.startWave(false);
    });

    this.elChkAutoWave.checked = this.state.autoWave;
    this.elLblAutoWave?.classList.toggle('is-on', Boolean(this.state.autoWave));
    this.elChkAutoWave.addEventListener('change', () => {
      this.state.autoWave = this.elChkAutoWave.checked;
      if (!this.state.autoWave && this.engine) {
        this.engine.autoWaveTimer = 0;
        this.engine.restartDelay = 0;
      }
      this.elLblAutoWave?.classList.toggle('is-on', Boolean(this.state.autoWave));
      sound.playSwitch(this.state.autoWave);
      saveState(this.state);
      this.refreshWaveControls();
    });

    this.elNavModalBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-modal');
        if (this.activeModalId === target) {
          this.closeModal();
        } else {
          this.activeSlotIndex = null;
          this.engine.selectedSlotIndex = null;
          this.openModal(target);
        }
      });
    });

    this.elCmdGearTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.getAttribute('data-cmd-tab') || 'bag';
        if (this.commanderTab !== nextTab) {
          this.commanderTab = nextTab;
          this._cmdPrevKey = '';
          this.renderCommanderUpgrades();
        }
      });
    });

    this.elQuickWeaponPopover?.addEventListener('click', (e) => {
      if (performance.now() - this._quickWeaponOpenedAt < 250) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
    this.elBtnCloseQuickWeapon?.addEventListener('click', () => {
      sound.playLatchClick();
      this.closeQuickWeaponCard();
    });
    document.addEventListener('pointerup', (e) => {
      if (this.quickWeaponSlotIndex === null || this.activeModalId) return;
      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('#quick-weapon-popover') || target.closest('#game-canvas')) return;
      }
      this.closeQuickWeaponCard();
    });
    this.elBtnQwUpgrade?.addEventListener('click', () => {
      if (this.quickWeaponSlotIndex === null) return;
      const slot = this.state.slots[this.quickWeaponSlotIndex];
      if (slot) this.upgradeWeaponFromArsenal(slot.weaponId);
    });
    this.elBtnQwOpenArsenal?.addEventListener('click', () => {
      const slotIndex = this.quickWeaponSlotIndex;
      this.closeQuickWeaponCard(false);
      if (slotIndex !== null) {
        sound.playLatchClick();
        this.openSlotPlacement(slotIndex);
      }
    });
    this.elBtnQwOpenWorkshop?.addEventListener('click', () => {
      const slot = this.quickWeaponSlotIndex !== null ? this.state.slots[this.quickWeaponSlotIndex] : null;
      const weaponId = slot?.weaponId || 'pistol';
      this.closeQuickWeaponCard(true);
      sound.playLatchClick();
      this.openWorkshopForWeapon(weaponId);
    });

    this.elBackdrop.addEventListener('click', () => this.closeModal());
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeModal());
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.activeModalId) this.closeModal();
        else if (this.quickWeaponSlotIndex !== null) this.closeQuickWeaponCard();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') this.flushQueuedSave();
    });
    window.addEventListener('pagehide', () => this.flushQueuedSave());
    window.addEventListener('beforeunload', () => this.flushQueuedSave());

    this.elBtnBhBack?.addEventListener('click', () => {
      sound.playLatchClick();
      this.bossHuntView = 'lobby';
      this.refreshDungeonModal();
    });
    this.elBtnSummonBoss?.addEventListener('click', () => this.startSelectedBossHunt());
    this.elBtnSweepBoss?.addEventListener('click', () => this.sweepSelectedBossHunt());
    this.elBtnBossHuntExit?.addEventListener('click', () => {
      if (!this.engine.bossHunt) return;
      if (!this._bossExitConfirmArmed) {
        this._bossExitConfirmArmed = true;
        this.elBtnBossHuntExit.classList.add('is-confirming');
        if (this.elBtnBossHuntExitText) this.elBtnBossHuntExitText.textContent = 'Emin misin? (Hak yanar)';
        if (this._bossExitConfirmTimer) clearTimeout(this._bossExitConfirmTimer);
        this._bossExitConfirmTimer = setTimeout(() => this.disarmBossExitConfirm(), 4000);
        return;
      }
      this.disarmBossExitConfirm();
      this.engine.abortBossHunt();
      this.refreshAll();
    });

    this.elBtnResetSave.addEventListener('click', () => {
      if (!this._resetConfirmArmed) {
        this._resetConfirmArmed = true;
        this.elBtnResetSave.classList.add('is-confirming');
        this.elBtnResetSave.textContent = 'Emin misin? Tekrar Tıkla';
        if (this._resetConfirmTimer) clearTimeout(this._resetConfirmTimer);
        this._resetConfirmTimer = setTimeout(() => this.disarmResetConfirm(), 5000);
        return;
      }
      this.disarmResetConfirm();
      this.stopAutoCrate(false);
      if (this._saveTimer) {
        clearTimeout(this._saveTimer);
        this._saveTimer = null;
      }
      clearSave();
      const fresh = createDefaultState();
      this.resetCrateAnimation();
      this.pendingRoll = null;
      this.closeModal();
      this.onStateReset(fresh);
      this.showToast('🔄 Oyun kaydı sıfırlandı');
    });
  }

  disarmResetConfirm() {
    this._resetConfirmArmed = false;
    if (this._resetConfirmTimer) {
      clearTimeout(this._resetConfirmTimer);
      this._resetConfirmTimer = null;
    }
    if (this.elBtnResetSave) {
      this.elBtnResetSave.classList.remove('is-confirming');
      this.elBtnResetSave.textContent = 'Kaydı Sıfırla';
    }
  }

  getDetailedPowerStats() {
    const bonuses = computeCommanderBonuses(this.state);
    const wave = this.state.wave || 1;
    const isBossWave = wave % 10 === 0;
    const armyMult = bonuses.armyDmgMult * bonuses.armyFireRateMult;
    let scaledTurretDps = 0;
    let barricadeReachDps = 0;
    const weaponEntries = [];
    for (const slot of this.state.slots) {
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;
      const spec = getWeaponSpecBonuses(def.id, slot.level, this.state.weaponSpecs);
      const effRange = def.range * (1 + (spec.rangePct || 0));
      const slotY = SLOT_START_Y + slot.row * SLOT_SPACING_Y;
      const effRawDps = getWeaponEffectiveWaveDps(def, slot.level, this.state.weaponSpecs, wave, bonuses, {
        slotRow: slot.row,
        includePersonalCc: false,
      });
      const effScaledDps = Math.round(effRawDps * armyMult);
      scaledTurretDps += effScaledDps;
      if (Math.hypot(121, (LANE_BASE_Y - 16) - slotY) <= effRange) {
        barricadeReachDps += effScaledDps;
      }
      weaponEntries.push({
        id: def.id,
        def,
        level: slot.level,
        dps: effScaledDps,
      });
    }
    const cmdShot = getCommanderBarricadeShotDamage(this.state, bonuses);
    const cmdCritChance = Math.min(0.95, (bonuses.critChance || 0) / 100);
    const cmdCritMult = Math.max(1.8, bonuses.critDmgMult || 1.8);
    const cmdCritFactor = cmdCritChance > 0 ? 1 + cmdCritChance * (cmdCritMult - 1) : 1;
    const count = 6 + Math.min(34, Math.floor(Math.max(1, wave) * 2.3));
    const density = Math.max(0.2, Math.min(1, (count - 4) / 36));
    const stageProf = getStageWaveProfile(wave);
    const regMix = stageProf.regInfo.region.enemyMix;
    const pArmoredWave = regMix ? (regMix.armored || 0) : (wave >= 4 ? 0.24 : 0);
    const magmaShareWave = stageProf.signatureType === 'magma_brute' ? stageProf.signatureShare : 0;
    const cmdArmorShare = Math.min(0.45, pArmoredWave * (1 - stageProf.signatureShare) * 0.20 + magmaShareWave * 0.30);
    const cmdArmorFactor = Math.max(0.55, 1 - cmdArmorShare);

    const cmdSplash = bonuses.cmdSplash || 0;
    const cmdPierce = bonuses.cmdPierce || 0;
    const cmdMultiTarget = cmdSplash > 0
      ? 1 + Math.min(2.10, (cmdSplash / 26) * density)
      : (cmdPierce > 0 ? 1 + Math.min(1.40, Math.sqrt(cmdPierce) * 0.50 * density) : 1);
    const cmdWaveTargetFactor = isBossWave
      ? (0.35 * cmdMultiTarget + 0.65 * (bonuses.bossDmgMult || 1))
      : cmdMultiTarget;
    const cmdDps = Math.round(
      cmdShot * bonuses.cmdFireRate * bonuses.armyFireRateMult *
      cmdCritFactor * cmdArmorFactor * cmdWaveTargetFactor * 0.92
    );
    const rawTotalDps = scaledTurretDps + cmdDps;
    barricadeReachDps += cmdDps;
    const barricadeReachShare = rawTotalDps > 0 ? barricadeReachDps / rawTotalDps : 1;
    const defenseWindow = computeTeamDefenseWindowMult(this.state, wave, bonuses, { barricadeReachShare });
    const totalDps = Math.round(rawTotalDps * defenseWindow.mult);
    return {
      totalDps,
      rawTotalDps,
      scaledTurretDps,
      cmdDps,
      armyMult,
      defenseMult: defenseWindow.mult,
      barricadeReachShare,
      bonuses,
      weaponEntries,
    };
  }

  getTotalEquippedDps() {
    return this.getDetailedPowerStats().totalDps;
  }

  openQuickWeaponCard(slotIndex) {
    if (this.activeModalId) return;
    const slot = this.state.slots[slotIndex];
    if (!slot) return;
    sound.playLatchClick();
    this.quickWeaponSlotIndex = slotIndex;
    this.engine.selectedSlotIndex = slotIndex;
    this._quickWeaponPrevKey = '';
    this._quickWeaponOpenedAt = performance.now();
    this.elQuickWeaponPopover?.classList.remove('hidden');
    this.renderQuickWeaponCard(true);
    this.positionQuickWeaponCard();
  }

  closeQuickWeaponCard(clearSelected = true) {
    if (
      this.quickWeaponSlotIndex === null &&
      (!this.elQuickWeaponPopover || this.elQuickWeaponPopover.classList.contains('hidden'))
    ) {
      if (clearSelected && this.engine) this.engine.selectedSlotIndex = null;
      return;
    }
    this.quickWeaponSlotIndex = null;
    this._quickWeaponPrevKey = '';
    this._quickWeaponOpenedAt = 0;
    if (this.elQuickWeaponPopover) {
      this.elQuickWeaponPopover.classList.add('hidden');
      this.elQuickWeaponPopover.classList.remove('is-side-dock', 'is-dock-left', 'is-dock-right', 'is-compact-wing');
      this.elQuickWeaponPopover.style.width = '';
      this.elQuickWeaponPopover.style.left = '';
      this.elQuickWeaponPopover.style.top = '';
      this.elQuickWeaponPopover.style.bottom = '';
      this.elQuickWeaponPopover.style.transform = '';
    }
    if (clearSelected && this.engine) {
      this.engine.selectedSlotIndex = null;
    }
  }

  positionQuickWeaponCard() {
    const pop = this.elQuickWeaponPopover;
    if (this.quickWeaponSlotIndex === null || !pop || pop.classList.contains('hidden')) return;
    const slot = this.state.slots[this.quickWeaponSlotIndex];
    const shellRect = this.elApp?.getBoundingClientRect();
    if (!slot || !shellRect) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const side = slot.side === 'right' ? 'right' : 'left';
    const gap = 10;
    const outerMargin = 8;
    const availableWing = side === 'right'
      ? (vw - shellRect.right - gap - outerMargin)
      : (shellRect.left - gap - outerMargin);

    if (availableWing >= 165) {
      const cardW = Math.min(310, Math.floor(availableWing));
      pop.classList.add('is-side-dock');
      pop.classList.toggle('is-dock-left', side === 'left');
      pop.classList.toggle('is-dock-right', side === 'right');
      pop.classList.toggle('is-compact-wing', cardW < 255);
      pop.style.width = `${cardW}px`;

      const popH = pop.offsetHeight || 205;
      const pt = this.getSlotClientPoint ? this.getSlotClientPoint(slot) : null;
      const anchorY = pt ? pt.y : (shellRect.top + shellRect.height * 0.45);
      const top = Math.max(14, Math.min(vh - popH - 14, Math.round(anchorY - popH / 2)));
      const left = side === 'right'
        ? Math.round(shellRect.right + gap)
        : Math.round(shellRect.left - gap - cardW);

      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
      pop.style.bottom = 'auto';
      pop.style.transform = 'none';

      if (this.elQwArrow) {
        const arrowTop = Math.max(22, Math.min(popH - 22, Math.round(anchorY - top)));
        this.elQwArrow.style.top = `${arrowTop}px`;
      }
    } else {
      pop.classList.remove('is-side-dock', 'is-dock-left', 'is-dock-right', 'is-compact-wing');
      pop.style.width = '';
      pop.style.left = '';
      pop.style.top = '';
      pop.style.bottom = '';
      pop.style.transform = '';
      if (this.elQwArrow) {
        this.elQwArrow.style.top = '';
      }
    }
  }

  renderQuickWeaponCard(force = false) {
    if (this.quickWeaponSlotIndex === null || !this.elQuickWeaponPopover) return;
    const slot = this.state.slots[this.quickWeaponSlotIndex];
    const def = slot ? WEAPONS_BY_ID[slot.weaponId] : null;
    if (!slot || !def) {
      this.closeQuickWeaponCard(true);
      return;
    }

    const rar = RARITIES[def.rarity];
    const barBg = RARITY_BAR_BACKGROUNDS[def.rarity] || rar.color;
    const isUnlocked = Boolean(slot.unlocked && slot.level >= 1);
    const arcadeThemeNow = this.isArcadeTheme();
    const copies = isUnlocked ? (slot.copies || 0) : 0;
    const req = isUnlocked ? getWeaponUpgradeRequirement(def, slot.level) : null;
    const hasCopies = Boolean(req && copies >= req.copies);
    const canUpgrade = Boolean(req && hasCopies && this.state.gold >= req.goldCost);
    const isMilestoneNext = Boolean(req?.isMilestoneNext);
    const shownDps = isUnlocked ? getWeaponDps(def, slot.level, this.state.workshop, this.state.weaponSpecs) : 0;
    const nextDps = req ? getWeaponDps(def, slot.level + 1, this.state.workshop, this.state.weaponSpecs) : shownDps;
    const dpsGain = Math.max(0, nextDps - shownDps);
    const activeSpecs = isUnlocked ? getActiveWeaponSpecs(def.id, slot.level, this.state.weaponSpecs) : [];
    const unpickedSpecs = isUnlocked ? getUnpickedWeaponSpecCount(def.id, slot.level, this.state.weaponSpecs) : 0;
    const specSig = activeSpecs.map((s) => `${s.tier}:${s.opt.id}`).join(',');

    const curPriority = isUnlocked ? getWeaponTargetPriority(this.state, def.id) : 'first';
    const key = [
      slot.index,
      def.id,
      isUnlocked ? slot.level : 0,
      copies,
      canUpgrade ? 2 : hasCopies ? 1 : 0,
      req ? req.goldCost : 0,
      isMilestoneNext ? 1 : 0,
      arcadeThemeNow ? 1 : 0,
      shownDps,
      dpsGain,
      specSig,
      unpickedSpecs,
      curPriority,
    ].join('|');

    if (!force && this._quickWeaponPrevKey === key) return;
    this._quickWeaponPrevKey = key;

    this.elQuickWeaponPopover.style.setProperty('--card-color', rar.color);
    this.elQuickWeaponPopover.classList.toggle('is-locked', !isUnlocked);
    this.elQuickWeaponPopover.classList.toggle('is-milestone-next', isMilestoneNext);

    if (this.elQwSprite) {
      const nextSrc = this.getWeaponUiSrc(def);
      if (this.elQwSprite.getAttribute('src') !== nextSrc) {
        this.elQwSprite.src = nextSrc;
      }
      this.elQwSprite.alt = def.name;
      this.elQwSprite.style.filter = (!arcadeThemeNow && isUnlocked && def.tintFilter)
        ? `${def.tintFilter} drop-shadow(0 3px 3px rgba(0, 0, 0, 0.8))`
        : '';
    }

    if (this.elQwRarity) {
      this.elQwRarity.style.background = barBg;
      this.elQwRarity.textContent = rar.label;
    }

    if (this.elQwLevel) {
      this.elQwLevel.classList.toggle('locked', !isUnlocked);
      if (!isUnlocked) {
        this.elQwLevel.textContent = '🔒 KİLİTLİ';
      } else {
        this.elQwLevel.textContent = slot.level >= MAX_WEAPON_LEVEL ? '★ MAX' : `Sv. ${slot.level}`;
      }
    }

    if (this.elQwName) {
      this.elQwName.textContent = def.name;
    }

    if (!isUnlocked) {
      this.elQwStatsRow?.classList.add('hidden');
      this.elQwSpecsRow?.classList.add('hidden');
      this.elQwPriorityRow?.classList.add('hidden');
      this.elQwCopyRow?.classList.add('hidden');
      this.elBtnQwUpgrade?.classList.add('hidden');
      this.elBtnQwOpenWorkshop?.classList.add('hidden');
      this.elQwLockedNote?.classList.remove('hidden');
      if (this.elBtnQwOpenArsenal) {
        this.elBtnQwOpenArsenal.textContent = "Cephanelik'te Gör";
      }
      this.positionQuickWeaponCard();
      return;
    }

    const curMode = getWeaponTargetPriority(this.state, def.id);
    if (this.elQwPriorityRow) {
      const pFrag = document.createDocumentFragment();
      for (const mode of TARGET_PRIORITY_MODES) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `qw-prio-pill${curMode === mode.id ? ' is-active' : ''}`;
        pb.textContent = mode.short;
        pb.title = `Hedef Önceliği: ${mode.label}`;
        pb.setAttribute('aria-pressed', String(curMode === mode.id));
        pb.addEventListener('click', (e) => {
          e.stopPropagation();
          this.setWeaponTargetPriority(def.id, mode.id);
        });
        pFrag.appendChild(pb);
      }
      this.elQwPriorityRow.replaceChildren(pFrag);
      this.elQwPriorityRow.classList.remove('hidden');
    }
    this.elQwStatsRow?.classList.remove('hidden');
    this.elQwLockedNote?.classList.add('hidden');
    if (this.elBtnQwOpenWorkshop) {
      this.elBtnQwOpenWorkshop.classList.remove('hidden');
      this.elBtnQwOpenWorkshop.classList.toggle('has-unpicked', unpickedSpecs > 0);
      this.elBtnQwOpenWorkshop.textContent = unpickedSpecs > 0
        ? `★ Atölye (${unpickedSpecs})`
        : 'Atölye • Ağaç';
    }
    if (this.elQwSpecsRow) {
      if (activeSpecs.length > 0) {
        const frag = document.createDocumentFragment();
        for (const item of activeSpecs) {
          const chip = document.createElement('span');
          chip.className = 'qw-spec-chip';
          chip.textContent = `${item.opt.icon} ${item.opt.name}`;
          frag.appendChild(chip);
        }
        this.elQwSpecsRow.replaceChildren(frag);
        this.elQwSpecsRow.classList.remove('hidden');
      } else {
        this.elQwSpecsRow.replaceChildren();
        this.elQwSpecsRow.classList.add('hidden');
      }
    }
    if (this.elBtnQwOpenArsenal) {
      this.elBtnQwOpenArsenal.textContent = "Cephanelik'te Aç";
    }

    if (this.elQwDps) {
      this.elQwDps.textContent = `${shownDps.toLocaleString('tr-TR')} DPS`;
    }

    if (this.elQwNextGain) {
      if (req && dpsGain > 0) {
        this.elQwNextGain.classList.remove('hidden');
        this.elQwNextGain.classList.toggle('is-milestone', isMilestoneNext);
        this.elQwNextGain.textContent = isMilestoneNext
          ? `⚡ +${dpsGain.toLocaleString('tr-TR')} DPS • ×1.45`
          : `+${dpsGain.toLocaleString('tr-TR')} DPS`;
      } else {
        this.elQwNextGain.classList.add('hidden');
        this.elQwNextGain.classList.remove('is-milestone');
      }
    }

    if (!req) {
      this.elQwCopyRow?.classList.remove('hidden');
      if (this.elQwCopyFill) {
        this.elQwCopyFill.style.width = '100%';
        this.elQwCopyFill.classList.add('is-full');
      }
      if (this.elQwCopyText) this.elQwCopyText.textContent = '★ MAX';
      this.elQwMilestoneTag?.classList.add('hidden');
      if (this.elBtnQwUpgrade) {
        this.elBtnQwUpgrade.classList.remove('hidden', 'is-ready', 'is-milestone');
        this.elBtnQwUpgrade.disabled = true;
        this.elBtnQwUpgrade.textContent = '★ Maksimum Seviye';
      }
      this.positionQuickWeaponCard();
      return;
    }

    this.elQwCopyRow?.classList.remove('hidden');
    const copyPct = Math.max(0, Math.min(100, (copies / req.copies) * 100));
    if (this.elQwCopyFill) {
      this.elQwCopyFill.style.width = `${copyPct}%`;
      this.elQwCopyFill.classList.toggle('is-full', hasCopies);
    }
    if (this.elQwCopyText) {
      this.elQwCopyText.textContent = `${copies}/${req.copies}`;
    }

    if (this.elQwMilestoneTag) {
      if (isMilestoneNext) {
        this.elQwMilestoneTag.classList.remove('hidden');
        if (arcadeThemeNow) {
          this.elQwMilestoneTag.replaceChildren(
            createArcadeBoltSvg(),
            document.createTextNode(` Sv.${req.nextLevel} ×1.45`)
          );
        } else {
          this.elQwMilestoneTag.textContent = `⚡ Sv.${req.nextLevel} ×1.45`;
        }
      } else {
        this.elQwMilestoneTag.classList.add('hidden');
      }
    }

    if (this.elBtnQwUpgrade) {
      this.elBtnQwUpgrade.classList.remove('hidden');
      this.elBtnQwUpgrade.classList.toggle('is-ready', canUpgrade);
      this.elBtnQwUpgrade.classList.toggle('is-milestone', isMilestoneNext);
      this.elBtnQwUpgrade.disabled = !canUpgrade;

      const goldLabel = req.goldCost >= 100000
        ? formatCompactGold(req.goldCost)
        : req.goldCost.toLocaleString('tr-TR');

      if (canUpgrade) {
        const actionPrefix = isMilestoneNext ? 'Terfi Et' : 'Yükselt';
        if (arcadeThemeNow) {
          const coinImg = document.createElement('img');
          coinImg.className = 'arcade-btn-coin';
          coinImg.src = getArcadeCoinDataUrl();
          coinImg.alt = '';
          coinImg.setAttribute('aria-hidden', 'true');
          this.elBtnQwUpgrade.replaceChildren(
            document.createTextNode(`${actionPrefix} • ${goldLabel} `),
            coinImg
          );
        } else {
          this.elBtnQwUpgrade.textContent = `${actionPrefix} • ${goldLabel} 🪙`;
        }
      } else if (hasCopies) {
        if (arcadeThemeNow) {
          const coinImg = document.createElement('img');
          coinImg.className = 'arcade-btn-coin';
          coinImg.src = getArcadeCoinDataUrl();
          coinImg.alt = '';
          coinImg.setAttribute('aria-hidden', 'true');
          this.elBtnQwUpgrade.replaceChildren(
            document.createTextNode(`${goldLabel} `),
            coinImg,
            document.createTextNode(' Gerekli')
          );
        } else {
          this.elBtnQwUpgrade.textContent = `${goldLabel} 🪙 Gerekli`;
        }
      } else {
        this.elBtnQwUpgrade.textContent = `${copies}/${req.copies} Kopya Gerekli`;
      }
    }
    this.positionQuickWeaponCard();
  }

  openSlotPlacement(slotIndex) {
    const slot = this.state.slots[slotIndex];
    if (!slot) return;
    this.activeSlotIndex = slotIndex;
    this.engine.selectedSlotIndex = slotIndex;
    this.openModal('modal-arsenal');

    if (this.elArsenalBody) {
      this.elArsenalBody.scrollTop = 0;
    }
    for (const refs of this._arsenalCardMap.values()) {
      refs.card.classList.remove('is-spotlight-pulse');
    }
    const targetRefs = this._arsenalCardMap.get(slot.weaponId);
    if (targetRefs?.card) {
      void targetRefs.card.offsetWidth;
      targetRefs.card.classList.add('is-spotlight-pulse');
      if (this._arsenalSpotlightTimer) clearTimeout(this._arsenalSpotlightTimer);
      this._arsenalSpotlightTimer = setTimeout(() => {
        this._arsenalSpotlightTimer = null;
        targetRefs.card.classList.remove('is-spotlight-pulse');
      }, 1250);
    }
  }

  _setText(el, key, val) {
    if (!el || this._hudCache[key] === val) return;
    this._hudCache[key] = val;
    el.textContent = val;
  }

  _setWidth(el, key, val) {
    if (!el || this._hudCache[key] === val) return;
    this._hudCache[key] = val;
    el.style.width = val;
  }

  queueSave() {
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(() => {
      this._saveTimer = null;
      saveState(this.state);
    }, 40);
  }

  flushQueuedSave() {
    if (!this._saveTimer) return;
    clearTimeout(this._saveTimer);
    this._saveTimer = null;
    saveState(this.state);
  }

  markHudDirty() {
    this._hudDirty = true;
  }

  markWaveDirty() {
    this._waveDirty = true;
  }

  flushPendingHud(nowTs = performance.now(), force = false) {
    const interval = this.activeModalId ? 150 : 100;
    if (!force && nowTs - this._lastHudFlushTs < interval) return;
    if (this._hudDirty) {
      this._hudDirty = false;
      this._waveDirty = false;
      this._lastHudFlushTs = nowTs;
      this.refreshHud();
    } else if (this._waveDirty) {
      this._waveDirty = false;
      this._lastHudFlushTs = nowTs;
      this.refreshWaveControls();
    }
    this.refreshBarricadeHud();
    if (this.activeModalId === 'modal-combat-stats' && (force || (this.combatStatsTab === 'live' && nowTs - this._lastStatsFlushTs >= 220))) {
      this._lastStatsFlushTs = nowTs;
      this.renderCombatStatsModal();
    }
  }

  isFormationUnlocked() {
    return Math.max(this.state.wave || 1, this.state.maxWave || 1) >= FORMATION_UNLOCK_WAVE;
  }

  openModal(modalId) {
    if (modalId === 'modal-formation' && !this.isFormationUnlocked()) {
      sound.playError();
      this.showToast(`🔒 Dizilim & Taktik Dalga ${FORMATION_UNLOCK_WAVE}'de açılır!`);
      return;
    }
    this.closeQuickWeaponCard(modalId !== 'modal-arsenal' || this.activeSlotIndex === null);
    this.closeModal(false);
    this.activeModalId = modalId;
    const modal = document.getElementById(modalId);
    if (!modal) return;

    this.elBackdrop.classList.remove('hidden');
    modal.classList.remove('hidden');
    this.elApp?.classList.add('modal-open');

    for (const btn of this.elNavModalBtns) {
      btn.classList.toggle('active', btn.getAttribute('data-modal') === modalId);
    }

    if (modalId === 'modal-arsenal') this.renderArsenal();
    if (modalId === 'modal-workshop') this.renderWorkshop();
    if (modalId === 'modal-skins') this.renderCommanderUpgrades();
    if (modalId === 'modal-dungeon') {
      this.bossHuntView = 'lobby';
      this.refreshDungeonModal();
    }
    if (modalId === 'modal-crate-level') this.renderCrateLevelModal();
    if (modalId === 'modal-crate-auto') this.renderCrateAutoModal();
    if (modalId === 'modal-combat-stats') this.renderCombatStatsModal();
    if (modalId === 'modal-bestiary') this.renderBestiaryModal();
    if (modalId === 'modal-missions') this.renderMissionsModal();
    if (modalId === 'modal-settings') this.renderSettingsModal();
    if (modalId === 'modal-formation') {
      this._clearFormDrag();
      this._formDraft = this._cloneFormations(this.state.formations);
      const activePreset = this._formDraft.presets[this._formDraft.activeIndex];
      const slotByWId = new Map(this.state.slots.map((s) => [s.weaponId, s]));
      const firstPad = activePreset?.pads?.findIndex((wid) => {
        const sl = slotByWId.get(wid);
        return sl && sl.unlocked && sl.level >= 1;
      });
      this.selectedFormationPad = (firstPad !== undefined && firstPad >= 0) ? firstPad : 0;
      this.renderFormationModal();
    }
  }

  closeModal(clearSlot = true) {
    if (this.activeModalId === 'modal-formation') {
      this._clearFormDrag();
      this._formDraft = null;
    }
    if (this.activeModalId) {
      const prev = document.getElementById(this.activeModalId);
      if (prev) prev.classList.add('hidden');
    }
    this.activeModalId = null;
    this.elBackdrop.classList.add('hidden');
    this.elApp?.classList.remove('modal-open');
    if (clearSlot) {
      this.activeSlotIndex = null;
      this.engine.selectedSlotIndex = null;
    }
    for (const btn of this.elNavModalBtns) {
      btn.classList.remove('active');
    }
    this.disarmResetConfirm();
    this.refreshBench();
    this.refreshWaveControls();
    if (this._hudDirty || this._waveDirty) {
      this.flushPendingHud(performance.now(), true);
    }
  }

  refreshAll() {
    this.refreshHud();
    this.refreshBench();
    this.refreshWaveControls();
    const activeBoss = this.engine?.enemies?.find((e) => e.isBoss) || null;
    this.updateBossBar(activeBoss);
    if (this.activeModalId === 'modal-arsenal') this.renderArsenal();
    if (this.activeModalId === 'modal-workshop') this.renderWorkshop();
    if (this.activeModalId === 'modal-skins') this.renderCommanderUpgrades();
    if (this.activeModalId === 'modal-dungeon') this.refreshDungeonModal();
    if (this.activeModalId === 'modal-crate-level') this.renderCrateLevelModal();
    if (this.activeModalId === 'modal-crate-auto') this.renderCrateAutoModal();
    if (this.activeModalId === 'modal-combat-stats') this.renderCombatStatsModal();
    if (this.activeModalId === 'modal-bestiary') this.renderBestiaryModal();
    if (this.activeModalId === 'modal-missions') this.renderMissionsModal();
    if (this.activeModalId === 'modal-settings') this.renderSettingsModal();
    if (this.quickWeaponSlotIndex !== null) this.renderQuickWeaponCard();
  }

  renderSettingsModal() {
    const muted = Boolean(this.state.muted);
    const vol = Number.isFinite(this.state.soundVolume)
      ? Math.max(0, Math.min(1, this.state.soundVolume))
      : 1;
    const volPct = Math.round(vol * 100);
    sound.setMuted(muted);
    sound.setVolume(vol);

    if (this.elChkSettingSound) {
      this.elChkSettingSound.checked = !muted;
    }
    if (this.elRangeSettingVolume) {
      this.elRangeSettingVolume.value = String(volPct);
      this.elRangeSettingVolume.style.setProperty('--range-pct', `${volPct}%`);
    }
    if (this.elValSettingVolume) {
      this.elValSettingVolume.textContent = `%${volPct}`;
    }
    if (this.elRowSettingVolume) {
      this.elRowSettingVolume.classList.toggle('is-dimmed', muted || volPct === 0);
    }

    const showDmg = this.state.showDamageNumbers !== false;
    if (this.elChkSettingDmgNums) {
      this.elChkSettingDmgNums.checked = showDmg;
    }
    if (this.elChkSettingCompactNums) {
      this.elChkSettingCompactNums.checked = Boolean(this.state.compactDamageNumbers);
      this.elChkSettingCompactNums.disabled = !showDmg;
    }
    if (this.elRowSettingCompactNums) {
      this.elRowSettingCompactNums.classList.toggle('is-dimmed', !showDmg);
    }
    const shakeOn = this.state.screenShakeEnabled !== false;
    if (this.elChkSettingShake) {
      this.elChkSettingShake.checked = shakeOn;
    }
    if (this.elChkSettingFireShake) {
      this.elChkSettingFireShake.checked = this.state.weaponFireShakeEnabled !== false;
      this.elChkSettingFireShake.disabled = !shakeOn;
    }
    if (this.elRowSettingFireShake) {
      this.elRowSettingFireShake.classList.toggle('is-dimmed', !shakeOn);
    }
    if (this.elChkSettingLowFx) {
      this.elChkSettingLowFx.checked = Boolean(this.state.lowFxMode);
    }
  }

  refreshHud() {
    this._setText(this.elGold, 'gold', this.state.gold.toLocaleString('tr-TR'));
    this._setText(this.elBones, 'bones', String(this.state.bones || 0));
    this._setText(this.elWave, 'wave', String(this.state.wave));

    const totalDps = this.getTotalEquippedDps();
    this._setText(this.elTotalDps, 'dps', `${totalDps.toLocaleString('tr-TR')} DPS`);
    if (this.elStatsPowerDot) {
      const recDps = getRecommendedWaveDps(this.state.wave);
      const readiness = getPowerReadinessState(totalDps, recDps);
      if (this._hudCache.powerTier !== readiness.tier) {
        this._hudCache.powerTier = readiness.tier;
        this.elStatsPowerDot.className = `stats-power-dot is-${readiness.tier}`;
        this.elBtnOpenStats?.setAttribute('aria-label', `Hasar ve Güç Raporu (${readiness.label})`);
      }
    }

    const total = this.engine.waveTotalEnemies || 0;
    const done = Math.min(total, this.engine.waveDefeatedEnemies || 0);
    if (this.engine.waveActive && total > 0) {
      this._setText(this.elWaveProgText, 'waveProgText', `${done} / ${total} Düşman`);
      this._setWidth(this.elWaveProgFill, 'waveProgWidth', `${Math.max(0, Math.min(100, (done / total) * 100))}%`);
    } else {
      this._setText(this.elWaveProgText, 'waveProgText', 'Hazır');
      this._setWidth(this.elWaveProgFill, 'waveProgWidth', '0%');
    }

    if (this.elHudRegionStrip) {
      const bh = this.engine?.bossHunt;
      if (bh) {
        const secsLeft = Math.max(0, Math.ceil(bh.timeLeft || 0));
        const urgent = secsLeft <= 15;
        this._setText(
          this.elHudRegionName,
          'regionName',
          `🦴 BOSS AVI • ${bh.bossName.toLocaleUpperCase('tr-TR')} (AŞAMA ${bh.stage})`
        );
        if (this._hudCache.regionBossHunt !== true) {
          this._hudCache.regionBossHunt = true;
          this.elHudRegionStrip.classList.add('is-boss-hunt');
        }
        if (this._hudCache.regionAccent !== '#7fffe0') {
          this._hudCache.regionAccent = '#7fffe0';
          this.elHudRegionStrip.style.setProperty('--region-accent', '#7fffe0');
        }
        if (this.elHudRegionCycle) {
          this._hudCache.regionNightmare = false;
          this.elHudRegionCycle.classList.add('hidden');
        }
        if (this.elHudNextBoss) {
          this._setText(this.elHudNextBoss, 'nextBossTxt', `⏱ ${secsLeft} sn`);
          this.elHudNextBoss.classList.toggle('is-boss-now', true);
          this.elHudNextBoss.classList.toggle('is-urgent', urgent);
        }
      } else {
        if (this._hudCache.regionBossHunt) {
          this._hudCache.regionBossHunt = false;
          this.elHudRegionStrip.classList.remove('is-boss-hunt');
          this.elHudNextBoss?.classList.remove('is-urgent');
        }
        const previewReg = this.previewBiomeId ? CAMPAIGN_REGIONS_BY_ID[this.previewBiomeId] : null;
        const regInfo = previewReg
          ? {
              region: previewReg,
              regionIndex: Math.max(0, CAMPAIGN_REGIONS.findIndex((r) => r.id === previewReg.id)),
              cycle: 1,
              isNightmare: false,
              isBossWave: false,
              isRegionLord: true,
              nextBossWave: previewReg.endWave,
              nextBossLabel: 'Bölge Lordu',
            }
          : getRegionProgressForWave(this.state.wave);
        this._setText(
          this.elHudRegionName,
          'regionName',
          `BÖLGE ${regInfo.regionIndex + 1} • ${regInfo.region.name.toLocaleUpperCase('tr-TR')}`
        );
        if (this._hudCache.regionAccent !== regInfo.region.accent) {
          this._hudCache.regionAccent = regInfo.region.accent;
          this.elHudRegionStrip.style.setProperty('--region-accent', regInfo.region.accent);
        }
        if (this.elHudRegionCycle) {
          if (this._hudCache.regionNightmare !== regInfo.isNightmare) {
            this._hudCache.regionNightmare = regInfo.isNightmare;
            this.elHudRegionCycle.classList.toggle('hidden', !regInfo.isNightmare);
          }
          if (regInfo.isNightmare) {
            this._setText(this.elHudRegionCycle, 'regionCycle', `KÂBUS ${regInfo.cycle}`);
          }
        }
        if (this.elHudNextBoss) {
          const nextBossTxt = regInfo.isBossWave
            ? `★ ${regInfo.isRegionLord ? 'BÖLGE LORDU' : 'ÖNCÜ BOSS'}`
            : `${regInfo.nextBossLabel}: D.${regInfo.nextBossWave}`;
          this._setText(this.elHudNextBoss, 'nextBossTxt', nextBossTxt);
          if (this._hudCache.nextBossNow !== regInfo.isBossWave) {
            this._hudCache.nextBossNow = regInfo.isBossWave;
            this.elHudNextBoss.classList.toggle('is-boss-now', regInfo.isBossWave);
          }
        }
      }
    }
    if (this.elBtnBossHuntExit) {
      const showExit = Boolean(this.engine?.bossHunt);
      if (this._hudCache.showBossExit !== showExit) {
        this._hudCache.showBossExit = showExit;
        this.elBtnBossHuntExit.classList.toggle('hidden', !showExit);
        if (!showExit) this.disarmBossExitConfirm();
      }
    }

    const muted = Boolean(this.state.muted);
    if (this._hudCache.muted !== muted) {
      this._hudCache.muted = muted;
      if (this.elBtnSound) {
        this.elBtnSound.classList.toggle('is-muted', muted);
        this.elBtnSound.setAttribute('aria-pressed', String(muted));
        this.elBtnSound.setAttribute('aria-label', muted ? 'Sesi aç' : 'Sesi kapat');
      }
    }

    const speedMult = this.state.speedMult;
    if (this._hudCache.speedMult !== speedMult) {
      this._hudCache.speedMult = speedMult;
      this.elBtnSpeed.textContent = `${speedMult}x`;
      this.elBtnSpeed.classList.toggle('active', speedMult === 2);
    }

    const unlockedCount = getUnlockedWeaponCount(this.state);
    let readyArsenalCount = 0;
    for (const slot of this.state.slots) {
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      const req = def ? getWeaponUpgradeRequirement(def, slot.level) : null;
      if (req && (slot.copies || 0) >= req.copies && this.state.gold >= req.goldCost) {
        readyArsenalCount += 1;
      }
    }
    const arsenalBadgeText = readyArsenalCount > 0 ? `▲ ${readyArsenalCount}` : `${unlockedCount}/${this.state.slots.length}`;
    this._setText(this.elBadgeArsenal, 'badgeArsenal', arsenalBadgeText);
    const arsenalReady = readyArsenalCount > 0;
    if (this._hudCache.badgeArsenalReady !== arsenalReady) {
      this._hudCache.badgeArsenalReady = arsenalReady;
      this.elBadgeArsenal.classList.toggle('is-ready', arsenalReady);
    }
    if (!this._hudCache.badgeArsenalShown) {
      this._hudCache.badgeArsenalShown = true;
      this.elBadgeArsenal.classList.remove('hidden');
    }

    if (this.elBadgeWorkshop) {
      const unpickedSpecsTotal = getTotalUnpickedWeaponSpecCount(this.state);
      const activeSpecsTotal = getTotalActiveWeaponSpecCount(this.state);
      const unlockedSpecSlots = getTotalUnlockedWeaponSpecSlots(this.state);
      const wsBadgeTxt = unpickedSpecsTotal > 0
        ? `★ ${unpickedSpecsTotal}`
        : `${activeSpecsTotal}/${unlockedSpecSlots}`;
      this._setText(this.elBadgeWorkshop, 'badgeWorkshop', wsBadgeTxt);
      const hasEq = activeSpecsTotal > 0;
      if (this._hudCache.badgeWorkshopEq !== hasEq) {
        this._hudCache.badgeWorkshopEq = hasEq;
        this.elBadgeWorkshop.classList.toggle('has-equipped', hasEq);
      }
      const wsActionable = unpickedSpecsTotal > 0;
      if (this._hudCache.badgeWorkshopAct !== wsActionable) {
        this._hudCache.badgeWorkshopAct = wsActionable;
        this.elBadgeWorkshop.classList.toggle('is-actionable', wsActionable);
      }
    }

    if (this.elBadgeDungeon) {
      if (syncBossHuntDailyReset(this.state)) {
        saveState(this.state);
      }
      const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
      const minUnlock = BOSS_HUNT_BOSSES[0]?.unlockWave || 70;
      const rem = Math.max(0, BOSS_HUNT_DAILY_ATTEMPTS - (this.state.bossHunt?.attemptsUsed || 0));
      if (peakWave < minUnlock) {
        this.elBadgeDungeon.classList.remove('hidden', 'is-ready-count');
        this.elBadgeDungeon.classList.add('is-soon');
        this._setText(this.elBadgeDungeon, 'badgeDungeonTxt', `D.${minUnlock}`);
      } else if (rem > 0) {
        this.elBadgeDungeon.classList.remove('hidden', 'is-soon');
        this.elBadgeDungeon.classList.add('is-ready-count');
        this._setText(this.elBadgeDungeon, 'badgeDungeonTxt', `${rem}/${BOSS_HUNT_DAILY_ATTEMPTS}`);
      } else {
        this.elBadgeDungeon.classList.add('hidden');
        this.elBadgeDungeon.classList.remove('is-soon', 'is-ready-count');
      }
    }

    if (this.elBadgeSkins) {
      const cmd = this.state.commander || { rank: 0, equipped: {}, owned: {} };
      const curRank = Math.max(0, Math.min(MAX_COMMANDER_RANK, cmd.rank || 0));
      const canUpgradeRank = curRank < MAX_COMMANDER_RANK && this.state.gold >= getCommanderRankCost(curRank);
      let hasGearAction = false;
      for (const [itemId, owned] of Object.entries(cmd.owned || {})) {
        const item = COMMANDER_GEAR_BY_ID[itemId];
        if (!item) continue;
        if (!cmd.equipped?.[item.slot]) {
          hasGearAction = true;
          break;
        }
        const req = getGearUpgradeRequirement(item, owned.level || 1);
        if (req && (owned.copies || 0) >= req.copies && this.state.gold >= req.goldCost) {
          hasGearAction = true;
          break;
        }
      }
      const showCmdBadge = canUpgradeRank || hasGearAction;
      if (this._hudCache.badgeSkinsShow !== showCmdBadge) {
        this._hudCache.badgeSkinsShow = showCmdBadge;
        this.elBadgeSkins.classList.toggle('hidden', !showCmdBadge);
      }
    }

    this.refreshFarmButton();
    this.refreshMissionButton();
    this.refreshBestiaryBadge();
    this.refreshBarricadeHud();

    // Keep bench affordability and wave console synced when visible!
    if (!this.activeModalId) {
      this.refreshBench();
      this.refreshWaveControls();
      if (this.quickWeaponSlotIndex !== null) {
        this.renderQuickWeaponCard();
      }
    }
  }

  refreshFarmButton() {
    if (!this.elBtnWaveFarm) return;
    const wave = this.state.wave || 1;
    const maxWave = Math.max(wave, this.state.maxWave || wave);
    const isFarming = Boolean(this.state.isFarmingWave) && wave < maxWave;
    const isBossHunt = Boolean(this.engine.isSummonedBoss);
    const hidden = maxWave <= 1 || isBossHunt;
    const disabled = isBossHunt;
    const key = `${hidden ? 1 : 0}|${isFarming ? 1 : 0}|${wave}|${maxWave}|${disabled ? 1 : 0}`;
    if (this._hudCache.farmKey === key) return;
    this._hudCache.farmKey = key;

    this.elBtnWaveFarm.classList.toggle('hidden', hidden);
    this.elBtnWaveFarm.classList.toggle('is-farming', isFarming);
    this.elBtnWaveFarm.disabled = disabled;
    this.elFarmIcoRetreat?.classList.toggle('hidden', isFarming);
    this.elFarmIcoReturn?.classList.toggle('hidden', !isFarming);
    this.elBadgeFarmLoop?.classList.toggle('hidden', !isFarming);

    const targetWave = isFarming ? maxWave : Math.max(1, maxWave - 1);
    const waveLabel = targetWave >= 1000 ? `${targetWave}` : `D.${targetWave}`;
    if (this.elFarmBtnWave) {
      this.elFarmBtnWave.textContent = waveLabel;
    }
    const label = isFarming
      ? `Zirve dalga ${maxWave}'e geri dön`
      : `Önceki dalga ${targetWave}'de farm yap`;
    this.elBtnWaveFarm.setAttribute('aria-label', label);
    this.elBtnWaveFarm.setAttribute('title', label);
  }

  refreshMissionButton() {
    if (!this.elBtnOpenMissions) return;
    const m = getActiveMissionState(this.state);
    const key = `${m.number}|${m.done ? 1 : 0}`;
    if (this._hudCache.missionBtnKey === key) return;
    this._hudCache.missionBtnKey = key;

    this.elBtnOpenMissions.classList.toggle('is-claimable', m.done);
    this.elBadgeMissions?.classList.toggle('hidden', !m.done);
    this.elBtnOpenMissions.setAttribute(
      'aria-label',
      m.done ? `Görevler (${m.title} ödülü hazır)` : `Görevler (${m.title})`
    );
  }

  refreshBarricadeHud() {
    if (!this.elBarricadeWrap || !this.engine) return;
    const maxHp = Math.max(1, Math.round(this.engine.barricadeMaxHp || 100));
    const hp = Math.max(0, Math.min(maxHp, Math.round(this.engine.barricadeHp ?? maxHp)));
    const dispHp = Math.max(hp, Math.min(maxHp, this.engine.barricadeDisplayHp ?? hp));
    const armorPct = Math.max(0, Math.round(this.engine.barricadeArmorPct || 0));
    const ratio = hp / maxHp;
    const isCritical = hp > 0 && ratio < 0.30;
    const isWarn = !isCritical && ratio < 0.60;
    const isHit = (this.engine.barricadeHitFlash || 0) > 0.25;

    const hpStr = `${hp} / ${maxHp}`;
    if (this._barricadeCache.hpStr !== hpStr) {
      this._barricadeCache.hpStr = hpStr;
      if (this.elBarricadeHp) this.elBarricadeHp.textContent = hpStr;
    }

    const fillW = `${Math.max(0, Math.min(100, ratio * 100)).toFixed(1)}%`;
    if (this._barricadeCache.fillW !== fillW) {
      this._barricadeCache.fillW = fillW;
      if (this.elBarricadeFill) this.elBarricadeFill.style.width = fillW;
    }

    const trailW = `${Math.max(0, Math.min(100, (dispHp / maxHp) * 100)).toFixed(1)}%`;
    if (this._barricadeCache.trailW !== trailW) {
      this._barricadeCache.trailW = trailW;
      if (this.elBarricadeTrail) this.elBarricadeTrail.style.width = trailW;
    }

    if (this._barricadeCache.armorPct !== armorPct) {
      this._barricadeCache.armorPct = armorPct;
      if (this.elBarricadeArmor) {
        this.elBarricadeArmor.classList.toggle('hidden', armorPct <= 0);
        if (armorPct > 0) this.elBarricadeArmor.textContent = `🛡 %${armorPct} ZIRH`;
      }
    }

    if (this._barricadeCache.crit !== isCritical) {
      this._barricadeCache.crit = isCritical;
      this.elBarricadeWrap.classList.toggle('is-critical', isCritical);
      this.elBarricadeCrit?.classList.toggle('hidden', !isCritical);
    }

    if (this._barricadeCache.warn !== isWarn) {
      this._barricadeCache.warn = isWarn;
      this.elBarricadeWrap.classList.toggle('is-warn', isWarn);
    }

    if (this._barricadeCache.hit !== isHit) {
      this._barricadeCache.hit = isHit;
      this.elBarricadeWrap.classList.toggle('is-hit', isHit);
    }
  }

  refreshBestiaryBadge() {
    if (!this.elBtnOpenBestiary) return;
    const unclaimed = getUnclaimedBestiaryCount(this.state);
    if (this._hudCache.bestiaryBadgeCount === unclaimed) return;
    this._hudCache.bestiaryBadgeCount = unclaimed;
    this.elBtnOpenBestiary.classList.toggle('is-claimable', unclaimed > 0);
    if (this.elBadgeBestiary) {
      this.elBadgeBestiary.classList.toggle('hidden', unclaimed <= 0);
      if (unclaimed > 0) this.elBadgeBestiary.textContent = String(unclaimed);
    }
    this.elBtnOpenBestiary.setAttribute(
      'aria-label',
      unclaimed > 0 ? `Zombi Kataloğu (${unclaimed} keşif ödülü hazır)` : 'Zombi Kataloğu'
    );
  }

  _buildStatPill(label) {
    const span = document.createElement('span');
    span.className = 'bestiary-stat-pill';
    span.textContent = label;
    return span;
  }

  claimBestiaryReward(entryId) {
    const entry = BESTIARY_BY_ID[entryId];
    if (!entry) return;
    if (!this.state.bestiary) {
      this.state.bestiary = { discovered: { walker: true }, kills: {}, claimed: {} };
    }
    const bestiary = this.state.bestiary;
    if (!bestiary.discovered?.[entryId] || bestiary.claimed?.[entryId]) return;

    bestiary.claimed[entryId] = true;
    const bonusBones = Math.max(1, entry.rewardBones || 1);
    this.state.bones = (this.state.bones || 0) + bonusBones;
    sound.playBone();
    saveState(this.state);
    this.showToast(`🦴 Keşif Ödülü: +${bonusBones} Kemik kazanıldı!`);
    this.refreshBestiaryBadge();
    this.refreshHud();
    this.refreshBench();
    this.renderBestiaryModal();
  }

  renderBestiaryModal() {
    if (!this.elBestiaryGrid || !this.elBestiaryDetail) return;
    const bestiary = this.state.bestiary || { discovered: { walker: true }, kills: {}, claimed: {} };
    const discoveredMap = bestiary.discovered || { walker: true };
    const killsMap = bestiary.kills || {};
    const claimedMap = bestiary.claimed || {};

    let totalDiscovered = 0;
    for (const item of BESTIARY_ENTRIES) {
      if (discoveredMap[item.id]) totalDiscovered += 1;
    }
    if (this.elModalBestiaryProgress) {
      this.elModalBestiaryProgress.textContent = `${totalDiscovered} / ${BESTIARY_ENTRIES.length}`;
    }

    this.elBestiaryTabBtns?.forEach((btn) => {
      const active = btn.getAttribute('data-bestiary-tab') === this.bestiaryTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const filtered = BESTIARY_ENTRIES.filter(
      (entry) => this.bestiaryTab === 'all' || entry.category === this.bestiaryTab
    );
    if (!filtered.some((entry) => entry.id === this.selectedBestiaryId)) {
      this.selectedBestiaryId = filtered[0]?.id || 'walker';
    }

    const sel = BESTIARY_BY_ID[this.selectedBestiaryId] || BESTIARY_ENTRIES[0];
    const selDef = ENEMY_TYPES[sel.id] || {};
    const isSelDiscovered = Boolean(discoveredMap[sel.id]);
    const isSelClaimed = Boolean(claimedMap[sel.id]);
    const selKills = killsMap[sel.id] || 0;

    // Render Hero Detail Card via safe DOM nodes
    const detailFrag = document.createDocumentFragment();
    const heroTop = document.createElement('div');
    heroTop.className = 'bestiary-hero-top';

    const portraitBox = document.createElement('div');
    portraitBox.className = `bestiary-portrait-box${isSelDiscovered ? '' : ' is-locked'}`;
    portraitBox.style.setProperty('--entry-accent', sel.accent);
    const portraitImg = document.createElement('img');
    portraitImg.src = sel.portrait;
    portraitImg.alt = isSelDiscovered ? (selDef.name || sel.id) : 'Keşfedilmemiş Düşman';
    portraitBox.appendChild(portraitImg);
    if (!isSelDiscovered) {
      const lockBadge = document.createElement('span');
      lockBadge.className = 'bestiary-portrait-lock';
      lockBadge.textContent = `D.${sel.unlockWave}`;
      portraitBox.appendChild(lockBadge);
    }

    const meta = document.createElement('div');
    meta.className = 'bestiary-hero-meta';

    const roleRow = document.createElement('div');
    roleRow.className = 'bestiary-role-row';
    const rolePill = document.createElement('span');
    rolePill.className = 'bestiary-role-pill';
    rolePill.style.setProperty('--entry-accent', sel.accent);
    rolePill.textContent = sel.roleTag;
    const dangerEl = document.createElement('span');
    dangerEl.className = 'bestiary-danger';
    dangerEl.setAttribute('aria-label', `Tehlike ${sel.danger}/5`);
    dangerEl.textContent = '💀'.repeat(sel.danger);
    roleRow.append(rolePill, dangerEl);

    const nameEl = document.createElement('h3');
    nameEl.className = 'bestiary-hero-name';
    nameEl.textContent = isSelDiscovered ? (selDef.name || sel.id) : '??? (Keşfedilmedi)';

    const regionEl = document.createElement('div');
    regionEl.className = 'bestiary-hero-region';
    regionEl.textContent = isSelDiscovered ? `${sel.regionLabel} • ${selKills} Yenildi` : `Açılış: Dalga ${sel.unlockWave}`;

    const pillsRow = document.createElement('div');
    pillsRow.className = 'bestiary-stat-pills';
    if (isSelDiscovered) {
      pillsRow.append(
        this._buildStatPill(`❤️ Taban Can: ${selDef.hp || 0}`),
        this._buildStatPill(`⚡ Hız: ${sel.speedLabel}`),
        this._buildStatPill(`🪙 Ödül: +${selDef.reward || 0}`)
      );
    } else {
      pillsRow.append(this._buildStatPill(`🔒 Dalga ${sel.unlockWave} itibarıyla karşılaşılır`));
    }

    meta.append(roleRow, nameEl, regionEl, pillsRow);
    heroTop.append(portraitBox, meta);
    detailFrag.appendChild(heroTop);

    if (isSelDiscovered) {
      const traitsBox = document.createElement('div');
      traitsBox.className = 'bestiary-info-box';
      const traitsTitle = document.createElement('div');
      traitsTitle.className = 'bestiary-box-title';
      traitsTitle.textContent = 'ÖZELLİKLER & FAZLAR';
      const ul = document.createElement('ul');
      ul.className = 'bestiary-trait-list';
      for (const line of sel.traits) {
        const li = document.createElement('li');
        li.textContent = line;
        ul.appendChild(li);
      }
      traitsBox.append(traitsTitle, ul);

      const weakBox = document.createElement('div');
      weakBox.className = 'bestiary-weakness-box';
      const weakTitle = document.createElement('div');
      weakTitle.className = 'bestiary-box-title';
      weakTitle.textContent = 'ZAYIF YÖN & TAKTİK';
      const weakText = document.createElement('p');
      weakText.className = 'bestiary-weakness-text';
      weakText.textContent = sel.weakness;
      weakBox.append(weakTitle, weakText);

      const rewardBar = document.createElement('div');
      rewardBar.className = 'bestiary-reward-bar';
      if (!isSelClaimed) {
        const claimBtn = document.createElement('button');
        claimBtn.type = 'button';
        claimBtn.className = 'bestiary-claim-btn';
        claimBtn.textContent = `🦴 Keşif Ödülünü Al (+${sel.rewardBones} Kemik)`;
        claimBtn.addEventListener('click', () => this.claimBestiaryReward(sel.id));
        rewardBar.appendChild(claimBtn);
      } else {
        const claimedPill = document.createElement('div');
        claimedPill.className = 'bestiary-claimed-pill';
        claimedPill.textContent = `✓ Keşif Ödülü Alındı (+${sel.rewardBones} Kemik)`;
        rewardBar.appendChild(claimedPill);
      }

      detailFrag.append(traitsBox, weakBox, rewardBar);
    } else {
      const lockedHint = document.createElement('div');
      lockedHint.className = 'bestiary-locked-hint';
      lockedHint.textContent = `Bu düşman Dalga ${sel.unlockWave} civarında sahaya indiğinde tüm verileri ve +${sel.rewardBones} Kemik keşif ödülü açılır.`;
      detailFrag.appendChild(lockedHint);
    }

    this.elBestiaryDetail.replaceChildren(detailFrag);

    // Render Card Grid
    const gridFrag = document.createDocumentFragment();
    for (const entry of filtered) {
      const def = ENEMY_TYPES[entry.id] || {};
      const unlocked = Boolean(discoveredMap[entry.id]);
      const claimed = Boolean(claimedMap[entry.id]);
      const isSelected = entry.id === sel.id;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `bestiary-card${isSelected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}`;
      card.style.setProperty('--entry-accent', entry.accent);

      const thumb = document.createElement('div');
      thumb.className = 'bestiary-card-thumb';
      const img = document.createElement('img');
      img.src = entry.portrait;
      img.alt = unlocked ? (def.name || entry.id) : 'Kilitli Düşman';
      thumb.appendChild(img);

      const nameSpan = document.createElement('span');
      nameSpan.className = 'bestiary-card-name';
      nameSpan.textContent = unlocked ? (def.name || entry.id) : '???';

      const subSpan = document.createElement('span');
      subSpan.className = 'bestiary-card-sub';
      subSpan.textContent = unlocked ? (entry.category === 'boss' ? 'BOSS' : `${killsMap[entry.id] || 0} leş`) : `D.${entry.unlockWave}`;

      card.append(thumb, nameSpan, subSpan);
      if (unlocked && !claimed) {
        const dot = document.createElement('span');
        dot.className = 'bestiary-card-dot';
        dot.setAttribute('aria-hidden', 'true');
        card.appendChild(dot);
      }
      card.addEventListener('click', () => {
        if (this.selectedBestiaryId === entry.id) return;
        this.selectedBestiaryId = entry.id;
        sound.playLatchClick();
        this.renderBestiaryModal();
      });
      gridFrag.appendChild(card);
    }
    this.elBestiaryGrid.replaceChildren(gridFrag);
  }

  _fillMissionRewardEl(targetEl, reward = {}, prefixText = '') {
    if (!this.isArcadeTheme()) {
      const label = formatMissionRewardLabel(reward);
      targetEl.textContent = prefixText ? `${prefixText}${label}` : label;
      return;
    }
    const nodes = [];
    if (prefixText) nodes.push(document.createTextNode(prefixText));
    const entries = [];
    if (reward.gold) entries.push({ txt: `+${reward.gold.toLocaleString('tr-TR')}`, src: getArcadeCoinDataUrl() });
    if (reward.bones) entries.push({ txt: `+${reward.bones}`, src: getArcadeBoneDataUrl() });

    entries.forEach((entry, idx) => {
      if (idx > 0) nodes.push(document.createTextNode(' '));
      const wrap = document.createElement('span');
      wrap.className = 'mission-reward-item';
      const img = document.createElement('img');
      img.className = 'arcade-btn-coin mission-reward-svg';
      img.src = entry.src;
      img.alt = '';
      img.setAttribute('aria-hidden', 'true');
      wrap.append(document.createTextNode(entry.txt), img);
      nodes.push(wrap);
    });
    targetEl.replaceChildren(...nodes);
  }

  _renderMissionEmblem(emblemEl, mission = {}) {
    const hint = mission.hint || '';
    const id = mission.id || '';
    const isBossMission = id === 'win_boss_1' || id === 'reach_wave_10' || id === 'rep_boss';

    if (hint === 'workshop') {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 48 48');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('class', 'mission-hero-emblem-svg ico-arcade');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = `
        <path d="M19.2 3.2 H28.8 L30.2 8.2 C31.6 8.6 32.9 9.2 34.1 10 L38.6 7 L45.4 13.8 L42.4 18.3 C43.2 19.5 43.8 20.8 44.2 22.2 L49.2 23.6 V33.2 L44.2 34.6 C43.8 36 43.2 37.3 42.4 38.5 L45.4 43 L38.6 49.8 L34.1 46.8 C32.9 47.6 31.6 48.2 30.2 48.6 L28.8 53.6 H19.2 L17.8 48.6 C16.4 48.2 15.1 47.6 13.9 46.8 L9.4 49.8 L2.6 43 L5.6 38.5 C4.8 37.3 4.2 36 3.8 34.6 L-1.2 33.2 V23.6 L3.8 22.2 C4.2 20.8 4.8 19.5 5.6 18.3 L2.6 13.8 L9.4 7 L13.9 10 C15.1 9.2 16.4 8.6 17.8 8.2 Z" transform="translate(3.2 0.2) scale(0.865)" fill="#f7b932" stroke="#0d0f14" stroke-width="3.2" stroke-linejoin="round" />
        <polygon points="24,13.2 33.4,18.6 33.4,29.4 24,34.8 14.6,29.4 14.6,18.6" fill="#8b5a34" stroke="#0d0f14" stroke-width="2.6" stroke-linejoin="round" />
        <polygon points="24,19.4 28,21.7 28,26.3 24,28.6 20,26.3 20,21.7" fill="#252930" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round" />
      `;
      emblemEl.replaceChildren(svg);
      return;
    }

    if (hint === 'wave' && !isBossMission) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 40 40');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('class', 'mission-hero-emblem-svg ico-arcade');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = `
        <rect x="8" y="5" width="4.5" height="30" rx="2" fill="#cbd5e1" stroke="#0d0f14" stroke-width="2.4" />
        <path d="M12.5 7.5 L33.5 13.8 L12.5 22.5 Z" fill="#ef4444" stroke="#0d0f14" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M14.5 11.5 L26.5 14.8 L14.5 19.2 Z" fill="#fde047" />
        <circle cx="10.25" cy="5.5" r="3" fill="#f7b932" stroke="#0d0f14" stroke-width="2" />
      `;
      emblemEl.replaceChildren(svg);
      return;
    }

    const img = document.createElement('img');
    img.className = 'mission-hero-emblem-img';
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    img.draggable = false;
    if (hint === 'crate' || hint === 'crate-level') {
      emblemEl.replaceChildren(
        createBenchCrateImg(this.state.crateLevel || 1, 'mission-hero-emblem-svg ico-arcade')
      );
      return;
    } else if (hint === 'arsenal') {
      img.src = './assets/ui/icon_armory.png';
    } else if (isBossMission) {
      img.src = getArcadeBossDataUrl(1);
    } else {
      img.src = './assets/ui/icon_missions.png?v=1';
    }
    emblemEl.replaceChildren(img);
  }

  renderMissionsModal() {
    if (!this.elMissionsActiveCard || !this.elMissionsList) return;
    const mIndex = Math.max(0, Math.floor(this.state.mission?.index || 0));
    const m = getActiveMissionState(this.state);

    if (this.elModalMissionsProgress) {
      this.elModalMissionsProgress.textContent = mIndex < ONBOARDING_MISSIONS.length
        ? `${mIndex} / ${ONBOARDING_MISSIONS.length}`
        : `★ Kontrat #${m.number - ONBOARDING_MISSIONS.length}`;
    }

    const chainDone = Math.min(mIndex, ONBOARDING_MISSIONS.length);
    if (this.elMissionsChainFill) {
      this.elMissionsChainFill.style.width = `${Math.round((chainDone / Math.max(1, ONBOARDING_MISSIONS.length)) * 100)}%`;
    }
    if (this.elMissionsChainCount) {
      this.elMissionsChainCount.textContent = `${chainDone}/${ONBOARDING_MISSIONS.length}`;
    }

    if (!this._missionHeroRefs) {
      const top = document.createElement('div');
      top.className = 'mission-hero-top';
      const tag = document.createElement('span');
      tag.className = 'mission-hero-tag';
      const reward = document.createElement('span');
      reward.className = 'mission-hero-reward';
      top.append(tag, reward);

      const body = document.createElement('div');
      body.className = 'mission-hero-body';

      const head = document.createElement('div');
      head.className = 'mission-hero-head';
      const emblem = document.createElement('div');
      emblem.className = 'mission-hero-emblem';

      const meta = document.createElement('div');
      meta.className = 'mission-hero-meta';
      const sub = document.createElement('span');
      sub.className = 'mission-hero-sub';
      const title = document.createElement('h3');
      title.className = 'mission-hero-title';
      meta.append(sub, title);
      head.append(emblem, meta);

      const progWrap = document.createElement('div');
      progWrap.className = 'mission-hero-prog-row';
      const track = document.createElement('div');
      track.className = 'mission-hero-bar';
      const fill = document.createElement('div');
      fill.className = 'mission-hero-fill';
      const progTxt = document.createElement('span');
      progTxt.className = 'mission-hero-prog-txt';
      track.append(fill, progTxt);
      progWrap.appendChild(track);

      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'mission-hero-cta';
      cta.addEventListener('click', () => this.handleMissionAction());

      body.append(head, progWrap, cta);
      this.elMissionsActiveCard.replaceChildren(top, body);
      this._missionHeroRefs = { tag, reward, emblem, sub, title, fill, progTxt, cta, prevKey: '' };
    }

    const hRefs = this._missionHeroRefs;
    const heroKey = `${m.number}|${m.id}|${m.current}|${m.target}|${m.done ? 1 : 0}|${m.rewardLabel}|${m.hint || ''}`;
    if (hRefs.prevKey !== heroKey) {
      hRefs.prevKey = heroKey;
      const pct = Math.max(0, Math.min(100, Math.round((m.current / Math.max(1, m.target)) * 100)));
      this.elMissionsActiveCard.classList.toggle('is-claimable', m.done);
      hRefs.tag.textContent = m.isRepeatable ? `KONTRAT #${m.number - ONBOARDING_MISSIONS.length}` : `GÖREV #${m.number}`;
      this._fillMissionRewardEl(hRefs.reward, m.reward);
      this._renderMissionEmblem(hRefs.emblem, m);
      hRefs.sub.textContent = m.done
        ? 'ÖDÜL ALINMAYA HAZIR'
        : m.isRepeatable
          ? 'TEKRARLANAN KONTRAT'
          : 'AKTİF OPERASYON';
      hRefs.title.textContent = m.title;
      hRefs.fill.style.width = `${pct}%`;
      hRefs.progTxt.textContent = `${m.current} / ${m.target}`;
      hRefs.cta.classList.toggle('is-claimable', m.done);
      if (m.done) {
        this._fillMissionRewardEl(hRefs.cta, m.reward, 'ÖDÜLÜ AL • ');
      } else {
        hRefs.cta.textContent = 'GÖREVE GİT ▸';
      }
    }

    if (this._missionRowMap.size === 0) {
      const frag = document.createDocumentFragment();
      ONBOARDING_MISSIONS.forEach((def, idx) => {
        const row = document.createElement('div');
        row.className = 'mission-list-row';
        row.addEventListener('click', () => {
          if (row.classList.contains('is-ready')) this.handleMissionAction();
        });

        const num = document.createElement('span');
        num.className = 'mission-row-num';
        num.textContent = `#${idx + 1}`;

        const info = document.createElement('div');
        info.className = 'mission-row-info';
        const name = document.createElement('span');
        name.className = 'mission-row-title';
        name.textContent = def.title;
        const rew = document.createElement('span');
        rew.className = 'mission-row-reward';
        this._fillMissionRewardEl(rew, def.reward);
        info.append(name, rew);

        const statePill = document.createElement('span');
        statePill.className = 'mission-row-state';

        row.append(num, info, statePill);
        frag.appendChild(row);
        this._missionRowMap.set(def.id, { row, num, statePill, prevKey: '' });
      });
      this.elMissionsList.replaceChildren(frag);
    }

    ONBOARDING_MISSIONS.forEach((def, idx) => {
      const refs = this._missionRowMap.get(def.id);
      if (!refs) return;
      const status = idx < mIndex ? 'done' : idx === mIndex ? (m.done ? 'ready' : 'current') : 'upcoming';
      if (refs.prevKey === status) return;
      refs.prevKey = status;

      refs.row.classList.toggle('is-done', status === 'done');
      refs.row.classList.toggle('is-current', status === 'current' || status === 'ready');
      refs.row.classList.toggle('is-ready', status === 'ready');
      refs.row.classList.toggle('is-upcoming', status === 'upcoming');
      refs.num.textContent = status === 'done'
        ? '✓'
        : status === 'ready'
          ? '★'
          : `#${idx + 1}`;
      refs.statePill.textContent = status === 'done'
        ? '✓ Alındı'
        : status === 'ready'
          ? 'ÖDÜL AL!'
          : status === 'current'
            ? 'Aktif'
            : 'Sıradaki';
    });
  }

  handleMissionAction() {
    const m = getActiveMissionState(this.state);
    if (m.done) {
      const r = m.reward || {};
      if (r.gold) this.state.gold += r.gold;
      if (r.bones) this.state.bones = (this.state.bones || 0) + r.bones;

      if (!this.state.mission) {
        this.state.mission = { index: 0, stats: {}, repeatBase: {} };
      }
      this.state.mission.index = (this.state.mission.index || 0) + 1;
      const stats = this.state.mission.stats || {};
      this.state.mission.repeatBase = {
        wavesCleared: stats.wavesCleared || 0,
        crateOpens: this.state.crateOpens || 0,
        weaponUpgrades: stats.weaponUpgrades || 0,
        bossHuntsWon: stats.bossHuntsWon || 0,
      };

      saveState(this.state);
      sound.playMerge();
      this.showToast(`🎯 Görev Tamamlandı! ${m.rewardLabel}`);
      this.refreshAll();
      return;
    }

    if (m.hint === 'arsenal') this.openModal('modal-arsenal');
    else if (m.hint === 'crate-level') this.openModal('modal-crate-level');
    else if (m.hint === 'dungeon') this.openModal('modal-dungeon');
    else if (m.hint === 'workshop') this.openModal('modal-workshop');
    else if (m.hint === 'crate') {
      this.closeModal();
      if ((this.state.bones || 0) >= 1 && !this.pendingRoll && !this.isOpeningCrate) {
        this.rollMainCrate();
      } else {
        this.showToast('🦴 Kemik toplayıp Silah Sandığı aç!');
      }
    } else if (m.hint === 'wave') {
      this.closeModal();
      if (!this.engine.waveActive) this.engine.startWave(false);
    }
  }

  refreshWaveControls() {
    const busy = this.engine.waveActive;
    const wave = this.state.wave || 1;
    const maxWave = Math.max(wave, this.state.maxWave || wave);
    const isFarming = Boolean(this.state.isFarmingWave) && wave < maxWave;
    const isBoss = busy ? this.engine.isBossWave : wave % 10 === 0;
    const isSummonedBoss = busy && this.engine.isSummonedBoss;
    const autoWave = Boolean(this.state.autoWave);
    const waveKicker = isFarming ? `FARM • D.${wave}` : `DALGA ${wave}`;

    if (this._hudCache.waveBusy !== busy) {
      this._hudCache.waveBusy = busy;
      this.elBtnStartWave.disabled = busy;
    }
    if (this._hudCache.autoWave !== autoWave) {
      this._hudCache.autoWave = autoWave;
      this.elLblAutoWave?.classList.toggle('is-on', autoWave);
    }

    let btnModeClass = 'is-ready';
    let sideModeClass = 'is-ready';
    let kicker = waveKicker;
    let main = 'BAŞLAT';
    let sub = '';
    let progPct = 0;
    let ariaLabel = `Dalga ${wave} başlat`;

    if (busy) {
      const total = this.engine.waveTotalEnemies || 0;
      const done = Math.min(total, this.engine.waveDefeatedEnemies || 0);
      const remaining = Math.max(0, total - done);
      progPct = total > 0 ? Math.max(0, Math.min(100, (done / total) * 100)) : 0;

      if (isBoss) {
        btnModeClass = 'is-boss-combat';
        sideModeClass = 'is-boss';
        if (isSummonedBoss && this.engine.bossHunt) {
          const secs = Math.max(0, Math.ceil(this.engine.bossHunt.timeLeft || 0));
          kicker = `BOSS AVI • A.${this.engine.bossHunt.stage}`;
          main = `${secs} sn`;
          sub = '';
          progPct = Math.max(0, Math.min(100, ((this.engine.bossHunt.maxTime - secs) / Math.max(1, this.engine.bossHunt.maxTime)) * 100));
          ariaLabel = `${kicker} devam ediyor, ${secs} saniye kaldı`;
        } else {
          kicker = isSummonedBoss ? 'BOSS AVI' : waveKicker;
          main = `${remaining} KALAN`;
          sub = '';
          ariaLabel = `${kicker} devam ediyor, ${remaining} düşman kaldı`;
        }
      } else {
        btnModeClass = 'is-combat';
        sideModeClass = 'is-combat';
        kicker = waveKicker;
        main = `${remaining} KALAN`;
        sub = '';
        ariaLabel = `Dalga ${wave} savaşta, ${remaining} düşman kaldı`;
      }
    } else if (isBoss) {
      btnModeClass = 'is-boss-ready';
      sideModeClass = 'is-boss';
      kicker = waveKicker;
      main = 'BAŞLAT';
      if (this.engine.restartDelay > 0) {
        const rem = Math.max(0.1, this.engine.restartDelay);
        sub = `${rem.toFixed(1)}s`;
        progPct = Math.max(0, Math.min(100, ((0.85 - rem) / 0.85) * 100));
      } else if (autoWave) {
        const rem = Math.max(0.1, 1.5 - (this.engine.autoWaveTimer || 0));
        sub = `${rem.toFixed(1)}s`;
        progPct = Math.max(0, Math.min(100, ((this.engine.autoWaveTimer || 0) / 1.5) * 100));
      }
      ariaLabel = `Boss Dalga ${wave} başlat`;
    } else {
      btnModeClass = 'is-ready';
      sideModeClass = 'is-ready';
      kicker = waveKicker;
      main = 'BAŞLAT';
      if (this.engine.restartDelay > 0) {
        const rem = Math.max(0.1, this.engine.restartDelay);
        sub = `${rem.toFixed(1)}s`;
        progPct = Math.max(0, Math.min(100, ((0.85 - rem) / 0.85) * 100));
      } else if (autoWave) {
        const rem = Math.max(0.1, 1.5 - (this.engine.autoWaveTimer || 0));
        sub = `${rem.toFixed(1)}s`;
        progPct = Math.max(0, Math.min(100, ((this.engine.autoWaveTimer || 0) / 1.5) * 100));
      }
      ariaLabel = `Dalga ${wave} başlat`;
    }

    if (this._hudCache.waveBtnMode !== btnModeClass) {
      this._hudCache.waveBtnMode = btnModeClass;
      this.elBtnStartWave.classList.remove('is-combat', 'is-boss-combat', 'is-ready', 'is-boss-ready');
      this.elBtnStartWave.classList.add(btnModeClass);
      this.elBenchWaveSide?.classList.remove('is-combat', 'is-boss', 'is-ready');
      this.elBenchWaveSide?.classList.add(sideModeClass);
    }

    if (this._hudCache.waveAria !== ariaLabel) {
      this._hudCache.waveAria = ariaLabel;
      this.elBtnStartWave.setAttribute('aria-label', ariaLabel);
    }

    this._setText(this.elWaveSideHeader, 'waveSideHeader', kicker);
    this._setText(this.elWaveBtnKicker, 'waveKicker', kicker);
    this._setText(this.elWaveBtnMain, 'waveMain', main);
    this._setText(this.elWaveBtnSub, 'waveSub', sub);
    if (this.elWaveBtnSub) {
      this.elWaveBtnSub.classList.toggle('hidden', !sub);
    }
    this._setWidth(this.elWaveBtnProgFill, 'waveBtnProgWidth', `${progPct.toFixed(1)}%`);
    this.refreshFarmButton();
    const formUnlocked = this.isFormationUnlocked();
    if (this._hudCache.formUnlocked !== formUnlocked) {
      this._hudCache.formUnlocked = formUnlocked;
      this.elBtnOpenFormation?.classList.toggle('hidden', !formUnlocked);
    }
    this._setText(this.elBadgeFormationPreset, 'formPresetBadge', String((this.state.formations?.activeIndex || 0) + 1));
    if (this.activeModalId === 'modal-formation' && this._hudCache.formWaveLocked !== busy) {
      this._hudCache.formWaveLocked = busy;
      this._updateFormationSaveButton();
    }
  }

  _cloneFormations(raw) {
    const src = raw && Array.isArray(raw.presets) ? raw : { activeIndex: 0, presets: [] };
    const presets = Array.from({ length: MAX_FORMATION_PRESETS }, (_, idx) => {
      const p = src.presets[idx];
      if (!p || typeof p !== 'object') return createDefaultFormationPreset(idx);
      return {
        name: typeof p.name === 'string' && p.name.trim() ? p.name.trim().slice(0, 18) : `Dizilim ${idx + 1}`,
        pads: Array.isArray(p.pads) && p.pads.length === WEAPON_SLOT_LAYOUT.length
          ? [...p.pads]
          : WEAPON_SLOT_LAYOUT.map((c) => c.weaponId),
        priorities: p.priorities && typeof p.priorities === 'object' ? { ...p.priorities } : {},
        commanderPriority: typeof p.commanderPriority === 'string' ? p.commanderPriority : 'first',
      };
    });
    const activeIndex = Math.max(0, Math.min(presets.length - 1, Math.floor(src.activeIndex || 0)));
    return { activeIndex, presets };
  }

  _getFormationDraftDiff() {
    const draft = this._formDraft;
    const live = this.state.formations;
    if (!draft || !live) return { hasChanges: false, layoutChanged: false };

    const curLivePreset = live.presets?.[live.activeIndex];
    const curDraftPreset = draft.presets?.[draft.activeIndex];
    let layoutChanged = draft.activeIndex !== live.activeIndex;
    if (!layoutChanged && curLivePreset && curDraftPreset) {
      for (let i = 0; i < WEAPON_SLOT_LAYOUT.length; i++) {
        if (curLivePreset.pads?.[i] !== curDraftPreset.pads?.[i]) {
          layoutChanged = true;
          break;
        }
      }
    }

    const hasChanges = JSON.stringify(draft) !== JSON.stringify(live);
    return { hasChanges, layoutChanged };
  }

  _updateFormationSaveButton() {
    if (!this.elBtnFormationSave) return;
    const { hasChanges, layoutChanged } = this._getFormationDraftDiff();
    const willResetWave = Boolean(this.engine.waveActive && layoutChanged);
    this.elBtnFormationSave.classList.toggle('is-dirty', hasChanges);
    this.elBtnFormationSave.classList.toggle('is-wave-reset', willResetWave);
    this.elBtnFormationSave.textContent = willResetWave
      ? 'Kaydet & Dalgayı Yenile'
      : 'Kaydet & Uygula';
  }

  switchFormationPreset(idx) {
    const draft = this._formDraft;
    if (!draft) return;
    if (!Number.isInteger(idx) || idx < 0 || idx >= draft.presets.length) return;
    if (draft.activeIndex === idx) return;

    draft.activeIndex = idx;
    const slotByWId = new Map(this.state.slots.map((s) => [s.weaponId, s]));
    const firstPad = draft.presets[idx]?.pads?.findIndex((wid) => {
      const sl = slotByWId.get(wid);
      return sl && sl.unlocked && sl.level >= 1;
    });
    this.selectedFormationPad = (firstPad !== undefined && firstPad >= 0) ? firstPad : 0;
    sound.playLatchClick();
    this.renderFormationModal();
  }

  swapFormationPads(padA, padB) {
    const draft = this._formDraft;
    if (!draft || padA === padB) return;
    const preset = draft.presets[draft.activeIndex];
    if (!preset || padA < 0 || padB < 0 || padA >= preset.pads.length || padB >= preset.pads.length) return;

    const tmp = preset.pads[padA];
    preset.pads[padA] = preset.pads[padB];
    preset.pads[padB] = tmp;

    this.selectedFormationPad = padB;
    sound.playEquip();
    this.renderFormationModal();
  }

  resetActiveFormation() {
    const draft = this._formDraft;
    if (!draft) return;
    const idx = draft.activeIndex || 0;
    const fresh = createDefaultFormationPreset(idx);
    const cur = draft.presets[idx];
    if (cur) fresh.name = cur.name;
    draft.presets[idx] = fresh;
    this.selectedFormationPad = 0;
    sound.playLatchClick();
    this.renderFormationModal();
    this.showToast('Taslak varsayılana sıfırlandı (Kaydet ile uygula)');
  }

  saveAndApplyFormationDraft() {
    if (!this._formDraft) {
      this.closeModal();
      return;
    }
    const { hasChanges, layoutChanged } = this._getFormationDraftDiff();
    if (!hasChanges) {
      this.closeModal();
      return;
    }

    this.state.formations = this._cloneFormations(this._formDraft);
    applyActiveFormation(this.state);
    const waveReset = this.engine.applyFormationWithCleanWaveReset(layoutChanged);

    this._formDraft = null;
    this._quickWeaponPrevKey = '';
    if (this.quickWeaponSlotIndex !== null) {
      this.renderQuickWeaponCard(true);
      this.positionQuickWeaponCard();
    }
    sound.playMerge();
    saveState(this.state);
    this.closeModal();
    this.refreshAll();

    const presetName = getActiveFormationPreset(this.state)?.name || `Dizilim ${(this.state.formations.activeIndex || 0) + 1}`;
    this.showToast(
      waveReset
        ? `✅ ${presetName} kaydedildi — dalga yeni düzenle yenilendi!`
        : `✅ ${presetName} kaydedildi ve uygulandı!`
    );
  }

  setWeaponTargetPriority(weaponId, mode) {
    const preset = getActiveFormationPreset(this.state);
    if (!preset || !WEAPONS_BY_ID[weaponId]) return;
    if (!preset.priorities || typeof preset.priorities !== 'object') {
      preset.priorities = {};
    }
    if (mode === 'first') {
      delete preset.priorities[weaponId];
    } else {
      preset.priorities[weaponId] = mode;
    }
    sound.playLatchClick();
    saveState(this.state);
    this._quickWeaponPrevKey = '';
    if (this.quickWeaponSlotIndex !== null) {
      this.renderQuickWeaponCard(true);
    }
    if (this.activeModalId === 'modal-formation') {
      this.renderFormationModal();
    }
  }

  setDraftWeaponPriority(weaponId, mode) {
    const draft = this._formDraft;
    if (!draft || !WEAPONS_BY_ID[weaponId]) return;
    const preset = draft.presets[draft.activeIndex];
    if (!preset) return;
    if (!preset.priorities || typeof preset.priorities !== 'object') {
      preset.priorities = {};
    }
    if (mode === 'first') {
      delete preset.priorities[weaponId];
    } else {
      preset.priorities[weaponId] = mode;
    }
    sound.playLatchClick();
    this.renderFormationModal();
  }

  setDraftCommanderPriority(mode) {
    const draft = this._formDraft;
    if (!draft) return;
    const preset = draft.presets[draft.activeIndex];
    if (!preset) return;
    preset.commanderPriority = mode;
    sound.playLatchClick();
    this.renderFormationModal();
  }

  _clearFormDrag() {
    if (this._formDragState?.ghost) {
      this._formDragState.ghost.remove();
    }
    this._formDragState = null;
    this.elFormationGrid?.querySelectorAll('.is-drop-target').forEach((el) => el.classList.remove('is-drop-target'));
  }

  renderFormationModal() {
    if (!this.elFormationGrid) return;
    const draft = this._formDraft || this.state.formations;
    const activeIdx = draft?.activeIndex || 0;
    const preset = draft?.presets?.[activeIdx] || createDefaultFormationPreset(activeIdx);
    this._hudCache.formWaveLocked = Boolean(this.engine.waveActive);

    this._setText(this.elBadgeFormationPreset, 'formPresetBadge', String((this.state.formations?.activeIndex || 0) + 1));

    for (const btn of this.elFormationPresetBtns || []) {
      const idx = Number(btn.getAttribute('data-preset-idx'));
      const isActive = idx === activeIdx;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.disabled = false;
      const pName = draft?.presets?.[idx]?.name;
      if (pName) btn.title = pName;
    }

    if (this.elInputFormationName) {
      if (document.activeElement !== this.elInputFormationName) {
        this.elInputFormationName.value = preset?.name || `Dizilim ${activeIdx + 1}`;
      }
      this.elInputFormationName.disabled = false;
    }
    if (this.elBtnFormationReset) {
      this.elBtnFormationReset.disabled = false;
    }

    const slotByWId = new Map(this.state.slots.map((s) => [s.weaponId, s]));
    const pads = preset?.pads || WEAPON_SLOT_LAYOUT.map((c) => c.weaponId);

    const gridFrag = document.createDocumentFragment();
    for (let row = 0; row <= 6; row++) {
      const rowEl = document.createElement('div');
      rowEl.className = 'formation-row';

      const buildPad = (side) => {
        const padIdx = WEAPON_SLOT_LAYOUT.findIndex((c) => c.row === row && c.side === side);
        const wid = pads[padIdx];
        const slot = slotByWId.get(wid);
        const def = slot ? WEAPONS_BY_ID[slot.weaponId] : null;
        const isUnlocked = Boolean(slot && slot.unlocked && slot.level >= 1);
        const isSelected = this.selectedFormationPad === padIdx;
        const prioMode = (isUnlocked && def && preset?.priorities?.[def.id]) ? preset.priorities[def.id] : 'first';
        const prioObj = TARGET_PRIORITY_MODES.find((m) => m.id === prioMode) || TARGET_PRIORITY_MODES[0];

        const padBtn = document.createElement('button');
        padBtn.type = 'button';
        padBtn.className = `form-pad${isUnlocked ? ' is-unlocked' : ' is-empty'}${isSelected ? ' is-selected' : ''}`;
        padBtn.setAttribute('data-pad-idx', String(padIdx));
        padBtn.setAttribute('aria-pressed', String(isSelected));
        if (isUnlocked && def) {
          padBtn.style.setProperty('--pad-color', (RARITIES[def.rarity] || RARITIES.common).color);
          const img = document.createElement('img');
          img.className = 'form-pad-img';
          img.src = this.getWeaponUiSrc(def);
          img.alt = def.name;
          img.draggable = false;
          const info = document.createElement('div');
          info.className = 'form-pad-meta';
          const nm = document.createElement('span');
          nm.className = 'form-pad-name';
          nm.textContent = WEAPON_SHORT_LABELS[def.id] || def.name;
          const badges = document.createElement('div');
          badges.className = 'form-pad-badges';
          const lv = document.createElement('span');
          lv.className = 'form-pad-lv';
          lv.textContent = `Sv.${slot.level}`;
          badges.appendChild(lv);
          if (prioMode !== 'first') {
            const pTag = document.createElement('span');
            pTag.className = `form-pad-prio is-${prioMode}`;
            pTag.textContent = prioObj.short;
            badges.appendChild(pTag);
          }
          info.append(nm, badges);
          padBtn.append(img, info);
        } else {
          const emptyTxt = document.createElement('span');
          emptyTxt.className = 'form-pad-empty-txt';
          emptyTxt.textContent = 'BOŞ YUVA';
          padBtn.appendChild(emptyTxt);
        }

        padBtn.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button !== 0) return;
          if (!isUnlocked && this.selectedFormationPad === null) {
            return;
          }
          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;

          const onMove = (mv) => {
            if (!isUnlocked) return;
            const dx = mv.clientX - startX;
            const dy = mv.clientY - startY;
            if (!dragging && Math.hypot(dx, dy) >= 7) {
              dragging = true;
              ghost = document.createElement('div');
              ghost.className = 'form-drag-ghost';
              if (def) {
                const gImg = document.createElement('img');
                gImg.src = this.getWeaponUiSrc(def);
                gImg.alt = '';
                ghost.appendChild(gImg);
              }
              document.body.appendChild(ghost);
              this._formDragState = { fromIdx: padIdx, ghost };
            }
            if (dragging && ghost) {
              ghost.style.left = `${mv.clientX}px`;
              ghost.style.top = `${mv.clientY}px`;
              this.elFormationGrid?.querySelectorAll('.is-drop-target').forEach((el) => el.classList.remove('is-drop-target'));
              const hits = document.elementsFromPoint(mv.clientX, mv.clientY);
              const targetPad = hits.find((el) => el.classList?.contains('form-pad'));
              if (targetPad && Number(targetPad.getAttribute('data-pad-idx')) !== padIdx) {
                targetPad.classList.add('is-drop-target');
              }
            }
          };

          const onUp = (up) => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            if (dragging) {
              const hits = document.elementsFromPoint(up.clientX, up.clientY);
              const targetPad = hits.find((el) => el.classList?.contains('form-pad'));
              this._clearFormDrag();
              if (targetPad) {
                const toIdx = Number(targetPad.getAttribute('data-pad-idx'));
                if (Number.isInteger(toIdx) && toIdx !== padIdx) {
                  this.swapFormationPads(padIdx, toIdx);
                }
              }
              return;
            }
            if (this.selectedFormationPad === null) {
              if (isUnlocked) {
                this.selectedFormationPad = padIdx;
                sound.playLatchClick();
                this.renderFormationModal();
              }
            } else if (this.selectedFormationPad === padIdx) {
              this.selectedFormationPad = null;
              sound.playLatchClick();
              this.renderFormationModal();
            } else {
              const selWid = pads[this.selectedFormationPad];
              const selSlot = slotByWId.get(selWid);
              const selUnlocked = Boolean(selSlot && selSlot.unlocked && selSlot.level >= 1);
              if (selUnlocked) {
                this.swapFormationPads(this.selectedFormationPad, padIdx);
              } else if (isUnlocked) {
                this.selectedFormationPad = padIdx;
                sound.playLatchClick();
                this.renderFormationModal();
              }
            }
          };

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        });

        return padBtn;
      };

      const roadStrip = document.createElement('div');
      roadStrip.className = 'formation-road-strip';
      if (row === 0) {
        const lbl = document.createElement('span');
        lbl.className = 'formation-lane-tag';
        lbl.textContent = '↓';
        roadStrip.appendChild(lbl);
      } else if (row === 6) {
        const lbl = document.createElement('span');
        lbl.className = 'formation-lane-tag is-base';
        lbl.textContent = '🛡';
        roadStrip.appendChild(lbl);
      }

      rowEl.append(buildPad('left'), roadStrip, buildPad('right'));
      gridFrag.appendChild(rowEl);
    }
    this.elFormationGrid.replaceChildren(gridFrag);

    const selWid = this.selectedFormationPad !== null ? pads[this.selectedFormationPad] : null;
    const selSlot = selWid ? slotByWId.get(selWid) : null;
    const selDef = selSlot && selSlot.unlocked && selSlot.level >= 1 ? WEAPONS_BY_ID[selSlot.weaponId] : null;
    if (this.elFormationSelLabel) {
      this.elFormationSelLabel.textContent = selDef
        ? `${selDef.name} • Hedef Önceliği`
        : 'Bir taret seç (Hedef Önceliği)';
    }
    if (this.elFormationTurretPriority) {
      const curMode = selDef ? (preset?.priorities?.[selDef.id] || 'first') : null;
      const tFrag = document.createDocumentFragment();
      for (const mode of TARGET_PRIORITY_MODES) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `form-prio-btn${curMode === mode.id ? ' is-active' : ''}`;
        pb.textContent = mode.label;
        pb.disabled = !selDef;
        pb.setAttribute('aria-pressed', String(curMode === mode.id));
        if (selDef) {
          pb.addEventListener('click', () => this.setDraftWeaponPriority(selDef.id, mode.id));
        }
        tFrag.appendChild(pb);
      }
      this.elFormationTurretPriority.replaceChildren(tFrag);
    }

    if (this.elFormationCmdPriority) {
      const cmdMode = preset?.commanderPriority || 'first';
      const cFrag = document.createDocumentFragment();
      for (const mode of TARGET_PRIORITY_MODES) {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `form-prio-btn${cmdMode === mode.id ? ' is-active' : ''}`;
        pb.textContent = mode.label;
        pb.setAttribute('aria-pressed', String(cmdMode === mode.id));
        pb.addEventListener('click', () => this.setDraftCommanderPriority(mode.id));
        cFrag.appendChild(pb);
      }
      this.elFormationCmdPriority.replaceChildren(cFrag);
    }

    this._updateFormationSaveButton();
  }

  tickCrateTimer() {
    const endsAt = this.state.crateUpgradeEndsAt || 0;
    if (endsAt > 0) {
      const now = Date.now();
      const remainingMs = endsAt - now;
      if (remainingMs <= 0) {
        const oldLv = this.state.crateLevel || 1;
        const prevMax = getMaxCrateMultiForLevel(oldLv);
        this.state.crateUpgradeEndsAt = 0;
        this.state.crateUpgradeDuration = 0;
        this.state.crateUpgradeStage = 0;
        this.state.crateLevel = Math.min(MAX_CRATE_LEVEL, oldLv + 1);
        const newMax = getMaxCrateMultiForLevel(this.state.crateLevel);
        saveState(this.state);
        sound.playMerge();
        let multiSuffix = '';
        if (prevMax === 0 && newMax > 0) {
          multiSuffix = ` • Yeni: Oto-Kasa (×${newMax}) açıldı!`;
        } else if (newMax > prevMax) {
          multiSuffix = ` • Yeni: Oto-Kasa ×${newMax} açıldı!`;
        }
        this.showToast(`🎉 Cephane Seviye ${this.state.crateLevel} tamamlandı!${multiSuffix}`);
        this.refreshAll();
        return;
      }

      const totalMs = Math.max(1000, this.state.crateUpgradeDuration || remainingMs);
      const pct = Math.max(0, Math.min(100, ((totalMs - remainingMs) / totalMs) * 100));
      const remSec = remainingMs / 1000;
      const compactTime = formatCompactClock(remSec);

      this._setWidth(this.elCrateTimerFill, 'crateTimerW', `${pct.toFixed(1)}%`);
      this._setText(this.elCrateLvStatus, 'crateLvStatus', `Sv. ${this.state.crateLevel || 1}`);

      if (this.activeModalId === 'modal-crate-level') {
        this._setText(this.elModalCrateLiveClock, 'modalCrateLiveClock', compactTime);
        this._setWidth(this.elModalCrateProgFill, 'modalCrateProgW', `${pct.toFixed(1)}%`);
        this._setText(this.elModalCrateProgText, 'modalCrateProgTxt', `%${Math.round(pct)}`);
        this.elBtnUpgradeCrate.disabled = true;
        this.elBtnUpgradeCrate.classList.remove('is-core-rush');
        this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', `GELİŞTİRİLİYOR • ${compactTime}`);
      }
    }

    if (this.activeModalId === 'modal-dungeon') {
      const rolledOver = syncBossHuntDailyReset(this.state);
      if (rolledOver) {
        saveState(this.state);
        this.refreshDungeonModal();
      } else {
        this._updateDungeonResetClock();
      }
    }

    if (!this.engine.waveActive && (this.state.autoWave || this.engine.restartDelay > 0)) {
      this.refreshWaveControls();
    }
  }

  renderBenchBackground(force = false) {
    if (!this.elBenchArtCanvas || !this.elCrateStation) return;
    const w = Math.round(this.elCrateStation.clientWidth || 0);
    const h = Math.round(this.elCrateStation.clientHeight || 0);
    if (w < 80 || h < 50) return;

    const cs = getComputedStyle(this.elCrateStation);
    const rootCs = getComputedStyle(document.documentElement);
    const apronH = Math.round(parseFloat(cs.getPropertyValue('--bench-apron-h'))) || 30;
    const lipH = Math.round(parseFloat(cs.getPropertyValue('--bench-lip-h'))) || 8;
    const biome = document.documentElement.dataset.biome || 'desert';
    const rimTint = rootCs.getPropertyValue('--biome-rim-tint').trim() || '#f5c431';
    const ambientGlow = rootCs.getPropertyValue('--biome-ambient-glow').trim() || 'rgba(248, 210, 125, 0.24)';
    const lowFx = Boolean(this.state?.lowFxMode);

    const key = `${w}|${h}|${apronH}|${lipH}|${biome}|${lowFx ? 1 : 0}`;
    if (!force && this._benchBgKey === key) return;
    this._benchBgKey = key;

    renderWorkbenchCanvas(this.elBenchArtCanvas, {
      apronH,
      lipH,
      rimTint,
      ambientGlow,
      lowFx,
    });
  }

  refreshBench() {
    const showRoll = Boolean(this.pendingRoll);
    if (this._hudCache.showRoll !== showRoll) {
      this._hudCache.showRoll = showRoll;
      this.elBenchDefault.classList.toggle('hidden', showRoll);
      this.elRollCard.classList.toggle('hidden', !showRoll);
    }

    this.renderBenchBackground();
    if (showRoll) return;

    const lv = this.state.crateLevel || 1;
    const visualLv = this.previewCrateLv || lv;
    if (this.elBenchArmoryStage && this._benchCrateArtLv !== visualLv) {
      this._benchCrateArtLv = visualLv;
      this.elBenchArmoryStage.replaceChildren(
        createBenchCrateImg(visualLv, 'armory-img bench-crate-evo-img')
      );
    }
    const isMaxLv = lv >= MAX_CRATE_LEVEL;
    const step = getCrateUpgradeStep(lv);
    const endsAt = this.state.crateUpgradeEndsAt || 0;
    const isUpgrading = endsAt > Date.now();
    const unlockedWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    const canUpgradeNow = !isUpgrading && !isMaxLv && Boolean(step) && unlockedWave >= step.reqWave && this.state.gold >= step.goldCost;
    const benchMode = isUpgrading ? 'upgrading' : (isMaxLv || !step) ? 'max' : canUpgradeNow ? 'ready' : 'normal';

    if (this._hudCache.benchMode !== benchMode) {
      this._hudCache.benchMode = benchMode;
      this.elBtnOpenCrateLv.classList.toggle('ready-glow', benchMode === 'ready');
      this.elBtnOpenCrateLv.classList.toggle('upgrading', benchMode === 'upgrading');
      this.elCrateTimerBar.classList.toggle('hidden', benchMode !== 'upgrading');
      this.elCrateLvStatus.classList.toggle('timer', benchMode === 'upgrading');
      this.elCrateLvStatus.classList.toggle('ready', benchMode === 'max' || benchMode === 'ready');
    }

    this._setText(this.elCrateLvStatus, 'crateLvStatus', `Sv. ${lv}`);
    if (isUpgrading) {
      this.tickCrateTimer();
    }

    const bones = this.state.bones || 0;
    const autoUnlocked = isAutoCrateUnlocked(lv);
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const selectedMulti = sanitizeAutoCrateMulti(this.state.crateMulti, lv);
    this.state.crateMulti = selectedMulti;
    if (!autoUnlocked && this.autoCrateActive) {
      this.autoCrateActive = false;
      if (this._autoCrateTimer) {
        clearTimeout(this._autoCrateTimer);
        this._autoCrateTimer = null;
      }
    }
    const disabled = this.isOpeningCrate || bones < 1;
    const isArcade = this.isArcadeTheme();

    if (this.elBtnCrateAuto) {
      const stopRar = this.state.autoStopRarity || 'epic';
      const stopColor = RARITIES[stopRar]?.color || '#a855f7';
      const stopLabel = RARITIES[stopRar]?.label || 'Epik';
      const btnKey = `${autoUnlocked ? 1 : 0}|${this.autoCrateActive ? 1 : 0}|${selectedMulti}|${maxMulti}|${isArcade ? 1 : 0}|${stopLabel}`;
      if (this._hudCache.autoBtnKey !== btnKey) {
        this._hudCache.autoBtnKey = btnKey;
        this.elBtnCrateAuto.classList.toggle('is-locked', !autoUnlocked);
        this.elBtnCrateAuto.classList.toggle('is-active', autoUnlocked && this.autoCrateActive);
        this.elBtnCrateAuto.setAttribute('aria-pressed', String(autoUnlocked && this.autoCrateActive));
        if (this.elCrateAutoIcon) {
          this.elCrateAutoIcon.classList.toggle('hidden', autoUnlocked);
          if (!autoUnlocked) {
            if (isArcade) {
              this.elCrateAutoIcon.replaceChildren(createArcadeLockSvg('auto-btn-lock-svg'));
            } else {
              this.elCrateAutoIcon.textContent = '🔒';
            }
          }
        }
        this.elCrateAutoDot?.classList.toggle('hidden', !autoUnlocked);
        if (this.elCrateAutoLabel) {
          this.elCrateAutoLabel.textContent = autoUnlocked && this.autoCrateActive ? 'DUR' : 'OTO';
        }
        if (this.elCrateAutoBadge) {
          if (!autoUnlocked) {
            this.elCrateAutoBadge.textContent = `Sv.${AUTO_CRATE_UNLOCK_LEVEL}`;
          } else if (this.autoCrateActive) {
            this.elCrateAutoBadge.textContent = `×${selectedMulti}`;
          } else {
            this.elCrateAutoBadge.textContent = `×${selectedMulti} ▾`;
          }
        }
        this.elBtnCrateAuto.title = !autoUnlocked
          ? `Oto-Kasa Cephane Sv. ${AUTO_CRATE_UNLOCK_LEVEL}'te açılır`
          : this.autoCrateActive
            ? `Oto-Kasa çalışıyor (×${selectedMulti})`
            : `Oto-Kasa: ×${selectedMulti} (Maks. ×${maxMulti})`;
        this.elBtnCrateAuto.setAttribute(
          'aria-label',
          !autoUnlocked
            ? `Oto-Kasa kilitli, Cephane Sv. ${AUTO_CRATE_UNLOCK_LEVEL} gerekli`
            : this.autoCrateActive
              ? `Oto-Kasayı Durdur (×${selectedMulti})`
              : `Oto-Kasa ayarları (×${selectedMulti}, Bildirim: ${stopLabel}+)`
        );
      }
      if (this._hudCache.autoStopColor !== stopColor) {
        this._hudCache.autoStopColor = stopColor;
        this.elCrateAutoDot?.style.setProperty('--auto-stop-color', stopColor);
        this.elBtnCrateAuto.style.setProperty('--auto-stop-color', stopColor);
      }
      const autoMode = !autoUnlocked ? 'locked' : this.autoCrateActive ? 'active' : 'ready';
      const autoArtKey = `${autoMode}|${stopColor}`;
      if (this.elBenchAutoStage && this._benchAutoArtKey !== autoArtKey) {
        this._benchAutoArtKey = autoArtKey;
        this.elBenchAutoStage.replaceChildren(
          createBenchAutoImg(autoMode, stopColor, 'auto-box-img')
        );
      }
    }

    if (this._hudCache.isOpeningCrate !== this.isOpeningCrate) {
      this._hudCache.isOpeningCrate = this.isOpeningCrate;
      this.elBtnMainCrate.classList.toggle('is-opening', this.isOpeningCrate);
    }
    const isEmpty = bones < 1 && !this.isOpeningCrate;
    if (this._hudCache.benchEmpty !== isEmpty) {
      this._hudCache.benchEmpty = isEmpty;
      this.elBtnMainCrate.classList.toggle('is-empty', isEmpty);
    }
    const countLabel = bones.toLocaleString('tr-TR');
    if (this._hudCache.benchBonesLabel !== countLabel) {
      this._hudCache.benchBonesLabel = countLabel;
      this.elMainCrateCount.textContent = countLabel;
      this.elBtnMainCrate.setAttribute('aria-label', `Silah Sandığı Aç (${bones} kemik, ×1)`);
    }
    if (this._hudCache.benchBtnDisabled !== disabled) {
      this._hudCache.benchBtnDisabled = disabled;
      this.elBtnMainCrate.disabled = disabled;
    }
  }

  renderCombatStatsModal() {
    if (!this.elStatsBreakdownList) return;
    const wave = this.state.wave || 1;
    const stats = this.getDetailedPowerStats();
    const recDps = getRecommendedWaveDps(wave);
    const readiness = getPowerReadinessState(stats.totalDps, recDps);

    const fmtVal = (v) => (v >= 100000 ? formatCompactGold(v) : Math.round(v).toLocaleString('tr-TR'));

    if (this.elModalStatsWaveBadge) {
      this.elModalStatsWaveBadge.textContent = `Dalga ${wave}`;
    }
    if (this.elStatsCurDps) {
      this.elStatsCurDps.textContent = `${fmtVal(stats.totalDps)} DPS`;
    }
    if (this.elStatsRecDps) {
      this.elStatsRecDps.textContent = `${fmtVal(recDps)} DPS`;
    }
    if (this.elStatsReadinessGauge) {
      const gaugePos = computeReadinessGaugePos(readiness.ratio);
      this.elStatsReadinessGauge.style.setProperty('--gauge-pos', String(gaugePos));
      this.elStatsReadinessGauge.setAttribute('aria-valuenow', String(Math.min(165, readiness.pct)));
      this.elStatsReadinessGauge.setAttribute('aria-valuetext', `${readiness.label} %${readiness.pct}`);
    }
    for (const seg of this.elStatsGaugeSegs || []) {
      seg.classList.toggle('is-active', seg.getAttribute('data-gauge-tier') === readiness.tier);
    }
    if (this.elStatsReadinessPill) {
      this.elStatsReadinessPill.className = `stats-readiness-pill is-${readiness.tier}`;
    }
    if (this.elStatsReadinessPillText) {
      this.elStatsReadinessPillText.textContent = `${readiness.label} • %${readiness.pct}`;
    }
    if (this.elStatsPowerDelta) {
      const diff = Math.round(stats.totalDps - recDps);
      if (diff > 0) {
        this.elStatsPowerDelta.textContent = `+${fmtVal(diff)} DPS`;
        this.elStatsPowerDelta.className = 'stats-power-delta is-ahead';
      } else if (diff < 0) {
        this.elStatsPowerDelta.textContent = `-${fmtVal(Math.abs(diff))} DPS`;
        this.elStatsPowerDelta.className = 'stats-power-delta is-behind';
      } else {
        this.elStatsPowerDelta.textContent = 'Eşit';
        this.elStatsPowerDelta.className = 'stats-power-delta is-even';
      }
    }
    if (this.elStatsMetaWeapons) {
      this.elStatsMetaWeapons.textContent = fmtVal(stats.scaledTurretDps);
    }
    if (this.elStatsMetaCmd) {
      this.elStatsMetaCmd.textContent = fmtVal(stats.cmdDps);
    }
    if (this.elStatsMetaMultLbl && this.elStatsMetaMult) {
      if (stats.defenseMult > 1.02) {
        this.elStatsMetaMultLbl.textContent = 'Kontrol';
        this.elStatsMetaMult.textContent = `×${stats.defenseMult.toFixed(2)}`;
      } else {
        this.elStatsMetaMultLbl.textContent = 'Ordu';
        this.elStatsMetaMult.textContent = `×${stats.armyMult.toFixed(2)}`;
      }
    }

    for (const btn of this.elStatsTabBtns || []) {
      const isTab = btn.getAttribute('data-stats-tab') === this.combatStatsTab;
      btn.classList.toggle('active', isTab);
      btn.setAttribute('aria-selected', String(isTab));
    }

    const isArcade = this.isArcadeTheme();
    const rows = [];

    if (this.combatStatsTab === 'live') {
      const activeLive = this.engine?.waveDamageStats?.total > 0 ? this.engine.waveDamageStats : null;
      const sourceStats = activeLive || this.engine?.lastWaveDamageStats || null;
      const elapsed = sourceStats?.elapsed || 0;
      const dpsTxt = elapsed > 0.5 ? ` • ${fmtVal(Math.round(sourceStats.total / elapsed))}/sn` : '';

      if (this.elStatsSummaryMode) {
        if (activeLive) {
          this.elStatsSummaryMode.textContent = 'CANLI';
          this.elStatsSummaryMode.className = 'stats-summary-mode is-live';
        } else if (sourceStats) {
          this.elStatsSummaryMode.textContent = `D.${sourceStats.wave} SONU`;
          this.elStatsSummaryMode.className = 'stats-summary-mode';
        } else {
          this.elStatsSummaryMode.textContent = 'BEKLİYOR';
          this.elStatsSummaryMode.className = 'stats-summary-mode';
        }
      }
      if (this.elStatsTabSub) {
        if (activeLive) {
          const wavePrefix = sourceStats.wave !== wave ? `D.${sourceStats.wave} • ` : '';
          this.elStatsTabSub.textContent = `${wavePrefix}Toplam ${fmtVal(sourceStats.total)}${dpsTxt}`;
        } else if (sourceStats) {
          this.elStatsTabSub.textContent = `Toplam ${fmtVal(sourceStats.total)}${dpsTxt}`;
        } else {
          this.elStatsTabSub.textContent = 'Dalga Başlayınca Dolar';
        }
      }

      if (sourceStats && sourceStats.total > 0) {
        const slotByWId = new Map((this.state.slots || []).map((s) => [s.weaponId, s]));
        for (const [srcId, dmg] of Object.entries(sourceStats.bySource || {})) {
          if (!(dmg > 0)) continue;
          if (srcId === 'commander') {
            rows.push({
              id: 'commander',
              name: 'Komutan',
              lvText: `Rütbe ${this.state.commander?.rank || 0}`,
              value: dmg,
              color: '#4ade80',
              isCommander: true,
              bonuses: stats.bonuses,
            });
          } else {
            const def = WEAPONS_BY_ID[srcId];
            if (!def) continue;
            const slot = slotByWId.get(srcId);
            rows.push({
              id: def.id,
              def,
              name: def.name,
              lvText: slot ? `Sv.${slot.level}` : 'Taret',
              value: dmg,
              color: (RARITIES[def.rarity] || RARITIES.common).color,
              isCommander: false,
            });
          }
        }
      }
    } else {
      if (this.elStatsSummaryMode) {
        this.elStatsSummaryMode.textContent = 'TEORİK';
        this.elStatsSummaryMode.className = 'stats-summary-mode';
      }
      if (this.elStatsTabSub) {
        this.elStatsTabSub.textContent = stats.defenseMult > 1.02
          ? `Ham ${fmtVal(stats.rawTotalDps)} • ×${stats.defenseMult.toFixed(2)} = ${fmtVal(stats.totalDps)}/sn`
          : `Ham ${fmtVal(stats.rawTotalDps)} • ${fmtVal(stats.totalDps)}/sn`;
      }
      for (const item of stats.weaponEntries) {
        rows.push({
          id: item.id,
          def: item.def,
          name: item.def.name,
          lvText: `Sv.${item.level}`,
          value: item.dps,
          color: (RARITIES[item.def.rarity] || RARITIES.common).color,
          isCommander: false,
        });
      }
      rows.push({
        id: 'commander',
        name: 'Komutan',
        lvText: `Rütbe ${this.state.commander?.rank || 0}`,
        value: stats.cmdDps,
        color: '#4ade80',
        isCommander: true,
        bonuses: stats.bonuses,
      });
    }

    rows.sort((a, b) => b.value - a.value);
    const totalVal = rows.reduce((s, r) => s + r.value, 0) || 1;

    if (rows.length === 0) {
      this._statsRowMap.clear();
      const empty = document.createElement('div');
      empty.className = 'stats-empty';
      empty.textContent = 'Henüz canlı hasar kaydı yok. Dalgayı başlattığında silahların ve Komutanın vurduğu net hasar burada sıralanacak.';
      this.elStatsBreakdownList.replaceChildren(empty);
      return;
    }

    const existingEmpty = this.elStatsBreakdownList.querySelector('.stats-empty');
    if (existingEmpty) existingEmpty.remove();

    const activeIds = new Set(rows.map((r) => r.id));
    for (const [id, entry] of this._statsRowMap.entries()) {
      if (!activeIds.has(id)) {
        entry.el.remove();
        this._statsRowMap.delete(id);
      }
    }

    const unitSuffix = this.combatStatsTab === 'dps' ? ' DPS' : '';
    const container = this.elStatsBreakdownList;
    rows.forEach((r, idx) => {
      const rank = idx + 1;
      const isLeader = idx === 0;
      const showMvp = isLeader && rows.length >= 2;
      const sharePct = (r.value / totalVal) * 100;
      const barPct = Math.max(3, Math.min(100, Number(sharePct.toFixed(1))));
      const imgSrc = r.isCommander
        ? (isArcade
          ? getArcadeCommanderPortraitUrl(r.bonuses?.helmetSetId, r.bonuses?.armorSetId, r.bonuses?.rankInfo?.rank ?? this.state.commander?.rank ?? 0)
          : './assets/units/commander.png?v=67')
        : this.getWeaponUiSrc(r.def);

      let entry = this._statsRowMap.get(r.id);
      if (!entry) {
        const el = document.createElement('div');
        el.className = 'stats-row';

        const iconWrap = document.createElement('div');
        iconWrap.className = 'stats-row-icon-wrap';
        const iconBox = document.createElement('div');
        iconBox.className = 'stats-row-icon';
        const img = document.createElement('img');
        img.decoding = 'async';
        iconBox.appendChild(img);
        const rankEl = document.createElement('span');
        rankEl.className = 'stats-row-rank';
        iconWrap.append(iconBox, rankEl);

        const mid = document.createElement('div');
        mid.className = 'stats-row-mid';
        const top = document.createElement('div');
        top.className = 'stats-row-top';
        const nameEl = document.createElement('span');
        nameEl.className = 'stats-row-name';
        const lvEl = document.createElement('span');
        lvEl.className = 'stats-row-lv';
        const mvpEl = document.createElement('span');
        mvpEl.className = 'stats-row-mvp';
        mvpEl.textContent = 'MVP';
        top.append(nameEl, lvEl, mvpEl);

        const track = document.createElement('div');
        track.className = 'stats-row-bar-track';
        const fillEl = document.createElement('div');
        fillEl.className = 'stats-row-bar-fill';
        track.appendChild(fillEl);
        mid.append(top, track);

        const vals = document.createElement('div');
        vals.className = 'stats-row-vals';
        const dmgEl = document.createElement('span');
        dmgEl.className = 'stats-row-dmg';
        const pctEl = document.createElement('span');
        pctEl.className = 'stats-row-pct';
        vals.append(dmgEl, pctEl);

        el.append(iconWrap, mid, vals);
        entry = { el, rankEl, img, nameEl, lvEl, mvpEl, fillEl, dmgEl, pctEl, lastSrc: '', lastColor: '' };
        this._statsRowMap.set(r.id, entry);
      }

      if (entry.lastColor !== r.color) {
        entry.lastColor = r.color;
        entry.el.style.setProperty('--rar-color', r.color);
      }
      entry.el.classList.toggle('is-leader', isLeader);
      const rankTxt = String(rank);
      if (entry.rankEl.textContent !== rankTxt) entry.rankEl.textContent = rankTxt;
      if (entry.lastSrc !== imgSrc) {
        entry.lastSrc = imgSrc;
        entry.img.src = imgSrc;
      }
      if (entry.img.alt !== r.name) entry.img.alt = r.name;
      if (entry.nameEl.textContent !== r.name) entry.nameEl.textContent = r.name;
      if (entry.lvEl.textContent !== r.lvText) entry.lvEl.textContent = r.lvText;
      entry.mvpEl.classList.toggle('hidden', !showMvp);

      const widthStr = `${barPct}%`;
      if (entry.fillEl.style.width !== widthStr) entry.fillEl.style.width = widthStr;
      const dmgTxt = `${fmtVal(r.value)}${unitSuffix}`;
      if (entry.dmgEl.textContent !== dmgTxt) entry.dmgEl.textContent = dmgTxt;
      const pctTxt = `%${sharePct.toFixed(1)}`;
      if (entry.pctEl.textContent !== pctTxt) entry.pctEl.textContent = pctTxt;

      const currentAtIdx = container.children[idx];
      if (entry.el !== currentAtIdx) {
        container.insertBefore(entry.el, currentAtIdx || null);
      }
    });
  }

  onAutoCrateBtnClick() {
    if (this.autoCrateActive) {
      this.stopAutoCrate(false);
      this.showToast('⏹️ Oto-Kasa durduruldu.');
      return;
    }
    this.openModal('modal-crate-auto');
  }

  renderCrateAutoModal() {
    if (!this.elCrateAutoRarityGrid) return;
    const lv = this.state.crateLevel || 1;
    const autoUnlocked = isAutoCrateUnlocked(lv);
    const selectedMulti = sanitizeAutoCrateMulti(this.state.crateMulti, lv);
    this.state.crateMulti = selectedMulti;
    const nextUnlock = getNextCrateMultiUnlock(lv);
    const isArcade = this.isArcadeTheme();

    let selectedRar = this.state.autoStopRarity || 'epic';
    if (!RARITY_ORDER.slice(1).includes(selectedRar)) {
      selectedRar = 'rare';
    }
    if (lv < (RARITY_UNLOCK_CRATE_LEVEL[selectedRar] || 1)) {
      const unlockedRars = RARITY_ORDER.slice(1).filter((r) => lv >= (RARITY_UNLOCK_CRATE_LEVEL[r] || 1));
      selectedRar = unlockedRars.length > 0 ? unlockedRars[unlockedRars.length - 1] : 'uncommon';
    }

    if (this.elModalAutoMultiBadge) {
      this.elModalAutoMultiBadge.textContent = autoUnlocked
        ? `OTO ×${selectedMulti}`
        : `🔒 Sv.${AUTO_CRATE_UNLOCK_LEVEL}`;
    }

    if (this.elCrateAutoTierGrid) {
      const tierFrag = document.createDocumentFragment();
      for (const tier of CRATE_MULTI_UNLOCKS) {
        const unlocked = lv >= tier.reqLevel;
        const isSelected = unlocked && selectedMulti === tier.multi;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `auto-tier-btn${isSelected ? ' is-selected' : ''}${unlocked ? '' : ' is-locked'}`;
        btn.setAttribute('role', 'radio');
        btn.setAttribute('aria-checked', String(isSelected));
        btn.disabled = !unlocked;

        const val = document.createElement('span');
        val.className = 'auto-tier-val';
        val.textContent = `×${tier.multi}`;

        const sub = document.createElement('span');
        sub.className = 'auto-tier-sub';
        if (!unlocked) {
          const lockIco = isArcade
            ? createArcadeLockSvg('crate-multi-lock-ico')
            : createCrateChipSvg('lock');
          sub.append(lockIco, document.createTextNode(`Sv.${tier.reqLevel}`));
        } else {
          sub.textContent = isSelected ? '✓ Seçili' : 'Seç';
        }

        btn.append(val, sub);
        if (unlocked) {
          btn.addEventListener('click', () => {
            this.state.crateMulti = tier.multi;
            sound.playLatchClick();
            saveState(this.state);
            this.refreshBench();
            this.renderCrateAutoModal();
          });
        }
        tierFrag.appendChild(btn);
      }
      this.elCrateAutoTierGrid.replaceChildren(tierFrag);
    }

    if (this.elModalAutoTierHint) {
      if (!autoUnlocked) {
        this.elModalAutoTierHint.textContent = `Cephane Sv.${AUTO_CRATE_UNLOCK_LEVEL} olunca Oto-Kasa (×1) açılır (Şu an Sv.${lv})`;
      } else if (nextUnlock) {
        this.elModalAutoTierHint.textContent = `Sonraki kademe: OTO ×${nextUnlock.multi} → Cephane Sv.${nextUnlock.reqLevel}`;
      } else {
        this.elModalAutoTierHint.textContent = `★ Tüm Oto-Kasa kademeleri (×${getMaxCrateMultiForLevel(MAX_CRATE_LEVEL)}) açık!`;
      }
    }

    if (this.elAutoRaritySection) {
      this.elAutoRaritySection.classList.toggle('is-locked-section', !autoUnlocked);
    }

    const frag = document.createDocumentFragment();
    for (const rId of RARITY_ORDER.slice(1)) {
      const rar = RARITIES[rId];
      const reqLv = RARITY_UNLOCK_CRATE_LEVEL[rId] || 1;
      const rarLocked = lv < reqLv;
      const btnDisabled = !autoUnlocked || rarLocked;
      const isSelected = autoUnlocked && selectedRar === rId && !rarLocked;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `auto-rarity-btn${isSelected ? ' is-selected' : ''}${rarLocked ? ' is-locked' : ''}`;
      btn.style.setProperty('--rar-color', rar.color);
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(isSelected));
      btn.disabled = btnDisabled;

      const lbl = document.createElement('span');
      lbl.className = 'auto-rarity-lbl';
      lbl.textContent = `${rar.label}+`;

      const stateEl = document.createElement('span');
      stateEl.className = 'auto-rarity-state';
      if (lv < reqLv) {
        const lockIco = isArcade
          ? createArcadeLockSvg('crate-multi-lock-ico')
          : createCrateChipSvg('lock');
        stateEl.append(lockIco, document.createTextNode(`Sv.${reqLv}`));
      } else if (isSelected) {
        stateEl.textContent = '✓';
      }

      btn.append(lbl, stateEl);
      if (!btnDisabled) {
        btn.addEventListener('click', () => {
          this.state.autoStopRarity = rId;
          sound.playLatchClick();
          saveState(this.state);
          this.refreshBench();
          this.renderCrateAutoModal();
        });
      }
      frag.appendChild(btn);
    }
    this.elCrateAutoRarityGrid.replaceChildren(frag);

    if (this.elModalAutoNote) {
      this.elModalAutoNote.textContent = autoUnlocked
        ? 'Kopyaları otomatik toplar • Sadece yeni silahta durur • Elle açım: ×1'
        : `Elle kasa açımı hep ×1'dir • Cephane Sv.${AUTO_CRATE_UNLOCK_LEVEL} ile kademeli otomatik açım açılır`;
    }

    if (this.elBtnStartAutoCrate) {
      const bones = this.state.bones || 0;
      this.elBtnStartAutoCrate.classList.toggle('hidden', !autoUnlocked);
      this.elBtnStartAutoCrate.disabled = !autoUnlocked || bones < 1;
      this.elBtnStartAutoCrate.textContent = bones < 1
        ? '🦴 KEMİK GEREKLİ'
        : `OTO-KASA BAŞLAT (×${selectedMulti})`;
    }
    if (this.elBtnAutoGoCrateLv) {
      this.elBtnAutoGoCrateLv.classList.toggle('hidden', autoUnlocked);
    }
  }

  startAutoCrate() {
    const lv = this.state.crateLevel || 1;
    if (!isAutoCrateUnlocked(lv)) {
      this.showToast(`🔒 Oto-Kasa, Cephane Sv.${AUTO_CRATE_UNLOCK_LEVEL} ile açılır.`);
      return;
    }
    if (this.pendingRoll) {
      this.showToast('Önce bekleyen silah kartını onayla veya parçala.');
      return;
    }
    if (this.isOpeningCrate) {
      this.showToast('Kasa açılışı bitmek üzere...');
      return;
    }
    if ((this.state.bones || 0) < 1) {
      this.showToast('🦴 Oto-Kasa için en az 1 kemik gerekli.');
      return;
    }
    if (this.activeModalId === 'modal-crate-auto') {
      this.closeModal();
    }
    const activeMulti = sanitizeAutoCrateMulti(this.state.crateMulti, lv);
    this.state.crateMulti = activeMulti;
    this.autoCrateActive = true;
    sound.playSwitch(true);
    const stopLabel = RARITIES[this.state.autoStopRarity || 'epic']?.label || 'Epik';
    this.showToast(`🤖 Oto-Kasa aktif (×${activeMulti} • ${stopLabel}+ bildirim, kesintisiz)`);
    this.refreshBench();
    this.scheduleAutoCrateStep(80);
  }

  stopAutoCrate(showReason = false, reasonMsg = '') {
    this.autoCrateActive = false;
    if (this._autoCrateTimer) {
      clearTimeout(this._autoCrateTimer);
      this._autoCrateTimer = null;
    }
    this.refreshBench();
    if (showReason && reasonMsg) {
      this.showToast(reasonMsg);
    }
  }

  scheduleAutoCrateStep(delayMs = 220) {
    if (this._autoCrateTimer) clearTimeout(this._autoCrateTimer);
    if (!this.autoCrateActive) return;
    this._autoCrateTimer = setTimeout(() => {
      this._autoCrateTimer = null;
      if (!this.autoCrateActive) return;
      if (this.pendingRoll || this.isOpeningCrate) return;
      const lv = this.state.crateLevel || 1;
      if (!isAutoCrateUnlocked(lv)) {
        this.stopAutoCrate(false);
        return;
      }
      const bones = this.state.bones || 0;
      if (bones < 1) {
        this.stopAutoCrate(true, '🦴 Kemikler bitti — Oto-Kasa durduruldu.');
        return;
      }

      const wantMulti = sanitizeAutoCrateMulti(this.state.crateMulti, lv);
      const openCount = Math.min(wantMulti, bones);
      const weights = getCrateWeightsForLevel(lv, this.state.crateUpgradeStage || 0);
      const stopRarity = this.state.autoStopRarity || 'epic';
      const stopIdx = Math.max(0, RARITY_ORDER.indexOf(stopRarity));

      this.state.bones -= openCount;
      this.state.crateOpens = (this.state.crateOpens || 0) + openCount;

      const drops = Array.from({ length: openCount }, () => rollWeaponByWeights(weights, this.state.slots));
      let bestNewStopIdx = -1;
      let bestNewRarIdx = -1;
      let bestDrop = drops[0];
      let bestRarIdx = -1;
      let bestNotifyDrop = null;
      let bestNotifyRarIdx = -1;
      let notifyCount = 0;

      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        const rIdx = Math.max(0, RARITY_ORDER.indexOf(d.rarity));
        if (rIdx >= bestRarIdx) {
          bestRarIdx = rIdx;
          bestDrop = d;
        }
        const slot = getSlotByWeaponId(this.state, d.id);
        const isUnlocked = Boolean(slot && slot.unlocked && slot.level >= 1);
        if (!isUnlocked && rIdx > bestNewRarIdx) {
          bestNewRarIdx = rIdx;
          bestNewStopIdx = i;
        }
        if (isUnlocked && rIdx >= stopIdx) {
          notifyCount += 1;
          if (rIdx >= bestNotifyRarIdx) {
            bestNotifyRarIdx = rIdx;
            bestNotifyDrop = d;
          }
        }
      }

      if (bestNewStopIdx !== -1) {
        const stopDrop = drops[bestNewStopIdx];
        const stopSlot = getSlotByWeaponId(this.state, stopDrop.id);

        for (let i = 0; i < drops.length; i++) {
          if (i === bestNewStopIdx) continue;
          const other = drops[i];
          if (other.id === stopDrop.id && stopSlot) {
            // Keep stopDrop unequipped so showRolledWeaponCard presents it as YENİ
            const extraY = getCrateCopyYield(lv, other.rarity);
            stopSlot.copies = (stopSlot.copies || 0) + extraY;
          } else {
            this.applyCrateDropQuiet(other);
          }
        }

        this.stopAutoCrate(false);
        const stopTag = openCount > 1 ? `YENİ! ×${openCount}` : null;
        this.playCrateReveal(stopDrop, () => {
          this.showRolledWeaponCard(stopDrop);
          this.showToast(`🆕 Oto-Kasa durdu: YENİ • ${stopDrop.name}`);
        }, stopTag);
        return;
      }

      const bestShort = WEAPON_SHORT_LABELS[bestDrop.id] || bestDrop.name;
      const batchTag = openCount > 1 ? `×${openCount} ${bestShort}` : null;
      this.playCrateReveal(bestDrop, () => {
        let hasMaxSalvage = false;
        let bestNotifyOutcome = 'copy';
        let bestNotifyYield = 1;
        for (const rolled of drops) {
          const outcome = this.applyCrateDropQuiet(rolled);
          if (outcome === 'max_gold' || outcome === 'step_up') {
            hasMaxSalvage = true;
          }
          if (bestNotifyDrop && rolled.id === bestNotifyDrop.id) {
            bestNotifyOutcome = outcome;
            bestNotifyYield = getCrateCopyYield(lv, rolled.rarity);
          }
        }
        if (hasMaxSalvage) {
          this.spawnCaseSparks('#fbbf24');
        }
        if (bestNotifyDrop) {
          const rar = RARITIES[bestNotifyDrop.rarity];
          const suffix = notifyCount > 1
            ? `(+${notifyCount} nadir)`
            : (bestNotifyOutcome === 'max_gold'
              ? '(Altın)'
              : bestNotifyOutcome === 'step_up'
                ? '(Taşma 3:1 ↑)'
                : bestNotifyOutcome === 'twin'
                  ? '(İkize Aktarıldı)'
                  : bestNotifyOutcome === 'banked'
                    ? '(Taşma Birikti)'
                    : `(+${bestNotifyYield} Kopya)`);
          this.showToast(`✨ ${rar.label} • ${bestNotifyDrop.name} ${suffix}`, {
            key: 'auto-notable',
            duration: 1800,
          });
        }
        saveState(this.state);
        this.refreshAll();
        if (this.autoCrateActive) {
          this.scheduleAutoCrateStep(220);
        }
      }, batchTag);
    }, delayMs);
  }

  shaveCrateTimer(ms) {
    if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) {
      this.state.crateUpgradeEndsAt = Math.max(Date.now(), this.state.crateUpgradeEndsAt - ms);
      return true;
    }
    return false;
  }

  _findOverflowTwin(rarityId, excludeWeaponId) {
    const candidates = this.state.slots.filter((s) => {
      if (!s.unlocked || (s.level || 0) < 1 || (s.level || 0) >= MAX_WEAPON_LEVEL) return false;
      if (s.weaponId === excludeWeaponId) return false;
      return WEAPONS_BY_ID[s.weaponId]?.rarity === rarityId;
    });
    if (candidates.length === 0) return null;
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  _findOverflowStepUpTarget(rarityId) {
    const startIdx = Math.max(0, RARITY_ORDER.indexOf(rarityId));
    for (let i = startIdx + 1; i < RARITY_ORDER.length; i++) {
      const targetRar = RARITY_ORDER[i];
      const candidates = this.state.slots.filter((s) => {
        if (!s.unlocked || (s.level || 0) < 1 || (s.level || 0) >= MAX_WEAPON_LEVEL) return false;
        return WEAPONS_BY_ID[s.weaponId]?.rarity === targetRar;
      });
      if (candidates.length > 0) {
        return candidates[Math.floor(Math.random() * candidates.length)];
      }
    }
    return null;
  }

  resolveMaxWeaponOverflow(rolled, yieldCount = 1) {
    const y = Math.max(1, Math.floor(yieldCount || 1));
    // 1. Lossless redirect to an unlocked unmaxed twin in the SAME rarity
    const twin = this._findOverflowTwin(rolled.rarity, rolled.id);
    if (twin) {
      twin.copies = (twin.copies || 0) + y;
      return {
        mode: 'twin',
        targetDef: WEAPONS_BY_ID[twin.weaponId],
        added: y,
      };
    }

    // 2. Deterministic 3:1 Step-Up Overflow to next unlocked unmaxed rarity
    const stepTarget = this._findOverflowStepUpTarget(rolled.rarity);
    if (stepTarget) {
      if (!this.state.crateOverflow || typeof this.state.crateOverflow !== 'object') {
        this.state.crateOverflow = {};
      }
      const curPts = Math.max(0, Math.floor(this.state.crateOverflow[rolled.rarity] || 0)) + y;
      const converted = Math.floor(curPts / CRATE_OVERFLOW_COST);
      const rem = curPts % CRATE_OVERFLOW_COST;
      this.state.crateOverflow[rolled.rarity] = rem;
      if (converted > 0) {
        stepTarget.copies = (stepTarget.copies || 0) + converted;
        return {
          mode: 'step_up',
          targetDef: WEAPONS_BY_ID[stepTarget.weaponId],
          added: converted,
          rem,
          cost: CRATE_OVERFLOW_COST,
        };
      }
      return { mode: 'banked', rem, cost: CRATE_OVERFLOW_COST };
    }

    // 3. Full-collection endgame wave-scaled gold fallback (not multiplied by bulk yield)
    const gold = getMaxWeaponOverflowGold(rolled.rarity, this.state.wave || 1);
    this.state.gold += gold;
    return { mode: 'gold', gold };
  }

  applyCrateDropQuiet(rolled) {
    const lv = this.state.crateLevel || 1;
    const yieldCount = getCrateCopyYield(lv, rolled.rarity);
    const slot = getSlotByWeaponId(this.state, rolled.id);
    const rar = RARITIES[rolled.rarity];
    if (!slot || !slot.unlocked || slot.level < 1) {
      if (slot) {
        slot.unlocked = true;
        slot.level = 1;
        slot.copies = Math.max(0, yieldCount - 1);
        this.engine.sendCommanderToSlot(slot.index, rar.color);
      }
      return 'unlock';
    }
    if (slot.level < MAX_WEAPON_LEVEL) {
      slot.copies = (slot.copies || 0) + yieldCount;
      return 'copy';
    }
    const res = this.resolveMaxWeaponOverflow(rolled, yieldCount);
    return res.mode === 'gold' ? 'max_gold' : res.mode;
  }

  renderCrateLevelModal() {
    const lv = this.previewCrateLv || this.state.crateLevel || 1;
    const isMaxLv = lv >= MAX_CRATE_LEVEL;
    const step = getCrateUpgradeStep(lv);
    const endsAt = this.state.crateUpgradeEndsAt || 0;
    const isUpgrading = endsAt > Date.now();
    const isArcade = this.isArcadeTheme();

    const curMax = getMaxCrateMultiForLevel(lv);
    const nextMax = isMaxLv ? curMax : getMaxCrateMultiForLevel(lv + 1);
    const curTier = getCrateVisualTier(lv);
    const nextLv = isMaxLv ? lv : lv + 1;
    const nextTier = getCrateVisualTier(nextLv);
    const isNewVisualTier = !isMaxLv && nextTier.id > curTier.id;

    if (this.elModalCrateLvBadge) {
      this.elModalCrateLvBadge.textContent = `Sv. ${lv} / ${MAX_CRATE_LEVEL}`;
    }

    if (this.elCrateEvoStage) {
      this.elCrateEvoStage.classList.toggle('is-max-level', isMaxLv);
      this.elCrateEvoStage.style.setProperty('--crate-next-glow', nextTier.glow);
    }
    if (this.elModalCrateNewTier) {
      this.elModalCrateNewTier.classList.toggle('hidden', !isNewVisualTier);
    }
    const evoKey = `${lv}|${isMaxLv ? 1 : 0}`;
    if (this._crateEvoKey !== evoKey) {
      this._crateEvoKey = evoKey;
      if (this.elModalCrateCurArt) {
        this.elModalCrateCurArt.replaceChildren(
          createBenchCrateImg(lv, 'crate-hero-svg crate-svg-cur')
        );
      }
      if (this.elModalCrateNextArt) {
        this.elModalCrateNextArt.replaceChildren(
          createBenchCrateImg(nextLv, 'crate-hero-svg crate-svg-next')
        );
      }
    }
    this.elModalCrateCurLv.textContent = `SV. ${lv}`;
    if (this.elModalCrateCurMulti) {
      this.elModalCrateCurMulti.classList.toggle('is-locked-chip', curMax === 0);
      this.elModalCrateCurMulti.textContent = curMax > 0 ? `OTO ×${curMax}` : '🔒 OTO';
    }
    this.elModalCrateNextLv.textContent = isMaxLv ? '★ MAX SEVİYE' : `SV. ${lv + 1}`;
    if (this.elModalCratePerkBadge) {
      const unlocksMulti = !isMaxLv && nextMax > curMax;
      const isLockedNext = nextMax === 0;
      this.elModalCratePerkBadge.classList.toggle('is-unlock', unlocksMulti);
      this.elModalCratePerkBadge.classList.toggle('is-locked-chip', !unlocksMulti && isLockedNext);
      if (unlocksMulti) {
        const num = document.createElement('strong');
        num.textContent = `OTO ×${nextMax}`;
        const sub = document.createElement('span');
        sub.textContent = 'AÇILIR!';
        this.elModalCratePerkBadge.replaceChildren(num, sub);
      } else if (isLockedNext) {
        this.elModalCratePerkBadge.textContent = `OTO Sv.${AUTO_CRATE_UNLOCK_LEVEL}`;
      } else {
        this.elModalCratePerkBadge.textContent = `OTO ×${nextMax}`;
      }
    }

    const fundedStage = (this.previewCrateLv || isUpgrading || isMaxLv)
      ? 0
      : Math.max(0, Math.min(Math.max(0, (step?.stages || 1) - 1), Math.floor(this.state.crateUpgradeStage || 0)));
    const curPct = getCratePercentages(lv, fundedStage);
    const nextPct = isMaxLv ? curPct : getCratePercentages(lv + 1, 0);

    if (!this._crateOddsRows) {
      this._crateOddsRows = [];
      const frag = document.createDocumentFragment();
      for (const rId of RARITY_ORDER) {
        const rar = RARITIES[rId];
        const headBg = CRATE_TILE_HEADER_BG[rId] || RARITY_BAR_BACKGROUNDS[rId] || rar.color;

        const tile = document.createElement('div');
        tile.className = 'crate-rarity-tile';
        tile.style.setProperty('--tier-color', rar.color);
        tile.style.setProperty('--tier-head-bg', headBg);

        const head = document.createElement('div');
        head.className = 'crate-tile-head';
        const headLbl = document.createElement('span');
        headLbl.textContent = rar.label;
        const yieldBadge = document.createElement('span');
        yieldBadge.className = 'crate-tile-yield hidden';
        head.append(headLbl, yieldBadge);

        const body = document.createElement('div');
        body.className = 'crate-tile-body';

        const pctEl = document.createElement('div');
        pctEl.className = 'crate-tile-pct';

        const deltaEl = document.createElement('span');
        deltaEl.className = 'crate-tile-delta';

        const lockWrap = document.createElement('div');
        lockWrap.className = 'crate-tile-lock hidden';
        const lockIcon = isArcade ? createArcadeLockSvg() : createCrateChipSvg('lock');
        const lockTxt = document.createElement('span');
        lockTxt.className = 'crate-tile-lock-lv';
        lockTxt.textContent = `Sv. ${RARITY_UNLOCK_CRATE_LEVEL[rId] || 1}`;
        lockWrap.append(lockIcon, lockTxt);

        body.append(pctEl, deltaEl, lockWrap);
        tile.append(head, body);
        frag.appendChild(tile);
        this._crateOddsRows.push({ rId, tile, yieldBadge, pctEl, deltaEl, lockWrap, prevKey: '' });
      }
      this.elCrateOddsTable.replaceChildren(frag);
    }

    for (const refs of this._crateOddsRows) {
      const curVal = curPct[refs.rId] || 0;
      const nextVal = nextPct[refs.rId] || 0;
      const isLockedBoth = curVal === 0 && nextVal === 0;
      const shownLvForYield = isMaxLv ? lv : lv + 1;
      const yieldVal = getCrateCopyYield(shownLvForYield, refs.rId);
      const diff = nextVal - curVal;
      const deltaMode = isMaxLv
        ? 'same'
        : curVal === 0 && nextVal > 0.005
          ? 'new'
          : diff > 0.005
            ? 'up'
            : diff < -0.005
              ? 'down'
              : 'same';

      const shownPct = isMaxLv ? curVal : nextVal;
      const pctText = `%${shownPct.toFixed(1)}`;
      const key = `${isLockedBoth ? 1 : 0}|${pctText}|${deltaMode}|${diff.toFixed(1)}|${yieldVal}|${isArcade ? 1 : 0}`;
      if (refs.prevKey === key) continue;
      refs.prevKey = key;

      refs.tile.classList.toggle('is-locked', isLockedBoth);
      refs.tile.classList.toggle('is-unlocking', deltaMode === 'new');
      refs.lockWrap.classList.toggle('hidden', !isLockedBoth);
      refs.pctEl.classList.toggle('hidden', isLockedBoth);
      refs.deltaEl.classList.toggle('hidden', isLockedBoth);

      if (refs.yieldBadge) {
        const showYield = !isLockedBoth && yieldVal > 1;
        refs.yieldBadge.classList.toggle('hidden', !showYield);
        if (showYield) refs.yieldBadge.textContent = `×${yieldVal}`;
      }

      if (!isLockedBoth) {
        refs.pctEl.textContent = pctText;
        refs.deltaEl.className = `crate-tile-delta${deltaMode === 'up' ? ' is-up' : deltaMode === 'new' ? ' is-new' : deltaMode === 'down' ? ' is-down' : ''}`;
        if (deltaMode === 'new') {
          refs.deltaEl.textContent = '★ YENİ!';
        } else if (deltaMode === 'up') {
          refs.deltaEl.textContent = `+${diff.toFixed(1)}% ▲`;
        } else if (deltaMode === 'down') {
          refs.deltaEl.textContent = `${diff.toFixed(1)}%`;
        } else {
          refs.deltaEl.textContent = isMaxLv ? 'MAKS' : '—';
        }
      }
    }

    if (isUpgrading) {
      this.elCrateSocketsRow?.classList.remove('hidden');
      if (this.elCrateReqSocket) this.elCrateReqSocket.className = 'crate-socket req-socket is-upgrading';
      if (this.elCrateCostSocket) this.elCrateCostSocket.className = 'crate-socket cost-socket is-upgrading';
      if (this.elModalCrateReqKicker) this.elModalCrateReqKicker.textContent = 'GELİŞTİRİLİYOR';
      this.elModalCrateReqValues?.classList.add('hidden');
      this.elModalCrateUpgProgress?.classList.remove('hidden');
      if (this.elModalCrateCostKicker) this.elModalCrateCostKicker.textContent = 'HIZLANDIRMA';
      if (this.elModalCrateCostBadge) {
        const tip = document.createElement('span');
        tip.className = 'crate-speed-tip';
        tip.textContent = `Dalga -%1 / Boss -%5 süre kırpar`;
        this.elModalCrateCostBadge.replaceChildren(tip);
      }
      this.tickCrateTimer();
    } else if (isMaxLv || !step) {
      this.elCrateSocketsRow?.classList.add('hidden');
      this.elBtnUpgradeCrate.classList.remove('is-core-rush');
      this.elBtnUpgradeCrate.disabled = true;
      this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', '★ MAKSİMUM SEVİYE');
    } else {
      this.elBtnUpgradeCrate.classList.remove('is-core-rush');
      this.elCrateSocketsRow?.classList.remove('hidden');
      this.elModalCrateReqValues?.classList.remove('hidden');
      this.elModalCrateUpgProgress?.classList.add('hidden');

      const totalStages = Math.max(1, step.stages || 1);
      const stageCost = getCrateStageGoldCost(step);
      const isFinalStage = fundedStage >= totalStages - 1;
      const unlockedWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
      const waveOk = unlockedWave >= step.reqWave;
      const goldOk = this.state.gold >= stageCost;

      if (this.elCrateReqSocket) {
        this.elCrateReqSocket.className = `crate-socket req-socket ${waveOk ? 'is-ok' : 'is-missing'}`;
      }
      if (this.elCrateCostSocket) {
        this.elCrateCostSocket.className = `crate-socket cost-socket ${goldOk ? 'is-ok' : 'is-missing'}`;
      }
      if (this.elModalCrateReqKicker) this.elModalCrateReqKicker.textContent = 'DALGA & SÜRE';

      if (this.elModalCrateWaveVal) {
        const waveTxt = waveOk
          ? ` Dalga ${step.reqWave}`
          : ` Dalga ${unlockedWave}/${step.reqWave}`;
        this.elModalCrateWaveVal.classList.toggle('is-missing', !waveOk);
        this.elModalCrateWaveVal.replaceChildren(
          createCrateChipSvg(waveOk ? 'check' : 'warn'),
          document.createTextNode(waveTxt)
        );
      }
      if (this.elModalCrateTimeVal) {
        this.elModalCrateTimeVal.replaceChildren(
          createArcadeTimerSvg('crate-chip-ico'),
          document.createTextNode(` ${formatCompactClock(step.durationSec)}`)
        );
      }

      if (this.elModalCrateCostKicker) {
        this.elModalCrateCostKicker.textContent = totalStages > 1
          ? `AŞAMA ${fundedStage}/${totalStages}`
          : 'YÜKSELTME BEDELİ';
      }
      if (this.elModalCrateCostBadge) {
        const costTxt = stageCost >= 1000000
          ? formatCompactGold(stageCost)
          : stageCost.toLocaleString('tr-TR');
        if (isArcade) {
          const coinImg = this._makeCoinIcon();
          coinImg.className = 'crate-cost-coin';
          this.elModalCrateCostBadge.replaceChildren(
            coinImg,
            document.createTextNode(` ${costTxt}`)
          );
        } else {
          this.elModalCrateCostBadge.textContent = `🪙 ${costTxt}`;
        }
      }

      this.elBtnUpgradeCrate.disabled = !(waveOk && goldOk);
      const btnText = !waveOk
        ? `DALGA ${step.reqWave} GEREKLİ`
        : !goldOk
          ? 'YETERSİZ ALTIN'
          : !isFinalStage
            ? `AŞAMA ${fundedStage + 1}/${totalStages} FİNANSE ET`
            : `CEPHANEYİ SV. ${lv + 1} YAP`;
      this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', btnText);
    }
  }

  upgradeCrateLevel() {
    const lv = this.state.crateLevel || 1;
    const step = getCrateUpgradeStep(lv);
    if (lv >= MAX_CRATE_LEVEL || !step) return;
    if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) {
      return;
    }
    const unlockedWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    if (unlockedWave < step.reqWave) {
      this.showToast(`🔒 Cephane Sv.${lv + 1} için önce Dalga ${step.reqWave}'e ulaş!`);
      return;
    }
    const totalStages = Math.max(1, step.stages || 1);
    const funded = Math.max(0, Math.min(totalStages - 1, Math.floor(this.state.crateUpgradeStage || 0)));
    const stageCost = getCrateStageGoldCost(step);
    if (this.state.gold < stageCost) return;

    this.state.gold -= stageCost;
    if (funded + 1 < totalStages) {
      this.state.crateUpgradeStage = funded + 1;
      saveState(this.state);
      sound.playCoin();
      this.showToast(`✅ Aşama ${funded + 1}/${totalStages} tamam! Mevcut oranlar yükseldi!`);
      this.refreshAll();
      return;
    }

    this.state.crateUpgradeStage = 0;
    this.state.crateUpgradeDuration = step.durationSec * 1000;
    this.state.crateUpgradeEndsAt = Date.now() + this.state.crateUpgradeDuration;
    saveState(this.state);
    sound.playEquip();
    this.showToast(`⏳ Cephane Sv.${lv + 1} geliştiriliyor (${formatDuration(step.durationSec)})!`);
    this.refreshAll();
  }

  resetCrateAnimation() {
    for (const tid of this.crateAnimTimers) clearTimeout(tid);
    this.crateAnimTimers = [];
    this.isOpeningCrate = false;
    if (this.elGunCaseStage) {
      this.elGunCaseStage.classList.remove('shaking', 'opened', 'is-special-reveal');
    }
    if (this.elCaseSparks) {
      this.elCaseSparks.replaceChildren();
    }
    if (this.elBtnMainCrate) {
      this.elBtnMainCrate.classList.remove('is-opening', 'crate-shaking', 'crate-opened', 'is-special-reveal');
    }
  }

  spawnCaseSparks(color) {
    if (!this.elCaseSparks) return;
    const isArcade = this.state?.theme === 'arcade';
    const frag = document.createDocumentFragment();
    const count = isArcade ? 6 : 12;
    const arcadePalette = ['#ffe45e', '#fff8df', color];
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('span');
      sp.className = 'case-spark';
      const angle = isArcade
        ? -Math.PI * (0.16 + (i / Math.max(1, count - 1)) * 0.68)
        : -Math.PI * (0.08 + Math.random() * 0.84);
      const dist = isArcade ? 44 + (i % 2) * 16 : 28 + Math.random() * 44;
      const c = isArcade ? arcadePalette[i % arcadePalette.length] : color;
      sp.style.setProperty('--sx', `${Math.round(Math.cos(angle) * dist)}px`);
      sp.style.setProperty('--sy', `${Math.round(Math.sin(angle) * dist - (isArcade ? 36 : 14))}px`);
      sp.style.background = c;
      if (!isArcade) {
        sp.style.boxShadow = `0 0 6px ${c}`;
      }
      frag.appendChild(sp);
    }
    this.elCaseSparks.replaceChildren(frag);
  }

  playCrateReveal(rolled, onComplete, tagOverride = null) {
    const rar = RARITIES[rolled.rarity];
    const rarIdx = Math.max(0, RARITY_ORDER.indexOf(rolled.rarity));
    const slot = getSlotByWeaponId(this.state, rolled.id);
    const isNew = !(slot && slot.unlocked && slot.level >= 1);
    const isSpecial = isNew || rarIdx >= 3;
    const latchDelay = isSpecial ? 260 : 200;
    const revealDelay = isSpecial ? 1140 : 760;

    this.isOpeningCrate = true;
    saveState(this.state);
    this.refreshHud();
    sound.playLatchClick();

    if (this.elBtnMainCrate) {
      this.elBtnMainCrate.style.setProperty('--open-rarity-color', rar.color);
      this.elBtnMainCrate.classList.remove('crate-opened', 'crate-shaking', 'is-special-reveal');
      if (isSpecial) this.elBtnMainCrate.classList.add('is-special-reveal');
      void this.elBtnMainCrate.offsetWidth;
      this.elBtnMainCrate.classList.add('crate-shaking');
    }
    if (this.elGunCaseStage) {
      this.elGunCaseStage.style.setProperty('--open-rarity-color', rar.color);
      this.elGunCaseStage.classList.remove('opened', 'shaking', 'is-special-reveal');
      if (isSpecial) this.elGunCaseStage.classList.add('is-special-reveal');
      void this.elGunCaseStage.offsetWidth;
      this.elGunCaseStage.classList.add('shaking');
    }
    if (this.elCaseRevealGun) {
      this.elCaseRevealGun.src = `./assets/weapons/${rolled.spriteId || rolled.id}.png`;
      const isArcade = this.state?.theme === 'arcade';
      const baseGlow = isArcade ? 'drop-shadow(0 2px 0 #14171c)' : `drop-shadow(0 0 8px ${rar.color})`;
      this.elCaseRevealGun.style.filter = rolled.tintFilter ? `${rolled.tintFilter} ${baseGlow}` : baseGlow;
    }
    if (this.elCaseRevealTag) {
      const shortName = WEAPON_SHORT_LABELS[rolled.id] || rolled.name;
      this.elCaseRevealTag.textContent = tagOverride || (isNew ? `YENİ! ${shortName}` : `+1 ${shortName}`);
      this.elCaseRevealTag.classList.toggle('is-new', isNew);
    }

    const tOpen = setTimeout(() => {
      if (this.elBtnMainCrate) {
        this.elBtnMainCrate.classList.remove('crate-shaking');
        this.elBtnMainCrate.classList.add('crate-opened');
      }
      if (this.elGunCaseStage) {
        this.elGunCaseStage.classList.remove('shaking');
        this.elGunCaseStage.classList.add('opened');
      }
      if (isSpecial || this.state?.theme !== 'arcade') {
        this.spawnCaseSparks(rar.color);
      }
      sound.playCrateOpen(rolled.rarity);
    }, latchDelay);

    const tReveal = setTimeout(() => {
      this.resetCrateAnimation();
      onComplete?.();
    }, revealDelay);

    this.crateAnimTimers.push(tOpen, tReveal);
  }

  rollMainCrate() {
    if (this.pendingRoll || this.isOpeningCrate) return;
    if ((this.state.bones || 0) < 1) return;
    if (this.autoCrateActive) this.stopAutoCrate(false);

    const lv = this.state.crateLevel || 1;
    this.state.bones -= 1;
    this.state.crateOpens = (this.state.crateOpens || 0) + 1;

    const weights = getCrateWeightsForLevel(lv, this.state.crateUpgradeStage || 0);
    const rolled = rollWeaponByWeights(weights, this.state.slots);
    this.playCrateReveal(rolled, () => this.showRolledWeaponCard(rolled));
  }

  showRolledWeaponCard(rolled, restoring = false) {
    const crateLv = this.state.crateLevel || 1;
    const yieldCount = getCrateCopyYield(crateLv, rolled.rarity);
    const slot = getSlotByWeaponId(this.state, rolled.id);
    const isUnlocked = Boolean(slot && slot.unlocked && slot.level >= 1);
    const curLevel = isUnlocked ? slot.level : 0;
    const isMaxLevel = isUnlocked && curLevel >= MAX_WEAPON_LEVEL;
    const salvageValue = getWeaponSalvageValue(rolled, Math.max(1, curLevel));

    const sideLabel = slot && slot.side === 'left' ? 'Sol' : 'Sağ';
    const bayNum = slot ? 7 - slot.row : 1;

    let actionType = 'unlock';
    let deltaDps = 0;
    let bayChipText = '';
    let dpsPillText = '';
    let ribbonText = 'YENİ';
    let actionLabel = '';
    let actionCoinCost = null;
    let isMilestoneUpgrade = false;

    if (!isUnlocked) {
      const newDps = getWeaponDps(rolled, 1, this.state.workshop, this.state.weaponSpecs);
      actionType = 'unlock';
      deltaDps = newDps;
      ribbonText = yieldCount > 1 ? `YENİ (+${yieldCount - 1})` : 'YENİ';
      bayChipText = `${sideLabel} Hat #${bayNum}`;
      dpsPillText = `+${newDps.toLocaleString('tr-TR')} DPS ▲`;
      actionLabel = yieldCount > 1 ? `Kur (+${yieldCount - 1} Kopya)` : 'Yuvaya Kur';
    } else if (!isMaxLevel) {
      const req = getWeaponUpgradeRequirement(rolled, curLevel);
      const afterCopies = (slot.copies || 0) + yieldCount;
      const canInstantUpgrade = Boolean(req && afterCopies >= req.copies && this.state.gold >= req.goldCost);
      const oldDps = getWeaponDps(rolled, curLevel, this.state.workshop, this.state.weaponSpecs);
      const newDps = getWeaponDps(rolled, curLevel + 1, this.state.workshop, this.state.weaponSpecs);
      deltaDps = newDps - oldDps;
      isMilestoneUpgrade = Boolean(req?.isMilestoneNext);

      if (canInstantUpgrade) {
        actionType = 'copy_and_upgrade';
        ribbonText = isMilestoneUpgrade ? `TERFİ ${curLevel}▸${curLevel + 1}` : `Sv.${curLevel} ▸ ${curLevel + 1}`;
        bayChipText = isMilestoneUpgrade
          ? `Terfi ${afterCopies}/${req.copies} • ×1.45 Güç!`
          : `Kopya ${afterCopies}/${req.copies} • Hazır!`;
        dpsPillText = `+${deltaDps.toLocaleString('tr-TR')} DPS ▲`;
        actionCoinCost = req.goldCost;
        actionLabel = isMilestoneUpgrade ? `Terfi Sv.${curLevel + 1} •` : `Sv.${curLevel + 1} Yükselt •`;
      } else {
        actionType = 'add_copy';
        ribbonText = isMilestoneUpgrade ? `TERFİ +${yieldCount}` : `+${yieldCount} KOPYA`;
        bayChipText = `${sideLabel} Hat #${bayNum} • Sv.${curLevel}${isMilestoneUpgrade ? ' • Terfi' : ''}`;
        dpsPillText = `Kopya: ${afterCopies} / ${req ? req.copies : 0}`;
        actionLabel = req && afterCopies >= req.copies
          ? `Kopyaları Al (${afterCopies}/${req.copies} Hazır!)`
          : `+${yieldCount} Kopya Ekle (${afterCopies}/${req ? req.copies : 0})`;
      }
    } else {
      actionType = 'max_salvage';
      deltaDps = 0;
      const hasTwin = Boolean(this._findOverflowTwin(rolled.rarity, rolled.id));
      const hasStepUp = Boolean(this._findOverflowStepUpTarget(rolled.rarity));
      if (hasTwin) {
        ribbonText = `İKİZ +${yieldCount}`;
        bayChipText = `Sv.${MAX_WEAPON_LEVEL} Tamam`;
        dpsPillText = 'Aynı Nadirlik ↑';
        actionLabel = `İkize Aktar (+${yieldCount})`;
      } else if (hasStepUp) {
        const curPts = Math.max(0, Math.floor(this.state.crateOverflow?.[rolled.rarity] || 0));
        ribbonText = 'TAŞMA';
        bayChipText = `Sv.${MAX_WEAPON_LEVEL} Tamam`;
        dpsPillText = `3:1 (${curPts}+${yieldCount})`;
        actionLabel = `Taşma Biriktir (+${yieldCount})`;
      } else {
        const overflowGold = getMaxWeaponOverflowGold(rolled.rarity, this.state.wave || 1);
        ribbonText = 'MAX';
        bayChipText = `Sv.${MAX_WEAPON_LEVEL} Tamam`;
        dpsPillText = '★ Maksimum';
        actionCoinCost = overflowGold;
        actionLabel = 'Altına Çevir (+';
      }
    }

    this.pendingRoll = {
      weaponDef: rolled,
      slotIndex: slot ? slot.index : 0,
      actionType,
      deltaDps,
      yieldCount,
      salvageValue: actionType === 'max_salvage' && actionCoinCost !== null ? actionCoinCost : salvageValue,
    };
    this.state.pendingRoll = {
      weaponId: rolled.id,
      slotIndex: slot ? slot.index : 0,
    };

    const rar = RARITIES[rolled.rarity];
    const barBg = RARITY_BAR_BACKGROUNDS[rolled.rarity] || rar.color;

    this.elRollCard.style.setProperty('--roll-color', rar.color);
    if (this.elRollStateRibbon) {
      this.elRollStateRibbon.textContent = ribbonText;
      this.elRollStateRibbon.classList.toggle('is-upgrade', actionType === 'copy_and_upgrade' || actionType === 'add_copy');
      this.elRollStateRibbon.classList.toggle('is-milestone', isMilestoneUpgrade);
      this.elRollStateRibbon.classList.toggle('is-max', actionType === 'max_salvage');
    }
    if (this.elRollImg) {
      const arcade = this.isArcadeTheme();
      this.elRollImg.src = this.getWeaponUiSrc(rolled);
      this.elRollImg.alt = rolled.name;
      const dropSh = arcade ? `drop-shadow(0 3px 2px rgba(13, 15, 20, 0.45))` : `drop-shadow(0 4px 6px rgba(0, 0, 0, 0.85))`;
      this.elRollImg.style.filter = (!arcade && rolled.tintFilter) ? `${rolled.tintFilter} ${dropSh}` : dropSh;
    }
    if (this.elRollGunStand) {
      populateWeaponStand(this.elRollGunStand, rolled.id);
    }
    this.elRollRarity.textContent = rar.label;
    this.elRollRarity.style.background = barBg;
    this.elRollRarity.style.color = '#ffffff';
    this.elRollName.textContent = rolled.name;
    this.elRollSub.textContent = bayChipText;
    this.elRollDelta.textContent = dpsPillText;
    const isArcadeRoll = this.isArcadeTheme();
    if (actionType === 'copy_and_upgrade' && actionCoinCost !== null) {
      if (isArcadeRoll) {
        this.elBtnRollEquip.replaceChildren(
          document.createTextNode(`${actionLabel} `),
          this._makeCoinIcon(),
          document.createTextNode(` ${actionCoinCost.toLocaleString('tr-TR')}`)
        );
      } else {
        this.elBtnRollEquip.textContent = `${actionLabel} ${actionCoinCost.toLocaleString('tr-TR')} 🪙`;
      }
    } else if (actionType === 'max_salvage' && actionCoinCost !== null) {
      if (isArcadeRoll) {
        this.elBtnRollEquip.replaceChildren(
          document.createTextNode(actionLabel),
          document.createTextNode(`${actionCoinCost.toLocaleString('tr-TR')} `),
          this._makeCoinIcon(),
          document.createTextNode(')')
        );
      } else {
        this.elBtnRollEquip.textContent = `${actionLabel}${actionCoinCost.toLocaleString('tr-TR')} 🪙)`;
      }
    } else {
      this.elBtnRollEquip.textContent = actionLabel;
    }
    this.elBtnRollEquip.classList.toggle('is-upgrade', actionType !== 'unlock');
    this.elBtnRollEquip.classList.toggle('is-milestone', actionType === 'copy_and_upgrade' && isMilestoneUpgrade);

    if (isArcadeRoll) {
      this.elBtnRollSalvage.replaceChildren(
        document.createTextNode(`Parçala • +${salvageValue.toLocaleString('tr-TR')} `),
        this._makeCoinIcon()
      );
    } else {
      this.elBtnRollSalvage.textContent = `Parçala • +${salvageValue.toLocaleString('tr-TR')} 🪙`;
    }
    this.elBtnRollSalvage.classList.toggle('hidden', actionType === 'max_salvage');

    if (!restoring) {
      saveState(this.state);
      this.refreshHud();
    }
  }

  acceptPendingRoll() {
    if (!this.pendingRoll) return;
    const r = this.pendingRoll;
    const rar = RARITIES[r.weaponDef.rarity];
    const slot = this.state.slots[r.slotIndex];

    const y = Math.max(1, Math.floor(r.yieldCount || 1));
    if (r.actionType === 'unlock' && slot) {
      slot.unlocked = true;
      slot.level = 1;
      slot.copies = Math.max(0, y - 1);
      applyActiveFormation(this.state);
      this.engine.syncFormationAngles();
      this.engine.sendCommanderToSlot(slot.index, rar.color);
      sound.playEquip();
      const bayTxt = `${slot.side === 'left' ? 'Sol' : 'Sağ'} Hat #${7 - slot.row}`;
      this.showToast(`🆕 ${r.weaponDef.name} (${bayTxt}) kuruldu!${y > 1 ? ` (+${y - 1} kopya)` : ''}`);
    } else if (r.actionType === 'copy_and_upgrade' && slot) {
      const req = getWeaponUpgradeRequirement(r.weaponDef, slot.level);
      const afterCopies = (slot.copies || 0) + y;
      if (req && afterCopies >= req.copies && this.state.gold >= req.goldCost) {
        slot.unlocked = true;
        slot.copies = afterCopies - req.copies;
        this.state.gold -= req.goldCost;
        slot.level = Math.min(MAX_WEAPON_LEVEL, (slot.level || 1) + 1);
        if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
        if (!this.state.mission.stats) this.state.mission.stats = {};
        this.state.mission.stats.weaponUpgrades = (this.state.mission.stats.weaponUpgrades || 0) + 1;
        this.engine.sendCommanderToSlot(slot.index, rar.color);
        sound.playMerge();
        if (slot.level % 5 === 0) {
          this.showToast(`⚡ TERFİ! ${r.weaponDef.name} Sv.${slot.level} (×${getWeaponMilestoneMultiplier(slot.level).toFixed(2)} Güç!)`);
        } else {
          this.showToast(`⬆️ ${r.weaponDef.name} Sv.${slot.level} oldu!`);
        }
      } else {
        slot.copies = afterCopies;
        sound.playEquip();
        this.showToast(`📦 +${y} Kopya: ${r.weaponDef.name} (${slot.copies}${req ? `/${req.copies}` : ''})`);
      }
    } else if (r.actionType === 'add_copy' && slot) {
      slot.copies = (slot.copies || 0) + y;
      const req = getWeaponUpgradeRequirement(r.weaponDef, slot.level);
      sound.playEquip();
      if (req && slot.copies >= req.copies) {
        this.showToast(`📦 ${r.weaponDef.name} ${slot.copies}/${req.copies} — Cephanelikte Yükselt!`);
      } else {
        this.showToast(`📦 +${y} Kopya: ${r.weaponDef.name} (${slot.copies}${req ? `/${req.copies}` : ''})`);
      }
    } else if (r.actionType === 'max_salvage') {
      const ov = this.resolveMaxWeaponOverflow(r.weaponDef, y);
      sound.playSalvage();
      if (ov.mode === 'twin') {
        this.showToast(`♻️ Maks. ikiz aktarım: +${ov.added} ${ov.targetDef.name}!`);
      } else if (ov.mode === 'step_up') {
        this.showToast(`✨ Taşma Dönüşümü (3:1): +${ov.added} ${ov.targetDef.name}! (${ov.rem}/${ov.cost})`);
      } else if (ov.mode === 'banked') {
        this.showToast(`♻️ Taşma birikti: ${ov.rem}/${ov.cost} (3:1 üst nadirlik)`);
      } else {
        this.showToast(`🪙 Maksimum silah altına çevrildi: +${ov.gold.toLocaleString('tr-TR')} 🪙`);
      }
    }

    let unlockedSpecWeaponId = null;
    if (slot && WEAPON_SPEC_TIERS.includes(slot.level) && r.actionType === 'copy_and_upgrade') {
      unlockedSpecWeaponId = r.weaponDef.id;
    }

    this.pendingRoll = null;
    this.state.pendingRoll = null;
    if (unlockedSpecWeaponId) {
      this.selectedWorkshopWeaponId = unlockedSpecWeaponId;
      this.showToast(`★ ${r.weaponDef.name} Sv.${slot.level} uzmanlığı açıldı — Atölye'den seçebilirsin!`);
    }
    saveState(this.state);
    this.refreshAll();
    if (unlockedSpecWeaponId) {
      this.triggerWorkshopUnlockFlash();
    }
  }

  salvagePendingRoll() {
    if (!this.pendingRoll) return;
    const val = this.pendingRoll.salvageValue;
    this.state.gold += val;
    this.pendingRoll = null;
    this.state.pendingRoll = null;
    saveState(this.state);
    sound.playSalvage();
    this.showToast(`♻️ Silah parçalandı: +${val.toLocaleString('tr-TR')} 🪙`);
    this.refreshAll();
  }

  updateBossBar() {
    // Barricade status is always pinned under Region HUD; Boss HP/shield renders directly above the Boss sprite on canvas.
    if (this._bossCache.visible !== false) {
      this._bossCache.visible = false;
      this.elBossWrap?.classList.add('hidden');
      this.elBossWrap?.classList.remove('is-shielded', 'is-enraged', 'is-regen', 'is-lava-shield', 'is-cosmic-shield', 'is-vulnerable');
    }
  }

  disarmBossExitConfirm() {
    this._bossExitConfirmArmed = false;
    if (this._bossExitConfirmTimer) {
      clearTimeout(this._bossExitConfirmTimer);
      this._bossExitConfirmTimer = null;
    }
    if (this.elBtnBossHuntExit) {
      this.elBtnBossHuntExit.classList.remove('is-confirming');
    }
    if (this.elBtnBossHuntExitText) {
      this.elBtnBossHuntExitText.textContent = 'Çık';
    }
  }

  _makeBhSvg(kind, size = 14, color = '#7fffe0') {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add('bh-ico');
    const paths = {
      bone: ['0 0 28 28', `<g transform="translate(14 14) rotate(-32)"><path d="M-6.4 -3.1 C-7.4 -5.9 -11.9 -6.0 -12.3 -2.6 C-12.5 -1.1 -11.5 -0.2 -10.4 0 C-11.5 0.2 -12.5 1.1 -12.3 2.6 C-11.9 6.0 -7.4 5.9 -6.4 3.1 L6.4 3.1 C7.4 5.9 11.9 6.0 12.3 2.6 C12.5 1.1 11.5 0.2 10.4 0 C11.5 -0.2 12.5 -1.1 12.3 -2.6 C11.9 -6.0 7.4 -5.9 6.4 -3.1 Z" fill="#f5efde" stroke="#0b0e14" stroke-width="4.2" stroke-linejoin="round" paint-order="stroke fill"/><line x1="-5.2" y1="-1" x2="5.2" y2="-1" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></g>`],
      skull: ['0 0 28 28', `<path d="M14 3.5 C7.8 3.5 4.2 7.6 4.2 13 C4.2 16.4 6 18.8 7.8 20 L8.5 23.8 H19.5 L20.2 20 C22 18.8 23.8 16.4 23.8 13 C23.8 7.6 20.2 3.5 14 3.5 Z" fill="${color}" stroke="#0b0e14" stroke-width="3.4" stroke-linejoin="round" paint-order="stroke fill"/><circle cx="10.4" cy="13.2" r="2.5" fill="#0b0e14"/><circle cx="17.6" cy="13.2" r="2.5" fill="#0b0e14"/><path d="M12.8 17.5 L14 15.6 L15.2 17.5 Z" fill="#0b0e14"/>`],
      lock: ['0 0 24 24', `<path d="M7.5 10.5V7.5C7.5 5 9.5 3 12 3C14.5 3 16.5 5 16.5 7.5V10.5" stroke="#0b0e14" stroke-width="4.4" stroke-linecap="round"/><path d="M7.5 10.5V7.5C7.5 5 9.5 3 12 3C14.5 3 16.5 5 16.5 7.5V10.5" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><rect x="5" y="10" width="14" height="11" rx="2.5" fill="${color}" stroke="#0b0e14" stroke-width="2.4"/><circle cx="12" cy="15.2" r="1.7" fill="#0b0e14"/>`],
      bolt: ['0 0 24 24', `<path d="M13.5 2L4.5 13.5H11.5L10.2 22L19.5 10.2H12.8L13.5 2Z" fill="${color}" stroke="#0b0e14" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke fill"/>`],
      check: ['0 0 20 20', `<path d="M4.2 10.5L8.2 14.5L16 6.2" stroke="#0b0e14" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.2 10.5L8.2 14.5L16 6.2" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`],
      arrowR: ['0 0 16 16', `<path d="M5.5 3L11 8L5.5 13" stroke="${color}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`],
      coin: ['0 0 24 24', `<circle cx="12" cy="12" r="9" fill="#f5be38" stroke="#0b0e14" stroke-width="2.6"/><circle cx="12" cy="12" r="6" stroke="#b45309" stroke-width="1.5" fill="#fde047"/>`],
      shield: ['0 0 24 24', `<path d="M12 2.5L20 5.6V11.8C20 16.5 16.6 20 12 21.8C7.4 20 4 16.5 4 11.8V5.6L12 2.5Z" fill="#60a5fa" stroke="#0b0e14" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 5.4V18.5" stroke="#e0f2fe" stroke-width="1.5" opacity=".7"/>`],
    };
    const [vb, body] = paths[kind] || paths.bone;
    svg.setAttribute('viewBox', vb);
    svg.innerHTML = body;
    return svg;
  }

  _renderBhTokens(el, remaining) {
    if (!el) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < BOSS_HUNT_DAILY_ATTEMPTS; i++) {
      const on = i < remaining;
      const tok = document.createElement('span');
      tok.className = `bh-token${on ? ' is-on' : ''}`;
      tok.appendChild(this._makeBhSvg('skull', 14, on ? '#7fffe0' : '#475569'));
      frag.appendChild(tok);
    }
    el.replaceChildren(frag);
  }

  _updateDungeonResetClock() {
    if (!this.elDungeonResetTimer) return;
    const ms = getMsUntilLocalMidnight();
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    this.elDungeonResetTimer.textContent = `00:00 • ${hh}:${mm}:${ss}`;
  }

  refreshDungeonModal() {
    if (syncBossHuntDailyReset(this.state)) {
      saveState(this.state);
    }
    this._updateDungeonResetClock();
    const attemptsUsed = this.state.bossHunt?.attemptsUsed || 0;
    const remaining = Math.max(0, BOSS_HUNT_DAILY_ATTEMPTS - attemptsUsed);
    this._renderBhTokens(this.elDungeonLobbyTokens, remaining);
    this._renderBhTokens(this.elDungeonRoomTokens, remaining);

    const view = this.bossHuntView === 'room' ? 'room' : 'lobby';
    this.elBhViewLobby?.classList.toggle('hidden', view !== 'lobby');
    this.elBhViewRoom?.classList.toggle('hidden', view !== 'room');

    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    const activeBoss = BOSS_HUNT_BOSSES_BY_ID[this.selectedBossHuntId] || BOSS_HUNT_BOSSES[0];
    this.selectedBossHuntId = activeBoss.id;

    // Ekran 1: Baskın Lobisi afiş kartları
    if (this.elDungeonBossList) {
      const frag = document.createDocumentFragment();
      for (const b of BOSS_HUNT_BOSSES) {
        const bState = this.state.bossHunt?.bosses?.[b.id] || { maxClearedStage: 0 };
        const bCleared = Math.max(0, bState.maxClearedStage || 0);
        const bUnlocked = peakWave >= b.unlockWave;
        const pct = Math.max(0, Math.min(100, (bCleared / Math.max(1, b.maxStage)) * 100));

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `bh-banner-card${bUnlocked ? '' : ' is-locked'}`;

        const bg = document.createElement('img');
        bg.className = 'bh-banner-bg';
        bg.src = `./assets/biomes/${b.biomeId}.webp?v=188`;
        bg.alt = '';
        bg.draggable = false;

        const vig = document.createElement('span');
        vig.className = 'bh-banner-vig';
        vig.setAttribute('aria-hidden', 'true');

        const port = document.createElement('img');
        port.className = 'bh-banner-boss';
        port.src = b.portrait;
        port.alt = b.name;
        port.draggable = false;

        const content = document.createElement('div');
        content.className = 'bh-banner-content';

        const top = document.createElement('div');
        const pill = document.createElement('span');
        pill.className = `bh-banner-pill${bUnlocked ? '' : ' is-locked'}`;
        if (bUnlocked) {
          pill.append(
            this._makeBhSvg('bone', 11),
            document.createTextNode(`${b.baseBoneReward}–${b.baseBoneReward + (b.maxStage - 1) * b.boneRewardStep} KEMİK`)
          );
        } else {
          pill.append(
            this._makeBhSvg('lock', 10, '#f59e0b'),
            document.createTextNode(`DALGA ${b.unlockWave}`)
          );
        }
        const nm = document.createElement('strong');
        nm.className = 'bh-banner-name';
        nm.textContent = b.name;
        const sub = document.createElement('span');
        sub.className = 'bh-banner-sub';
        sub.textContent = `${b.subtitle} • ${b.maxStage} Aşama`;
        top.append(pill, nm, sub);

        const bottom = document.createElement('div');
        bottom.className = 'bh-banner-foot';
        const track = document.createElement('div');
        track.className = 'bh-banner-prog';
        const fill = document.createElement('div');
        fill.className = 'bh-banner-prog-fill';
        fill.style.width = `${bUnlocked ? pct : 0}%`;
        track.appendChild(fill);
        const cta = document.createElement('span');
        cta.className = 'bh-banner-cta';
        cta.append(
          document.createTextNode(bUnlocked ? 'GİR' : 'İNCELE'),
          this._makeBhSvg('arrowR', 11, bUnlocked ? '#042f2e' : '#cbd5e1')
        );
        bottom.append(track, cta);

        content.append(top, bottom);
        card.append(bg, vig, port, content);
        card.addEventListener('click', () => {
          sound.playLatchClick();
          this.selectedBossHuntId = b.id;
          this.selectedBossHuntStage = null;
          this.bossHuntView = 'room';
          this.refreshDungeonModal();
        });
        frag.appendChild(card);
      }

      // Gelecek çoklu-boss slotları
      const teasers = [
        { cls: 'is-gold', title: 'Altın Hazinesi', sub: 'Toplu altın kaynağı bossu', icon: 'coin', lockCol: '#f5be38' },
        { cls: 'is-gear', title: 'Zırhlık Muhafızı', sub: 'Komutan ekipmanı bossu', icon: 'shield', lockCol: '#60a5fa' },
      ];
      for (const t of teasers) {
        const tc = document.createElement('div');
        tc.className = `bh-teaser-card ${t.cls}`;
        const tLeft = document.createElement('div');
        tLeft.className = 'bh-teaser-meta';
        const badge = document.createElement('span');
        badge.className = 'bh-teaser-badge';
        badge.append(this._makeBhSvg('lock', 10, t.lockCol), document.createTextNode('YAKINDA'));
        const tName = document.createElement('strong');
        tName.textContent = t.title;
        const tSub = document.createElement('span');
        tSub.className = 'bh-teaser-sub';
        tSub.textContent = t.sub;
        tLeft.append(badge, tName, tSub);
        const tIcon = document.createElement('div');
        tIcon.className = 'bh-teaser-icon';
        tIcon.appendChild(this._makeBhSvg(t.icon, 26));
        tc.append(tLeft, tIcon);
        frag.appendChild(tc);
      }
      this.elDungeonBossList.replaceChildren(frag);
    }

    // Ekran 2: Seçili Boss Odası
    const bossState = this.state.bossHunt?.bosses?.[activeBoss.id] || { maxClearedStage: 0 };
    const maxCleared = Math.max(0, bossState.maxClearedStage || 0);
    const isUnlocked = peakWave >= activeBoss.unlockWave;
    const maxAllowedStage = Math.min(activeBoss.maxStage, maxCleared + 1);
    if (!this.selectedBossHuntStage || this.selectedBossHuntStage < 1 || this.selectedBossHuntStage > maxAllowedStage) {
      this.selectedBossHuntStage = maxAllowedStage;
    }
    const selStage = this.selectedBossHuntStage;
    const cfg = getBossHuntStageConfig(activeBoss.id, selStage);

    if (this.elDungeonRoomBiome) {
      const targetSrc = `./assets/biomes/${activeBoss.biomeId}.webp?v=188`;
      if (this.elDungeonRoomBiome.getAttribute('src') !== targetSrc) {
        this.elDungeonRoomBiome.setAttribute('src', targetSrc);
      }
    }
    if (this.elDungeonBossImg) {
      this.elDungeonBossImg.src = activeBoss.portrait;
      this.elDungeonBossImg.alt = activeBoss.name;
      this.elDungeonBossImg.classList.toggle('is-locked', !isUnlocked);
    }
    if (this.elDungeonBossName) this.elDungeonBossName.textContent = `${activeBoss.name} • Aşama ${selStage}`;
    if (this.elDungeonRoomTimerTxt) this.elDungeonRoomTimerTxt.textContent = `${cfg.durationSec} sn`;
    if (this.elDungeonRoomMech) this.elDungeonRoomMech.textContent = 'Kırılabilir Diken Sütunu';

    if (this.elDungeonLockBanner) {
      this.elDungeonLockBanner.classList.toggle('hidden', isUnlocked);
      if (!isUnlocked) {
        this.elDungeonLockBanner.replaceChildren(
          this._makeBhSvg('lock', 12, '#271500'),
          document.createTextNode(` Dalga ${activeBoss.unlockWave}'de açılır (Şu an: D.${peakWave})`)
        );
      }
    }

    if (this.elDungeonStageGrid) {
      const sFrag = document.createDocumentFragment();
      let selectedEl = null;
      for (let st = 1; st <= activeBoss.maxStage; st++) {
        const scfg = getBossHuntStageConfig(activeBoss.id, st);
        const cleared = st <= maxCleared;
        const stageOpen = isUnlocked && st <= maxAllowedStage;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `bh-medallion${cleared ? ' is-cleared' : ''}${st === selStage ? ' is-selected' : ''}${stageOpen ? '' : ' is-locked'}`;
        btn.disabled = !stageOpen;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', String(st === selStage));
        const sNum = document.createElement('span');
        sNum.className = 'bh-med-num';
        if (cleared) sNum.appendChild(this._makeBhSvg('check', 10, st === selStage ? '#1d1200' : '#86efac'));
        else if (!stageOpen) sNum.appendChild(this._makeBhSvg('lock', 9, '#64748b'));
        sNum.appendChild(document.createTextNode(String(st)));
        const sRew = document.createElement('span');
        sRew.className = 'bh-med-rew';
        sRew.textContent = String(scfg.rewardBones);
        btn.append(sNum, sRew);
        btn.addEventListener('click', () => {
          sound.playLatchClick();
          this.selectedBossHuntStage = st;
          this.refreshDungeonModal();
        });
        if (st === selStage) selectedEl = btn;
        sFrag.appendChild(btn);
      }
      this.elDungeonStageGrid.replaceChildren(sFrag);
      if (selectedEl && view === 'room') {
        selectedEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }

    const myDps = this.getTotalEquippedDps();
    const readiness = getPowerReadinessState(myDps, cfg.recommendedDps);
    if (this.elDungeonMyDps) this.elDungeonMyDps.textContent = formatCompactGold(myDps);
    if (this.elDungeonRecDps) this.elDungeonRecDps.textContent = formatCompactGold(cfg.recommendedDps);
    if (this.elDungeonPowerBadge) {
      this.elDungeonPowerBadge.className = `bh-power-badge is-${readiness.tier}`;
      this.elDungeonPowerBadge.textContent = `${readiness.label} %${readiness.pct}`;
    }
    if (this.elDungeonGaugeNeedle) {
      this.elDungeonGaugeNeedle.style.left = `${computeReadinessGaugePos(readiness.ratio)}%`;
    }

    const canFight = isUnlocked && remaining > 0 && !(this.engine.waveActive && this.engine.bossHunt);
    if (this.elBtnSummonBoss) this.elBtnSummonBoss.disabled = !canFight;
    if (this.elBtnSummonBossText) {
      if (!isUnlocked) {
        this.elBtnSummonBossText.textContent = `DALGA ${activeBoss.unlockWave} GEREKLİ`;
      } else if (remaining <= 0) {
        this.elBtnSummonBossText.textContent = 'HAK BİTTİ';
      } else {
        this.elBtnSummonBossText.replaceChildren(
          document.createTextNode(`SAVAŞA GİR (+${cfg.rewardBones}) `),
          this._makeBhSvg('bone', 14)
        );
      }
    }

    const canSweep = isUnlocked && remaining > 0 && selStage <= maxCleared && readiness.ratio >= BOSS_HUNT_SWEEP_POWER_RATIO;
    if (this.elBtnSweepBoss) this.elBtnSweepBoss.disabled = !canSweep;
    if (this.elBtnSweepBossText) {
      if (!isUnlocked) {
        this.elBtnSweepBossText.textContent = 'KİLİTLİ';
      } else if (selStage > maxCleared) {
        this.elBtnSweepBossText.textContent = 'ÖNCE GEÇ';
      } else if (readiness.ratio < BOSS_HUNT_SWEEP_POWER_RATIO) {
        this.elBtnSweepBossText.textContent = '%125+ GÜÇ';
      } else if (remaining <= 0) {
        this.elBtnSweepBossText.textContent = 'HAK YOK';
      } else {
        this.elBtnSweepBossText.replaceChildren(
          this._makeBhSvg('bolt', 13, '#e0f2fe'),
          document.createTextNode(' HIZLI GEÇ')
        );
      }
    }
  }

  startSelectedBossHunt() {
    const bossId = this.selectedBossHuntId || 'bone_lord';
    const stage = this.selectedBossHuntStage || 1;
    const res = this.engine.startBossHuntFight(bossId, stage);
    if (!res?.ok) {
      sound.playError();
      if (res?.reason === 'locked_wave') this.showToast('🔒 Bu boss henüz açılmadı!');
      else if (res?.reason === 'no_attempts') this.showToast('⏳ Bugünkü 2 hakkın doldu. 00:00\'da yenilenir!');
      else if (res?.reason === 'already_active') this.showToast('⚠️ Zaten bir Boss Avı sürüyor!');
      return;
    }
    this.closeModal();
    this.refreshAll();
  }

  sweepSelectedBossHunt() {
    syncBossHuntDailyReset(this.state);
    const bossId = this.selectedBossHuntId || 'bone_lord';
    const stage = this.selectedBossHuntStage || 1;
    const cfg = getBossHuntStageConfig(bossId, stage);
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    const bossState = this.state.bossHunt?.bosses?.[cfg.boss.id] || { maxClearedStage: 0 };
    const remaining = Math.max(0, BOSS_HUNT_DAILY_ATTEMPTS - (this.state.bossHunt?.attemptsUsed || 0));
    const myDps = this.getTotalEquippedDps();
    const readiness = getPowerReadinessState(myDps, cfg.recommendedDps);

    if (peakWave < cfg.boss.unlockWave || stage > (bossState.maxClearedStage || 0) || remaining <= 0 || readiness.ratio < BOSS_HUNT_SWEEP_POWER_RATIO) {
      sound.playError();
      return;
    }

    this.state.bossHunt.attemptsUsed += 1;
    this.state.bones = (this.state.bones || 0) + cfg.rewardBones;
    if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
    if (!this.state.mission.stats) this.state.mission.stats = {};
    this.state.mission.stats.bossHuntsWon = (this.state.mission.stats.bossHuntsWon || 0) + 1;

    let shaveSuffix = '';
    if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) {
      const durSec = Math.max(1, (this.state.crateUpgradeDuration || 30000) / 1000);
      const shaveSec = getCrateWaveShaveSec(durSec, { isBoss: true });
      this.state.crateUpgradeEndsAt = Math.max(Date.now(), this.state.crateUpgradeEndsAt - shaveSec * 1000);
      shaveSuffix = ` • Cephane -${formatDuration(shaveSec)}`;
    }
    saveState(this.state);
    sound.playBone();
    this.showToast(`⚡ Hızlı Geç! ${cfg.boss.name} (Aşama ${cfg.stage}): +${cfg.rewardBones} 🦴${shaveSuffix}`);
    this.refreshAll();
  }

  renderArsenal() {
    const unlockedCount = getUnlockedWeaponCount(this.state);
    const totalSlots = this.state.slots.length;
    const totalDps = this.getTotalEquippedDps();
    const pct = Math.round((unlockedCount / Math.max(1, totalSlots)) * 100);

    if (!this._arsenalSummaryRefs) {
      const sumCol = document.createElement('div');
      sumCol.className = 'arsenal-summary-col';
      const sumTop = document.createElement('div');
      sumTop.className = 'arsenal-summary-top';
      const sumLeft = document.createElement('span');
      const sumRight = document.createElement('strong');
      sumRight.style.color = '#f6c343';
      sumTop.append(sumLeft, sumRight);

      const track = document.createElement('div');
      track.className = 'arsenal-summary-track';
      const fill = document.createElement('div');
      fill.className = 'arsenal-summary-fill';
      track.appendChild(fill);
      sumCol.append(sumTop, track);
      this.elSlotContextBar.classList.remove('hidden');
      this.elSlotContextBar.replaceChildren(sumCol);
      this._arsenalSummaryRefs = { sumLeft, sumRight, fill, prevKey: '' };
    }
    const sumRefs = this._arsenalSummaryRefs;
    const sumKey = `${unlockedCount}/${totalSlots}|${totalDps}|${pct}`;
    if (sumRefs.prevKey !== sumKey) {
      sumRefs.prevKey = sumKey;
      sumRefs.sumLeft.textContent = `Silah Koleksiyonu • ${unlockedCount} / ${totalSlots}`;
      sumRefs.sumRight.textContent = `${totalDps.toLocaleString('tr-TR')} DPS`;
      sumRefs.fill.style.width = `${pct}%`;
    }

    // Order: tapped bay first; unlocked (strongest first); then locked in natural ascending progression
    const orderedSlots = [...this.state.slots].sort((a, b) => {
      if (this.activeSlotIndex !== null) {
        if (a.index === this.activeSlotIndex) return -1;
        if (b.index === this.activeSlotIndex) return 1;
      }
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return a.unlocked ? b.index - a.index : a.index - b.index;
    });

    const orderedCards = [];
    const orderParts = [];

    for (const slot of orderedSlots) {
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;
      orderParts.push(def.id);

      let refs = this._arsenalCardMap.get(def.id);
      if (!refs) {
        const rar = RARITIES[def.rarity];
        const barBg = RARITY_BAR_BACKGROUNDS[def.rarity] || rar.color;

        const card = document.createElement('div');
        card.className = 'arsenal-card';
        card.style.setProperty('--card-color', rar.color);

        const stage = document.createElement('div');
        stage.className = 'arsenal-stage';

        const led = document.createElement('div');
        led.className = 'rack-led';
        led.setAttribute('aria-hidden', 'true');

        const rarPill = document.createElement('span');
        rarPill.className = 'arsenal-rarity-pill';
        rarPill.style.background = barBg;
        rarPill.textContent = rar.label;

        const lvPill = document.createElement('span');
        lvPill.className = 'arsenal-lv-pill';

        const img = document.createElement('img');
        img.className = 'arsenal-sprite';
        img.decoding = 'async';
        img.src = this.getWeaponUiSrc(def);
        img.alt = def.name;

        const stand = document.createElement('div');
        stand.className = 'gun-stand';
        stand.setAttribute('aria-hidden', 'true');
        populateWeaponStand(stand, def.id);

        const modPip = document.createElement('span');
        modPip.className = 'arsenal-mod-pip hidden';

        stage.append(led, rarPill, lvPill, img, stand, modPip);

        const meta = document.createElement('div');
        meta.className = 'arsenal-meta';

        const title = document.createElement('h3');
        title.className = 'arsenal-name';
        title.textContent = def.name;

        const stats = document.createElement('div');
        stats.className = 'arsenal-stats';

        const dps = document.createElement('span');
        dps.className = 'arsenal-dps';

        const traits = [];
        if (def.pellets > 1) traits.push(`${def.pellets} Saçma`);
        if (def.pierce > 0) traits.push(`${def.pierce} Delme`);
        if (def.splash > 0) traits.push(def.splash >= 75 ? 'Dev Patlama' : 'Alan Patlaması');
        const fixedTrait = traits.length ? `✦ ${traits.join(' • ')}` : null;

        const traitEl = document.createElement('span');
        traitEl.className = 'arsenal-trait';

        stats.append(dps, traitEl);

        const copyRow = document.createElement('div');
        copyRow.className = 'arsenal-copy-row';
        const copyTrack = document.createElement('div');
        copyTrack.className = 'arsenal-copy-track';
        const copyFill = document.createElement('div');
        copyFill.className = 'arsenal-copy-fill';
        copyTrack.appendChild(copyFill);
        const copyText = document.createElement('span');
        copyText.className = 'arsenal-copy-text';
        const milestoneTag = document.createElement('span');
        milestoneTag.className = 'arsenal-milestone-tag hidden';
        copyRow.append(copyTrack, copyText, milestoneTag);

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'arsenal-up-btn';
        upBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.upgradeWeaponFromArsenal(def.id);
        });

        const specBtn = document.createElement('button');
        specBtn.type = 'button';
        specBtn.className = 'arsenal-spec-btn';
        specBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          sound.playLatchClick();
          this.openWorkshopForWeapon(def.id);
        });

        meta.append(title, stats, copyRow, upBtn, specBtn);
        card.append(stage, meta);

        refs = {
          card,
          lvPill,
          img,
          modPip,
          modPipSvgId: '',
          dps,
          traitEl,
          fixedTrait,
          copyRow,
          copyFill,
          copyText,
          milestoneTag,
          upBtn,
          specBtn,
          prevKey: '',
        };
        this._arsenalCardMap.set(def.id, refs);
      }

      const isUnlocked = slot.unlocked && slot.level >= 1;
      const isSelected = this.activeSlotIndex === slot.index;
      const copies = isUnlocked ? (slot.copies || 0) : 0;
      const req = isUnlocked ? getWeaponUpgradeRequirement(def, slot.level) : null;
      const hasCopies = Boolean(req && copies >= req.copies);
      const canUpgrade = Boolean(req && hasCopies && this.state.gold >= req.goldCost);
      const isMilestoneNext = Boolean(req?.isMilestoneNext);
      const arcadeThemeNow = this.isArcadeTheme();
      const activeSpecs = isUnlocked ? getActiveWeaponSpecs(def.id, slot.level, this.state.weaponSpecs) : [];
      const unpickedSpecs = isUnlocked ? getUnpickedWeaponSpecCount(def.id, slot.level, this.state.weaponSpecs) : 0;
      const specSig = activeSpecs.map((s) => `${s.tier}:${s.opt.id}`).join(',');
      const cardKey = `${isUnlocked ? slot.level : 0}|${copies}|${canUpgrade ? 2 : hasCopies ? 1 : 0}|${isSelected ? 1 : 0}|${isMilestoneNext ? 1 : 0}|${arcadeThemeNow ? 1 : 0}|${specSig}|${unpickedSpecs}`;

      if (refs.prevKey !== cardKey) {
        refs.prevKey = cardKey;
        refs.card.classList.toggle('is-locked', !isUnlocked);
        refs.card.classList.toggle('is-selected', isSelected);
        refs.card.classList.toggle('is-milestone-next', isMilestoneNext);

        refs.lvPill.classList.toggle('locked', !isUnlocked);
        if (isUnlocked) {
          refs.lvPill.textContent = slot.level >= MAX_WEAPON_LEVEL ? '★ MAX' : `Sv. ${slot.level}`;
        } else if (arcadeThemeNow) {
          refs.lvPill.replaceChildren(createArcadeLockSvg());
        } else {
          refs.lvPill.textContent = '🔒';
        }

        refs.img.style.filter = (!arcadeThemeNow && isUnlocked && def.tintFilter)
          ? `${def.tintFilter} drop-shadow(0 4px 3px rgba(0, 0, 0, 0.85))`
          : '';

        refs.modPip.classList.add('hidden');

        const shownDps = getWeaponDps(def, isUnlocked ? slot.level : 1, this.state.workshop, this.state.weaponSpecs);
        refs.dps.textContent = `${shownDps.toLocaleString('tr-TR')} DPS`;
        refs.traitEl.textContent = refs.fixedTrait || (isUnlocked ? '✦ Aktif' : 'Kasadan açılır');

        if (!isUnlocked) {
          refs.copyRow.classList.add('hidden');
          refs.upBtn.classList.add('hidden');
          refs.upBtn.classList.remove('is-milestone');
          refs.specBtn.classList.add('hidden');
        } else {
          refs.specBtn.classList.remove('hidden');
          refs.specBtn.classList.toggle('has-unpicked', unpickedSpecs > 0);
          refs.specBtn.classList.toggle('is-locked-preview', slot.level < 10);
          if (unpickedSpecs > 0) {
            refs.specBtn.textContent = `★ Atölye • Seç (${unpickedSpecs})`;
          } else if (slot.level >= 10) {
            refs.specBtn.textContent = `★ Atölye (${activeSpecs.length}/3)`;
          } else {
            refs.specBtn.textContent = '🔒 Atölye (Sv.10)';
          }
          if (!req) {
            refs.copyRow.classList.remove('hidden');
            refs.copyFill.style.width = '100%';
            refs.copyText.textContent = '★ MAX';
            refs.milestoneTag.classList.add('hidden');
            refs.upBtn.classList.remove('hidden', 'is-ready', 'is-milestone');
            refs.upBtn.disabled = true;
            refs.upBtn.textContent = '★ Maksimum';
          } else {
            refs.copyRow.classList.remove('hidden');
            const copyPct = Math.max(0, Math.min(100, (copies / req.copies) * 100));
            refs.copyFill.style.width = `${copyPct}%`;
            refs.copyFill.classList.toggle('is-full', hasCopies);
            refs.copyText.textContent = `${copies}/${req.copies}`;
            if (isMilestoneNext) {
              refs.milestoneTag.classList.remove('hidden');
              if (arcadeThemeNow) {
                refs.milestoneTag.replaceChildren(createArcadeBoltSvg(), document.createTextNode(` Sv.${req.nextLevel} ×1.45`));
              } else {
                refs.milestoneTag.textContent = `⚡ Sv.${req.nextLevel} ×1.45`;
              }
            } else {
              refs.milestoneTag.classList.add('hidden');
            }

            refs.upBtn.classList.remove('hidden');
            refs.upBtn.classList.toggle('is-ready', canUpgrade);
            refs.upBtn.classList.toggle('is-milestone', isMilestoneNext);
            refs.upBtn.disabled = !canUpgrade;
            const goldLabel = req.goldCost >= 100000
              ? formatCompactGold(req.goldCost)
              : req.goldCost.toLocaleString('tr-TR');
            if (canUpgrade) {
              const actionPrefix = isMilestoneNext ? 'Terfi' : 'Yükselt';
              if (arcadeThemeNow) {
                const coinImg = document.createElement('img');
                coinImg.className = 'arcade-btn-coin';
                coinImg.src = getArcadeCoinDataUrl();
                coinImg.alt = '';
                coinImg.setAttribute('aria-hidden', 'true');
                refs.upBtn.replaceChildren(document.createTextNode(`${actionPrefix} • ${goldLabel} `), coinImg);
              } else {
                refs.upBtn.textContent = `${actionPrefix} • ${goldLabel} 🪙`;
              }
            } else if (hasCopies) {
              if (arcadeThemeNow) {
                const coinImg = document.createElement('img');
                coinImg.className = 'arcade-btn-coin';
                coinImg.src = getArcadeCoinDataUrl();
                coinImg.alt = '';
                coinImg.setAttribute('aria-hidden', 'true');
                refs.upBtn.replaceChildren(document.createTextNode(`${goldLabel} `), coinImg, document.createTextNode(' Gerekli'));
              } else {
                refs.upBtn.textContent = `${goldLabel} 🪙 Gerekli`;
              }
            } else {
              refs.upBtn.textContent = `${copies}/${req.copies} Kopya`;
            }
          }
        }
      }

      orderedCards.push(refs.card);
    }

    const orderKey = orderParts.join(',');
    if (orderKey !== this._arsenalOrderKey) {
      this._arsenalOrderKey = orderKey;
      const frag = document.createDocumentFragment();
      for (const c of orderedCards) frag.appendChild(c);
      this.elArsenalList.replaceChildren(frag);
    }
  }

  upgradeWeaponFromArsenal(weaponId) {
    const slot = getSlotByWeaponId(this.state, weaponId);
    const def = WEAPONS_BY_ID[weaponId];
    if (!slot || !def || !slot.unlocked || slot.level < 1) return;
    const req = getWeaponUpgradeRequirement(def, slot.level);
    if (!req) return;
    if ((slot.copies || 0) < req.copies) {
      this.showToast(`📦 ${req.copies - (slot.copies || 0)} kopya daha gerekli!`);
      return;
    }
    if (this.state.gold < req.goldCost) {
      this.showToast(`🪙 ${req.goldCost.toLocaleString('tr-TR')} Altın gerekli!`);
      return;
    }

    slot.copies -= req.copies;
    this.state.gold -= req.goldCost;
    slot.level = Math.min(MAX_WEAPON_LEVEL, slot.level + 1);
    if (!this.state.mission) this.state.mission = { index: 0, stats: {}, repeatBase: {} };
    if (!this.state.mission.stats) this.state.mission.stats = {};
    this.state.mission.stats.weaponUpgrades = (this.state.mission.stats.weaponUpgrades || 0) + 1;

    const rar = RARITIES[def.rarity];
    this.engine.sendCommanderToSlot(slot.index, rar.color);
    sound.playMerge();
    const specTierUnlocked = WEAPON_SPEC_TIERS.includes(slot.level);
    if (specTierUnlocked) {
      this.selectedWorkshopWeaponId = def.id;
      this.showToast(`⚡ TERFİ! ${def.name} Sv.${slot.level} — Atölye uzmanlığı açıldı!`);
    } else if (slot.level % 5 === 0) {
      this.showToast(`⚡ TERFİ! ${def.name} Sv.${slot.level} (×${getWeaponMilestoneMultiplier(slot.level).toFixed(2)} Güç!)`);
    } else {
      this.showToast(`⬆️ ${def.name} Sv.${slot.level} oldu!`);
    }

    saveState(this.state);
    this.refreshAll();
    if (specTierUnlocked) {
      this.triggerWorkshopUnlockFlash();
    }
  }

  triggerWorkshopUnlockFlash() {
    const el = this.elNavWorkshop;
    if (!el) return;
    if (this._workshopFlashTimer) {
      clearTimeout(this._workshopFlashTimer);
      this._workshopFlashTimer = null;
    }
    el.classList.remove('is-spec-flash');
    void el.offsetWidth;
    el.classList.add('is-spec-flash');
    this._workshopFlashTimer = setTimeout(() => {
      el.classList.remove('is-spec-flash');
      this._workshopFlashTimer = null;
    }, 1050);
  }

  openWorkshopForWeapon(weaponId) {
    if (WEAPON_SPECIALIZATIONS[weaponId]) {
      this.selectedWorkshopWeaponId = weaponId;
    }
    this.openModal('modal-workshop', false);
  }

  selectWeaponSpec(weaponId, tier, optId) {
    const slot = getSlotByWeaponId(this.state, weaponId);
    const tree = WEAPON_SPECIALIZATIONS[weaponId];
    if (!slot || !slot.unlocked || slot.level < tier || !tree) return;
    const opt = (tree[tier] || []).find((o) => o.id === optId);
    if (!opt) return;

    if (!this.state.weaponSpecs || typeof this.state.weaponSpecs !== 'object') {
      this.state.weaponSpecs = {};
    }
    if (!this.state.weaponSpecs[weaponId] || typeof this.state.weaponSpecs[weaponId] !== 'object') {
      this.state.weaponSpecs[weaponId] = {};
    }
    this.state.weaponSpecs[weaponId][tier] = optId;
    sound.playLatchClick();
    saveState(this.state);
    this.showToast(`${opt.icon} ${WEAPONS_BY_ID[weaponId]?.name}: ${opt.name} aktif!`);
    this.refreshAll();
  }

  createAttachmentSvg(attId, className = 'workshop-icon-svg') {
    if (this.isArcadeTheme()) {
      return createArcadeAttachmentSvg(attId, className);
    }
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('class', className);
    svg.setAttribute('aria-hidden', 'true');

    const paths = {
      ice: '<path d="M12 2.5v19M4.2 7l15.6 10M19.8 7 4.2 17" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><path d="m9.5 4.8 2.5 2.2 2.5-2.2M9.5 19.2l2.5-2.2 2.5 2.2M5.4 9.5l2.8-.6-.4-2.8M18.6 14.5l-2.8.6.4 2.8" stroke="#bae6fd" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
      fire: '<path d="M12.6 2.6c1.5 3.2 4.9 5.3 4.9 9.7a5.5 5.5 0 1 1-11 0c0-2.5 1.1-4.5 2.6-6.2.2 1.6 1 2.7 2.1 3.1-.5-2.3.1-4.6 1.4-6.6Z" fill="#fb923c" stroke="#fed7aa" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 10.2c1.2 1.6 2.2 2.9 2.2 4.6a2.2 2.2 0 1 1-4.4 0c0-1.4.8-2.8 2.2-4.6Z" fill="#fde047"/>',
      electric: '<path d="M13.5 2.4 5.8 13h5.4l-1.3 8.6L18.4 10.6h-5.3l.4-8.2Z" fill="#60a5fa" stroke="#e0f2fe" stroke-width="1.4" stroke-linejoin="round"/>',
      poison: '<path d="M9.5 3.5h5v2.8l3.8 6.4a4.4 4.4 0 0 1-3.8 6.6H9.5a4.4 4.4 0 0 1-3.8-6.6l3.8-6.4V3.5Z" fill="#14532d" stroke="#4ade80" stroke-width="1.6" stroke-linejoin="round"/><path d="M7.6 14.2c1.5-.9 2.9.8 4.4 0 1.4-.7 2.8.5 4.4 0a3.3 3.3 0 0 1-2.9 3.6h-3a3.3 3.3 0 0 1-2.9-3.6Z" fill="#4ade80"/><circle cx="10.5" cy="11.5" r="1.1" fill="#bbf7d0"/>',
      gold: '<circle cx="12" cy="12" r="8.2" fill="#b45309" stroke="#fde047" stroke-width="1.8"/><circle cx="12" cy="12" r="5.3" fill="#f59e0b"/><path d="m8.8 13.4.8-3.6 2.4 1.8 2.4-1.8.8 3.6H8.8Z" fill="#fef08a"/>',
      pierce: '<path d="M4.5 19.5 19.5 4.5M19.5 4.5h-6.2M19.5 4.5v6.2" stroke="#f8fafc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="m8.2 15.8-2.5 2.5m-1.2-3.7 3.7 3.7" stroke="#94a3b8" stroke-width="1.8" stroke-linecap="round"/><circle cx="14" cy="10" r="1.6" fill="#38bdf8"/>',
      cosmic: '<circle cx="12" cy="12" r="2.6" fill="#f0abfc"/><ellipse cx="12" cy="12" rx="8.6" ry="3.4" transform="rotate(35 12 12)" stroke="#c084fc" stroke-width="1.5"/><ellipse cx="12" cy="12" rx="8.6" ry="3.4" transform="rotate(-35 12 12)" stroke="#2dd4bf" stroke-width="1.5"/>',
    };
    svg.innerHTML = paths[attId] || paths.cosmic;
    return svg;
  }

  createCoreIconImg(className = 'btn-core-icon') {
    const img = document.createElement('img');
    img.className = className;
    img.src = this.isArcadeTheme() ? getArcadeCoreDataUrl() : './assets/ui/icon_core.png?v=67';
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  _createCostButtonShell() {
    const lbl = document.createElement('span');
    lbl.className = 'btn-cost-label';
    const coreWrap = document.createElement('span');
    coreWrap.className = 'btn-cost-item is-core';
    const coreNum = document.createTextNode('0');
    coreWrap.append(this.createCoreIconImg(), coreNum);
    const goldSpan = document.createElement('span');
    goldSpan.className = 'btn-cost-item is-gold';
    const goldNum = document.createTextNode('');
    if (this.isArcadeTheme()) {
      const coinImg = document.createElement('img');
      coinImg.className = 'arcade-btn-coin';
      coinImg.src = getArcadeCoinDataUrl();
      coinImg.alt = '';
      coinImg.setAttribute('aria-hidden', 'true');
      goldSpan.append(coinImg, goldNum);
    } else {
      goldSpan.append(goldNum);
    }
    return { lbl, coreWrap, coreNum, goldSpan, goldNum, arcadeCoin: this.isArcadeTheme() };
  }

  _patchCostButtonShell(btn, shell, prefixText, coreCount, goldCost, textOnly = null) {
    if (textOnly !== null) {
      shell.lbl.textContent = textOnly;
      shell.lbl.classList.remove('hidden');
      shell.coreWrap.classList.add('hidden');
      shell.goldSpan.classList.add('hidden');
      if (!shell.mounted) {
        btn.replaceChildren(shell.lbl, shell.coreWrap, shell.goldSpan);
        shell.mounted = true;
      }
      return;
    }
    shell.lbl.textContent = prefixText ? `${prefixText} •` : '';
    shell.lbl.classList.toggle('hidden', !prefixText);
    shell.coreWrap.classList.toggle('hidden', coreCount <= 0);
    if (coreCount > 0) shell.coreNum.nodeValue = String(coreCount);
    shell.goldNum.nodeValue = shell.arcadeCoin ? formatCompactGold(goldCost) : `🪙${formatCompactGold(goldCost)}`;
    shell.goldSpan.classList.remove('hidden');
    if (!shell.mounted) {
      btn.replaceChildren(shell.lbl, shell.coreWrap, shell.goldSpan);
      shell.mounted = true;
    }
  }

  renderWorkshop() {
    if (!this.elWorkshopWeaponBar || !this.elWorkshopSelectedHero || !this.elWorkshopList) return;
    const slotByWeapon = Object.fromEntries(this.state.slots.map((s) => [s.weaponId, s]));

    if (!WEAPONS_BY_ID[this.selectedWorkshopWeaponId]) {
      const firstUnlocked = this.state.slots.find((s) => s.unlocked && s.level >= 1);
      this.selectedWorkshopWeaponId = firstUnlocked ? firstUnlocked.weaponId : 'pistol';
    }

    // 1. Horizontal 14-weapon selector bar (unlocked first, then locked) — build once & patch in place
    const orderedWeapons = [...WEAPONS].sort((a, b) => {
      const ua = Boolean(slotByWeapon[a.id]?.unlocked && slotByWeapon[a.id]?.level >= 1);
      const ub = Boolean(slotByWeapon[b.id]?.unlocked && slotByWeapon[b.id]?.level >= 1);
      if (ua !== ub) return ua ? -1 : 1;
      return (slotByWeapon[a.id]?.index ?? 0) - (slotByWeapon[b.id]?.index ?? 0);
    });

    const orderedChips = [];
    const chipOrderParts = [];
    for (const wDef of orderedWeapons) {
      chipOrderParts.push(wDef.id);
      let refs = this._wsChipMap.get(wDef.id);
      if (!refs) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'ws-weapon-chip';
        chip.setAttribute('role', 'tab');
        chip.title = wDef.name;

        const img = document.createElement('img');
        img.className = 'ws-chip-img';
        img.decoding = 'async';
        img.src = this.getWeaponUiSrc(wDef);
        img.alt = '';

        const nm = document.createElement('span');
        nm.className = 'ws-chip-name';
        nm.textContent = WEAPON_SHORT_LABELS[wDef.id] || wDef.name.split(' ')[0];

        const star = document.createElement('span');
        star.className = 'ws-chip-star hidden';
        star.textContent = '★';

        const dot = document.createElement('span');
        dot.className = 'ws-chip-mod-dot hidden';

        chip.append(img, nm, star, dot);
        chip.addEventListener('click', () => {
          this.selectedWorkshopWeaponId = wDef.id;
          sound.playLatchClick();
          this.renderWorkshop();
        });

        refs = { chip, img, star, dot, prevKey: '' };
        this._wsChipMap.set(wDef.id, refs);
      }

      const slot = slotByWeapon[wDef.id];
      const isUnlocked = Boolean(slot?.unlocked && slot?.level >= 1);
      const curLv = isUnlocked ? slot.level : 0;
      const isSelected = this.selectedWorkshopWeaponId === wDef.id;
      const activeSpecs = isUnlocked ? getActiveWeaponSpecs(wDef.id, curLv, this.state.weaponSpecs) : [];
      const unpickedSpecs = isUnlocked ? getUnpickedWeaponSpecCount(wDef.id, curLv, this.state.weaponSpecs) : 0;
      const specSig = activeSpecs.map((s) => `${s.tier}:${s.opt.id}`).join(',');
      const chipKey = `${isSelected ? 1 : 0}|${isUnlocked ? curLv : 0}|${specSig}|${unpickedSpecs}|${wDef.rarity}`;

      if (refs.prevKey !== chipKey) {
        refs.prevKey = chipKey;
        const wRar = RARITIES[wDef.rarity];
        refs.chip.style.setProperty('--chip-rarity', isUnlocked ? wRar.color : '#28364d');
        refs.chip.classList.toggle('is-active', isSelected);
        refs.chip.classList.toggle('is-locked', !isUnlocked);
        refs.chip.classList.toggle('has-unpicked', unpickedSpecs > 0);
        refs.chip.setAttribute('aria-selected', String(isSelected));
        refs.img.style.filter = (!this.isArcadeTheme() && isUnlocked && wDef.tintFilter)
          ? `${wDef.tintFilter} drop-shadow(0 2px 3px rgba(0, 0, 0, 0.8))`
          : '';
        refs.star.classList.toggle('hidden', unpickedSpecs === 0 && activeSpecs.length === 0);
        refs.star.textContent = unpickedSpecs > 0 ? '!' : '★';
        if (activeSpecs.length > 0 || unpickedSpecs > 0) {
          refs.dot.classList.remove('hidden');
          refs.dot.style.setProperty('--mod-color', unpickedSpecs > 0 ? '#f5b935' : '#4ade80');
        } else {
          refs.dot.classList.add('hidden');
        }
      }

      orderedChips.push(refs.chip);
    }

    const chipOrderKey = chipOrderParts.join(',');
    if (chipOrderKey !== this._wsChipOrderKey) {
      this._wsChipOrderKey = chipOrderKey;
      const barFrag = document.createDocumentFragment();
      for (const c of orderedChips) barFrag.appendChild(c);
      this.elWorkshopWeaponBar.replaceChildren(barFrag);
    }

    // 2. Selected Weapon Hero Strip — build once & patch in place
    const selDef = WEAPONS_BY_ID[this.selectedWorkshopWeaponId] || WEAPONS[0];
    const selSlot = slotByWeapon[selDef.id];
    const selUnlocked = Boolean(selSlot?.unlocked && selSlot?.level >= 1);
    const selLv = selUnlocked ? selSlot.level : 0;
    const selRar = RARITIES[selDef.rarity];
    const selActiveSpecs = selUnlocked ? getActiveWeaponSpecs(selDef.id, selLv, this.state.weaponSpecs) : [];
    const selUnpicked = selUnlocked ? getUnpickedWeaponSpecCount(selDef.id, selLv, this.state.weaponSpecs) : 0;
    const totalActiveSpecs = getTotalActiveWeaponSpecCount(this.state);
    const totalUnlockedSpecSlots = getTotalUnlockedWeaponSpecSlots(this.state);

    if (!this._wsHeroRefs) {
      const thumb = document.createElement('div');
      thumb.className = 'ws-hero-thumb';
      const thumbImg = document.createElement('img');
      thumbImg.decoding = 'async';
      thumb.appendChild(thumbImg);

      const meta = document.createElement('div');
      meta.className = 'ws-hero-meta';

      const topRow = document.createElement('div');
      topRow.className = 'ws-hero-top';
      const titleStrong = document.createElement('strong');
      const lvSpan = document.createElement('span');
      lvSpan.className = 'workshop-lv-pill';
      const dpsSpan = document.createElement('span');
      dpsSpan.className = 'ws-hero-dps';
      topRow.append(titleStrong, lvSpan, dpsSpan);

      const modRow = document.createElement('div');
      modRow.className = 'ws-hero-mod-row';
      const modPill = document.createElement('span');
      modPill.className = 'ws-hero-mod-pill';
      const modText = document.createElement('span');
      modPill.append(modText);
      modRow.append(modPill);
      meta.append(topRow, modRow);

      const rightCol = document.createElement('div');
      rightCol.className = 'ws-hero-right';
      const colPill = document.createElement('span');
      colPill.className = 'ws-collection-pill';
      rightCol.appendChild(colPill);

      this.elWorkshopSelectedHero.replaceChildren(thumb, meta, rightCol);
      this._wsHeroRefs = {
        thumb,
        thumbImg,
        titleStrong,
        lvSpan,
        dpsSpan,
        modPill,
        modText,
        colPill,
        prevSrc: '',
        prevKey: '',
      };
    }

    const hero = this._wsHeroRefs;
    const dpsVal = getWeaponEffectiveWaveDps(selDef, selUnlocked ? selLv : 1, this.state.weaponSpecs, this.state.wave || 1, null, {
      includePersonalCc: true,
    });
    const selSpecSig = selActiveSpecs.map((s) => `${s.tier}:${s.opt.id}`).join(',');
    const heroKey = `${selDef.id}|${selLv}|${selSpecSig}|${selUnpicked}|${dpsVal}|${totalActiveSpecs}|${totalUnlockedSpecSlots}`;
    if (hero.prevKey !== heroKey) {
      hero.prevKey = heroKey;
      this.elWorkshopSelectedHero.style.setProperty('--card-color', selRar.color);
      hero.thumb.classList.toggle('is-locked', !selUnlocked);
      const targetSrc = this.getWeaponUiSrc(selDef);
      if (hero.prevSrc !== targetSrc) {
        hero.prevSrc = targetSrc;
        hero.thumbImg.src = targetSrc;
      }
      hero.thumbImg.alt = selDef.name;
      hero.thumbImg.style.filter = '';
      hero.titleStrong.textContent = selDef.name;
      hero.lvSpan.classList.toggle('is-locked', !selUnlocked);
      hero.lvSpan.textContent = selUnlocked ? `Sv. ${selLv}` : 'Kilitli';
      hero.dpsSpan.textContent = `${dpsVal.toLocaleString('tr-TR')} DPS`;

      hero.modPill.classList.toggle('has-mod', selActiveSpecs.length > 0 || selUnpicked > 0);
      hero.modPill.classList.toggle('is-special', selActiveSpecs.length >= 3);
      if (selActiveSpecs.length > 0 || selUnpicked > 0) {
        hero.modPill.style.setProperty('--hero-mod-color', selUnpicked > 0 ? '#f5b935' : '#4ade80');
      } else {
        hero.modPill.style.removeProperty('--hero-mod-color');
      }
      if (!selUnlocked) {
        hero.modText.textContent = 'Önce Cephane kasasından aç';
      } else if (selLv < 10) {
        hero.modText.textContent = 'İlk kademe Sv. 10 ile açılır';
      } else if (selUnpicked > 0) {
        hero.modText.textContent = `★ ${selUnpicked} kademe seçim bekliyor! (${selActiveSpecs.length}/3 Aktif)`;
      } else {
        hero.modText.textContent = `✓ ${selActiveSpecs.length}/3 Uzmanlık Aktif`;
      }

      hero.colPill.textContent = `★ ${totalActiveSpecs}/${totalUnlockedSpecSlots} Aktif`;
    }

    // 3. 3-Tier Mini Skill Tree (Sv. 10 / Sv. 20 / Sv. 25)
    const tree = WEAPON_SPECIALIZATIONS[selDef.id];
    const chosen = this.state.weaponSpecs?.[selDef.id] || {};
    const frag = document.createDocumentFragment();
    for (const tier of WEAPON_SPEC_TIERS) {
      const meta = WEAPON_SPEC_TIER_META[tier];
      const tierUnlocked = selUnlocked && selLv >= tier;
      const pickedId = chosen[tier] || chosen[String(tier)] || null;
      const needsPick = tierUnlocked && !pickedId;

      const block = document.createElement('div');
      block.className = `spec-tier-block tier-${tier}${tierUnlocked ? '' : ' is-locked'}${needsPick ? ' needs-pick' : ''}`;

      const head = document.createElement('div');
      head.className = 'spec-tier-ribbon-wrap';
      const lineL = document.createElement('span');
      lineL.className = 'spec-tier-line';
      lineL.setAttribute('aria-hidden', 'true');
      const ribbon = document.createElement('div');
      ribbon.className = 'spec-tier-ribbon';
      if (tier === 25) {
        ribbon.appendChild(createVectorCrownSvg());
      }
      const title = document.createElement('span');
      title.className = 'spec-tier-title';
      title.textContent = `${meta.short} • ${meta.label}`;
      ribbon.appendChild(title);
      if (needsPick) {
        const needPill = document.createElement('span');
        needPill.className = 'spec-tier-need-pill';
        needPill.textContent = '★ SEÇ';
        ribbon.appendChild(needPill);
      }
      const lineR = document.createElement('span');
      lineR.className = 'spec-tier-line';
      lineR.setAttribute('aria-hidden', 'true');
      head.append(lineL, ribbon, lineR);

      const grid = document.createElement('div');
      grid.className = 'spec-options-grid';

      for (const opt of tree?.[tier] || []) {
        const isSelected = tierUnlocked && pickedId === opt.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `spec-option-card${isSelected ? ' is-selected' : ''}${tierUnlocked ? '' : ' is-locked'}`;
        btn.disabled = !tierUnlocked;
        btn.setAttribute('aria-pressed', String(isSelected));

        if (isSelected) {
          const activeRibbon = document.createElement('span');
          activeRibbon.className = 'spec-active-ribbon';
          activeRibbon.textContent = 'AKTİF';
          btn.appendChild(activeRibbon);
        } else if (!tierUnlocked) {
          const lockPill = document.createElement('span');
          lockPill.className = 'spec-lock-pill';
          lockPill.append(createVectorPadlockSvg(), document.createTextNode(` Sv.${tier}`));
          btn.appendChild(lockPill);
        }

        const medArt = createSpecMedallionArt(opt);
        const medallion = document.createElement('div');
        medallion.className = `spec-opt-medallion ${medArt.theme}`;
        medallion.appendChild(medArt.svg);

        const content = document.createElement('div');
        content.className = 'spec-opt-content';
        const name = document.createElement('strong');
        name.className = 'spec-opt-name';
        name.textContent = opt.name;
        const desc = document.createElement('div');
        desc.className = 'spec-opt-desc';
        desc.textContent = opt.desc;
        content.append(name, desc);

        btn.append(medallion, content);
        if (tierUnlocked) {
          btn.addEventListener('click', () => this.selectWeaponSpec(selDef.id, tier, opt.id));
        }
        grid.appendChild(btn);
      }

      block.append(head, grid);
      frag.appendChild(block);
    }
    this.elWorkshopList.replaceChildren(frag);
  }

  _ensurePetsState() {
    if (!this.state.pets || typeof this.state.pets !== 'object') {
      this.state.pets = createDefaultPetsState();
    }
    if (!this.state.pets.owned || typeof this.state.pets.owned !== 'object') {
      this.state.pets.owned = {};
    }
    if (!this.state.pets.pity || typeof this.state.pets.pity !== 'object') {
      this.state.pets.pity = { standard: 0, elite: 0, mythic: 0 };
    }
    if (this.state.pets.moveMode !== 'roam') {
      this.state.pets.moveMode = 'companion';
    }
    if (this.state.pets.activeId && !this.state.pets.owned[this.state.pets.activeId]) {
      this.state.pets.activeId = null;
    }
    return this.state.pets;
  }

  setPetMoveMode(mode) {
    const pets = this._ensurePetsState();
    const next = mode === 'roam' ? 'roam' : 'companion';
    if (pets.moveMode === next) return;
    pets.moveMode = next;
    sound.playSwitch(next === 'roam');
    this.showToast(
      next === 'roam'
        ? '🐾 Yoldaşın artık savaş alanında özgürce gezecek!'
        : '🛡️ Yoldaşın Komutanın yanında nöbet tutacak!'
    );
    this._cmdPrevKey = '';
    saveState(this.state);
    this.renderCommanderUpgrades();
  }

  hatchPetEgg(eggId) {
    const egg = PET_EGG_TIERS[eggId];
    if (!egg) return;
    const pets = this._ensurePetsState();
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    if (peakWave < egg.reqWave) {
      this.showToast(`🔒 ${egg.name} Dalga ${egg.reqWave}'de açılır!`);
      return;
    }
    if (this.state.gold < egg.goldCost) {
      this.showToast(`Yetersiz altın (${egg.goldCost.toLocaleString('tr-TR')} Altın gerekli)`);
      return;
    }

    this.state.gold -= egg.goldCost;
    const { petDef, nextPity, pityTriggered } = rollPetFromEgg(egg.id, pets.pity);
    pets.pity = nextPity;
    pets.totalHatches = (pets.totalHatches || 0) + 1;

    const existing = pets.owned[petDef.id];
    const isNew = !existing;
    if (isNew) {
      pets.owned[petDef.id] = { level: 1, copies: 0 };
      if (!pets.activeId) {
        pets.activeId = petDef.id;
        this.engine?.triggerPetCelebration(2.6);
      }
    } else {
      existing.copies = (existing.copies || 0) + 1;
    }

    this._lastPetHatchResult = {
      petId: petDef.id,
      eggId: egg.id,
      isNew,
      copiesAfter: pets.owned[petDef.id].copies || 0,
      pityTriggered,
      ts: Date.now(),
    };

    const rarLabel = RARITIES[petDef.rarity]?.label || petDef.rarity;
    if (isNew) {
      sound.playMerge();
      this.showToast(`🎉 YENİ YOLDAŞ: ${petDef.name} (${rarLabel})!`);
    } else {
      sound.playCoin();
      this.showToast(`🥚 ${petDef.name} +1 kopya! (Toplam: ${pets.owned[petDef.id].copies})`);
    }

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  toggleEquipPet(petId) {
    const pets = this._ensurePetsState();
    const def = PETS_BY_ID[petId];
    if (!def || !pets.owned[petId]) return;

    if (pets.activeId === petId) {
      pets.activeId = null;
      sound.playSwitch(false);
      this.showToast(`📤 ${def.name} dinlenmeye çekildi.`);
    } else {
      pets.activeId = petId;
      sound.playSwitch(true);
      this.engine?.triggerPetCelebration(2.0);
      this.showToast(`🐾 ${def.name} artık Komutanın yanında!`);
    }

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  upgradePet(petId) {
    const pets = this._ensurePetsState();
    const def = PETS_BY_ID[petId];
    const entry = pets.owned[petId];
    if (!def || !entry) return;
    const req = getPetUpgradeRequirement(def, entry.level || 1);
    if (!req) return;
    if ((entry.copies || 0) < req.copies || this.state.gold < req.goldCost) return;

    entry.copies -= req.copies;
    this.state.gold -= req.goldCost;
    entry.level = req.nextLevel;
    sound.playMerge();
    this.showToast(`⬆️ ${def.name} Sv.${entry.level} oldu!`);

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  renderCommanderPetsTab(container, petBonuses) {
    const pets = this._ensurePetsState();
    const peakWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    const wrap = document.createElement('div');
    wrap.className = 'pet-tab-wrap';

    // 1. Movement Mode Switch (Companion / Roam)
    const modeCard = document.createElement('div');
    modeCard.className = 'pet-mode-card';
    const modeTitle = document.createElement('span');
    modeTitle.className = 'pet-mode-title';
    modeTitle.textContent = 'Hareket Modu';
    const modeRow = document.createElement('div');
    modeRow.className = 'pet-mode-row';
    for (const m of PET_MOVE_MODES) {
      const mb = document.createElement('button');
      mb.type = 'button';
      const active = pets.moveMode === m.id;
      mb.className = `pet-mode-btn${active ? ' is-active' : ''}`;
      mb.setAttribute('aria-pressed', String(active));
      mb.textContent = m.id === 'companion' ? `🛡️ ${m.label}` : `🐾 ${m.label}`;
      mb.addEventListener('click', () => this.setPetMoveMode(m.id));
      modeRow.appendChild(mb);
    }
    const modeNote = document.createElement('span');
    modeNote.className = 'pet-mode-note';
    modeNote.textContent = '10’lu dalga / Boss zaferinde sevinir • Sahada dokununca ❤️ tepki verir';
    modeCard.append(modeTitle, modeRow, modeNote);
    wrap.appendChild(modeCard);

    // 2. Active & Collection Bonus Summary
    const totalChips = formatPetStatChips(petBonuses.totals);
    const sumBox = document.createElement('div');
    sumBox.className = 'pet-summary-strip';
    const sumHead = document.createElement('div');
    sumHead.className = 'pet-summary-head';
    sumHead.textContent = petBonuses.activePet
      ? `Aktif: ${petBonuses.activePet.name} (%100) • Koleksiyon: +${Math.max(0, petBonuses.ownedCount - 1)} yoldaş (%15)`
      : `Koleksiyon Bonusu: ${petBonuses.ownedCount}/${petBonuses.totalCount} Yoldaş Açık`;
    sumBox.appendChild(sumHead);
    if (totalChips.length > 0) {
      const chipsRow = document.createElement('div');
      chipsRow.className = 'pet-summary-chips';
      for (const txt of totalChips) {
        const ch = document.createElement('span');
        ch.className = 'pet-aura-chip is-total';
        ch.textContent = txt;
        chipsRow.appendChild(ch);
      }
      sumBox.appendChild(chipsRow);
    } else {
      const emptyAura = document.createElement('span');
      emptyAura.className = 'pet-summary-empty';
      emptyAura.textContent = 'Yumurta kırıp ilk yoldaşını açtığında pasif bonusların burada toplanır.';
      sumBox.appendChild(emptyAura);
    }
    wrap.appendChild(sumBox);

    // 3. Two Egg Hatch Cards (Standard W50 / 50k & Elite W100 / 400k)
    const eggsGrid = document.createElement('div');
    eggsGrid.className = 'pet-eggs-grid';
    for (const eggId of ['standard', 'elite']) {
      const egg = PET_EGG_TIERS[eggId];
      const unlocked = peakWave >= egg.reqWave;
      const canAfford = unlocked && this.state.gold >= egg.goldCost;
      const card = document.createElement('div');
      card.className = `pet-egg-card is-${egg.id}${unlocked ? '' : ' is-locked'}`;

      const top = document.createElement('div');
      top.className = 'pet-egg-top';
      const icon = document.createElement('img');
      icon.className = 'pet-egg-img';
      icon.src = `./assets/pets/egg_${egg.id}.png?v=1`;
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      const titleCol = document.createElement('div');
      titleCol.className = 'pet-egg-title-col';
      const nameEl = document.createElement('strong');
      nameEl.textContent = egg.name;
      const oddsEl = document.createElement('span');
      oddsEl.className = 'pet-egg-odds';
      oddsEl.textContent = egg.id === 'elite'
        ? 'Sıradan yok • %22 Efs / %12 Mitik'
        : 'Sıradan → Mitik (%2)';
      titleCol.append(nameEl, oddsEl);
      top.append(icon, titleCol);

      const pityLine = document.createElement('div');
      pityLine.className = 'pet-egg-pity';
      if (egg.id === 'elite') {
        pityLine.textContent = `Efs+: ${pets.pity?.elite || 0}/${egg.pityLegEvery} • Mitik: ${pets.pity?.mythic || 0}/${egg.pityMythicEvery}`;
      } else {
        pityLine.textContent = `Epik+ Garanti: ${pets.pity?.standard || 0}/${egg.pityEpicEvery}`;
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pet-egg-btn${canAfford ? ' is-ready' : ''}`;
      btn.disabled = !canAfford;
      if (!unlocked) {
        btn.textContent = `🔒 Dalga ${egg.reqWave}`;
      } else {
        btn.textContent = `Kır • ${egg.goldCost.toLocaleString('tr-TR')} Altın`;
      }
      btn.addEventListener('click', () => this.hatchPetEgg(egg.id));

      card.append(top, pityLine, btn);
      eggsGrid.appendChild(card);
    }
    wrap.appendChild(eggsGrid);

    // 4. Recent Hatch Reveal Banner
    if (this._lastPetHatchResult && PETS_BY_ID[this._lastPetHatchResult.petId]) {
      const hr = this._lastPetHatchResult;
      const pDef = PETS_BY_ID[hr.petId];
      const rar = RARITIES[pDef.rarity] || RARITIES.common;
      const reveal = document.createElement('div');
      reveal.className = 'pet-hatch-reveal';
      reveal.style.setProperty('--pet-rar-color', rar.color);

      const rImg = document.createElement('img');
      rImg.className = 'pet-hatch-img';
      rImg.src = `./assets/pets/${pDef.id}_portrait.png?v=1`;
      rImg.alt = pDef.name;

      const rMeta = document.createElement('div');
      rMeta.className = 'pet-hatch-meta';
      const rBadge = document.createElement('strong');
      rBadge.textContent = hr.isNew
        ? `🎉 YENİ: ${pDef.name}`
        : `🥚 +1 Kopya: ${pDef.name}`;
      const rSub = document.createElement('span');
      const pityTxt = hr.pityTriggered === 'mythic'
        ? ' • Mitik Garanti!'
        : hr.pityTriggered === 'legendary'
          ? ' • Efsanevi+ Garanti!'
          : hr.pityTriggered === 'epic'
            ? ' • Epik+ Garanti!'
            : '';
      rSub.textContent = `${rar.label}${hr.isNew ? '' : ` • Kopya: ${hr.copiesAfter}`}${pityTxt}`;
      rMeta.append(rBadge, rSub);

      reveal.append(rImg, rMeta);
      if (pets.activeId !== pDef.id) {
        const eqNow = document.createElement('button');
        eqNow.type = 'button';
        eqNow.className = 'pet-hatch-equip-btn';
        eqNow.textContent = 'Kuşan';
        eqNow.addEventListener('click', () => this.toggleEquipPet(pDef.id));
        reveal.appendChild(eqNow);
      }
      wrap.appendChild(reveal);
    }

    // 5. Pet Collection Grid (8/8 complete roster)
    const grid = document.createElement('div');
    grid.className = 'pet-cards-grid';
    for (const def of PET_DEFS) {
      const entry = pets.owned[def.id];
      const owned = Boolean(entry);
      const isActive = pets.activeId === def.id;
      const lv = owned ? Math.max(1, Math.min(MAX_PET_LEVEL, entry.level || 1)) : 1;
      const copies = owned ? (entry.copies || 0) : 0;
      const rar = RARITIES[def.rarity] || RARITIES.common;
      const req = owned ? getPetUpgradeRequirement(def, lv) : null;
      const canUp = Boolean(req && copies >= req.copies && this.state.gold >= req.goldCost);

      const card = document.createElement('article');
      card.className = `pet-card${owned ? ' is-owned' : ' is-locked'}${isActive ? ' is-active' : ''}`;
      card.style.setProperty('--pet-rar-color', rar.color);

      const head = document.createElement('div');
      head.className = 'pet-card-head';
      const rarTag = document.createElement('span');
      rarTag.className = 'pet-rar-pill';
      rarTag.style.background = rar.color;
      rarTag.textContent = rar.label;
      const lvTag = document.createElement('span');
      lvTag.className = 'pet-lv-pill';
      lvTag.textContent = owned ? (lv >= MAX_PET_LEVEL ? '★ MAX' : `Sv.${lv}`) : '🔒';
      head.append(rarTag, lvTag);

      const stage = document.createElement('div');
      stage.className = 'pet-card-stage';
      const img = document.createElement('img');
      img.className = 'pet-card-portrait';
      img.src = `./assets/pets/${def.id}_portrait.png?v=1`;
      img.alt = def.name;
      img.loading = 'lazy';
      stage.appendChild(img);

      const nameEl = document.createElement('h4');
      nameEl.className = 'pet-card-name';
      nameEl.textContent = def.name;

      const statChips = formatPetStatChips(getPetStatsAtLevel(def, lv));
      const auraBox = document.createElement('div');
      auraBox.className = 'pet-card-auras';
      for (const st of statChips) {
        const sp = document.createElement('span');
        sp.className = 'pet-aura-chip';
        sp.textContent = st;
        auraBox.appendChild(sp);
      }

      if (owned && !isActive) {
        const colChips = formatPetStatChips(getPetCollectionStats(def, lv));
        const colNote = document.createElement('span');
        colNote.className = 'pet-col-note';
        colNote.textContent = `Koleksiyon (%15): ${colChips.join(' · ')}`;
        auraBox.appendChild(colNote);
      }

      card.append(head, stage, nameEl, auraBox);

      if (owned) {
        if (req) {
          const prog = document.createElement('div');
          prog.className = 'pet-copy-row';
          const track = document.createElement('div');
          track.className = 'pet-copy-track';
          const fill = document.createElement('div');
          fill.className = `pet-copy-fill${copies >= req.copies ? ' is-full' : ''}`;
          fill.style.width = `${Math.min(100, Math.round((copies / Math.max(1, req.copies)) * 100))}%`;
          track.appendChild(fill);
          const cTxt = document.createElement('span');
          cTxt.className = 'pet-copy-txt';
          cTxt.textContent = `${copies}/${req.copies}`;
          prog.append(track, cTxt);
          card.appendChild(prog);
        }

        const acts = document.createElement('div');
        acts.className = 'pet-card-actions';

        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = `pet-eq-btn${isActive ? ' is-equipped' : ''}`;
        eqBtn.textContent = isActive ? 'Aktif ✓' : 'Kuşan';
        eqBtn.addEventListener('click', () => this.toggleEquipPet(def.id));

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = `pet-up-btn${canUp ? ' is-ready' : ''}`;
        upBtn.disabled = !req || !canUp;
        upBtn.textContent = req ? `↑ ${req.goldCost.toLocaleString('tr-TR')}` : 'MAX';
        upBtn.title = req ? `Sv.${req.nextLevel} için ${req.copies} kopya + ${req.goldCost.toLocaleString('tr-TR')} Altın` : 'Maksimum Seviye';
        upBtn.addEventListener('click', () => this.upgradePet(def.id));

        acts.append(eqBtn, upBtn);
        card.appendChild(acts);
      } else {
        const lockedNote = document.createElement('div');
        lockedNote.className = 'pet-locked-lbl';
        lockedNote.textContent = def.rarity === 'common' ? 'Standart Yumurta' : 'Standart / Elit Yumurta';
        card.appendChild(lockedNote);
      }

      grid.appendChild(card);
    }
    wrap.appendChild(grid);

    const soonNote = document.createElement('div');
    soonNote.className = 'cmd-future-note';
    soonNote.textContent = '★ 8/8 Komutan Yoldaşı Koleksiyonu tamamlandı!';
    wrap.appendChild(soonNote);

    container.replaceChildren(wrap);
  }

  _ensureCommanderState() {
    if (!this.state.commander || typeof this.state.commander !== 'object') {
      this.state.commander = {
        rank: 0,
        equipped: { helmet: null, armor: null, weapon: null, accessory: null },
        owned: {},
      };
    }
    if (!this.state.commander.equipped) {
      this.state.commander.equipped = { helmet: null, armor: null, weapon: null, accessory: null };
    }
    if (!this.state.commander.owned) {
      this.state.commander.owned = {};
    }
    return this.state.commander;
  }

  _makeCoinIcon() {
    const img = document.createElement('img');
    img.className = 'arcade-btn-coin';
    img.src = getArcadeCoinDataUrl();
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  renderCommanderUpgrades() {
    if (!this.elCmdProfileStage || !this.elCmdStatsStrip || !this.elCmdRankCard || !this.elCmdGearContent) return;
    const cmd = this._ensureCommanderState();
    const bonuses = computeCommanderBonuses(this.state);
    const curRank = Math.max(0, Math.min(MAX_COMMANDER_RANK, cmd.rank || 0));
    const rankInfo = bonuses.rankInfo;
    const isMaxRank = curRank >= MAX_COMMANDER_RANK;
    const rankCost = isMaxRank ? 0 : getCommanderRankCost(curRank);
    const canAffordRank = !isMaxRank && this.state.gold >= rankCost;
    const ownedEntries = Object.entries(cmd.owned || {}).filter(([id]) => Boolean(COMMANDER_GEAR_BY_ID[id]));
    const cmdShotDmg = getCommanderBarricadeShotDamage(this.state, bonuses);
    const cmdDps = Math.round(cmdShotDmg * bonuses.cmdFireRate * bonuses.armyFireRateMult);

    const ownedSig = ownedEntries.map(([id, o]) => `${id}:${o.level}:${o.copies}`).sort().join(',');
    const eqSig = COMMANDER_GEAR_SLOTS.map((s) => cmd.equipped[s.id] || '').join('|');
    const petsState = this._ensurePetsState();
    const petBonuses = bonuses.petBonuses || computePetBonuses(this.state);
    const petOwnedSig = Object.entries(petsState.owned || {}).map(([id, o]) => `${id}:${o.level}:${o.copies}`).sort().join(',');
    const peakWaveNow = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    const eggAffordSig = `${this.state.gold >= PET_EGG_TIERS.standard.goldCost ? 1 : 0}${this.state.gold >= PET_EGG_TIERS.elite.goldCost ? 1 : 0}`;
    const petSig = `${petsState.activeId || ''}|${petsState.moveMode}|${petOwnedSig}|${petsState.pity?.standard || 0}:${petsState.pity?.elite || 0}:${petsState.pity?.mythic || 0}|${peakWaveNow}|${eggAffordSig}|${this._lastPetHatchResult?.ts || 0}`;
    const renderKey = `${this.isArcadeTheme() ? 1 : 0}|${curRank}|${canAffordRank ? 1 : 0}|${cmdDps}|${eqSig}|${ownedSig}|${this.commanderTab}|${petSig}`;
    if (this._cmdPrevKey === renderKey) return;
    this._cmdPrevKey = renderKey;

    if (this.elCmdHeaderRank) {
      this.elCmdHeaderRank.textContent = `${rankInfo.title} • ${curRank}/${MAX_COMMANDER_RANK}`;
    }

    // 1. RPG Paper-Doll Profile Stage (Left 2 Slots | Center Portrait + Barikat DPS | Right 2 Slots)
    const buildSlotBtn = (slotDef) => {
      const eqId = cmd.equipped[slotDef.id];
      const item = eqId ? COMMANDER_GEAR_BY_ID[eqId] : null;
      const owned = eqId ? cmd.owned[eqId] : null;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cmd-gear-slot${item ? ` is-filled is-${item.setId}` : ' is-empty'}`;
      btn.setAttribute('aria-label', item ? `${slotDef.label}: ${item.name} (çıkarmak için tıkla)` : `${slotDef.label} yuvası boş`);
      btn.title = item ? `${item.name} — çıkarmak için dokun` : `${slotDef.label} (${slotDef.shortStat}) — Boss Avı'ndan düşer`;

      const iconWrap = document.createElement('div');
      iconWrap.className = 'cmd-slot-icon';
      iconWrap.appendChild(createArcadeGearSvg(slotDef.id, item ? item.setId : 'empty', 'gear-slot-svg'));

      const lbl = document.createElement('span');
      lbl.className = 'cmd-slot-label';
      lbl.textContent = item ? `Sv.${owned?.level || 1}` : slotDef.label;

      const sub = document.createElement('span');
      sub.className = 'cmd-slot-sub';
      sub.textContent = item ? COMMANDER_GEAR_SETS[item.setId]?.name.split(' ')[0] || slotDef.label : 'Boş';

      btn.append(iconWrap, lbl, sub);
      btn.addEventListener('click', () => {
        if (item) {
          this.toggleCommanderGear(item.id);
        } else {
          this.commanderTab = 'sets';
          this._cmdPrevKey = '';
          this.renderCommanderUpgrades();
          this.showToast(`🎖️ ${slotDef.label} ekipmanı Boss Avı zaferlerinde nadir olarak düşer!`);
        }
      });
      return btn;
    };

    const leftCol = document.createElement('div');
    leftCol.className = 'cmd-slots-col';
    leftCol.append(buildSlotBtn(COMMANDER_GEAR_SLOTS[0]), buildSlotBtn(COMMANDER_GEAR_SLOTS[2]));

    const centerCol = document.createElement('div');
    centerCol.className = 'cmd-hero-center';
    const pedestalWrap = document.createElement('div');
    pedestalWrap.className = 'cmd-hero-pedestal-wrap';
    const pedestal = document.createElement('div');
    pedestal.className = `cmd-hero-pedestal theme-${bonuses.visualSetId}`;
    const portraitImg = document.createElement('img');
    portraitImg.className = 'cmd-hero-portrait';
    portraitImg.src = getArcadeCommanderPortraitUrl(bonuses.helmetSetId, bonuses.armorSetId, bonuses.rankInfo?.rank ?? this.state.commander?.rank ?? 0);
    portraitImg.alt = `Komutan (${rankInfo.title})`;
    pedestal.appendChild(portraitImg);

    const petChip = document.createElement('button');
    petChip.type = 'button';
    petChip.className = `cmd-pet-pedestal-chip${petBonuses.activePet ? ` is-filled rarity-${petBonuses.activePet.rarity}` : ' is-empty'}`;
    petChip.setAttribute(
      'aria-label',
      petBonuses.activePet
        ? `Aktif Yoldaş: ${petBonuses.activePet.name} Sv.${petBonuses.activeLevel}`
        : 'Yoldaş yuvası boş — Yoldaşlar sekmesini aç'
    );
    petChip.title = petBonuses.activePet
      ? `${petBonuses.activePet.name} (Sv.${petBonuses.activeLevel}) — Yoldaşlar sekmesini aç`
      : 'Yoldaşlar sekmesini aç';
    if (petBonuses.activePet) {
      const pImg = document.createElement('img');
      pImg.className = 'cmd-pet-pedestal-img';
      pImg.src = `./assets/pets/${petBonuses.activePet.id}_portrait.png?v=1`;
      pImg.alt = petBonuses.activePet.name;
      const pLv = document.createElement('span');
      pLv.className = 'cmd-pet-pedestal-lv';
      pLv.textContent = `Sv.${petBonuses.activeLevel}`;
      petChip.append(pImg, pLv);
    } else {
      const pIco = document.createElement('span');
      pIco.className = 'cmd-pet-pedestal-paw';
      pIco.textContent = '🐾';
      petChip.appendChild(pIco);
    }
    petChip.addEventListener('click', () => {
      sound.playLatchClick();
      this.commanderTab = 'pets';
      this._cmdPrevKey = '';
      this.renderCommanderUpgrades();
    });
    pedestalWrap.append(pedestal, petChip);

    const rolePill = document.createElement('span');
    rolePill.className = 'cmd-role-pill';
    rolePill.textContent = `BARİKAT • ${cmdDps.toLocaleString('tr-TR')} DPS`;

    const heroTitle = document.createElement('strong');
    heroTitle.className = 'cmd-hero-name';
    heroTitle.textContent = `${rankInfo.title} Komutan`;

    centerCol.append(pedestalWrap, heroTitle, rolePill);

    const rightCol = document.createElement('div');
    rightCol.className = 'cmd-slots-col';
    rightCol.append(buildSlotBtn(COMMANDER_GEAR_SLOTS[1]), buildSlotBtn(COMMANDER_GEAR_SLOTS[3]));

    this.elCmdProfileStage.replaceChildren(leftCol, centerCol, rightCol);

    // 2. Global Army Stats Summary Strip (4 Compact Pills)
    const statItems = [
      { k: 'Ordu Hasarı', v: `+%${bonuses.armyDmgPct}`, active: bonuses.armyDmgPct > 0 },
      { k: 'Atış Hızı', v: `+%${bonuses.armyFireRatePct}`, active: bonuses.armyFireRatePct > 0 },
      { k: 'Kritik', v: `%${bonuses.critChance}`, active: bonuses.critChance > 0 },
      { k: 'Altın', v: `+%${bonuses.goldPct}`, active: bonuses.goldPct > 0 },
    ];
    const statFrag = document.createDocumentFragment();
    for (const st of statItems) {
      const box = document.createElement('div');
      box.className = `cmd-stat-pill${st.active ? ' is-boosted' : ''}`;
      const kEl = document.createElement('span');
      kEl.className = 'cmd-stat-k';
      kEl.textContent = st.k;
      const vEl = document.createElement('strong');
      vEl.className = 'cmd-stat-v';
      vEl.textContent = st.v;
      box.append(kEl, vEl);
      statFrag.appendChild(box);
    }
    const barBox = document.createElement('div');
    barBox.className = 'cmd-stat-pill is-barricade';
    const barK = document.createElement('span');
    barK.className = 'cmd-stat-k';
    barK.textContent = '🧱 Barikat Dayanıklılığı';
    const barV = document.createElement('strong');
    barV.className = 'cmd-stat-v';
    barV.textContent = bonuses.barricadeArmorPct > 0
      ? `${bonuses.barricadeMaxHp} HP • 🛡 %${bonuses.barricadeArmorPct} Zırh`
      : `${bonuses.barricadeMaxHp} HP`;
    barBox.append(barK, barV);
    statFrag.appendChild(barBox);
    this.elCmdStatsStrip.replaceChildren(statFrag);

    // 3. Active Set Bonuses Banner (shown whenever >= 1 set piece is equipped)
    if (this.elCmdSetBanner) {
      const activeSets = Object.entries(bonuses.setCounts || {}).filter(([, c]) => c > 0);
      if (activeSets.length > 0) {
        this.elCmdSetBanner.classList.remove('hidden');
        const setFrag = document.createDocumentFragment();
        for (const [setId, cnt] of activeSets) {
          const setDef = COMMANDER_GEAR_SETS[setId];
          if (!setDef) continue;
          const row = document.createElement('div');
          row.className = 'cmd-set-active-row';
          const badge = document.createElement('span');
          badge.className = `cmd-set-chip set-${setId}`;
          badge.textContent = `${setDef.name} (${cnt}/4)`;
          const txt = document.createElement('span');
          txt.className = 'cmd-set-bonus-txt';
          const unlockedLabels = setDef.bonuses.filter((b) => cnt >= b.count).map((b) => b.label);
          txt.textContent = unlockedLabels.length > 0
            ? unlockedLabels.join(' • ')
            : `2/4 için +${2 - cnt} parça daha tak`;
          row.append(badge, txt);
          setFrag.appendChild(row);
        }
        this.elCmdSetBanner.replaceChildren(setFrag);
      } else {
        this.elCmdSetBanner.classList.add('hidden');
      }
    }

    // 4. Gold-Upgradable Komutan Rütbesi Card
    const nextRankInfo = isMaxRank ? null : getCommanderRankInfo(curRank + 1);
    const rankIconBox = document.createElement('div');
    rankIconBox.className = 'cmd-rank-icon-box';
    rankIconBox.appendChild(createArcadeRankEmblemSvg(curRank, 'rank-emblem-svg'));

    const rankMeta = document.createElement('div');
    rankMeta.className = 'cmd-rank-meta';
    const rankHead = document.createElement('div');
    rankHead.className = 'cmd-rank-head';
    const rankH3 = document.createElement('h3');
    rankH3.textContent = `Rütbe: ${rankInfo.title}`;
    const rankStep = document.createElement('span');
    rankStep.className = 'cmd-rank-step';
    rankStep.textContent = `${curRank}/${MAX_COMMANDER_RANK}`;
    rankHead.append(rankH3, rankStep);

    const rankDesc = document.createElement('div');
    rankDesc.className = 'cmd-rank-desc';
    if (nextRankInfo) {
      const nextLbl = document.createElement('span');
      nextLbl.className = 'cmd-rank-next-lbl';
      nextLbl.textContent = `Sonraki (${nextRankInfo.title}):`;
      const statsWrap = document.createElement('span');
      statsWrap.className = 'cmd-rank-next-stats';
      const dmgChunk = document.createElement('span');
      dmgChunk.textContent = `+%${nextRankInfo.armyDmgPct} Ordu Hasarı`;
      const fpChunk = document.createElement('span');
      fpChunk.textContent = `×${nextRankInfo.firePowerMult.toFixed(2)} Ateş Gücü`;
      statsWrap.append(dmgChunk, fpChunk);
      rankDesc.append(nextLbl, statsWrap);
    } else {
      const maxLbl = document.createElement('span');
      maxLbl.className = 'cmd-rank-next-lbl';
      maxLbl.textContent = 'Maksimum General:';
      const statsWrap = document.createElement('span');
      statsWrap.className = 'cmd-rank-next-stats';
      const dmgChunk = document.createElement('span');
      dmgChunk.textContent = `+%${rankInfo.armyDmgPct} Ordu Hasarı`;
      const fpChunk = document.createElement('span');
      fpChunk.textContent = `×${rankInfo.firePowerMult.toFixed(2)} Ateş Gücü`;
      statsWrap.append(dmgChunk, fpChunk);
      rankDesc.append(maxLbl, statsWrap);
    }

    const rankTrack = document.createElement('div');
    rankTrack.className = 'cmd-rank-track';
    const rankFill = document.createElement('div');
    rankFill.className = 'cmd-rank-fill';
    rankFill.style.width = `${Math.round((curRank / MAX_COMMANDER_RANK) * 100)}%`;
    rankTrack.appendChild(rankFill);

    rankMeta.append(rankHead, rankDesc, rankTrack);

    const rankBtn = document.createElement('button');
    rankBtn.type = 'button';
    rankBtn.className = 'cmd-rank-btn';
    rankBtn.disabled = !canAffordRank;
    if (isMaxRank) {
      rankBtn.textContent = '★ MAX';
    } else if (this.isArcadeTheme()) {
      rankBtn.replaceChildren(
        document.createTextNode('Terfi '),
        this._makeCoinIcon(),
        document.createTextNode(` ${rankCost.toLocaleString('tr-TR')}`)
      );
    } else {
      rankBtn.textContent = `Terfi 🪙 ${rankCost.toLocaleString('tr-TR')}`;
    }
    rankBtn.addEventListener('click', () => this.upgradeCommanderRank());

    this.elCmdRankCard.replaceChildren(rankIconBox, rankMeta, rankBtn);

    // 5. Gear Tabs (Çantam / Set Kataloğu / Yoldaşlar)
    const totalSets = Object.keys(COMMANDER_GEAR_SETS).length;
    this.elCmdGearTabs.forEach((btn) => {
      const tab = btn.getAttribute('data-cmd-tab') || 'bag';
      const active = this.commanderTab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (tab === 'bag') btn.textContent = `Çantam (${ownedEntries.length})`;
      else if (tab === 'sets') btn.textContent = `Setler (${totalSets})`;
      else btn.textContent = `🐾 Yoldaşlar (${petBonuses.ownedCount}/${petBonuses.totalCount})`;
    });

    // 6. Tab Content: Owned Bag OR Set Catalog OR Pets (Yoldaşlar)
    if (this.commanderTab === 'pets') {
      this.renderCommanderPetsTab(this.elCmdGearContent, petBonuses);
    } else if (this.commanderTab === 'bag') {
      if (ownedEntries.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'cmd-empty-box';
        const emptyTitle = document.createElement('strong');
        emptyTitle.textContent = 'Henüz Komutan Ekipmanı Düşmedi';
        const emptySub = document.createElement('p');
        emptySub.textContent = 'Nadir set parçaları yalnızca Boss Avı zaferlerinden (ve gelecek zorlu içeriklerden) düşer. 4 yuvayı doldurarak orduya dev set bonusları kazandır!';
        const goBossBtn = document.createElement('button');
        goBossBtn.type = 'button';
        goBossBtn.className = 'cmd-go-boss-btn';
        goBossBtn.textContent = "Boss Avı'na Git ▸";
        goBossBtn.addEventListener('click', () => this.openModal('modal-dungeon'));
        empty.append(emptyTitle, emptySub, goBossBtn);
        this.elCmdGearContent.replaceChildren(empty);
      } else {
        const frag = document.createDocumentFragment();
        const sortedOwned = ownedEntries
          .map(([id, entry]) => ({ item: COMMANDER_GEAR_BY_ID[id], entry }))
          .sort((a, b) => {
            const eqA = cmd.equipped[a.item.slot] === a.item.id ? 1 : 0;
            const eqB = cmd.equipped[b.item.slot] === b.item.id ? 1 : 0;
            if (eqA !== eqB) return eqB - eqA;
            return (b.item.rarity === 'legendary' ? 1 : 0) - (a.item.rarity === 'legendary' ? 1 : 0);
          });

        for (const { item, entry } of sortedOwned) {
          const isEq = cmd.equipped[item.slot] === item.id;
          const req = getGearUpgradeRequirement(item, entry.level);
          const canUpg = Boolean(req && (entry.copies || 0) >= req.copies && this.state.gold >= req.goldCost);
          const rar = RARITIES[item.rarity] || RARITIES.epic;

          const card = document.createElement('div');
          card.className = `cmd-gear-card set-${item.setId}${isEq ? ' is-equipped' : ''}`;

          const iconSock = document.createElement('div');
          iconSock.className = 'cmd-gear-card-icon';
          iconSock.appendChild(createArcadeGearSvg(item.slot, item.setId, 'gear-slot-svg'));
          const lvTag = document.createElement('span');
          lvTag.className = 'cmd-gear-lv';
          lvTag.textContent = entry.level >= MAX_GEAR_LEVEL ? 'MAX' : `Sv.${entry.level}`;
          iconSock.appendChild(lvTag);

          const info = document.createElement('div');
          info.className = 'cmd-gear-info';
          const titleRow = document.createElement('div');
          titleRow.className = 'cmd-gear-title-row';
          const h4 = document.createElement('h4');
          h4.textContent = item.name;
          const rarBadge = document.createElement('span');
          rarBadge.className = 'cmd-gear-rar';
          rarBadge.style.background = rar.color;
          rarBadge.textContent = rar.label;
          titleRow.append(h4, rarBadge);

          const statLine = document.createElement('div');
          statLine.className = 'cmd-gear-stat-line';
          statLine.textContent = formatGearStatSummary(item, entry.level);

          info.append(titleRow, statLine);

          const acts = document.createElement('div');
          acts.className = 'cmd-gear-actions';

          const eqBtn = document.createElement('button');
          eqBtn.type = 'button';
          eqBtn.className = `cmd-eq-btn${isEq ? ' is-active' : ''}`;
          eqBtn.textContent = isEq ? '✓ Takılı' : 'Giy';
          eqBtn.addEventListener('click', () => this.toggleCommanderGear(item.id));
          acts.appendChild(eqBtn);

          if (req) {
            const upBtn = document.createElement('button');
            upBtn.type = 'button';
            upBtn.className = 'cmd-upg-gear-btn';
            upBtn.disabled = !canUpg;
            if ((entry.copies || 0) < req.copies) {
              upBtn.textContent = `${entry.copies || 0}/${req.copies} Kopya`;
            } else if (this.isArcadeTheme()) {
              upBtn.replaceChildren(
                document.createTextNode('▲ '),
                this._makeCoinIcon(),
                document.createTextNode(` ${formatCompactGold(req.goldCost)}`)
              );
            } else {
              upBtn.textContent = `▲ 🪙${formatCompactGold(req.goldCost)}`;
            }
            upBtn.addEventListener('click', () => this.upgradeCommanderGear(item.id));
            acts.appendChild(upBtn);
          }

          card.append(iconSock, info, acts);
          frag.appendChild(card);
        }
        this.elCmdGearContent.replaceChildren(frag);
      }
    } else {
      // Set Catalog Tab: Shows all Sets, Drop Sources, Set Bonuses & 4 piece previews
      const frag = document.createDocumentFragment();
      for (const setDef of Object.values(COMMANDER_GEAR_SETS)) {
        const setCard = document.createElement('div');
        setCard.className = `cmd-set-card set-${setDef.id}`;

        const head = document.createElement('div');
        head.className = 'cmd-set-card-head';
        const titleWrap = document.createElement('div');
        const h4 = document.createElement('h4');
        h4.textContent = setDef.name;
        const src = document.createElement('span');
        src.className = 'cmd-set-source';
        src.textContent = `Kaynak: ${setDef.sourceLabel}`;
        titleWrap.append(h4, src);

        const eqCount = bonuses.setCounts?.[setDef.id] || 0;
        const countPill = document.createElement('span');
        countPill.className = `cmd-set-count${eqCount >= 2 ? ' is-active' : ''}`;
        countPill.textContent = `${eqCount} / 4 Takılı`;
        head.append(titleWrap, countPill);

        const piecesRow = document.createElement('div');
        piecesRow.className = 'cmd-set-pieces';
        const setItems = COMMANDER_GEAR_ITEMS.filter((g) => g.setId === setDef.id);
        for (const item of setItems) {
          const isOwned = Boolean(cmd.owned[item.id]);
          const isEq = cmd.equipped[item.slot] === item.id;
          const pBox = document.createElement('div');
          pBox.className = `cmd-set-piece${isOwned ? ' is-owned' : ' is-locked'}${isEq ? ' is-equipped' : ''}`;
          pBox.title = `${item.name}: ${formatGearStatSummary(item, 1)}`;
          pBox.appendChild(createArcadeGearSvg(item.slot, item.setId, 'cmd-set-piece-svg'));
          const pName = document.createElement('span');
          pName.textContent = COMMANDER_GEAR_SLOTS.find((s) => s.id === item.slot)?.label || item.slot;
          pBox.appendChild(pName);
          piecesRow.appendChild(pBox);
        }

        const bonusesList = document.createElement('div');
        bonusesList.className = 'cmd-set-bonuses';
        for (const b of setDef.bonuses) {
          const bLine = document.createElement('div');
          bLine.className = `cmd-set-bonus-line${eqCount >= b.count ? ' is-unlocked' : ''}`;
          bLine.textContent = `${eqCount >= b.count ? '✓ ' : '• '}${b.label}`;
          bonusesList.appendChild(bLine);
        }

        setCard.append(head, piecesRow, bonusesList);
        frag.appendChild(setCard);
      }

      const futureNote = document.createElement('div');
      futureNote.className = 'cmd-future-note';
      futureNote.textContent = 'Yakında: Yeni zorlu Boss ve Baskın modlarıyla Mitik Komutan setleri eklenecek!';
      frag.appendChild(futureNote);

      this.elCmdGearContent.replaceChildren(frag);
    }
  }

  upgradeCommanderRank() {
    const cmd = this._ensureCommanderState();
    const curRank = Math.max(0, Math.min(MAX_COMMANDER_RANK, cmd.rank || 0));
    if (curRank >= MAX_COMMANDER_RANK) return;
    const cost = getCommanderRankCost(curRank);
    if (this.state.gold < cost) return;

    this.state.gold -= cost;
    cmd.rank = curRank + 1;
    const nextInfo = getCommanderRankInfo(cmd.rank);
    sound.playMerge();
    this.showToast(`🎖️ Komutan terfi etti: ${nextInfo.title} (+%${nextInfo.armyDmgPct} Ordu Hasarı)!`);

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  toggleCommanderGear(itemId) {
    const cmd = this._ensureCommanderState();
    const item = COMMANDER_GEAR_BY_ID[itemId];
    if (!item || !cmd.owned[itemId]) return;

    if (cmd.equipped[item.slot] === itemId) {
      cmd.equipped[item.slot] = null;
      sound.playSwitch(false);
      this.showToast(`📤 ${item.name} çıkarıldı.`);
    } else {
      cmd.equipped[item.slot] = itemId;
      sound.playSwitch(true);
      this.showToast(`🎖️ ${item.name} kuşanıldı!`);
    }

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  upgradeCommanderGear(itemId) {
    const cmd = this._ensureCommanderState();
    const item = COMMANDER_GEAR_BY_ID[itemId];
    const owned = cmd.owned[itemId];
    if (!item || !owned) return;
    const req = getGearUpgradeRequirement(item, owned.level || 1);
    if (!req) return;
    if ((owned.copies || 0) < req.copies || this.state.gold < req.goldCost) return;

    owned.copies -= req.copies;
    this.state.gold -= req.goldCost;
    owned.level = req.nextLevel;
    sound.playMerge();
    this.showToast(`⬆️ ${item.name} Sv.${owned.level} oldu!`);

    this._cmdPrevKey = '';
    this.engine?.syncBarricadeStats(false);
    saveState(this.state);
    this.refreshAll();
  }

  _removeToastNode(node) {
    if (!node) return;
    if (node._hideTimer) clearTimeout(node._hideTimer);
    if (node._removeTimer) clearTimeout(node._removeTimer);
    node.remove();
  }

  showToast(message, options = {}) {
    if (!this.elToastContainer) return;
    const meta = parseToastMeta(message, options);

    if (meta.key) {
      const existingByKey = Array.from(this.elToastContainer.children)
        .filter((node) => node.dataset.toastKey === meta.key);
      for (const old of existingByKey) this._removeToastNode(old);
    } else {
      const existingSame = Array.from(this.elToastContainer.children)
        .filter((node) => node.dataset.rawMsg === meta.rawKey);
      for (const old of existingSame) this._removeToastNode(old);
    }

    while (this.elToastContainer.children.length >= 2) {
      this._removeToastNode(this.elToastContainer.firstElementChild);
    }

    const el = document.createElement('div');
    el.className = `toast toast--${meta.type}`;
    if (meta.key) el.dataset.toastKey = meta.key;
    el.dataset.rawMsg = meta.rawKey;

    const ico = document.createElement('span');
    ico.className = 'toast-ico';
    ico.setAttribute('aria-hidden', 'true');
    ico.innerHTML = buildToastIconSvg(meta.icon);
    el.appendChild(ico);

    const body = document.createElement('span');
    body.className = 'toast-body';
    if (meta.kicker) {
      const kickerEl = document.createElement('span');
      kickerEl.className = 'toast-kicker';
      kickerEl.textContent = meta.kicker;
      body.appendChild(kickerEl);
    }
    const textEl = document.createElement('span');
    textEl.className = 'toast-text';
    textEl.textContent = meta.text;
    body.appendChild(textEl);

    if (meta.sub) {
      const subEl = document.createElement('span');
      subEl.className = 'toast-sub';
      subEl.textContent = meta.sub;
      body.appendChild(subEl);
    }
    el.appendChild(body);

    if (meta.badge) {
      const badgeEl = document.createElement('span');
      badgeEl.className = 'toast-badge';
      badgeEl.textContent = meta.badge;
      el.appendChild(badgeEl);
    }

    this.elToastContainer.appendChild(el);
    el._hideTimer = setTimeout(() => {
      el.classList.add('is-leaving');
      el._removeTimer = setTimeout(() => this._removeToastNode(el), 220);
    }, meta.duration);
  }
}
