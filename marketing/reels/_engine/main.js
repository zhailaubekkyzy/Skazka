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
function drawSubs(t) {
  if (DRY) return;
  let cur = null; for (const s of SUBT_V) if (t >= s[0] && t < s[1]) cur = s;
  if (!cur) return;
  const k = eo(seg(t, cur[0], cur[0] + .18)), out = seg(t, cur[1] - .1, cur[1]);
  const txt = cur[2]; const size = 52;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `400 ${size}px 'Pangolin', 'Caveat'`;
  // перенос
  const words = txt.split(' '); const lines = []; let ln = '';
  const mw = s => ctx.measureText(s.replace(/\*/g, '')).width;
  for (const w of words) { const tst = ln ? ln + ' ' + w : w; if (mw(tst) > 800 && ln) { lines.push(ln); ln = w; } else ln = tst; }
  lines.push(ln);
  const lh = size * 1.22, bw = Math.max(...lines.map(mw)) + 56, bh = lines.length * lh + 30;
  const cx = 510, cy = 1452 - (lines.length - 1) * lh * .5;
  const rot = (strSeed(txt) % 2 ? 1 : -1) * .012;
  ctx.translate(cx, cy + (1 - k) * 18); ctx.rotate(rot); ctx.globalAlpha = k * (1 - out);
  // подложка-бумажка
  ctx.save(); ctx.filter = 'blur(10px)'; ctx.fillStyle = 'rgba(60,40,20,.25)'; ctx.fillRect(-bw / 2 + 6, -bh / 2 + 10, bw, bh); ctx.restore();
  ctx.fillStyle = 'rgba(255,253,246,.96)'; ctx.beginPath(); const sd = strSeed(txt);
  const pts = 20; for (let i = 0; i < pts; i++) { const tt = i / pts; let px, py;
    if (tt < .25) { px = -bw / 2 + bw * tt * 4; py = -bh / 2; } else if (tt < .5) { px = bw / 2; py = -bh / 2 + bh * (tt - .25) * 4; } else if (tt < .75) { px = bw / 2 - bw * (tt - .5) * 4; py = bh / 2; } else { px = -bw / 2; py = bh / 2 - bh * (tt - .75) * 4; }
    ctx.lineTo(px + nz(sd + i) * 3, py + nz(sd + 30 + i) * 3); }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(123,75,201,.35)'; ctx.lineWidth = 2; ctx.stroke();
  // текст, слова в *звёздочках* подсвечены маркером
  ctx.textBaseline = 'middle';
  lines.forEach((l, li) => {
    const y = -bh / 2 + 15 + lh * (li + .5); let x = -mw(l) / 2;
    for (const w of l.split(' ')) {
      const hl = /\*/.test(w); const ww = w.replace(/\*/g, ''); const wd = ctx.measureText(ww).width;
      if (hl) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgba(255,201,40,.75)'; ctx.fillRect(x - 4, y - size * .28, wd + 8, size * .62); ctx.restore(); }
      ctx.fillStyle = INK; ctx.fillText(ww, x, y + 2); x += wd + ctx.measureText(' ').width;
    }
  });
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
function frame(f) {
  setTime(wt(f / FPS)); PENS = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  worldFrame();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (!(T >= FLIP0 && T < FLIP1)) ctx.drawImage(VIGN, 0, 0);
  const h = HT && HT[f];
  if (h && h.vis && !(T >= FLIP0 && T < FLIP1)) {
    const cam = camAt(T); const zz = Math.pow(cam.z, .35);
    const ang = .78 + (h.x - 540) / 1080 * .22 + nz(T * 1.3) * .03;
    drawHand(ctx, h.x, h.y, ang, h.col || INK, h.lift, zz, h.kind);
  }
  drawSubs(f / FPS);
  if (typeof SPEED !== 'undefined' && SPEED) drawSpeed(f / FPS);
}

// ---------- значок «×2» справа вверху: подсказка, что рилс можно ускорить (в Instagram — зажать правый край) ----------
function drawSpeed(t) {
  if (DRY) return;
  const k = eo(seg(t, .6, 1.1)); if (k <= 0) return;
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
