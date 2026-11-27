import { RARITIES, WEAPONS_BY_ID } from './data.js';
import { BASE_Y, getSlotPosition, ROAD_LEFT, ROAD_RIGHT, WORLD_H, WORLD_W } from './engine.js';
import { getWeaponByUid } from './state.js';

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const sx = rect.width / WORLD_W;
    const sy = rect.height / WORLD_H;
    this.scale = Math.min(sx, sy);
    this.offsetX = (rect.width - WORLD_W * this.scale) / 2;
    this.offsetY = (rect.height - WORLD_H * this.scale) / 2;
    this.dpr = dpr;
    this.viewW = rect.width;
    this.viewH = rect.height;
  }

  clientToWorld(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const lx = clientX - rect.left;
    const ly = clientY - rect.top;
    return {
      x: (lx - this.offsetX) / this.scale,
      y: (ly - this.offsetY) / this.scale,
    };
  }

  render(engine) {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    ctx.fillStyle = '#b98b54';
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    const shakeX = engine.screenShake > 0 ? (Math.random() - 0.5) * engine.screenShake : 0;
    const shakeY = engine.screenShake > 0 ? (Math.random() - 0.5) * engine.screenShake : 0;
    ctx.translate(this.offsetX + shakeX, this.offsetY + shakeY);
    ctx.scale(this.scale, this.scale);

    this.drawTerrain(ctx);
    this.drawSlots(ctx, engine);
    this.drawDrops(ctx, engine);
    this.drawEnemies(ctx, engine);
    this.drawWeapons(ctx, engine);
    this.drawCommander(ctx, engine);
    this.drawDrones(ctx, engine);
    this.drawProjectiles(ctx, engine);
    this.drawParticles(ctx, engine);
    this.drawFloatingTexts(ctx, engine);

    ctx.restore();
  }

  drawTerrain(ctx) {
    ctx.fillStyle = '#c89b62';
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    const drawPlatform = (x, w) => {
      ctx.fillStyle = '#bfa074';
      ctx.fillRect(x, 14, w, BASE_Y - 22);
      ctx.strokeStyle = 'rgba(84, 58, 28, 0.22)';
      ctx.lineWidth = 1;
      for (let gx = x; gx <= x + w; gx += 26) {
        ctx.beginPath();
        ctx.moveTo(gx, 14);
        ctx.lineTo(gx, BASE_Y - 8);
        ctx.stroke();
      }
      for (let gy = 14; gy <= BASE_Y - 8; gy += 26) {
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.lineTo(x + w, gy);
        ctx.stroke();
      }
    };
    drawPlatform(14, ROAD_LEFT - 24);
    drawPlatform(ROAD_RIGHT + 10, WORLD_W - ROAD_RIGHT - 24);

    ctx.fillStyle = '#3b4252';
    ctx.fillRect(ROAD_LEFT, -400, ROAD_RIGHT - ROAD_LEFT, BASE_Y + 400);

    ctx.fillStyle = '#64748b';
    ctx.fillRect(ROAD_LEFT - 4, -400, 4, BASE_Y + 400);
    ctx.fillRect(ROAD_RIGHT, -400, 4, BASE_Y + 400);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 3;
    ctx.setLineDash([14, 12]);
    ctx.beginPath();
    ctx.moveTo(WORLD_W / 2, -400);
    ctx.lineTo(WORLD_W / 2, BASE_Y - 6);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#9c7a4c';
    ctx.strokeStyle = '#6b512e';
    ctx.lineWidth = 1.5;
    for (let y = 26; y < BASE_Y - 22; y += 56) {
      for (const sx of [ROAD_LEFT - 11, ROAD_RIGHT + 3]) {
        ctx.beginPath();
        ctx.roundRect(sx, y, 8, 20, 3);
        ctx.fill();
        ctx.stroke();
      }
    }

    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-200, BASE_Y, WORLD_W + 400, WORLD_H - BASE_Y + 400);
    ctx.fillStyle = '#f59e0b';
    for (let x = 0; x < WORLD_W; x += 28) {
      ctx.fillRect(x, BASE_Y, 14, 7);
    }
    ctx.fillStyle = '#0f172a';
    for (let x = 14; x < WORLD_W; x += 28) {
      ctx.fillRect(x, BASE_Y, 14, 7);
    }
  }

  drawSlots(ctx, engine) {
    const pulse = 0.65 + Math.sin(engine.time * 4) * 0.35;

    for (const slot of engine.state.slots) {
      const pos = getSlotPosition(slot);
      const size = 44;
      const half = size / 2;

      if (!slot.unlocked) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.32)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(pos.x - half, pos.y - half, size, size, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.font = '13px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('🔒', pos.x, pos.y);
        continue;
      }

      if (!slot.weaponUid) {
        ctx.fillStyle = `rgba(56, 232, 255, ${0.08 + pulse * 0.08})`;
        ctx.strokeStyle = `rgba(56, 232, 255, ${0.55 + pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.roundRect(pos.x - half, pos.y - half, size, size, 9);
        ctx.fill();
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = 'rgba(56, 232, 255, 0.85)';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+', pos.x, pos.y + 1);
      } else {
        const wInst = getWeaponByUid(engine.state, slot.weaponUid);
        const wDef = wInst ? WEAPONS_BY_ID[wInst.weaponId] : null;
        const rarity = wDef ? RARITIES[wDef.rarity] : RARITIES.common;

        ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.strokeStyle = rarity.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(pos.x - half, pos.y - half, size, size, 9);
        ctx.fill();
        ctx.stroke();

        if (engine.selectedSlotIndex === slot.index && wDef) {
          ctx.save();
          ctx.fillStyle = 'rgba(56, 232, 255, 0.07)';
          ctx.strokeStyle = 'rgba(56, 232, 255, 0.35)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, wDef.range, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  drawWeapons(ctx, engine) {
    for (let i = 0; i < engine.state.slots.length; i++) {
      const slot = engine.state.slots[i];
      if (!slot.unlocked || !slot.weaponUid) continue;
      const wInst = getWeaponByUid(engine.state, slot.weaponUid);
      if (!wInst) continue;
      const def = WEAPONS_BY_ID[wInst.weaponId];
      if (!def) continue;

      const pos = getSlotPosition(slot);
      const rt = engine.turretRuntime[i];
      const rarity = RARITIES[def.rarity];

      ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y + 9, 14, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(rt.angle);
      ctx.translate(-rt.recoil, 0);

      ctx.shadowColor = rarity.color;
      ctx.shadowBlur = 9;

      ctx.fillStyle = def.bodyColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(-11, -def.barrelWidth * 0.9, 18, def.barrelWidth * 1.8, 4);
      ctx.fill();
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.roundRect(4, -def.barrelWidth / 2, def.barrelLen, def.barrelWidth, 2);
      ctx.fill();
      ctx.stroke();

      if (def.id === 'minigun') {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(9, -3.5, 14, 2);
        ctx.fillRect(9, 1.5, 14, 2);
      } else if (def.id === 'rpg') {
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.arc(4 + def.barrelLen, 0, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (rt.flash > 0.1) {
        ctx.fillStyle = `rgba(254, 240, 138, ${rt.flash})`;
        ctx.beginPath();
        ctx.arc(6 + def.barrelLen, 0, 6 * rt.flash + 3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (wInst.stars > 1) {
        ctx.fillStyle = '#fbbf24';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★'.repeat(Math.min(5, wInst.stars)), pos.x, pos.y + 18);
      }
    }
  }

  drawEnemies(ctx, engine) {
    for (const e of engine.enemies) {
      const wobbleX = Math.sin(e.wobble) * 2;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
      ctx.beginPath();
      ctx.ellipse(e.x, e.y + e.radius * 0.75, e.radius * 0.95, e.radius * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = e.hitFlash > 0.2 ? '#ffffff' : e.color;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(e.x - e.radius + wobbleX - 2, e.y, 5, e.radius * 0.9, 3);
      ctx.roundRect(e.x + e.radius + wobbleX - 3, e.y, 5, e.radius * 0.9, 3);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = e.hitFlash > 0.2 ? '#ffffff' : e.shirtColor;
      ctx.beginPath();
      ctx.arc(e.x + wobbleX, e.y, e.radius * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = e.hitFlash > 0.2 ? '#ffffff' : e.color;
      ctx.beginPath();
      ctx.arc(e.x + wobbleX, e.y - e.radius * 0.15, e.radius * 0.68, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      if (e.helmet) {
        ctx.fillStyle = '#475569';
        ctx.beginPath();
        ctx.arc(e.x + wobbleX, e.y - e.radius * 0.25, e.radius * 0.62, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (e.isBoss) {
        ctx.fillStyle = '#ff2e4c';
        ctx.beginPath();
        ctx.arc(e.x + wobbleX - 5, e.y, 3, 0, Math.PI * 2);
        ctx.arc(e.x + wobbleX + 5, e.y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      const bw = e.isBoss ? 50 : 26;
      const bh = e.isBoss ? 5 : 4;
      const bx = e.x - bw / 2;
      const by = e.y - e.radius - 10;
      const pct = Math.max(0, e.hp / e.maxHp);

      ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, bh + 2);
      ctx.fillStyle = e.isBoss ? '#fb7185' : '#ef4444';
      ctx.fillRect(bx, by, bw * pct, bh);
    }
  }

  drawDrops(ctx, engine) {
    for (const d of engine.drops) {
      const floatY = Math.sin(engine.time * 6 + d.x) * 2.5;
      if (d.kind === 'coin') {
        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.ellipse(d.x, d.y + 6, 5.5, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fbbf24';
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(d.x, d.y + floatY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(d.x - 1.5, d.y + floatY - 1.5, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else if (d.kind === 'chest') {
        const glow = 12 + Math.sin(engine.time * 8) * 5;
        ctx.save();
        ctx.shadowColor = '#38e8ff';
        ctx.shadowBlur = glow;
        ctx.fillStyle = '#d97706';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(d.x - 13, d.y + floatY - 10, 26, 20, 5);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = '#38e8ff';
        ctx.fillRect(d.x - 3, d.y + floatY - 4, 6, 8);
      }
    }
  }

  drawCommander(ctx, engine) {
    const c = engine.commander;
    const bobY = Math.sin(c.bob) * 2;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 11, 12, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(c.x, c.y + bobY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#38e8ff';
    ctx.beginPath();
    ctx.arc(c.x, c.y + bobY - 2, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    const vx = Math.cos(c.facing) * 3;
    const vy = Math.sin(c.facing) * 3;
    ctx.beginPath();
    ctx.arc(c.x + vx, c.y + bobY - 2 + vy, 3, 0, Math.PI * 2);
    ctx.fill();

    // Carrying weapon crate overhead while sprinting to install!
    if (c.carryingColor) {
      ctx.save();
      ctx.shadowColor = c.carryingColor;
      ctx.shadowBlur = 8;
      ctx.fillStyle = c.carryingColor;
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(c.x - 8, c.y + bobY - 22, 16, 11, 3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  drawDrones(ctx, engine) {
    for (const d of engine.drones) {
      ctx.fillStyle = 'rgba(56, 232, 255, 0.25)';
      ctx.beginPath();
      ctx.arc(d.x, d.y, 11, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#38e8ff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  drawProjectiles(ctx, engine) {
    for (const p of engine.projectiles) {
      ctx.save();
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.isRocket ? 5 : 3;
      ctx.lineCap = 'round';
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;

      const tail = p.isRocket ? 0.032 : 0.022;
      ctx.beginPath();
      ctx.moveTo(p.x - p.vx * tail, p.y - p.vy * tail);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawParticles(ctx, engine) {
    for (const p of engine.particles) {
      const alpha = Math.max(0, p.life / p.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * alpha, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawFloatingTexts(ctx, engine) {
    ctx.font = 'bold 12px "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    for (const ft of engine.floatingTexts) {
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;
  }
}
