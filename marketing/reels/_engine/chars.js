// ===== Персонажи: ребёнок, мама, Бубука, тень-монстр, рука художника =====

// последовательное «прорисовывание» частей: parts = [{d, f:true(заливка), o, w(вес)}]
function reveal(c, parts, p) {
  if (p <= 0) return;
  let tot = 0; const ws = parts.map(pt => { const w = pt.w ?? (pt.f ? 260 : subs(pt.d).reduce((a, s) => a + sample(s).L, 0)); tot += w; return w; });
  let acc = 0; const qs = [];
  for (let i = 0; i < parts.length; i++) { qs.push(clamp((p * tot - acc) / ws[i])); acc += ws[i]; }
  // слои: сначала заливки (под линиями), потом линии и лицо — в порядке прорисовки
  for (const layer of [0, 1]) for (let i = 0; i < parts.length; i++) {
    const q = qs[i], pt = parts[i]; if (q <= 0) continue;
    if ((pt.f || pt.under ? 0 : 1) !== layer) continue;
    if (pt.fn) pt.fn(q); else if (pt.f) fill(c, pt.d, q, pt.o); else stroke(c, pt.d, q, pt.o);
  }
}
function blinkAt(t, seed = 0, per = 3.3) { const ph = ((t + hash(seed) * per) % per); return ph < .16 ? Math.sin(ph / .16 * Math.PI) : 0; }

// глаз: белок + зрачок + блик, eyelid = 0..1
function eye(c, x, y, rx, ry, pr, look, lid = 0, o = {}) {
  if (DRY) return; const j = nz(BOIL * 7.1 + x) * .6;
  c.save(); c.lineWidth = o.lw || 4; c.strokeStyle = INK; c.lineCap = 'round';
  if (lid > .85) { c.beginPath(); c.moveTo(x - rx, y + j); c.quadraticCurveTo(x, y + ry * .35, x + rx, y); c.stroke(); c.restore(); return; }
  const ryy = ry * (1 - lid);
  c.beginPath(); c.ellipse(x + j * .3, y, rx, ryy, 0, 0, Math.PI * 2); c.fillStyle = '#fff'; c.fill(); c.stroke();
  c.save(); c.clip();
  const px = x + look[0] * (rx - pr) * .8, py = y + look[1] * (ryy - pr) * .8;
  c.fillStyle = o.pcol || INK; c.beginPath(); c.arc(px, py, pr, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(px - pr * .35, py - pr * .38, pr * .38, 0, 7); c.fill();
  c.beginPath(); c.arc(px + pr * .35, py + pr * .3, pr * .16, 0, 7); c.fill();
  c.restore(); c.restore();
}
function cheeks(c, x1, x2, y, r, a = .5) { if (DRY) return; c.save(); c.globalAlpha = a; c.fillStyle = PINK; c.globalCompositeOperation = 'multiply'; c.beginPath(); c.ellipse(x1, y, r, r * .7, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x2, y, r, r * .7, 0, 0, 7); c.fill(); c.restore(); }
function line(c, d, w = 4, col = INK) { stroke(c, d, 1, { w, col, hand: false, amp: .8 }); }

// ---------- РЕБЁНОК (мальчик, пижама со звёздами) ----------
const KID = {
  head: 'M -49 4 C -51 -32 -24 -52 4 -51 C 34 -50 53 -26 50 6 C 48 36 24 52 -2 51 C -30 50 -48 30 -51 -2',
  headF: 'M -49 4 C -51 -32 -24 -52 4 -51 C 34 -50 53 -26 50 6 C 48 36 24 52 -2 51 C -30 50 -48 30 -49 4 Z',
  hairF: 'M -53 4 C -60 -42 -30 -70 2 -67 C 36 -72 62 -42 54 0 C 46 -20 34 -30 20 -25 C 12 -40 -8 -40 -16 -29 C -28 -37 -45 -22 -53 4 Z',
  hairL: 'M -53 4 C -60 -42 -30 -70 2 -67 C 36 -72 62 -42 54 0 M -8 -65 C -6 -84 10 -90 23 -81 M 14 -67 C 22 -80 37 -78 41 -69',
  ears: 'M -50 -5 C -64 -9 -67 16 -49 16 M 50 -5 C 64 -9 67 16 49 16',
  torso: 'M -32 50 C -50 62 -56 110 -52 165 L 52 165 C 56 110 50 62 32 50',
  torsoF: 'M -32 50 C -50 62 -56 110 -52 165 L 52 165 C 56 110 50 62 32 50 C 14 58 -14 58 -32 50 Z',
  collar: 'M -22 54 L 0 72 L 22 54 M 0 74 L 0 160',
  arms: 'M -46 72 C -70 100 -76 130 -66 154 M 46 72 C 70 100 76 130 66 154',
  legs: 'M -42 165 L -44 236 L -10 238 L -6 165 M 6 165 L 10 238 L 44 236 L 42 165',
  legsF: 'M -42 165 L -44 236 L -10 238 L -6 165 Z M 6 165 L 10 238 L 44 236 L 42 165 Z',
  feet: 'M -46 238 C -52 252 -8 254 -8 240 M 8 240 C 8 254 52 252 46 238',
};
function kidFace(c, mood, look, lid, a = 1, t = T) {
  if (DRY || a <= 0) return; c.save(); c.globalAlpha *= a;
  const big = mood === 'scared';
  if (mood === 'sleep') { eye(c, -18, 4, 11, 12, 6, look, 1); eye(c, 18, 4, 11, 12, 6, look, 1); }
  else { eye(c, -18, 2, big ? 13 : 11, big ? 16 : 13, big ? 5 : 7, look, lid); eye(c, 18, 2, big ? 13 : 11, big ? 16 : 13, big ? 5 : 7, look, lid); }
  c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round';
  const br = (x1, y1, x2, y2) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  if (mood === 'scared') { br(-28, -18, -10, -24); br(10, -24, 28, -18); }
  else if (mood === 'sad') { br(-28, -16, -10, -22); br(10, -22, 28, -16); }
  else if (mood === 'cautious') { br(-27, -17, -10, -19); br(10, -24, 27, -20); }
  else if (mood !== 'sleep') { c.beginPath(); c.arc(-18, -10, 10, -2.5, -.6); c.stroke(); c.beginPath(); c.arc(18, -10, 10, -2.5, -.6); c.stroke(); }
  c.beginPath(); c.lineWidth = 3.5;
  if (mood === 'scared') { c.ellipse(2, 30, 6, 8, 0, 0, 7); c.fillStyle = '#6b2e3a'; c.fill(); c.stroke(); }
  else if (mood === 'blow') { c.ellipse(2, 30, 7, 7, 0, 0, 7); c.fillStyle = '#6b2e3a'; c.fill(); c.stroke(); }
  else if (mood === 'sad') { c.arc(2, 38, 10, -2.6, -.5); c.stroke(); }
  else if (mood === 'cautious') { c.moveTo(-8, 30); c.quadraticCurveTo(2, 28, 12, 31); c.stroke(); }
  else { c.arc(2, 22, 13, .45, 2.7); c.stroke(); }
  cheeks(c, -32, 34, 20, mood === 'blow' ? 11 : 8, mood === 'blow' ? .75 : .5);
  if (mood === 'sad') { c.fillStyle = BLU; c.globalAlpha *= .8; c.beginPath(); c.moveTo(26, 16); c.quadraticCurveTo(20, 30, 26, 32); c.quadraticCurveTo(32, 30, 26, 16); c.fill(); }
  c.restore();
}
// o: p (прорисовка), pose: 'head'|'stand', mood, look, breath (0..1), seed, alpha, noBlink
function drawKid(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  if (o.alpha != null) c.globalAlpha = o.alpha;
  const lid = o.noBlink ? (o.lid || 0) : Math.max(o.lid || 0, blinkAt(T, o.seed || 1));
  const look = o.look || [0, 0]; const mood = o.mood || 'neutral';
  const breath = o.breath || 0;
  const parts = [];
  if (o.pose === 'stand') {
    parts.push({ fn: q => { c.save(); c.translate(0, 165); c.scale(1 + breath * .07, 1 + breath * .04); c.translate(0, -165); stroke(c, KID.torso, q, { w: 5, bleed: true }); c.restore(); } , w: 330 });
    parts.push({ d: KID.collar, o: { w: 3.5 } });
    parts.push({ d: KID.arms, o: { w: 5 } });
    parts.push({ d: KID.legs, o: { w: 5 } });
    parts.push({ d: KID.feet, o: { w: 5 } });
  }
  parts.push({ d: KID.head, o: { w: 5.5, bleed: true } });
  parts.push({ d: KID.ears, o: { w: 4.5 } });
  parts.push({ d: KID.hairL, o: { w: 5 } });
  parts.push({ fn: q => kidFace(c, mood, look, lid, q, T), w: 120 });
  parts.push({ d: KID.headF, f: true, o: { col: SKIN, gap: 10 } , w: 120 });
  parts.push({ d: KID.hairF, f: true, o: { col: o.hair || HAIR, gap: 9, alpha: .92 }, w: 120 });
  if (o.pose === 'stand') {
    parts.push({ fn: q => { c.save(); c.translate(0, 165); c.scale(1 + breath * .07, 1 + breath * .04); c.translate(0, -165); fill(c, KID.torsoF, q, { col: o.col || VIO2, gap: 11 }); c.restore(); }, w: 160, under: true });
    parts.push({ d: KID.legsF, f: true, o: { col: o.legCol || o.col || VIO2, gap: 11 }, w: 120 });
    parts.push({ fn: q => { if (q > .5 && !DRY) { [[-26, 92], [20, 110], [-14, 140], [30, 150], [-30, 200], [24, 212], [4, 120]].forEach(([sx, sy], i) => sparkle(c, sx, sy, 7, (q - .5) * 2 * .9, '#FFE27A')); } }, w: 20 });
    parts.push({ fn: q => { if (DRY) return; c.save(); c.globalAlpha *= q; c.fillStyle = SKIN; c.strokeStyle = INK; c.lineWidth = 4; [[-66, 158], [66, 158]].forEach(([hx, hy]) => { c.beginPath(); c.arc(hx, hy, 11, 0, 7); c.fill(); c.stroke(); }); c.restore(); }, w: 30 });
  }
  reveal(c, parts, p);
  c.restore();
}

// ---------- МАМА ----------
const MOM = {
  head: 'M -45 4 C -47 -30 -22 -48 4 -47 C 31 -46 49 -24 46 6 C 44 34 22 48 -2 47 C -28 46 -44 28 -47 -2',
  headF: 'M -45 4 C -47 -30 -22 -48 4 -47 C 31 -46 49 -24 46 6 C 44 34 22 48 -2 47 C -28 46 -44 28 -45 4 Z',
  hairF: 'M -50 12 C -62 -40 -30 -66 2 -64 C 36 -66 62 -40 52 12 C 58 44 54 74 44 92 L 34 40 C 34 8 20 -18 2 -26 C -18 -14 -32 8 -36 40 L -46 92 C -58 70 -58 42 -50 12 Z',
  hairL: 'M -46 92 C -58 70 -58 42 -50 12 C -62 -40 -30 -66 2 -64 C 36 -66 62 -40 52 12 C 58 44 54 74 44 92 M -36 40 C -32 8 -18 -14 2 -26 C 20 -18 34 8 34 40',
  bun: 'M -20 -78 C -26 -104 22 -108 20 -80 C 18 -64 -16 -62 -20 -78 Z',
  torso: 'M -30 48 C -72 58 -80 130 -74 236 L 74 236 C 80 130 72 58 30 48',
  torsoF: 'M -30 48 C -72 58 -80 130 -74 236 L 74 236 C 80 130 72 58 30 48 C 12 58 -12 58 -30 48 Z',
  armL: 'M -66 80 C -88 130 -90 180 -80 220',
  armR: 'M 66 80 C 88 130 90 180 80 220',
  legs: 'M -56 236 L -52 330 L -14 330 L -10 236 M 10 236 L 14 330 L 52 330 L 56 236',
  legsF: 'M -56 236 L -52 330 L -14 330 L -10 236 Z M 10 236 L 14 330 L 52 330 L 56 236 Z',
  // сидит на полу, обхватив колени
  sitTorso: 'M -30 48 C -66 62 -76 120 -70 200 L 60 206 C 70 130 64 66 30 48',
  sitTorsoF: 'M -30 48 C -66 62 -76 120 -70 200 L 60 206 C 70 130 64 66 30 48 C 12 58 -12 58 -30 48 Z',
  knees: 'M -60 204 C -40 120 60 110 110 150 C 140 176 150 206 150 214 L -60 214',
  kneesF: 'M -60 204 C -40 120 60 110 110 150 C 140 176 150 206 150 214 L -60 214 Z',
  sitArms: 'M 50 80 C 80 110 100 140 96 160 M -50 86 C -40 130 20 150 70 150',
};
function momFace(c, mood, look, lid, a = 1) {
  if (DRY || a <= 0) return; c.save(); c.globalAlpha *= a;
  if (mood === 'tired') { eye(c, -16, 4, 10, 11, 6, look, .55); eye(c, 16, 4, 10, 11, 6, look, .55); }
  else if (mood === 'calm') { eye(c, -16, 4, 10, 11, 6, look, 1); eye(c, 16, 4, 10, 11, 6, look, 1); }
  else { eye(c, -16, 2, 10, 12, 6, look, lid); eye(c, 16, 2, 10, 12, 6, look, lid); }
  c.strokeStyle = INK; c.lineWidth = 3.5; c.lineCap = 'round';
  if (mood === 'tired') { c.beginPath(); c.moveTo(-8, 30); c.lineTo(10, 31); c.stroke(); c.strokeStyle = 'rgba(120,90,140,.6)'; c.lineWidth = 2.5; c.beginPath(); c.arc(-16, 14, 8, .3, 2.8); c.stroke(); c.beginPath(); c.arc(16, 14, 8, .3, 2.8); c.stroke(); }
  else if (mood === 'worry') { c.beginPath(); c.arc(1, 36, 9, -2.6, -.5); c.stroke(); c.beginPath(); c.moveTo(-26, -15); c.lineTo(-9, -22); c.moveTo(9, -22); c.lineTo(26, -15); c.stroke(); }
  else { c.beginPath(); c.arc(1, 20, 12, .5, 2.6); c.stroke(); }
  // ресницы
  c.strokeStyle = INK; c.lineWidth = 3; c.beginPath(); c.moveTo(-27, -6); c.lineTo(-31, -11); c.moveTo(27, -6); c.lineTo(31, -11); c.stroke();
  cheeks(c, -30, 32, 20, 8, .45);
  c.restore();
}
function drawMom(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  if (o.alpha != null) c.globalAlpha = o.alpha;
  const lid = Math.max(o.lid || 0, blinkAt(T, (o.seed || 5) + 3));
  const parts = []; const pose = o.pose || 'stand';
  if (pose === 'stand') {
    parts.push({ d: MOM.torso, o: { w: 5, bleed: true } }, { d: MOM.armL, o: { w: 5 } }, { d: MOM.armR, o: { w: 5 } }); if (!o.legsOff) parts.push({ d: MOM.legs, o: { w: 5 } });
  } else {
    parts.push({ d: MOM.sitTorso, o: { w: 5, bleed: true } }, { d: MOM.knees, o: { w: 5 } }, { d: MOM.sitArms, o: { w: 5 } });
  }
  parts.push({ d: MOM.head, o: { w: 5.5, bleed: true } }, { d: MOM.hairL, o: { w: 5 } }, { d: MOM.bun, o: { w: 5 } });
  parts.push({ fn: q => momFace(c, o.mood || 'neutral', o.look || [0, 0], lid, q), w: 100 });
  parts.push({ d: MOM.headF, f: true, o: { col: SKIN, gap: 10 }, w: 100 });
  parts.push({ d: MOM.hairF, f: true, o: { col: o.hair || '#5a3826', gap: 9 }, w: 120 }, { d: MOM.bun, f: true, o: { col: o.hair || '#5a3826', gap: 8 }, w: 40 });
  if (pose === 'stand') parts.push({ d: MOM.torsoF, f: true, o: { col: o.col || COR, gap: 12 }, w: 150 }, ...(o.legsOff ? [] : [{ d: MOM.legsF, f: true, o: { col: '#6C7FD8', gap: 12 }, w: 100 }]));
  else parts.push({ d: MOM.sitTorsoF, f: true, o: { col: COR, gap: 12 }, w: 150 }, { d: MOM.kneesF, f: true, o: { col: '#6C7FD8', gap: 12 }, w: 120 });
  reveal(c, parts, p);
  c.restore();
}

// ---------- БУБУКА ----------
// пушистое тело: зубчики меха по эллипсу, низ шире
function bubBody() {
  const N = 30; const P = [];
  for (let i = 0; i <= N * 2; i++) {
    const a = -Math.PI / 2 + i / (N * 2) * Math.PI * 2;
    const low = Math.max(0, Math.sin(a));
    const r = (i % 2 ? 1.1 : 1) * (1 + nz(i * .7) * .025);
    P.push([Math.cos(a) * 100 * (1 + .14 * low) * r, Math.sin(a) * 106 * r + 12 * low]);
  }
  let d = `M ${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i + 1 < P.length; i += 2) d += ` Q ${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)} ${P[i + 1][0].toFixed(1)} ${P[i + 1][1].toFixed(1)}`;
  return d;
}
const BUB = {
  body: bubBody(),
  belly: 'M -48 36 C -50 96 50 96 48 36 C 46 6 -46 6 -48 36 Z',
  tuft: 'M -6 -108 C -22 -150 26 -164 22 -130 C 20 -116 2 -118 6 -132',
  ears: 'M -58 -78 C -84 -112 -62 -124 -44 -94 M 58 -78 C 84 -112 62 -124 44 -94',
  earsF: 'M -58 -78 C -84 -112 -62 -124 -44 -94 Z M 58 -78 C 84 -112 62 -124 44 -94 Z',
  arms: 'M -100 4 C -126 14 -124 44 -100 40 M 100 4 C 126 14 124 44 100 40',
  feet: 'M -56 112 C -68 136 -20 140 -18 116 M 56 112 C 68 136 20 140 18 116',
  feetF: 'M -56 112 C -68 136 -20 140 -18 116 Z M 56 112 C 68 136 20 140 18 116 Z',
};
BUB.bodyF = BUB.body + ' Z';
const BUBC = '#C9C2DE', BUBC2 = '#E7E2F2';
function bubFace(c, mood, look, lid, a = 1) {
  if (DRY || a <= 0) return; c.save(); c.globalAlpha *= a;
  const sc = mood === 'scared', hap = mood === 'happy';
  if (hap && lid < .5) { // счастливые глаза-дуги + блеск
    eye(c, -36, -22, 26, 30, 14, look, 0, { lw: 5 }); eye(c, 36, -22, 26, 30, 14, look, 0, { lw: 5 });
  } else {
    eye(c, -36, -22, 26, 30, sc ? 8 : 14, look, lid, { lw: 5 }); eye(c, 36, -22, 26, 30, sc ? 8 : 14, look, lid, { lw: 5 });
  }
  c.strokeStyle = INK; c.lineWidth = 4.5; c.lineCap = 'round';
  if (sc) { c.beginPath(); c.moveTo(-58, -56); c.lineTo(-22, -66); c.moveTo(22, -66); c.lineTo(58, -56); c.stroke(); }
  c.beginPath();
  if (sc) { c.moveTo(-16, 26); for (let i = 1; i <= 6; i++) c.lineTo(-16 + i * 5.5, 26 + (i % 2 ? -5 : 4)); c.stroke(); }
  else if (mood === 'surprised') { c.ellipse(0, 28, 9, 11, 0, 0, 7); c.fillStyle = '#6b2e3a'; c.fill(); c.stroke(); }
  else if (hap) { c.moveTo(-18, 20); c.quadraticCurveTo(-9, 34, 0, 22); c.quadraticCurveTo(9, 34, 18, 20); c.stroke(); }
  else { c.arc(0, 18, 10, .6, 2.5); c.stroke(); }
  cheeks(c, -64, 64, 12, 13, .6);
  c.restore();
}
// o: p, mood, look, squash (-1..1), tremble, alpha, seed, lid
function drawBubuka(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0 || s <= 0) return;
  c.save();
  const tr = o.tremble ? nz(T * 40) * 3 * o.tremble : 0;
  const sq = o.squash || 0;
  c.translate(x + tr, y); c.scale(s * (1 + sq * .12), s * (1 - sq * .12)); if (o.rot) c.rotate(o.rot);
  if (o.alpha != null) c.globalAlpha = o.alpha;
  const lid = Math.max(o.lid || 0, blinkAt(T, (o.seed || 11) + 7, 2.7));
  const parts = [
    { d: BUB.body, o: { w: 6, bleed: true, amp: 1.2 } },
    { fn: q => bubFace(c, o.mood || 'curious', o.look || [0, 0], lid, q), w: 160 },
    { d: BUB.tuft, o: { w: 9, col: VIO } },
    { d: BUB.ears, o: { w: 5 } },
    { d: BUB.arms, o: { w: 5 } },
    { d: BUB.feet, o: { w: 5 } },
    { d: BUB.bodyF, f: true, o: { col: BUBC, gap: 12, normal: true, alpha: .97 }, w: 200 },
    { d: BUB.belly, f: true, o: { col: BUBC2, gap: 10, alpha: .9, normal: true }, w: 60 },
    { d: BUB.earsF, f: true, o: { col: VIO2, gap: 7, normal: true, alpha: .95 }, w: 40 },
    { d: BUB.feetF, f: true, o: { col: VIO2, gap: 7, normal: true, alpha: .95 }, w: 40 },
  ];
  reveal(c, parts, p);
  c.restore();
}

// ---------- ТЕНЬ-МОНСТР ----------
function monsterPath(w, h) {
  // силуэт с рожками и зубцами по краям
  const P = []; const N = 26;
  for (let i = 0; i <= N; i++) {
    const t = i / N, a = Math.PI + t * Math.PI; // верхняя полуокружность
    let r = 1 + (i % 2 ? .08 : -.02) + nz(i * 1.3) * .05;
    if (i === 8 || i === 18) r = 1.45; // рожки
    P.push([Math.cos(a) * w / 2 * r, Math.sin(a) * h * r]);
  }
  let d = `M ${-w / 2} 40 L ${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 1; i < P.length; i++) d += ` L ${P[i][0].toFixed(1)} ${P[i][1].toFixed(1)}`;
  d += ` L ${w / 2} 40`;
  // «лапы» снизу
  for (let i = 0; i <= 6; i++) d += ` L ${(w / 2 - i * w / 6).toFixed(1)} ${(40 + (i % 2 ? 26 : 0))}`;
  return d + ' Z';
}
const MON = { body: monsterPath(240, 170) };
function drawMonster(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s);
  if (o.alpha != null) c.globalAlpha = o.alpha;
  fill(c, MON.body, p, { col: o.col || '#231d33', gap: 9, ang: .9, hand: o.hand ?? false, alpha: .93 });
  stroke(c, MON.body, clamp(p * 1.3), { w: 5, hand: false, col: INK });
  if (p > .7 && !DRY) {
    const lid = blinkAt(T, 3, 2.4); const a = clamp((p - .7) / .3) * (o.eyes ?? 1);
    c.save(); c.globalAlpha *= a; c.shadowColor = YEL; c.shadowBlur = 25;
    [[-44, -60], [44, -60]].forEach(([ex, ey]) => { c.fillStyle = '#FFF3A6'; c.beginPath(); c.ellipse(ex, ey, 22, 26 * (1 - lid * .9), 0, 0, 7); c.fill(); });
    c.shadowBlur = 0; c.fillStyle = INK; [[-44, -60], [44, -60]].forEach(([ex, ey]) => { c.beginPath(); c.arc(ex + (o.look || [0, 0])[0] * 8, ey + 4 + (o.look || [0, 0])[1] * 8, 8 * (1 - lid), 0, 7); c.fill(); });
    if (o.teeth) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-50, -6); for (let i = 0; i <= 8; i++) c.lineTo(-50 + i * 12.5, i % 2 ? 14 : -6); c.closePath(); c.fill(); }
    c.restore();
  }
  c.restore();
}

// ---------- РУКА ХУДОЖНИКА С МАРКЕРОМ ----------
// локальная система: кончик маркера в (0,0), маркер вдоль +x
const HAND = (() => {
  const P = s => new Path2D(s);
  return {
    nib: P('M 0 -2 L 22 -8 L 22 8 L 0 2 Z'),
    collar: P('M 22 -10 L 46 -15 L 46 15 L 22 10 Z'),
    body: P('M 46 -17 L 372 -17 C 386 -17 392 -8 392 0 C 392 8 386 17 372 17 L 46 17 Z'),
    band: P('M 260 -17 L 300 -17 L 300 17 L 260 17 Z'),
    forearm: P('M 360 -92 C 520 -110 760 -118 1100 -126 L 1100 126 C 760 118 540 108 380 86 Z'),
    sleeve: P('M 500 -118 C 514 -60 516 60 500 116 L 1100 140 L 1100 -146 Z'),
    back: P('M 196 -98 C 236 -132 332 -128 386 -100 C 426 -78 446 -22 436 22 C 426 64 372 86 318 88 C 276 90 240 74 220 52 L 196 -8 Z'),
    middle: P('M 118 -42 C 114 -66 134 -78 162 -76 C 194 -80 222 -90 248 -86 L 258 -38 C 220 -36 170 -30 140 -26 C 124 -26 118 -30 118 -42 Z'),
    index: P('M 58 -14 C 54 -38 72 -46 92 -44 L 150 -46 C 178 -52 210 -64 238 -62 L 248 -12 C 210 -6 172 6 140 6 L 88 8 C 70 10 58 4 58 -14 Z'),
    thumb: P('M 76 16 C 72 38 88 52 110 50 L 172 58 C 198 62 220 62 242 50 L 234 8 C 204 12 172 10 140 8 L 100 6 C 86 6 78 8 76 16 Z'),
    nailI: P('M 66 -18 C 66 -34 92 -36 98 -24 C 100 -14 72 -8 66 -18 Z'),
    nailT: P('M 86 26 C 86 14 110 12 116 22 C 118 32 92 38 86 26 Z'),
  };
})();
const HAND_LINES = 'M 212 -96 C 222 -122 254 -128 272 -112 M 272 -116 C 288 -138 322 -138 334 -116 M 170 -44 C 176 -36 178 -24 172 -16 M 150 30 C 156 36 168 38 176 34 M 420 -40 C 430 -10 428 20 418 40';
function drawHand(c, x, y, ang, ink, lift = 0, z = 1, kind = 'marker') {
  if (DRY) return;
  const im = IMG.hand, sh = IMG.handsh;
  if (!im) return drawHandV(c, x, y, ang, ink, lift, z, kind);
  const s = 1.45 * z * (1 + lift * .06), TX = 336, TY = 228;
  const r = -.06 + (ang - .78) * .9;
  // тень: родная тень с фото + мягкая тень силуэта, уходит дальше при подъёме
  c.save(); c.translate(x + (6 + lift * 34) * z, y + (10 + lift * 44) * z); c.rotate(r); c.scale(s, s);
  c.globalAlpha = 1 - lift * .5; c.drawImage(sh, -TX, -TY);
  c.filter = `blur(${(6 + lift * 12) * z}px)`; c.globalAlpha = .22 * (.4 + lift * .6); c.globalCompositeOperation = 'multiply';
  c.drawImage(HANDSIL(), -TX, -TY);
  c.restore();
  c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s);
  c.drawImage(im, -TX, -TY);
  // рукав-резинка, закрывает продлённую руку
  const dx = .876, dy = .482, px = -dy, py = dx, cx = 668, cy = 418, hw = 112;
  const P = new Path2D();
  P.moveTo(cx + px * hw, cy + py * hw);
  P.bezierCurveTo(cx + px * hw * .3 - dx * 14, cy + py * hw * .3 - dy * 14, cx - px * hw * .3 - dx * 14, cy - py * hw * .3 - dy * 14, cx - px * hw, cy - py * hw);
  P.lineTo(cx - px * hw * 1.15 + dx * 2400, cy - py * hw * 1.15 + dy * 2400); P.lineTo(cx + px * hw * 1.15 + dx * 2400, cy + py * hw * 1.15 + dy * 2400); P.closePath();
  c.fillStyle = '#7B4BC9'; c.fill(P);
  c.save(); c.clip(P);
  const g = c.createLinearGradient(cx + px * hw, cy + py * hw, cx - px * hw, cy - py * hw);
  g.addColorStop(0, 'rgba(40,15,80,.45)'); g.addColorStop(.35, 'rgba(255,255,255,.12)'); g.addColorStop(.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(40,15,80,.35)');
  c.fillStyle = g; c.fill(P);
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 5;
  for (let i = -30; i < 30; i++) { const o = i * 13; c.beginPath(); c.moveTo(cx - px * 400 + dx * (o + 8), cy - py * 400 + dy * (o + 8)); c.lineTo(cx + px * 400 + dx * o, cy + py * 400 + dy * o); c.stroke(); }
  for (let i = 0; i < 6; i++) { const o = 6 + i * 13; c.beginPath(); c.moveTo(cx + px * hw * 1.2 + dx * o, cy + py * hw * 1.2 + dy * o); c.lineTo(cx - px * hw * 1.2 + dx * o, cy - py * hw * 1.2 + dy * o); c.strokeStyle = 'rgba(30,10,60,.22)'; c.lineWidth = 3; c.stroke(); }
  c.restore();
  c.restore();
}
let _sil = null;
function HANDSIL() {
  if (_sil) return _sil; const im = IMG.hand; _sil = document.createElement('canvas'); _sil.width = im.width; _sil.height = im.height;
  const x = _sil.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = '#3c2818'; x.fillRect(0, 0, im.width, im.height); return _sil;
}
function drawHandV(c, x, y, ang, ink, lift = 0, z = 1, kind = 'marker') {
  if (DRY) return;
  const s = 1.1 * z * (1 + lift * .05);
  // тень на бумаге
  c.save(); c.translate(x + (22 + lift * 40) * z, y + (34 + lift * 46) * z); c.rotate(ang); c.scale(s, s);
  c.filter = `blur(${(10 + lift * 10) * z}px)`; c.fillStyle = 'rgba(70,45,30,.24)';
  for (const k of ['forearm', 'back', 'middle', 'index', 'thumb', 'body', 'collar']) c.fill(HAND[k]);
  c.restore();
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  const skinG = c.createLinearGradient(0, -120, 0, 120); skinG.addColorStop(0, '#E9B48F'); skinG.addColorStop(.45, '#F7D2B3'); skinG.addColorStop(1, '#D99D78');
  const OL = '#8c5a40';
  const part = (p, f) => { c.fillStyle = f; c.fill(p); c.lineWidth = 2.6; c.strokeStyle = OL; c.stroke(p); };
  part(HAND.forearm, skinG);
  // рукав-резинка
  c.fillStyle = '#7B4BC9'; c.fill(HAND.sleeve); c.save(); c.clip(HAND.sleeve); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 5;
  for (let i = 0; i < 14; i++) { c.beginPath(); c.moveTo(500 + i * 14, -150); c.lineTo(506 + i * 14, 150); c.stroke(); } c.restore();
  c.lineWidth = 2.6; c.strokeStyle = '#4a2a80'; c.stroke(HAND.sleeve);
  part(HAND.back, skinG);
  part(HAND.middle, skinG);
  // маркер
  c.fillStyle = ink === YEL ? '#c99a10' : ink; c.fill(HAND.nib);
  c.fillStyle = '#e9e6ee'; c.fill(HAND.collar); c.strokeStyle = '#555'; c.lineWidth = 2; c.stroke(HAND.collar);
  const bg = c.createLinearGradient(0, -17, 0, 17); bg.addColorStop(0, '#5a5763'); bg.addColorStop(.3, '#2a2830'); bg.addColorStop(1, '#141218');
  if (kind === 'pencil') { const pg = c.createLinearGradient(0, -17, 0, 17); pg.addColorStop(0, '#ffd35a'); pg.addColorStop(.5, '#f4b400'); pg.addColorStop(1, '#c68a00'); c.fillStyle = pg; } else c.fillStyle = bg;
  c.fill(HAND.body); c.fillStyle = kind === 'pencil' ? '#f08aa0' : ink; c.fill(HAND.band);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(60, -9); c.lineTo(360, -9); c.stroke();
  part(HAND.thumb, skinG);
  part(HAND.index, skinG);
  c.fillStyle = 'rgba(255,235,228,.9)'; c.fill(HAND.nailI); c.fill(HAND.nailT); c.strokeStyle = OL; c.lineWidth = 1.8; c.stroke(HAND.nailI); c.stroke(HAND.nailT);
  c.strokeStyle = 'rgba(140,90,64,.7)'; c.lineWidth = 2.2; c.stroke(new Path2D(HAND_LINES));
  c.restore();
}
