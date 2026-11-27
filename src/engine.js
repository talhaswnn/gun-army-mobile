import { ENEMY_TYPES, WEAPONS_BY_ID } from './data.js';
import { getMaxBaseHp, getWeaponByUid } from './state.js';

export const WORLD_W = 390;
export const WORLD_H = 400;
export const ROAD_LEFT = 128;
export const ROAD_RIGHT = 262;
export const BASE_Y = 366;

export function getSlotPosition(slot) {
  const x = slot.side === 'left' ? 66 : WORLD_W - 66;
  const startY = 42;
  const spacingY = 56;
  const y = startY + slot.row * spacingY;
  return { x, y };
}

export class GameEngine {
  constructor(state, callbacks) {
    this.state = state;
    this.callbacks = callbacks;

    this.baseHp = getMaxBaseHp(state);
    this.waveActive = false;
    this.isBossWave = false;
    this.defeated = false;
    this.autoWaveTimer = 0;

    this.spawnQueue = [];
    this.spawnTimer = 0;

    this.enemies = [];
    this.projectiles = [];
    this.particles = [];
    this.drops = [];
    this.floatingTexts = [];

    this.turretRuntime = Array.from({ length: 12 }, () => ({
      angle: 0,
      cooldown: 0,
      recoil: 0,
      flash: 0,
    }));

    // Autonomous Commander: sprints to deploy weapons, collects chests & coins automatically!
    this.commander = {
      x: WORLD_W / 2,
      y: BASE_Y - 36,
      vx: 0,
      vy: 0,
      facing: -Math.PI / 2,
      bob: 0,
      carryingColor: null,
      deployQueue: [], // [{ x, y, slotX, slotY, color }]
      patrolDir: 1,
    };

    this.drones = [];
    this.syncDrones();

    this.screenShake = 0;
    this.time = 0;
    this.selectedSlotIndex = null;
  }

  syncDrones() {
    const count = this.state.upgrades.drone || 0;
    while (this.drones.length < count) {
      const idx = this.drones.length;
      this.drones.push({
        x: WORLD_W / 2 + (idx - 1) * 40,
        y: BASE_Y - 80,
        angle: idx * 2.1,
      });
    }
    if (this.drones.length > count) {
      this.drones.length = count;
    }
  }

  healBaseToMax() {
    this.baseHp = getMaxBaseHp(this.state);
    this.callbacks.onHudDirty();
  }

  sendCommanderToSlot(slotIndex, weaponColor = '#38e8ff') {
    const slot = this.state.slots[slotIndex];
    if (!slot) return;
    const pos = getSlotPosition(slot);
    const offsetX = slot.side === 'left' ? 34 : -34;
    this.commander.deployQueue.push({
      x: pos.x + offsetX,
      y: pos.y,
      slotX: pos.x,
      slotY: pos.y,
      color: weaponColor,
    });
  }

  startWave(forceBoss = false) {
    if (this.waveActive || this.defeated) return false;
    this.waveActive = true;
    this.defeated = false;
    this.autoWaveTimer = 0;
    this.baseHp = getMaxBaseHp(this.state);

    const w = this.state.wave;
    this.isBossWave = forceBoss || w % 10 === 0;
    this.isSummonedBoss = forceBoss;
    this.spawnQueue = [];

    if (forceBoss) {
      this.spawnQueue.push({ type: 'boss', delay: 0.4, scale: Math.pow(1.24, w - 1) });
      const escort = 4 + Math.min(8, Math.floor(w / 2));
      for (let i = 0; i < escort; i++) {
        this.spawnQueue.push({
          type: i % 2 === 0 ? 'armored' : 'runner',
          delay: 0.65,
          scale: Math.pow(1.18, w - 1),
        });
      }
    } else {
      const count = 6 + Math.min(34, Math.floor(w * 2.3));
      const hpScale = Math.pow(1.22, w - 1);
      for (let i = 0; i < count; i++) {
        let type = 'walker';
        const r = Math.random();
        if (w >= 3 && r < 0.25) type = 'runner';
        else if (w >= 4 && r > 0.76) type = 'armored';
        const baseDelay = Math.max(0.28, 1.0 - w * 0.035);
        this.spawnQueue.push({ type, delay: baseDelay * (0.7 + Math.random() * 0.6), scale: hpScale });
      }
      if (this.isBossWave) {
        this.spawnQueue.push({ type: 'boss', delay: 1.2, scale: Math.pow(1.25, w - 1) });
      }
    }

    this.spawnTimer = 0.2;
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
    return true;
  }

  retryWave() {
    this.enemies = [];
    this.projectiles = [];
    this.spawnQueue = [];
    this.waveActive = false;
    this.defeated = false;
    this.baseHp = getMaxBaseHp(this.state);
    this.callbacks.onDefeatHidden();
    this.callbacks.onWaveStateChanged();
    this.callbacks.onHudDirty();
  }

  update(rawDt) {
    const dt = Math.min(rawDt, 0.05) * (this.state.speedMult || 1);
    this.time += dt;
    if (this.screenShake > 0) this.screenShake = Math.max(0, this.screenShake - rawDt * 18);

    this.updateCommanderAI(dt);
    this.updateDrones(dt);
    this.updateDrops(dt);
    this.updateParticles(dt);
    this.updateFloatingTexts(dt);
    this.updateProjectiles(dt);

    if (this.defeated) return;

    if (!this.waveActive && this.state.autoWave) {
      this.autoWaveTimer += rawDt;
      if (this.autoWaveTimer >= 1.5) {
        this.startWave(false);
      }
    }

    if (this.waveActive) {
      this.updateSpawner(dt);
      this.updateEnemies(dt);
      this.updateTurrets(dt);
      this.checkWaveComplete();
    } else {
      for (const rt of this.turretRuntime) {
        rt.recoil = Math.max(0, rt.recoil - dt * 28);
        rt.flash = Math.max(0, rt.flash - dt * 10);
      }
    }
  }

  updateCommanderAI(dt) {
    const c = this.commander;
    const speed = 155 + (this.state.upgrades.speed || 0) * 26;

    // Priority 1: Deliver / install newly rolled weapon
    if (c.deployQueue.length > 0) {
      const task = c.deployQueue[0];
      c.carryingColor = task.color;
      const dx = task.x - c.x;
      const dy = task.y - c.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 10) {
        this.burstParticles(task.slotX, task.slotY, task.color, 10);
        c.deployQueue.shift();
        c.carryingColor = null;
      } else {
        const rush = speed * 1.35;
        c.vx = (dx / dist) * rush;
        c.vy = (dy / dist) * rush;
        c.facing = Math.atan2(dy, dx);
        c.bob += dt * 18;
      }
    } else {
      c.carryingColor = null;
      // Priority 2: Boss Chest, Priority 3: Nearest Coin
      let targetDrop = this.drops.find((d) => d.kind === 'chest') || null;
      if (!targetDrop && this.drops.length > 0) {
        let bestDist = Infinity;
        for (const d of this.drops) {
          const dist = Math.hypot(d.x - c.x, d.y - c.y);
          if (dist < bestDist) {
            bestDist = dist;
            targetDrop = d;
          }
        }
      }

      if (targetDrop) {
        const dx = targetDrop.x - c.x;
        const dy = targetDrop.y - c.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        c.vx = (dx / dist) * speed;
        c.vy = (dy / dist) * speed;
        c.facing = Math.atan2(dy, dx);
        c.bob += dt * 14;
      } else {
        // Calmly patrol near base gate
        const homeY = BASE_Y - 32;
        const targetX = WORLD_W / 2 + Math.sin(this.time * 0.9) * 44;
        const dx = targetX - c.x;
        const dy = homeY - c.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          const patrolSpd = speed * 0.45;
          c.vx = (dx / dist) * patrolSpd;
          c.vy = (dy / dist) * patrolSpd;
          c.facing = Math.atan2(dy, dx);
          c.bob += dt * 8;
        } else {
          c.vx *= 0.7;
          c.vy *= 0.7;
        }
      }
    }

    c.x = Math.max(24, Math.min(WORLD_W - 24, c.x + c.vx * dt));
    c.y = Math.max(28, Math.min(BASE_Y - 14, c.y + c.vy * dt));
  }

  updateDrones(dt) {
    const speed = 220;
    for (let i = 0; i < this.drones.length; i++) {
      const d = this.drones[i];
      d.angle += dt * 3;
      let best = null;
      let bestDist = Infinity;
      for (const drop of this.drops) {
        const dist = Math.hypot(drop.x - d.x, drop.y - d.y);
        if (dist < bestDist) {
          bestDist = dist;
          best = drop;
        }
      }
      if (best) {
        const dx = best.x - d.x;
        const dy = best.y - d.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        d.x += (dx / dist) * speed * dt;
        d.y += (dy / dist) * speed * dt;
      } else {
        const tx = this.commander.x + Math.cos(d.angle + i * 2.1) * 38;
        const ty = this.commander.y + Math.sin(d.angle + i * 2.1) * 38;
        d.x += (tx - d.x) * Math.min(1, dt * 4);
        d.y += (ty - d.y) * Math.min(1, dt * 4);
      }
    }
  }

  updateDrops(dt) {
    const collectRadius = 17;

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      if (d.bounce > 0) {
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        d.vx *= 0.92;
        d.vy *= 0.92;
        d.bounce = Math.max(0, d.bounce - dt * 2.2);
      }

      let dist = Math.hypot(this.commander.x - d.x, this.commander.y - d.y);

      for (const drone of this.drones) {
        const dd = Math.hypot(drone.x - d.x, drone.y - d.y);
        if (dd < dist) {
          dist = dd;
        }
      }

      if (dist < collectRadius) {
        if (d.kind === 'coin') {
          this.state.gold += d.value;
          this.spawnFloatingText(d.x, d.y - 8, `+${d.value}🪙`, '#fde047');
        } else if (d.kind === 'chest') {
          this.state.gold += d.goldValue;
          this.state.keys += d.keyValue;
          const keyTxt = d.keyValue > 0 ? ` +${d.keyValue}🔑` : '';
          this.spawnFloatingText(d.x, d.y - 12, `+${d.goldValue}🪙${keyTxt}`, '#38e8ff');
          this.callbacks.onToast(
            d.keyValue > 0
              ? `🎁 Boss Sandığı açıldı! +${d.goldValue} Altın, +${d.keyValue} Boss Anahtarı`
              : `🎁 Boss Sandığı açıldı! +${d.goldValue} Altın`
          );
          this.burstParticles(d.x, d.y, '#38e8ff', 14);
        }
        this.drops.splice(i, 1);
        this.callbacks.onHudDirty();
        this.callbacks.onSaveRequest();
      }
    }
  }

  updateSpawner(dt) {
    if (this.spawnQueue.length === 0) return;
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      const next = this.spawnQueue.shift();
      this.spawnEnemy(next.type, next.scale);
      this.spawnTimer = this.spawnQueue.length > 0 ? this.spawnQueue[0].delay : 0;
    }
  }

  spawnEnemy(typeId, hpScale) {
    const def = ENEMY_TYPES[typeId] || ENEMY_TYPES.walker;
    const lanePad = def.radius + 10;
    const x = ROAD_LEFT + lanePad + Math.random() * (ROAD_RIGHT - ROAD_LEFT - lanePad * 2);
    const maxHp = Math.round(def.hp * hpScale);
    this.enemies.push({
      id: Math.random(),
      typeId,
      name: def.name,
      x,
      y: -def.radius - 10,
      radius: def.radius,
      speed: def.speed,
      hp: maxHp,
      maxHp,
      reward: Math.max(1, Math.round(def.reward * Math.pow(1.13, this.state.wave - 1))),
      damage: def.damage,
      color: def.color,
      shirtColor: def.shirtColor,
      helmet: Boolean(def.helmet),
      isBoss: Boolean(def.isBoss),
      hitFlash: 0,
      wobble: Math.random() * Math.PI * 2,
    });
  }

  updateEnemies(dt) {
    let bossRef = null;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      e.y += e.speed * dt;
      e.wobble += dt * (e.isBoss ? 4 : 8);
      if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 8);

      if (e.isBoss) bossRef = e;

      if (e.y + e.radius >= BASE_Y) {
        this.baseHp = Math.max(0, this.baseHp - e.damage);
        this.screenShake = 8;
        this.burstParticles(e.x, BASE_Y, '#ff5666', 10);
        this.enemies.splice(i, 1);
        this.callbacks.onHudDirty();
        if (this.baseHp <= 0) {
          this.defeated = true;
          this.waveActive = false;
          this.callbacks.onDefeatShown();
          return;
        }
      }
    }
    this.callbacks.onBossUpdate(bossRef);
  }

  updateTurrets(dt) {
    for (let i = 0; i < this.state.slots.length; i++) {
      const slot = this.state.slots[i];
      const rt = this.turretRuntime[i];
      rt.recoil = Math.max(0, rt.recoil - dt * 32);
      rt.flash = Math.max(0, rt.flash - dt * 12);

      if (!slot.unlocked || !slot.weaponUid) continue;
      const weaponInst = getWeaponByUid(this.state, slot.weaponUid);
      if (!weaponInst) continue;
      const def = WEAPONS_BY_ID[weaponInst.weaponId];
      if (!def) continue;

      rt.cooldown -= dt;
      const pos = getSlotPosition(slot);

      let target = null;
      let bestY = -Infinity;
      for (const e of this.enemies) {
        const dist = Math.hypot(e.x - pos.x, e.y - pos.y);
        if (dist <= def.range && e.y > bestY) {
          bestY = e.y;
          target = e;
        }
      }

      if (target) {
        const desiredAngle = Math.atan2(target.y - pos.y, target.x - pos.x);
        rt.angle = desiredAngle;
        if (rt.cooldown <= 0) {
          rt.cooldown = 1 / def.fireRate;
          rt.recoil = 5;
          rt.flash = 1;
          this.fireWeapon(pos, desiredAngle, def, weaponInst.stars);
        }
      } else {
        rt.angle = slot.side === 'left' ? 0 : Math.PI;
      }
    }
  }

  fireWeapon(pos, baseAngle, def, stars) {
    const starMult = 1 + (stars - 1) * 0.55;
    const damage = Math.round(def.damage * starMult);
    const muzzleX = pos.x + Math.cos(baseAngle) * (def.barrelLen + 4);
    const muzzleY = pos.y + Math.sin(baseAngle) * (def.barrelLen + 4);

    for (let p = 0; p < def.pellets; p++) {
      const spreadOffset = (Math.random() - 0.5) * def.spread * 2;
      const ang = baseAngle + spreadOffset;
      this.projectiles.push({
        x: muzzleX,
        y: muzzleY,
        vx: Math.cos(ang) * def.projectileSpeed,
        vy: Math.sin(ang) * def.projectileSpeed,
        damage,
        color: def.projectileColor,
        splash: def.splash,
        pierceLeft: def.pierce,
        hitIds: new Set(),
        isRocket: def.splash > 0,
        life: 1.2,
      });
    }
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;

      if (p.life <= 0 || p.x < -30 || p.x > WORLD_W + 30 || p.y < -40 || p.y > WORLD_H + 30) {
        this.projectiles.splice(i, 1);
        continue;
      }

      let consumed = false;
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        if (p.hitIds.has(e.id)) continue;
        const dist = Math.hypot(e.x - p.x, e.y - p.y);
        if (dist <= e.radius + (p.isRocket ? 8 : 5)) {
          p.hitIds.add(e.id);
          if (p.splash > 0) {
            this.applySplashDamage(p.x, p.y, p.splash, p.damage);
            consumed = true;
            break;
          } else {
            this.damageEnemy(j, p.damage, p.color);
            if (p.pierceLeft > 0) {
              p.pierceLeft -= 1;
            } else {
              consumed = true;
              break;
            }
          }
        }
      }

      if (consumed) {
        this.projectiles.splice(i, 1);
      }
    }
  }

  applySplashDamage(cx, cy, radius, damage) {
    this.screenShake = Math.max(this.screenShake, 5);
    this.burstParticles(cx, cy, '#fb923c', 16);
    this.burstParticles(cx, cy, '#fef08a', 8);
    for (let j = this.enemies.length - 1; j >= 0; j--) {
      const e = this.enemies[j];
      if (Math.hypot(e.x - cx, e.y - cy) <= radius + e.radius) {
        this.damageEnemy(j, damage, '#fb923c');
      }
    }
  }

  damageEnemy(index, amount, color) {
    const e = this.enemies[index];
    if (!e) return;
    e.hp -= amount;
    e.hitFlash = 1;
    this.spawnFloatingText(e.x + (Math.random() - 0.5) * 14, e.y - e.radius, `${amount}`, color);

    if (e.hp <= 0) {
      this.onEnemyKilled(e);
      this.enemies.splice(index, 1);
    }
  }

  onEnemyKilled(e) {
    this.burstParticles(e.x, e.y, e.color, e.isBoss ? 24 : 8);

    const coinPieces = e.isBoss ? 6 : 1;
    const perCoin = Math.max(1, Math.round(e.reward / coinPieces));
    for (let k = 0; k < coinPieces; k++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 28 + Math.random() * 52;
      this.drops.push({
        kind: 'coin',
        x: e.x,
        y: e.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        bounce: 1,
        value: perCoin,
        age: 0,
      });
    }

    if (e.isBoss) {
      this.screenShake = 11;
      const dropsKey = !this.isSummonedBoss && this.state.wave % 10 === 0;
      this.drops.push({
        kind: 'chest',
        x: e.x,
        y: Math.min(BASE_Y - 50, Math.max(60, e.y)),
        vx: 0,
        vy: 0,
        bounce: 0.6,
        goldValue: e.reward * 2,
        keyValue: dropsKey ? 1 : 0,
        age: 0,
      });
      this.callbacks.onToast(
        dropsKey
          ? '💀 Büyük Boss yenildi! Boss Anahtarı sandığı düştü!'
          : '💀 Boss yenildi! Komutan Boss Sandığına koşuyor!'
      );
    }
  }

  checkWaveComplete() {
    if (this.spawnQueue.length === 0 && this.enemies.length === 0) {
      this.waveActive = false;
      this.callbacks.onBossUpdate(null);

      const clearedWave = this.state.wave;
      this.state.wave += 1;

      this.callbacks.onToast(`✅ Dalga ${clearedWave} tamamlandı!`);

      this.callbacks.onWaveStateChanged();
      this.callbacks.onHudDirty();
      this.callbacks.onSaveRequest();
    }
  }

  burstParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 120;
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.5 + Math.random() * 3.5,
        color,
        life: 0.3 + Math.random() * 0.25,
        maxLife: 0.55,
      });
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.92;
      p.vy *= 0.92;
      p.life -= dt;
      if (p.life <= 0) this.particles.splice(i, 1);
    }
  }

  spawnFloatingText(x, y, text, color) {
    if (this.floatingTexts.length > 35) this.floatingTexts.shift();
    this.floatingTexts.push({ x, y, text, color, life: 0.75, maxLife: 0.75 });
  }

  updateFloatingTexts(dt) {
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.y -= 30 * dt;
      ft.life -= dt;
      if (ft.life <= 0) this.floatingTexts.splice(i, 1);
    }
  }

  hitTestSlot(wx, wy) {
    for (const slot of this.state.slots) {
      const pos = getSlotPosition(slot);
      if (Math.abs(wx - pos.x) <= 24 && Math.abs(wy - pos.y) <= 24) {
        return slot.index;
      }
    }
    return -1;
  }
}
