// ===== Ролевой рилс «Там никого нет» — без голоса, реплики на экране =====
// «Оживающая книжка»: картинки книги про Бубуку с сайта (img/*.jpg, вариант для девочки) + запись сайта (site/*.jpg).
// Время — в секундах ролика. Координаты на картинках — в пикселях исходника 640×640.
const D = 58.0;                 // длина ролика
const HERO = 'Айлин';
const NSITE = 332, SITE0 = 41.3; // кадры записи сайта и когда они начинают играть
let QA = false, HT = null; const SUBT_V = []; // для _engine/qa.js

// ---------- звуки и музыка (их собирает _engine/audio.py) ----------
const SFX = []; const sfx = (t, ty, v = 1) => SFX.push([t, ty, v]);
const MUSIC = [[0, 'mystery'], [13.0, 'pad', .25], [15.2, 'cel', .8], [28.5, 'calm'], [37.0, 'cel', .7], [41.0, 'pluck', .8], [52.4, 'up'], [55.5, 'end']];
[[.05, 'creak'], [.3, 'sparkle', .5], [1.15, 'heartbeat'], [4.3, 'door', .7], [4.8, 'pop', .5], [7.7, 'click'], [8.0, 'creep'], [8.7, 'dun'],
 [9.9, 'heartbeat'], [11.5, 'heartbeat', .8], [13.0, 'rewind'], [14.4, 'stamp'], [15.3, 'chime'], [15.8, 'pop', .5], [18.7, 'pop', .5],
 [19.4, 'paper'], [20.6, 'magic'], [21.5, 'flip'], [22.4, 'pop', .4], [24.6, 'tremble', .5], [28.5, 'flip'], [29.3, 'pop', .5], [29.8, 'breath'],
 [30.8, 'inflate', .7], [32.8, 'breath', .8], [33.9, 'giggle'], [34.6, 'tick'], [37.0, 'whoosh', .6], [37.4, 'chime'], [38.2, 'sparkle'],
 [41.0, 'whoosh'], [41.4, 'pop', .4], [45.0, 'swish', .6], [49.6, 'swish', .6], [50.6, 'click', .8], [52.4, 'whoosh'], [52.8, 'pop'],
 [53.1, 'finale'], [53.7, 'sparkle'], [54.5, 'stamp']].forEach(a => sfx(...a));

// ---------- помощники ----------
const CX0 = 40, CY0 = 440, CW = 1000; // карточка-картинка на экране
const GOLD = '#F5C451', NIGHT0 = '#120b30', NIGHT1 = '#2a1b5e', PINKB = '#F59AB0';
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const STARS = Array.from({ length: 120 }, (_, i) => ({ x: hash(i * 1.7) * W, y: hash(i * 3.3) * H, r: .8 + hash(i * 5.1) * 2.4, p: hash(i * 9.9) * 6 }));
function sky(c, t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, NIGHT0); g.addColorStop(.55, NIGHT1); g.addColorStop(1, '#170f3b');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (const s of STARS) { const a = .25 + .55 * (.5 + .5 * Math.sin(t * 1.6 + s.p)); c.fillStyle = `rgba(255,236,190,${a})`; c.beginPath(); c.arc(s.x, s.y + Math.sin(t * .2 + s.p) * 4, s.r, 0, 7); c.fill(); }
}
// камера по картинке: где центр (в координатах 640) и зум (1 = вся картинка в карточке)
function camK(K, t) { let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; const a = K[i], b = K[Math.min(i + 1, K.length - 1)]; const k = b[0] > a[0] ? sine(clamp((t - a[0]) / (b[0] - a[0]))) : 1; return { x: lerp(a[1], b[1], k), y: lerp(a[2], b[2], k), z: lerp(a[3], b[3], k) }; }
let CUR = null; // текущая камера карточки — чтобы рисовать эффекты в координатах картинки
function card(c, key, cam, o = {}) {
  const x0 = o.x0 ?? CX0, y0 = o.y0 ?? CY0, w = o.w ?? CW, h = o.h ?? CW;
  const s = w / 640 * cam.z; let ox = cam.x - (w / 2) / s, oy = cam.y - (h / 2) / s;
  ox = clamp(ox, 0, 640 - w / s); oy = clamp(oy, 0, 640 - h / s);
  CUR = { x0, y0, s, ox, oy, w, h };
  c.save(); if (o.a !== undefined) c.globalAlpha = o.a;
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 60; c.shadowOffsetY = 20; c.fillStyle = '#000'; rr(c, x0, y0, w, h, 40); c.fill(); c.restore();
  c.save(); rr(c, x0, y0, w, h, 40); c.clip();
  c.drawImage(IMG[key], ox * 2, oy * 2, w / s * 2, h / s * 2, x0, y0, w, h); // картинки 1280 = 2×640
  if (o.fx) o.fx(c);
  c.restore();
  c.strokeStyle = 'rgba(245,196,81,.75)'; c.lineWidth = 3; rr(c, x0 + 1.5, y0 + 1.5, w - 3, h - 3, 39); c.stroke();
  c.restore();
}
const P = (px, py) => [CUR.x0 + (px - CUR.ox) * CUR.s, CUR.y0 + (py - CUR.oy) * CUR.s]; // точка картинки → экран
function glow(c, px, py, r, col, a) { const [x, y] = P(px, py); const R = r * CUR.s; const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, col.replace('A', a)); g.addColorStop(1, col.replace('A', 0)); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(x - R, y - R, 2 * R, 2 * R); c.restore(); }
function tint(c, col) { c.fillStyle = col; c.fillRect(CUR.x0, CUR.y0, CUR.w, CUR.h); }
function sparkleAt(c, x, y, r, a) { c.save(); c.translate(x, y); c.globalAlpha = a; c.fillStyle = '#fff6d8'; c.beginPath(); for (let i = 0; i < 8; i++) { const R = i % 2 ? r * .28 : r; const an = i * Math.PI / 4; c.lineTo(Math.cos(an) * R, Math.sin(an) * R); } c.closePath(); c.fill(); c.restore(); }
function sparkles(c, px, py, rad, t, n = 10, seed = 1) { for (let i = 0; i < n; i++) { const ph = hash(seed + i) * 6, sp = .6 + hash(seed + i * 2) * .9; const k = (t * sp + ph) % 1; const an = hash(seed + i * 3) * 6.28; const d = rad * (.3 + .7 * hash(seed + i * 4)); const [x, y] = P(px + Math.cos(an) * d, py + Math.sin(an) * d - k * 30); sparkleAt(c, x, y, (6 + 8 * hash(seed + i * 5)) * Math.sin(Math.PI * k), Math.sin(Math.PI * k)); } }

// ---------- текст: облачко с репликой ----------
function wrap(c, txt, maxW) { const ws = txt.split(' '); const L = []; let ln = ''; for (const w of ws) { const tst = ln ? ln + ' ' + w : w; if (c.measureText(tst).width > maxW && ln) { L.push(ln); ln = w; } else ln = tst; } L.push(ln); return L; }
const WHO = { 'Айлин': { col: GOLD, ink: '#3a2470' }, 'Мама': { col: PINKB, ink: '#5a2440' }, 'Сказка': { col: '#E9D3A0', ink: '#4a3410' } };
// who: 'Айлин' | 'Мама' | 'Сказка' | 'мысль'; y — середина; tail: точка, куда смотрит хвостик (экран) или null
function bubble(c, t, t0, t1, txt, who, y, o = {}) {
  if (t < t0 - .05 || t > t1 + .3) return;
  const kin = seg(t, t0, t0 + .35), kout = seg(t, t1, t1 + .3);
  const thought = who === 'мысль', tale = who === 'Сказка';
  const size = o.size || (thought ? 78 : 62);
  c.save(); c.font = `${thought ? 400 : 400} ${size}px ${tale ? "'Neucha'" : "'Pangolin'"}`;
  const L = wrap(c, txt, o.maxW || 800); const lh = size * 1.25;
  const bw = Math.max(...L.map(l => c.measureText(l).width)) + 80, bh = L.length * lh + 56;
  const cx = o.x || 540, cy = y; const s = kin < 1 ? back(kin) : 1;
  c.translate(cx, cy); c.rotate((o.rot ?? (strSeed(txt) % 2 ? .012 : -.012)) + nz(t * .4 + y) * .006); c.scale(s * (1 + kout * .1), s * (1 + kout * .1));
  c.globalAlpha = clamp(kin * 3) * (1 - kout);
  if (thought) {
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let e = 2; e >= 0; e--) { // эхо
      c.globalAlpha = clamp(kin * 3) * (1 - kout) * (e ? .14 / e : 1);
      c.fillStyle = e ? '#b9a8ff' : '#efe9ff'; L.forEach((l, i) => c.fillText(l, e * 14 * Math.sin(t * 2), (i - (L.length - 1) / 2) * lh + e * 10));
    }
    c.restore(); return;
  }
  const st = WHO[who];
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 30; c.shadowOffsetY = 10;
  c.fillStyle = tale ? '#fbf1d9' : '#fffdf7'; rr(c, -bw / 2, -bh / 2, bw, bh, tale ? 18 : 46); c.fill();
  if (o.tail) { const [tx, ty] = o.tail; const ax = clamp((tx - cx) * .35, -bw / 2 + 70, bw / 2 - 70), ay = ty > cy ? bh / 2 - 2 : -bh / 2 + 2;
    c.beginPath(); c.moveTo(ax - 26, ay); c.lineTo(tx - cx, ty - cy); c.lineTo(ax + 26, ay); c.closePath(); c.fill(); }
  c.restore();
  c.strokeStyle = st.col; c.lineWidth = 4; rr(c, -bw / 2, -bh / 2, bw, bh, tale ? 18 : 46); c.stroke();
  // ярлык: кто говорит
  c.font = `700 50px 'Caveat'`; const lw = c.measureText(who).width + 44;
  c.fillStyle = st.col; rr(c, -bw / 2 + 28, -bh / 2 - 30, lw, 58, 29); c.fill();
  c.fillStyle = st.ink; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillText(who, -bw / 2 + 50, -bh / 2 - 1);
  // текст: буквы появляются быстро, как будто говорят
  c.font = `400 ${size}px ${tale ? "'Neucha'" : "'Pangolin'"}`; c.fillStyle = '#231a33'; c.textAlign = 'center';
  const total = L.join(' ').length; const shown = Math.floor(total * clamp((t - t0) / Math.max(.6, total * .03)));
  let used = 0;
  L.forEach((l, i) => { const vis = l.slice(0, Math.max(0, shown - used)); used += l.length + 1; const lw2 = c.measureText(l).width;
    c.textAlign = 'left'; c.fillText(vis, -lw2 / 2, -bh / 2 + 28 + lh * (i + .5)); });
  c.restore();
}
function title(c, t, t0, t1, txt, y, o = {}) { // крупная надпись Caveat
  if (t < t0 || t > t1 + .3) return; const kin = seg(t, t0, t0 + .4), kout = seg(t, t1, t1 + .3);
  c.save(); c.translate(o.x || 540, y); c.rotate(o.rot || 0); const s = (kin < 1 ? back(kin) : 1) * (1 + .02 * Math.sin(t * 3)); c.scale(s, s);
  c.globalAlpha = clamp(kin * 3) * (1 - kout); c.font = `700 ${o.size || 110}px 'Caveat'`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const L = txt.split('\n'); const lh = (o.size || 110) * 1.0;
  L.forEach((l, i) => { const yy = (i - (L.length - 1) / 2) * lh; c.lineJoin = 'round'; c.strokeStyle = o.stroke || 'rgba(18,11,48,.9)'; c.lineWidth = (o.size || 110) * .16; c.strokeText(l, 0, yy); c.fillStyle = o.col || '#fff'; c.fillText(l, 0, yy); });
  c.restore();
}

// ---------- сцены ----------
// Дверь и тень мамы (дубль 1): тёплый клин света слева, силуэт мамы на одеяле
function doorLight(c, a) {
  if (a <= 0) return; const { x0, y0, w, h } = CUR;
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'screen';
  const g = c.createLinearGradient(x0, 0, x0 + w * .75, 0); g.addColorStop(0, 'rgba(255,196,120,.55)'); g.addColorStop(1, 'rgba(255,196,120,0)');
  c.fillStyle = g; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + w * .16, y0); c.lineTo(x0 + w * .78, y0 + h); c.lineTo(x0, y0 + h); c.closePath(); c.fill();
  c.restore();
  // силуэт мамы
  c.save(); c.globalAlpha = a * .55; c.filter = 'blur(14px)'; c.fillStyle = '#0b0620';
  const bx = x0 + w * .30, by = y0 + h * .62;
  c.beginPath(); c.ellipse(bx, by - 250, 60, 75, -.25, 0, 7); c.fill();
  c.beginPath(); c.moveTo(bx - 120, by - 150); c.quadraticCurveTo(bx, by - 210, bx + 110, by - 140); c.lineTo(bx + 260, by + 330); c.lineTo(bx - 60, by + 330); c.closePath(); c.fill();
  c.restore();
}
function wardrobeEyes(c, t, a, big = 1) { // глаза в щели шкафа (картинка 1)
  if (a <= 0) return; const bl = (t % 3.1) > 2.95 ? .15 : 1; // моргнул
  for (const [px, py] of [[568, 292], [588, 290]]) { glow(c, px, py, 26 * big, 'rgba(255,214,90,A)', .55 * a); const [x, y] = P(px, py); c.save(); c.globalAlpha = a; c.fillStyle = '#fff3b0'; c.beginPath(); c.ellipse(x, y, 7 * CUR.s / 1.56 * big, 9 * CUR.s / 1.56 * bl * big, 0, 0, 7); c.fill(); c.restore(); }
}
function monsterShadow(c, t, k) { // тень из шкафа растёт по стене
  if (k <= 0) return; const [x, y] = P(560, 260); const s = CUR.s;
  c.save(); c.globalAlpha = .75 * k; c.filter = 'blur(18px)'; c.fillStyle = '#05020f';
  c.beginPath(); const R = 230 * s / 1.56 * (.4 + .6 * k);
  for (let i = 0; i <= 40; i++) { const an = Math.PI * (.55 + 1.3 * i / 40); const rr2 = R * (1 + .18 * Math.sin(i * 1.7 + t * 3) + (i % 8 === 0 ? .35 : 0)); c.lineTo(x + Math.cos(an) * rr2 - R * .5, y + Math.sin(an) * rr2 * 1.2); }
  c.closePath(); c.fill(); c.restore();
}
function rewindFX(c, t, k) { // «перемотка»: обесцвечено, полосы, дрожь
  const { x0, y0, w, h } = CUR;
  c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(128,128,128,${.85 * k})`; c.fillRect(x0, y0, w, h); c.restore();
  c.save(); c.globalAlpha = .25 * k; c.fillStyle = '#000'; for (let yy = y0; yy < y0 + h; yy += 8) c.fillRect(x0, yy, w, 3); c.restore();
  c.save(); c.globalAlpha = .5 * k; c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) { const yy = y0 + ((t * 900 + i * 380) % h); c.fillRect(x0, yy, w, 6 + 10 * hash(i + Math.floor(t * 20))); } c.restore();
}
function balloon(c, t) { // шарик дышит: вдох — больше, выдох — меньше (картинка 3)
  const br = .5 - .5 * Math.cos((t - 29.6) / 2.2 * Math.PI * 2); const big = 1 + .55 * br * seg(t, 29.6, 30.4);
  glow(c, 367, 275, 70 * big, 'rgba(255,214,120,A)', .55 + .25 * br);
  if (t > 30.2 && t < 36.8) { const [x, y] = P(367, 200); c.save(); c.font = `400 46px 'Pangolin'`; c.textAlign = 'center'; c.globalAlpha = .9 * seg(t, 30.2, 30.6) * (1 - seg(t, 36.4, 36.8)); c.fillStyle = '#fff4d6'; c.strokeStyle = 'rgba(30,15,60,.8)'; c.lineWidth = 8; const w2 = (t - 29.6) % 2.2 < 1.1 ? 'вдох…' : 'выдох…'; c.strokeText(w2, x, y - 40); c.fillText(w2, x, y - 40); c.restore(); }
}

function frame(f) {
  const t = f / FPS; T = t; const c = ctx;
  c.setTransform(1, 0, 0, 1, 0, 0); sky(c, t);

  // --- 1–3: «Дубль 1» (картинка 1) и 4: перемотка ---
  if (t < 15.2) {
    const K = [[0, 575, 300, 2.6], [0.7, 565, 300, 2.4], [1.2, 270, 370, 1.7], [4.0, 300, 360, 1.45], [4.6, 330, 330, 1.12], [9.4, 360, 330, 1.18], [10.0, 260, 372, 2.25], [13.0, 262, 372, 2.4], [14.6, 330, 330, 1.12]];
    let tt = t; if (t > 13 && t < 15.2) tt = 13 + (t - 13) * (t < 13.4 ? .1 : 1); // стоп-кадр, потом быстро назад
    const cam = camK(K, t > 13 ? 13 + 1.6 * seg(t, 13.4, 14.6) : t);
    card(c, 'p1', cam, { fx: c => {
      const lightOn = seg(t, 4.2, 4.6) * (1 - seg(t, 7.7, 7.75));
      tint(c, `rgba(8,4,30,${.18 + .42 * seg(t, 7.7, 7.75)})`);
      doorLight(c, lightOn);
      wardrobeEyes(c, t, seg(t, .05, .45) * (1 - .6 * lightOn), 1 + .5 * seg(t, 7.8, 9));
      monsterShadow(c, t, ease(seg(t, 7.9, 9.4)) * (t < 13.4 ? 1 : 1 - seg(t, 13.4, 14.6)));
      if (t > 13) rewindFX(c, t, seg(t, 13, 13.15) * (1 - seg(t, 14.9, 15.2)));
    } });
    bubble(c, t, 1.1, 4.1, 'Мама… там кто-то есть', HERO, 300, { tail: [400, 600] });
    bubble(c, t, 4.7, 7.6, `${HERO}, там никого нет. Спи.`, 'Мама', 1585, { tail: [300, 1300], x: 520 });
    bubble(c, t, 10.0, 11.5, 'Мама мне не верит…', 'мысль', 300);
    bubble(c, t, 11.4, 12.9, 'Я одна.', 'мысль', 300, { size: 96 });
    if (t > 13) { // ◀◀ ДУБЛЬ 2
      const k = seg(t, 13.05, 13.3) * (1 - seg(t, 14.95, 15.2));
      c.save(); c.globalAlpha = k * (.6 + .4 * Math.sin(t * 18)); c.fillStyle = '#fff';
      for (const dx of [0, 70]) { c.beginPath(); c.moveTo(130 + dx, 520); c.lineTo(190 + dx, 485); c.lineTo(190 + dx, 555); c.closePath(); c.fill(); }
      c.font = `400 44px 'PT Mono'`; c.fillText('REW', 300, 535); c.restore();
      title(c, t, 13.9, 14.95, 'ДУБЛЬ 2', 300, { size: 150, col: GOLD });
    }
  }
  // --- 5: «Дубль 2» — ночник, мама рядом, книжка ---
  else if (t < 21.5) {
    const cam = camK([[15.2, 330, 330, 1.12], [21.5, 300, 350, 1.3]], t);
    card(c, 'p1', cam, { fx: c => {
      tint(c, 'rgba(8,4,30,.12)');
      glow(c, 455, 270, 260, 'rgba(255,190,110,A)', .55 * seg(t, 15.3, 15.9)); // включила ночник
      glow(c, 300, 380, 380, 'rgba(255,170,120,A)', .25 * seg(t, 15.3, 16.2));
    } });
    bubble(c, t, 15.7, 18.5, 'Я вижу, тебе страшно.', 'Мама', 300, { tail: [300, 560] });
    bubble(c, t, 18.6, 21.4, 'Давай с ним познакомимся?', 'Мама', 300, { tail: [300, 560] });
    // книжка поднимается снизу
    const kb = eo(seg(t, 19.3, 20.1)); if (kb > 0) {
      c.save(); const bx = 540, by = lerp(2200, 1180, kb) + Math.sin(t * 2) * 6; c.translate(bx, by); c.rotate(lerp(.25, -.04, kb) + Math.sin(t) * .01);
      const s = lerp(.7, 1, kb) * (1 + .6 * ei(seg(t, 21.0, 21.5))); c.scale(s, s);
      c.shadowColor = 'rgba(255,200,110,.6)'; c.shadowBlur = 60 + 30 * Math.sin(t * 4); c.drawImage(IMG.cover, -290, -290, 580, 580); c.shadowBlur = 0;
      c.strokeStyle = GOLD; c.lineWidth = 6; c.strokeRect(-290, -290, 580, 580); c.restore();
      c.save(); c.globalAlpha = 1; const [sx, sy] = [540, 1180]; for (let i = 0; i < 12; i++) { const k = (t * .8 + hash(i)) % 1; sparkleAt(c, sx + (hash(i * 2) - .5) * 700, sy - 300 - k * 260 + (hash(i * 3) - .5) * 300, 14 * Math.sin(Math.PI * k), Math.sin(Math.PI * k) * kb); } c.restore();
    }
  }
  // --- 6: Бубука в шкафу (картинка 2) ---
  else if (t < 28.5) {
    const cam = camK([[21.5, 330, 330, 1.1], [23.5, 360, 340, 1.15], [27.8, 535, 405, 2.05], [28.5, 540, 405, 2.15]], t);
    card(c, 'p2', cam, { fx: c => {
      glow(c, 245, 470, 90, 'rgba(255,230,150,A)', .45 + .15 * Math.sin(t * 9) * Math.sin(t * 3.3)); // фонарик мерцает
      glow(c, 430, 295, 90, 'rgba(255,200,110,A)', .3);
      if (t > 24.5) { glow(c, 530, 408, 14, 'rgba(255,255,255,A)', .5 * seg(t, 24.5, 25)); glow(c, 560, 408, 14, 'rgba(255,255,255,A)', .5 * seg(t, 24.5, 25)); sparkles(c, 545, 410, 70, t, 8, 7); }
    } });
    flipIn(c, t, 21.5, 'cover');
    bubble(c, t, 22.4, 27.9, 'В шкафу кто-то тихонько всхлипывал. Это был Бубука. Он сам боялся темноты.', 'Сказка', 1560, { maxW: 880, size: 56 });
  }
  // --- 7: дышим вместе (картинка 3) ---
  else if (t < 37.0) {
    const cam = camK([[28.5, 300, 320, 1.12], [37.0, 330, 300, 1.3]], t);
    card(c, 'p3', cam, { fx: c => { balloon(c, t); glow(c, 485, 230, 80, 'rgba(255,200,110,A)', .3); sparkles(c, 367, 275, 90, t, 10, 3); if (t > 33.8) sparkles(c, 450, 330, 80, t, 8, 11); } });
    flipIn(c, t, 28.5, 'p2');
    bubble(c, t, 29.3, 33.6, 'Не бойся, Бубука. Дыши со мной.', HERO, 300, { tail: [330, 640] });
    if (t > 34.3) { // плашка-подсказка для мамы
      const k = eo(seg(t, 34.3, 34.8)) * (1 - seg(t, 36.6, 37)); c.save(); c.globalAlpha = k; c.translate(540, 1590 + (1 - k) * 30);
      c.font = `400 44px 'Pangolin'`; const L = ['Приём сказкотерапии:', 'дать страху смешное имя']; const bw = 760, bh = 140;
      c.fillStyle = 'rgba(18,11,48,.85)'; rr(c, -bw / 2, -bh / 2, bw, bh, 30); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD; c.fillText(L[0], 0, -28); c.fillStyle = '#fff'; c.fillText(L[1], 0, 28); c.restore();
    }
  }
  // --- 8: уснула (картинка 4) ---
  else if (t < 41.0) {
    const cam = camK([[37.0, 360, 330, 1.1], [41.0, 380, 360, 1.3]], t);
    card(c, 'p4', cam, { a: seg(t, 37, 37.6), fx: c => { glow(c, 550, 225, 110, 'rgba(255,200,110,A)', .45 + .1 * Math.sin(t * 2)); sparkles(c, 470, 300, 200, t, 14, 5); } });
    title(c, t, 37.6, 40.6, `Спокойной ночи,\n${HERO}`, 310, { size: 100, col: GOLD });
  }
  // --- 9: сайт в телефоне ---
  else if (t < 52.4) {
    const camB = camK([[41, 380, 360, 1.3], [52.4, 400, 370, 1.4]], t);
    card(c, 'p4', camB, { fx: c => tint(c, 'rgba(10,6,34,.55)') });
    c.save(); c.filter = 'blur(6px)'; c.globalAlpha = .0; c.restore();
    const kin = eo(seg(t, 41.0, 41.6)); const py = lerp(1950, 430, kin) + Math.sin(t * 1.3) * 5, px = 266;
    c.save(); c.translate(0, py - 430);
    c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 50; c.fillStyle = '#0d0a18'; rr(c, px, 430, 548, 1154, 64); c.fill(); c.shadowBlur = 0;
    c.strokeStyle = 'rgba(245,196,81,.7)'; c.lineWidth = 3; c.stroke();
    c.save(); rr(c, px + 14, 444, 520, 1126, 52); c.clip();
    const fi = clamp(Math.floor((t - SITE0) * FPS), 0, NSITE - 1); const im = IMG['s' + fi]; if (im) c.drawImage(im, px + 14, 444, 520, 1126);
    c.restore(); c.fillStyle = '#0d0a18'; rr(c, 540 - 70, 452, 140, 30, 15); c.fill(); // «чёлка»
    c.restore();
    const cap = (a, b, s) => { if (t < a - .1 || t > b + .2) return; const k = seg(t, a, a + .3) * (1 - seg(t, b - .1, b + .2)); c.save(); c.globalAlpha = k; c.font = `400 62px 'Pangolin'`; c.textAlign = 'center'; c.textBaseline = 'middle'; const L = wrap(c, s, 940); L.forEach((l, i) => { const y = 320 + (i - (L.length - 1) / 2) * 76 + (1 - k) * 14; c.lineJoin = 'round'; c.strokeStyle = 'rgba(18,11,48,.95)'; c.lineWidth = 12; c.strokeText(l, 540, y); c.fillStyle = '#fff'; c.fillText(l, 540, y); }); c.restore(); };
    cap(41.3, 45.0, 'Вам не нужно искать слова, когда сил уже нет.');
    cap(45.0, 49.6, 'Они уже в сказке, где герой — ваш ребёнок.');
    cap(49.6, 52.4, 'В стиле, который выберете вы.');
  }
  // --- 10: концовка ---
  else {
    const cam = camK([[52.4, 545, 360, 2.2], [D, 545, 352, 2.45]], t);
    card(c, 'p2', cam, { fx: c => { tint(c, 'rgba(10,6,34,.45)'); sparkles(c, 545, 410, 80, t, 10, 9); } });
    title(c, t, 52.7, D, 'Напишите', 330, { size: 110 });
    const k = seg(t, 53.0, 53.45); if (k > 0) { // ИСТОРИЯ в золотой рамке
      c.save(); c.translate(540, 640); const s = (k < 1 ? back(k) : 1) * (1 + .03 * Math.sin(t * 4)); c.scale(s, s); c.rotate(-.02);
      c.shadowColor = 'rgba(245,196,81,.8)'; c.shadowBlur = 50 + 20 * Math.sin(t * 5); c.fillStyle = '#1b1240'; rr(c, -390, -100, 780, 200, 100); c.fill(); c.shadowBlur = 0;
      c.strokeStyle = GOLD; c.lineWidth = 8; c.stroke();
      c.font = `700 150px 'Caveat'`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD; c.fillText('ИСТОРИЯ', 0, 4); c.restore();
      for (let i = 0; i < 14; i++) { const q = (t * .9 + hash(i * 7)) % 1; sparkleAt(c, 540 + Math.cos(i * 2.4) * (390 + q * 110), 640 + Math.sin(i * 2.4) * (100 + q * 130), 16 * Math.sin(Math.PI * q), Math.sin(Math.PI * q)); }
    }
    title(c, t, 53.7, D, 'в комментариях —\nпришлю ссылку', 880, { size: 80 });
    const k2 = eo(seg(t, 54.5, 54.9)); if (k2 > 0) {
      c.save(); c.globalAlpha = k2; c.translate(540, 1540 + (1 - k2) * 20); c.font = `400 60px 'Pangolin'`; const s2 = 'Первые страницы — бесплатно'; const w2 = c.measureText(s2).width + 80;
      c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = 30; c.fillStyle = PINKB; rr(c, -w2 / 2, -52, w2, 104, 52); c.fill(); c.shadowBlur = 0; c.fillStyle = '#3a1630'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s2, 0, 2); c.restore();
    }
  }
  // переход: тёмная вспышка между дублями
  const fl = Math.max(0, 1 - Math.abs(t - 15.2) / .18); if (fl > 0) { c.fillStyle = `rgba(0,0,0,${fl})`; c.fillRect(0, 0, W, H); }
  if (!QA) drawLook2(c, t);
}
function flipIn(c, t, t0, prev) { // перелистывание страницы: старая уходит влево
  const k = seg(t, t0, t0 + .55); if (k >= 1) return;
  c.save(); const e = ease(k); const w = CW * (1 - e); c.globalAlpha = 1 - e * .3;
  c.fillStyle = '#f3e7c8'; c.beginPath(); c.moveTo(CX0, CY0); c.lineTo(CX0 + w, CY0 - 40 * Math.sin(Math.PI * e)); c.lineTo(CX0 + w, CY0 + CW + 40 * Math.sin(Math.PI * e)); c.lineTo(CX0, CY0 + CW); c.closePath(); c.fill(); if (w > 4) { c.save(); c.clip(); c.drawImage(IMG[prev], CX0, CY0 - 40 * Math.sin(Math.PI * e), w, CW + 80 * Math.sin(Math.PI * e)); c.restore(); }
  const g = c.createLinearGradient(CX0 + w - 80, 0, CX0 + w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); c.fillStyle = g; c.fill(); c.restore();
}
let GR = null; function drawLook2(c, t) { // зерно плёнки
  if (!GR) { GR = []; for (let k = 0; k < 6; k++) { const g = document.createElement('canvas'); g.width = 540; g.height = 960; const gc = g.getContext('2d'); const id = gc.createImageData(540, 960); for (let i = 0; i < id.data.length; i += 4) { const v = 128 + (Math.random() + Math.random() - 1) * 90; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); GR.push(g); } }
  c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = .06; c.drawImage(GR[Math.floor(t * 12) % 6], 0, 0, W, H); c.restore();
}

// ---------- обложка ----------
function drawCoverTitle(c) {
  c.save(); const g = c.createLinearGradient(0, 1150, 0, 1700); g.addColorStop(0, 'rgba(18,11,48,0)'); g.addColorStop(.4, 'rgba(18,11,48,.85)'); g.addColorStop(1, 'rgba(18,11,48,.95)'); c.fillStyle = g; c.fillRect(0, 1150, W, 550); c.restore();
  T = 99; title(c, 99, 0, 999, '«Там никого нет,\nспи»', 1340, { size: 130, col: '#fff' });
  title(c, 99, 0, 999, 'и что сказать вместо этого', 1530, { size: 70, col: GOLD });
}

// ---------- для _engine/render.js, shots.js, qa.js, cover.js ----------
window.init = async () => {
  for (const f of ["700 40px Caveat", "40px Pangolin", "40px Neucha", "40px 'PT Mono'"]) await document.fonts.load(f, 'Аб1«»—…');
  const L = [['p1', 'img/p1.jpg'], ['p2', 'img/p2.jpg'], ['p3', 'img/p3.jpg'], ['p4', 'img/p4.jpg'], ['cover', 'img/cover.jpg']];
  for (let i = 0; i < NSITE; i++) L.push(['s' + i, `site/${String(i + 1).padStart(4, '0')}.jpg`]);
  await Promise.all(L.map(([k, s]) => loadImg(k, s)));
  window.NF = Math.round(D * FPS); return { nf: NF };
};
window.go = async f => { if (!window.NF) await init(); frame(f); };
window.jpg = f => { frame(f); return cv.toDataURL('image/jpeg', .93).slice(23); };
window.cover = () => { QA = true; frame(Math.round(2.2 * FPS)); QA = false; drawCoverTitle(ctx); return cv.toDataURL('image/jpeg', .94).slice(23); };
window.cues = () => ({ sfx: SFX, music: MUSIC, pens: new Array(Math.round(D * FPS)).fill(null), subs: [], dur: D, warp: [[0, 0], [D, D]] });
