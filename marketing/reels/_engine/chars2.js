// ===== Ещё герои и предметы — в том же стиле, что chars.js =====
// Стиль: чёрный контур w≈5 с растеканием (bleed), заливка штриховкой маркера, глаза eye(), румянец cheeks().
// Все: (c, x, y, s, o) — o.p прорисовка 0..1, o.alpha, o.mood, o.look [-1..1, -1..1], o.seed (моргание), o.rot.
// Ребёнок-девочка и ребёнок с рюкзаком — это drawKid(..., { girl: true, backpack: true, col }).

function figure(c, x, y, s, o, build) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(s, s); if (o.alpha != null) c.globalAlpha *= o.alpha;
  const lid = o.noBlink ? (o.lid || 0) : Math.max(o.lid || 0, blinkAt(T, o.seed || 7));
  reveal(c, build(lid, o.look || [0, 0], o.mood || 'neutral'), p);
  c.restore();
}
function mouth(c, mood, x, y, r = 12) {
  c.beginPath();
  if (mood === 'sad' || mood === 'tired') c.arc(x, y + r * 1.3, r * .8, -2.6, -.5);
  else if (mood === 'scared' || mood === 'wow') { c.ellipse(x, y + 4, r * .45, r * .6, 0, 0, 7); c.fillStyle = '#6b2e3a'; c.fill(); }
  else if (mood === 'cry') { c.ellipse(x, y + 6, r * .8, r * .55, 0, 0, 7); c.fillStyle = '#6b2e3a'; c.fill(); }
  else if (mood === 'neutral') { c.moveTo(x - r * .7, y + 4); c.quadraticCurveTo(x, y + 7, x + r * .7, y + 4); }
  else c.arc(x, y, r, .45, 2.7);
  c.stroke();
}

// ---------- ПАПА ----------
const DAD = {
  head: 'M -46 6 C -48 -32 -22 -52 4 -51 C 32 -50 50 -28 48 6 C 47 38 26 54 0 54 C -26 54 -45 38 -46 6',
  headF: 'M -46 6 C -48 -32 -22 -52 4 -51 C 32 -50 50 -28 48 6 C 47 38 26 54 0 54 C -26 54 -45 38 -46 6 Z',
  hairF: 'M -50 -2 C -56 -50 -20 -72 8 -68 C 40 -66 58 -44 52 -2 C 44 -24 30 -36 6 -34 C -16 -40 -40 -26 -50 -2 Z',
  hairL: 'M -50 -2 C -56 -50 -20 -72 8 -68 C 40 -66 58 -44 52 -2 M -30 -58 C -20 -66 0 -68 14 -62',
  ears: 'M -47 -4 C -60 -8 -62 18 -46 18 M 48 -4 C 61 -8 63 18 47 18',
  torso: 'M -34 54 C -84 60 -92 140 -86 250 L 86 250 C 92 140 84 60 34 54',
  torsoF: 'M -34 54 C -84 60 -92 140 -86 250 L 86 250 C 92 140 84 60 34 54 C 14 66 -14 66 -34 54 Z',
  collar: 'M -30 56 L -12 80 L 0 62 L 12 80 L 30 56 M 0 84 L 0 240',
  arms: 'M -78 82 C -104 140 -106 200 -96 240 M 78 82 C 104 140 106 200 96 240',
  legs: 'M -64 250 L -60 350 L -16 350 L -10 250 M 10 250 L 16 350 L 60 350 L 64 250',
  legsF: 'M -64 250 L -60 350 L -16 350 L -10 250 Z M 10 250 L 16 350 L 60 350 L 64 250 Z',
  feet: 'M -64 350 C -72 366 -12 368 -14 352 M 14 352 C 12 368 72 366 64 350',
};
function drawDad(c, x, y, s, o = {}) {
  figure(c, x, y, s, o, (lid, look, mood) => [
    { d: DAD.torso, o: { w: 5, bleed: true } }, { d: DAD.collar, o: { w: 3.5 } }, { d: DAD.arms, o: { w: 5 } }, { d: DAD.legs, o: { w: 5 } }, { d: DAD.feet, o: { w: 5 } },
    { d: DAD.head, o: { w: 5.5, bleed: true } }, { d: DAD.ears, o: { w: 4.5 } }, { d: DAD.hairL, o: { w: 5 } },
    { fn: q => { if (DRY || q <= 0) return; c.save(); c.globalAlpha *= q;
      const t = mood === 'tired'; eye(c, -17, 2, 10, 11, 6, look, t ? Math.max(lid, .5) : lid); eye(c, 17, 2, 10, 11, 6, look, t ? Math.max(lid, .5) : lid);
      c.strokeStyle = INK; c.lineWidth = 4.5; c.lineCap = 'round'; // густые брови
      c.beginPath(); c.moveTo(-28, -16); c.lineTo(-8, -18); c.moveTo(8, -18); c.lineTo(28, -16); c.stroke();
      if (o.glasses) { c.lineWidth = 3; c.beginPath(); c.roundRect(-32, -10, 30, 24, 8); c.roundRect(2, -10, 30, 24, 8); c.moveTo(-2, 0); c.lineTo(2, 0); c.stroke(); }
      c.lineWidth = 3.5; mouth(c, mood, 1, 24, 12);
      // щетина
      c.fillStyle = 'rgba(60,50,45,.35)'; for (let i = 0; i < 26; i++) { const a = .35 + i / 26 * 2.4; c.beginPath(); c.arc(Math.cos(a) * 34 + nz(i) * 3, 20 + Math.sin(a) * 26, 1.6, 0, 7); c.fill(); }
      cheeks(c, -32, 34, 20, 7, .3); c.restore(); }, w: 100 },
    { d: DAD.headF, f: true, o: { col: '#F3CCAA', gap: 10 }, w: 100 },
    { d: DAD.hairF, f: true, o: { col: '#3a2a20', gap: 9 }, w: 100 },
    { d: DAD.torsoF, f: true, o: { col: o.col || BLU, gap: 12 }, w: 150 },
    { d: DAD.legsF, f: true, o: { col: '#4b4f63', gap: 12 }, w: 100 },
    { fn: q => { if (DRY) return; c.save(); c.globalAlpha *= q; c.fillStyle = '#F3CCAA'; c.strokeStyle = INK; c.lineWidth = 4; [[-96, 244], [96, 244]].forEach(([hx, hy]) => { c.beginPath(); c.arc(hx, hy, 13, 0, 7); c.fill(); c.stroke(); }); c.restore(); }, w: 30 },
  ]);
}

// ---------- МАЛЫШ (1–3 года, сидит) ----------
const BABY = {
  head: 'M -56 6 C -58 -38 -26 -60 4 -58 C 36 -58 60 -34 56 8 C 54 42 28 58 0 58 C -30 58 -54 40 -56 6',
  headF: 'M -56 6 C -58 -38 -26 -60 4 -58 C 36 -58 60 -34 56 8 C 54 42 28 58 0 58 C -30 58 -54 40 -56 6 Z',
  curl: 'M -4 -58 C -14 -84 14 -92 16 -74 C 17 -64 6 -64 6 -72',
  ears: 'M -56 -2 C -70 -6 -72 20 -55 20 M 56 -2 C 70 -6 72 20 55 20',
  body: 'M -40 56 C -70 70 -76 120 -64 150 C -40 170 40 170 64 150 C 76 120 70 70 40 56',
  bodyF: 'M -40 56 C -70 70 -76 120 -64 150 C -40 170 40 170 64 150 C 76 120 70 70 40 56 C 16 64 -16 64 -40 56 Z',
  legs: 'M -60 140 C -90 150 -96 176 -66 180 L -20 172 M 60 140 C 90 150 96 176 66 180 L 20 172',
  arms: 'M -58 80 C -84 96 -86 120 -70 128 M 58 80 C 84 96 86 120 70 128',
};
function drawBaby(c, x, y, s, o = {}) {
  figure(c, x, y, s, o, (lid, look, mood) => [
    { d: BABY.body, o: { w: 5, bleed: true } }, { d: BABY.legs, o: { w: 5 } }, { d: BABY.arms, o: { w: 5 } },
    { d: BABY.head, o: { w: 5.5, bleed: true } }, { d: BABY.ears, o: { w: 4.5 } }, { d: BABY.curl, o: { w: 4.5 } },
    { fn: q => { if (DRY || q <= 0) return; c.save(); c.globalAlpha *= q;
      if (mood === 'sleep') { eye(c, -20, 8, 12, 13, 8, look, 1); eye(c, 20, 8, 12, 13, 8, look, 1); }
      else if (mood === 'cry') { c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(-32, 6); c.lineTo(-12, 12); c.moveTo(12, 12); c.lineTo(32, 6); c.stroke();
        c.fillStyle = BLU; [[-24, 22], [24, 22]].forEach(([tx, ty]) => { const k = (T * 2 + tx) % 1; c.globalAlpha = q * (1 - k); c.beginPath(); c.ellipse(tx, ty + k * 30, 5, 7, 0, 0, 7); c.fill(); }); c.globalAlpha = q; }
      else { eye(c, -20, 6, 13, 15, 9, look, lid); eye(c, 20, 6, 13, 15, 9, look, lid); }
      c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round';
      if (o.pacifier) { c.fillStyle = PINK; c.beginPath(); c.ellipse(0, 32, 16, 10, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.arc(0, 32, 5, 0, 7); c.stroke(); }
      else mouth(c, mood, 0, 28, 10);
      cheeks(c, -36, 36, 26, 11, .6); c.restore(); }, w: 100 },
    { d: BABY.headF, f: true, o: { col: SKIN, gap: 10 }, w: 100 },
    { d: BABY.bodyF, f: true, o: { col: o.col || '#FFD36E', gap: 11 }, w: 120 },
  ]);
}

// ---------- рюкзак и вариант «девочка» для drawKid (рисуется отдельно, до/после drawKid) ----------
// kidExtras(c, x, y, s, { p, girl, backpack, bow }) — косички с бантиками и/или рюкзак школьника
function kidExtras(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.alpha != null) c.globalAlpha *= o.alpha;
  const parts = [];
  if (o.girl) {
    const PIG = 'M -52 -8 C -78 0 -82 40 -66 58 C -58 44 -56 20 -50 6 M 52 -8 C 78 0 82 40 66 58 C 58 44 56 20 50 6';
    parts.push({ d: PIG + ' Z', f: true, o: { col: HAIR, gap: 8 }, w: 60 }, { d: PIG, o: { w: 4.5 } });
    const BOW = 'M -60 -14 L -84 -30 L -82 0 Z M -60 -14 L -38 -32 L -40 0 Z M 60 -14 L 84 -30 L 82 0 Z M 60 -14 L 38 -32 L 40 0 Z';
    parts.push({ d: BOW, f: true, o: { col: o.bow || COR, gap: 7 }, w: 60 }, { d: BOW, o: { w: 4 } });
  }
  if (o.backpack) { // лямки поверх кофты
    parts.push({ d: 'M -30 54 C -40 90 -42 130 -36 160 M 30 54 C 40 90 42 130 36 160', o: { w: 9, col: o.packCol || '#E2342D', alpha: .85 } });
    parts.push({ d: 'M -30 54 C -40 90 -42 130 -36 160 M 30 54 C 40 90 42 130 36 160', o: { w: 3, col: INK } });
  }
  reveal(c, parts, p);
  c.restore();
}
// рюкзак за спиной: рисовать ДО drawKid
function backpackBehind(c, x, y, s, p = 1, col = '#E2342D') {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const B = 'M -66 70 C -76 60 76 60 66 70 L 70 170 C 60 186 -60 186 -70 170 Z';
  fill(c, B + '', p, { col, gap: 10 }); stroke(c, B, p, { w: 5 }); c.restore();
}

// ---------- ПТЕНЕЦ / ПТИЧКА и ГНЕЗДО ----------
const BIRD = {
  body: 'M -60 10 C -62 -40 -24 -66 8 -62 C 46 -58 66 -24 60 16 C 56 52 26 66 -4 64 C -36 62 -58 44 -60 10',
  bodyF: 'M -60 10 C -62 -40 -24 -66 8 -62 C 46 -58 66 -24 60 16 C 56 52 26 66 -4 64 C -36 62 -58 44 -60 10 Z',
  beak: 'M 44 -6 L 80 4 L 44 16 Z', tuft: 'M -2 -62 C -10 -82 6 -90 10 -74 M 8 -62 C 12 -84 28 -82 22 -66',
  feet: 'M -16 62 L -20 80 M -20 80 L -30 86 M -20 80 L -12 88 M 14 62 L 16 80 M 16 80 L 6 88 M 16 80 L 26 86',
};
function drawBird(c, x, y, s, o = {}) {
  const flap = o.flap ? Math.sin(T * 14) * .5 : 0;
  figure(c, x, y, s, o, (lid, look, mood) => [
    { d: BIRD.body, o: { w: 5, bleed: true } }, { d: BIRD.tuft, o: { w: 4 } },
    { fn: q => { c.save(); c.translate(-20, 6); c.rotate(-.3 - flap); const WG = 'M 0 0 C -50 -10 -70 30 -40 44 C -20 50 0 30 0 0 Z'; fill(c, WG, q, { col: o.wing || '#F2A93B', gap: 8 }); stroke(c, WG, q, { w: 4.5 }); c.restore(); }, w: 100 },
    { d: BIRD.beak + '', f: true, o: { col: '#F28C28', gap: 6 }, w: 40 }, { d: BIRD.beak, o: { w: 4 } },
    { d: BIRD.feet, o: { w: 3.5 } },
    { fn: q => { if (DRY || q <= 0) return; c.save(); c.globalAlpha *= q; eye(c, 22, -16, 12, 14, 8, look, lid); if (mood === 'scared') { c.strokeStyle = INK; c.lineWidth = 3.5; c.beginPath(); c.moveTo(8, -40); c.lineTo(32, -36); c.stroke(); } cheeks(c, 34, 34, 18, 8, .5); c.restore(); }, w: 60 },
    { d: BIRD.bodyF, f: true, o: { col: o.col || YEL, gap: 10 }, w: 120 },
  ]);
}
function drawNest(c, x, y, s, p = 1) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const N = 'M -120 0 C -110 70 110 70 120 0 C 80 18 -80 18 -120 0 Z';
  fill(c, N, p, { col: WOOD, gap: 9 }); stroke(c, N, p, { w: 5 });
  let tw = ''; for (let i = 0; i < 8; i++) { const a = -104 + i * 22; tw += `M ${a} ${12 + (i % 2) * 14} C ${a + 30} ${30 + (i % 3) * 10} ${a + 50} ${10} ${a + 70} ${26 + (i % 2) * 10} `; }
  stroke(c, tw, clamp(p * 1.3 - .3), { w: 3, col: '#8a5a2b' }); c.restore();
}

// ---------- ЁЖИК В НОРКЕ (маленький зверёк, который прячется) ----------
// o.peek 0..1 — насколько вылез из норки; o.hole:false — ёжик без норки (стоит на земле);
// o.mood: 'sad' (бровки домиком и слезинка) | 'happy' (улыбка); o.col — цвет иголок; o.bow — бантик (мама); o.pacifier — соска (малыш)
function hogBody(c, o) {
  let SP = 'M -90 0'; for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; const r = i % 2 ? 92 : 118; SP += ` L ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * .9 - 10).toFixed(1)}`; } SP += ' Z';
  fill(c, SP, 1, { col: o.col || '#8a6a4f', gap: 9, hand: false }); stroke(c, SP, 1, { w: 5, hand: false });
  const F = 'M -46 -30 C -40 -70 40 -70 46 -30 C 50 0 -50 0 -46 -30 Z';
  fill(c, F, 1, { col: '#E8C7A0', gap: 8, hand: false }); stroke(c, F, 1, { w: 4.5, hand: false });
  if (o.bow) { const B = 'M 30 -96 L 4 -118 L 6 -80 Z M 30 -96 L 58 -116 L 56 -78 Z'; fill(c, B, 1, { col: o.bow === true ? COR : o.bow, gap: 6, hand: false }); stroke(c, B, 1, { w: 4, hand: false }); }
  if (DRY) return;
  const lid = o.mood === 'sleep' ? 1 : blinkAt(T, o.seed || 4);
  eye(c, -16, -36, 9, 11, 6, o.look || [0, 0], lid); eye(c, 16, -36, 9, 11, 6, o.look || [0, 0], lid);
  c.fillStyle = INK; c.beginPath(); c.arc(0, -18, 6, 0, 7); c.fill(); cheeks(c, -28, 28, -16, 7, .55);
  c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round';
  if (o.mood === 'sad') {
    c.beginPath(); c.moveTo(-28, -54); c.lineTo(-8, -50); c.moveTo(28, -54); c.lineTo(8, -50); c.stroke();
    c.beginPath(); c.arc(0, -2, 8, 3.6, 5.8); c.stroke();
    const k = (T * .8) % 1; c.fillStyle = BLU; c.globalAlpha *= 1 - k; c.beginPath(); c.ellipse(-20, -24 + k * 26, 4, 6, 0, 0, 7); c.fill();
  } else if (o.mood === 'happy') { c.beginPath(); c.arc(0, -14, 9, .4, 2.7); c.stroke(); }
  if (o.pacifier) { c.fillStyle = PINK; c.beginPath(); c.ellipse(0, -8, 11, 7, 0, 0, 7); c.fill(); c.stroke(); }
}
function drawHedgehog(c, x, y, s, o = {}) {
  const pk = o.peek ?? 1;
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot); if (o.alpha != null) c.globalAlpha *= o.alpha;
  if (o.hole === false) { // без норки: появляется «прыжком»
    const k = back(clamp(p)); c.translate(0, 0); c.scale(k, k); c.globalAlpha *= clamp(p * 3);
    if (!DRY) { c.save(); c.fillStyle = 'rgba(60,40,20,.18)'; c.beginPath(); c.ellipse(0, 4, 110, 16, 0, 0, 7); c.fill(); c.restore(); }
    hogBody(c, o); c.restore(); return;
  }
  const HOLE = 'M -130 0 C -130 -40 130 -40 130 0 C 130 30 -130 30 -130 0 Z';
  fill(c, HOLE, p, { col: '#3b2a22', gap: 8, normal: true, alpha: .95 }); stroke(c, HOLE, p, { w: 5 });
  if (p >= 1 && pk > 0) {
    c.save(); if (!DRY) { c.beginPath(); c.rect(-200, -400, 400, 400); c.clip(); }
    c.translate(0, lerp(110, -34, eo(pk)));
    hogBody(c, o);
    c.restore();
    const LIP = 'M -130 0 C -130 32 130 32 130 0 C 100 14 -100 14 -130 0 Z'; fill(c, LIP, 1, { col: '#3b2a22', gap: 8, normal: true, alpha: .95, hand: false }); stroke(c, LIP, 1, { w: 5, hand: false });
  }
  c.restore();
}

// ---------- ЗАЙЧИК (любимая игрушка) ----------
// o: p, mood ('happy' | 'sleep'), look, col, alpha
const BUN = {
  earL: 'M -26 -44 C -46 -110 -34 -150 -18 -146 C -2 -142 -4 -90 -10 -48', earR: 'M 26 -44 C 46 -110 34 -150 18 -146 C 2 -142 4 -90 10 -48',
  earLi: 'M -22 -56 C -34 -100 -28 -132 -20 -130 C -12 -128 -12 -96 -14 -60', earRi: 'M 22 -56 C 34 -100 28 -132 20 -130 C 12 -128 12 -96 14 -60',
  head: 'M -50 0 C -54 -40 -24 -58 2 -56 C 30 -56 56 -38 52 2 C 50 34 26 48 0 48 C -28 48 -48 32 -50 0',
  body: 'M -36 44 C -64 60 -66 120 -50 140 C -24 156 24 156 50 140 C 66 120 64 60 36 44',
  paws: 'M -48 140 C -66 150 -60 166 -36 162 M 48 140 C 66 150 60 166 36 162 M -40 70 C -60 84 -58 104 -42 106 M 40 70 C 60 84 58 104 42 106',
};
function drawBunny(c, x, y, s, o = {}) {
  figure(c, x, y, s, o, (lid, look, mood) => [
    { d: BUN.body, o: { w: 5, bleed: true } }, { d: BUN.paws, o: { w: 4.5 } },
    { d: BUN.earL, o: { w: 5 } }, { d: BUN.earR, o: { w: 5 } }, { d: BUN.head, o: { w: 5.5, bleed: true } },
    { d: BUN.earLi + ' ' + BUN.earRi, f: true, o: { col: PINK, gap: 6 }, w: 40 },
    { fn: q => { if (DRY || q <= 0) return; c.save(); c.globalAlpha *= q;
      if (mood === 'sleep') { eye(c, -18, -6, 9, 10, 6, look, 1); eye(c, 18, -6, 9, 10, 6, look, 1); } else { eye(c, -18, -8, 9, 11, 6, look, lid); eye(c, 18, -8, 9, 11, 6, look, lid); }
      c.fillStyle = PINK; c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 10, 7, 5, 0, 0, 7); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(0, 15); c.lineTo(0, 22); c.arc(-7, 22, 7, 0, Math.PI * .9); c.moveTo(0, 22); c.arc(7, 22, 7, Math.PI, Math.PI * .1, true); c.stroke();
      cheeks(c, -32, 32, 14, 8, .55); c.restore(); }, w: 80 },
    { d: BUN.head + ' Z', f: true, o: { col: o.col || '#F4EEE6', gap: 10 }, w: 100 },
    { d: BUN.body + ' Z', f: true, o: { col: o.col || '#F4EEE6', gap: 11 }, w: 100 },
  ]);
}

// ---------- ПРЕДМЕТЫ ----------
// солнце с лучами, которые медленно вращаются; o.face — улыбка
function drawSun(c, x, y, r, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y);
  const C = ellipsePath(0, 0, r, r, 1.05, -1.6, 4); fill(c, C, clamp(p * 2 - .4), { col: YEL, gap: 10 }); stroke(c, C, clamp(p * 1.6), { w: 5 });
  let R = ''; const rot = T * .3; for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5; R += `M ${(Math.cos(a) * r * 1.25).toFixed(1)} ${(Math.sin(a) * r * 1.25).toFixed(1)} L ${(Math.cos(a) * r * (i % 2 ? 1.55 : 1.7)).toFixed(1)} ${(Math.sin(a) * r * (i % 2 ? 1.55 : 1.7)).toFixed(1)} `; }
  stroke(c, R, clamp(p * 2 - 1), { w: 6, col: '#F2A93B', hand: false });
  if (o.face !== false && p >= 1 && !DRY) { eye(c, -r * .3, -r * .1, r * .1, r * .12, r * .06, [0, 0], blinkAt(T, 9)); eye(c, r * .3, -r * .1, r * .1, r * .12, r * .06, [0, 0], blinkAt(T, 9)); c.strokeStyle = INK; c.lineWidth = 4; c.beginPath(); c.arc(0, r * .15, r * .3, .4, 2.7); c.stroke(); cheeks(c, -r * .52, r * .52, r * .2, r * .1, .6); }
  c.restore();
}
// телефон; o.screen(c, w, h) — что на экране; o.glow — синее свечение; o.notif — красный кружок
function drawPhone(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  const B = 'M -70 -140 C -70 -152 -60 -160 -48 -160 L 48 -160 C 60 -160 70 -152 70 -140 L 70 140 C 70 152 60 160 48 160 L -48 160 C -60 160 -70 152 -70 140 Z';
  if (o.glow && p >= 1 && !DRY) { c.save(); c.shadowColor = '#7fc8ff'; c.shadowBlur = 60; c.fillStyle = 'rgba(127,200,255,.25)'; c.fillRect(-60, -130, 120, 260); c.restore(); }
  fill(c, B, clamp(p * 2 - .5), { col: '#2b2b36', gap: 9, normal: true, alpha: .95 }); stroke(c, B, clamp(p * 1.5), { w: 5 });
  if (p >= 1 && !DRY) { c.fillStyle = o.glow ? '#cfeaff' : '#e9eef5'; c.beginPath(); c.roundRect(-58, -136, 116, 270, 10); c.fill(); if (o.screen) { c.save(); c.beginPath(); c.roundRect(-58, -136, 116, 270, 10); c.clip(); o.screen(c, 116, 270); c.restore(); }
    c.fillStyle = '#2b2b36'; c.beginPath(); c.roundRect(-20, -150, 40, 8, 4); c.fill();
    if (o.notif) { const k = popK(o.notif).s; c.fillStyle = RED; c.beginPath(); c.arc(60, -150, 20 * k, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = "700 26px 'Caveat'"; c.textAlign = 'center'; c.fillText(o.notifN || '1', 60, -141); } }
  c.restore();
}
// телевизор с ножками и антенной; o.screen(c, w, h)
function drawTV(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const B = 'M -150 -100 L 150 -104 L 154 110 L -152 112 Z', SC = 'M -126 -78 L 104 -80 L 106 88 L -126 90 Z';
  fill(c, B, clamp(p * 2 - .6), { col: WOOD, gap: 11 }); stroke(c, B, clamp(p * 1.6), { w: 5.5, bleed: true });
  stroke(c, SC + ' M -60 -104 L -100 -170 M 40 -104 L 90 -176 M -100 112 L -120 150 M 100 112 L 120 150', clamp(p * 1.6 - .3), { w: 5 });
  if (p >= 1 && !DRY) { c.save(); c.clip(new Path2D(SC)); c.fillStyle = o.on === false ? '#3a3a46' : '#bfe3ff'; c.fillRect(-130, -84, 240, 180); if (o.screen) { c.translate(-10, 5); o.screen(c, 230, 168); } c.restore();
    c.fillStyle = INK; [[130, -50], [130, -10]].forEach(([kx, ky]) => { c.beginPath(); c.arc(kx, ky, 9, 0, 7); c.fill(); }); }
  c.restore();
}
// тетрадь в клетку / дневник; o.lines — строки текста (пишутся по очереди при p), o.title
function drawNotebook(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  const B = 'M -170 -220 L 170 -222 L 172 222 L -168 224 Z';
  shadowRect(c, -170, -220, 342, 444, 8, 10, .2);
  if (!DRY) { c.fillStyle = '#fffef9'; c.fill(new Path2D(B)); c.save(); c.clip(new Path2D(B)); c.strokeStyle = 'rgba(79,168,232,.25)'; c.lineWidth = 1.5; for (let g = -220; g < 230; g += 22) { c.beginPath(); c.moveTo(-170, g); c.lineTo(172, g); c.stroke(); c.beginPath(); c.moveTo(g * .78, -222); c.lineTo(g * .78, 224); c.stroke(); } c.strokeStyle = 'rgba(226,52,45,.45)'; c.beginPath(); c.moveTo(-120, -222); c.lineTo(-120, 224); c.stroke(); c.restore(); }
  stroke(c, B, clamp(p * 3), { w: 4.5 });
  for (let i = 0; i < 6; i++) { if (!DRY) { c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.arc(-170, -180 + i * 72, 12, -1.2, 1.2); c.stroke(); } }
  if (o.title) write(c, o.title, 20, -160, clamp(p * 3 - .5), { size: 46, col: VIO });
  if (o.lines) o.lines.forEach((l, i) => write(c, l, -105, -90 + i * 66, clamp((p - .3) * o.lines.length / .7 - i), { font: 'note', size: 34, align: 'left' }));
  c.restore();
}
// мостик через пропасть/речку: доски появляются по очереди (метафора «связь», «переход»)
function drawBridge(c, x0, x1, y, p, o = {}) {
  if (p <= 0) return; const n = o.n || 9, sag = o.sag ?? 60, dy = x => y + Math.sin((x - x0) / (x1 - x0) * Math.PI) * sag;
  stroke(c, `M ${x0} ${y - 70} Q ${(x0 + x1) / 2} ${y - 70 + sag * 2} ${x1} ${y - 70}`, clamp(p * 2), { w: 4.5, col: '#8a5a2b' });
  stroke(c, `M ${x0} ${y - 70} L ${x0} ${y + 30} M ${x1} ${y - 70} L ${x1} ${y + 30}`, clamp(p * 3), { w: 7 });
  for (let i = 0; i < n; i++) {
    const k = clamp(p * n * 1.1 - i * 1.05); if (k <= 0) continue; const bx = lerp(x0 + 20, x1 - 20, (i + .5) / n), by = dy(bx), w = (x1 - x0) / n * .8;
    const d = `M ${bx - w / 2} ${by - 8} L ${bx + w / 2} ${by - 10} L ${bx + w / 2} ${by + 12} L ${bx - w / 2} ${by + 12} Z`;
    fill(c, d, k, { col: WOOD, gap: 7, hand: false }); stroke(c, d, k, { w: 4, hand: false });
    if (!DRY && k >= 1) { c.save(); c.strokeStyle = '#8a5a2b'; c.lineWidth = 3; c.beginPath(); c.moveTo(bx, by - 8); c.lineTo(bx, by - 70 + Math.sin((bx - x0) / (x1 - x0) * Math.PI) * sag); c.stroke(); c.restore(); }
  }
}
// кристалл-«сила внутри»: грани, блики, мягкое свечение
function drawCrystal(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const col = o.col || VIO2;
  if (o.glow !== false && p >= 1 && !DRY) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 220); g.addColorStop(0, 'rgba(255,230,140,.45)'); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.globalAlpha *= .7 + .3 * Math.sin(T * 3); c.fillRect(-220, -220, 440, 440); c.globalAlpha = 1; }
  const O = 'M 0 -130 L 70 -50 L 50 110 L -50 110 L -70 -50 Z', F = 'M 0 -130 L 0 110 M -70 -50 L -20 -40 L 0 -130 M 70 -50 L 20 -40 L 0 -130 M -20 -40 L -50 110 M 20 -40 L 50 110 M -20 -40 L 20 -40';
  fill(c, O, clamp(p * 2 - .5), { col, gap: 9 }); stroke(c, O, clamp(p * 1.6), { w: 5.5, bleed: true }); stroke(c, F, clamp(p * 1.6 - .5), { w: 3 });
  if (p >= 1) { sparkle(c, -30, -70, 12 + 4 * Math.sin(T * 4), .9); sparkle(c, 40, 30, 8 + 3 * Math.sin(T * 5 + 1), .8, '#fff'); }
  c.restore();
}
// облачко мыслей с рисунком внутри: o.draw(c) рисует в центре
function thought(c, x, y, w, h, p, o = {}) {
  if (p <= 0) return;
  let d = ''; const N = 12; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; const r = 1 + (i % 2 ? .12 : 0); d += (i ? 'L ' : 'M ') + (x + Math.cos(a) * w / 2 * r).toFixed(1) + ' ' + (y + Math.sin(a) * h / 2 * r).toFixed(1) + ' '; }
  if (!DRY) { c.save(); c.globalAlpha *= clamp(p * 3); c.fillStyle = '#fffdf7'; c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, 7); c.fill(); c.restore(); }
  stroke(c, ellipsePath(x, y, w / 2, h / 2, 1.05, -2.4, 6), clamp(p * 2), { w: 4.5 });
  if (o.tail) { const [tx, ty] = o.tail; [[.35, 18], [.6, 12], [.82, 8]].forEach(([k, r], i) => stroke(c, ellipsePath(lerp(x, tx, k + .1), lerp(y + h / 2 * .8, ty, k), r, r, 1, 0, i), clamp(p * 2 - 1), { w: 3.5, hand: false })); }
  if (o.draw && p >= .5) { c.save(); c.globalAlpha *= clamp(p * 2 - 1); c.translate(x, y); o.draw(c); c.restore(); }
}
