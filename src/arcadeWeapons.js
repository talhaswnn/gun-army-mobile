// Hand-inked bold-outlined Arcade Vektör side-profile vector art for all 14 weapons.
// Local coordinate origin (0, 0) is the turret pivot center; weapon points RIGHT (+X).
// Caller already handles vertical flip (`ctx.scale(1, -1)`) when aiming left so grips/mags stay right-side-up.

const INK = '#0e1116';

function fillStroke(ctx, fill, lw = 2.15) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = lw;
  ctx.stroke();
}

function steelGrad(ctx, y0, y1, top = '#9faab8', mid = '#67717f', bot = '#434a55') {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, top);
  g.addColorStop(0.54, mid);
  g.addColorStop(1, bot);
  return g;
}

function darkSteelGrad(ctx, y0, y1) {
  return steelGrad(ctx, y0, y1, '#7e8997', '#4e5663', '#323842');
}

function woodGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#e38340');
  g.addColorStop(0.55, '#c05c22');
  g.addColorStop(1, '#8c3d13');
  return g;
}

function walnutGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#a85a2b');
  g.addColorStop(0.5, '#783917');
  g.addColorStop(1, '#4c210b');
  return g;
}

function khakiGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#dfd0a4');
  g.addColorStop(0.55, '#b8a574');
  g.addColorStop(1, '#8c7a4f');
  return g;
}

function oliveGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#9eb35f');
  g.addColorStop(0.55, '#7c8f46');
  g.addColorStop(1, '#5b6b31');
  return g;
}

function goldGrad(ctx, y0, y1) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  g.addColorStop(0, '#ffe878');
  g.addColorStop(0.52, '#e6a628');
  g.addColorStop(1, '#a8690e');
  return g;
}

function _renderArcadeWeaponVector(ctx, id, time = 0) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  // Crisp grounded 2.5D offset drop shadow onto the turret plate
  // Note: Canvas2D shadowOffsetX/Y are ALWAYS in screen space (unaffected by ctx.scale(1, -1) or ctx.rotate())
  ctx.shadowColor = 'rgba(10, 12, 16, 0.42)';
  ctx.shadowOffsetX = 2.2;
  ctx.shadowOffsetY = 4.0;
  ctx.shadowBlur = 0;

  let muzzle = 30;

  switch (id) {
    case 'pistol': {
      // Chunky Arcade Side-Profile Tactical Pistol (open trigger guard cutout + bold slide serrations!)
      ctx.scale(1.18, 1.18);
      // Angled textured grip
      ctx.beginPath();
      ctx.moveTo(-14, 1); ctx.lineTo(-4, 1); ctx.lineTo(-8, 16); ctx.lineTo(-18, 15);
      ctx.closePath();
      fillStroke(ctx, '#414852', 2.1);
      ctx.fillStyle = '#5e6775';
      ctx.fillRect(-13.5, 4.5, 5.2, 8);
      // Clean open trigger guard + curved trigger inside cutout
      ctx.beginPath();
      ctx.moveTo(-4, 2); ctx.lineTo(6.5, 2); ctx.lineTo(5.2, 8.8); ctx.lineTo(-5.5, 8.8);
      fillStroke(ctx, null, 2.0);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0.8, 2.5); ctx.quadraticCurveTo(-0.5, 5.5, 1.4, 7.2);
      ctx.stroke();
      // Chunky steel slide & receiver
      ctx.beginPath();
      ctx.roundRect(-16, -8, 36.5, 11, 2.5);
      fillStroke(ctx, steelGrad(ctx, -8, 3, '#a4afbd', '#6a7482', '#474f5b'), 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.fillRect(-13.5, -6.2, 31.5, 2.2);
      ctx.fillStyle = '#252a31';
      ctx.fillRect(-0.5, -6.2, 7.5, 3.8);
      // Crisp rear slide serration ticks
      ctx.strokeStyle = '#14181e';
      ctx.lineWidth = 1.4;
      for (let sx = -13.2; sx <= -7.2; sx += 2.6) {
        ctx.beginPath(); ctx.moveTo(sx, -5.8); ctx.lineTo(sx, 1.2); ctx.stroke();
      }
      ctx.fillStyle = INK;
      ctx.fillRect(16, -10.3, 3, 2.5);
      muzzle = 25;
      break;
    }

    case 'smg': {
      // Iconic Chunky MP5 Submachine Gun — Bright Steel Specular + Distinct Forward-Sweeping Curved Mag!
      // Forward-curving SMG stick magazine (clearly distinct from rear pistol grip!)
      ctx.beginPath();
      ctx.moveTo(2.5, 3.5); ctx.lineTo(9.5, 3.5);
      ctx.quadraticCurveTo(11.5, 12.5, 16, 19.2);
      ctx.lineTo(9.8, 21);
      ctx.quadraticCurveTo(5.2, 13.5, 2.5, 3.5);
      ctx.closePath();
      fillStroke(ctx, steelGrad(ctx, 3.5, 21, '#85909e', '#58616e', '#383f49'), 2.2);
      // Angled rear pistol grip
      ctx.beginPath();
      ctx.moveTo(-12.5, 3.5); ctx.lineTo(-6, 3.5); ctx.lineTo(-9.5, 15.8); ctx.lineTo(-15.8, 14.5);
      ctx.closePath();
      fillStroke(ctx, '#3b424c', 2.2);
      // Compact buttplate stock
      ctx.beginPath();
      ctx.roundRect(-25.5, -6, 10, 10, 2);
      fillStroke(ctx, '#4f5866', 2.2);
      // Barrel & iconic hooded MP5 front sight
      ctx.beginPath();
      ctx.roundRect(21, -4.4, 10.5, 5, 1.5);
      fillStroke(ctx, steelGrad(ctx, -4.4, 0.6, '#96a2b0', '#5e6875', '#3e454f'), 2.1);
      ctx.beginPath();
      ctx.roundRect(18, -10.2, 4.8, 6, 1.5);
      fillStroke(ctx, '#4c5460', 1.9);
      // Bright-highlighted steel upper receiver
      ctx.beginPath();
      ctx.roundRect(-16.5, -7.8, 38.5, 11.8, 3);
      fillStroke(ctx, steelGrad(ctx, -7.8, 4, '#a2aebc', '#6a7482', '#444c57'), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.fillRect(-13.5, -6, 32, 2.4);
      // Chunky sloped ribbed foregrip handguard
      ctx.beginPath();
      ctx.moveTo(7.5, -5.2); ctx.lineTo(22.5, -4.6); ctx.lineTo(21.5, 3.8); ctx.lineTo(8.5, 4.4);
      ctx.closePath();
      fillStroke(ctx, '#454e5a', 2.1);
      ctx.strokeStyle = '#7e8a98';
      ctx.lineWidth = 1.3;
      for (let rx = 11.5; rx <= 18.5; rx += 3.2) {
        ctx.beginPath(); ctx.moveTo(rx, -2.5); ctx.lineTo(rx, 2.2); ctx.stroke();
      }
      // Rear drum sight
      ctx.beginPath();
      ctx.roundRect(-12, -11, 6, 3.6, 1);
      fillStroke(ctx, '#4a525e', 1.8);
      muzzle = 32;
      break;
    }

    case 'uzi': {
      // Iconic Boxy Tactical Uzi (already 9.5+ — kept crisp with grounded shadow!)
      ctx.beginPath();
      ctx.roundRect(-4.5, 4, 7.5, 19.5, 1.8);
      fillStroke(ctx, '#39404a', 2.2);
      ctx.beginPath();
      ctx.roundRect(-7, 2.5, 12, 11, 2);
      fillStroke(ctx, '#5e6876', 2.2);
      ctx.beginPath();
      ctx.roundRect(-24, -4, 9, 7.5, 1.5);
      fillStroke(ctx, '#4f5866', 2.1);
      ctx.beginPath();
      ctx.roundRect(14, -5.5, 16, 7.5, 2.2);
      fillStroke(ctx, darkSteelGrad(ctx, -5.5, 2), 2.2);
      ctx.beginPath();
      ctx.roundRect(-16, -8.5, 31, 12.5, 2.5);
      fillStroke(ctx, steelGrad(ctx, -8.5, 4, '#9aa6b4', '#636d7a', '#424954'), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(-13.5, -6.5, 26, 2.3);
      ctx.beginPath();
      ctx.roundRect(2, -3.5, 11, 6.5, 1.5);
      fillStroke(ctx, oliveGrad(ctx, -3.5, 3), 1.9);
      ctx.beginPath();
      ctx.roundRect(-5, -11.8, 7, 3.6, 1.2);
      fillStroke(ctx, '#3c434d', 1.9);
      muzzle = 31;
      break;
    }

    case 'shotgun': {
      // Iconic Pump Shotgun — Deep Rich Walnut Stock/Pump (pops off Terracotta!) + Longer Top Barrel & Separate Mag Tube!
      // Deep rich walnut curved shotgun buttstock + warm honey top catch-light
      ctx.beginPath();
      ctx.moveTo(-34, 0.2); ctx.lineTo(-12.5, -5.5); ctx.lineTo(-10.5, 4.5); ctx.lineTo(-27.5, 11.8); ctx.lineTo(-34, 9.6);
      ctx.closePath();
      fillStroke(ctx, walnutGrad(ctx, -5, 12), 2.3);
      ctx.strokeStyle = '#eba95a';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-31, 1.7); ctx.lineTo(-14.5, -2.8); ctx.stroke();
      // Shorter under-barrel magazine tube (clearly separated beneath top barrel!)
      ctx.beginPath();
      ctx.roundRect(4, 0.2, 24.5, 4.4, 1.5);
      fillStroke(ctx, '#48505c', 2.0);
      // Longer bright-steel top barrel (+15% length!)
      ctx.beginPath();
      ctx.roundRect(4, -6.8, 35, 5.4, 1.6);
      fillStroke(ctx, steelGrad(ctx, -6.8, -1.4, '#b6c1ce', '#76808f', '#4b5360'), 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.34)';
      ctx.fillRect(7, -5.6, 29, 1.6);
      // Bright cool silver-steel receiver
      ctx.beginPath();
      ctx.roundRect(-14, -7.2, 21.5, 11.8, 2.5);
      fillStroke(ctx, steelGrad(ctx, -7.2, 4.6, '#b0bbc8', '#707a88', '#49515d'), 2.3);
      ctx.fillStyle = '#252a31';
      ctx.fillRect(-5, -4.8, 8.8, 3.6);
      // Deep rich walnut ribbed pump forend visibly wrapping ONLY the lower tube!
      ctx.beginPath();
      ctx.roundRect(8.5, -1.2, 16.5, 7.6, 2.4);
      fillStroke(ctx, walnutGrad(ctx, -1.2, 6.4), 2.2);
      ctx.strokeStyle = '#eba95a';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(10.5, 0.3); ctx.lineTo(23, 0.3); ctx.stroke();
      ctx.strokeStyle = '#361505';
      ctx.lineWidth = 1.4;
      for (let rx = 12; rx <= 21.5; rx += 3.1) {
        ctx.beginPath(); ctx.moveTo(rx, 0.6); ctx.lineTo(rx, 5.2); ctx.stroke();
      }
      // Front bead sight at muzzle tip
      ctx.fillStyle = INK;
      ctx.fillRect(35.8, -8.8, 2.6, 2.4);
      muzzle = 39;
      break;
    }

    case 'ak47': {
      // Iconic Reference AK-47 (already 9.5+ — kept razor-sharp with grounded shadow!)
      ctx.beginPath();
      ctx.moveTo(1, 3.5); ctx.lineTo(9.5, 3.5);
      ctx.quadraticCurveTo(11, 12, 16, 17.5);
      ctx.lineTo(9.5, 20.5);
      ctx.quadraticCurveTo(4, 14, 1, 3.5);
      ctx.closePath();
      fillStroke(ctx, steelGrad(ctx, 3, 20, '#8d97a6', '#5a6370', '#3a404a'), 2.3);
      ctx.beginPath();
      ctx.moveTo(-11, 3.5); ctx.lineTo(-4.8, 3.5); ctx.lineTo(-7.8, 15); ctx.lineTo(-14, 13.5);
      ctx.closePath();
      fillStroke(ctx, woodGrad(ctx, 3.5, 15), 2.2);
      ctx.beginPath();
      ctx.roundRect(18, -4.6, 17, 4.4, 1.2);
      fillStroke(ctx, '#4f5763', 2.2);
      ctx.beginPath();
      ctx.roundRect(17, -7.8, 10, 3.2, 1);
      fillStroke(ctx, '#737d8b', 2.0);
      ctx.beginPath();
      ctx.moveTo(29, -4.6); ctx.lineTo(30.4, -10.8); ctx.lineTo(33, -10.8); ctx.lineTo(33, -4.6);
      ctx.closePath();
      fillStroke(ctx, '#3f4650', 2.0);
      ctx.beginPath();
      ctx.moveTo(-15, -5.5); ctx.lineTo(-11, -7.8); ctx.lineTo(10, -7.8); ctx.lineTo(12, -5.2);
      ctx.lineTo(12, 4.5); ctx.lineTo(-14, 4.5);
      ctx.closePath();
      fillStroke(ctx, steelGrad(ctx, -7.8, 4.5), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(-10.5, -6, 19.5, 2);
      ctx.fillStyle = '#262b32';
      ctx.fillRect(-2, -3, 7.5, 2.8);
      ctx.beginPath();
      ctx.roundRect(10.5, -7, 11.5, 10, 2);
      fillStroke(ctx, woodGrad(ctx, -7, 3), 2.2);
      ctx.strokeStyle = '#6c2d0d';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(12.2, -2); ctx.lineTo(20.2, -2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-33, -2); ctx.lineTo(-14.5, -5.2); ctx.lineTo(-13.8, 4.2); ctx.lineTo(-31.5, 10.5); ctx.lineTo(-34, 8.5);
      ctx.closePath();
      fillStroke(ctx, woodGrad(ctx, -5, 10), 2.3);
      ctx.strokeStyle = 'rgba(255, 212, 162, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-30.5, 0.2); ctx.lineTo(-16.5, -2.5); ctx.stroke();
      muzzle = 36;
      break;
    }

    case 'carbine': {
      // Tactical M4A1 Carbine — High-Contrast Dark Charcoal Stock & Crisp ACOG Optic (ZERO olive-on-olive!)
      // Curved STANAG magazine & tactical vertical foregrip
      ctx.beginPath();
      ctx.moveTo(2, 4); ctx.lineTo(9.5, 4); ctx.lineTo(12.5, 18); ctx.lineTo(5, 19);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, 4, 19), 2.2);
      ctx.beginPath();
      ctx.roundRect(14.5, 3.5, 5, 10.5, 1.5);
      fillStroke(ctx, '#383e48', 2.0);
      // Angled pistol grip
      ctx.beginPath();
      ctx.moveTo(-11, 4); ctx.lineTo(-5, 4); ctx.lineTo(-8, 15.5); ctx.lineTo(-14, 14);
      ctx.closePath();
      fillStroke(ctx, '#383e48', 2.2);
      // Dark tactical charcoal-slate collapsible M4 buttstock (pops off Olive plate!)
      ctx.beginPath();
      ctx.moveTo(-33, -6.5); ctx.lineTo(-15, -5.5); ctx.lineTo(-15, 2.5); ctx.lineTo(-27.5, 9.5); ctx.lineTo(-33, 8.5);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, -6.5, 9.5), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.26)';
      ctx.fillRect(-30.5, -4.6, 13.5, 2);
      // Barrel, flash hider & signature A-frame triangular front sight post
      ctx.beginPath();
      ctx.roundRect(22, -4.5, 14, 4.5, 1.2);
      fillStroke(ctx, steelGrad(ctx, -4.5, 0, '#96a1b0', '#5d6673', '#3c434d'), 2.2);
      ctx.beginPath();
      ctx.moveTo(24, -4.5); ctx.lineTo(26.8, -12); ctx.lineTo(29.8, -4.5);
      ctx.closePath();
      fillStroke(ctx, '#3c434d', 2.0);
      // Shaded steel receiver & vented rail handguard
      ctx.beginPath();
      ctx.roundRect(-15.5, -7.2, 26.5, 11.8, 2.2);
      fillStroke(ctx, steelGrad(ctx, -7.2, 4.6, '#96a2b0', '#5e6875', '#3c434d'), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(-13, -5.5, 22, 2);
      ctx.beginPath();
      ctx.roundRect(10, -6.6, 15, 10.4, 2);
      fillStroke(ctx, '#47505c', 2.2);
      ctx.fillStyle = '#aeb9c7';
      for (let vx = 12.5; vx <= 21.5; vx += 3.6) ctx.fillRect(vx, -3.5, 1.9, 4.4);
      // Crisp dark charcoal ACOG optic scope with bright red/white lens glint!
      ctx.fillStyle = '#252a31';
      ctx.fillRect(-5, -9.5, 8, 2.5);
      ctx.beginPath();
      ctx.moveTo(-10, -14.5); ctx.lineTo(4, -14.5); ctx.lineTo(7, -15.6);
      ctx.lineTo(7, -8.5); ctx.lineTo(4, -9.5); ctx.lineTo(-10, -9.5);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, -15.6, -8.5), 2.1);
      ctx.fillStyle = '#f87171';
      ctx.fillRect(4.4, -14.2, 1.8, 4.4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(4.4, -13.8, 1.4, 1.6);
      muzzle = 37;
      break;
    }

    case 'sniper': {
      // Iconic Sniper Rifle — Warm Sand-Khaki Stock (pops off Olive!), Dark Receiver & BIG Elevated Scope!
      // Box magazine & folding bipod legs
      ctx.beginPath();
      ctx.roundRect(-1, 3.5, 9.5, 11.2, 1.5);
      fillStroke(ctx, '#383e48', 2.2);
      ctx.beginPath();
      ctx.moveTo(15.5, 3); ctx.lineTo(20, 12.8); ctx.lineTo(17, 13.4); ctx.lineTo(12.5, 3);
      ctx.closePath();
      fillStroke(ctx, '#383e48', 1.9);
      // Long heavy fluted steel barrel + chunky rectangular muzzle brake
      ctx.beginPath();
      ctx.roundRect(12, -5.5, 24, 5, 1.2);
      fillStroke(ctx, steelGrad(ctx, -5.5, -0.5, '#a6b1bf', '#697382', '#444c57'), 2.2);
      ctx.beginPath();
      ctx.roundRect(33, -7.2, 7.5, 8.2, 1.5);
      fillStroke(ctx, '#3b424c', 2.2);
      // Warm light sand-khaki sniper stock (high contrast against Olive plate!)
      ctx.beginPath();
      ctx.moveTo(-35, -4); ctx.lineTo(-14, -6.5); ctx.lineTo(18, -6.5); ctx.lineTo(19.5, 2.5);
      ctx.lineTo(-6, 4.5); ctx.lineTo(-12.5, 12); ctx.lineTo(-17.5, 11.5); ctx.lineTo(-15.5, 4);
      ctx.lineTo(-33, 10); ctx.lineTo(-35, 8.2);
      ctx.closePath();
      fillStroke(ctx, khakiGrad(ctx, -6.5, 12), 2.3);
      ctx.fillStyle = 'rgba(255, 252, 230, 0.44)';
      ctx.fillRect(-31, -3.5, 15, 2);
      // Dark gunmetal steel upper receiver block (anchors contrast!)
      ctx.beginPath();
      ctx.roundRect(-13.5, -7.4, 24.5, 9.2, 2);
      fillStroke(ctx, darkSteelGrad(ctx, -7.4, 1.8), 2.2);
      // BIG ELEVATED TELESCOPIC SCOPE on 2 clearly visible rings with open air gap!
      ctx.fillStyle = '#252a31';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.6;
      ctx.fillRect(-9.5, -11.8, 3.6, 4.6); ctx.strokeRect(-9.5, -11.8, 3.6, 4.6);
      ctx.fillRect(3.2, -11.8, 3.6, 4.6); ctx.strokeRect(3.2, -11.8, 3.6, 4.6);
      ctx.beginPath();
      ctx.moveTo(-18.5, -19.5); ctx.lineTo(-12, -17.5); ctx.lineTo(5.5, -17.5); ctx.lineTo(11.5, -21);
      ctx.lineTo(14.5, -21); ctx.lineTo(14.5, -10.5); ctx.lineTo(11.5, -10.5); ctx.lineTo(5.5, -12.8);
      ctx.lineTo(-12, -12.8); ctx.lineTo(-18.5, -11.2);
      ctx.closePath();
      fillStroke(ctx, steelGrad(ctx, -21, -10.5, '#8f9ba9', '#56606e', '#353c46'), 2.2);
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(-11, -16.4, 17, 1.8);
      // Bright cyan-white objective lens glint
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(11.6, -19.2, 2.2, 6.8);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(11.8, -18.5, 1.5, 2.4);
      muzzle = 41;
      break;
    }

    case 'rpg': {
      // Iconic Arcade RPG-7 — Dark Steel Launch Tube, Rich Walnut Wrap & BIG Conical PG-7V Warhead!
      ctx.scale(1.16, 1.16);
      // Flared rear exhaust cone
      ctx.beginPath();
      ctx.moveTo(-28, -5.8); ctx.lineTo(-20, -3.2); ctx.lineTo(-20, 3.2); ctx.lineTo(-28, 5.8);
      ctx.closePath();
      fillStroke(ctx, '#474f5a', 2.1);
      // Dark gunmetal steel main launch tube (pops crisply off Terracotta!)
      ctx.beginPath();
      ctx.roundRect(-21, -3.8, 37, 7.6, 1.5);
      fillStroke(ctx, steelGrad(ctx, -3.8, 3.8, '#8d98a6', '#586270', '#39404a'), 2.1);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(-19, -2.6, 33, 1.6);
      // Deep rich walnut mid heat-shield wrap (clean contrast against Terracotta!)
      ctx.beginPath();
      ctx.roundRect(-8.5, -5.0, 15.5, 10.0, 2.2);
      fillStroke(ctx, walnutGrad(ctx, -5, 5), 2.1);
      // Twin grips & iron sights
      ctx.beginPath();
      ctx.moveTo(1.5, 4); ctx.lineTo(7, 4); ctx.lineTo(5, 12.5); ctx.lineTo(-0.5, 12.5);
      ctx.closePath();
      fillStroke(ctx, '#383d46', 2.0);
      ctx.fillStyle = '#252a31';
      ctx.fillRect(-1.5, -8.5, 3.2, 4.4);
      ctx.fillRect(10.5, -8.5, 2.8, 4.4);
      // BIG UNMISTAKABLE Olive PG-7V Conical Warhead + Yellow Fuse Band on Front!
      ctx.beginPath();
      ctx.moveTo(15, -3.5); ctx.lineTo(22.5, -8.8); ctx.lineTo(34.5, 0); ctx.lineTo(22.5, 8.8); ctx.lineTo(15, 3.5);
      ctx.closePath();
      fillStroke(ctx, oliveGrad(ctx, -8.8, 8.8), 2.2);
      // Bright yellow-gold warhead stripe & nose fuse
      ctx.fillStyle = '#f8d249';
      ctx.beginPath();
      ctx.moveTo(25.2, -6.2); ctx.lineTo(28.4, -3.9); ctx.lineTo(28.4, 3.9); ctx.lineTo(25.2, 6.2);
      ctx.closePath();
      fillStroke(ctx, '#f8d249', 1.3);
      ctx.beginPath();
      ctx.arc(34, 0, 2.1, 0, Math.PI * 2);
      fillStroke(ctx, '#ffe878', 1.4);
      muzzle = 40;
      break;
    }

    case 'lmg': {
      // Heavy Squad Drum LMG — Extended +35% Perforated Barrel, Bipod & Cel-Shaded Brass Drum (NO tire look!)
      // Pistol grip
      ctx.beginPath();
      ctx.moveTo(-16, 4); ctx.lineTo(-9.5, 4); ctx.lineTo(-12.5, 16); ctx.lineTo(-19, 14.5);
      ctx.closePath();
      fillStroke(ctx, '#3c434d', 2.2);
      // Heavy armored buttstock
      ctx.beginPath();
      ctx.moveTo(-34, -5.5); ctx.lineTo(-17, -6.5); ctx.lineTo(-17, 4); ctx.lineTo(-33, 9.8); ctx.lineTo(-35, 7.6);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, -6.5, 10), 2.3);
      // Tucked front folding bipod legs
      ctx.beginPath();
      ctx.moveTo(22, 2); ctx.lineTo(14, 9.5); ctx.lineTo(16.5, 10.5); ctx.lineTo(25, 2);
      ctx.closePath();
      fillStroke(ctx, '#383e48', 1.9);
      // Extended (+35%) perforated steel cooling shroud + bold muzzle brake
      ctx.beginPath();
      ctx.roundRect(10, -7.2, 24.5, 8.6, 2.2);
      fillStroke(ctx, steelGrad(ctx, -7.2, 1.4, '#9ea9b8', '#636d7a', '#404752'), 2.2);
      ctx.beginPath();
      ctx.roundRect(33.5, -6.2, 7.2, 6.6, 1.5);
      fillStroke(ctx, '#3a404a', 2.2);
      ctx.fillStyle = '#1f232a';
      for (let hx = 13.5; hx <= 30.5; hx += 4.2) {
        ctx.beginPath(); ctx.arc(hx, -2.9, 1.45, 0, Math.PI * 2); ctx.fill();
      }
      // Heavy squad MG receiver
      ctx.beginPath();
      ctx.roundRect(-18.5, -8.5, 30.5, 13, 3);
      fillStroke(ctx, steelGrad(ctx, -8.5, 4.5, '#99a4b2', '#606a78', '#404752'), 2.3);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(-16, -6.6, 25.5, 2.2);
      // Top carry handle
      ctx.beginPath();
      ctx.roundRect(-11, -14.2, 17.5, 5.8, 2.5);
      fillStroke(ctx, null, 2.3);
      // Properly Cel-Shaded Metallic Gold/Brass Drum Magazine (NO bullseye tire ring!)
      ctx.beginPath();
      ctx.arc(2.5, 10.5, 9.6, 0, Math.PI * 2);
      fillStroke(ctx, goldGrad(ctx, 1, 20), 2.3);
      // Top-left pale-gold specular crescent & subtle radial ribs
      ctx.strokeStyle = 'rgba(255, 252, 224, 0.72)';
      ctx.lineWidth = 2.0;
      ctx.beginPath(); ctx.arc(2.5, 10.5, 6.4, Math.PI * 1.05, Math.PI * 1.65); ctx.stroke();
      ctx.strokeStyle = 'rgba(130, 78, 12, 0.55)';
      ctx.lineWidth = 1.25;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
        ctx.beginPath();
        ctx.moveTo(2.5 + Math.cos(a) * 3.0, 10.5 + Math.sin(a) * 3.0);
        ctx.lineTo(2.5 + Math.cos(a) * 8.2, 10.5 + Math.sin(a) * 8.2);
        ctx.stroke();
      }
      // Small steel center wind-key latch
      ctx.beginPath();
      ctx.arc(2.5, 10.5, 2.6, 0, Math.PI * 2);
      fillStroke(ctx, '#67717f', 1.5);
      muzzle = 41;
      break;
    }

    case 'heavy_shotgun': {
      // Tactical Heavy Auto-Shotgun (Dark Steel Shroud + Red Shells + Gold Trim — 100% readable shotgun!)
      // Angled pistol grip
      ctx.beginPath();
      ctx.moveTo(-14, 4); ctx.lineTo(-8, 4); ctx.lineTo(-11, 16); ctx.lineTo(-17, 14.5);
      ctx.closePath();
      fillStroke(ctx, '#363c46', 2.2);
      // Chunky dark tactical folding buttstock
      ctx.beginPath();
      ctx.moveTo(-34, -6); ctx.lineTo(-16, -6.8); ctx.lineTo(-16, 4); ctx.lineTo(-32, 10.5); ctx.lineTo(-34.5, 8.2);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, -6.8, 10.5), 2.3);
      // Chunky forward tactical box/drum shotgun mag with subtle brass band
      ctx.beginPath();
      ctx.roundRect(0.5, 3.8, 13.5, 14, 3);
      fillStroke(ctx, '#3c434d', 2.2);
      ctx.fillStyle = '#e8a825';
      ctx.fillRect(2, 12.2, 10.5, 2.8);
      // Heavy oversized vented steel barrel shroud + gold breacher compensator
      ctx.beginPath();
      ctx.roundRect(11, -7.8, 22.5, 10.4, 2.2);
      fillStroke(ctx, steelGrad(ctx, -7.8, 2.6, '#96a2b0', '#5a6370', '#3a404a'), 2.2);
      ctx.fillStyle = '#1e2229';
      for (let vx = 14; vx <= 29; vx += 4.5) ctx.fillRect(vx, -5.2, 2.4, 5);
      ctx.beginPath();
      ctx.roundRect(32, -8.5, 7.2, 11.8, 2);
      fillStroke(ctx, goldGrad(ctx, -8.5, 3.3), 2.2);
      // Heavy dark-steel receiver with gold top rail accent
      ctx.beginPath();
      ctx.roundRect(-17, -8.5, 30, 13.2, 3);
      fillStroke(ctx, steelGrad(ctx, -8.5, 4.7, '#8994a2', '#525b68', '#383e48'), 2.4);
      ctx.beginPath();
      ctx.roundRect(-14, -9.8, 24, 3.4, 1.2);
      fillStroke(ctx, goldGrad(ctx, -9.8, -6.4), 1.8);
      // Iconic 3 bright red brass-capped shotgun shells racked on side saddle!
      for (const sx of [-11.5, -6.5, -1.5]) {
        ctx.fillStyle = '#dc2626';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.2;
        ctx.fillRect(sx, -3.4, 3.6, 6.2);
        ctx.strokeRect(sx, -3.4, 3.6, 6.2);
        ctx.fillStyle = '#facc15';
        ctx.fillRect(sx, -3.4, 3.6, 1.8);
      }
      muzzle = 40;
      break;
    }

    case 'minigun': {
      // Iconic Reference Vulcan Rotary Minigun — Curved Rear Grip, Open Chainsaw Handle, Brass Belt & Longer 4-Barrel Cluster!
      // Curved rear dark grip handle behind receiver
      ctx.beginPath();
      ctx.moveTo(-25, -4); ctx.quadraticCurveTo(-34, 2, -29, 13.5);
      ctx.lineTo(-23, 12.5); ctx.quadraticCurveTo(-27, 4.5, -21, 1);
      ctx.closePath();
      fillStroke(ctx, '#414852', 2.2);
      // Top chainsaw carry-handle loop with CLEAR open see-through cutout!
      ctx.beginPath();
      ctx.moveTo(-20, -8); ctx.lineTo(-18, -16.2); ctx.lineTo(4, -16.2); ctx.lineTo(6.5, -8);
      fillStroke(ctx, null, 3.6);
      ctx.strokeStyle = '#8d98a6';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Olive ammo box slung underneath with bright steel rim bands + gleaming brass bullet belt!
      ctx.beginPath();
      ctx.roundRect(-16, 5.5, 20.5, 12.5, 3.5);
      fillStroke(ctx, oliveGrad(ctx, 5.5, 18), 2.3);
      ctx.fillStyle = '#6f7987';
      ctx.fillRect(-14.5, 6.5, 17.5, 2.6);
      ctx.fillRect(-14.5, 14.2, 17.5, 2.2);
      // Gleaming brass ammo-belt links feeding up into housing
      for (let bx = -10.5; bx <= -1.5; bx += 3) {
        ctx.fillStyle = '#f6c83e';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.1;
        ctx.fillRect(bx, 1.2, 2.3, 5.2);
        ctx.strokeRect(bx, 1.2, 2.3, 5.2);
      }
      // Longer (+24%) 4-barrel rotary steel cluster
      const spinShift = Math.sin(time * 28) * 0.55;
      for (const by of [-6.9, -2.3, 2.3, 6.7]) {
        ctx.beginPath();
        ctx.roundRect(4, by - 1.6 + spinShift * 0.3, 33.5, 3.3, 1.2);
        fillStroke(ctx, steelGrad(ctx, by - 1.6, by + 1.8, '#aab4c2', '#6b7584', '#404752'), 1.8);
      }
      // Twin bold notched steel muzzle clamps binding the barrel cluster
      ctx.beginPath();
      ctx.roundRect(14, -9.4, 5.2, 18.8, 1.5);
      fillStroke(ctx, '#687280', 2.1);
      ctx.beginPath();
      ctx.roundRect(29, -9.4, 5.2, 18.8, 1.5);
      fillStroke(ctx, '#687280', 2.1);
      // Compact heavy boxy rotary motor housing
      ctx.beginPath();
      ctx.roundRect(-23.5, -9, 29, 16.5, 3.8);
      fillStroke(ctx, steelGrad(ctx, -9, 7.5, '#99a4b2', '#606a78', '#3f4650'), 2.4);
      ctx.fillStyle = 'rgba(255,255,255,0.32)';
      ctx.fillRect(-20.5, -6.8, 23, 2.4);
      ctx.beginPath();
      ctx.roundRect(-15.5, -3.2, 13.5, 6.4, 2);
      fillStroke(ctx, '#383e48', 1.8);
      muzzle = 39;
      break;
    }

    case 'railgun': {
      // Heavy Twin-Rail Electromagnetic Cannon — Molten Orange Core Between Parallel Steel Rails!
      ctx.beginPath();
      ctx.moveTo(-14, 4); ctx.lineTo(-8, 4); ctx.lineTo(-11, 15.5); ctx.lineTo(-17, 14);
      ctx.closePath();
      fillStroke(ctx, '#39404a', 2.2);
      ctx.beginPath();
      ctx.moveTo(-34, -6.5); ctx.lineTo(-14, -7.5); ctx.lineTo(-14, 5); ctx.lineTo(-32, 10.5); ctx.lineTo(-34.5, 8);
      ctx.closePath();
      fillStroke(ctx, darkSteelGrad(ctx, -7, 10), 2.3);
      const pulse = 0.82 + Math.sin(time * 9) * 0.18;
      ctx.fillStyle = `rgba(255, 148, 18, ${pulse})`;
      ctx.fillRect(6, -3.5, 31, 7);
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(8, -1.5, 29, 3);
      ctx.beginPath();
      ctx.roundRect(6, -8.8, 33, 5.2, 1.5);
      fillStroke(ctx, steelGrad(ctx, -8.8, -3.6, '#a4afbd', '#697382', '#454c57'), 2.2);
      ctx.beginPath();
      ctx.roundRect(6, 3.6, 33, 5.2, 1.5);
      fillStroke(ctx, steelGrad(ctx, 3.6, 8.8, '#8d98a6', '#5a6370', '#3a404a'), 2.2);
      for (const cx of [14, 23, 31.5]) {
        ctx.beginPath();
        ctx.roundRect(cx, -10, 3.8, 20, 1.2);
        fillStroke(ctx, '#d97706', 1.7);
      }
      ctx.beginPath();
      ctx.roundRect(-16, -9.5, 25, 16, 3.5);
      fillStroke(ctx, steelGrad(ctx, -9.5, 6.5, '#86909e', '#525b68', '#363c46'), 2.4);
      ctx.beginPath();
      ctx.roundRect(-10, -4.5, 13, 6.5, 2);
      fillStroke(ctx, '#ff9412', 1.8);
      ctx.fillStyle = '#fff3b0';
      ctx.fillRect(-7.5, -2.5, 8, 2.4);
      muzzle = 40;
      break;
    }

    case 'thermobaric': {
      // Chunky Heavy Thermobaric Ordnance Cannon
      ctx.beginPath();
      ctx.roundRect(-31, -8, 11, 16, 3);
      fillStroke(ctx, '#413a4f', 2.3);
      ctx.beginPath();
      ctx.moveTo(-8, 6); ctx.lineTo(-1, 6); ctx.lineTo(-4, 17); ctx.lineTo(-11, 16);
      ctx.closePath();
      fillStroke(ctx, '#383244', 2.2);
      ctx.beginPath();
      ctx.roundRect(-22, -9.5, 48, 19, 4.5);
      fillStroke(ctx, steelGrad(ctx, -9.5, 9.5, '#786e8a', '#4e465f', '#322c3d'), 2.4);
      for (const rx of [-8, 3, 14]) {
        ctx.beginPath();
        ctx.roundRect(rx, -10.5, 5.2, 21, 1.8);
        fillStroke(ctx, '#d946ef', 1.9);
        ctx.fillStyle = '#f5d0fe';
        ctx.fillRect(rx + 1.2, -7.5, 2.2, 5);
      }
      ctx.beginPath();
      ctx.moveTo(24, -10.5); ctx.lineTo(34, -13); ctx.lineTo(34, 13); ctx.lineTo(24, 10.5);
      ctx.closePath();
      fillStroke(ctx, '#3e384b', 2.4);
      muzzle = 36;
      break;
    }

    case 'starbreaker': {
      // Legendary Cosmic Starbreaker
      ctx.fillStyle = '#2dd4bf';
      ctx.fillRect(6, -6, 26, 12);
      ctx.fillStyle = '#ccfbf1';
      ctx.fillRect(8, -2.5, 24, 5);
      ctx.beginPath();
      ctx.roundRect(6, -10.5, 32, 5, 2);
      fillStroke(ctx, steelGrad(ctx, -10.5, -5.5, '#cbd5e1', '#8a99ad', '#586475'), 2.2);
      ctx.beginPath();
      ctx.roundRect(6, 5.5, 32, 5, 2);
      fillStroke(ctx, steelGrad(ctx, 5.5, 10.5, '#b6c3d1', '#778599', '#495463'), 2.2);
      ctx.beginPath();
      ctx.roundRect(10, -2.2, 29, 4.4, 1.5);
      fillStroke(ctx, '#14b8a6', 1.8);
      ctx.beginPath();
      ctx.roundRect(-28, -10, 38, 20, 5);
      fillStroke(ctx, steelGrad(ctx, -10, 10, '#bcc7d4', '#728094', '#465060'), 2.4);
      ctx.beginPath();
      ctx.moveTo(-16, 0); ctx.lineTo(-7, -6.5); ctx.lineTo(2, 0); ctx.lineTo(-7, 6.5);
      ctx.closePath();
      fillStroke(ctx, '#2dd4bf', 2.0);
      ctx.fillStyle = '#f0fdfa';
      ctx.beginPath(); ctx.arc(-7, 0, 2.4, 0, Math.PI * 2); ctx.fill();
      muzzle = 40;
      break;
    }

    default: {
      ctx.beginPath();
      ctx.roundRect(-18, -6, 38, 12, 3);
      fillStroke(ctx, steelGrad(ctx, -6, 6), 2.2);
      muzzle = 24;
      break;
    }
  }

  ctx.restore();
  return muzzle;
}

const WEAPON_SPRITE_CACHE = new Map();

function _getArcadeWeaponSprite(id) {
  let cached = WEAPON_SPRITE_CACHE.get(id);
  if (cached) return cached;
  if (typeof document === 'undefined') return null;

  const scale = 2;
  const logicalW = 116;
  const logicalH = 72;
  const originX = 50;
  const originY = 36;
  const off = document.createElement('canvas');
  off.width = logicalW * scale;
  off.height = logicalH * scale;
  const octx = off.getContext('2d');
  if (!octx) return null;

  octx.save();
  octx.scale(scale, scale);
  octx.translate(originX, originY);
  const muzzle = _renderArcadeWeaponVector(octx, id, 0);
  octx.restore();

  cached = { canvas: off, logicalW, logicalH, originX, originY, muzzle };
  WEAPON_SPRITE_CACHE.set(id, cached);
  return cached;
}

export function getArcadeWeaponSprite(id) {
  return _getArcadeWeaponSprite(id);
}

export function drawArcadeWeapon(ctx, id, time = 0) {
  const cached = _getArcadeWeaponSprite(id);
  if (!cached) {
    return _renderArcadeWeaponVector(ctx, id, time);
  }
  ctx.drawImage(cached.canvas, -cached.originX, -cached.originY, cached.logicalW, cached.logicalH);
  if (id === 'railgun') {
    const pulse = 0.25 + Math.sin(time * 9) * 0.25;
    if (pulse > 0.05) {
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#fff9d6';
      ctx.fillRect(-7.5, -2.5, 8, 2.4);
      ctx.restore();
    }
  }
  return cached.muzzle;
}

const _arcadeWeaponUrlCache = new Map();

/**
 * Renders any of the 14 Arcade Vektör weapons to a crisp cached PNG data-URL
 * for use inside UI modals (Cephanelik, Atölye, Roll Compare) with auto-trimmed centering.
 */
export function getArcadeWeaponDataUrl(id) {
  if (_arcadeWeaponUrlCache.has(id)) return _arcadeWeaponUrlCache.get(id);
  if (typeof document === 'undefined') return `./assets/weapons/${id}.png`;

  const rawW = 280;
  const rawH = 140;
  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = rawW;
  rawCanvas.height = rawH;
  const rctx = rawCanvas.getContext('2d');
  if (!rctx) return `./assets/weapons/${id}.png`;

  rctx.save();
  rctx.translate(rawW * 0.48, rawH * 0.50);
  rctx.scale(2.6, 2.6);
  _renderArcadeWeaponVector(rctx, id, 0);
  rctx.restore();

  // Measure tight non-transparent bounding box so every weapon sits perfectly centered & sized
  const imgData = rctx.getImageData(0, 0, rawW, rawH).data;
  let minX = rawW;
  let minY = rawH;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < rawH; y++) {
    const rowOff = y * rawW * 4;
    for (let x = 0; x < rawW; x++) {
      if (imgData[rowOff + x * 4 + 3] > 18) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  let url;
  if (maxX > minX && maxY > minY) {
    const pad = 6;
    const sx = Math.max(0, minX - pad);
    const sy = Math.max(0, minY - pad);
    const sw = Math.min(rawW - sx, maxX - minX + 1 + pad * 2);
    const sh = Math.min(rawH - sy, maxY - minY + 1 + pad * 2);
    const out = document.createElement('canvas');
    out.width = sw;
    out.height = sh;
    const octx = out.getContext('2d');
    if (octx) {
      octx.drawImage(rawCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
      url = out.toDataURL('image/png');
    } else {
      url = rawCanvas.toDataURL('image/png');
    }
  } else {
    url = rawCanvas.toDataURL('image/png');
  }

  _arcadeWeaponUrlCache.set(id, url);
  return url;
}
