// ===== Камера, бумага, переворот листа, рука, субтитры, кадр =====
const AX = 540, AY = 790; // точка экрана, куда смотрит камера

// ---------- бумага ----------
let PAPER_PAT = null, VIGN = null;
function makePaper() {
  const S = 512, cv2 = document.createElement('canvas'); cv2.width = cv2.height = S; const g = cv2.getContext('2d');
  const id = g.createImageData(S, S); const d = id.data;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4;
    const blot = (Math.sin(x / S * Math.PI * 2 * 2 + Math.sin(y / S * Math.PI * 2 * 3)) + Math.sin(y / S * Math.PI * 2 * 2 + 1.3)) * .5;
    const v = 255 - (Math.random() * 8 + (Math.random() < .012 ? 16 : 0) + (blot + 1) * 2.5);
    d[i] = v; d[i + 1] = v - 2; d[i + 2] = v - 6; d[i + 3] = 255;
  }
  g.putImageData(id, 0, 0);
  // волокна
  for (let k = 0; k < 140; k++) {
    const x = Math.random() * S, y = Math.random() * S, a = Math.random() * Math.PI, l = 6 + Math.random() * 18;
    for (const [dx, dy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
      g.strokeStyle = `rgba(150,130,100,${.08 + Math.random() * .1})`; g.lineWidth = .8; g.beginPath();
      g.moveTo(x + dx, y + dy); g.quadraticCurveTo(x + dx + Math.cos(a) * l / 2 + 3, y + dy + Math.sin(a) * l / 2, x + dx + Math.cos(a) * l, y + dy + Math.sin(a) * l); g.stroke();
    }
  }
  PAPER_PAT = ctx.createPattern(cv2, 'repeat');
  // виньетка и тёплый свет (экран)
  const v = document.createElement('canvas'); v.width = W; v.height = H; const vg = v.getContext('2d');
  let gr = vg.createRadialGradient(W * .42, H * .36, 200, W * .5, H * .5, H * .78);
  gr.addColorStop(0, 'rgba(255,248,230,0)'); gr.addColorStop(.7, 'rgba(120,90,60,.03)'); gr.addColorStop(1, 'rgba(70,45,25,.17)');
  vg.fillStyle = gr; vg.fillRect(0, 0, W, H);
  gr = vg.createLinearGradient(0, 0, W, H); gr.addColorStop(0, 'rgba(255,240,200,.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  vg.fillStyle = gr; vg.fillRect(0, 0, W, H);
  VIGN = v;
}
function paper(c, vx0, vy0, vx1, vy1) {
  c.fillStyle = PAPERC; c.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = PAPER_PAT; c.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0); c.restore();
}

// ---------- камера ----------
function camAt(t) {
  const K = CAM; let i = 0; while (i < K.length - 1 && K[i + 1].t <= t) i++;
  const a = K[i], b = K[Math.min(i + 1, K.length - 1)];
  let k = b.t > a.t ? clamp((t - a.t) / (b.t - a.t)) : 1; k = (b.e || ease)(k);
  if (a.sheet !== b.sheet) k = 0;
  let x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, k), z = lerp(a.z, b.z, k);
  // во время длинного переезда — отъезд, «вид сверху на лист»
  if (b.dip && a.sheet === b.sheet) z *= 1 - b.dip * Math.sin(Math.PI * k);
  // «ручная» камера
  x += nz(t * .35) * 5; y += nz(t * .3 + 9) * 5;
  const r = nz(t * .25 + 3) * .006 + lerp(a.r || 0, b.r || 0, k);
  return { x, y, z, r, sheet: a.sheet };
}
function applyCam(c, cam) { c.setTransform(1, 0, 0, 1, 0, 0); c.translate(AX, AY); c.rotate(cam.r); c.scale(cam.z, cam.z); c.translate(-cam.x, -cam.y); }

function drawSheet(c, sheet, t, cam) {
  applyCam(c, cam);
  const vx0 = cam.x - (AX + 200) / cam.z, vx1 = cam.x + (W - AX + 200) / cam.z, vy0 = cam.y - (AY + 200) / cam.z, vy1 = cam.y + (H - AY + 200) / cam.z;
  if (!DRY) paper(c, vx0, vy0, vx1, vy1);
  for (const L of LINKS) if (L.sheet === sheet && t >= L.t0) { c.save(); L.fn(c); c.restore(); }
  for (const s of SCN) {
    if (s.sheet !== sheet || t < s.t0 - .05) continue;
    if (s.ox + 1080 < vx0 || s.ox > vx1 || s.oy + 1700 < vy0 || s.oy > vy1) continue;
    c.save(); c.translate(s.ox, s.oy); s.fn(c); c.restore();
  }
}

// ---------- переворот листа ----------
let OFF = null, OFFC = null;
function flipFrame(t) {
  const k = ease(seg(t, FLIP0, FLIP1));
  const cam2 = camAt(Math.max(t, FLIP1 - .001)); cam2.sheet = 2;
  drawSheet(ctx, 2, t, Object.assign({}, CAM_SHEET2_START));
  if (DRY) return;
  const cam1 = camAt(FLIP0 - .001);
  if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OFFC = OFF.getContext('2d'); }
  OFFC.setTransform(1, 0, 0, 1, 0, 0);
  const saveT = T; drawSheet(OFFC, 1, FLIP0 - .001, cam1); T = saveT;
  OFFC.setTransform(1, 0, 0, 1, 0, 0); OFFC.drawImage(VIGN, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const th = k * Math.PI; const cs = Math.cos(th), sn = Math.sin(th);
  // тень на новом листе
  const edgeY = H * cs;
  if (cs > 0) {
    const g = ctx.createLinearGradient(0, edgeY, 0, edgeY + 160); g.addColorStop(0, `rgba(60,40,20,${.35 * sn})`); g.addColorStop(1, 'rgba(60,40,20,0)');
    ctx.fillStyle = g; ctx.fillRect(0, edgeY, W, 160);
    const N = 60;
    for (let i = 0; i < N; i++) {
      const y0 = H * i / N, y1 = H * (i + 1) / N;
      const py0 = y0 * cs, py1 = y1 * cs; const zz = 1 / (1 - (y0 / H) * sn * .45);
      const sw = W * zz, sx = (W - sw) / 2;
      ctx.drawImage(OFF, 0, y0, W, y1 - y0, sx, py0, sw, py1 - py0 + 1);
    }
    ctx.fillStyle = `rgba(255,250,240,${.25 * sn})`; ctx.fillRect(0, 0, W, edgeY);
  }
  // рука держит нижний край
  if (k < .55) { const zz = 1 / (1 - sn * .45); drawHand(ctx, W * .5 + 160 * zz, edgeY - 20, .9, INK, .6, zz); }
}

// ---------- траектория руки (предварительный проход) ----------
let HT = null, RAWP = [];
function buildHandTrack(nFrames) {
  const raw = [];
  DRY = true;
  for (let f = 0; f < nFrames; f++) { setTime(wt(f / FPS)); PENS = []; worldFrame(); const pp = PENS.filter(q => q.kind !== 'none'); raw.push(pp.length ? pp[pp.length - 1] : null); }
  DRY = false;
  RAWP = raw.map(r => r ? [Math.round(r.x), Math.round(r.y), r.kind] : null);
  HT = new Array(nFrames).fill(null);
  const act = []; raw.forEach((r, i) => { if (r) act.push(i); });
  for (let i = 0; i < nFrames; i++) {
    if (raw[i]) { HT[i] = { x: raw[i].x, y: raw[i].y, col: raw[i].col, kind: raw[i].kind, lift: 0, vis: 1 }; continue; }
    // ближайшие активные кадры
    let a = -1, b = -1; for (let j = i - 1; j >= 0; j--) if (raw[j]) { a = j; break; } for (let j = i + 1; j < nFrames; j++) if (raw[j]) { b = j; break; }
    const gap = a >= 0 && b >= 0 ? (b - a) / FPS : 99;
    if (gap < 1.0 && Math.hypot(raw[b].x - raw[a].x, raw[b].y - raw[a].y) < 1400) {
      const k = sine((i - a) / (b - a));
      HT[i] = { x: lerp(raw[a].x, raw[b].x, k), y: lerp(raw[a].y, raw[b].y, k) - Math.sin(k * Math.PI) * 30, col: k < .5 ? raw[a].col : raw[b].col, kind: k < .5 ? raw[a].kind : raw[b].kind, lift: Math.sin(k * Math.PI), vis: 1 };
      continue;
    }
    const out = (r, k) => ({ x: r.x + 760 * k, y: r.y + 980 * k, col: r.col, kind: r.kind, lift: k, vis: 1 });
    if (a >= 0 && (i - a) / FPS < .5) { HT[i] = out(raw[a], ei((i - a) / FPS / .5)); continue; }
    if (b >= 0 && (b - i) / FPS < .5) { HT[i] = out(raw[b], ei((b - i) / FPS / .5)); continue; }
  }
}

// ---------- субтитры ----------
// Слова появляются в такт голосу: время каждого слова — из WORDS ([[начало, конец, 'слово'], ...] из out/words.json,
// копируется в scenes.js). Без WORDS слова распределяются по фразе равномерно.
// Ещё не сказанные слова видны бледно (бумажка не прыгает), сказанное «выпрыгивает» чёрным,
// *слова в звёздочках* — крупнее, под ними жёлтый маркер протягивается слева направо.
const SUBW = new Map();
function subWordTimes(cur) {
  let r = SUBW.get(cur); if (r) return r;
  const ws = cur[2].split(' ').filter(Boolean), n = ws.length;
  const VW = (typeof WORDS !== 'undefined' ? WORDS : []).filter(w => w[0] >= cur[0] - .25 && w[0] < cur[1] - .05);
  if (VW.length) r = ws.map((_, i) => Math.max(cur[0], VW[Math.min(VW.length - 1, Math.floor(i * VW.length / n))][0] - .04));
  else { const span = Math.max(.3, (cur[1] - cur[0]) * .8); r = ws.map((_, i) => cur[0] + span * i / n); }
  SUBW.set(cur, r); return r;
}
function drawSubs(t) {
  if (DRY) return;
  let cur = null; for (const s of SUBT_V) if (t >= s[0] && t < s[1]) cur = s;
  if (!cur) return;
  const k = eo(seg(t, cur[0] - .12, cur[0] + .1)), out = seg(t, cur[1] - .1, cur[1]);
  const txt = cur[2]; const size = 52; const wt0 = subWordTimes(cur); const KIN = typeof SUB_KINETIC === 'undefined' || SUB_KINETIC;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `400 ${size}px 'Pangolin', 'Caveat'`;
  const words = txt.split(' ').filter(Boolean); const lines = []; let ln = [];
  const mw = s => ctx.measureText(s.replace(/\*/g, '')).width;
  words.forEach((w, i) => { const tst = ln.concat([w]).join(' '); if (mw(tst) > 800 && ln.length) { lines.push(ln); ln = [w]; } else ln.push(w); });
  lines.push(ln);
  const lineStr = l => l.join(' ');
  const lh = size * 1.22, bw = Math.max(...lines.map(l => mw(lineStr(l)))) + 56, bh = lines.length * lh + 30;
  const cx = 510, cy = 1452 - (lines.length - 1) * lh * .5;
  const rot = (strSeed(txt) % 2 ? 1 : -1) * .012;
  ctx.translate(cx, cy + (1 - k) * 18); ctx.rotate(rot); ctx.globalAlpha = k * (1 - out);
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(60,40,20,.25)'; ctx.fillRect(-bw / 2 + 6, -bh / 2 + 10, bw, bh); ctx.restore();
  ctx.fillStyle = 'rgba(255,253,246,.96)'; ctx.beginPath(); const sd = strSeed(txt);
  const pts = 20; for (let i = 0; i < pts; i++) { const tt = i / pts; let px, py;
    if (tt < .25) { px = -bw / 2 + bw * tt * 4; py = -bh / 2; } else if (tt < .5) { px = bw / 2; py = -bh / 2 + bh * (tt - .25) * 4; } else if (tt < .75) { px = bw / 2 - bw * (tt - .5) * 4; py = bh / 2; } else { px = -bw / 2; py = bh / 2 - bh * (tt - .75) * 4; }
    ctx.lineTo(px + nz(sd + i) * 3, py + nz(sd + 30 + i) * 3); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SUB_EDGE; ctx.lineWidth = SUB_EDGE.endsWith('.35)') ? 2 : 3; ctx.stroke();
  ctx.textBaseline = 'middle'; let wi = 0; const sp = ctx.measureText(' ').width; const A0 = ctx.globalAlpha;
  lines.forEach((l, li) => {
    const y = -bh / 2 + 15 + lh * (li + .5); let x = -mw(lineStr(l)) / 2;
    for (const w of l) {
      const hl = /\*/.test(w); const ww = w.replace(/\*/g, ''); const wd = ctx.measureText(ww).width;
      const kw = KIN ? seg(t, wt0[wi], wt0[wi] + .16) : 1; const pk = KIN ? seg(t, wt0[wi], wt0[wi] + .3) : 1;
      if (hl && kw > 0) { const sw = eo(seg(t, wt0[wi] + .05, wt0[wi] + .4)); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = SUB_HL; ctx.fillRect(x - 5, y - size * .3, (wd + 10) * sw, size * .64); ctx.restore(); }
      const sc = KIN ? 1 + (hl ? .12 : .06) * Math.sin(Math.PI * pk) * (1 - pk * .3) : 1;
      ctx.save(); ctx.translate(x + wd / 2, y + 2 - (KIN ? (1 - eo(kw)) * 8 : 0)); ctx.scale(sc, sc);
      ctx.globalAlpha = A0 * (.22 + .78 * kw); ctx.fillStyle = kw < 1 && kw <= 0 ? '#8d8796' : INK;
      ctx.textAlign = 'center'; ctx.fillText(ww, 0, 0); ctx.restore();
      x += wd + sp; wi++;
    }
  });
  ctx.restore();
}

// ---------- крупные слова поверх кадра (PUNCH) ----------
// PUNCH = [[время голоса, 'ТЕКСТ', {x, y, size, col, rot, dur, under}], ...] — 1–3 раза за ролик, на самых сильных словах.
function drawPunch(t) {
  if (DRY || typeof PUNCH === 'undefined') return;
  for (const [t0, str, o0] of PUNCH) {
    const o = Object.assign({ x: 540, y: 560, size: 150, col: VIO, rot: -.05, dur: 1.4, under: YEL }, o0 || {});
    if (t < t0 || t > t0 + o.dur + .25) continue;
    const kin = seg(t, t0, t0 + .32), kout = seg(t, t0 + o.dur, t0 + o.dur + .25);
    const s = (kin < 1 ? back(kin) : 1) * (1 + .03 * Math.sin((t - t0) * 6)) * (1 + kout * .15);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(o.x, o.y); ctx.rotate(o.rot + nz(t0 * 7) * .03); ctx.scale(s, s);
    ctx.globalAlpha = clamp(kin * 3) * (1 - kout);
    ctx.font = `700 ${o.size}px 'Caveat'`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(str).width;
    if (o.under) { const u = eo(seg(t, t0 + .15, t0 + .55)); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = o.under; ctx.globalAlpha *= .8; ctx.lineCap = 'round'; ctx.lineWidth = o.size * .22; ctx.beginPath(); ctx.moveTo(-w / 2, o.size * .3); ctx.lineTo(-w / 2 + w * u, o.size * .3 + 4); ctx.stroke(); ctx.restore(); }
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = o.size * .14; ctx.strokeText(str, 0, 0);
    ctx.fillStyle = o.col; ctx.fillText(str, 0, 0);
    ctx.restore();
  }
}

// ---------- глубина: зерно плёнки, пылинки, тёплый свет ----------
// LOOK в scenes.js может выключить что-то: const LOOK = { grain: false }
let GRAIN = null;
function makeGrain() {
  GRAIN = [];
  for (let k = 0; k < 6; k++) {
    const g = document.createElement('canvas'); g.width = 540; g.height = 960; const gc = g.getContext('2d');
    const id = gc.createImageData(540, 960); const d = id.data;
    for (let i = 0; i < d.length; i += 4) { const v = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 90; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    gc.putImageData(id, 0, 0); GRAIN.push(g);
  }
}
const DUST = Array.from({ length: 26 }, (_, i) => ({ x: hash(i * 3.1) * 1400, y: hash(i * 7.7) * 2400, r: 2 + hash(i * 1.9) * 7, a: .05 + hash(i * 5.3) * .1, p: .25 + hash(i * 2.2) * .5 }));
function drawLook(t, cam) {
  if (DRY) return;
  const L = Object.assign({ grain: true, dust: true, leak: true }, typeof LOOK !== 'undefined' ? LOOK : {});
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (L.leak) { // мягкий тёплый свет медленно гуляет по краю
    const lx = W * (.85 + .15 * nz(t * .07)), ly = H * (.15 + .2 * nz(t * .05 + 4));
    const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, 900); g.addColorStop(0, 'rgba(255,190,120,.10)'); g.addColorStop(1, 'rgba(255,190,120,0)');
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
  }
  if (L.dust && cam) { // пылинки ближе к камере — двигаются быстрее листа (параллакс)
    for (const d of DUST) {
      const x = ((d.x - cam.x * d.p * cam.z + nz(t * .2 + d.r) * 30) % 1400 + 1400) % 1400 - 160, y = ((d.y - cam.y * d.p * cam.z - t * 6 * d.p) % 2400 + 2400) % 2400 - 240;
      const g = ctx.createRadialGradient(x, y, 0, x, y, d.r * 3); g.addColorStop(0, `rgba(255,250,235,${d.a * 2.2})`); g.addColorStop(1, 'rgba(255,250,235,0)');
      ctx.fillStyle = g; ctx.fillRect(x - d.r * 3, y - d.r * 3, d.r * 6, d.r * 6);
    }
  }
  if (L.grain) { if (!GRAIN) makeGrain(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .07; ctx.drawImage(GRAIN[Math.floor(t * 12) % GRAIN.length], 0, 0, W, H); }
  ctx.restore();
}

// ---------- кадр ----------
function setTime(t) { T = t; BOIL = Math.floor(t * 8); }
function worldFrame() {
  const t = T;
  if (t >= FLIP0 && t < FLIP1) { flipFrame(t); return; }
  const cam = camAt(t);
  drawSheet(ctx, cam.sheet, t, cam);
}
let QA = false; // проверка (qa.js): кадр без руки, субтитров и зерна
function frame(f) {
  setTime(wt(f / FPS)); PENS = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  worldFrame();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!(T >= FLIP0 && T < FLIP1)) ctx.drawImage(VIGN, 0, 0);
  if (QA) { drawPunch(f / FPS); return; }
  const h = HT && HT[f];
  if (h && h.vis && !(T >= FLIP0 && T < FLIP1)) {
    const cam = camAt(T); const zz = Math.pow(cam.z, .35);
    const ang = .78 + (h.x - 540) / 1080 * .22 + nz(T * 1.3) * .03;
    drawHand(ctx, h.x, h.y, ang, h.col || INK, h.lift, zz, h.kind);
  }
  drawLook(T, (T >= FLIP0 && T < FLIP1) ? null : camAt(T));
  drawPunch(f / FPS);
  drawSubs(f / FPS);
  if (typeof SPEED !== 'undefined' && SPEED) drawSpeed(f / FPS);
  if (typeof LEVELS !== 'undefined' && (typeof VOICE_WAVE === 'undefined' || VOICE_WAVE)) drawVoice(f / FPS);
}

// ---------- значок «×2» справа вверху: подсказка, что рилс можно ускорить (в Instagram — зажать правый край) ----------
function drawSpeed(t) {
  if (DRY) return;
  // SPEED = true или { hide: сек } — спрятать значок к концовке (чтобы не спорил с «НАПИШИ «СЛОВО»»)
  const hideT = (typeof SPEED === 'object' && SPEED.hide) || 1e9;
  const k = eo(seg(t, .6, 1.1)) * (1 - eo(seg(t, hideT, hideT + .4))); if (k <= 0) return;
  const pul = 1 + .07 * Math.max(0, Math.sin((t % 12) / 12 * Math.PI * 2 * 6)) * (t % 12 < 1 ? 1 : 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.translate(948, 215); ctx.rotate(.05); ctx.scale(k * pul, k * pul); ctx.globalAlpha = .96;
  const w = 176, h = 92;
  ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(60,40,20,.28)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 22); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,253,246,.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill();
  ctx.strokeStyle = VIO; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = VIO; ctx.font = "700 66px 'Caveat'"; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('×2', -w / 2 + 20, 4);
  ctx.fillStyle = COR; // ▶▶
  for (let i = 0; i < 2; i++) { const x = 18 + i * 30; ctx.beginPath(); ctx.moveTo(x, -18); ctx.lineTo(x + 28, 0); ctx.lineTo(x, 18); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  // подсказка в первые секунды
  const hk = seg(t, 1.0, 1.4) * (1 - seg(t, 7.0, 7.6));
  if (hk > 0) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = hk;
    ctx.font = "400 30px 'Pangolin'"; ctx.textAlign = 'right'; ctx.fillStyle = INK;
    ctx.textBaseline = 'middle'; ctx.fillText('ускорить — зажми', 846, 200); ctx.fillText('справа на экране', 846, 236);
    ctx.restore();
  }
}

// ---------- живая аудиодорожка слева вверху (просьба Томирис 23.12.2026, с рилса №7) ----------
// Столбики — настоящая громкость голоса (LEVELS из levels.js): сказанное розовое, дальше бледное, текущее место прыгает.
// Выключить: const VOICE_WAVE = false. Исчезает сама, когда голос закончился.
function drawVoice(t) {
  if (DRY) return; const end = LEVELS.length / 30;
  const k = eo(seg(t, .15, .5)) * (1 - eo(seg(t, end, end + .4))); if (k <= 0) return;
  const lv = i => (i < 0 || i >= LEVELS.length) ? 0 : LEVELS[i], f = Math.round(t * 30), now = (lv(f - 1) + lv(f) * 2 + lv(f + 1)) / 4;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.translate(250, 215); ctx.rotate(-.015); ctx.scale(k, k); ctx.globalAlpha = .97;
  const w = 400, h = 96;
  ctx.save(); ctx.filter = 'blur(8px)'; ctx.fillStyle = 'rgba(60,40,20,.28)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 46); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,253,246,.97)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 46); ctx.fill(); ctx.strokeStyle = VIO; ctx.lineWidth = 4; ctx.stroke();
  // микрофон в круге, вокруг — волна от громкости
  const mx = -w / 2 + 50; ctx.fillStyle = COR; ctx.globalAlpha = .35; ctx.beginPath(); ctx.arc(mx, 0, 32 + now * 12, 0, 7); ctx.fill(); ctx.globalAlpha = .97;
  ctx.fillStyle = COR; ctx.beginPath(); ctx.arc(mx, 0, 32, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(mx - 7, -19, 14, 24, 7); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(mx, -3, 13, .15, Math.PI - .15); ctx.moveTo(mx, 10); ctx.lineTo(mx, 18); ctx.moveTo(mx - 7, 18); ctx.lineTo(mx + 7, 18); ctx.stroke();
  // столбики едут влево; шаг — 2 кадра голоса
  const x0 = mx + 52, x1 = w / 2 - 26, xp = x0 + (x1 - x0) * .62, st = 11, fr = t * 15;
  ctx.save(); ctx.beginPath(); ctx.rect(x0 - 5, -h / 2, x1 - x0 + 10, h); ctx.clip(); ctx.lineWidth = 6.5;
  for (let i = Math.floor(fr) - 18; i < fr + 12; i++) {
    const x = xp + (i - fr) * st; if (x < x0 - 6 || x > x1 + 6) continue;
    const near = Math.max(0, 1 - Math.abs(x - xp) / 26), v = (lv(i * 2) + lv(i * 2 + 1)) / 2, a = 4 + v * 27 * (1 + near * .25);
    ctx.strokeStyle = x <= xp ? (near > .3 ? COR : VIO) : 'rgba(124,111,224,.32)'; ctx.beginPath(); ctx.moveTo(x, -a); ctx.lineTo(x, a); ctx.stroke();
  }
  ctx.restore(); ctx.restore();
}
