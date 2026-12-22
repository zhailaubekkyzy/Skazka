// ===== Формат «Ожившая книга»: страница как на сайте (index.html: paper, fitCap, pageNum), маркер по словам, перелистывание =====
const PW = 600, PH = 848, K = 1.567, PX = 62, PY = 268, GOLD = '#f2c14e', TXT = '#24182f', FLIP = 1.05;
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
    p.lines = li + 1; p.end = t; p.ph = Math.max(210, p.lines * SIZE * LH + 92); p.py = PH - 14 - p.ph;
  }
  DURV = prev.end + 1.6; cuesOf();
}
const lineY = (p, li) => p.py + 26 + SIZE + li * SIZE * LH;
function tipOf(p, t) { // где сейчас кончик маркера (координаты страницы)
  if (t < p.w[0].a - .3 || t > p.end + .1) return null; let i = p.w.findIndex(w => t < w.b); if (i < 0) i = p.w.length - 1; const w = p.w[i], q = p.w[i - 1];
  const X = z => 56 + z; if (t >= w.a) return [X(w.x + w.w * seg(t, w.a, w.b)), lineY(p, w.li) - 7, 1];
  if (!q) return [X(w.x), lineY(p, w.li) - 7, 0]; const k = ease(seg(t, q.b, w.a)); return [lerp(X(q.x + q.w), X(w.x), k), lerp(lineY(p, q.li), lineY(p, w.li), k) - 7 - (q.li !== w.li ? Math.sin(k * Math.PI) * 10 : 0), 0];
}
// для звука: маленький ход = еле слышный скрип, чтобы не спорил с голосом
function penAt(t) { const p = PAGES.find(p => t >= p.t0 && t < p.end + .1); const q = p && tipOf(p, t); return q && q[2] ? [q[0] * .1, q[1] * .1, 'pencil'] : null; }

function textPaper(c, p, t) {
  const x = 26, y = p.py, w = 548, h = p.ph;
  c.save(); c.shadowColor = 'rgba(20,20,50,.35)'; c.shadowBlur = 30; c.shadowOffsetY = 8; rr(c, x, y, w, h, 26); c.fillStyle = 'rgba(255,251,242,.95)'; c.fill(); c.restore();
  stroke(c, wobRect(x + 10, y + 10, w - 20, h - 20, 18), 1, { w: 2.6, col: GOLD, hand: false, amp: 1.1 });
  for (const [cx, cy, dx, dy] of [[x + 10, y + 10, 1, 1], [x + w - 10, y + 10, -1, 1], [x + 10, y + h - 10, 1, -1], [x + w - 10, y + h - 10, -1, -1]]) { starN(c, cx + dx * 9, cy + dy * 9, 11, GOLD, 4); starN(c, cx + dx * 27, cy + dy * 6, 5, GOLD, 4); }
  // маркер: закрашивает слова ровно тогда, когда они звучат
  const rows = {}; for (const w of p.w) if (t > w.a) { const e = w.x + w.w * seg(t, w.a, w.b), r = rows[w.li] = rows[w.li] || [w.x, 0]; r[1] = Math.max(r[1], e); }
  for (const k in rows) { const [a, b] = rows[k], yy = lineY(p, +k) - 8; if (b - a < 4) continue; stroke0(c, `M ${56 + a - 2} ${yy + 1.5} L ${56 + b + 2} ${yy - 1}`, 1, { col: '#FFD23F', w: 27, alpha: .62, one: true, amp: 1.5, seed: +k * 9, hand: false }); }
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = `700 ${SIZE * 2.9}px Lora`; c.fillStyle = '#ff8a3d'; c.fillText(p.cap, 54, lineY(p, 1)); c.lineWidth = 1.6; c.strokeStyle = GOLD; c.strokeText(p.cap, 54, lineY(p, 1));
  c.font = `600 ${SIZE}px Lora`; c.fillStyle = TXT; for (const w of p.w) c.fillText(w.s, 56 + w.tx, lineY(p, w.li));
  const ny = PH - 38; starN(c, 300, ny, 25, '#ff8a3d'); starN(c, 300, ny, 21, '#fffbf2'); c.font = '700 14px Lora'; c.fillStyle = '#ff8a3d'; c.textAlign = 'center'; c.fillText(p.n, 300, ny + 6);
}
function markerPen(c, p, t) {
  const q = tipOf(p, t); if (!q) return; const [x, y, on] = q, wob = on ? Math.sin(t * 24) * 1.5 : 0;
  c.save(); c.translate(x, y + 8 + wob - (on ? 0 : 6)); c.scale(.74, .74); c.rotate(-.75 + Math.sin(t * 5) * .03); c.shadowColor = 'rgba(30,10,50,.35)'; c.shadowBlur = 10; c.shadowOffsetX = 6; c.shadowOffsetY = 8;
  shp(c, 'M -7 0 L 5 -4 L 10 16 L -10 16 Z', '#FFD23F', 0); c.shadowColor = 'transparent';
  shp(c, 'M -7 0 L 5 -4 L 10 16 L -10 16 Z', '#FFD23F', 2.4); shp(c, 'M -11 16 L 11 16 L 15 34 L -15 34 Z', '#fff6e3', 2.6); shp(c, 'M -15 34 L 15 34 L 15 128 Q 0 136 -15 128 Z', '#d94a7e', 3); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(-9, 40, 5, 80); starN(c, 3, 84, 9, GOLD); c.restore();
}
function drawPage(v, p, t, pen) {
  const c = v.getContext('2d'); c.setTransform(K, 0, 0, K, 0, 0); c.clearRect(0, 0, PW, PH); c.save(); rr(c, 0, 0, PW, PH, 10); c.clip();
  const z = 1 + .035 * seg(t, p.t0, p.end + 1); c.save(); c.translate(300, 300); c.scale(z, z); c.translate(-300, -300); p.scene(c, t, p); c.restore();
  textPaper(c, p, t); if (pen) markerPen(c, p, t);
  stroke(c, wobRect(7, 7, PW - 14, PH - 14, 12), 1, { w: 4, col: GOLD, hand: false, amp: 1.2 }); c.restore();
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
    else { const q = Math.round(238 - 70 * Math.sin(th)); c.fillStyle = `rgb(${q + 12},${q + 4},${q - 12})`; c.fillRect(l, y, w, h); c.fillStyle = GOLD; c.fillRect(l, y + 12, w, 4); c.fillRect(l, y + h - 16, w, 4); } }
  const [ex, em] = P(X, Z), eh = v.height * em; // искры за краем листа
  for (let i = 0; i < 26; i++) { const u = hash(i + 3), a = Math.sin(Math.PI * k) * (.4 + .6 * hash(i + BOIL)); c.globalAlpha = clamp(a); starN(c, ex + 20 + hash(i * 3) * 150 * (.4 + k), cy - eh / 2 + u * eh, 5 + hash(i * 5) * 13, i % 3 ? '#FFE08A' : '#fff', 4, i); } c.globalAlpha = 1;
}
function backdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0d1236'); g.addColorStop(.6, '#25245f'); g.addColorStop(1, '#141a44'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 110; i++) { c.globalAlpha = .3 + .7 * Math.abs(Math.sin(T * (.8 + hash(i)) + i)); const x = hash(i + 50) * W, y = hash(i + 300) * H; if (i % 9 === 0) starN(c, x, y, 11, GOLD, 4); else { c.fillStyle = i % 3 ? '#fff' : GOLD; c.beginPath(); c.arc(x, y, 1.2 + hash(i) * 2, 0, 7); c.fill(); } } c.globalAlpha = 1;
  const w = PGA.width, h = PGA.height, r = c.createRadialGradient(540, PY + h / 2, 300, 540, PY + h / 2, 900); r.addColorStop(0, 'rgba(255,205,110,.42)'); r.addColorStop(1, 'rgba(255,205,110,0)'); c.fillStyle = r; c.fillRect(0, 0, W, H);
  c.drawImage(IMG.logo, 262, 132, 104, 104); c.font = '700 46px Lora'; c.fillStyle = '#FFE3A0'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Мама, я в сказке!', 386, 186);
  // обложка и стопка страниц под листом
  c.fillStyle = '#d94a7e'; rr(c, PX - 24, PY - 18, w + 50, h + 40, 20); c.fill(); stroke(c, wobRect(PX - 24, PY - 18, w + 50, h + 40, 20), 1, { w: 6, col: GOLD, hand: false });
  for (let i = 4; i > 0; i--) { c.fillStyle = i % 2 ? '#efe3cb' : '#fff8e8'; c.fillRect(PX, PY + 2 + i * 2, w + i * 4, h - 2); }
}
function frame(f) {
  T = f / FPS; BOIL = Math.floor(T * 8); PENS = []; const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0); backdrop(c);
  let i = PAGES.length - 1; while (i > 0 && T < PAGES[i].t0) i--; const p = PAGES[i], n = PAGES[i + 1], fl = n ? n.t0 - FLIP : 1e9;
  const spine = () => { const s = c.createLinearGradient(PX, 0, PX + 60, 0); s.addColorStop(0, 'rgba(30,10,50,.35)'); s.addColorStop(1, 'rgba(30,10,50,0)'); c.fillStyle = s; c.fillRect(PX, PY, 60, PGA.height); }; // тень у корешка
  if (T >= fl) { drawPage(PGB, n, T, false); c.drawImage(PGB, PX, PY); spine(); drawPage(PGA, p, T, false); sheet(c, PGA, seg(T, fl, n.t0)); }
  else { drawPage(PGA, p, T, true); c.drawImage(PGA, PX, PY); spine(); }
}
