import {
  getCrateLevelUpgradeCost,
  getCrateWeightsForLevel,
  getMainCrateGoldCost,
  getUpgradeCost,
  getWeaponDps,
  getWeaponSalvageValue,
  MAX_CRATE_LEVEL,
  RARITIES,
  rollWeaponByWeights,
  UPGRADES,
  WEAPONS_BY_ID,
} from './data.js';
import {
  addWeaponToInventory,
  clearSave,
  createDefaultState,
  getEquippedSlotIndex,
  getMaxBaseHp,
  getWeaponByUid,
  saveState,
  unlockNextSlot,
} from './state.js';

export class UIController {
  constructor(state, engine, onStateReset) {
    this.state = state;
    this.engine = engine;
    this.onStateReset = onStateReset;

    this.activeModalId = null;
    this.activeSlotIndex = null;
    this.crateMode = 'gold'; // 'gold' | 'key'
    this.pendingRoll = null; // { weaponDef, actionType, targetSlotIndex, mergeTargetUid, deltaDps, salvageValue }

    this.elGold = document.getElementById('hud-gold');
    this.elKeys = document.getElementById('hud-keys');
    this.elWave = document.getElementById('hud-wave');
    this.elTotalDps = document.getElementById('hud-total-dps');
    this.elBaseHp = document.getElementById('hud-base-hp');
    this.elBaseFill = document.getElementById('hud-base-fill');
    this.elBossWrap = document.getElementById('boss-bar-wrap');
    this.elBossName = document.getElementById('hud-boss-name');
    this.elBossHp = document.getElementById('hud-boss-hp');
    this.elBossFill = document.getElementById('hud-boss-fill');

    this.elBtnSpeed = document.getElementById('btn-speed');
    this.elBtnSettings = document.getElementById('btn-settings');
    this.elDefeatOverlay = document.getElementById('defeat-overlay');
    this.elBtnRetryWave = document.getElementById('btn-retry-wave');
    this.elToastContainer = document.getElementById('toast-container');
    this.elBadgeArsenal = document.getElementById('badge-arsenal');

    // Main Crate Station elements (Smithing Master style)
    this.elBenchDefault = document.getElementById('bench-default');
    this.elCrateLvBadge = document.getElementById('crate-level-badge');
    this.elCrateOddsHint = document.getElementById('crate-odds-hint');
    this.elBtnUpgradeCrate = document.getElementById('btn-upgrade-crate');
    this.elTabGoldCrate = document.getElementById('tab-gold-crate');
    this.elTabKeyCrate = document.getElementById('tab-key-crate');
    this.elBtnMainCrate = document.getElementById('btn-main-crate');
    this.elMainCrateTitle = document.getElementById('main-crate-title');
    this.elMainCrateCost = document.getElementById('main-crate-cost');
    this.elBtnStartWave = document.getElementById('btn-start-wave');
    this.elChkAutoWave = document.getElementById('chk-auto-wave');

    // Quick Compare Card
    this.elRollCard = document.getElementById('roll-compare-card');
    this.elRollRarity = document.getElementById('roll-rarity-badge');
    this.elRollName = document.getElementById('roll-weapon-name');
    this.elRollDelta = document.getElementById('roll-dps-delta');
    this.elRollSub = document.getElementById('roll-compare-sub');
    this.elBtnRollEquip = document.getElementById('btn-roll-equip');
    this.elBtnRollSalvage = document.getElementById('btn-roll-salvage');

    // Modals
    this.elBackdrop = document.getElementById('modal-backdrop');
    this.elSlotContextBar = document.getElementById('slot-context-bar');
    this.elArsenalList = document.getElementById('arsenal-list');
    this.elUpgradesList = document.getElementById('upgrades-list');
    this.elBtnSummonBoss = document.getElementById('btn-summon-boss');
    this.elBtnResetSave = document.getElementById('btn-reset-save');

    this.bindEvents();
    this.refreshAll();
  }

  bindEvents() {
    this.elBtnSpeed.addEventListener('click', () => {
      this.state.speedMult = this.state.speedMult === 1 ? 2 : 1;
      saveState(this.state);
      this.refreshHud();
      this.showToast(`⚡ Oyun hızı ${this.state.speedMult}x`);
    });

    this.elBtnSettings.addEventListener('click', () => this.openModal('modal-settings'));

    this.elTabGoldCrate.addEventListener('click', () => {
      this.crateMode = 'gold';
      this.refreshBench();
    });

    this.elTabKeyCrate.addEventListener('click', () => {
      this.crateMode = 'key';
      this.refreshBench();
    });

    this.elBtnUpgradeCrate.addEventListener('click', () => this.upgradeCrateLevel());
    this.elBtnMainCrate.addEventListener('click', () => this.rollMainCrate());

    this.elBtnRollEquip.addEventListener('click', () => this.acceptPendingRoll());
    this.elBtnRollSalvage.addEventListener('click', () => this.salvagePendingRoll());

    this.elBtnStartWave.addEventListener('click', () => {
      this.closeModal();
      this.engine.startWave(false);
    });

    this.elChkAutoWave.checked = this.state.autoWave;
    this.elChkAutoWave.addEventListener('change', () => {
      this.state.autoWave = this.elChkAutoWave.checked;
      saveState(this.state);
    });

    this.elBtnRetryWave.addEventListener('click', () => {
      this.engine.retryWave();
    });

    document.querySelectorAll('.nav-btn[data-modal]').forEach((btn) => {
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

    this.elBackdrop.addEventListener('click', () => this.closeModal());
    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => this.closeModal());
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.activeModalId) {
        this.closeModal();
      }
    });

    this.elBtnSummonBoss.addEventListener('click', () => {
      if (this.engine.waveActive) {
        this.showToast('Önce mevcut dalgayı bitir!');
        return;
      }
      if (this.state.keys < 1) {
        this.showToast('Yeterli Dungeon Anahtarı yok!');
        return;
      }
      this.state.keys -= 1;
      saveState(this.state);
      this.closeModal();
      this.engine.startWave(true);
      this.showToast('💀 Özel Boss Dalgası çağrıldı!');
      this.refreshAll();
    });

    this.elBtnResetSave.addEventListener('click', () => {
      clearSave();
      const fresh = createDefaultState();
      this.pendingRoll = null;
      this.closeModal();
      this.onStateReset(fresh);
      this.showToast('🔄 Oyun kaydı sıfırlandı');
    });
  }

  getTotalEquippedDps() {
    let total = 0;
    for (const slot of this.state.slots) {
      if (!slot.unlocked || !slot.weaponUid) continue;
      const w = getWeaponByUid(this.state, slot.weaponUid);
      if (!w) continue;
      const def = WEAPONS_BY_ID[w.weaponId];
      if (def) total += getWeaponDps(def, w.stars);
    }
    return total;
  }

  openSlotPlacement(slotIndex) {
    const slot = this.state.slots[slotIndex];
    if (!slot) return;
    if (!slot.unlocked) {
      this.showToast('🔒 Bu slot kilitli! Yükselt menüsünden yeni slot aç.');
      return;
    }
    this.activeSlotIndex = slotIndex;
    this.engine.selectedSlotIndex = slotIndex;
    this.openModal('modal-arsenal');
  }

  openModal(modalId) {
    this.closeModal(false);
    this.activeModalId = modalId;
    const modal = document.getElementById(modalId);
    if (!modal) return;

    this.elBackdrop.classList.remove('hidden');
    modal.classList.remove('hidden');

    document.querySelectorAll('.nav-btn[data-modal]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-modal') === modalId);
    });

    if (modalId === 'modal-arsenal') this.renderArsenal();
    if (modalId === 'modal-upgrades') this.renderUpgrades();
    if (modalId === 'modal-dungeon') this.refreshDungeonModal();
  }

  closeModal(clearSlot = true) {
    if (this.activeModalId) {
      const prev = document.getElementById(this.activeModalId);
      if (prev) prev.classList.add('hidden');
    }
    this.activeModalId = null;
    this.elBackdrop.classList.add('hidden');
    if (clearSlot) {
      this.activeSlotIndex = null;
      this.engine.selectedSlotIndex = null;
    }
    document.querySelectorAll('.nav-btn[data-modal]').forEach((btn) => btn.classList.remove('active'));
  }

  refreshAll() {
    this.refreshHud();
    this.refreshBench();
    this.refreshWaveControls();
    if (this.activeModalId === 'modal-arsenal') this.renderArsenal();
    if (this.activeModalId === 'modal-upgrades') this.renderUpgrades();
    if (this.activeModalId === 'modal-dungeon') this.refreshDungeonModal();
  }

  refreshHud() {
    this.elGold.textContent = this.state.gold.toLocaleString('tr-TR');
    this.elKeys.textContent = String(this.state.keys);
    this.elWave.textContent = String(this.state.wave);
    this.elTotalDps.textContent = `${this.getTotalEquippedDps().toLocaleString('tr-TR')} DPS`;

    const maxHp = getMaxBaseHp(this.state);
    const curHp = Math.max(0, Math.round(this.engine.baseHp));
    this.elBaseHp.textContent = `${curHp} / ${maxHp}`;
    this.elBaseFill.style.width = `${Math.max(0, Math.min(100, (curHp / maxHp) * 100))}%`;

    this.elBtnSpeed.textContent = `${this.state.speedMult}x`;
    this.elBtnSpeed.classList.toggle('active', this.state.speedMult === 2);

    const unequipped = this.state.inventory.filter((w) => getEquippedSlotIndex(this.state, w.uid) === -1).length;
    this.elBadgeArsenal.textContent = String(unequipped);
    this.elBadgeArsenal.classList.toggle('hidden', unequipped === 0);

    // Keep bench affordability synced when coins roll in!
    this.refreshBench();
  }

  refreshWaveControls() {
    const busy = this.engine.waveActive || this.engine.defeated;
    this.elBtnStartWave.disabled = busy;
    if (busy) {
      this.elBtnStartWave.textContent = '⚔️ Savaşta';
    } else if (this.state.wave % 10 === 0) {
      this.elBtnStartWave.textContent = `💀 Boss ${this.state.wave}`;
    } else {
      this.elBtnStartWave.textContent = `⚔️ Dalga ${this.state.wave}`;
    }
  }

  refreshBench() {
    const showRoll = Boolean(this.pendingRoll);
    this.elBenchDefault.classList.toggle('hidden', showRoll);
    this.elRollCard.classList.toggle('hidden', !showRoll);

    if (showRoll) return;

    const lv = this.state.crateLevel || 1;
    const weights = getCrateWeightsForLevel(lv, this.crateMode === 'key');
    const totalW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
    const epicPct = Math.round(((weights.epic || 0) / totalW) * 100);
    const legPct = Math.round((((weights.legendary || 0) + (weights.mythic || 0)) / totalW) * 100);

    this.elCrateLvBadge.textContent = `Sv. ${lv}`;
    this.elCrateOddsHint.textContent = `Epik %${epicPct} • Efs+ %${legPct}`;

    const isMaxLv = lv >= MAX_CRATE_LEVEL;
    const upgCost = getCrateLevelUpgradeCost(lv);
    this.elBtnUpgradeCrate.disabled = isMaxLv || this.state.gold < upgCost;
    this.elBtnUpgradeCrate.textContent = isMaxLv ? 'MAX SV.' : `🪙 ${upgCost} Yükselt`;

    this.elTabGoldCrate.classList.toggle('active', this.crateMode === 'gold');
    this.elTabKeyCrate.classList.toggle('key-active', this.crateMode === 'key');

    const isKey = this.crateMode === 'key';
    this.elBtnMainCrate.classList.toggle('key-mode', isKey);
    if (isKey) {
      this.elMainCrateTitle.textContent = 'BOSS KASASI AÇ';
      this.elMainCrateCost.textContent = `🔑 1 (${this.state.keys})`;
      this.elBtnMainCrate.disabled = this.state.keys < 1;
    } else {
      const goldCost = getMainCrateGoldCost(lv, this.state.crateOpens || 0);
      this.elMainCrateTitle.textContent = 'KASA AÇ';
      this.elMainCrateCost.textContent = `🪙 ${goldCost}`;
      this.elBtnMainCrate.disabled = this.state.gold < goldCost;
    }
  }

  upgradeCrateLevel() {
    const lv = this.state.crateLevel || 1;
    if (lv >= MAX_CRATE_LEVEL) return;
    const cost = getCrateLevelUpgradeCost(lv);
    if (this.state.gold < cost) return;

    this.state.gold -= cost;
    this.state.crateLevel = lv + 1;
    saveState(this.state);
    this.showToast(`📦 Kasa Seviye ${this.state.crateLevel} oldu! Nadir silah şansı arttı!`);
    this.refreshHud();
  }

  rollMainCrate() {
    if (this.pendingRoll) return;
    const lv = this.state.crateLevel || 1;
    const isKey = this.crateMode === 'key';

    if (isKey) {
      if (this.state.keys < 1) return;
      this.state.keys -= 1;
    } else {
      const cost = getMainCrateGoldCost(lv, this.state.crateOpens || 0);
      if (this.state.gold < cost) return;
      this.state.gold -= cost;
      this.state.crateOpens = (this.state.crateOpens || 0) + 1;
    }

    const weights = getCrateWeightsForLevel(lv, isKey);
    const rolled = rollWeaponByWeights(weights);
    const rolledDps = getWeaponDps(rolled, 1);
    const salvageValue = getWeaponSalvageValue(rolled, 1);

    // Determine best smart action (Empty slot -> Deploy, Same 1-star gun -> Star Merge, Full -> Replace Weakest)
    const emptySlot = this.state.slots.find((s) => s.unlocked && !s.weaponUid);
    const mergeCandidate = this.state.inventory.find((w) => w.weaponId === rolled.id && w.stars === 1);

    let actionType = 'deploy';
    let targetSlotIndex = -1;
    let mergeTargetUid = null;
    let deltaDps = rolledDps;
    let subText = '';
    let actionLabel = '';

    if (emptySlot) {
      actionType = 'deploy';
      targetSlotIndex = emptySlot.index;
      deltaDps = rolledDps;
      subText = `${rolledDps} DPS • Komutan Slot #${emptySlot.index + 1}'e koşup kuracak`;
      actionLabel = `✅ Sahaya Kur (Slot #${emptySlot.index + 1})`;
    } else if (mergeCandidate) {
      actionType = 'merge';
      mergeTargetUid = mergeCandidate.uid;
      const oldDps = getWeaponDps(rolled, 1);
      const newDps = getWeaponDps(rolled, 2);
      deltaDps = newDps - oldDps;
      subText = `Mevcut ${rolled.name} ★1 → ★2 olacak (${newDps} DPS)`;
      actionLabel = '⭐ Birleştir (★2)';
    } else {
      // Find weakest equipped slot
      let weakestSlot = null;
      let weakestDps = Infinity;
      let weakestName = '';
      for (const s of this.state.slots) {
        if (!s.unlocked || !s.weaponUid) continue;
        const inst = getWeaponByUid(this.state, s.weaponUid);
        const def = inst ? WEAPONS_BY_ID[inst.weaponId] : null;
        if (!def) continue;
        const dps = getWeaponDps(def, inst.stars);
        if (dps < weakestDps) {
          weakestDps = dps;
          weakestSlot = s;
          weakestName = def.name;
        }
      }
      actionType = 'replace';
      targetSlotIndex = weakestSlot ? weakestSlot.index : 0;
      deltaDps = rolledDps - (weakestSlot ? weakestDps : 0);
      subText = `${rolledDps} DPS • ${weakestName} (${weakestDps} DPS) ile değiştir`;
      actionLabel = '🔄 En Zayıfla Değiştir';
    }

    this.pendingRoll = {
      weaponDef: rolled,
      actionType,
      targetSlotIndex,
      mergeTargetUid,
      deltaDps,
      salvageValue,
    };

    const rar = RARITIES[rolled.rarity];
    this.elRollRarity.textContent = rar.label;
    this.elRollRarity.style.color = rar.color;
    this.elRollCard.style.borderColor = rar.color;
    this.elRollName.textContent = rolled.name;
    this.elRollDelta.textContent = deltaDps >= 0 ? `+${deltaDps} DPS ▲` : `${deltaDps} DPS ▼`;
    this.elRollDelta.classList.toggle('negative', deltaDps < 0);
    this.elRollSub.textContent = subText;
    this.elBtnRollEquip.textContent = actionLabel;
    this.elBtnRollSalvage.textContent = `♻️ Parçala (+${salvageValue} 🪙)`;

    saveState(this.state);
    this.refreshHud();
  }

  acceptPendingRoll() {
    if (!this.pendingRoll) return;
    const r = this.pendingRoll;
    const rar = RARITIES[r.weaponDef.rarity];

    if (r.actionType === 'deploy') {
      const created = addWeaponToInventory(this.state, r.weaponDef.id);
      this.state.slots[r.targetSlotIndex].weaponUid = created.uid;
      this.engine.sendCommanderToSlot(r.targetSlotIndex, rar.color);
      this.showToast(`🏃 Komutan ${r.weaponDef.name} kuruyor!`);
    } else if (r.actionType === 'merge') {
      const target = getWeaponByUid(this.state, r.mergeTargetUid);
      if (target) {
        target.stars += 1;
        const eqIdx = getEquippedSlotIndex(this.state, target.uid);
        if (eqIdx !== -1) this.engine.sendCommanderToSlot(eqIdx, rar.color);
        this.showToast(`⭐ ${r.weaponDef.name} ${target.stars} Yıldız oldu!`);
      }
    } else if (r.actionType === 'replace') {
      const created = addWeaponToInventory(this.state, r.weaponDef.id);
      this.state.slots[r.targetSlotIndex].weaponUid = created.uid;
      this.engine.sendCommanderToSlot(r.targetSlotIndex, rar.color);
      this.showToast(`🔄 Komutan Slot #${r.targetSlotIndex + 1} silahını değiştirdi!`);
    }

    this.pendingRoll = null;
    saveState(this.state);
    this.refreshHud();
  }

  salvagePendingRoll() {
    if (!this.pendingRoll) return;
    const val = this.pendingRoll.salvageValue;
    this.state.gold += val;
    this.pendingRoll = null;
    saveState(this.state);
    this.showToast(`♻️ Silah parçalandı: +${val} 🪙`);
    this.refreshHud();
  }

  updateBossBar(boss) {
    if (!boss) {
      this.elBossWrap.classList.add('hidden');
      return;
    }
    this.elBossWrap.classList.remove('hidden');
    this.elBossName.textContent = `💀 ${boss.name.toUpperCase()}`;
    const hp = Math.max(0, Math.round(boss.hp));
    this.elBossHp.textContent = `${hp} / ${boss.maxHp}`;
    this.elBossFill.style.width = `${Math.max(0, Math.min(100, (hp / boss.maxHp) * 100))}%`;
  }

  showDefeat(show) {
    this.elDefeatOverlay.classList.toggle('hidden', !show);
  }

  refreshDungeonModal() {
    this.elBtnSummonBoss.disabled = this.state.keys < 1 || this.engine.waveActive;
    this.elBtnSummonBoss.textContent =
      this.state.keys >= 1
        ? `🔑 1 Anahtarla Boss Çağır (Mevcut: ${this.state.keys})`
        : '🔑 Her 10. dalgada Büyük Boss’tan düşer';
  }

  renderArsenal() {
    if (this.activeSlotIndex !== null) {
      const slot = this.state.slots[this.activeSlotIndex];
      const curWeapon = slot?.weaponUid ? getWeaponByUid(this.state, slot.weaponUid) : null;
      const curDef = curWeapon ? WEAPONS_BY_ID[curWeapon.weaponId] : null;

      this.elSlotContextBar.classList.remove('hidden');
      this.elSlotContextBar.innerHTML = '';
      const txt = document.createElement('span');
      txt.textContent = curDef
        ? `Slot #${slot.index + 1}: ${curDef.name} (${'★'.repeat(curWeapon.stars)})`
        : `Slot #${slot.index + 1} seçili — yerleştirmek istediğin silaha dokun`;
      this.elSlotContextBar.appendChild(txt);

      if (curWeapon) {
        const unequipBtn = document.createElement('button');
        unequipBtn.type = 'button';
        unequipBtn.className = 'buy-btn secondary-btn';
        unequipBtn.textContent = 'Kaldır';
        unequipBtn.addEventListener('click', () => {
          slot.weaponUid = null;
          saveState(this.state);
          this.refreshHud();
          this.renderArsenal();
        });
        this.elSlotContextBar.appendChild(unequipBtn);
      }
    } else {
      this.elSlotContextBar.classList.add('hidden');
    }

    const sorted = [...this.state.inventory].sort((a, b) => {
      const da = getWeaponDps(WEAPONS_BY_ID[a.weaponId], a.stars);
      const db = getWeaponDps(WEAPONS_BY_ID[b.weaponId], b.stars);
      return db - da;
    });

    const frag = document.createDocumentFragment();
    for (const item of sorted) {
      const def = WEAPONS_BY_ID[item.weaponId];
      if (!def) continue;
      const rar = RARITIES[def.rarity];
      const equippedIdx = getEquippedSlotIndex(this.state, item.uid);

      const duplicate =
        item.stars < 5
          ? this.state.inventory.find(
              (other) => other.uid !== item.uid && other.weaponId === item.weaponId && other.stars === item.stars
            )
          : null;

      const row = document.createElement('div');
      row.className = `arsenal-item rarity-${def.rarity}`;

      const info = document.createElement('div');
      info.className = 'arsenal-info';
      const h3 = document.createElement('h3');
      const tag = document.createElement('span');
      tag.className = 'rarity-tag';
      tag.style.color = rar.color;
      tag.textContent = rar.label;
      h3.append(tag, document.createTextNode(` ${def.name} ${'★'.repeat(item.stars)}`));

      const p = document.createElement('p');
      const statusTxt = equippedIdx !== -1 ? ` • Slot #${equippedIdx + 1}'de` : ' • Beklemede';
      p.textContent = `${getWeaponDps(def, item.stars)} DPS${statusTxt}`;
      info.append(h3, p);

      const actions = document.createElement('div');
      actions.className = 'arsenal-actions';

      if (duplicate) {
        const mergeBtn = document.createElement('button');
        mergeBtn.type = 'button';
        mergeBtn.className = 'buy-btn key-btn';
        mergeBtn.textContent = `★${item.stars + 1} Birleştir`;
        mergeBtn.addEventListener('click', () => this.mergeWeapons(item.uid, duplicate.uid));
        actions.appendChild(mergeBtn);
      }

      if (this.activeSlotIndex !== null) {
        const placeBtn = document.createElement('button');
        placeBtn.type = 'button';
        placeBtn.className = 'buy-btn';
        placeBtn.textContent = equippedIdx === this.activeSlotIndex ? 'Takılı' : 'Yerleştir';
        placeBtn.disabled = equippedIdx === this.activeSlotIndex;
        placeBtn.addEventListener('click', () => this.equipWeaponToSlot(item.uid, this.activeSlotIndex, rar.color));
        actions.appendChild(placeBtn);
      } else if (equippedIdx === -1) {
        const emptySlot = this.state.slots.find((s) => s.unlocked && !s.weaponUid);
        if (emptySlot) {
          const quickBtn = document.createElement('button');
          quickBtn.type = 'button';
          quickBtn.className = 'buy-btn';
          quickBtn.textContent = 'Sahaya Koy';
          quickBtn.addEventListener('click', () => this.equipWeaponToSlot(item.uid, emptySlot.index, rar.color));
          actions.appendChild(quickBtn);
        }
      }

      row.append(info, actions);
      frag.appendChild(row);
    }

    this.elArsenalList.replaceChildren(frag);
  }

  equipWeaponToSlot(weaponUid, slotIndex, color = '#38e8ff') {
    const prevIdx = getEquippedSlotIndex(this.state, weaponUid);
    if (prevIdx !== -1) {
      this.state.slots[prevIdx].weaponUid = null;
    }
    this.state.slots[slotIndex].weaponUid = weaponUid;
    this.engine.sendCommanderToSlot(slotIndex, color);
    saveState(this.state);
    this.refreshHud();
    this.renderArsenal();
    this.showToast(`🏃 Komutan Slot #${slotIndex + 1} üzerine kuruyor!`);
  }

  mergeWeapons(keepUid, sacrificeUid) {
    const keep = getWeaponByUid(this.state, keepUid);
    const sacrifice = getWeaponByUid(this.state, sacrificeUid);
    if (!keep || !sacrifice) return;

    const sacSlot = getEquippedSlotIndex(this.state, sacrificeUid);
    if (sacSlot !== -1) {
      this.state.slots[sacSlot].weaponUid = null;
    }
    keep.stars += 1;
    this.state.inventory = this.state.inventory.filter((w) => w.uid !== sacrificeUid);
    saveState(this.state);
    this.refreshHud();
    this.renderArsenal();
    this.showToast(`⭐ Silah ${keep.stars} Yıldız oldu!`);
  }

  renderUpgrades() {
    const frag = document.createDocumentFragment();
    for (const upg of UPGRADES) {
      const level = this.state.upgrades[upg.id] || 0;
      const isMax = level >= upg.maxLevel;
      const cost = getUpgradeCost(upg, level);
      const canAfford = !isMax && this.state.gold >= cost;

      const row = document.createElement('div');
      row.className = 'upgrade-item';

      const info = document.createElement('div');
      info.className = 'upgrade-info';
      const h3 = document.createElement('h3');
      h3.textContent = `${upg.name} (Sv. ${level}/${upg.maxLevel})`;
      const p = document.createElement('p');
      p.textContent = upg.desc;
      info.append(h3, p);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'buy-btn';
      btn.disabled = !canAfford;
      btn.textContent = isMax ? 'MAX' : `🪙 ${cost}`;
      btn.addEventListener('click', () => this.buyUpgrade(upg));

      row.append(info, btn);
      frag.appendChild(row);
    }
    this.elUpgradesList.replaceChildren(frag);
  }

  buyUpgrade(upg) {
    const level = this.state.upgrades[upg.id] || 0;
    if (level >= upg.maxLevel) return;
    const cost = getUpgradeCost(upg, level);
    if (this.state.gold < cost) return;

    this.state.gold -= cost;
    this.state.upgrades[upg.id] = level + 1;

    if (upg.id === 'slots') {
      unlockNextSlot(this.state);
      this.showToast('✨ Yeni silah slotu açıldı!');
    } else if (upg.id === 'drone') {
      this.engine.syncDrones();
      this.showToast('🤖 Toplayıcı Drone aktif edildi!');
    } else if (upg.id === 'baseHp') {
      this.engine.healBaseToMax();
      this.showToast('🛡️ Üs zırhı güçlendirildi ve onarıldı!');
    } else {
      this.showToast(`⚡ ${upg.name} yükseltildi!`);
    }

    saveState(this.state);
    this.refreshHud();
    this.renderUpgrades();
  }

  showToast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    this.elToastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 2400);
  }
}
