// ============================================================================
// ARCADE VEKTÖR UI & PORTRAIT ARTWORK LIBRARY
// Chunky comic-ink SVG icons & portraits for Cephanelik, Atölye, Boss Avı & Komutan
// Uses paint-order="stroke fill" & bold #0d0f14 outlines for crisp cartoon unity
// ============================================================================

const SVG_NS = 'http://www.w3.org/2000/svg';
let _svgUid = 0;

function svgToDataUrl(svgMarkup) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup.replace(/\s+/g, ' ').trim())}`;
}

function uniquifySvgIds(markup) {
  const uid = ++_svgUid;
  const ids = new Set();
  markup.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids.add(id);
    return '';
  });
  let out = markup;
  for (const id of ids) {
    const nextId = `${id}_${uid}`;
    out = out.split(`id="${id}"`).join(`id="${nextId}"`);
    out = out.split(`url(#${id})`).join(`url(#${nextId})`);
  }
  return out;
}

// ----------------------------------------------------------------------------
// 1. ATÖLYE — 7 MODULAR ELEMENT ATTACHMENTS (Arcade Vektör Comic SVGs)
// ----------------------------------------------------------------------------
const ARCADE_ATTACHMENT_MARKUP = {
  ice: `
    <defs>
      <linearGradient id="arcIceG" x1="4" y1="3" x2="24" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#d4f6ff" />
        <stop offset="48%" stop-color="#4fd1ff" />
        <stop offset="100%" stop-color="#0284c7" />
      </linearGradient>
    </defs>
    <g stroke="#0d0f14" stroke-linejoin="round" stroke-linecap="round">
      <path d="M14 2.8 L16.2 6.8 L19.6 5.2 L18.4 9.0 L23.4 8.2 L20.8 11.8 L24.6 14 L20.8 16.2 L23.4 19.8 L18.4 19.0 L19.6 22.8 L16.2 21.2 L14 25.2 L11.8 21.2 L8.4 22.8 L9.6 19.0 L4.6 19.8 L7.2 16.2 L3.4 14 L7.2 11.8 L4.6 8.2 L9.6 9.0 L8.4 5.2 L11.8 6.8 Z" fill="url(#arcIceG)" stroke-width="3.4" paint-order="stroke fill" />
      <polygon points="14,8.6 18.6,11.3 18.6,16.7 14,19.4 9.4,16.7 9.4,11.3" fill="#e0f9ff" stroke-width="1.6" />
      <circle cx="14" cy="14" r="2.2" fill="#38bdf8" stroke="none" />
    </g>
  `,
  fire: `
    <defs>
      <linearGradient id="arcFireOuter" x1="14" y1="2" x2="14" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffdc54" />
        <stop offset="45%" stop-color="#fb7c24" />
        <stop offset="100%" stop-color="#cf2c1b" />
      </linearGradient>
      <linearGradient id="arcFireCore" x1="14" y1="11" x2="14" y2="24" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff8c4" />
        <stop offset="100%" stop-color="#facc15" />
      </linearGradient>
    </defs>
    <path d="M14.8 2.6 C17.6 6.2 22.6 9.2 22.6 15.8 C22.6 21.2 18.9 25.2 14.0 25.2 C9.1 25.2 5.4 21.2 5.4 15.8 C5.4 12.1 7.2 9.4 9.3 7.2 C9.4 9.5 10.6 10.9 12.0 11.3 C11.3 8.1 12.5 5.1 14.8 2.6 Z" fill="url(#arcFireOuter)" stroke="#0d0f14" stroke-width="3.6" stroke-linejoin="round" paint-order="stroke fill" />
    <path d="M14.2 11.8 C16.3 14.1 17.8 16.2 17.8 18.8 C17.8 21.2 16.1 22.8 14.0 22.8 C11.9 22.8 10.2 21.2 10.2 18.8 C10.2 16.4 11.7 14.2 14.2 11.8 Z" fill="url(#arcFireCore)" stroke="#0d0f14" stroke-width="1.6" stroke-linejoin="round" />
  `,
  electric: `
    <defs>
      <linearGradient id="arcElecG" x1="6" y1="2" x2="21" y2="26" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff699" />
        <stop offset="46%" stop-color="#60b8ff" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>
    <path d="M16.2 2.4 L6.4 14.8 H13.0 L10.8 25.6 L21.8 12.4 H15.2 Z" fill="url(#arcElecG)" stroke="#0d0f14" stroke-width="3.8" stroke-linejoin="round" paint-order="stroke fill" />
    <path d="M14.4 6.2 L9.4 13.0 H13.8" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.82" />
  `,
  poison: `
    <defs>
      <linearGradient id="arcPoisLiquid" x1="14" y1="12" x2="14" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#a3f754" />
        <stop offset="55%" stop-color="#34c759" />
        <stop offset="100%" stop-color="#15803d" />
      </linearGradient>
    </defs>
    <rect x="10.4" y="2.6" width="7.2" height="3.2" rx="1.2" fill="#a8703b" stroke="#0d0f14" stroke-width="3.2" paint-order="stroke fill" />
    <path d="M10.6 5.8 H17.4 V9.4 L22.2 17.6 C23.7 20.3 21.8 24.4 18.6 24.4 H9.4 C6.2 24.4 4.3 20.3 5.8 17.6 L10.6 9.4 Z" fill="#1e3b2d" stroke="#0d0f14" stroke-width="3.6" stroke-linejoin="round" paint-order="stroke fill" />
    <path d="M7.6 16.4 C9.8 15.2 11.8 17.4 14.0 16.4 C16.2 15.4 18.4 17.2 20.4 16.4 L21.1 17.9 C22.1 19.9 20.7 22.8 18.3 22.8 H9.7 C7.3 22.8 5.9 19.9 6.9 17.9 Z" fill="url(#arcPoisLiquid)" />
    <circle cx="11.6" cy="19.6" r="1.5" fill="#ecfccb" stroke="#0d0f14" stroke-width="1.0" />
    <circle cx="16.4" cy="18.2" r="1.2" fill="#ecfccb" stroke="#0d0f14" stroke-width="1.0" />
    <circle cx="14.2" cy="13.2" r="1.3" fill="#86efac" stroke="#0d0f14" stroke-width="1.0" />
  `,
  gold: `
    <defs>
      <linearGradient id="arcGoldOut" x1="4" y1="3" x2="24" y2="25" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fff07c" />
        <stop offset="52%" stop-color="#f5b324" />
        <stop offset="100%" stop-color="#c4710c" />
      </linearGradient>
    </defs>
    <circle cx="14" cy="14" r="10.4" fill="url(#arcGoldOut)" stroke="#0d0f14" stroke-width="3.8" paint-order="stroke fill" />
    <circle cx="14" cy="14" r="7.2" fill="#fbbf24" stroke="#a15707" stroke-width="1.5" />
    <path d="M9.0 16.6 L10.1 10.6 L14.0 13.4 L17.9 10.6 L19.0 16.6 Z" fill="#fff7bf" stroke="#0d0f14" stroke-width="1.6" stroke-linejoin="round" />
    <path d="M8.6 8.4 A7.5 7.5 0 0 1 17.8 6.8" stroke="#fffbe0" stroke-width="1.6" stroke-linecap="round" opacity="0.85" />
  `,
  pierce: `
    <defs>
      <linearGradient id="arcPierceTip" x1="14" y1="3" x2="24" y2="14" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#e0f9ff" />
        <stop offset="55%" stop-color="#60c8ff" />
        <stop offset="100%" stop-color="#2563eb" />
      </linearGradient>
    </defs>
    <circle cx="12.2" cy="15.8" r="7.6" fill="#4e5868" stroke="#0d0f14" stroke-width="3.4" paint-order="stroke fill" />
    <circle cx="12.2" cy="15.8" r="4.2" fill="#e2e8f0" stroke="#0d0f14" stroke-width="1.8" />
    <circle cx="12.2" cy="15.8" r="1.8" fill="#ef4444" />
    <path d="M6.4 21.6 L18.2 9.8 L14.6 6.2 L24.6 3.4 L21.8 13.4 L18.2 9.8" fill="url(#arcPierceTip)" stroke="#0d0f14" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" paint-order="stroke fill" />
    <line x1="6.4" y1="21.6" x2="18.2" y2="9.8" stroke="#a5e8ff" stroke-width="1.6" stroke-linecap="round" />
  `,
  cosmic: `
    <defs>
      <radialGradient id="arcCosCore" cx="42%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#fdf4ff" />
        <stop offset="45%" stop-color="#e879f9" />
        <stop offset="100%" stop-color="#7e22ce" />
      </radialGradient>
    </defs>
    <ellipse cx="14" cy="14" rx="11.2" ry="4.4" transform="rotate(-28 14 14)" fill="none" stroke="#0d0f14" stroke-width="4.4" />
    <ellipse cx="14" cy="14" rx="11.2" ry="4.4" transform="rotate(-28 14 14)" fill="none" stroke="#fde047" stroke-width="2.0" />
    <circle cx="14" cy="14" r="6.4" fill="url(#arcCosCore)" stroke="#0d0f14" stroke-width="3.4" paint-order="stroke fill" />
    <circle cx="12" cy="12" r="1.8" fill="#ffffff" opacity="0.88" />
    <path d="M21.4 5.2 L22.2 7.2 L24.2 8.0 L22.2 8.8 L21.4 10.8 L20.6 8.8 L18.6 8.0 L20.6 7.2 Z" fill="#fef08a" stroke="#0d0f14" stroke-width="1.3" stroke-linejoin="round" />
  `,
};

export function createArcadeAttachmentSvg(attId, className = 'workshop-icon-svg') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 28 28');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = uniquifySvgIds(ARCADE_ATTACHMENT_MARKUP[attId] || ARCADE_ATTACHMENT_MARKUP.cosmic);
  return svg;
}

// ----------------------------------------------------------------------------
// 2. BOSS CORE, GOLDEN BOSS KEY & GOLD COIN (Arcade Vektör Data URLs)
// ----------------------------------------------------------------------------
const ARCADE_COIN_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
  <defs>
    <linearGradient id="coinO" x1="0" y1="2" x2="0" y2="26" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffef78" />
      <stop offset="52%" stop-color="#f7b626" />
      <stop offset="100%" stop-color="#d6810d" />
    </linearGradient>
    <linearGradient id="coinI" x1="0" y1="5" x2="0" y2="23" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffdc54" />
      <stop offset="100%" stop-color="#e89814" />
    </linearGradient>
  </defs>
  <circle cx="14" cy="14" r="11.2" fill="url(#coinO)" stroke="#0d0f14" stroke-width="4.4" paint-order="stroke fill" />
  <circle cx="14" cy="14" r="8.0" fill="url(#coinI)" stroke="#b86508" stroke-width="1.5" />
  <path d="M8.1 9.0 A7.8 7.8 0 0 1 18.2 7.1" stroke="#fff8c2" stroke-width="1.8" stroke-linecap="round" opacity="0.86" />
  <path d="M16.8 10.3 A4.1 4.1 0 1 0 16.8 17.7" stroke="#9e5005" stroke-width="3.2" stroke-linecap="round" />
</svg>`;
const ARCADE_CORE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  <defs>
    <linearGradient id="cGold" x1="6" y1="3" x2="34" y2="37" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffef7c" />
      <stop offset="50%" stop-color="#eba624" />
      <stop offset="100%" stop-color="#b5670b" />
    </linearGradient>
    <linearGradient id="cGem" x1="12" y1="9" x2="28" y2="31" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#d8fbff" />
      <stop offset="45%" stop-color="#38d4ff" />
      <stop offset="100%" stop-color="#0267c1" />
    </linearGradient>
  </defs>
  <polygon points="20,3 34.5,11.5 34.5,28.5 20,37 5.5,28.5 5.5,11.5" fill="url(#cGold)" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
  <polygon points="20,7.5 30.5,13.6 30.5,26.4 20,32.5 9.5,26.4 9.5,13.6" fill="#233044" stroke="#0d0f14" stroke-width="2.0" stroke-linejoin="round" />
  <polygon points="20,9.8 28.2,14.8 28.2,25.2 20,30.2 11.8,25.2 11.8,14.8" fill="url(#cGem)" stroke="#0d0f14" stroke-width="2.1" stroke-linejoin="round" />
  <polygon points="20,10.8 25.5,15.2 20,19.6 14.5,15.2" fill="#e6fcff" opacity="0.85" />
  <circle cx="20" cy="20" r="2.2" fill="#ffffff" opacity="0.92" />
</svg>`;

const ARCADE_KEY_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
  <defs>
    <linearGradient id="kGold" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#ffef78" />
      <stop offset="50%" stop-color="#f2aa1e" />
      <stop offset="100%" stop-color="#c4700b" />
    </linearGradient>
  </defs>
  <g transform="translate(20 20) rotate(-45)">
    <path d="M2.0 -3.4 L-16.0 -3.4 L-16.0 3.2 L-12.2 3.2 L-12.2 8.4 L-7.8 8.4 L-7.8 3.6 L-4.4 3.6 L-4.4 8.0 L-0.2 8.0 L-0.2 3.2 L2.0 3.2 A9.0 9.0 0 1 0 2.0 -3.4 Z" fill="url(#kGold)" stroke="#0d0f14" stroke-width="5.6" stroke-linejoin="round" paint-order="stroke fill" />
    <circle cx="10.6" cy="0" r="3.1" fill="#232833" stroke="#0d0f14" stroke-width="2.1" />
    <line x1="-13.6" y1="-1.1" x2="1.8" y2="-1.1" stroke="#fff8c4" stroke-width="1.8" stroke-linecap="round" opacity="0.82" />
  </g>
</svg>`;

const ARCADE_BONE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
  <defs>
    <linearGradient id="bGrad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fff8de" />
      <stop offset="60%" stop-color="#f0dfba" />
      <stop offset="100%" stop-color="#ceb786" />
    </linearGradient>
  </defs>
  <g transform="translate(14 14) rotate(-45)">
    <path d="M-6.4 -3.1 C-7.4 -5.9 -11.9 -6.0 -12.3 -2.6 C-12.5 -1.1 -11.5 -0.2 -10.4 0 C-11.5 0.2 -12.5 1.1 -12.3 2.6 C-11.9 6.0 -7.4 5.9 -6.4 3.1 L6.4 3.1 C7.4 5.9 11.9 6.0 12.3 2.6 C12.5 1.1 11.5 0.2 10.4 0 C11.5 -0.2 12.5 -1.1 12.3 -2.6 C11.9 -6.0 7.4 -5.9 6.4 -3.1 Z" fill="url(#bGrad)" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
    <line x1="-5.6" y1="-1.2" x2="5.6" y2="-1.2" stroke="#ffffff" stroke-width="1.35" stroke-linecap="round" opacity="0.72" />
  </g>
</svg>`;

let _coreUrl = null;
let _keyUrl = null;
let _coinUrl = null;
let _boneUrl = null;

export function getArcadeCoreDataUrl() {
  if (!_coreUrl) _coreUrl = svgToDataUrl(ARCADE_CORE_SVG);
  return _coreUrl;
}

export function getArcadeKeyDataUrl() {
  if (!_keyUrl) _keyUrl = svgToDataUrl(ARCADE_KEY_SVG);
  return _keyUrl;
}

export function getArcadeCoinDataUrl() {
  if (!_coinUrl) _coinUrl = svgToDataUrl(ARCADE_COIN_SVG);
  return _coinUrl;
}

export function getArcadeBoneDataUrl() {
  if (!_boneUrl) _boneUrl = svgToDataUrl(ARCADE_BONE_SVG);
  return _boneUrl;
}

// ----------------------------------------------------------------------------
// 3. BOSS AVI — TIER 1 & TIER 2 HIGH-RES TRANSPARENT CONCEPT BOSS PORTRAITS
// ----------------------------------------------------------------------------
export function getArcadeBossDataUrl(tier = 1) {
  return Number(tier) >= 2
    ? './assets/units/arcade_rigs/boss_t2_portrait.png?v=106'
    : './assets/units/arcade_rigs/boss_portrait.png?v=106';
}

// ----------------------------------------------------------------------------
// 4. KOMUTAN — HERO PORTRAIT & UPGRADE ICONS (Arcade Vektör SVGs)
// ----------------------------------------------------------------------------
const ARCADE_COMMANDER_PORTRAIT_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <defs>
    <linearGradient id="cmdPHelm" x1="25" y1="14" x2="95" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#9fac67" />
      <stop offset="56%" stop-color="#768349" />
      <stop offset="100%" stop-color="#566133" />
    </linearGradient>
    <linearGradient id="cmdPFace" x1="60" y1="52" x2="60" y2="85" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#be885f" />
      <stop offset="22%" stop-color="#ebb991" />
      <stop offset="100%" stop-color="#d49e75" />
    </linearGradient>
    <linearGradient id="cmdPJacket" x1="60" y1="74" x2="60" y2="114" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#8b9857" />
      <stop offset="60%" stop-color="#6f7c43" />
      <stop offset="100%" stop-color="#535e30" />
    </linearGradient>
  </defs>
  <!-- Tactical Radio Antenna behind shoulder -->
  <line x1="94" y1="30" x2="90" y2="82" stroke="#0d0f14" stroke-width="5" stroke-linecap="round" />
  <line x1="94" y1="30" x2="90" y2="82" stroke="#788496" stroke-width="2" stroke-linecap="round" />
  <circle cx="94" cy="28" r="3.2" fill="#f5b82e" stroke="#0d0f14" stroke-width="2.2" />
  <!-- Broad Military Uniform Torso & Vest -->
  <path d="M12 112 C13 91 27 79 60 79 C93 79 107 91 108 112 Z" fill="url(#cmdPJacket)" stroke="#0d0f14" stroke-width="5.5" stroke-linejoin="round" paint-order="stroke fill" />
  <!-- Vest Straps & Gold Rank Star -->
  <rect x="33" y="83" width="12" height="29" rx="2" fill="#5b6636" stroke="#0d0f14" stroke-width="3" />
  <rect x="75" y="83" width="12" height="29" rx="2" fill="#5b6636" stroke="#0d0f14" stroke-width="3" />
  <path d="M44 80 L60 93 L76 80" fill="#5d6938" stroke="#0d0f14" stroke-width="3.6" stroke-linejoin="round" />
  <line x1="60" y1="93" x2="60" y2="112" stroke="#0d0f14" stroke-width="3" />
  <!-- Gold Sergeant Star Emblem -->
  <polygon points="39,93 40.8,97 45,97.4 41.8,100 42.8,104 39,101.8 35.2,104 36.2,100 33,97.4 37.2,97" fill="#ffe259" stroke="#0d0f14" stroke-width="1.6" stroke-linejoin="round" />
  <!-- Warm Peach Head -->
  <path d="M35 53 H85 V65 C85 78 74 86 60 86 C46 86 35 78 35 65 Z" fill="url(#cmdPFace)" stroke="#0d0f14" stroke-width="5.2" stroke-linejoin="round" paint-order="stroke fill" />
  <!-- Crisp Confident Cartoon Eyes & Slight Smile -->
  <circle cx="49" cy="65" r="2.8" fill="#0d0f14" />
  <circle cx="71" cy="65" r="2.8" fill="#0d0f14" />
  <path d="M53 75 C57 78 63 78 67 75" stroke="#5e3a22" stroke-width="2.6" stroke-linecap="round" />
  <!-- Olive Helmet Ear Flaps -->
  <path d="M25 52 L35 52 L35 70 L27 68 Z" fill="#636e3b" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
  <path d="M95 52 L85 52 L85 70 L93 68 Z" fill="#636e3b" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
  <!-- M1 Rounded Olive Helmet Dome -->
  <path d="M23 54 C24 30 38 17 60 17 C82 17 96 30 97 54 C86 57.5 73 58.5 60 58.5 C47 58.5 34 57.5 23 54 Z" fill="url(#cmdPHelm)" stroke="#0d0f14" stroke-width="5.6" stroke-linejoin="round" paint-order="stroke fill" />
  <!-- Helmet Strap & Tactical Goggles Resting on Brow -->
  <path d="M26 43 C42 46 78 46 94 43" stroke="#3c4422" stroke-width="4" />
  <rect x="36" y="34" width="20" height="13" rx="5" fill="#4fd1ff" stroke="#0d0f14" stroke-width="3.6" />
  <rect x="64" y="34" width="20" height="13" rx="5" fill="#4fd1ff" stroke="#0d0f14" stroke-width="3.6" />
  <rect x="56" y="38.5" width="8" height="4" fill="#3a424d" stroke="#0d0f14" stroke-width="2.4" />
  <line x1="40" y1="38.5" x2="48" y2="38.5" stroke="#e0f9ff" stroke-width="2.2" stroke-linecap="round" />
  <line x1="68" y1="38.5" x2="76" y2="38.5" stroke="#e0f9ff" stroke-width="2.2" stroke-linecap="round" />
  <!-- Dome Highlight -->
  <path d="M38 26 C45 21 56 19.5 68 20.5" stroke="#c3cf91" stroke-width="3.2" stroke-linecap="round" opacity="0.72" />
</svg>`;

let _commanderPortraitUrl = null;

export function getArcadeCommanderDataUrl() {
  if (!_commanderPortraitUrl) _commanderPortraitUrl = svgToDataUrl(ARCADE_COMMANDER_PORTRAIT_SVG);
  return _commanderPortraitUrl;
}

export function createArcadeCommanderUpgradeSvg(upgId) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 36 36');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', 'arcade-upg-svg');
  svg.setAttribute('aria-hidden', 'true');

  if (upgId === 'speed') {
    svg.innerHTML = uniquifySvgIds(`
      <defs>
        <linearGradient id="arcBootG" x1="10" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#c98946" />
          <stop offset="58%" stop-color="#9e5e25" />
          <stop offset="100%" stop-color="#6e3c14" />
        </linearGradient>
      </defs>
      <!-- Comic Speed Wind Streaks -->
      <line x1="3.5" y1="12" x2="9.5" y2="12" stroke="#ffe054" stroke-width="2.6" stroke-linecap="round" />
      <line x1="2.5" y1="18" x2="8.5" y2="18" stroke="#ffe054" stroke-width="2.6" stroke-linecap="round" />
      <line x1="4.5" y1="24" x2="9.5" y2="24" stroke="#60d5ff" stroke-width="2.4" stroke-linecap="round" />
      <!-- Chunky Military Combat Boot -->
      <path d="M12.5 7.5 H22.5 V18.5 L29.5 21.2 C31.6 22.0 32.5 23.8 32.5 26.2 V28.5 H11.5 V9.0 C11.5 8.1 11.9 7.5 12.5 7.5 Z" fill="url(#arcBootG)" stroke="#0d0f14" stroke-width="4.2" stroke-linejoin="round" paint-order="stroke fill" />
      <!-- Heavy Dark Rubber Tread Sole -->
      <rect x="11" y="25.8" width="22" height="4.2" rx="1.8" fill="#2d323b" stroke="#0d0f14" stroke-width="2.4" />
      <!-- Boot Laces & Lightning Wing -->
      <line x1="19.5" y1="12.5" x2="22.8" y2="12.5" stroke="#fae9b8" stroke-width="1.8" stroke-linecap="round" />
      <line x1="19.5" y1="16.2" x2="22.8" y2="16.2" stroke="#fae9b8" stroke-width="1.8" stroke-linecap="round" />
      <path d="M23.5 5.5 L18.5 13.5 H22.5 L20.2 19.5 L27.5 11.5 H23.5 Z" fill="#ffe254" stroke="#0d0f14" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke fill" />
    `);
  } else if (upgId === 'drone') {
    svg.innerHTML = uniquifySvgIds(`
      <defs>
        <linearGradient id="arcDroneBody" x1="8" y1="10" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#9ca868" />
          <stop offset="55%" stop-color="#768349" />
          <stop offset="100%" stop-color="#515c2e" />
        </linearGradient>
      </defs>
      <!-- Rotor Arms & Spinning Blades -->
      <line x1="7" y1="12" x2="29" y2="12" stroke="#0d0f14" stroke-width="4.5" stroke-linecap="round" />
      <line x1="7" y1="12" x2="29" y2="12" stroke="#647082" stroke-width="2.1" stroke-linecap="round" />
      <ellipse cx="7.5" cy="9.2" rx="5.5" ry="2.0" fill="#bae6fd" stroke="#0d0f14" stroke-width="2.2" />
      <ellipse cx="28.5" cy="9.2" rx="5.5" ry="2.0" fill="#bae6fd" stroke="#0d0f14" stroke-width="2.2" />
      <!-- Scout Drone Hull -->
      <rect x="10.5" y="12.2" width="15" height="11.2" rx="4.5" fill="url(#arcDroneBody)" stroke="#0d0f14" stroke-width="4.0" paint-order="stroke fill" />
      <!-- Glowing Cyan Sensor Eye -->
      <circle cx="18" cy="17.8" r="3.4" fill="#46e0ff" stroke="#0d0f14" stroke-width="2.0" />
      <circle cx="17.1" cy="16.9" r="1.1" fill="#ffffff" />
      <!-- Hanging Loot Claw & Gold Coin -->
      <path d="M15 23.4 L18 26.8 L21 23.4" stroke="#0d0f14" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="18" cy="29.4" r="3.6" fill="#ffda4d" stroke="#0d0f14" stroke-width="2.4" />
    `);
  } else {
    svg.innerHTML = `
      <rect x="6" y="6" width="24" height="24" rx="5" fill="#8b9a54" stroke="#0d0f14" stroke-width="4" paint-order="stroke fill" />
      <circle cx="10.5" cy="10.5" r="1.6" fill="#3a404a" />
      <circle cx="25.5" cy="10.5" r="1.6" fill="#3a404a" />
      <circle cx="10.5" cy="25.5" r="1.6" fill="#3a404a" />
      <circle cx="25.5" cy="25.5" r="1.6" fill="#3a404a" />
      <path d="M18 12.5 V23.5 M12.5 18 H23.5" stroke="#fff6d6" stroke-width="3.2" stroke-linecap="round" />
    `;
  }
  return svg;
}

// ----------------------------------------------------------------------------
// 5. KOMUTAN 2.0 — DYNAMIC GEAR PORTRAIT, 4 EQUIPMENT SLOT SVGs & RANK BADGE
// ----------------------------------------------------------------------------
const _cmdPortraitCache = new Map();

const CMD_THEME_PALETTES = {
  default: {
    helmTop: '#a2af6a', helmMid: '#768349', helmDark: '#556032', helmHi: '#c3cf91',
    vestTop: '#8c9958', vestMid: '#6f7c43', vestDark: '#525d2f', strap: '#5b6636',
    visor: '#4fd1ff', visorHi: '#e0f9ff', star: '#ffe259',
  },
  canyon: {
    helmTop: '#c99655', helmMid: '#966432', helmDark: '#633d19', helmHi: '#f0c98d',
    vestTop: '#cc6e37', vestMid: '#9b4a1f', vestDark: '#682d10', strap: '#5e351a',
    visor: '#ffe054', visorHi: '#fff9cc', star: '#ffe259',
  },
  crystal: {
    helmTop: '#647ca8', helmMid: '#3a4d70', helmDark: '#202c42', helmHi: '#9cb6e0',
    vestTop: '#52688f', vestMid: '#31415e', vestDark: '#1c2638', strap: '#233047',
    visor: '#5bf0ff', visorHi: '#e6fcff', star: '#5bf0ff',
  },
};

function _svgStarPoints(cx, cy, outerR, innerR) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(' ');
}

function _buildPortraitRankSvg(rank = 0) {
  const r = Math.max(0, Math.min(11, Math.floor(rank || 0)));
  if (r <= 0) return { helmetSvg: '', chestSvg: '', isGeneral: false };

  const starEl = (cx, cy, oR, iR, fill) =>
    `<polygon points="${_svgStarPoints(cx, cy, oR, iR)}" fill="${fill}" stroke="#0d0f14" stroke-width="1.7" stroke-linejoin="round" />`;
  const chevEl = (cx, cy, hw, dh, fill) =>
    `<path d="M${cx - hw} ${cy + dh} L${cx} ${cy} L${cx + hw} ${cy + dh}" stroke="#0d0f14" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />` +
    `<path d="M${cx - hw} ${cy + dh} L${cx} ${cy} L${cx + hw} ${cy + dh}" stroke="${fill}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;

  let chestSvg = '';
  let helmetSvg = '';
  if (r === 1) {
    chestSvg = chevEl(39, 95.5, 4.4, 3.0, '#e2a856');
  } else if (r === 2) {
    chestSvg = chevEl(39, 92.5, 4.4, 2.8, '#e2a856') + chevEl(39, 97.5, 4.4, 2.8, '#e2a856');
  } else if (r === 3) {
    chestSvg = chevEl(39, 90.5, 4.4, 2.6, '#e2e8f0') + chevEl(39, 95.0, 4.4, 2.6, '#e2e8f0') + chevEl(39, 99.5, 4.4, 2.6, '#e2e8f0');
  } else if (r === 4) {
    chestSvg = starEl(39, 91.5, 3.6, 1.65, '#f1f5f9') + chevEl(39, 96.5, 4.3, 2.6, '#e2e8f0') + chevEl(39, 100.8, 4.3, 2.6, '#e2e8f0');
  } else if (r === 5) {
    chestSvg = starEl(39, 97, 5.2, 2.35, '#f1f5f9');
    helmetSvg = starEl(60, 26.5, 4.2, 1.9, '#f1f5f9');
  } else if (r === 6) {
    chestSvg = starEl(39, 92.8, 4.2, 1.9, '#f1f5f9') + starEl(39, 102.2, 4.2, 1.9, '#f1f5f9');
    helmetSvg = starEl(54.5, 26.5, 3.8, 1.7, '#f1f5f9') + starEl(65.5, 26.5, 3.8, 1.7, '#f1f5f9');
  } else if (r === 7) {
    chestSvg = starEl(39, 90.2, 3.5, 1.6, '#f1f5f9') + starEl(39, 98.0, 3.5, 1.6, '#f1f5f9') + starEl(39, 105.8, 3.5, 1.6, '#f1f5f9');
    helmetSvg = starEl(50, 27.2, 3.4, 1.55, '#f1f5f9') + starEl(60, 25.5, 3.7, 1.68, '#f1f5f9') + starEl(70, 27.2, 3.4, 1.55, '#f1f5f9');
  } else if (r === 8) {
    chestSvg = starEl(39, 97, 5.5, 2.5, '#ffd94a');
    helmetSvg = starEl(60, 26.5, 4.5, 2.05, '#ffd94a');
  } else if (r === 9) {
    chestSvg = starEl(39, 92.6, 4.3, 1.95, '#ffd94a') + starEl(39, 102.4, 4.3, 1.95, '#ffd94a');
    helmetSvg = starEl(54.2, 26.5, 4.0, 1.8, '#ffd94a') + starEl(65.8, 26.5, 4.0, 1.8, '#ffd94a');
  } else if (r === 10) {
    chestSvg = starEl(39, 90.0, 3.6, 1.62, '#ffd94a') + starEl(39, 98.0, 3.6, 1.62, '#ffd94a') + starEl(39, 106.0, 3.6, 1.62, '#ffd94a');
    helmetSvg = starEl(49.5, 27.4, 3.5, 1.58, '#ffd94a') + starEl(60, 25.5, 3.9, 1.75, '#ffd94a') + starEl(70.5, 27.4, 3.5, 1.58, '#ffd94a');
  } else {
    chestSvg =
      starEl(39, 88.2, 3.1, 1.4, '#ffe566') +
      starEl(39, 94.6, 3.1, 1.4, '#ffe566') +
      starEl(39, 101.0, 3.1, 1.4, '#ffe566') +
      starEl(39, 107.4, 3.1, 1.4, '#ffe566');
    helmetSvg =
      `<path d="M27 43.2 C43 46.2 77 46.2 93 43.2" stroke="#ffd94a" stroke-width="2.4" stroke-linecap="round" />` +
      starEl(45.5, 27.8, 3.1, 1.4, '#ffe566') +
      starEl(55.2, 25.4, 3.3, 1.5, '#ffe566') +
      starEl(64.8, 25.4, 3.3, 1.5, '#ffe566') +
      starEl(74.5, 27.8, 3.1, 1.4, '#ffe566');
  }

  return { helmetSvg, chestSvg, isGeneral: r === 11 };
}

export function getArcadeCommanderPortraitUrl(helmetSetId = 'default', armorSetId = 'default', rank = 0) {
  const hKey = CMD_THEME_PALETTES[helmetSetId] ? helmetSetId : 'default';
  const aKey = CMD_THEME_PALETTES[armorSetId] ? armorSetId : 'default';
  const r = Math.max(0, Math.min(11, Math.floor(rank || 0)));
  const cacheKey = `${hKey}|${aKey}|r${r}`;
  if (_cmdPortraitCache.has(cacheKey)) return _cmdPortraitCache.get(cacheKey);

  const h = CMD_THEME_PALETTES[hKey];
  const a = CMD_THEME_PALETTES[aKey];
  const rankArt = _buildPortraitRankSvg(r);
  const crystalCrown = hKey === 'crystal'
    ? `<polygon points="60,5 68,22 52,22" fill="#5bf0ff" stroke="#0d0f14" stroke-width="4" stroke-linejoin="round" paint-order="stroke fill" />`
    : '';
  const canyonSpike = hKey === 'canyon'
    ? `<rect x="46" y="14" width="28" height="6" rx="3" fill="#eab32e" stroke="#0d0f14" stroke-width="3" />`
    : '';

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <defs>
    <linearGradient id="cpH" x1="25" y1="14" x2="95" y2="62" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${h.helmTop}" />
      <stop offset="56%" stop-color="${h.helmMid}" />
      <stop offset="100%" stop-color="${h.helmDark}" />
    </linearGradient>
    <linearGradient id="cpF" x1="60" y1="52" x2="60" y2="86" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#be885f" />
      <stop offset="22%" stop-color="#ebb991" />
      <stop offset="100%" stop-color="#d49e75" />
    </linearGradient>
    <linearGradient id="cpV" x1="60" y1="76" x2="60" y2="114" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${a.vestTop}" />
      <stop offset="60%" stop-color="${a.vestMid}" />
      <stop offset="100%" stop-color="${a.vestDark}" />
    </linearGradient>
  </defs>
  <line x1="94" y1="26" x2="90" y2="82" stroke="#0d0f14" stroke-width="5" stroke-linecap="round" />
  <line x1="94" y1="26" x2="90" y2="82" stroke="#7d899c" stroke-width="2" stroke-linecap="round" />
  <circle cx="94" cy="24" r="3.4" fill="${a.star}" stroke="#0d0f14" stroke-width="2.2" />
  <path d="M12 114 C13 91 27 79 60 79 C93 79 107 91 108 114 Z" fill="url(#cpV)" stroke="#0d0f14" stroke-width="5.5" stroke-linejoin="round" paint-order="stroke fill" />
  <rect x="33" y="83" width="12" height="31" rx="2" fill="${a.strap}" stroke="#0d0f14" stroke-width="3" />
  <rect x="75" y="83" width="12" height="31" rx="2" fill="${a.strap}" stroke="#0d0f14" stroke-width="3" />
  <path d="M44 80 L60 93 L76 80" fill="${a.strap}" stroke="#0d0f14" stroke-width="3.6" stroke-linejoin="round" />
  <line x1="60" y1="93" x2="60" y2="114" stroke="#0d0f14" stroke-width="3" />
  ${rankArt.chestSvg}
  <path d="M35 53 H85 V65 C85 78 74 86 60 86 C46 86 35 78 35 65 Z" fill="url(#cpF)" stroke="#0d0f14" stroke-width="5.2" stroke-linejoin="round" paint-order="stroke fill" />
  <circle cx="49" cy="65" r="2.9" fill="#0d0f14" />
  <circle cx="71" cy="65" r="2.9" fill="#0d0f14" />
  <path d="M53 75 C57 78 63 78 67 75" stroke="#5e3a22" stroke-width="2.6" stroke-linecap="round" />
  <path d="M25 52 L35 52 L35 70 L27 68 Z" fill="${h.helmDark}" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
  <path d="M95 52 L85 52 L85 70 L93 68 Z" fill="${h.helmDark}" stroke="#0d0f14" stroke-width="4.4" stroke-linejoin="round" paint-order="stroke fill" />
  ${crystalCrown}
  <path d="M23 54 C24 30 38 17 60 17 C82 17 96 30 97 54 C86 57.5 73 58.5 60 58.5 C47 58.5 34 57.5 23 54 Z" fill="url(#cpH)" stroke="#0d0f14" stroke-width="5.6" stroke-linejoin="round" paint-order="stroke fill" />
  ${canyonSpike}
  <path d="M26 43 C42 46 78 46 94 43" stroke="${h.helmDark}" stroke-width="4" />
  <rect x="36" y="34" width="20" height="13" rx="5" fill="${h.visor}" stroke="#0d0f14" stroke-width="3.6" />
  <rect x="64" y="34" width="20" height="13" rx="5" fill="${h.visor}" stroke="#0d0f14" stroke-width="3.6" />
  <rect x="56" y="38.5" width="8" height="4" fill="#3a424d" stroke="#0d0f14" stroke-width="2.4" />
  <line x1="40" y1="38.5" x2="48" y2="38.5" stroke="${h.visorHi}" stroke-width="2.2" stroke-linecap="round" />
  <line x1="68" y1="38.5" x2="76" y2="38.5" stroke="${h.visorHi}" stroke-width="2.2" stroke-linecap="round" />
  <path d="M38 26 C45 21 56 19.5 68 20.5" stroke="${h.helmHi}" stroke-width="3.2" stroke-linecap="round" opacity="0.72" />
  ${rankArt.helmetSvg}
</svg>`;

  const url = svgToDataUrl(svg);
  _cmdPortraitCache.set(cacheKey, url);
  return url;
}

export function createArcadeGearSvg(slotId, setId = 'empty', className = 'gear-slot-svg') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 36 36');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');

  const isEmpty = !setId || setId === 'empty';
  const pal = isEmpty
    ? { top: '#a6b1c2', mid: '#828da0', dark: '#5b6578', hi: '#cad3e2', accent: '#bcc8db' }
    : setId === 'crystal'
      ? { top: '#6882b3', mid: '#3c5075', dark: '#212d45', hi: '#a9c4f0', accent: '#5bf0ff' }
      : { top: '#d48642', mid: '#a35622', dark: '#6c3410', hi: '#f7c886', accent: '#ffe054' };

  const strokeClr = isEmpty ? '#171b24' : '#0d0f14';
  const op = isEmpty ? '0.86' : '1';

  let inner = '';
  if (slotId === 'helmet') {
    inner = `
      <defs>
        <linearGradient id="gHelm" x1="6" y1="6" x2="30" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${pal.top}" />
          <stop offset="60%" stop-color="${pal.mid}" />
          <stop offset="100%" stop-color="${pal.dark}" />
        </linearGradient>
      </defs>
      <g opacity="${op}">
        <path d="M5 24 C5 12 11 7 18 7 C25 7 31 12 31 24 C27 26.5 22.5 27.5 18 27.5 C13.5 27.5 9 26.5 5 24 Z" fill="url(#gHelm)" stroke="${strokeClr}" stroke-width="4" stroke-linejoin="round" paint-order="stroke fill" />
        <rect x="9.5" y="16" width="7" height="5" rx="2" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="2" />
        <rect x="19.5" y="16" width="7" height="5" rx="2" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="2" />
        <path d="M11 11.5 C13.5 9.5 17 9 21 9.5" stroke="${pal.hi}" stroke-width="1.8" stroke-linecap="round" opacity="0.78" />
      </g>`;
  } else if (slotId === 'armor') {
    inner = `
      <defs>
        <linearGradient id="gArm" x1="8" y1="5" x2="28" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${pal.top}" />
          <stop offset="55%" stop-color="${pal.mid}" />
          <stop offset="100%" stop-color="${pal.dark}" />
        </linearGradient>
      </defs>
      <g opacity="${op}">
        <path d="M11 6 H14.5 L18 10.5 L21.5 6 H25 L29 12 L27 30 H9 L7 12 Z" fill="url(#gArm)" stroke="${strokeClr}" stroke-width="4" stroke-linejoin="round" paint-order="stroke fill" />
        <rect x="12.5" y="15" width="11" height="5.5" rx="1.6" fill="${pal.dark}" stroke="${strokeClr}" stroke-width="1.8" />
        <polygon points="18,15.8 20.5,17.8 18,19.8 15.5,17.8" fill="${pal.accent}" />
        <rect x="11" y="23" width="14" height="3.6" rx="1.2" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="1.6" />
      </g>`;
  } else if (slotId === 'weapon') {
    inner = `
      <defs>
        <linearGradient id="gWep" x1="4" y1="10" x2="32" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${pal.top}" />
          <stop offset="60%" stop-color="${pal.mid}" />
          <stop offset="100%" stop-color="${pal.dark}" />
        </linearGradient>
      </defs>
      <g transform="translate(18 18) rotate(-26) translate(-18 -18)" opacity="${op}">
        <path d="M3 16 H10 L12 13 H24 L25 15.5 H32 V19.5 H24 L22 21 H17 L19 26 H14.5 L12.5 21 H9 L5 23.5 L3 21.5 Z" fill="url(#gWep)" stroke="${strokeClr}" stroke-width="3.8" stroke-linejoin="round" paint-order="stroke fill" />
        <rect x="14" y="9.5" width="7.5" height="3.2" rx="1.2" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="1.8" />
        <rect x="27" y="15.8" width="5.5" height="3.4" rx="1" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="1.5" />
      </g>`;
  } else {
    inner = `
      <defs>
        <linearGradient id="gAcc" x1="8" y1="6" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${pal.top}" />
          <stop offset="55%" stop-color="${pal.mid}" />
          <stop offset="100%" stop-color="${pal.dark}" />
        </linearGradient>
      </defs>
      <g opacity="${op}">
        <line x1="24" y1="4.5" x2="24" y2="12" stroke="${strokeClr}" stroke-width="3.6" stroke-linecap="round" />
        <circle cx="24" cy="4.5" r="2.2" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="1.6" />
        <rect x="10" y="10.5" width="16" height="20" rx="3.5" fill="url(#gAcc)" stroke="${strokeClr}" stroke-width="4" paint-order="stroke fill" />
        <rect x="13" y="13.5" width="10" height="6" rx="1.5" fill="${pal.accent}" stroke="${strokeClr}" stroke-width="1.8" />
        <line x1="13.5" y1="23.2" x2="22.5" y2="23.2" stroke="${strokeClr}" stroke-width="2" stroke-linecap="round" />
        <line x1="13.5" y1="26.5" x2="22.5" y2="26.5" stroke="${strokeClr}" stroke-width="2" stroke-linecap="round" />
      </g>`;
  }

  svg.innerHTML = uniquifySvgIds(inner);
  return svg;
}

export function createArcadeRankEmblemSvg(rankIndex = 0, className = 'rank-emblem-svg') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 36 36');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');

  const chevCount = Math.min(3, 1 + Math.floor(rankIndex / 3));
  const hasStar = rankIndex >= 5;
  const shieldTop = rankIndex >= 8 ? '#ffef78' : rankIndex >= 4 ? '#f5b833' : '#9eb05e';
  const shieldBot = rankIndex >= 8 ? '#c9760c' : rankIndex >= 4 ? '#b86e0c' : '#657533';

  let chevrons = '';
  for (let i = 0; i < chevCount; i++) {
    const y = 23.5 - i * 4.4;
    chevrons += `<path d="M11 ${y} L18 ${y - 4.2} L25 ${y}" stroke="#0d0f14" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" /><path d="M11 ${y} L18 ${y - 4.2} L25 ${y}" stroke="#fff6cf" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />`;
  }
  const star = hasStar
    ? `<polygon points="18,6.5 19.6,10 23.4,10.4 20.5,12.8 21.4,16.5 18,14.5 14.6,16.5 15.5,12.8 12.6,10.4 16.4,10" fill="#fff7bf" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />`
    : '';

  svg.innerHTML = uniquifySvgIds(`
    <defs>
      <linearGradient id="rkG" x1="8" y1="3" x2="28" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${shieldTop}" />
        <stop offset="100%" stop-color="${shieldBot}" />
      </linearGradient>
    </defs>
    <path d="M7 6.5 L18 3.5 L29 6.5 V19.5 C29 26.2 24.2 30.8 18 33 C11.8 30.8 7 26.2 7 19.5 Z" fill="url(#rkG)" stroke="#0d0f14" stroke-width="4" stroke-linejoin="round" paint-order="stroke fill" />
    ${chevrons}
    ${star}
  `);
  return svg;
}

// ----------------------------------------------------------------------------
// 5. MINI ARCADE INLINE BADGE ICONS (Lock, Bolt, Timer, Boss Bar Tags)
// ----------------------------------------------------------------------------
export function createArcadeLockSvg(className = 'arcade-inline-ico') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <path d="M7.5 10.5V7.8a4.5 4.5 0 0 1 9 0v2.7" stroke="#0d0f14" stroke-width="4" stroke-linecap="round" />
    <path d="M7.5 10.5V7.8a4.5 4.5 0 0 1 9 0v2.7" stroke="#cbd5e1" stroke-width="1.9" stroke-linecap="round" />
    <rect x="5" y="10" width="14" height="10.5" rx="2.4" fill="#d99a32" stroke="#0d0f14" stroke-width="2.2" />
    <circle cx="12" cy="14.5" r="1.5" fill="#181c24" />
    <path d="M12 15.8v2.2" stroke="#181c24" stroke-width="1.8" stroke-linecap="round" />
  `;
  return svg;
}

export function createArcadeBoltSvg(className = 'arcade-inline-ico') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `<path d="M13.6 2.4L5.2 13.2h6l-1.4 8.4 8.8-11.2h-6l1-8z" fill="#ffe15c" stroke="#0d0f14" stroke-width="2.3" stroke-linejoin="round" paint-order="stroke fill" />`;
  return svg;
}

export function createArcadeTimerSvg(className = 'arcade-inline-ico') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <circle cx="12" cy="13" r="8" fill="#6fd4c7" stroke="#0d0f14" stroke-width="2.2" />
    <path d="M9.5 3h5M12 3v2" stroke="#0d0f14" stroke-width="2.2" stroke-linecap="round" />
    <path d="M12 9v4.2l3 1.8" stroke="#0d0f14" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />
  `;
  return svg;
}

const BOSS_TAG_MARKUP = {
  t1: '<path d="M12 3.5c-4.2 0-7 2.7-7 6.3 0 2.2 1 3.9 2.5 5v2h9v-2c1.5-1.1 2.5-2.8 2.5-5 0-3.6-2.8-6.3-7-6.3z" fill="#f5e6c4" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><circle cx="9.5" cy="9.8" r="1.5" fill="#181c24"/><circle cx="14.5" cy="9.8" r="1.5" fill="#181c24"/><path d="M10 15v2M14 15v2" stroke="#0d0f14" stroke-width="1.6" stroke-linecap="round"/>',
  t2: '<polygon points="12,2.5 20.5,8.5 17.2,20.5 6.8,20.5 3.5,8.5" fill="#5ce8ff" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><polygon points="12,5.5 16.8,9 14.8,17.5 9.2,17.5 7.2,9" fill="#c7fbff" opacity="0.78"/>',
  shield: '<path d="M12 2.8l7.5 3v5.8c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.8L12 2.8z" fill="#4ec3ff" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 5.4v13" stroke="#d9f6ff" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>',
  lava_shield: '<path d="M12 2.8l7.5 3v5.8c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.8L12 2.8z" fill="#fb7e3c" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><path d="M9.5 9l2.5 5 2.5-5" stroke="#fde047" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  cosmic_shield: '<path d="M12 2.8l7.5 3v5.8c0 4.6-3.2 8.2-7.5 9.8-4.3-1.6-7.5-5.2-7.5-9.8V5.8L12 2.8z" fill="#c084fc" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><polygon points="12,6.2 13.7,10.2 17.6,12 13.7,13.8 12,17.8 10.3,13.8 6.4,12 10.3,10.2" fill="#f5d0fe"/>',
  regen: '<circle cx="12" cy="12" r="8.8" fill="#76e043" stroke="#0d0f14" stroke-width="2.2"/><path d="M12 7v10M7 12h10" stroke="#0d0f14" stroke-width="2.4" stroke-linecap="round"/>',
  rage: '<path d="M12.5 2.5c2.8 3.2 6 6.2 6 10.6a6.5 6.5 0 1 1-13 0c0-2.6 1.2-5 3.2-6.8-.1 1.9.9 3.1 2.1 3.4-.5-2.6.3-5.1 1.7-7.2z" fill="#ff7336" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 11c1.6 1.5 2.6 3 2.6 4.7a2.6 2.6 0 1 1-5.2 0c0-1.1.5-2.1 1.3-2.9.1.8.6 1.3 1.2 1.4-.2-1 .1-2.2.1-3.2z" fill="#ffe164"/>',
  armor: '<rect x="5" y="4" width="14" height="16" rx="2.6" fill="#94a3b8" stroke="#0d0f14" stroke-width="2.2"/><path d="M5 10h14M12 4v16" stroke="#0d0f14" stroke-width="1.8"/>',
  vuln: '<polygon points="12,2.5 14.6,8 20.8,7.2 16.5,11.8 20,17 13.8,15.8 11.5,21.5 9.5,15.8 3.5,16.5 7.4,11.5 4,6.5 9.8,8" fill="#ffe15c" stroke="#0d0f14" stroke-width="2.1" stroke-linejoin="round"/>',
};

export function createArcadeBossIconSvg(kind = 't1', className = 'boss-inline-ico') {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = BOSS_TAG_MARKUP[kind] || BOSS_TAG_MARKUP.t1;
  return svg;
}

export const CRATE_VISUAL_TIERS = [
  { id: 1, name: 'Askeri',          min: 1,  max: 2,  accent: '#8b9766', glow: 'rgba(155, 168, 108, 0.28)' },
  { id: 2, name: 'Takviyeli Çelik', min: 3,  max: 4,  accent: '#5aa9e6', glow: 'rgba(56, 189, 248, 0.34)' },
  { id: 3, name: 'Altın Zırhlı',    min: 5,  max: 6,  accent: '#f5be38', glow: 'rgba(245, 190, 56, 0.40)' },
  { id: 4, name: 'Epik Zırhlı',     min: 7,  max: 9,  accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.42)' },
  { id: 5, name: 'Kaos Reaktör',    min: 10, max: 11, accent: '#ef4444', glow: 'rgba(239, 68, 68, 0.42)' },
  { id: 6, name: 'Kozmik Plazma',   min: 12, max: 16, accent: '#22d3ee', glow: 'rgba(34, 211, 238, 0.44)' },
  { id: 7, name: 'Süpernova Zırhlı', min: 17, max: 20, accent: '#f472b6', glow: 'rgba(244, 114, 182, 0.48)' },
];

export function getCrateVisualTier(level = 1) {
  const lv = Math.max(1, Math.min(20, Math.floor(level || 1)));
  return CRATE_VISUAL_TIERS.find((t) => lv >= t.min && lv <= t.max) || CRATE_VISUAL_TIERS[0];
}

const CRATE_EVO_PALETTES = {
  1: {
    aura: 'rgba(139, 151, 102, 0.16)',
    bodyTop: '#8b9766', bodyLeft: '#525c39', bodyFront: '#6b774b',
    lidTop: '#95a26e', lidFront: '#606c42', lidSide: '#778454',
    trim: '#64748b', trimHi: '#94a3b8',
    handle: '#8b9570', latch: '#464d3b', latchIn: '#a2ab84',
    seamGlow: null,
  },
  2: {
    aura: 'rgba(56, 189, 248, 0.24)',
    bodyTop: '#4e8cc2', bodyLeft: '#264b6e', bodyFront: '#386a99',
    lidTop: '#63a6de', lidFront: '#2e5882', lidSide: '#4478ab',
    trim: '#94a3b8', trimHi: '#e2e8f0',
    handle: '#7dd3fc', latch: '#1e3a5f', latchIn: '#38bdf8',
    seamGlow: 'rgba(56, 189, 248, 0.50)',
  },
  3: {
    aura: 'rgba(245, 190, 56, 0.34)',
    bodyTop: '#d97706', bodyLeft: '#7c3405', bodyFront: '#b45309',
    lidTop: '#f59e0b', lidFront: '#fde047', lidSide: '#d99418',
    trim: '#eab32e', trimHi: '#fef08a',
    handle: '#fde047', latch: '#b45309', latchIn: '#fff8db',
    seamGlow: '#fde047',
  },
  4: {
    aura: 'rgba(168, 85, 247, 0.36)',
    bodyTop: '#8b5cf6', bodyLeft: '#442273', bodyFront: '#6435a3',
    lidTop: '#9d6ff7', lidFront: '#eab32e', lidSide: '#ca8a04',
    trim: '#eab32e', trimHi: '#fde047',
    handle: '#f5be38', latch: '#3b1c63', latchIn: '#d8b4fe',
    seamGlow: '#c084fc',
  },
  5: {
    aura: 'rgba(239, 68, 68, 0.36)',
    bodyTop: '#3e2942', bodyLeft: '#1b1220', bodyFront: '#2b1e30',
    lidTop: '#4b314f', lidFront: '#dc2626', lidSide: '#991b1b',
    trim: '#ef4444', trimHi: '#fca5a5',
    handle: '#ef4444', latch: '#220b14', latchIn: '#fb7185',
    seamGlow: '#f43f5e',
  },
  6: {
    aura: 'rgba(34, 211, 238, 0.38)',
    bodyTop: '#312e81', bodyLeft: '#161b3a', bodyFront: '#222b59',
    lidTop: '#4338ca', lidFront: '#f5be38', lidSide: '#22d3ee',
    trim: '#f5be38', trimHi: '#22d3ee',
    handle: '#22d3ee', latch: '#0f172a', latchIn: '#67e8f9',
    seamGlow: '#22d3ee',
  },
  7: {
    aura: 'rgba(244, 114, 182, 0.46)',
    bodyTop: '#24153b', bodyLeft: '#0f0a1a', bodyFront: '#1a102e',
    lidTop: '#3b1c63', lidFront: '#f5be38', lidSide: '#f472b6',
    trim: '#f5be38', trimHi: '#f472b6',
    handle: '#67e8f9', latch: '#0b0614', latchIn: '#f472b6',
    seamGlow: '#f472b6',
  },
};

const READY_CRATE_PNG_TIERS = new Set([1, 2, 3, 4, 5, 6, 7]);

function buildCrateStarPolygonPoints(cx, cy, outerR, innerR) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const angle = (-Math.PI / 2) + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return pts.join(' ');
}

function buildCrateProgressStarsSvg(sub, uid) {
  const count = Math.max(0, Math.min(4, Math.floor(sub || 0)));
  if (count <= 0) return '';
  const layouts = {
    1: [[0, 0, 7.6]],
    2: [[-7.2, 0, 6.2], [7.2, 0, 6.2]],
    3: [[-10.2, 1.0, 5.4], [0, -1.6, 6.0], [10.2, 1.0, 5.4]],
    4: [[-12.6, 1.2, 4.8], [-4.2, -1.2, 5.2], [4.2, -1.2, 5.2], [12.6, 1.2, 4.8]],
  };
  const stars = (layouts[count] || layouts[4]).map(([cx, cy, r]) => `
    <polygon points="${buildCrateStarPolygonPoints(cx, cy, r, r * 0.44)}" fill="url(#${uid}_star)" stroke="#0d0f14" stroke-width="1.9" stroke-linejoin="round" />
    <circle cx="${(cx - r * 0.14).toFixed(2)}" cy="${(cy - r * 0.18).toFixed(2)}" r="${Math.max(0.8, r * 0.14).toFixed(2)}" fill="#fffce0" opacity="0.85" />
  `).join('');
  return `<g transform="translate(56, 56)">${stars}</g>`;
}

/** Build a crisp 3/4 isometric Arcade Vektör crate SVG scaled across all 7 tiers & sub-levels (Lv 1–20). */
export function createArcadeCrateEvoSvg(level = 1, className = 'crate-hero-svg') {
  const lv = Math.max(1, Math.min(20, Math.floor(level || 1)));
  const tier = getCrateVisualTier(lv);
  const sub = lv - tier.min;
  const p = CRATE_EVO_PALETTES[tier.id] || CRATE_EVO_PALETTES[1];
  const uid = `ce${++_svgUid}`;

  if (READY_CRATE_PNG_TIERS.has(tier.id)) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 112 90');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('class', className);
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
      <defs>
        <radialGradient id="${uid}_aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${p.aura}" />
          <stop offset="100%" stop-color="rgba(0,0,0,0)" />
        </radialGradient>
        <linearGradient id="${uid}_star" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#fff7b2" />
          <stop offset="52%" stop-color="#f7be2e" />
          <stop offset="100%" stop-color="#c47608" />
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="79" rx="40" ry="5.5" fill="rgba(0,0,0,0.36)" />
      <image href="./assets/ui/crate_tier_${tier.id}.png?v=3" x="6" y="4" width="100" height="82" preserveAspectRatio="xMidYMid meet" />
      ${buildCrateProgressStarsSvg(sub, uid)}
    `;
    return svg;
  }

  const auraSvg = `
    <ellipse cx="56" cy="79" rx="${33 + tier.id * 1.3}" ry="6" fill="rgba(0,0,0,0.40)" />
    ${tier.id >= 2 ? `<ellipse cx="56" cy="48" rx="44" ry="30" fill="url(#${uid}_aura)" />` : ''}
  `;

  let handleSvg = `
    <path d="M45 19V13.8C45 11.6 46.8 9.8 49 9.8H63C65.2 9.8 67 11.6 67 13.8V19" stroke="#0d0f14" stroke-width="3.6" stroke-linecap="round" />
    <path d="M46.5 19V14C46.5 12.6 47.6 11.5 49 11.5H63C64.4 11.5 65.5 12.6 65.5 14V19" stroke="${p.handle}" stroke-width="2.4" stroke-linecap="round" />
  `;
  if (tier.id >= 3 && sub >= 1) {
    handleSvg += `
      <path d="M41 19L45 13H67L71 19" stroke="#0d0f14" stroke-width="2.8" stroke-linejoin="round" fill="none" />
      <polygon points="52,9 56,4 60,9 56,12" fill="${tier.id === 4 ? '#c084fc' : p.trimHi}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
    `;
  } else if (sub >= 1 && tier.id <= 2) {
    handleSvg += `
      <rect x="43" y="15.5" width="6" height="4.5" rx="1.2" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.6" />
      <rect x="63" y="15.5" width="6" height="4.5" rx="1.2" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.6" />
    `;
  }

  const baseShellSvg = `
    <polygon points="21,29 37,19 89,19 75,29" fill="${p.bodyTop}" stroke="#0d0f14" stroke-width="2.8" stroke-linejoin="round" />
    <polygon points="21,29 21,69 36,75 36,35" fill="${p.bodyLeft}" stroke="#0d0f14" stroke-width="2.8" stroke-linejoin="round" />
    <polygon points="36,35 89,29 89,69 36,75" fill="url(#${uid}_front)" stroke="#0d0f14" stroke-width="2.8" stroke-linejoin="round" />
  `;

  let armorSvg = '';
  if (tier.id === 1) {
    armorSvg += `
      <path d="M46 42L77 62M77 40L46 64" stroke="#535e38" stroke-width="3.6" stroke-linecap="round" />
      <path d="M46 42L77 62M77 40L46 64" stroke="#899664" stroke-width="1.3" stroke-linecap="round" opacity="0.65" />
      <circle cx="41" cy="39" r="1.7" fill="#2c3124" />
      <circle cx="84" cy="34" r="1.7" fill="#2c3124" />
      <circle cx="41" cy="69" r="1.7" fill="#2c3124" />
      <circle cx="84" cy="64" r="1.7" fill="#2c3124" />
    `;
    if (sub >= 1) {
      armorSvg += `
        <polygon points="36,35 45,34 45,40 41,40 41,44 36,45" fill="#64748b" stroke="#0d0f14" stroke-width="1.7" stroke-linejoin="round" />
        <polygon points="89,29 80,30 80,35 84,35 84,39 89,38" fill="#64748b" stroke="#0d0f14" stroke-width="1.7" stroke-linejoin="round" />
        <polygon points="36,75 45,74 45,68 41,68 41,64 36,65" fill="#475569" stroke="#0d0f14" stroke-width="1.7" stroke-linejoin="round" />
        <polygon points="89,69 80,70 80,64 84,64 84,60 89,61" fill="#475569" stroke="#0d0f14" stroke-width="1.7" stroke-linejoin="round" />
      `;
    }
  } else {
    armorSvg += `
      <polygon points="47,33.8 53,33.1 53,73.1 47,73.8" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      <polygon points="72,30.9 78,30.2 78,70.2 72,70.9" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      <polygon points="36,35 45,34 45,40 41,40 41,44 36,45" fill="${p.trimHi}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      <polygon points="89,29 80,30 80,35 84,35 84,39 89,38" fill="${p.trimHi}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      <polygon points="36,75 45,74 45,68 41,68 41,64 36,65" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      <polygon points="89,69 80,70 80,64 84,64 84,60 89,61" fill="${p.trim}" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
    `;
    if (sub >= 1) {
      armorSvg += `
        <polygon points="36,52 89,46 89,51 36,57" fill="rgba(13,15,20,0.34)" />
        <circle cx="50" cy="40" r="1.4" fill="${p.trimHi}" />
        <circle cx="75" cy="37" r="1.4" fill="${p.trimHi}" />
        <circle cx="50" cy="66" r="1.4" fill="${p.trimHi}" />
        <circle cx="75" cy="63" r="1.4" fill="${p.trimHi}" />
      `;
    }
    if (tier.id === 3 && sub >= 1) {
      armorSvg += `
        <polygon points="15,34 21,31 21,43 16,40" fill="#fde047" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
        <polygon points="95,28 89,25 89,37 94,34" fill="#fde047" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      `;
    }
    if (tier.id === 5) {
      armorSvg += `
        <polygon points="15,34 21,31 21,42" fill="#ef4444" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
        <polygon points="95,28 89,26 89,37" fill="#ef4444" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
      `;
      if (sub >= 1) {
        armorSvg += `
          <polygon points="14,52 21,48 21,59" fill="#f43f5e" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
          <polygon points="96,46 89,43 89,54" fill="#f43f5e" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
        `;
      }
    }
    if (tier.id === 6) {
      armorSvg += `
        <polygon points="24,41 31,44 31,58 24,55" fill="#0f172a" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
        <polygon points="25.5,44 29.5,45.8 29.5,54.8 25.5,53" fill="#22d3ee" />
      `;
      if (sub >= 1) {
        armorSvg += `
          <polygon points="14,33 21,29 21,41 15,38" fill="#22d3ee" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
          <polygon points="96,27 89,23 89,35 95,32" fill="#22d3ee" stroke="#0d0f14" stroke-width="1.8" stroke-linejoin="round" />
        `;
      }
    }
  }

  const seamSvg = p.seamGlow
    ? `<path d="M35 35.5L88 29.5" stroke="${p.seamGlow}" stroke-width="${sub >= 1 ? 3.2 : 2.2}" stroke-linecap="round" opacity="0.92" />`
    : '';

  const lidSvg = `
    <polygon points="18,28 34,17 91,17 76,29" fill="${p.lidTop}" stroke="#0d0f14" stroke-width="2.8" stroke-linejoin="round" />
    <polygon points="18,28 76,29 76,35 36,36 18,34" fill="${p.lidFront}" stroke="#0d0f14" stroke-width="2.6" stroke-linejoin="round" />
    <polygon points="76,29 91,17 91,23 76,35" fill="${p.lidSide}" stroke="#0d0f14" stroke-width="2.6" stroke-linejoin="round" />
  `;

  let lockSvg = `
    <rect x="24" y="40" width="7" height="13" rx="1.8" fill="${p.latch}" stroke="#0d0f14" stroke-width="2" />
    <rect x="25.6" y="43" width="3.8" height="4" rx="0.9" fill="${p.latchIn}" />
  `;
  if (tier.id >= 5) {
    const coreCol = tier.id === 5 ? '#f43f5e' : '#22d3ee';
    const coreHi = tier.id === 5 ? '#fecdd3' : '#cffafe';
    const frameCol = tier.id === 5 ? '#1f1624' : '#f5be38';
    lockSvg += `
      ${tier.id === 6 && sub >= 2 ? '<circle cx="62.5" cy="49" r="12.5" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="4 3" />' : ''}
      <polygon points="62.5,38 72.5,49 62.5,60 52.5,49" fill="${frameCol}" stroke="#0d0f14" stroke-width="2.4" stroke-linejoin="round" />
      <polygon points="62.5,41.5 69,49 62.5,56.5 56,49" fill="${coreCol}" stroke="#0d0f14" stroke-width="1.4" />
      <polygon points="62.5,44 65.8,49 62.5,53 59.2,49" fill="${coreHi}" />
    `;
  } else if (tier.id === 4) {
    // Epik Zırhlı: Brass shield padlock with glowing violet gem
    lockSvg += `
      <rect x="55.5" y="42" width="14" height="15" rx="3" fill="#fde047" stroke="#0d0f14" stroke-width="2.3" />
      <circle cx="62.5" cy="49" r="3.6" fill="#0d0f14" />
      <circle cx="62.5" cy="49" r="2.2" fill="${sub >= 2 ? '#e879f9' : '#a855f7'}" />
    `;
  } else if (tier.id === 3) {
    // Altın Zırhlı: Royal gold medallion clasp
    lockSvg += `
      <rect x="55.5" y="42" width="14" height="15" rx="3" fill="#fef08a" stroke="#0d0f14" stroke-width="2.3" />
      <circle cx="62.5" cy="49" r="3.4" fill="#7c2d12" />
      <circle cx="62.5" cy="49" r="1.9" fill="#fde047" />
    `;
  } else if (tier.id === 2) {
    lockSvg += `
      <rect x="56.5" y="42" width="12" height="13" rx="2.4" fill="#38bdf8" stroke="#0d0f14" stroke-width="2.2" />
      <rect x="60.5" y="45.5" width="4" height="6" rx="1" fill="#0f172a" />
    `;
  }

  let sparklesSvg = '';
  if (tier.id >= 3) {
    const spCol = tier.id === 6
      ? '#67e8f9'
      : tier.id === 5
        ? '#fda4af'
        : tier.id === 4
          ? '#e879f9'
          : '#ffe66d';
    const showTopSparkles = tier.id !== 4 || sub >= 2;
    if (showTopSparkles) {
      sparklesSvg += `
        <path d="M18 14L19.8 17.8L23.6 19.4L19.8 21L18 24.8L16.2 21L12.4 19.4L16.2 17.8Z" fill="${spCol}" stroke="#0d0f14" stroke-width="1.2" stroke-linejoin="round" />
        <path d="M93 9L94.3 11.7L97 12.9L94.3 14.1L93 16.8L91.7 14.1L89 12.9L91.7 11.7Z" fill="${spCol}" />
      `;
    }
    if ((tier.id === 3 && sub >= 1) || (tier.id >= 5 && sub >= 1) || tier.id >= 6) {
      sparklesSvg += `
        <path d="M96 54L97.4 57L100.4 58.2L97.4 59.4L96 62.4L94.6 59.4L91.6 58.2L94.6 57Z" fill="#fde047" />
      `;
    }
    if (lv >= 15) {
      sparklesSvg += `
        <polygon points="10,48 14,42 18,48 14,54" fill="#c084fc" stroke="#0d0f14" stroke-width="1.4" />
        <polygon points="101,40 105,34 109,40 105,46" fill="#22d3ee" stroke="#0d0f14" stroke-width="1.4" />
      `;
    }
    if (lv >= 17) {
      sparklesSvg += `
        <polygon points="56,1 60,7 56,12 52,7" fill="#f472b6" stroke="#0d0f14" stroke-width="1.4" />
        <polygon points="20,14 23,19 20,24 17,19" fill="#fde047" stroke="#0d0f14" stroke-width="1.2" />
      `;
    }
    if (lv >= 19) {
      sparklesSvg += `
        <polygon points="92,14 96,20 92,26 88,20" fill="#67e8f9" stroke="#0d0f14" stroke-width="1.3" />
      `;
    }
  }

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 112 90');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <radialGradient id="${uid}_aura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${p.aura}" />
        <stop offset="100%" stop-color="rgba(0,0,0,0)" />
      </radialGradient>
      <linearGradient id="${uid}_front" x1="36" y1="30" x2="89" y2="75" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="${p.bodyFront}" />
        <stop offset="100%" stop-color="${p.bodyLeft}" />
      </linearGradient>
    </defs>
    ${auraSvg}
    ${handleSvg}
    ${baseShellSvg}
    ${armorSvg}
    ${seamSvg}
    ${lidSvg}
    ${lockSvg}
    ${sparklesSvg}
  `;
  return svg;
}

/** Build a procedural Arcade Vektör armored munitions chest SVG for the hero dock bay. */
export function createArcadeMainChestSvg(className = 'crate-art-svg main-chest-svg') {
  const uid = `mc${++_svgUid}`;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 132 82');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <linearGradient id="${uid}_body" x1="0" y1="30" x2="0" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#5d6b42" />
        <stop offset="56%" stop-color="#434f2e" />
        <stop offset="100%" stop-color="#2c351e" />
      </linearGradient>
      <linearGradient id="${uid}_lidTop" x1="0" y1="14" x2="0" y2="33" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#7c8e58" />
        <stop offset="100%" stop-color="#56663b" />
      </linearGradient>
      <linearGradient id="${uid}_lidFront" x1="0" y1="28" x2="0" y2="41" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#617044" />
        <stop offset="100%" stop-color="#3a4528" />
      </linearGradient>
      <linearGradient id="${uid}_steel" x1="0" y1="14" x2="0" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#64748b" />
        <stop offset="50%" stop-color="#3f4a5c" />
        <stop offset="100%" stop-color="#252d3b" />
      </linearGradient>
      <linearGradient id="${uid}_brass" x1="0" y1="26" x2="0" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#ffe77a" />
        <stop offset="52%" stop-color="#f2b224" />
        <stop offset="100%" stop-color="#b96d0a" />
      </linearGradient>
      <radialGradient id="${uid}_cavity" cx="50%" cy="62%" r="58%">
        <stop offset="0%" stop-color="#fffce0" />
        <stop offset="48%" stop-color="var(--open-rarity-color, #fde047)" />
        <stop offset="100%" stop-color="#1b1408" />
      </radialGradient>
    </defs>

    <!-- Two-layer grounded contact shadow (soft cast + tight AO core) -->
    <ellipse cx="66" cy="75.5" rx="55" ry="5.5" fill="rgba(7, 9, 14, 0.44)" />
    <ellipse cx="66" cy="73.2" rx="48" ry="3.2" fill="rgba(7, 9, 14, 0.80)" />

    <!-- Open lid (hidden until .crate-opened) -->
    <g class="crate-svg-lid-open">
      <path d="M51 11V6.5C51 4.2 52.8 2.5 55.2 2.5H76.8C79.2 2.5 81 4.2 81 6.5V11" stroke="#0d0f14" stroke-width="5.2" stroke-linecap="round" />
      <path d="M51 11V6.5C51 4.2 52.8 2.5 55.2 2.5H76.8C79.2 2.5 81 4.2 81 6.5V11" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round" />
      <polygon points="21,10 111,10 117,33 15,33" fill="#2c241b" stroke="#0d0f14" stroke-width="3.2" stroke-linejoin="round" />
      <polygon points="25,14 107,14 111,30 21,30" fill="#181e28" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round" />
      <rect x="33" y="10" width="9" height="23" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" />
      <rect x="90" y="10" width="9" height="23" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" />
      <rect x="19" y="10" width="12" height="9" rx="1.5" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" />
      <rect x="101" y="10" width="12" height="9" rx="1.5" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" />
      <path d="M27 14H105" stroke="rgba(255,255,255,0.16)" stroke-width="1.4" stroke-linecap="round" />
    </g>

    <!-- Glowing vault interior (shown on .crate-opened) -->
    <g class="crate-svg-cavity">
      <polygon points="16,35 23,26 109,26 116,35" fill="#181c24" stroke="#0d0f14" stroke-width="3" stroke-linejoin="round" />
      <polygon points="21,35 27,29 105,29 111,35" fill="url(#${uid}_cavity)" stroke="#0d0f14" stroke-width="1.6" />
      <path d="M27 31H105" stroke="#fffbe0" stroke-width="1.5" stroke-linecap="round" opacity="0.7" />
    </g>

    <!-- Lower armored chest body -->
    <g class="crate-svg-body">
      <rect x="16" y="34" width="100" height="39" rx="4.5" fill="url(#${uid}_body)" stroke="#0d0f14" stroke-width="3.2" stroke-linejoin="round" />
      <!-- Subtle plank & armor panel seams -->
      <line x1="18" y1="47.5" x2="114" y2="47.5" stroke="rgba(13,15,20,0.42)" stroke-width="1.8" />
      <line x1="18" y1="60.5" x2="114" y2="60.5" stroke="rgba(13,15,20,0.34)" stroke-width="1.6" />
      <line x1="18" y1="36.2" x2="114" y2="36.2" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" />
      <!-- Vertical steel reinforcing straps -->
      <rect x="31" y="34" width="11" height="39" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.4" />
      <rect x="90" y="34" width="11" height="39" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.4" />
      <!-- Brass corner brackets -->
      <path d="M16 61H24V73H19C17.3 73 16 71.7 16 70Z" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.3" stroke-linejoin="round" />
      <path d="M116 61H108V73H113C114.7 73 116 71.7 116 70Z" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.3" stroke-linejoin="round" />
      <path d="M16 34H24V44H16Z" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M116 34H108V44H116Z" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round" />
      <!-- Center tactical stencil emblem -->
      <rect x="55" y="45" width="22" height="17" rx="3" fill="#252e3c" stroke="#0d0f14" stroke-width="2.2" />
      <polygon points="66,48.3 68.1,52.4 72.5,53 69.2,56.1 70,60.3 66,58.2 62,60.3 62.8,56.1 59.5,53 63.9,52.4" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="1.3" stroke-linejoin="round" />
      <!-- Twin front brass latches -->
      <rect x="30" y="37" width="13" height="15" rx="2.4" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.4" />
      <circle cx="36.5" cy="43.5" r="2.1" fill="#181c24" />
      <rect x="35.6" y="44.2" width="1.8" height="4.2" rx="0.6" fill="#181c24" />
      <rect x="89" y="37" width="13" height="15" rx="2.4" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2.4" />
      <circle cx="95.5" cy="43.5" r="2.1" fill="#181c24" />
      <rect x="94.6" y="44.2" width="1.8" height="4.2" rx="0.6" fill="#181c24" />
      <!-- Lower strap rivets -->
      <circle cx="36.5" cy="67" r="1.7" fill="#cbd5e1" stroke="#0d0f14" stroke-width="1" />
      <circle cx="95.5" cy="67" r="1.7" fill="#cbd5e1" stroke="#0d0f14" stroke-width="1" />
      <circle cx="20" cy="67" r="1.4" fill="#fff7b2" stroke="#0d0f14" stroke-width="0.9" />
      <circle cx="112" cy="67" r="1.4" fill="#fff7b2" stroke="#0d0f14" stroke-width="0.9" />
    </g>

    <!-- Closed lid (hidden on .crate-opened) -->
    <g class="crate-svg-closed">
      <g class="crate-svg-lid">
        <!-- Top carry handle -->
        <path d="M51 20V13.5C51 10.6 53.3 8.5 56 8.5H76C78.7 8.5 81 10.6 81 13.5V20" stroke="#0d0f14" stroke-width="6.2" stroke-linecap="round" />
        <path d="M51 20V13.5C51 10.6 53.3 8.5 56 8.5H76C78.7 8.5 81 10.6 81 13.5V20" stroke="#64748b" stroke-width="3.2" stroke-linecap="round" />
        <path d="M55.5 8.5H76.5" stroke="#e2e8f0" stroke-width="1.3" stroke-linecap="round" opacity="0.72" />
        <rect x="46" y="17.5" width="9" height="6" rx="1.6" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2" />
        <rect x="77" y="17.5" width="9" height="6" rx="1.6" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2" />
        <!-- Lid top plane & vertical front fascia -->
        <polygon points="14,31 24,16 108,16 118,31" fill="url(#${uid}_lidTop)" stroke="#0d0f14" stroke-width="3.2" stroke-linejoin="round" />
        <line x1="25" y1="18.5" x2="107" y2="18.5" stroke="rgba(255,255,235,0.34)" stroke-width="1.8" stroke-linecap="round" />
        <rect x="14" y="30" width="104" height="10.5" rx="2.5" fill="url(#${uid}_lidFront)" stroke="#0d0f14" stroke-width="3" stroke-linejoin="round" />
        <line x1="16.5" y1="32.2" x2="115.5" y2="32.2" stroke="rgba(255,255,255,0.20)" stroke-width="1.3" />
        <!-- Lid steel straps -->
        <polygon points="33.5,16 42.5,16 42,31 31,31" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round" />
        <rect x="31" y="30" width="11" height="11" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" />
        <polygon points="89.5,16 98.5,16 101,31 90,31" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" stroke-linejoin="round" />
        <rect x="90" y="30" width="11" height="11" fill="url(#${uid}_steel)" stroke="#0d0f14" stroke-width="2.2" />
        <!-- Upper brass corner guards & clasp tongues -->
        <polygon points="14,31 20,16 27,16 23,31" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round" />
        <polygon points="118,31 112,16 105,16 109,31" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" stroke-linejoin="round" />
        <rect x="30.5" y="35" width="12" height="9" rx="1.8" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" />
        <rect x="89.5" y="35" width="12" height="9" rx="1.8" fill="url(#${uid}_brass)" stroke="#0d0f14" stroke-width="2" />
      </g>
    </g>

    <!-- Glowing rarity seam cracks (shown on .crate-shaking) -->
    <g class="crate-svg-cracks">
      <path d="M16 39.5L42 39.5L46 37L58 40L72 37.5L88 40L116 39.5" stroke="var(--open-rarity-color, #fde047)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M22 39.5H110" stroke="#fffce6" stroke-width="1.4" stroke-linecap="round" />
    </g>

    <!-- Comic spark chips bursting outward on .crate-opened -->
    <g class="crate-svg-splinters">
      <polygon class="splinter-chip c1" points="28,34 36,30 33,38" fill="#ffe26a" stroke="#0d0f14" stroke-width="1.5" stroke-linejoin="round" />
      <polygon class="splinter-chip c2" points="104,34 96,30 99,38" fill="#ffe26a" stroke="#0d0f14" stroke-width="1.5" stroke-linejoin="round" />
      <polygon class="splinter-chip c3" points="50,30 56,22 60,31" fill="var(--open-rarity-color, #fde047)" stroke="#0d0f14" stroke-width="1.5" stroke-linejoin="round" />
      <polygon class="splinter-chip c4" points="82,30 76,22 72,31" fill="var(--open-rarity-color, #fde047)" stroke="#0d0f14" stroke-width="1.5" stroke-linejoin="round" />
    </g>
  `;
  return svg;
}

/** Build a procedural Arcade Vektör tactical breaker/console SVG for the right OTO KASA bay. */
export function createArcadeAutoConsoleSvg(className = 'auto-console-svg') {
  const uid = `ac${++_svgUid}`;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 72 46');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = `
    <defs>
      <linearGradient id="${uid}_housing" x1="0" y1="4" x2="0" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#485366" />
        <stop offset="100%" stop-color="#252d3b" />
      </linearGradient>
    </defs>

    <!-- Contact shadow -->
    <ellipse cx="36" cy="42.5" rx="28" ry="2.8" fill="rgba(7, 9, 14, 0.72)" />

    <!-- Bolted tactical housing -->
    <rect x="6" y="4" width="60" height="37" rx="6" fill="url(#${uid}_housing)" stroke="#0d0f14" stroke-width="3" />
    <line x1="10" y1="6.8" x2="62" y2="6.8" stroke="rgba(255,255,255,0.18)" stroke-width="1.4" stroke-linecap="round" />
    <circle cx="12" cy="10" r="1.7" fill="#94a3b8" stroke="#0d0f14" stroke-width="1.1" />
    <circle cx="60" cy="10" r="1.7" fill="#94a3b8" stroke="#0d0f14" stroke-width="1.1" />
    <circle cx="12" cy="35" r="1.7" fill="#94a3b8" stroke="#0d0f14" stroke-width="1.1" />
    <circle cx="60" cy="35" r="1.7" fill="#94a3b8" stroke="#0d0f14" stroke-width="1.1" />

    <!-- Status LED lens (top-center) -->
    <rect x="27" y="9" width="18" height="6" rx="3" fill="#11161f" stroke="#0d0f14" stroke-width="1.8" />
    <circle class="auto-svg-led" cx="36" cy="12" r="2.2" fill="var(--auto-stop-color, #a855f7)" />

    <!-- Recessed mechanical switch track -->
    <rect class="auto-svg-track" x="18" y="19" width="36" height="15" rx="4.5" fill="#121721" stroke="#0d0f14" stroke-width="2.4" />
    <path d="M23 26.5H49" stroke="rgba(255,255,255,0.08)" stroke-width="2" stroke-linecap="round" />

    <!-- Mechanical lever/rocker (animated via CSS transform) -->
    <g class="auto-svg-lever">
      <rect x="20" y="20.5" width="16" height="12" rx="3" fill="#7c8f4f" stroke="#0d0f14" stroke-width="2.1" />
      <line x1="25" y1="23.5" x2="25" y2="29.5" stroke="rgba(13,15,20,0.45)" stroke-width="1.6" stroke-linecap="round" />
      <line x1="28" y1="23.5" x2="28" y2="29.5" stroke="rgba(13,15,20,0.45)" stroke-width="1.6" stroke-linecap="round" />
      <line x1="31" y1="23.5" x2="31" y2="29.5" stroke="rgba(13,15,20,0.45)" stroke-width="1.6" stroke-linecap="round" />
      <line x1="22.5" y1="22.2" x2="33.5" y2="22.2" stroke="rgba(255,255,230,0.45)" stroke-width="1.2" stroke-linecap="round" />
    </g>

    <!-- Locked padlock overlay (shown only when .is-locked) -->
    <g class="auto-svg-lock">
      <rect x="14" y="15" width="44" height="23" rx="4.5" fill="rgba(15, 20, 30, 0.86)" stroke="#0d0f14" stroke-width="2" />
      <path d="M31.5 25V22.2C31.5 19.8 33.5 18 36 18C38.5 18 40.5 19.8 40.5 22.2V25" stroke="#94a3b8" stroke-width="2.8" stroke-linecap="round" />
      <rect x="28.5" y="24.2" width="15" height="10.8" rx="2.4" fill="#cbd5e1" stroke="#0d0f14" stroke-width="2" />
      <circle cx="36" cy="29" r="1.8" fill="#181c24" />
      <rect x="35.2" y="29.6" width="1.6" height="3" rx="0.5" fill="#181c24" />
    </g>
  `;
  return svg;
}
