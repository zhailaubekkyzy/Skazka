// ===== Формат «Ожившая книга»: страница как на сайте (index.html: paper, fitCap, pageNum), маркер по словам, перелистывание =====
const PW = 600, PH = 848, K = 1.567, PX = 70, PY = 276, GOLD = '#f2c14e', TXT = '#24182f', FLIP = 1.05;
const newCv = () => { const v = document.createElement('canvas'); v.width = Math.round(PW * K); v.height = Math.round(PH * K); return v; };
const PGA = newCv(), PGB = newCv();
// дрожащие линии: контур не чёрный, а сливовый, и «дышит» сильнее обычного (8 раз в секунду)
const LINE = '#2c1747', stroke0 = stroke, fill0 = fill;
stroke = function (c, d, p, o = {}) { return stroke0(c, d, p, Object.assign({}, o, { col: !o.col || o.col === INK ? LINE : o.col, amp: o.still ? (o.amp ?? 1.5) : (o.amp ?? 1.5) * 1.9 })); };
const J = (s, a = 1.6) => nz(BOIL * 7.3 + s * 13.1) * a;
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
function shp(c, d, col, w = 4) { c.fillStyle = col; c.fill(new Path2D(d)); if (w) stroke(c, d, 1, { w, hand: false }); }
function starN(c, x, y, r, col, n = 5, a = 0) { c.save(); c.translate(x + J(x + y, .7), y + J(y, .7)); c.rotate(a + J(x, .05)); c.beginPath(); for (let i = 0; i < n * 2; i++) { const q = i * Math.PI / n - Math.PI / 2, R = i % 2 ? r * (n === 4 ? .38 : .5) : r; c.lineTo(Math.cos(q) * R, Math.sin(q) * R); } c.closePath(); c.fillStyle = col; c.fill(); c.restore(); }
function wobRect(x, y, w, h, r) { return `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y}`; }

// ---------- раскладка текста: буквица на 2 строки, время каждого слова ----------
const SIZE = 29, LH = 1.38;
function build() {
  const c = ctx; let prev = null; for (const p of PAGES) {
    if (prev) p.t0 = prev.end + .45 + FLIP; prev = p; // листаем, только когда страница дочитана
    const ch = p.text[0], words = p.text.slice(1).split(' '); c.font = `700 ${SIZE * 2.9}px Lora`; p.cap = ch; const cw = c.measureText(ch).width + 10; c.font = `600 ${SIZE}px Lora`; const sp = c.measureText(' ').width;
    let x = cw, li = 0, t = p.t0 + p.lead; p.w = [];
    for (const s of words) { const w = c.measureText(s).width; if (x + w > 488) { li++; x = li < 2 ? cw : 0; } const d = .13 + s.length * .052, first = !p.w.length;
      p.w.push({ s, x: first ? 0 : x, tx: x, w: first ? w + x : w, li, a: t, b: t + d }); t += d + .05 + (/[.!?…]$/.test(s) ? .5 : /[,—]$/.test(s) ? .16 : 0); x += w + sp; }
    p.lines = li + 1; p.end = t; p.py = PH - 14 - p.ph; p.ty = p.py + 26 + Math.max(0, (p.ph - 84 - p.lines * SIZE * LH) / 2);
  }
  DURV = prev.end + 1.6; cuesOf();
}
const lineY = (p, li) => p.ty + SIZE + li * SIZE * LH;
function tipOf(p, t) { // где сейчас кончик маркера (координаты страницы)
  if (t < p.w[0].a - .3 || t > p.end + .1) return null; let i = p.w.findIndex(w => t < w.b); if (i < 0) i = p.w.length - 1; const w = p.w[i], q = p.w[i - 1];
  const X = z => 56 + z; if (t >= w.a) return [X(w.x + w.w * seg(t, w.a, w.b)), lineY(p, w.li) - 7, 1];
  if (!q) return [X(w.x), lineY(p, w.li) - 7, 0]; const k = ease(seg(t, q.b, w.a)); return [lerp(X(q.x + q.w), X(w.x), k), lerp(lineY(p, q.li), lineY(p, w.li), k) - 7 - (q.li !== w.li ? Math.sin(k * Math.PI) * 10 : 0), 0];
}
// для звука: маленький ход = еле слышный скрип, чтобы не спорил с голосом
function penAt(t) { const p = PAGES.find(p => t >= p.t0 && t < p.end + .1); const q = p && tipOf(p, t); return q && q[2] ? [q[0] * .1, q[1] * .1, 'pencil'] : null; }

function oyu(c, x, y, dx, dy, col) { const o = { w: 3.4, col, hand: false, amp: .8 }, P = (a, b) => `${x + dx * a} ${y + dy * b}`; stroke(c, `M ${P(2, 30)} Q ${P(2, 2)} ${P(30, 2)}`, 1, o); for (const [a, b, r] of [[14, 14, 6], [34, 8, 5], [8, 34, 5]]) stroke(c, `M ${x + dx * a + r} ${y + dy * b} a ${r} ${r} 0 1 1 -${2 * r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0`, 1, o); }
function textPaper(c, p, t) {
  const x = 26, y = p.py, w = 548, h = p.ph;
  c.save(); c.shadowColor = 'rgba(20,20,50,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, x, y, w, h, 26); c.fillStyle = p.st.bg; c.fill(); c.restore();
  stroke(c, wobRect(x + 10, y + 10, w - 20, h - 20, 18), 1, { w: 2.6, col: p.st.line, hand: false, amp: 1.1 });
  for (const [cx, cy, dx, dy] of [[x + 10, y + 10, 1, 1], [x + w - 10, y + 10, -1, 1], [x + 10, y + h - 10, 1, -1], [x + w - 10, y + h - 10, -1, -1]]) { if (p.st.oyu) { oyu(c, cx, cy, dx, dy, p.st.line); continue; } starN(c, cx + dx * 9, cy + dy * 9, 11, GOLD, 4); starN(c, cx + dx * 27, cy + dy * 6, 5, GOLD, 4); }
  // маркер: закрашивает слова ровно тогда, когда они звучат
  const rows = {}; for (const w of p.w) if (t > w.a) { const e = w.x + w.w * seg(t, w.a, w.b), r = rows[w.li] = rows[w.li] || [w.x, 0]; r[1] = Math.max(r[1], e); }
  for (const k in rows) { const [a, b] = rows[k], yy = lineY(p, +k) - 8; if (b - a < 4) continue; stroke0(c, `M ${56 + a - 2} ${yy + 1.5} L ${56 + b + 2} ${yy - 1}`, 1, { col: '#FFD23F', w: 27, alpha: .62, one: true, amp: 1.5, seed: +k * 9, hand: false }); }
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 ${SIZE * 2.9}px Lora`; c.fillStyle = p.st.num; c.fillText(p.cap, 54, lineY(p, 1)); c.lineWidth = 1.6; c.strokeStyle = GOLD; c.strokeText(p.cap, 54, lineY(p, 1));
  c.font = `600 ${SIZE}px Lora`; c.fillStyle = TXT; for (const w of p.w) c.fillText(w.s, 56 + w.tx, lineY(p, w.li));
  const ny = PH - 38; starN(c, 300, ny, 25, p.st.num); starN(c, 300, ny, 21, '#fffbf2'); c.font = '700 14px Lora'; c.fillStyle = p.st.num; c.textAlign = 'center'; c.fillText(p.n, 300, ny + 6);
}
function markerPen(c, p, t) {
  const q = tipOf(p, t); if (!q) return; const [x, y, on] = q, wob = on ? Math.sin(t * 24) * 1.5 : 0;
  c.save(); c.translate(x, y + 8 + wob - (on ? 0 : 6)); c.scale(.74, .74); c.rotate(-.75 + Math.sin(t * 5) * .03); c.shadowColor = 'rgba(30,10,50,.35)'; c.shadowBlur = 10; c.shadowOffsetX = 6; c.shadowOffsetY = 8;
  shp(c, 'M -7 0 L 5 -4 L 10 16 L -10 16 Z', '#FFD23F', 0); c.shadowColor = 'transparent';
  shp(c, 'M -7 0 L 5 -4 L 10 16 L -10 16 Z', '#FFD23F', 2.4); shp(c, 'M -11 16 L 11 16 L 15 34 L -15 34 Z', '#fff6e3', 2.6); shp(c, 'M -15 34 L 15 34 L 15 128 Q 0 136 -15 128 Z', '#d94a7e', 3); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-9, 40, 5, 80); starN(c, 3, 84, 9, GOLD); c.restore();
}
function drawPage(v, p, t, pen) {
  const c = v.getContext('2d'); c.setTransform(K, 0, 0, K, 0, 0); c.clearRect(0, 0, PW, PH); c.save(); rr(c, 0, 0, PW, PH, 10); c.clip();
  p.scene(c, t, p);
  textPaper(c, p, t); if (pen) markerPen(c, p, t);
  c.restore();
}
// ---------- изгибающийся лист: край поднимается первым, корешок догоняет ----------
const flipEase = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2.4) / 2;
function sheet(c, v, k) {
  const N = 94, ds = v.width / N, D = 2500; let X = 0, Z = 0; const S = [];
  for (let i = 0; i < N; i++) { const s = (i + .5) / N, th = Math.PI * flipEase(clamp(k * 1.55 - .55 * (1 - s))); const x0 = X, z0 = Z; X += Math.cos(th) * ds; Z += Math.sin(th) * ds; S.push([i, x0, z0, X, Z, th]); }
  // тень на следующей странице
  const reach = Math.max(...S.map(s => s[3])); if (reach > 0) { const g = c.createLinearGradient(PX + reach - 30, 0, PX + reach + 170, 0); g.addColorStop(0, `rgba(20,8,45,${.5 * Math.sin(Math.PI * k)})`); g.addColorStop(1, 'rgba(20,8,45,0)'); c.save(); c.beginPath(); c.rect(PX, PY, v.width, v.height); c.clip(); c.fillStyle = g; c.fillRect(PX + reach - 30, PY, 200, v.height); c.restore(); }
  const cy = PY + v.height * .5, cx = PX + v.width * .5, P = (x, z) => { const m = D / (D - z); return [cx + (PX + x - cx) * m, m]; };
  S.sort((a, b) => a[2] + a[4] - b[2] - b[4]);
  for (const [i, x0, z0, x1, z1, th] of S) { const [a, m0] = P(x0, z0), [b, m1] = P(x1, z1), m = (m0 + m1) / 2, h = v.height * m, y = cy - h / 2, l = Math.min(a, b) - .6, w = Math.abs(b - a) + 1.2;
    if (b > a) { c.drawImage(v, i * ds, 0, ds, v.height, l, y, w, h); c.fillStyle = `rgba(30,12,60,${.42 * Math.sin(th)})`; c.fillRect(l, y, w, h); }
    else { const q = Math.round(238 - 70 * Math.sin(th)); c.fillStyle = `rgb(${q + 12},${q + 4},${q - 12})`; c.fillRect(l, y, w, h); } }
  const [ex, em] = P(X, Z), eh = v.height * em; // искры за краем листа
  for (let i = 0; i < 26; i++) { const u = hash(i + 3), a = Math.sin(Math.PI * k) * (.4 + .6 * hash(i + BOIL)); c.globalAlpha = clamp(a); starN(c, ex + 20 + hash(i * 3) * 150 * (.4 + k), cy - eh / 2 + u * eh, 5 + hash(i * 5) * 13, i % 3 ? '#FFE08A' : '#fff', 4, i); } c.globalAlpha = 1;
}
function backdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2b68'); g.addColorStop(.3, '#111a4a'); g.addColorStop(1, '#040720'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i++) { c.globalAlpha = .3 + .7 * Math.abs(Math.sin(T * (.8 + hash(i)) + i)); const x = hash(i + 50) * W, y = hash(i + 300) * H; if (i % 9 === 0) starN(c, x, y, 11, GOLD, 4); else { c.fillStyle = i % 3 ? '#fff' : GOLD; c.beginPath(); c.arc(x, y, 1.2 + hash(i) * 2, 0, 7); c.fill(); } } c.globalAlpha = 1;
  const w = PGA.width, h = PGA.height, r = c.createRadialGradient(540, PY + h / 2, 300, 540, PY + h / 2, 900); r.addColorStop(0, 'rgba(255,205,110,.2)'); r.addColorStop(1, 'rgba(255,205,110,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H);
  c.drawImage(IMG.logo, 262, 132, 104, 104); c.font = '700 46px Lora'; c.fillStyle = '#FFE3A0'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Мама, я в сказке!', 386, 186);
  c.save(); c.shadowColor = 'rgba(255,214,140,.55)'; c.shadowBlur = 70; c.fillStyle = '#2a1a10'; rr(c, PX, PY, w, h, 16); c.fill(); c.restore();
}
function frame(f) {
  T = f / FPS; BOIL = Math.floor(T * 8); PENS = []; const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); backdrop(c);
  let i = PAGES.length - 1; while (i > 0 && T < PAGES[i].t0) i--; const p = PAGES[i], n = PAGES[i + 1], fl = n ? n.t0 - FLIP : 1e9;
  const spine = () => { const s = c.createLinearGradient(PX, 0, PX + 60, 0); s.addColorStop(0, 'rgba(30,10,50,.35)'); s.addColorStop(1, 'rgba(30,10,50,0)'); c.fillStyle = s; c.fillRect(PX, PY, 60, PGA.height); }; // тень у корешка
  if (T >= fl) { drawPage(PGB, n, T, false); c.drawImage(PGB, PX, PY); spine(); drawPage(PGA, p, T, false); sheet(c, PGA, seg(T, fl, n.t0)); }
  else { drawPage(PGA, p, T, true); c.drawImage(PGA, PX, PY); spine(); }
}

// ---------- живая картина: пиксели плавно сдвигаются (дыхание, качание) и мелко дрожат 8 раз в секунду ----------
// mv: [cx, cy, rx, ry, dx(t), dy(t)] в единицах страницы 600×848; у бумаги с текстом сдвиг гаснет до нуля
const SRC = {}; let LW = 0, LH2 = 0; const NG = 24;
function alive(c, key, t, p, mv, zoom) {
  const v = c.canvas, w = v.width, h = Math.round((p.py + 30) * K); let S = SRC[key];
  if (!S) { const o = newCv(), g = o.getContext('2d'); g.drawImage(IMG[key], 0, 0, o.width, o.height); S = SRC[key] = { o, d: new Uint32Array(g.getImageData(0, 0, w, v.height).data.buffer) }; }
  c.drawImage(S.o, 0, 0, PW, PH);
  const cw = Math.ceil(w / NG) + 2, ch = Math.ceil(h / NG) + 2, X = new Float32Array(cw * ch), Y = new Float32Array(cw * ch), b = BOIL % 4;
  for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { const x = i * NG / K, y = j * NG / K, f = clamp((p.py - y) / 90), n = j * cw + i; let dx = (hash(n * 1.7 + b * 911) - .5) * 1.5, dy = (hash(n * 2.3 + b * 577) - .5) * 1.5;
    dx -= (x - 300) * zoom; dy -= (y - 250) * zoom; for (const m of mv) { const q = Math.exp(-(((x - m[0]) / m[2]) ** 2 + ((y - m[1]) / m[3]) ** 2)); dx -= m[4] * q; dy -= m[5] * q; } X[n] = dx * f * K; Y[n] = dy * f * K; }
  const id = c.createImageData(w, h), out = new Uint32Array(id.data.buffer), sd = new Uint8Array(S.d.buffer), od = id.data, mw = w - 2, mh = v.height - 2;
  for (let y = 0; y < h; y++) { const gy = y / NG, j = gy | 0, fy = gy - j; for (let x = 0; x < w; x++) { const gx = x / NG, i = gx | 0, fx = gx - i, n = j * cw + i, a = (1 - fx) * (1 - fy), b1 = fx * (1 - fy), c1 = (1 - fx) * fy, d1 = fx * fy;
    let sx = x + X[n] * a + X[n + 1] * b1 + X[n + cw] * c1 + X[n + cw + 1] * d1, sy = y + Y[n] * a + Y[n + 1] * b1 + Y[n + cw] * c1 + Y[n + cw + 1] * d1; sx = sx < 0 ? 0 : sx > mw ? mw : sx; sy = sy < 0 ? 0 : sy > mh ? mh : sy;
    const ix = sx | 0, iy = sy | 0, u = sx - ix, z = sy - iy, o = (iy * w + ix) * 4, q = (y * w + x) * 4, e = o + w * 4;
    for (let k = 0; k < 3; k++) od[q + k] = (sd[o + k] * (1 - u) + sd[o + 4 + k] * u) * (1 - z) + (sd[e + k] * (1 - u) + sd[e + 4 + k] * u) * z; od[q + 3] = 255; } }
  const tmp = alive.t = alive.t || document.createElement('canvas'); tmp.width = w; tmp.height = h; tmp.getContext('2d').putImageData(id, 0, 0); c.drawImage(tmp, 0, 0, w / K, h / K);
}
// веко: закрывает нарисованный глаз на k (0..1); col — кожа [верх, низ], line — ресницы
function lid(c, x, y, rx, ry, k, col, line, rot = 0) { if (k < .04) return; c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.clip(); const b = -ry + 1.62 * ry * k, g = c.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); c.fillStyle = g; if (k > .8) { c.globalAlpha = (k - .8) * 5; c.fillRect(-rx, -ry, 2 * rx, 2 * ry); c.globalAlpha = 1; } c.beginPath(); c.moveTo(-rx, -ry); c.lineTo(rx, -ry); c.lineTo(rx, b - ry * .35 * k); c.quadraticCurveTo(0, b + ry * .3 * k, -rx, b - ry * .35 * k); c.fill(); c.strokeStyle = line; c.lineWidth = 2; c.beginPath(); c.moveTo(-rx, b - ry * .35 * k); c.quadraticCurveTo(0, b + ry * .3 * k, rx, b - ry * .35 * k); c.stroke(); c.restore(); }
const glow = (c, x, y, r, a, rgb = '255,205,110') => { c.save(); c.globalCompositeOperation = 'screen'; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); };
function motes(c, t, x, y, w, h, n, a = 1) { for (let i = 0; i < n; i++) { const u = (t * (.12 + hash(i) * .14) + hash(i + 40)) % 1; c.globalAlpha = Math.sin(u * Math.PI) * a; starN(c, x + (hash(i + 70) - .5) * w + Math.sin(t * 1.4 + i) * 9, y + h / 2 - u * h, 2 + hash(i + 9) * 4.5, i % 3 ? '#FFDf8A' : '#fff', 4); } c.globalAlpha = 1; }
