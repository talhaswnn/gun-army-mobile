import {
  BESTIARY_BY_ID,
  BESTIARY_ENTRIES,
  CAMPAIGN_REGIONS,
  CAMPAIGN_REGIONS_BY_ID,
  COMMANDER_GEAR_BY_ID,
  COMMANDER_GEAR_ITEMS,
  COMMANDER_GEAR_SETS,
  COMMANDER_GEAR_SLOTS,
  COMMANDER_RANKS,
  computeCommanderBonuses,
  CRATE_MULTI_UNLOCKS,
  ENEMY_TYPES,
  formatDuration,
  formatGearStatSummary,
  formatMissionRewardLabel,
  getActiveMissionState,
  getBossHuntCoreDropCount,
  getCommanderBarricadeShotDamage,
  getCommanderRankCost,
  getCommanderRankInfo,
  getCratePercentages,
  getCrateUpgradeStep,
  getCrateWeightsForLevel,
  getEquippedWeaponCount,
  getGearUpgradeRequirement,
  getMaxCrateMultiForLevel,
  getNextCrateMultiUnlock,
  getPowerReadinessState,
  getRecommendedWaveDps,
  getRegionProgressForWave,
  getSpecialAttachmentName,
  getSpecialCount,
  getSpecialCraftCost,
  getSummonedBossPreview,
  getUnclaimedBestiaryCount,
  getWeaponAttachmentState,
  getWeaponDps,
  getWeaponMilestoneMultiplier,
  getWeaponSalvageValue,
  getWeaponUpgradeRequirement,
  getWorkshopEffectSummary,
  getWorkshopUpgradeCost,
  MAX_COMMANDER_RANK,
  MAX_CRATE_LEVEL,
  MAX_GEAR_LEVEL,
  MAX_SPECIAL_RANK,
  MAX_WEAPON_LEVEL,
  MAX_WORKSHOP_LEVEL,
  ONBOARDING_MISSIONS,
  RARITIES,
  RARITY_ORDER,
  RARITY_UNLOCK_CRATE_LEVEL,
  rollWeaponByWeights,
  WEAPON_SHORT_LABELS,
  WEAPONS,
  WEAPONS_BY_ID,
  WORKSHOP_ATTACHMENTS,
  WORKSHOP_BY_ID,
} from './data.js?v=138';
import { sound } from './sound.js?v=136';
import {
  clearSave,
  createDefaultState,
  getSlotByWeaponId,
  getUnlockedWeaponCount,
  saveState,
} from './state.js?v=139';
import { getArcadeWeaponDataUrl } from './arcadeWeapons.js?v=132';
import {
  createArcadeAttachmentSvg,
  createArcadeBoltSvg,
  createArcadeBossIconSvg,
  createArcadeCrateEvoSvg,
  createArcadeGearSvg,
  createArcadeLockSvg,
  createArcadeRankEmblemSvg,
  createArcadeTimerSvg,
  getArcadeBoneDataUrl,
  getArcadeBossDataUrl,
  getArcadeCoinDataUrl,
  getArcadeCommanderPortraitUrl,
  getArcadeCoreDataUrl,
  getArcadeKeyDataUrl,
  getCrateVisualTier,
} from './arcadeUiArt.js?v=134';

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
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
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
    this._qwModKey = '';
    this._arsenalSpotlightTimer = null;
    this.selectedWorkshopWeaponId = 'pistol';
    this.workshopFilter = 'all';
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
    this._wsCardMap = new Map();
    this._commanderRowMap = new Map();
    this._crateOddsRows = null;
    this._crateMultiRowMap = new Map();
    this._missionHeroRefs = null;
    this._missionRowMap = new Map();
    this.previewBiomeId = null;
    this.combatStatsTab = 'live';
    this._lastStatsFlushTs = 0;

    this.elApp = document.getElementById('app');
    this.elGold = document.getElementById('hud-gold');
    this.elBones = document.getElementById('hud-bones');
    this.elKeys = document.getElementById('hud-keys');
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
    this.elChkSettingLowFx = document.getElementById('chk-setting-low-fx');
    this.elToastContainer = document.getElementById('toast-container');
    this.elBadgeArsenal = document.getElementById('badge-arsenal');
    this.elBadgeWorkshop = document.getElementById('badge-workshop');
    this.elBadgeDungeon = document.getElementById('badge-dungeon');
    this.elBadgeSkins = document.getElementById('badge-skins');

    // Top-right Arena Missions & Combat Stats floating buttons & modals
    this.elBtnWaveFarm = document.getElementById('btn-wave-farm');
    this.elFarmIcoRetreat = document.getElementById('farm-ico-retreat');
    this.elFarmIcoReturn = document.getElementById('farm-ico-return');
    this.elFarmBtnWave = document.getElementById('farm-btn-wave');
    this.elBadgeFarmLoop = document.getElementById('badge-farm-loop');
    this.elBtnOpenMissions = document.getElementById('btn-open-missions');
    this.elBadgeMissions = document.getElementById('badge-missions');
    this.elBtnOpenStats = document.getElementById('btn-open-stats');
    this.elStatsPowerDot = document.getElementById('stats-power-dot');
    this.elModalStatsWaveBadge = document.getElementById('modal-stats-wave-badge');
    this.elStatsCurDps = document.getElementById('stats-cur-dps');
    this.elStatsRecDps = document.getElementById('stats-rec-dps');
    this.elStatsReadinessFill = document.getElementById('stats-readiness-fill');
    this.elStatsReadinessPill = document.getElementById('stats-readiness-pill');
    this.elStatsArmyMeta = document.getElementById('stats-army-meta');
    this.elStatsTabSub = document.getElementById('stats-tab-sub');
    this.elStatsBreakdownList = document.getElementById('stats-breakdown-list');
    this.elStatsTabBtns = Array.from(document.querySelectorAll('[data-stats-tab]'));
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

    // Main Crate Station elements (Smithing Master style)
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
    this.elBtnCrateMulti = document.getElementById('btn-crate-multi');
    this.elBtnCrateAuto = document.getElementById('btn-crate-auto');
    this.elCrateAutoDot = document.getElementById('crate-auto-dot');
    this.elCrateAutoLabel = document.getElementById('crate-auto-label');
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
    this.elQwModPill = document.getElementById('qw-mod-pill');
    this.elQwCopyRow = document.getElementById('qw-copy-row');
    this.elQwCopyFill = document.getElementById('qw-copy-fill');
    this.elQwCopyText = document.getElementById('qw-copy-text');
    this.elQwMilestoneTag = document.getElementById('qw-milestone-tag');
    this.elQwLockedNote = document.getElementById('qw-locked-note');
    this.elBtnQwUpgrade = document.getElementById('btn-qw-upgrade');
    this.elBtnQwOpenArsenal = document.getElementById('btn-qw-open-arsenal');
    this.elBtnQwOpenWorkshop = document.getElementById('btn-qw-open-workshop');
    this.elWorkshopCoreBadge = document.getElementById('workshop-core-badge');
    this.elWorkshopCoreVal = document.getElementById('workshop-core-val');
    this.elWorkshopWeaponBar = document.getElementById('workshop-weapon-bar');
    this.elWorkshopSelectedHero = document.getElementById('workshop-selected-hero');
    this.elWorkshopFilterBtns = Array.from(document.querySelectorAll('#workshop-filter-bar .ws-filter-btn'));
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
    this.elDungeonKeyOwned = document.getElementById('dungeon-key-owned');
    this.elBtnSummonBoss = document.getElementById('btn-summon-boss');
    this.elBtnSummonBossText = document.getElementById('btn-summon-boss-text');
    this.elBtnResetSave = document.getElementById('btn-reset-save');
    this.elModalMultiCrateLv = document.getElementById('modal-multi-crate-lv');
    this.elCrateMultiList = document.getElementById('crate-multi-list');
    this.elModalMultiHint = document.getElementById('modal-multi-hint');
    this.elBtnMultiOpenCrateLv = document.getElementById('btn-multi-open-crate-lv');
    this.elModalAutoMultiBadge = document.getElementById('modal-auto-multi-badge');
    this.elCrateAutoRarityGrid = document.getElementById('crate-auto-rarity-grid');
    this.elModalAutoNote = document.getElementById('modal-auto-note');
    this.elBtnStartAutoCrate = document.getElementById('btn-start-auto-crate');
    this.elNavModalBtns = Array.from(document.querySelectorAll('.nav-btn[data-modal]'));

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
      if (this._wsCardMap.size === 0) this.renderWorkshop();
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
    this._benchCrateArtLv = 0;
    this._arsenalOrderKey = '';
    this._wsChipOrderKey = '';
    this._crateEvoKey = '';
    if (this._arsenalSummaryRefs) {
      this._arsenalSummaryRefs.prevKey = '';
    }
    for (const refs of this._arsenalCardMap.values()) refs.prevKey = '';
    for (const refs of this._wsChipMap.values()) refs.prevKey = '';
    if (this._wsHeroRefs) this._wsHeroRefs.prevKey = '';
    for (const refs of this._wsCardMap.values()) refs.prevKey = '';
    for (const refs of this._commanderRowMap.values()) refs.prevKey = '';
    if (this._crateOddsRows) {
      for (const refs of this._crateOddsRows) refs.prevKey = '';
    }
    for (const refs of this._crateMultiRowMap.values()) refs.prevKey = '';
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

    this.elChkSettingLowFx?.addEventListener('change', () => {
      const on = Boolean(this.elChkSettingLowFx.checked);
      this.state.lowFxMode = on;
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
    this.elBtnCrateMulti?.addEventListener('click', () => this.openModal('modal-crate-multi'));
    this.elBtnMultiOpenCrateLv?.addEventListener('click', () => this.openModal('modal-crate-level'));
    this.elBtnCrateAuto?.addEventListener('click', () => this.onAutoCrateBtnClick());
    this.elBtnStartAutoCrate?.addEventListener('click', () => this.startAutoCrate());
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
      if (slot?.weaponId) {
        this.selectedWorkshopWeaponId = slot.weaponId;
      }
      this.closeQuickWeaponCard(true);
      sound.playLatchClick();
      this.openModal('modal-workshop');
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

    this.elWorkshopFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.getAttribute('data-ws-filter') || 'all';
        if (this.workshopFilter === f) return;
        this.workshopFilter = f;
        this.renderWorkshop();
      });
    });

    this.elBtnSummonBoss?.addEventListener('click', () => {
      this.showToast('🔒 Boss Avı yenileniyor — yakında yepyeni bir modla açılacak!');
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
    const armyMult = bonuses.armyDmgMult * bonuses.armyFireRateMult;
    let rawTurretDps = 0;
    const weaponEntries = [];
    for (const slot of this.state.slots) {
      if (!slot.unlocked || slot.level < 1) continue;
      const def = WEAPONS_BY_ID[slot.weaponId];
      if (!def) continue;
      const rawDps = getWeaponDps(def, slot.level, this.state.workshop);
      rawTurretDps += rawDps;
      weaponEntries.push({
        id: def.id,
        def,
        level: slot.level,
        dps: Math.round(rawDps * armyMult),
      });
    }
    const scaledTurretDps = Math.round(rawTurretDps * armyMult);
    const cmdShot = getCommanderBarricadeShotDamage(this.state, bonuses);
    const cmdDps = Math.round(cmdShot * bonuses.cmdFireRate * bonuses.armyFireRateMult);
    return {
      totalDps: scaledTurretDps + cmdDps,
      scaledTurretDps,
      cmdDps,
      armyMult,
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
    const attState = isUnlocked ? getWeaponAttachmentState(this.state.workshop, def.id) : null;
    const attDef = attState ? WORKSHOP_BY_ID[attState.id] : null;
    const wsLv = attDef ? (this.state.workshop?.levels?.[attDef.id] || 0) : 0;
    const specRank = attState ? (attState.specialRank || 0) : 0;
    const copies = isUnlocked ? (slot.copies || 0) : 0;
    const req = isUnlocked ? getWeaponUpgradeRequirement(def, slot.level) : null;
    const hasCopies = Boolean(req && copies >= req.copies);
    const canUpgrade = Boolean(req && hasCopies && this.state.gold >= req.goldCost);
    const isMilestoneNext = Boolean(req?.isMilestoneNext);
    const shownDps = isUnlocked ? getWeaponDps(def, slot.level, this.state.workshop) : 0;
    const nextDps = req ? getWeaponDps(def, slot.level + 1, this.state.workshop) : shownDps;
    const dpsGain = Math.max(0, nextDps - shownDps);

    const key = [
      slot.index,
      def.id,
      isUnlocked ? slot.level : 0,
      copies,
      canUpgrade ? 2 : hasCopies ? 1 : 0,
      req ? req.goldCost : 0,
      isMilestoneNext ? 1 : 0,
      arcadeThemeNow ? 1 : 0,
      attDef ? attDef.id : '',
      wsLv,
      specRank,
      shownDps,
      dpsGain,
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

    this.elQwStatsRow?.classList.remove('hidden');
    this.elQwLockedNote?.classList.add('hidden');
    this.elBtnQwOpenWorkshop?.classList.remove('hidden');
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

    if (this.elQwModPill) {
      this.elQwModPill.classList.remove('hidden');
      const nextModKey = attDef
        ? `${attDef.id}|${attState.isSpecial ? specRank : 0}|${arcadeThemeNow ? 1 : 0}`
        : 'none';
      if (this._qwModKey !== nextModKey) {
        this._qwModKey = nextModKey;
        if (attDef) {
          this.elQwModPill.classList.remove('is-none');
          this.elQwModPill.classList.toggle('is-special', Boolean(attState.isSpecial));
          this.elQwModPill.style.setProperty('--mod-color', attDef.color);
          const label = attState.isSpecial
            ? `${getSpecialAttachmentName(def.id, attDef.id)} ★${attState.specialRank}`
            : attDef.name;
          this.elQwModPill.replaceChildren(
            this.createAttachmentSvg(attDef.id, 'qw-mod-svg'),
            document.createTextNode(label)
          );
        } else {
          this.elQwModPill.classList.add('is-none');
          this.elQwModPill.classList.remove('is-special');
          this.elQwModPill.style.removeProperty('--mod-color');
          this.elQwModPill.textContent = 'Mod Yok';
        }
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
    if (this.activeModalId === 'modal-combat-stats' && (force || nowTs - this._lastStatsFlushTs >= 220)) {
      this._lastStatsFlushTs = nowTs;
      this.renderCombatStatsModal();
    }
  }

  openModal(modalId) {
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
    if (modalId === 'modal-dungeon') this.refreshDungeonModal();
    if (modalId === 'modal-crate-level') this.renderCrateLevelModal();
    if (modalId === 'modal-crate-multi') this.renderCrateMultiModal();
    if (modalId === 'modal-crate-auto') this.renderCrateAutoModal();
    if (modalId === 'modal-combat-stats') this.renderCombatStatsModal();
    if (modalId === 'modal-bestiary') this.renderBestiaryModal();
    if (modalId === 'modal-missions') this.renderMissionsModal();
    if (modalId === 'modal-settings') this.renderSettingsModal();
  }

  closeModal(clearSlot = true) {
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
    if (this.activeModalId === 'modal-crate-multi') this.renderCrateMultiModal();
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
    if (this.elChkSettingShake) {
      this.elChkSettingShake.checked = this.state.screenShakeEnabled !== false;
    }
    if (this.elChkSettingLowFx) {
      this.elChkSettingLowFx.checked = Boolean(this.state.lowFxMode);
    }
  }

  refreshHud() {
    this._setText(this.elGold, 'gold', this.state.gold.toLocaleString('tr-TR'));
    this._setText(this.elBones, 'bones', String(this.state.bones || 0));
    this._setText(this.elKeys, 'keys', String(this.state.keys));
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
      const equippedCount = getEquippedWeaponCount(this.state.workshop, this.state.slots);
      this._setText(this.elBadgeWorkshop, 'badgeWorkshop', `${equippedCount}/${unlockedCount}`);
      const hasEq = equippedCount > 0;
      if (this._hudCache.badgeWorkshopEq !== hasEq) {
        this._hudCache.badgeWorkshopEq = hasEq;
        this.elBadgeWorkshop.classList.toggle('has-equipped', hasEq);
      }
      const canUnlockWorkshop = WORKSHOP_ATTACHMENTS.some(
        (att) =>
          (this.state.workshop?.levels?.[att.id] || 0) === 0 &&
          (this.state.bossCores || 0) >= att.unlockCoreCost &&
          this.state.gold >= att.baseCost
      );
      if (this._hudCache.badgeWorkshopAct !== canUnlockWorkshop) {
        this._hudCache.badgeWorkshopAct = canUnlockWorkshop;
        this.elBadgeWorkshop.classList.toggle('is-actionable', canUnlockWorkshop);
      }
    }

    if (this.elBadgeDungeon) {
      if (!this._hudCache.badgeDungeonSoon) {
        this._hudCache.badgeDungeonSoon = true;
        this.elBadgeDungeon.classList.remove('hidden');
        this.elBadgeDungeon.classList.add('is-soon');
      }
      this._setText(this.elBadgeDungeon, 'badgeDungeonTxt', 'YAKINDA');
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
    const hidden = maxWave <= 1;
    const disabled = Boolean(this.engine.isSummonedBoss);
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
    if (reward.keys) entries.push({ txt: `+${reward.keys}`, src: getArcadeKeyDataUrl() });
    if (reward.bossCores) entries.push({ txt: `+${reward.bossCores}`, src: getArcadeCoreDataUrl() });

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

  renderMissionsModal() {
    if (!this.elMissionsActiveCard || !this.elMissionsList) return;
    const mIndex = Math.max(0, Math.floor(this.state.mission?.index || 0));
    const m = getActiveMissionState(this.state);

    if (this.elModalMissionsProgress) {
      this.elModalMissionsProgress.textContent = mIndex < ONBOARDING_MISSIONS.length
        ? `${mIndex} / ${ONBOARDING_MISSIONS.length}`
        : `★ Kontrat #${m.number - ONBOARDING_MISSIONS.length}`;
    }

    if (!this._missionHeroRefs) {
      const top = document.createElement('div');
      top.className = 'mission-hero-top';
      const tag = document.createElement('span');
      tag.className = 'mission-hero-tag';
      const reward = document.createElement('span');
      reward.className = 'mission-hero-reward';
      top.append(tag, reward);

      const title = document.createElement('h3');
      title.className = 'mission-hero-title';

      const progWrap = document.createElement('div');
      progWrap.className = 'mission-hero-prog-row';
      const track = document.createElement('div');
      track.className = 'mission-hero-bar';
      const fill = document.createElement('div');
      fill.className = 'mission-hero-fill';
      track.appendChild(fill);
      const progTxt = document.createElement('span');
      progTxt.className = 'mission-hero-prog-txt';
      progWrap.append(track, progTxt);

      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'mission-hero-cta';
      cta.addEventListener('click', () => this.handleMissionAction());

      this.elMissionsActiveCard.replaceChildren(top, title, progWrap, cta);
      this._missionHeroRefs = { tag, reward, title, fill, progTxt, cta, prevKey: '' };
    }

    const hRefs = this._missionHeroRefs;
    const heroKey = `${m.number}|${m.id}|${m.current}|${m.target}|${m.done ? 1 : 0}|${m.rewardLabel}`;
    if (hRefs.prevKey !== heroKey) {
      hRefs.prevKey = heroKey;
      const pct = Math.max(0, Math.min(100, Math.round((m.current / Math.max(1, m.target)) * 100)));
      this.elMissionsActiveCard.classList.toggle('is-claimable', m.done);
      hRefs.tag.textContent = m.isRepeatable ? `KONTRAT #${m.number - ONBOARDING_MISSIONS.length}` : `GÖREV #${m.number}`;
      this._fillMissionRewardEl(hRefs.reward, m.reward);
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
        this._missionRowMap.set(def.id, { row, statePill, prevKey: '' });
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
      refs.statePill.textContent = status === 'done'
        ? '✓ Alındı'
        : status === 'ready'
          ? 'HAZIR!'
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
      if (r.keys) this.state.keys = (this.state.keys || 0) + r.keys;
      if (r.bossCores) this.state.bossCores = (this.state.bossCores || 0) + r.bossCores;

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
        kicker = isSummonedBoss ? 'BOSS AVI' : waveKicker;
        main = `${remaining} KALAN`;
        sub = '';
        ariaLabel = `${kicker} devam ediyor, ${remaining} düşman kaldı`;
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
        this.state.crateLevel = Math.min(MAX_CRATE_LEVEL, oldLv + 1);
        const newMax = getMaxCrateMultiForLevel(this.state.crateLevel);
        saveState(this.state);
        sound.playMerge();
        const multiSuffix = newMax > prevMax ? ` • Yeni: ×${newMax} Çoklu Kasa!` : '';
        this.showToast(`🎉 Cephane Seviye ${this.state.crateLevel} tamamlandı!${multiSuffix}`);
        this.refreshAll();
        return;
      }

      const totalMs = Math.max(1000, this.state.crateUpgradeDuration || remainingMs);
      const pct = Math.max(0, Math.min(100, ((totalMs - remainingMs) / totalMs) * 100));
      const remSec = remainingMs / 1000;
      const shortTime = formatDuration(remSec);
      const compactTime = formatCompactClock(remSec);

      this._setWidth(this.elCrateTimerFill, 'crateTimerW', `${pct.toFixed(1)}%`);
      this._setText(this.elCrateLvStatus, 'crateLvStatus', shortTime);

      if (this.activeModalId === 'modal-crate-level') {
        this._setText(this.elModalCrateLiveClock, 'modalCrateLiveClock', compactTime);
        this._setWidth(this.elModalCrateProgFill, 'modalCrateProgW', `${pct.toFixed(1)}%`);
        this._setText(this.elModalCrateProgText, 'modalCrateProgTxt', `%${Math.round(pct)}`);
        this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', `GELİŞTİRİLİYOR • ${compactTime}`);
      }
    }

    if (!this.engine.waveActive && (this.state.autoWave || this.engine.restartDelay > 0)) {
      this.refreshWaveControls();
    }
  }

  refreshBench() {
    const showRoll = Boolean(this.pendingRoll);
    if (this._hudCache.showRoll !== showRoll) {
      this._hudCache.showRoll = showRoll;
      this.elBenchDefault.classList.toggle('hidden', showRoll);
      this.elRollCard.classList.toggle('hidden', !showRoll);
    }

    if (showRoll) return;

    const lv = this.state.crateLevel || 1;
    const visualLv = this.previewCrateLv || lv;
    if (this.elBenchArmoryStage && this._benchCrateArtLv !== visualLv) {
      this._benchCrateArtLv = visualLv;
      this.elBenchArmoryStage.replaceChildren(
        createArcadeCrateEvoSvg(visualLv, 'armory-svg ico-arcade bench-crate-evo-svg')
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

    if (isUpgrading) {
      this.tickCrateTimer();
    } else if (isMaxLv || !step) {
      this._setText(this.elCrateLvStatus, 'crateLvStatus', `Sv. ${lv}`);
    } else {
      this._setText(this.elCrateLvStatus, 'crateLvStatus', `Sv. ${lv}`);
    }

    const bones = this.state.bones || 0;
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const nextUnlock = getNextCrateMultiUnlock(lv);
    const multi = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));
    this.state.crateMulti = multi;
    const effectiveMulti = multi > 1 && bones > 1 ? Math.min(multi, bones) : 1;
    const disabled = this.isOpeningCrate || bones < 1;

    if (this.elBtnCrateMulti) {
      const multiKey = `${multi}|${maxMulti}|${effectiveMulti}`;
      if (this._hudCache.crateMultiKey !== multiKey) {
        this._hudCache.crateMultiKey = multiKey;
        this.elBtnCrateMulti.innerHTML = `<span class="multi-val">×${multi}</span><span class="multi-caret" aria-hidden="true">▾</span>`;
        this.elBtnCrateMulti.classList.toggle('is-active', multi > 1);
        this.elBtnCrateMulti.classList.remove('is-locked-multi');
        this.elBtnCrateMulti.setAttribute('aria-pressed', String(multi > 1));
        const hintTitle = nextUnlock
          ? `Seçili: ×${multi} • Maks. ×${maxMulti} (×${nextUnlock.multi} için Cephane Sv. ${nextUnlock.reqLevel})`
          : `Seçili: ×${multi} • Maks. ×${maxMulti} (Cephane Sv. ${lv})`;
        this.elBtnCrateMulti.title = hintTitle;
        this.elBtnCrateMulti.setAttribute('aria-label', `Kasa açma sayısı seç: ×${multi}`);
      }
    }

    if (this.elBtnCrateAuto) {
      const stopRar = this.state.autoStopRarity || 'epic';
      const stopColor = RARITIES[stopRar]?.color || '#a855f7';
      const stopLabel = RARITIES[stopRar]?.label || 'Epik';
      if (this._hudCache.autoCrateActive !== this.autoCrateActive) {
        this._hudCache.autoCrateActive = this.autoCrateActive;
        this.elBtnCrateAuto.classList.toggle('is-active', this.autoCrateActive);
        this.elBtnCrateAuto.setAttribute('aria-pressed', String(this.autoCrateActive));
        if (this.elCrateAutoLabel) {
          this.elCrateAutoLabel.textContent = this.autoCrateActive ? 'DUR' : 'OTO';
        }
      }
      if (this._hudCache.autoStopColor !== stopColor) {
        this._hudCache.autoStopColor = stopColor;
        this.elCrateAutoDot?.style.setProperty('--auto-stop-color', stopColor);
      }
      if (this._hudCache.autoBtnLabel !== `${this.autoCrateActive}|${stopLabel}`) {
        this._hudCache.autoBtnLabel = `${this.autoCrateActive}|${stopLabel}`;
        this.elBtnCrateAuto.setAttribute(
          'aria-label',
          this.autoCrateActive
            ? 'Oto-Kasayı Durdur'
            : `Oto-Kasa ayarları (Durdurma: ${stopLabel}+)`
        );
      }
    }

    if (this._hudCache.isOpeningCrate !== this.isOpeningCrate) {
      this._hudCache.isOpeningCrate = this.isOpeningCrate;
      this.elBtnMainCrate.classList.toggle('is-opening', this.isOpeningCrate);
    }
    const countLabel = bones.toLocaleString('tr-TR');
    if (this._hudCache.benchBonesLabel !== countLabel) {
      this._hudCache.benchBonesLabel = countLabel;
      this.elMainCrateCount.textContent = countLabel;
      this.elBtnMainCrate.setAttribute('aria-label', `Silah Sandığı Aç (${bones} kemik, ×${effectiveMulti})`);
    }
    if (this._hudCache.benchBtnDisabled !== disabled) {
      this._hudCache.benchBtnDisabled = disabled;
      this.elBtnMainCrate.disabled = disabled;
    }
  }

  renderCrateMultiModal() {
    if (!this.elCrateMultiList) return;
    const lv = this.state.crateLevel || 1;
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const nextUnlock = getNextCrateMultiUnlock(lv);
    const selectedMulti = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));

    if (this.elModalMultiCrateLv) {
      this.elModalMultiCrateLv.textContent = `Sv. ${lv}`;
    }

    if (this._crateMultiRowMap.size === 0) {
      const frag = document.createDocumentFragment();
      for (const tier of CRATE_MULTI_UNLOCKS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'multi-option-btn';
        btn.setAttribute('data-multi', String(tier.multi));

        const val = document.createElement('span');
        val.className = 'multi-opt-val';
        val.textContent = `×${tier.multi}`;

        const sub = document.createElement('span');
        sub.className = 'multi-opt-sub';

        btn.append(val, sub);
        btn.addEventListener('click', () => this.selectCrateMulti(tier.multi));
        frag.appendChild(btn);
        this._crateMultiRowMap.set(tier.multi, { btn, sub, prevKey: '' });
      }
      this.elCrateMultiList.replaceChildren(frag);
    }

    for (const tier of CRATE_MULTI_UNLOCKS) {
      const refs = this._crateMultiRowMap.get(tier.multi);
      if (!refs) continue;
      const unlocked = lv >= tier.reqLevel;
      const isSelected = unlocked && selectedMulti === tier.multi;
      const isArcade = this.isArcadeTheme();
      const prevKey = `${unlocked ? 1 : 0}|${isSelected ? 1 : 0}|${tier.reqLevel}|${isArcade ? 1 : 0}`;
      if (refs.prevKey === prevKey) continue;
      refs.prevKey = prevKey;

      refs.btn.disabled = !unlocked;
      refs.btn.classList.toggle('is-selected', isSelected);
      refs.btn.classList.toggle('is-locked', !unlocked);
      refs.btn.setAttribute('aria-pressed', String(isSelected));
      if (!unlocked) {
        if (isArcade) {
          refs.sub.replaceChildren(createArcadeLockSvg(), document.createTextNode(` Sv.${tier.reqLevel}`));
        } else {
          refs.sub.textContent = `🔒 Sv.${tier.reqLevel}`;
        }
      } else {
        refs.sub.textContent = isSelected ? '✓ Seçili' : 'Seç';
      }
    }

    if (this.elModalMultiHint) {
      this.elModalMultiHint.textContent = nextUnlock
        ? `×${nextUnlock.multi} → Sv.${nextUnlock.reqLevel}`
        : '★ Maks. ×5';
    }
    if (this.elBtnMultiOpenCrateLv) {
      this.elBtnMultiOpenCrateLv.classList.toggle('hidden', maxMulti >= 5);
    }
  }

  selectCrateMulti(multi) {
    const lv = this.state.crateLevel || 1;
    const maxMulti = getMaxCrateMultiForLevel(lv);
    if (multi > maxMulti) return;

    this.state.crateMulti = Math.max(1, Math.min(maxMulti, Math.floor(multi)));
    saveState(this.state);
    sound.playSwitch(this.state.crateMulti > 1);
    this.closeModal();
    this.showToast(
      this.state.crateMulti > 1
        ? `📦 Kasa Açılışı: ×${this.state.crateMulti}`
        : '📦 Kasa Açılışı: Tekli (×1)'
    );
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
    if (this.elStatsReadinessFill) {
      const fillPct = Math.max(6, Math.min(100, Math.round((readiness.ratio / 1.5) * 100)));
      this.elStatsReadinessFill.style.width = `${fillPct}%`;
      this.elStatsReadinessFill.className = `stats-readiness-fill is-${readiness.tier}`;
    }
    if (this.elStatsReadinessPill) {
      const icon = readiness.tier === 'good' ? '✓' : readiness.tier === 'warn' ? '▲' : '⚠';
      this.elStatsReadinessPill.textContent = `${icon} ${readiness.label} • %${readiness.pct}`;
      this.elStatsReadinessPill.className = `stats-readiness-pill is-${readiness.tier}`;
    }
    if (this.elStatsArmyMeta) {
      this.elStatsArmyMeta.textContent = `Silahlar: ${fmtVal(stats.scaledTurretDps)} • Komutan: ${fmtVal(stats.cmdDps)} • Ordu ×${stats.armyMult.toFixed(2)}`;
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
      if (this.elStatsTabSub) {
        this.elStatsTabSub.textContent = activeLive
          ? `Dalga ${sourceStats.wave} • Canlı (${fmtVal(sourceStats.total)})`
          : sourceStats
            ? `Dalga ${sourceStats.wave} • Son Dalga (${fmtVal(sourceStats.total)})`
            : 'Dalga Başlayınca Dolar';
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
      if (this.elStatsTabSub) {
        this.elStatsTabSub.textContent = `Anlık Ordu DPS (${fmtVal(stats.totalDps)})`;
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
    const maxVal = rows[0]?.value || 1;

    if (rows.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'stats-empty';
      empty.textContent = 'Henüz canlı hasar kaydı yok. Dalgayı başlattığında silahların ve Komutanın vurduğu net hasar burada sıralanacak.';
      this.elStatsBreakdownList.replaceChildren(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    const unitSuffix = this.combatStatsTab === 'dps' ? ' DPS' : '';
    for (const r of rows) {
      const rowEl = document.createElement('div');
      rowEl.className = 'stats-row';
      rowEl.style.setProperty('--rar-color', r.color);

      const iconWrap = document.createElement('div');
      iconWrap.className = 'stats-row-icon';
      const img = document.createElement('img');
      img.alt = r.name;
      if (r.isCommander) {
        img.src = isArcade
          ? getArcadeCommanderPortraitUrl(r.bonuses?.helmetSetId, r.bonuses?.armorSetId)
          : './assets/units/commander.png?v=67';
      } else {
        img.src = this.getWeaponUiSrc(r.def);
      }
      iconWrap.appendChild(img);

      const mid = document.createElement('div');
      mid.className = 'stats-row-mid';
      const top = document.createElement('div');
      top.className = 'stats-row-top';
      const nameEl = document.createElement('span');
      nameEl.className = 'stats-row-name';
      nameEl.textContent = r.name;
      const lvEl = document.createElement('span');
      lvEl.className = 'stats-row-lv';
      lvEl.textContent = r.lvText;
      top.append(nameEl, lvEl);

      const track = document.createElement('div');
      track.className = 'stats-row-bar-track';
      const fill = document.createElement('div');
      fill.className = 'stats-row-bar-fill';
      fill.style.width = `${Math.max(4, Math.round((r.value / maxVal) * 100))}%`;
      track.appendChild(fill);
      mid.append(top, track);

      const vals = document.createElement('div');
      vals.className = 'stats-row-vals';
      const dmgEl = document.createElement('span');
      dmgEl.className = 'stats-row-dmg';
      dmgEl.textContent = `${fmtVal(r.value)}${unitSuffix}`;
      const pctEl = document.createElement('span');
      pctEl.className = 'stats-row-pct';
      const sharePct = (r.value / totalVal) * 100;
      pctEl.textContent = `%${sharePct >= 10 ? sharePct.toFixed(1) : sharePct.toFixed(1)}`;
      vals.append(dmgEl, pctEl);

      rowEl.append(iconWrap, mid, vals);
      frag.appendChild(rowEl);
    }
    this.elStatsBreakdownList.replaceChildren(frag);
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
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const activeMulti = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));
    let selectedRar = this.state.autoStopRarity || 'epic';
    if (!RARITY_ORDER.slice(1).includes(selectedRar)) {
      selectedRar = 'epic';
    }
    if (lv < (RARITY_UNLOCK_CRATE_LEVEL[selectedRar] || 1)) {
      selectedRar = 'epic';
    }

    if (this.elModalAutoMultiBadge) {
      this.elModalAutoMultiBadge.textContent = `×${activeMulti}`;
    }
    if (this.elModalAutoNote) {
      this.elModalAutoNote.textContent = `Kopyaları otomatik toplar • Sadece yeni silahta durur (×${activeMulti})`;
    }

    const frag = document.createDocumentFragment();
    for (const rId of RARITY_ORDER.slice(1)) {
      const rar = RARITIES[rId];
      const reqLv = RARITY_UNLOCK_CRATE_LEVEL[rId] || 1;
      const locked = lv < reqLv;
      const isSelected = selectedRar === rId && !locked;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `auto-rarity-btn${isSelected ? ' is-selected' : ''}${locked ? ' is-locked' : ''}`;
      btn.style.setProperty('--rar-color', rar.color);
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(isSelected));
      btn.disabled = locked;

      const lbl = document.createElement('span');
      lbl.className = 'auto-rarity-lbl';
      lbl.textContent = `${rar.label}+`;

      const stateEl = document.createElement('span');
      stateEl.className = 'auto-rarity-state';
      if (locked) {
        const lockIco = this.isArcadeTheme()
          ? createArcadeLockSvg('crate-multi-lock-ico')
          : createCrateChipSvg('lock');
        stateEl.append(lockIco, document.createTextNode(`Sv.${reqLv}`));
      } else if (isSelected) {
        stateEl.textContent = '✓';
      }

      btn.append(lbl, stateEl);
      if (!locked) {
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

    if (this.elBtnStartAutoCrate) {
      const bones = this.state.bones || 0;
      this.elBtnStartAutoCrate.disabled = bones < 1;
      this.elBtnStartAutoCrate.textContent = bones < 1 ? '🦴 KEMİK GEREKLİ' : 'OTO-KASA BAŞLAT';
    }
  }

  startAutoCrate() {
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
    const lv = this.state.crateLevel || 1;
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const activeMulti = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));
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
      const bones = this.state.bones || 0;
      if (bones < 1) {
        this.stopAutoCrate(true, '🦴 Kemikler bitti — Oto-Kasa durduruldu.');
        return;
      }

      const lv = this.state.crateLevel || 1;
      const maxMulti = getMaxCrateMultiForLevel(lv);
      const wantMulti = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));
      const openCount = Math.min(wantMulti, bones);
      const weights = getCrateWeightsForLevel(lv);
      const stopRarity = this.state.autoStopRarity || 'epic';
      const stopIdx = Math.max(0, RARITY_ORDER.indexOf(stopRarity));

      this.state.bones -= openCount;
      this.state.crateOpens = (this.state.crateOpens || 0) + openCount;

      const drops = Array.from({ length: openCount }, () => rollWeaponByWeights(weights));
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
            stopSlot.copies = (stopSlot.copies || 0) + 1;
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
        for (const rolled of drops) {
          const outcome = this.applyCrateDropQuiet(rolled);
          if (outcome === 'max_salvage') {
            hasMaxSalvage = true;
          }
          if (bestNotifyDrop && rolled.id === bestNotifyDrop.id) {
            bestNotifyOutcome = outcome;
          }
        }
        if (hasMaxSalvage) {
          this.spawnCaseSparks('#fbbf24');
        }
        if (bestNotifyDrop) {
          const rar = RARITIES[bestNotifyDrop.rarity];
          const suffix = notifyCount > 1
            ? `(+${notifyCount} nadir)`
            : (bestNotifyOutcome === 'max_salvage' ? '(Altın)' : '(+1 Kopya)');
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

  applyCrateDropQuiet(rolled) {
    const slot = getSlotByWeaponId(this.state, rolled.id);
    const rar = RARITIES[rolled.rarity];
    if (!slot || !slot.unlocked || slot.level < 1) {
      if (slot) {
        slot.unlocked = true;
        slot.level = 1;
        slot.copies = 0;
        this.engine.sendCommanderToSlot(slot.index, rar.color);
      }
      return 'unlock';
    }
    if (slot.level < MAX_WEAPON_LEVEL) {
      slot.copies = (slot.copies || 0) + 1;
      return 'copy';
    }
    const bonusSalvage = getWeaponSalvageValue(rolled, slot.level) * 2;
    this.state.gold += bonusSalvage;
    this.shaveCrateTimer(5000);
    return 'max_salvage';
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
          createArcadeCrateEvoSvg(lv, 'crate-hero-svg crate-svg-cur')
        );
      }
      if (this.elModalCrateNextArt) {
        this.elModalCrateNextArt.replaceChildren(
          createArcadeCrateEvoSvg(nextLv, 'crate-hero-svg crate-svg-next')
        );
      }
    }
    this.elModalCrateCurLv.textContent = `SV. ${lv}`;
    if (this.elModalCrateCurMulti) {
      this.elModalCrateCurMulti.textContent = `×${curMax}`;
    }
    this.elModalCrateNextLv.textContent = isMaxLv ? '★ MAX SEVİYE' : `SV. ${lv + 1}`;
    if (this.elModalCratePerkBadge) {
      const unlocksMulti = !isMaxLv && nextMax > curMax;
      this.elModalCratePerkBadge.classList.toggle('is-unlock', unlocksMulti);
      if (unlocksMulti) {
        const num = document.createElement('strong');
        num.textContent = `×${nextMax}`;
        const sub = document.createElement('span');
        sub.textContent = 'AÇILIR!';
        this.elModalCratePerkBadge.replaceChildren(num, sub);
      } else {
        this.elModalCratePerkBadge.textContent = `×${nextMax}`;
      }
    }

    const curPct = getCratePercentages(lv);
    const nextPct = isMaxLv ? curPct : getCratePercentages(lv + 1);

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
        head.textContent = rar.label;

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
        this._crateOddsRows.push({ rId, tile, pctEl, deltaEl, lockWrap, prevKey: '' });
      }
      this.elCrateOddsTable.replaceChildren(frag);
    }

    for (const refs of this._crateOddsRows) {
      const curVal = curPct[refs.rId] || 0;
      const nextVal = nextPct[refs.rId] || 0;
      const isLockedBoth = curVal === 0 && nextVal === 0;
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
      const key = `${isLockedBoth ? 1 : 0}|${pctText}|${deltaMode}|${diff.toFixed(1)}|${isArcade ? 1 : 0}`;
      if (refs.prevKey === key) continue;
      refs.prevKey = key;

      refs.tile.classList.toggle('is-locked', isLockedBoth);
      refs.tile.classList.toggle('is-unlocking', deltaMode === 'new');
      refs.lockWrap.classList.toggle('hidden', !isLockedBoth);
      refs.pctEl.classList.toggle('hidden', isLockedBoth);
      refs.deltaEl.classList.toggle('hidden', isLockedBoth);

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
        tip.textContent = '-15sn Dalga • -5sn Parçala';
        this.elModalCrateCostBadge.replaceChildren(tip);
      }
      this.elBtnUpgradeCrate.disabled = true;
      this.tickCrateTimer();
    } else if (isMaxLv || !step) {
      this.elCrateSocketsRow?.classList.add('hidden');
      this.elBtnUpgradeCrate.disabled = true;
      this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', '★ MAKSİMUM SEVİYE');
    } else {
      this.elCrateSocketsRow?.classList.remove('hidden');
      this.elModalCrateReqValues?.classList.remove('hidden');
      this.elModalCrateUpgProgress?.classList.add('hidden');

      const unlockedWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
      const waveOk = unlockedWave >= step.reqWave;
      const goldOk = this.state.gold >= step.goldCost;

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

      if (this.elModalCrateCostKicker) this.elModalCrateCostKicker.textContent = 'YÜKSELTME BEDELİ';
      if (this.elModalCrateCostBadge) {
        if (isArcade) {
          const coinImg = this._makeCoinIcon();
          coinImg.className = 'crate-cost-coin';
          this.elModalCrateCostBadge.replaceChildren(
            coinImg,
            document.createTextNode(` ${step.goldCost.toLocaleString('tr-TR')}`)
          );
        } else {
          this.elModalCrateCostBadge.textContent = `🪙 ${step.goldCost.toLocaleString('tr-TR')}`;
        }
      }

      this.elBtnUpgradeCrate.disabled = !(waveOk && goldOk);
      const btnText = !waveOk
        ? `DALGA ${step.reqWave} GEREKLİ`
        : !goldOk
          ? 'YETERSİZ ALTIN'
          : `CEPHANEYİ SV. ${lv + 1} YAP`;
      this._setText(this.elBtnUpgradeCrate, 'btnUpgradeCrateTxt', btnText);
    }
  }

  upgradeCrateLevel() {
    const lv = this.state.crateLevel || 1;
    const step = getCrateUpgradeStep(lv);
    if (lv >= MAX_CRATE_LEVEL || !step) return;
    if ((this.state.crateUpgradeEndsAt || 0) > Date.now()) return;
    const unlockedWave = Math.max(this.state.wave || 1, this.state.maxWave || 1);
    if (unlockedWave < step.reqWave) {
      this.showToast(`🔒 Cephane Sv.${lv + 1} için önce Dalga ${step.reqWave}'e ulaş!`);
      return;
    }
    if (this.state.gold < step.goldCost) return;

    this.state.gold -= step.goldCost;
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
    const maxMulti = getMaxCrateMultiForLevel(lv);
    const selectedMulti = Math.max(1, Math.min(maxMulti, this.state.crateMulti || 1));

    if (selectedMulti > 1 && (this.state.bones || 0) > 1) {
      this.rollMultiCrate(Math.min(selectedMulti, this.state.bones));
      return;
    }

    this.state.bones -= 1;
    this.state.crateOpens = (this.state.crateOpens || 0) + 1;

    const weights = getCrateWeightsForLevel(lv);
    const rolled = rollWeaponByWeights(weights);
    this.playCrateReveal(rolled, () => this.showRolledWeaponCard(rolled));
  }

  rollMultiCrate(count) {
    const lv = this.state.crateLevel || 1;
    const weights = getCrateWeightsForLevel(lv);
    this.state.bones -= count;
    this.state.crateOpens = (this.state.crateOpens || 0) + count;

    const drops = [];
    let bestRolled = null;
    let bestIdx = -1;
    for (let i = 0; i < count; i++) {
      const rolled = rollWeaponByWeights(weights);
      drops.push(rolled);
      const rIdx = Math.max(0, RARITY_ORDER.indexOf(rolled.rarity));
      if (rIdx >= bestIdx) {
        bestIdx = rIdx;
        bestRolled = rolled;
      }
    }

    const rar = RARITIES[bestRolled.rarity];
    const hasNew = drops.some((d) => {
      const s = getSlotByWeaponId(this.state, d.id);
      return !(s && s.unlocked && s.level >= 1);
    });
    const isSpecial = hasNew || bestIdx >= 3;
    const multiLatchDelay = isSpecial ? 260 : 200;
    const multiRevealDelay = isSpecial ? 1140 : 760;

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
      this.elCaseRevealGun.src = `./assets/weapons/${bestRolled.spriteId || bestRolled.id}.png`;
      const isArcade = this.state?.theme === 'arcade';
      const baseGlow = isArcade ? 'drop-shadow(0 2px 0 #14171c)' : `drop-shadow(0 0 8px ${rar.color})`;
      this.elCaseRevealGun.style.filter = bestRolled.tintFilter ? `${bestRolled.tintFilter} ${baseGlow}` : baseGlow;
    }
    if (this.elCaseRevealTag) {
      const shortName = WEAPON_SHORT_LABELS[bestRolled.id] || bestRolled.name;
      this.elCaseRevealTag.textContent = hasNew ? `YENİ! ×${count}` : `×${count} ${shortName}`;
      this.elCaseRevealTag.classList.toggle('is-new', hasNew);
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
      sound.playCrateOpen(bestRolled.rarity);
    }, multiLatchDelay);

    const tReveal = setTimeout(() => {
      this.resetCrateAnimation();
      const unlocks = [];
      const copyCounts = new Map();
      let maxGoldCount = 0;
      for (const rolled of drops) {
        const res = this.applyCrateDropQuiet(rolled);
        if (res === 'unlock') unlocks.push(rolled.name);
        else if (res === 'copy') copyCounts.set(rolled.id, (copyCounts.get(rolled.id) || 0) + 1);
        else maxGoldCount += 1;
      }
      const parts = [];
      if (unlocks.length) parts.push(`🆕 ${unlocks.join(', ')}`);
      for (const [wId, qty] of copyCounts.entries()) {
        parts.push(`+${qty} ${WEAPON_SHORT_LABELS[wId] || WEAPONS_BY_ID[wId]?.name || wId}`);
      }
      if (maxGoldCount > 0) parts.push(`${maxGoldCount}× MAX Altın`);
      this.showToast(`📦 ×${count} Sandık: ${parts.slice(0, 4).join(', ')}`);
      saveState(this.state);
      this.refreshAll();
    }, multiRevealDelay);

    this.crateAnimTimers.push(tOpen, tReveal);
  }

  showRolledWeaponCard(rolled, restoring = false) {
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
      const newDps = getWeaponDps(rolled, 1, this.state.workshop);
      actionType = 'unlock';
      deltaDps = newDps;
      ribbonText = 'YENİ';
      bayChipText = `${sideLabel} Hat #${bayNum}`;
      dpsPillText = `+${newDps.toLocaleString('tr-TR')} DPS ▲`;
      actionLabel = 'Yuvaya Kur';
    } else if (!isMaxLevel) {
      const req = getWeaponUpgradeRequirement(rolled, curLevel);
      const afterCopies = (slot.copies || 0) + 1;
      const canInstantUpgrade = Boolean(req && afterCopies >= req.copies && this.state.gold >= req.goldCost);
      const oldDps = getWeaponDps(rolled, curLevel, this.state.workshop);
      const newDps = getWeaponDps(rolled, curLevel + 1, this.state.workshop);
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
        ribbonText = isMilestoneUpgrade ? 'TERFİ +1' : '+1 KOPYA';
        bayChipText = `${sideLabel} Hat #${bayNum} • Sv.${curLevel}${isMilestoneUpgrade ? ' • Terfi' : ''}`;
        dpsPillText = `Kopya: ${afterCopies} / ${req ? req.copies : 0}`;
        actionLabel = req && afterCopies >= req.copies
          ? `Kopyayı Al (${afterCopies}/${req.copies} Hazır!)`
          : `Kopyayı Ekle (${afterCopies}/${req ? req.copies : 0})`;
      }
    } else {
      actionType = 'max_salvage';
      deltaDps = 0;
      const bonusSalvage = salvageValue * 2;
      ribbonText = 'MAX';
      bayChipText = `Sv.${MAX_WEAPON_LEVEL} Tamam`;
      dpsPillText = '★ Maksimum';
      actionCoinCost = bonusSalvage;
      actionLabel = 'Altına Çevir (+';
    }

    this.pendingRoll = {
      weaponDef: rolled,
      slotIndex: slot ? slot.index : 0,
      actionType,
      deltaDps,
      salvageValue: actionType === 'max_salvage' ? salvageValue * 2 : salvageValue,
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

    const hasTimer = (this.state.crateUpgradeEndsAt || 0) > Date.now();
    if (isArcadeRoll) {
      this.elBtnRollSalvage.replaceChildren(
        document.createTextNode(`Parçala • +${salvageValue.toLocaleString('tr-TR')} `),
        this._makeCoinIcon(),
        document.createTextNode(hasTimer ? ' (-5sn)' : '')
      );
    } else {
      this.elBtnRollSalvage.textContent = `Parçala • +${salvageValue.toLocaleString('tr-TR')} 🪙${hasTimer ? ' (-5sn)' : ''}`;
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

    if (r.actionType === 'unlock' && slot) {
      slot.unlocked = true;
      slot.level = 1;
      slot.copies = 0;
      this.engine.sendCommanderToSlot(slot.index, rar.color);
      sound.playEquip();
      this.showToast(`🆕 ${r.weaponDef.name} özel yuvasına kuruldu!`);
    } else if (r.actionType === 'copy_and_upgrade' && slot) {
      const req = getWeaponUpgradeRequirement(r.weaponDef, slot.level);
      const afterCopies = (slot.copies || 0) + 1;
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
        this.showToast(`📦 +1 Kopya: ${r.weaponDef.name} (${slot.copies}${req ? `/${req.copies}` : ''})`);
      }
    } else if (r.actionType === 'add_copy' && slot) {
      slot.copies = (slot.copies || 0) + 1;
      const req = getWeaponUpgradeRequirement(r.weaponDef, slot.level);
      sound.playEquip();
      if (req && slot.copies >= req.copies) {
        this.showToast(`📦 ${r.weaponDef.name} ${slot.copies}/${req.copies} — Cephanelikte Yükselt!`);
      } else {
        this.showToast(`📦 +1 Kopya: ${r.weaponDef.name} (${slot.copies}${req ? `/${req.copies}` : ''})`);
      }
    } else if (r.actionType === 'max_salvage') {
      this.state.gold += r.salvageValue;
      this.shaveCrateTimer(5000);
      sound.playSalvage();
      this.showToast(`🪙 Maksimum silah altına çevrildi: +${r.salvageValue.toLocaleString('tr-TR')} 🪙`);
    }

    this.pendingRoll = null;
    this.state.pendingRoll = null;
    saveState(this.state);
    this.refreshAll();
  }

  salvagePendingRoll() {
    if (!this.pendingRoll) return;
    const val = this.pendingRoll.salvageValue;
    this.state.gold += val;
    const shaved = this.shaveCrateTimer(5000);
    this.pendingRoll = null;
    this.state.pendingRoll = null;
    saveState(this.state);
    sound.playSalvage();
    this.showToast(`♻️ Silah parçalandı: +${val.toLocaleString('tr-TR')} 🪙${shaved ? ' (Cephane -5sn)' : ''}`);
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

  refreshDungeonModal() {
    const keys = this.state.keys || 0;
    if (this.elDungeonKeyOwned) {
      this.elDungeonKeyOwned.textContent = `×${keys}`;
    }
    if (this.elBtnSummonBoss) {
      this.elBtnSummonBoss.disabled = true;
    }
    if (this.elBtnSummonBossText) {
      this.elBtnSummonBossText.textContent = 'YAKINDA AÇILACAK';
    }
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

        meta.append(title, stats, copyRow, upBtn);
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
          prevKey: '',
        };
        this._arsenalCardMap.set(def.id, refs);
      }

      const isUnlocked = slot.unlocked && slot.level >= 1;
      const isSelected = this.activeSlotIndex === slot.index;
      const attState = isUnlocked ? getWeaponAttachmentState(this.state.workshop, def.id) : null;
      const attDef = attState ? WORKSHOP_BY_ID[attState.id] : null;
      const wsLv = attDef ? (this.state.workshop?.levels?.[attDef.id] || 0) : 0;
      const specRank = attState ? (attState.specialRank || 0) : 0;
      const copies = isUnlocked ? (slot.copies || 0) : 0;
      const req = isUnlocked ? getWeaponUpgradeRequirement(def, slot.level) : null;
      const hasCopies = Boolean(req && copies >= req.copies);
      const canUpgrade = Boolean(req && hasCopies && this.state.gold >= req.goldCost);
      const isMilestoneNext = Boolean(req?.isMilestoneNext);
      const arcadeThemeNow = this.isArcadeTheme();
      const cardKey = `${isUnlocked ? slot.level : 0}|${copies}|${canUpgrade ? 2 : hasCopies ? 1 : 0}|${isSelected ? 1 : 0}|${isMilestoneNext ? 1 : 0}|${arcadeThemeNow ? 1 : 0}|${attDef ? attDef.id : ''}|${wsLv}|${specRank}`;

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

        if (attDef) {
          refs.modPip.classList.remove('hidden');
          refs.modPip.classList.toggle('is-special', Boolean(attState.isSpecial));
          refs.modPip.style.setProperty('--mod-color', attDef.color);
          refs.modPip.title = attState.isSpecial
            ? `${getSpecialAttachmentName(def.id, attDef.id)} (★${attState.specialRank})`
            : attDef.name;
          if (refs.modPipSvgId !== attDef.id) {
            refs.modPipSvgId = attDef.id;
            refs.modPip.replaceChildren(this.createAttachmentSvg(attDef.id, ''));
          }
        } else {
          refs.modPip.classList.add('hidden');
        }

        const shownDps = getWeaponDps(def, isUnlocked ? slot.level : 1, this.state.workshop);
        refs.dps.textContent = `${shownDps.toLocaleString('tr-TR')} DPS`;
        refs.traitEl.textContent = refs.fixedTrait || (isUnlocked ? '✦ Aktif' : 'Kasadan açılır');

        if (!isUnlocked) {
          refs.copyRow.classList.add('hidden');
          refs.upBtn.classList.add('hidden');
          refs.upBtn.classList.remove('is-milestone');
        } else if (!req) {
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
    if (slot.level % 5 === 0) {
      this.showToast(`⚡ TERFİ! ${def.name} Sv.${slot.level} (×${getWeaponMilestoneMultiplier(slot.level).toFixed(2)} Güç!)`);
    } else {
      this.showToast(`⬆️ ${def.name} Sv.${slot.level} oldu!`);
    }

    saveState(this.state);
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
    const ws = this.state.workshop || { levels: {}, equippedByWeapon: {}, specials: {} };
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
          this.renderWorkshop();
        });

        refs = { chip, img, star, dot, prevKey: '' };
        this._wsChipMap.set(wDef.id, refs);
      }

      const slot = slotByWeapon[wDef.id];
      const isUnlocked = Boolean(slot?.unlocked && slot?.level >= 1);
      const isSelected = this.selectedWorkshopWeaponId === wDef.id;
      const attState = getWeaponAttachmentState(ws, wDef.id);
      const attDef = attState ? WORKSHOP_BY_ID[attState.id] : null;
      const wSpecials = ws.specials?.[wDef.id] || {};
      const hasAnySpecial = Object.values(wSpecials).some((r) => r > 0);
      const chipKey = `${isSelected ? 1 : 0}|${isUnlocked ? 1 : 0}|${hasAnySpecial ? 1 : 0}|${attDef ? attDef.id : ''}|${wDef.rarity}`;

      if (refs.prevKey !== chipKey) {
        refs.prevKey = chipKey;
        const wRar = RARITIES[wDef.rarity];
        refs.chip.style.setProperty('--chip-rarity', isUnlocked ? wRar.color : '#28364d');
        refs.chip.classList.toggle('is-active', isSelected);
        refs.chip.classList.toggle('is-locked', !isUnlocked);
        refs.chip.setAttribute('aria-selected', String(isSelected));
        refs.img.style.filter = (!this.isArcadeTheme() && isUnlocked && wDef.tintFilter)
          ? `${wDef.tintFilter} drop-shadow(0 2px 3px rgba(0, 0, 0, 0.8))`
          : '';
        refs.star.classList.toggle('hidden', !hasAnySpecial);
        if (attDef) {
          refs.dot.classList.remove('hidden');
          refs.dot.style.setProperty('--mod-color', attDef.color);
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

    // 2. Selected Weapon Hero Loadout Strip — build once & patch in place
    const selDef = WEAPONS_BY_ID[this.selectedWorkshopWeaponId] || WEAPONS[0];
    const selSlot = slotByWeapon[selDef.id];
    const selUnlocked = Boolean(selSlot?.unlocked && selSlot?.level >= 1);
    const selRar = RARITIES[selDef.rarity];
    const selAttState = getWeaponAttachmentState(ws, selDef.id);
    const selAttDef = selAttState ? WORKSHOP_BY_ID[selAttState.id] : null;
    const totalSpecials = getSpecialCount(ws);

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
      const modIconWrap = document.createElement('span');
      modIconWrap.className = 'ws-hero-mod-icon hidden';
      const modText = document.createElement('span');
      modPill.append(modIconWrap, modText);
      const unequipBtn = document.createElement('button');
      unequipBtn.type = 'button';
      unequipBtn.className = 'ws-unequip-mini hidden';
      unequipBtn.textContent = 'Çıkar';
      unequipBtn.addEventListener('click', () => {
        const curAtt = getWeaponAttachmentState(this.state.workshop, this.selectedWorkshopWeaponId);
        if (curAtt) this.toggleWeaponAttachment(this.selectedWorkshopWeaponId, curAtt.id);
      });
      modRow.append(modPill, unequipBtn);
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
        modIconWrap,
        modSvgId: '',
        modText,
        colPill,
        unequipBtn,
        prevSrc: '',
        prevKey: '',
      };
    }

    const hero = this._wsHeroRefs;
    const dpsVal = getWeaponDps(selDef, selUnlocked ? selSlot.level : 1, ws);
    const heroKey = `${selDef.id}|${selUnlocked ? selSlot.level : 0}|${selAttDef ? selAttDef.id : ''}|${selAttState?.specialRank || 0}|${dpsVal}|${totalSpecials}`;
    if (hero.prevKey !== heroKey) {
      hero.prevKey = heroKey;
      this.elWorkshopSelectedHero.style.setProperty('--card-color', selRar.color);
      hero.thumb.classList.toggle('is-locked', !selUnlocked);
      const arcade = this.isArcadeTheme();
      const targetSrc = this.getWeaponUiSrc(selDef);
      if (hero.prevSrc !== targetSrc) {
        hero.prevSrc = targetSrc;
        hero.thumbImg.src = targetSrc;
      }
      hero.thumbImg.alt = selDef.name;
      hero.thumbImg.style.filter = (!arcade && selUnlocked && selDef.tintFilter) ? selDef.tintFilter : '';
      hero.titleStrong.textContent = selDef.name;
      hero.lvSpan.classList.toggle('is-locked', !selUnlocked);
      hero.lvSpan.textContent = selUnlocked ? `Sv. ${selSlot.level}` : 'Kilitli';
      hero.dpsSpan.textContent = `${dpsVal.toLocaleString('tr-TR')} DPS`;

      if (selAttDef) {
        const modTitle = selAttState.isSpecial
          ? `★ ${getSpecialAttachmentName(selDef.id, selAttDef.id)} (★${selAttState.specialRank})`
          : selAttDef.name;
        hero.modPill.classList.add('has-mod');
        hero.modPill.classList.toggle('is-special', Boolean(selAttState.isSpecial));
        hero.modPill.style.setProperty('--hero-mod-color', selAttDef.color);
        hero.modIconWrap.classList.remove('hidden');
        if (hero.modSvgId !== selAttDef.id) {
          hero.modSvgId = selAttDef.id;
          hero.modIconWrap.replaceChildren(this.createAttachmentSvg(selAttDef.id, ''));
        }
        hero.modText.textContent = modTitle;
      } else {
        hero.modPill.classList.remove('has-mod', 'is-special');
        hero.modPill.style.removeProperty('--hero-mod-color');
        hero.modIconWrap.classList.add('hidden');
        hero.modText.textContent = selUnlocked ? 'Boş Eklenti Yuvası' : 'Önce kasadan aç';
      }

      hero.colPill.textContent = `★ ${totalSpecials}/98 Özel`;
      hero.unequipBtn.classList.toggle('hidden', !(selAttDef && selUnlocked));
    }

    // 3. Render 7 Modular Attachments & Filter Tabs — build once & patch in place
    const cores = this.state.bossCores || 0;
    this._setText(this.elWorkshopCoreVal, 'wsCoreVal', cores.toLocaleString('tr-TR'));

    let unlockedModsCount = 0;
    for (const att of WORKSHOP_ATTACHMENTS) {
      if ((ws.levels?.[att.id] || 0) > 0) unlockedModsCount += 1;
    }
    const lockedModsCount = WORKSHOP_ATTACHMENTS.length - unlockedModsCount;
    for (const btn of this.elWorkshopFilterBtns) {
      const f = btn.getAttribute('data-ws-filter') || 'all';
      const active = this.workshopFilter === f;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (f === 'all') btn.textContent = `Tümü (${WORKSHOP_ATTACHMENTS.length})`;
      else if (f === 'unlocked') btn.textContent = `Açık (${unlockedModsCount})`;
      else btn.textContent = `Kilitli (${lockedModsCount})`;
    }

    const equippedId = ws.equippedByWeapon?.[selDef.id] || null;
    if (this._wsCardMap.size === 0) {
      const frag = document.createDocumentFragment();
      for (const att of WORKSHOP_ATTACHMENTS) {
        const card = document.createElement('div');
        card.className = 'workshop-card';
        card.style.setProperty('--mod-color', att.color);

        const mainRow = document.createElement('div');
        mainRow.className = 'workshop-card-main';

        const iconSocket = document.createElement('div');
        iconSocket.className = 'workshop-icon-socket';
        iconSocket.appendChild(this.createAttachmentSvg(att.id, 'workshop-icon-svg'));
        const socketLv = document.createElement('span');
        socketLv.className = 'ws-socket-lv';
        iconSocket.appendChild(socketLv);

        const info = document.createElement('div');
        info.className = 'workshop-info';

        const titleRow = document.createElement('div');
        titleRow.className = 'workshop-title-row';
        const h3 = document.createElement('h3');
        h3.textContent = att.name;
        titleRow.appendChild(h3);

        const desc = document.createElement('p');
        desc.className = 'workshop-desc';
        desc.textContent = att.shortDesc;

        const statLine = document.createElement('div');
        statLine.className = 'workshop-stat-line';

        info.append(titleRow, desc, statLine);

        const actions = document.createElement('div');
        actions.className = 'workshop-actions';

        const equipBtn = document.createElement('button');
        equipBtn.type = 'button';
        equipBtn.className = 'workshop-equip-btn';
        equipBtn.addEventListener('click', () => this.toggleWeaponAttachment(this.selectedWorkshopWeaponId, att.id));

        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.className = 'buy-btn';
        const buyShell = this._createCostButtonShell();
        buyBtn.addEventListener('click', () => this.buyOrUpgradeAttachment(att));

        actions.append(equipBtn, buyBtn);
        mainRow.append(iconSocket, info, actions);

        const specialRow = document.createElement('div');
        specialRow.className = 'workshop-special-strip workshop-special-row';
        const specLabel = document.createElement('span');
        specLabel.className = 'ws-special-label';
        const craftBtn = document.createElement('button');
        craftBtn.type = 'button';
        craftBtn.className = 'ws-special-craft-btn';
        const craftShell = this._createCostButtonShell();
        craftBtn.addEventListener('click', () => this.craftWeaponSpecial(this.selectedWorkshopWeaponId, att));
        const maxTag = document.createElement('span');
        maxTag.className = 'ws-special-max';
        maxTag.textContent = '★5 MAX';
        specialRow.append(specLabel, craftBtn, maxTag);

        card.append(mainRow, specialRow);
        frag.appendChild(card);

        this._wsCardMap.set(att.id, {
          card,
          socketLv,
          statLine,
          specialRow,
          specLabel,
          craftBtn,
          craftShell,
          maxTag,
          equipBtn,
          buyBtn,
          buyShell,
          prevKey: '',
        });
      }
      this.elWorkshopList.replaceChildren(frag);
    }

    for (const att of WORKSHOP_ATTACHMENTS) {
      const refs = this._wsCardMap.get(att.id);
      if (!refs) continue;
      const baseLv = ws.levels?.[att.id] || 0;
      const specialRank = ws.specials?.[selDef.id]?.[att.id] || 0;
      const isSpecialOwned = specialRank > 0;
      const isBaseUnlocked = baseLv > 0;
      const hiddenByFilter =
        (this.workshopFilter === 'unlocked' && !isBaseUnlocked) ||
        (this.workshopFilter === 'locked' && isBaseUnlocked);
      const canEquipThis = selUnlocked && isBaseUnlocked;
      const isEquippedHere = canEquipThis && equippedId === att.id;
      const isMax = baseLv >= MAX_WORKSHOP_LEVEL;
      const goldCost = getWorkshopUpgradeCost(att, baseLv);
      const reqCores = isBaseUnlocked ? 0 : att.unlockCoreCost;
      const canAfford = !isMax && this.state.gold >= goldCost && cores >= reqCores;
      const specCost = specialRank < MAX_SPECIAL_RANK ? getSpecialCraftCost(att, specialRank) : null;
      const canCraftSpec = Boolean(specCost && selUnlocked && cores >= specCost.cores && this.state.gold >= specCost.gold);
      const cardKey = `${selDef.id}|${selUnlocked ? 1 : 0}|${baseLv}|${specialRank}|${isEquippedHere ? 1 : 0}|${canAfford ? 1 : 0}|${canCraftSpec ? 1 : 0}|${hiddenByFilter ? 1 : 0}`;

      if (refs.prevKey === cardKey) continue;
      refs.prevKey = cardKey;

      const specialName = getSpecialAttachmentName(selDef.id, att.id);
      const effLv = Math.max(1, baseLv);

      refs.card.classList.toggle('hidden', hiddenByFilter);
      refs.card.classList.toggle('is-equipped', isEquippedHere);
      refs.card.classList.toggle('is-locked', !isBaseUnlocked);

      refs.socketLv.classList.toggle('is-locked', !isBaseUnlocked);
      if (isBaseUnlocked) {
        refs.socketLv.textContent = isMax ? 'MAX' : `Sv.${baseLv}`;
      } else if (this.isArcadeTheme()) {
        refs.socketLv.replaceChildren(createArcadeLockSvg());
      } else {
        refs.socketLv.textContent = '🔒';
      }

      refs.statLine.textContent = isBaseUnlocked
        ? `Etki: ${getWorkshopEffectSummary(att, effLv, specialRank)}`
        : `Sv.1: ${getWorkshopEffectSummary(att, 1, 0)}`;

      refs.specialRow.classList.toggle('hidden', !isBaseUnlocked);
      if (isBaseUnlocked) {
        refs.specialRow.classList.toggle('is-owned', isSpecialOwned);
        refs.specLabel.textContent = isSpecialOwned
          ? `★ ${specialName} (★${specialRank}/${MAX_SPECIAL_RANK})`
          : `★ Özel: ${specialName}`;

        if (specCost) {
          refs.craftBtn.classList.remove('hidden');
          refs.maxTag.classList.add('hidden');
          refs.craftBtn.disabled = !canCraftSpec;
          refs.craftBtn.title = `${specCost.cores} Boss Çekirdeği + ${specCost.gold.toLocaleString('tr-TR')} Altın`;
          this._patchCostButtonShell(
            refs.craftBtn,
            refs.craftShell,
            specialRank === 0 ? '★ Üret' : `★${specialRank + 1}`,
            specCost.cores,
            specCost.gold
          );
        } else {
          refs.craftBtn.classList.add('hidden');
          refs.maxTag.classList.remove('hidden');
        }
      }

      // Hide dead 'Tak' button on locked modules; show clean contextual CTA!
      refs.equipBtn.classList.toggle('hidden', !isBaseUnlocked);
      refs.equipBtn.classList.toggle('is-active', isEquippedHere);
      refs.equipBtn.disabled = !canEquipThis;
      refs.equipBtn.textContent = !selUnlocked ? 'Silah Kilitli' : isEquippedHere ? '✓ Takılı' : 'Tak';

      refs.buyBtn.disabled = !canAfford;
      if (isMax) {
        refs.buyBtn.title = '';
        this._patchCostButtonShell(refs.buyBtn, refs.buyShell, '', 0, 0, '★ MAX');
      } else if (!isBaseUnlocked) {
        refs.buyBtn.title = `${reqCores} Boss Çekirdeği + ${goldCost.toLocaleString('tr-TR')} Altın`;
        this._patchCostButtonShell(refs.buyBtn, refs.buyShell, 'Aç', reqCores, goldCost);
      } else {
        refs.buyBtn.title = `${goldCost.toLocaleString('tr-TR')} Altın`;
        this._patchCostButtonShell(refs.buyBtn, refs.buyShell, `▲ Sv.${baseLv + 1}`, 0, goldCost);
      }
    }
  }

  buyOrUpgradeAttachment(att) {
    if (!this.state.workshop) {
      this.state.workshop = { levels: {}, equippedByWeapon: {}, specials: {} };
    }
    const ws = this.state.workshop;
    const lv = ws.levels?.[att.id] || 0;
    if (lv >= MAX_WORKSHOP_LEVEL) return;

    const goldCost = getWorkshopUpgradeCost(att, lv);
    const reqCores = lv === 0 ? att.unlockCoreCost : 0;
    const curCores = this.state.bossCores || 0;
    if (this.state.gold < goldCost || curCores < reqCores) return;

    this.state.gold -= goldCost;
    this.state.bossCores = curCores - reqCores;
    ws.levels[att.id] = lv + 1;

    const selId = this.selectedWorkshopWeaponId;
    const selSlot = getSlotByWeaponId(this.state, selId);
    if (lv === 0) {
      if (selSlot?.unlocked && !ws.equippedByWeapon?.[selId]) {
        if (!ws.equippedByWeapon) ws.equippedByWeapon = {};
        ws.equippedByWeapon[selId] = att.id;
        this.showToast(`🔩 ${att.name} açıldı ve ${WEAPONS_BY_ID[selId]?.name || 'silaha'} takıldı!`);
      } else {
        this.showToast(`🔩 ${att.name} açıldı! İstediğin silaha takabilirsin.`);
      }
      sound.playMerge();
    } else {
      sound.playEquip();
      this.showToast(`⬆️ ${att.name} Sv. ${lv + 1} oldu!`);
    }

    this.queueSave();
    this.refreshHud();
    this.renderWorkshop();
  }

  craftWeaponSpecial(weaponId, att) {
    const ws = this.state.workshop;
    const slot = getSlotByWeaponId(this.state, weaponId);
    const wDef = WEAPONS_BY_ID[weaponId];
    if (!ws || !att || !wDef || !slot?.unlocked) return;
    if ((ws.levels?.[att.id] || 0) < 1) return;

    const curRank = ws.specials?.[weaponId]?.[att.id] || 0;
    if (curRank >= MAX_SPECIAL_RANK) return;

    const cost = getSpecialCraftCost(att, curRank);
    const curCores = this.state.bossCores || 0;
    if (curCores < cost.cores || this.state.gold < cost.gold) return;

    this.state.bossCores = curCores - cost.cores;
    this.state.gold -= cost.gold;
    if (!ws.specials) ws.specials = {};
    if (!ws.specials[weaponId]) ws.specials[weaponId] = {};
    const newRank = curRank + 1;
    ws.specials[weaponId][att.id] = newRank;

    if (!ws.equippedByWeapon) ws.equippedByWeapon = {};
    if (!ws.equippedByWeapon[weaponId]) {
      ws.equippedByWeapon[weaponId] = att.id;
    }

    sound.playMerge();
    const specName = getSpecialAttachmentName(weaponId, att.id);
    this.showToast(
      curRank === 0
        ? `★ ${specName} üretildi!`
        : `★ ${specName} ★${newRank} seviyesine yükseltildi!`
    );

    this.queueSave();
    this.refreshHud();
    this.renderWorkshop();
  }

  toggleWeaponAttachment(weaponId, attId) {
    const ws = this.state.workshop;
    const att = WORKSHOP_BY_ID[attId];
    const wDef = WEAPONS_BY_ID[weaponId];
    const slot = getSlotByWeaponId(this.state, weaponId);
    if (!ws || !att || !wDef || !slot?.unlocked) return;

    const hasBase = (ws.levels?.[attId] || 0) >= 1;
    if (!hasBase) return;
    const hasSpecial = (ws.specials?.[weaponId]?.[attId] || 0) >= 1;

    if (!ws.equippedByWeapon) ws.equippedByWeapon = {};
    if (ws.equippedByWeapon[weaponId] === attId) {
      delete ws.equippedByWeapon[weaponId];
      sound.playSwitch(false);
      this.showToast(`📤 ${wDef.name}: ${att.name} çıkarıldı`);
    } else {
      ws.equippedByWeapon[weaponId] = attId;
      sound.playSwitch(true);
      const label = hasSpecial ? `★ ${getSpecialAttachmentName(weaponId, attId)}` : att.name;
      this.showToast(`✅ ${wDef.name} → ${label} takıldı!`);
    }

    this.queueSave();
    this.refreshHud();
    this.renderWorkshop();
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
    const renderKey = `${this.isArcadeTheme() ? 1 : 0}|${curRank}|${canAffordRank ? 1 : 0}|${cmdDps}|${eqSig}|${ownedSig}|${this.commanderTab}`;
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
    const pedestal = document.createElement('div');
    pedestal.className = `cmd-hero-pedestal theme-${bonuses.visualSetId}`;
    const portraitImg = document.createElement('img');
    portraitImg.className = 'cmd-hero-portrait';
    portraitImg.src = getArcadeCommanderPortraitUrl(bonuses.helmetSetId, bonuses.armorSetId);
    portraitImg.alt = `Komutan (${rankInfo.title})`;
    pedestal.appendChild(portraitImg);

    const rolePill = document.createElement('span');
    rolePill.className = 'cmd-role-pill';
    rolePill.textContent = `BARİKAT • ${cmdDps.toLocaleString('tr-TR')} DPS`;

    const heroTitle = document.createElement('strong');
    heroTitle.className = 'cmd-hero-name';
    heroTitle.textContent = `${rankInfo.title} Komutan`;

    centerCol.append(pedestal, heroTitle, rolePill);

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

    // 5. Gear Tabs (Çantam / Set Kataloğu)
    const totalSets = Object.keys(COMMANDER_GEAR_SETS).length;
    this.elCmdGearTabs.forEach((btn) => {
      const tab = btn.getAttribute('data-cmd-tab') || 'bag';
      const active = this.commanderTab === tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (tab === 'bag') btn.textContent = `Çantam (${ownedEntries.length})`;
      else btn.textContent = `Set Kataloğu (${totalSets})`;
    });

    // 6. Tab Content: Owned Bag OR Set Catalog
    if (this.commanderTab === 'bag') {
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
