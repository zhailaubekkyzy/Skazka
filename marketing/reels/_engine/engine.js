// ===== Движок «рисования на бумаге» =====
const W = 1080, H = 1920, FPS = 30;
let T = 0, BOIL = 0, DRY = false, PENS = [];
const cv = document.getElementById('c');
const ctx = cv.getContext('2d');

// цвета
let INK = '#1f1b24', PENCIL = '#6b6560', YEL = '#FFC928', VIO = '#7B4BC9', VIO2 = '#9B6BE0',
  COR = '#F26B5B', RED = '#E2342D', BLU = '#4FA8E8', GRN = '#4DBA7A', PINK = '#F59AB0',
  SKIN = '#F9D9BF', HAIR = '#2f2620', WOOD = '#E8B46F', PAPERC = '#FDF9F1';
// субтитры: маркер ключевых слов и кайма бумажки; «БЕСПЛАТНО» в концовке
let SUB_HL = 'rgba(255,201,40,.8)', SUB_EDGE = 'rgba(123,75,201,.35)', FREE_COL = '#C0262D', GOLD = '#E9B949', NAVY = '#27236B';
// Фирменные цвета логотипа (решение Томирис 21.12.2026, с рилса №6): то, что повторяется в каждом ролике
// (заголовки, ×2, субтитры, стрелки-переходы, маркер, концовка) — ночной синий, золото, розовый.
// Остальное (рисунки сцен) — яркое, в оттенках логотипа. Вызвать в начале scenes.js: brandTheme();
function brandTheme() {
  VIO = NAVY;            // заголовки, акцент, ×2, «НАПИШИ «СЛОВО»»
  VIO2 = '#7C6FE0';      // заливки-акценты, пунктир — сиреневый из свечения логотипа
  YEL = '#F5C451';       // маркер-подсветка — золото логотипа
  COR = '#EC6FAE'; PINK = '#F6A5CC';  // розовый книги на логотипе
  SUB_HL = 'rgba(245,196,81,.85)'; SUB_EDGE = 'rgba(233,185,73,.9)'; FREE_COL = '#D6408A';
}

// ---------- математика ----------
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const A = (a, b) => seg(T, a, b);
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eo = x => 1 - Math.pow(1 - x, 3);
const ei = x => x * x * x;
const sine = x => -(Math.cos(Math.PI * x) - 1) / 2;
const back = x => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const elastic = x => x <= 0 ? 0 : x >= 1 ? 1 : Math.pow(2, -9 * x) * Math.sin((x * 9 - 0.75) * 2 * Math.PI / 3) + 1;
const lerp = (a, b, k) => a + (b - a) * k;
function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); }
function nz(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1; }
function strSeed(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100003; return h; }
// появление «попом»: масштаб и прозрачность
function popK(t0, d = .38) { const k = seg(T, t0, t0 + d); return { s: k <= 0 ? 0 : back(k), a: clamp(k * 3), k }; }

// ---------- сэмплирование путей SVG ----------
const SV = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
SV.setAttribute('width', 1); SV.setAttribute('height', 1); SV.style.position = 'absolute'; SV.style.left = '-10px';
document.body.appendChild(SV);
const PE = document.createElementNS('http://www.w3.org/2000/svg', 'path'); SV.appendChild(PE);
const CACHE = new Map();
function sample(d, step = 3) {
  const key = d + '#' + step; let r = CACHE.get(key); if (r) return r;
  PE.setAttribute('d', d); const L = PE.getTotalLength(); const n = Math.max(2, Math.ceil(L / step));
  const pts = new Float32Array((n + 1) * 2);
  for (let i = 0; i <= n; i++) { const q = PE.getPointAtLength(L * i / n); pts[2 * i] = q.x; pts[2 * i + 1] = q.y; }
  r = { pts, n, L, seed: strSeed(d) % 997 }; CACHE.set(key, r); return r;
}
const SUBS = new Map();
function subs(d) { let r = SUBS.get(d); if (!r) { r = d.split(/(?=M)/).filter(s => s.trim()); SUBS.set(d, r); } return r; }

// ---------- перо (для руки) ----------
function scr(c, x, y) { const m = c.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; }
function pen(c, x, y, col, kind = 'marker') { const [sx, sy] = scr(c, x, y); PENS.push({ x: sx, y: sy, col, kind }); }

// ---------- штрих маркера ----------
// o: col, w, amp (дрожание), alpha, mul (multiply), dbl (двойной штрих), bleed (растекание), hand(false), pencil, step
function stroke(c, d, p, o = {}) {
  if (p <= 0) return null; p = Math.min(p, 1);
  if (o.pencil) o = Object.assign({ col: PENCIL, w: 2.6, amp: 1.1, alpha: .55, dbl: true, kind: 'pencil' }, o);
  const ss = subs(d).map(s => sample(s, o.step || 3));
  const tot = ss.reduce((a, s) => a + s.L, 0); let rem = p * tot, tip = null;
  for (const s of ss) { if (rem <= 0) break; const q = Math.min(1, rem / s.L); rem -= s.L; tip = drawSub(c, s, q, o); }
  if (p < 1 && tip && o.hand !== false) pen(c, tip[0], tip[1], o.col || INK, o.kind || 'marker');
  return tip;
}
function drawSub(c, s, q, o, pass = 0) {
  const { pts, n } = s; const m = q * n; const k = Math.min(n, Math.floor(m)), fr = m - k;
  const sd = (o.seed || 0) + s.seed + pass * 311, amp = o.amp ?? 1.5, w = o.w || 6;
  const B = o.still ? 0 : BOIL * 13.7;
  const P = i => {
    const u = i * 0.05;
    return [pts[2 * i] + nz(sd + u) * amp * 1.4 + nz(sd * .7 + u * 4 + B) * amp * .55,
            pts[2 * i + 1] + nz(sd + 77 + u) * amp * 1.4 + nz(sd * .3 + u * 4 + B + 40) * amp * .55];
  };
  let last = P(k); if (fr > 0 && k < n) { const a = P(k), b = P(k + 1); last = [a[0] + (b[0] - a[0]) * fr, a[1] + (b[1] - a[1]) * fr]; }
  if (DRY) return last;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  if (o.mul) c.globalCompositeOperation = 'multiply';
  const passes = [];
  if (o.bleed && pass === 0) passes.push({ ww: 2.3, al: .08 });
  passes.push({ ww: 1, al: o.alpha ?? .95 });
  for (const ps of passes) {
    c.strokeStyle = o.col || INK; c.globalAlpha = ps.al * (o.fade ?? 1);
    if (o.one) { // один сплошной путь (для заливки) — без точек на стыках
      c.lineWidth = w; c.beginPath(); let a = P(0); c.moveTo(a[0], a[1]);
      for (let z = 1; z <= k; z++) { a = P(z); c.lineTo(a[0], a[1]); } c.lineTo(last[0], last[1]); c.stroke(); continue;
    }
    const CH = 4;
    for (let i = 0; i < k || (i === 0 && k === 0); i += CH) {
      const j = Math.min(i + CH, k);
      let ww = w * (0.8 + 0.34 * (nz(sd * 1.3 + i * 0.035) * .5 + .5));
      const taper = Math.min(1, (i + 2) / 7, (n - i + 2) / 7); ww *= (0.5 + 0.5 * taper) * ps.ww * (pass ? .55 : 1);
      c.lineWidth = ww; c.beginPath(); let a = P(i); c.moveTo(a[0], a[1]);
      for (let z = i + 1; z <= j; z++) { a = P(z); c.lineTo(a[0], a[1]); }
      if (j === k && fr > 0) c.lineTo(last[0], last[1]);
      if (k === 0) c.lineTo(last[0] + .01, last[1]);
      c.stroke(); if (k === 0) break;
    }
  }
  c.restore();
  if (o.dbl && pass === 0) { const o2 = Object.assign({}, o, { alpha: (o.alpha ?? .95) * .45, bleed: false }); drawSub(c, s, Math.max(0, q - .02), o2, 1); }
  return last;
}

// ---------- заливка маркером (штриховка зигзагом, слегка за контур) ----------
const HATCH = new Map();
function fill(c, d, p, o = {}) {
  if (p <= 0) return null; p = Math.min(1, p);
  const gap = o.gap || 13, ang = o.ang ?? -0.55;
  const key = d + '|' + gap + '|' + ang;
  let Hh = HATCH.get(key);
  if (!Hh) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const sp of subs(d)) { const s = sample(sp, 6); for (let i = 0; i <= s.n; i++) { const x = s.pts[2 * i], y = s.pts[2 * i + 1]; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } }
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, R = Math.hypot(x1 - x0, y1 - y0) / 2 + gap;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const rot = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca];
    let z = ''; let first = true;
    // строки в повёрнутой системе, только там, где пересекается с bbox
    for (let v = -R, row = 0; v <= R; v += gap, row++) {
      const a = rot(row % 2 ? R : -R, v), b = rot(row % 2 ? -R : R, v + gap * .5);
      z += (first ? 'M ' : 'L ') + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' L ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + ' ';
      first = false;
    }
    Hh = { z, p2: new Path2D(d), bbox: [x0, y0, x1, y1] }; HATCH.set(key, Hh);
  }
  const ox = o.ox ?? 3, oy = o.oy ?? -2.5;
  if (!DRY) { c.save(); c.translate(ox, oy); c.clip(Hh.p2); c.translate(-ox, -oy); }
  // плоская подложка проявляется вместе со штриховкой (чтобы не было «дыр»)
  if (!DRY && p >= 1 && o.solid === true) { c.save(); c.globalAlpha = (o.alpha ?? .85) * .55 * (o.fade ?? 1); c.globalCompositeOperation = 'multiply'; c.fillStyle = o.col; c.fillRect(Hh.bbox[0] - 10, Hh.bbox[1] - 10, Hh.bbox[2] - Hh.bbox[0] + 20, Hh.bbox[3] - Hh.bbox[1] + 20); c.restore(); }
  const tip = stroke(c, Hh.z, p, { col: o.col, w: gap * 1.6, amp: 2.2, alpha: o.alpha ?? .8, mul: !o.normal, hand: false, step: 7, still: true, fade: o.fade, one: true });
  stroke(c, Hh.z, p, { col: o.col, w: gap * .42, amp: 2.6, alpha: .3, mul: !o.normal, hand: false, step: 7, still: true, fade: o.fade, one: true, seed: 5 });
  if (!DRY) c.restore();
  if (p < 1 && tip && o.hand !== false) pen(c, tip[0], tip[1], o.col, 'marker');
  return tip;
}

// ---------- текст от руки ----------
const FAM = { hand: "'Caveat'", note: "'Pangolin','Caveat'", neu: "'Neucha'", type: "'PT Mono'" };
function fontOf(o) { const f = o.font || 'hand'; return (f === 'hand' ? '700 ' : '400 ') + (o.size || 60) + 'px ' + FAM[f]; }
function measure(c, str, o) { c.save(); c.font = fontOf(o); const w = [...str].reduce((a, ch) => a + c.measureText(ch).width * (o.track ?? 1), 0); c.restore(); return w; }
function write(c, str, x, y, p, o = {}) {
  if (p <= 0) return null; p = Math.min(1, p);
  const size = o.size || 60;
  c.save(); c.font = fontOf(o); c.textBaseline = 'alphabetic';
  if (o.rot) { c.translate(x, y); c.rotate(o.rot); c.translate(-x, -y); }
  const chars = [...str]; const ws = chars.map(ch => c.measureText(ch).width * (o.track ?? 1));
  const tw = ws.reduce((a, b) => a + b, 0);
  const x0 = o.align === 'left' ? x : o.align === 'right' ? x - tw : x - tw / 2;
  const nShow = p * chars.length; let cx = x0, tipx = null; const sd = strSeed(str) + (o.seed || 0);
  if (o.mul) c.globalCompositeOperation = 'multiply';
  const GA = c.globalAlpha * (o.alpha ?? 1); c.globalAlpha = GA; // учитывает прозрачность группы (плавное исчезновение сцены)
  for (let i = 0; i < chars.length && i < nShow; i++) {
    const part = Math.min(1, nShow - i);
    const jr = nz(sd + i * 1.7) * (o.jit ?? .05) + nz(BOIL * 3.1 + i) * .008;
    const jy = nz(sd + 50 + i * 2.3) * size * .035;
    const js = 1 + nz(sd + 90 + i) * .04;
    if (!DRY && chars[i] !== ' ') {
      c.save(); c.translate(cx + ws[i] / 2, y + jy); c.rotate(jr); c.scale(js, js);
      if (part < 1) { c.beginPath(); c.rect(-ws[i] / 2 - 3, -size * 1.1, ws[i] * part + 3, size * 1.7); c.clip(); }
      if (o.stroke) { c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.lineWidth = o.strokeW || size * .12; c.strokeText(chars[i], -ws[i] / 2, 0); }
      c.fillStyle = o.col || INK; c.fillText(chars[i], -ws[i] / 2, 0);
      if (o.font === 'hand' || !o.font) { c.globalAlpha = GA * .35; c.fillText(chars[i], -ws[i] / 2 + size * .012, size * .01); c.globalAlpha = GA; }
      c.restore();
    }
    if (part < 1) tipx = cx + ws[i] * part;
    cx += ws[i];
  }
  if (p < 1 && o.hand !== false) {
    const tx = tipx ?? cx, ph = T * 34;
    const ty = y - size * .32 + Math.sin(ph) * size * .2;
    pen(c, tx + Math.cos(ph * .5) * size * .06, ty, o.col || INK, o.font === 'type' ? 'none' : (o.pencil ? 'pencil' : 'marker'));
  }
  c.restore();
  return { x0, w: tw, x1: x0 + tw };
}

// ---------- помощники-дудлы ----------
function tenge(c, x, y, h, p, col) { const w = h * .62; return stroke(c, `M ${x} ${y - h} L ${x + w} ${y - h} M ${x} ${y - h * .72} L ${x + w} ${y - h * .72} M ${x + w / 2} ${y - h * .72} L ${x + w / 2} ${y}`, p, { col, w: h * .11 }); }
function ellipsePath(cx, cy, rx, ry, turns = 1.15, a0 = -2.4, seed = 1) {
  let d = ''; const N = Math.ceil(40 * turns);
  for (let i = 0; i <= N; i++) {
    const a = a0 + i / N * turns * Math.PI * 2;
    const k = 1 + (i / N) * .07 * (turns - 1) * 4 + nz(seed + i * .3) * .03;
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k;
    d += (i ? 'L ' : 'M ') + x.toFixed(1) + ' ' + y.toFixed(1) + ' ';
  }
  return d;
}
function circleAround(c, cx, cy, rx, ry, p, o = {}) { return stroke(c, ellipsePath(cx, cy, rx, ry, o.turns || 1.15, o.a0 ?? -2.4, o.seed || 3), p, Object.assign({ w: 7, col: RED, dbl: true }, o)); }
function wavy(x0, x1, y, amp = 5, per = 40) { let d = 'M ' + x0 + ' ' + y; for (let x = x0 + 8; x <= x1; x += 8) d += ' L ' + x + ' ' + (y + Math.sin((x - x0) / per * Math.PI * 2) * amp).toFixed(1); return d; }
function underline(c, x0, x1, y, p, o = {}) { return stroke(c, wavy(x0, x1, y, o.amp2 || 4, o.per || 60), p, Object.assign({ w: 8, col: YEL, mul: true }, o)); }
function hilite(c, x0, x1, y, h, p, col = YEL, o = {}) { return stroke(c, `M ${x0} ${y} L ${x1} ${y + 3}`, p, Object.assign({ w: h, col, alpha: .6, mul: true, amp: 2.5, one: true }, o)); }
function scribble(x0, x1, y, h = 16, n = 9) { let d = `M ${x0} ${y}`; for (let i = 1; i <= n; i++) { const x = lerp(x0, x1, i / n); d += ` L ${x.toFixed(1)} ${(y + (i % 2 ? -h : h)).toFixed(1)}`; } return d; }
function arrowHead(x, y, ang, s = 26) { const a1 = ang + 2.6, a2 = ang - 2.6; return `M ${(x + Math.cos(a1) * s).toFixed(1)} ${(y + Math.sin(a1) * s).toFixed(1)} L ${x} ${y} L ${(x + Math.cos(a2) * s).toFixed(1)} ${(y + Math.sin(a2) * s).toFixed(1)}`; }
function arrow(c, d, p, o = {}) {
  const s = sample(subs(d)[0]); const n = s.n;
  const x = s.pts[2 * n], y = s.pts[2 * n + 1], ang = Math.atan2(y - s.pts[2 * (n - 3) + 1], x - s.pts[2 * (n - 3)]);
  const k1 = .82;
  stroke(c, d, p / k1, o); if (p > k1) stroke(c, arrowHead(x, y, ang, o.head || 26), (p - k1) / (1 - k1), o);
}
// пунктир
function dotted(c, d, p, o = {}) {
  if (p <= 0) return; const s = sample(subs(d)[0], 2); const n = s.n; const k = Math.floor(clamp(p) * n);
  const gap = Math.max(1, Math.round((o.gap || 22) / (s.L / n))); const dl = Math.max(1, Math.round((o.dash || 10) / (s.L / n)));
  if (!DRY) {
    c.save(); c.strokeStyle = o.col || INK; c.lineWidth = o.w || 5; c.lineCap = 'round'; c.globalAlpha = o.alpha ?? .85;
    for (let i = 0; i < k; i += gap) { const j = Math.min(i + dl, k); c.beginPath(); c.moveTo(s.pts[2 * i] + nz(i + BOIL) * .8, s.pts[2 * i + 1]); c.lineTo(s.pts[2 * j], s.pts[2 * j + 1] + nz(i * 3 + BOIL) * .8); c.stroke(); }
    c.restore();
  }
  if (p < 1 && o.hand !== false) pen(c, s.pts[2 * k], s.pts[2 * k + 1], o.col || INK);
  if (o.head && p > .97) { const ang = Math.atan2(s.pts[2 * n + 1] - s.pts[2 * (n - 6) + 1], s.pts[2 * n] - s.pts[2 * (n - 6)]); stroke(c, arrowHead(s.pts[2 * n], s.pts[2 * n + 1], ang, 24), (p - .97) / .03, { col: o.col || INK, w: o.w || 5, hand: false }); }
}
function starPath(x, y, r) { let d = ''; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const rr = i % 2 ? r * .45 : r; d += (i ? 'L ' : 'M ') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1) + ' '; } return d; }
function heartPath(x, y, s) { return `M ${x} ${y + s * .9} C ${x - s * 1.3} ${y + s * .1} ${x - s * 1.1} ${y - s * .95} ${x} ${y - s * .35} C ${x + s * 1.1} ${y - s * .95} ${x + s * 1.3} ${y + s * .1} ${x} ${y + s * .9}`; }
function star(c, x, y, r, p, o = {}) { const d = starPath(x, y, r); if (o.fill !== false) fill(c, d + 'Z', clamp(p * 2 - 1), { col: o.fillCol || YEL, gap: 6, hand: false }); stroke(c, d, clamp(p * 2), Object.assign({ w: 4, col: INK }, o)); }
function heart(c, x, y, s, p, o = {}) { const d = heartPath(x, y, s); if (o.fill !== false) fill(c, d + ' Z', clamp(p * 2 - 1), { col: o.fillCol || COR, gap: 6, hand: false }); stroke(c, d, clamp(p * 2), Object.assign({ w: 4.5, col: INK }, o)); }
// звёздочка-искра (самостоятельная, мерцает)
function sparkle(c, x, y, r, a = 1, col = YEL) {
  if (DRY || a <= 0) return; c.save(); c.globalAlpha = a; c.fillStyle = col; c.translate(x, y); c.beginPath();
  for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4, rr = i % 2 ? r * .22 : r; c.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
  c.closePath(); c.fill(); c.restore();
}

// ---------- картинки, фото, скотч, бумажные вырезки ----------
const IMG = {};
function loadImg(name, src) { return new Promise(r => { const im = new Image(); im.onload = () => { IMG[name] = im; r(); }; im.src = src; }); }
function shadowRect(c, x, y, w, h, off = 10, blur = 16, al = .25) {
  if (DRY) return; c.save(); c.filter = `blur(${blur}px)`; c.fillStyle = `rgba(60,40,25,${al})`; c.fillRect(x + off * .6, y + off, w, h); c.restore();
}
function tape(c, x, y, w, rot, h = 34) {
  if (DRY) return; c.save(); c.translate(x, y); c.rotate(rot);
  c.fillStyle = 'rgba(236,224,190,.78)'; c.beginPath(); c.moveTo(-w / 2, -h / 2);
  for (let i = 0; i <= 6; i++) c.lineTo(-w / 2 + (i % 2 ? 4 : 0), -h / 2 + i * h / 6);
  c.lineTo(w / 2, h / 2); for (let i = 6; i >= 0; i--) c.lineTo(w / 2 - (i % 2 ? 4 : 0), -h / 2 + i * h / 6);
  c.closePath(); c.fill(); c.strokeStyle = 'rgba(180,160,120,.25)'; c.lineWidth = 1; c.stroke(); c.restore();
}
// фото / картинка на бумаге: k — прогресс «падения» (0..1)
function photo(c, im, x, y, w, h, rot, k, o = {}) {
  if (k <= 0 || !im) return; const e = eo(k);
  const s = lerp(1.35, 1, e), lift = 1 - e;
  c.save(); c.translate(x, y); c.rotate(rot + (1 - e) * .15); c.scale(s, s);
  c.globalAlpha = clamp(k * 4);
  const b = o.border ?? 16, bb = o.bottom ?? b;
  shadowRect(c, -w / 2 - b, -h / 2 - b, w + 2 * b, h + b + bb, 8 + lift * 40, 12 + lift * 20, .28 - lift * .1);
  if (!DRY) {
    if (b > 0) { c.fillStyle = o.frame || '#fffdf8'; c.fillRect(-w / 2 - b, -h / 2 - b, w + 2 * b, h + b + bb); }
    c.save(); if (o.filter) c.filter = o.filter;
    if (o.src) c.drawImage(im, o.src[0], o.src[1], o.src[2], o.src[3], -w / 2, -h / 2, w, h); else c.drawImage(im, -w / 2, -h / 2, w, h);
    c.restore();
    if (o.over) o.over(c, w, h);
  }
  if (o.tape !== false) { tape(c, 0, -h / 2 - b + 2, w * .45, -.06 + (o.seed || 0) * .02); }
  if (o.cap) write(c, o.cap, 0, h / 2 + bb * .62, 1, { font: 'note', size: o.capSize || 30, col: INK, hand: false });
  c.restore();
}
// бумажная карточка-вырезка
function card(c, x, y, w, h, rot, k, draw, o = {}) {
  if (k <= 0) return; const e = back(clamp(k)); const s = lerp(.6, 1, clamp(e, 0, 1.2));
  c.save(); c.translate(x, y); c.rotate(rot + (1 - clamp(k)) * .3); c.scale(s, s); c.globalAlpha = clamp(k * 3);
  shadowRect(c, -w / 2, -h / 2, w, h, 9, 10, .25);
  if (!DRY) {
    c.fillStyle = o.bg || '#fffdf7'; c.beginPath(); const sd = strSeed('' + x + y);
    const N = 24; for (let i = 0; i < N; i++) { const t = i / N; let px, py;
      if (t < .25) { px = -w / 2 + w * t * 4; py = -h / 2; } else if (t < .5) { px = w / 2; py = -h / 2 + h * (t - .25) * 4; } else if (t < .75) { px = w / 2 - w * (t - .5) * 4; py = h / 2; } else { px = -w / 2; py = h / 2 - h * (t - .75) * 4; }
      c.lineTo(px + nz(sd + i) * 2.5, py + nz(sd + 40 + i) * 2.5); }
    c.closePath(); c.fill();
  }
  draw(c, w, h);
  c.restore();
}
