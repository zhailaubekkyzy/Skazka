// ===== Рилс №8 «Я плохая мама» — голос Томирис 23.12.2026 (104,8 с → 68,1 с: паузы короче, темп ×1,35 — _engine/cut.py) =====
// Хук «Ты плохая мать» в 2 часа ночи → круг «утро обещаю / вечером снова» → психолог Кристин Нефф: самокритика не помогает, доброта помогает
// → «я хорошая мама» не верится → сказки для мам → королева и чертик → голос из детства → «этот голос — не ты» → CTA → финал.
brandTheme();
const HERO = { name: 'Аружан', gender: 'girl' };
const SPEED = { hide: 1e9, hint: false };
const ASSETS = [['psy', 'media/psy.jpg'], ['logo', 'img/logo.jpg'], ['mama', 'img/mama.jpg'], ['art', 'img/queen.jpg'], ['page', 'img/page.jpg']];
const VEND = 68.1, DURV = 73.5, DUR = DURV, WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);
const FLIP0 = 29.5, FLIP1 = 30.15, CAM_SHEET2_START = { x: 540, y: 670, z: 1.04, r: 0, sheet: 2 };
const CTA0 = 60.4, FIN0 = 67.95;

const SUBT_V = (() => {
  const L = [
    [0.0, '«Ты *плохая* *мать*».'], [1.5, 'Дети спят.'], [2.0, '*Два* *часа* *ночи,*'], [2.97, 'а вы прокручиваете день:'], [4.28, '*накричала,*'], [5.04, 'не *поиграла,*'], [5.86, 'дала *телефон.*'],
    [6.65, 'Обещаете себе'], [7.47, 'с утра быть *другой,*'], [8.53, 'но к вечеру'], [9.31, 'снова *срываетесь*'], [10.15, 'и снова *орёте.*'],
    [11.33, 'Психолог *Кристин* *Нефф*'], [12.29, 'больше *20* *лет* изучает,'], [14.19, 'как люди говорят сами с собой.'], [15.94, 'Её исследования показывают:'], [17.11, 'жёсткая *самокритика*'], [18.21, '*не* *помогает* улучшаться.'],
    [19.7, 'Те, кто после ошибки'], [20.73, 'говорит с собой *по-доброму,*'], [22.38, 'поддерживающе,'], [23.41, 'чаще *выходят* из положения.'],
    [25.13, 'Но сказать себе'], [25.9, '«я *хорошая* мама»'], [26.7, 'в два часа ночи'], [27.71, 'не получается.'], [28.77, '*Не* *верится* просто.'],
    [29.65, 'Поэтому мы сделали'], [30.59, '*сказки* *для* *мам.*'], [31.91, 'Давайте расскажу про одну из них.'], [33.24, 'Например,'], [33.62, 'сказка может быть'], [34.87, 'про *королеву,*'], [35.65, 'которую грызёт'], [36.71, 'маленький *чертик* внутри.'],
    [38.42, 'Он говорит:'], [38.91, '«ты *недостаточна,*'], [40.0, 'все другие *лучше* тебя,'], [41.96, 'ты *плохая*».'],
    [42.71, 'Она находит,'], [43.31, 'откуда этот голос,'], [44.25, 'и узнаёт в нём'], [45.36, 'старую каргу'], [46.48, 'из своего *детства*'], [48.01, 'и учится ей *отвечать.*'],
    [49.87, 'Это даёт ей'], [50.95, '*высвобождение,*'], [52.11, '*смелость*'], [52.97, 'и *облегчение.*'], [54.42, 'И самое главное — осознание,'], [55.68, 'что этот голос — это *не* *ты.*'], [57.36, 'Он из *прошлого,*'], [58.42, 'и его можно *усмирить.*'],
    [60.44, 'Напишите *ИСТОРИЯ* —'], [61.21, 'я пришлю промокод.'], [61.98, 'С ним вы уже сейчас *бесплатно*'], [63.16, 'создадите первые страницы'], [64.32, 'сказки *о* *себе.*'], [65.33, '*Перешлите* подруге,'], [66.15, 'которая тоже не спит'], [67.22, 'в два часа ночи.'], [68.05, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : VEND, L[i][1]]);
  return out;
})();

const C = oy => oy + 670;
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 590, z: 1.2, sheet: 1 }, { t: 1.5, x: 540, y: 670, z: 1.02 }, { t: 6.4, x: 540, y: 680, z: 1.0 },
    { t: 6.85, x: 540, y: C(1700), z: 1, dip: .22 }, { t: 11.0, x: 540, y: C(1700), z: 1.05 },
    { t: 11.45, x: 540, y: C(3400), z: 1, dip: .22 }, { t: 19.4, x: 540, y: C(3400), z: 1.04 },
    { t: 19.85, x: 540, y: C(5100), z: 1, dip: .22 }, { t: 24.8, x: 540, y: C(5100), z: 1.05 },
    { t: 25.25, x: 540, y: C(6800), z: 1, dip: .22 }, { t: 29.5, x: 540, y: C(6800), z: 1.06 },
    { t: 30.15, x: 540, y: 670, z: 1.04, sheet: 2 }, { t: 33.3, x: 540, y: 680, z: 1.0 },
    { t: 33.75, x: 540, y: C(1700), z: 1, dip: .22 }, { t: 36.4, x: 540, y: C(1700), z: 1.02 }, { t: 37.3, x: 540, y: C(1700) + 30, z: 1.1 }, { t: 42.45, x: 540, y: C(1700) + 10, z: 1.03 },
    { t: 42.9, x: 540, y: C(3400), z: 1, dip: .22 }, { t: 49.6, x: 540, y: C(3400), z: 1.05 },
    { t: 50.05, x: 540, y: C(5100), z: 1, dip: .22 }, { t: 54.2, x: 540, y: C(5100), z: 1.03 },
    { t: 54.65, x: 540, y: C(6800), z: 1, dip: .22 }, { t: 60.0, x: 540, y: C(6800), z: 1.05 },
    { t: 60.5, x: 540, y: 8500 + 720, z: .95, dip: .2 }, { t: 67.9, x: 540, y: 8500 + 720, z: .97 },
    { t: 68.4, x: 510, y: 10200 + 620, z: 1, dip: .2 }, { t: DUR, x: 510, y: 10200 + 620, z: 1.05, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();
const SFX = []; const sfx = (t, type, v = 1) => SFX.push([t, type, v]);
const LINKS = [[1, 1700, 6.45], [1, 3400, 11.05], [1, 5100, 19.45], [1, 6800, 24.85], [2, 1700, 33.35], [2, 3400, 42.5], [2, 5100, 49.65], [2, 6800, 54.25], [2, 8500, 60.05], [2, 10200, 67.95]]
  .map(([sh, oy, tt], i) => ({ sheet: sh, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C ${i % 2 ? 440 : 640} ${oy - 300} ${i % 2 ? 640 : 440} ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .45), { col: GOLD, w: 6, head: true }) }));

// ---------- помощники ----------
const NIGHT = '#343174';
function at(c, x, y, k, draw, rot = 0) { if (k.k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k.s, k.s); c.globalAlpha *= k.a; draw(c); c.restore(); }
const flat = (c, d, col) => { if (!DRY) { c.fillStyle = col; c.fill(new Path2D(d)); } };
function check(c, x, y, s, p) { stroke(c, `M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 26 * s} L ${x + 38 * s} ${y - 30 * s}`, p, { col: GRN, w: 10 }); }
function bubble(c, x, y, w, h, tx, ty, t0, draw, o = {}) {
  if (T < t0) return; const k = popK(t0); c.save(); c.translate(x, y); c.scale(k.s, k.s); c.globalAlpha *= k.a; if (o.rot) c.rotate(o.rot);
  const r = 34, hw = w / 2, hh = h / 2, up = ty < y - hh, bx = clamp((tx - x) * .35, -hw + 50, hw - 90), e = up ? -hh : hh;
  const d = up ? `M ${-hw + r} ${-hh} L ${bx} ${-hh} L ${tx - x} ${ty - y} L ${bx + 46} ${-hh} L ${hw - r} ${-hh} Q ${hw} ${-hh} ${hw} ${-hh + r} L ${hw} ${hh - r} Q ${hw} ${hh} ${hw - r} ${hh} L ${-hw + r} ${hh} Q ${-hw} ${hh} ${-hw} ${hh - r} L ${-hw} ${-hh + r} Q ${-hw} ${-hh} ${-hw + r} ${-hh} Z`
    : `M ${-hw + r} ${-hh} L ${hw - r} ${-hh} Q ${hw} ${-hh} ${hw} ${-hh + r} L ${hw} ${hh - r} Q ${hw} ${hh} ${hw - r} ${hh} L ${bx + 46} ${hh} L ${tx - x} ${ty - y} L ${bx} ${hh} L ${-hw + r} ${hh} Q ${-hw} ${hh} ${-hw} ${hh - r} L ${-hw} ${-hh + r} Q ${-hw} ${-hh} ${-hw + r} ${-hh} Z`;
  flat(c, d, o.bg || '#fffdf7'); stroke(c, d, 1, { w: 4.5, col: o.edge || INK, hand: false }); draw(c); c.restore();
}
function moon(c, x, y, r) { if (DRY) return; c.save(); const g = c.createRadialGradient(x, y, r * .5, x, y, r * 2.4); g.addColorStop(0, 'rgba(255,236,170,.55)'); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 2.4, 0, 7); c.fill(); c.fillStyle = '#FFE9A8'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = 'rgba(214,184,110,.45)'; for (const [a, b, q] of [[-.3, -.2, .2], [.3, .25, .15], [.1, -.45, .11]]) { c.beginPath(); c.arc(x + a * r, y + b * r, q * r, 0, 7); c.fill(); } c.restore(); }
function nightWindow(c, x, y, w, h, p) {
  if (p <= 0) return; const D = `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
  if (!DRY) { c.save(); c.globalAlpha *= clamp(p * 2 - .6); c.fillStyle = NIGHT; c.fillRect(x, y, w, h); c.beginPath(); c.rect(x, y, w, h); c.clip(); moon(c, x + w * .7, y + h * .3, 30); for (let i = 0; i < 9; i++) sparkle(c, x + hash(i * 3.7) * w, y + hash(i * 5.1) * h, 5 + 3 * Math.sin(T * 3 + i), .9, '#FFE9A8'); c.restore(); }
  stroke(c, D + ` M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`, p, { w: 7, col: '#8a5a2b' });
}
function clock(c, x, y, s, t0) { if (T < t0) return; const k = popK(t0); at(c, x, y, { s: k.s * s, a: k.a, k: k.k }, cc => { if (!DRY) { cc.fillStyle = '#25202e'; cc.beginPath(); cc.roundRect(-130, -58, 260, 116, 22); cc.fill(); cc.font = "700 84px 'PT Mono'"; cc.textAlign = 'center'; cc.textBaseline = 'middle'; cc.fillStyle = '#FF5C6E'; cc.shadowColor = '#FF3B52'; cc.shadowBlur = 22; cc.fillText(Math.floor(T * 1.6) % 2 ? '02:00' : '02 00', 0, 4); } }); }
// мама в кровати: x,y — голова
function bedMom(c, x, y, p, o = {}) {
  if (p <= 0) return;
  stroke(c, `M ${x - 240} ${y + 330} L ${x - 240} ${y - 60} Q ${x} ${y - 150} ${x + 240} ${y - 60} L ${x + 240} ${y + 330}`, clamp(p * 2), { w: 8, col: '#8a5a2b' });
  const P = `M ${x - 130} ${y - 40} Q ${x} ${y - 80} ${x + 130} ${y - 40} Q ${x + 160} ${y + 40} ${x + 130} ${y + 100} L ${x - 130} ${y + 100} Q ${x - 160} ${y + 40} ${x - 130} ${y - 40} Z`; flat(c, P, '#fffdf7'); stroke(c, P, clamp(p * 2 - .3), { w: 5 });
  drawMom(c, x, y + 20, 1.15, { p, mood: o.mood || 'neutral', look: o.look || [0, 0], col: '#B9A7E8' });
  const B = `M ${x - 236} ${y + 190} Q ${x - 120} ${y + 150} ${x} ${y + 172} Q ${x + 130} ${y + 192} ${x + 236} ${y + 165} L ${x + 236} ${y + 420} L ${x - 236} ${y + 420} Z`;
  if (p > .35) { flat(c, B, '#fbf6ea'); fill(c, B, clamp(p * 2 - 1), { col: BLU, gap: 13 }); stroke(c, B, clamp(p * 2 - .6), { w: 6 }); }
}
// королева: мама в короне и длинном платье; x,y — голова
const GOWN = 'M -66 150 C -92 230 -150 330 -168 420 Q 0 456 168 420 C 150 330 92 230 66 150 Z', CLOAK = 'M -34 52 C -110 80 -160 250 -190 418 L -120 424 C -96 300 -70 180 -40 90 Z M 34 52 C 110 80 160 250 190 418 L 120 424 C 96 300 70 180 40 90 Z';
const CROWN = 'M -46 -58 L -56 -112 L -26 -86 L 0 -126 L 26 -86 L 56 -112 L 46 -58 Q 0 -46 -46 -58 Z';
function queen(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot);
  const on = clamp(p * 2 - .9); if (on > 0 && !DRY) { c.save(); c.globalAlpha *= on; for (const d of [CLOAK, GOWN, MOM.torsoF, MOM.hairF, MOM.headF]) flat(c, d, '#fbf6ea'); c.restore(); }
  fill(c, CLOAK, clamp(p * 2 - 1), { col: COR, gap: 11, hand: false }); stroke(c, CLOAK, clamp(p * 1.8), { w: 5 });
  drawMom(c, 0, 0, 1, { p, mood: o.mood || 'neutral', look: o.look || [0, 0], col: '#6C62D8', legsOff: true, seed: 8 });
  if (p > .3) { flat(c, GOWN, '#fbf6ea'); fill(c, GOWN, clamp(p * 2 - .9), { col: '#6C62D8', gap: 12, hand: false }); stroke(c, GOWN, clamp(p * 2 - .5), { w: 5.5 }); stroke(c, 'M -150 392 Q 0 426 150 392', clamp(p * 2 - 1), { w: 8, col: YEL, hand: false }); stroke(c, 'M -62 156 Q 0 172 62 156', clamp(p * 2 - 1), { w: 9, col: YEL, hand: false }); }
  flat(c, CROWN, p > .6 ? '#FFDD7A' : 'rgba(0,0,0,0)'); fill(c, CROWN, clamp(p * 2 - 1), { col: YEL, gap: 8, hand: false }); stroke(c, CROWN, clamp(p * 2 - .8), { w: 5 });
  if (p >= 1 && !DRY) { c.fillStyle = COR; for (const [a, b] of [[-56, -114], [0, -128], [56, -114]]) { c.beginPath(); c.arc(a, b, 7, 0, 7); c.fill(); } }
  if (o.lantern) { stroke(c, 'M 66 90 C 110 110 130 90 142 70', 1, { w: 6, hand: false }); lantern(c, 146, 110, 1); }
  c.restore();
}
function lantern(c, x, y, s) { if (DRY) return; c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(0, 0, 8, 0, 0, 150); g.addColorStop(0, `rgba(255,214,90,${.7 + .1 * Math.sin(T * 7)})`); g.addColorStop(1, 'rgba(255,214,90,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 150, 0, 7); c.fill(); c.fillStyle = '#FFE9A8'; c.beginPath(); c.roundRect(-20, -26, 40, 54, 8); c.fill(); c.restore(); stroke(c, `M ${x - 20 * s} ${y - 26 * s} h ${40 * s} v ${54 * s} h ${-40 * s} Z M ${x - 12 * s} ${y - 28 * s} q ${12 * s} ${-26 * s} ${24 * s} 0`, 1, { w: 5, hand: false, col: '#8a5a2b' }); }
// чертик: mood mean / shy; bite — щёлкает зубами
const IMP = 'M -62 30 C -78 -30 -46 -66 0 -66 C 46 -66 78 -30 62 30 C 54 66 -54 66 -62 30 Z';
function imp(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); if (o.rot) c.rotate(o.rot); const shy = o.mood === 'shy', col = o.col || (shy ? '#B8A8E6' : '#D2455A'), H = 'M -46 -50 C -66 -74 -60 -96 -48 -106 C -44 -84 -30 -76 -22 -64 M 46 -50 C 66 -74 60 -96 48 -106 C 44 -84 30 -76 22 -64', TL = `M 58 40 C 110 60 ${112 + Math.sin(T * 5) * 10} -10 ${92 + Math.sin(T * 5) * 12} -26 l -12 14 m 12 -14 l 16 10`;
  flat(c, IMP, '#fbf6ea'); fill(c, IMP, clamp(p * 2 - .8), { col, gap: 9 }); stroke(c, TL, clamp(p * 2 - .7), { w: 5.5 }); stroke(c, H, clamp(p * 2 - .3), { w: 6 }); stroke(c, IMP, clamp(p * 1.7), { w: 6 }); stroke(c, 'M -30 56 L -34 82 M 30 56 L 34 82', clamp(p * 2 - 1), { w: 6 });
  if (p >= .95 && !DRY) { eye(c, -22, -14, 13, 15, 7, o.look || [0, 0], blinkAt(T, 4)); eye(c, 22, -14, 13, 15, 7, o.look || [0, 0], blinkAt(T, 4)); c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); if (shy) { c.moveTo(-36, -34); c.lineTo(-14, -40); c.moveTo(36, -34); c.lineTo(14, -40); } else { c.moveTo(-40, -42); c.lineTo(-10, -28); c.moveTo(40, -42); c.lineTo(10, -28); } c.stroke();
    if (shy) { c.beginPath(); c.arc(0, 14, 11, .3, 2.8); c.stroke(); cheeks(c, -40, 40, 14, 9, .6); } else { const op = 8 + 9 * Math.abs(Math.sin(T * 13)) * (o.bite ? 1 : .35); c.fillStyle = '#4a1826'; c.beginPath(); c.ellipse(0, 24, 27, op, 0, 0, 7); c.fill(); c.lineWidth = 4; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); for (let i = -2; i < 2; i++) { const X = i * 11 + 1; c.moveTo(X, 24 - op * .85); c.lineTo(X + 10, 24 - op * .85); c.lineTo(X + 5, 24 - op * .85 + 9); } c.fill(); } }
  c.restore();
}
// старая карга из детства: тень в платке, с палкой и грозящим пальцем
function crone(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(T * 2.2) * 5); c.scale(s, s); const B = 'M -20 -190 C -100 -190 -120 -110 -96 -50 C -150 10 -176 160 -170 330 L 130 330 C 136 180 116 40 60 -30 C 84 -110 60 -190 -20 -190 Z', F = 'M -78 -112 C -76 -160 -26 -166 -2 -150 C 28 -128 30 -76 6 -50 C -20 -32 -66 -40 -78 -112 Z';
  flat(c, B, '#e9e4ee'); fill(c, B, clamp(p * 2 - .8), { col: '#7d7796', gap: 11 }); stroke(c, B, clamp(p * 1.6), { w: 6 }); flat(c, F, '#efe9dd'); stroke(c, F, clamp(p * 2 - .8), { w: 5 });
  const w = Math.sin(T * 9) * 8; stroke(c, `M -120 60 C -190 40 -214 0 ${-216 + w} -50 M ${-216 + w} -50 L ${-222 + w * 1.6} -96`, clamp(p * 2 - 1), { w: 11 }); stroke(c, 'M 92 90 L 166 96 M 160 40 C 190 30 200 70 170 80 L 176 330', clamp(p * 2 - 1), { w: 9, col: '#8a5a2b' });
  if (p >= .95 && !DRY) { eye(c, -52, -108, 9, 10, 5, [-.6, .4], 0); eye(c, -16, -108, 9, 10, 5, [-.6, .4], 0); c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(-68, -126); c.lineTo(-44, -118); c.moveTo(-2, -128); c.lineTo(-26, -118); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(-36, -102); c.quadraticCurveTo(-70, -82, -42, -78); c.stroke(); c.beginPath(); c.ellipse(-30, -60, 13, 3 + 6 * Math.abs(Math.sin(T * 11)), 0, 0, 7); c.fillStyle = '#4a1826'; c.fill(); c.stroke(); }
  c.restore();
}

// ===== 1. Два часа ночи =====
function S1(c) {
  const t = T;
  write(c, '«ТЫ', 196, 330, A(0, .2), { size: 120 }); write(c, 'ПЛОХАЯ', 570, 330, A(.2, .65), { size: 138, col: RED }); write(c, 'МАТЬ»', 540, 470, A(.7, 1.15), { size: 150, col: RED });
  hilite(c, 330, 750, 486, 46, A(1.15, 1.4));
  nightWindow(c, 110, 560, 190, 210, A(1.3, 1.9)); clock(c, 800, 600, .82, 2.0);
  bedMom(c, 480, 800, A(.05, 1.3), { mood: 'tired', look: [Math.sin(t * 1.6) * .8, -.6] });
  // день прокручивается: три мысли
  const th = (x, y, t0, txt, col, draw) => { if (t < t0) return; at(c, x, y, popK(t0), cc => { const D = 'M -118 10 C -150 -40 -110 -86 -60 -78 C -40 -112 40 -112 60 -80 C 116 -86 150 -36 118 12 C 120 66 60 84 0 78 C -60 84 -124 64 -118 10 Z'; flat(cc, D, '#fffdf7'); stroke(cc, D, 1, { w: 4.5, hand: false, col: VIO }); draw(cc); write(cc, txt, 0, 128, 1, { size: 58, col, hand: false, stroke: '#F7F1E4', strokeW: 12 }); }, Math.sin(t * 2 + x) * .03); };
  th(185, 900, 4.28, 'накричала', RED, cc => { cc.save(); cc.beginPath(); cc.rect(-120, -110, 240, 186); cc.clip(); drawMom(cc, -52, -10, .5, { p: 1, mood: 'neutral' }); cc.restore(); write(cc, 'ААА!', 52, 0, 1, { size: 52, col: RED, hand: false }); });
  th(480, 1070, 5.04, 'не поиграла', VIO, cc => { drawBunny(cc, 0, 6, .6, { p: 1, mood: 'happy' }); });
  th(775, 900, 5.86, 'дала телефон', RED, cc => { drawPhone(cc, 0, -6, .42, 1, { glow: true }); });
}
sfx(0, 'dun', .8); sfx(.7, 'stamp', .7); sfx(1.15, 'swish'); sfx(2.0, 'tick'); sfx(2.5, 'tick'); sfx(3.0, 'tick'); sfx(4.28, 'pop'); sfx(5.04, 'pop'); sfx(5.86, 'pop');

// ===== 2. Утром обещаю — вечером снова =====
function S2(c) {
  const t = T;
  write(c, '«завтра буду другой»', 480, 330, A(6.8, 7.9), { size: 84, col: VIO }); if (t > 9.4) stroke(c, scribble(190, 780, 306, 14, 8), A(9.4, 9.8), { w: 8, col: RED });
  drawSun(c, 240, 520, 60, A(7.4, 8.0), { face: true }); write(c, 'утром', 240, 1060, A(7.7, 8.1), { size: 60, col: VIO });
  drawMom(c, 240, 700, .86, { p: A(7.0, 7.7), mood: 'neutral', look: [.4, -.4] }); if (t > 8.0) at(c, 335, 780, popK(8.0), cc => heart(cc, 0, 0, 26, 1, { hand: false }));
  arrow(c, 'M 370 560 C 440 500 540 500 610 560', A(8.5, 8.9), { col: GOLD, w: 8 });
  if (t > 8.8) { moon(c, 740, 520, 48 * popK(8.8).s); }
  const sh = t > 9.4 ? Math.sin(t * 40) * 5 : 0; drawMom(c, 740 + sh, 700, .86, { p: A(8.7, 9.3), mood: 'tired', look: [-.4, .2] }); write(c, 'вечером', 740, 1060, A(9.0, 9.4), { size: 60, col: RED });
  if (t > 10.15) { const k = popK(10.15); at(c, 740, 850, k, cc => write(cc, 'АААА!', 0, 0, 1, { size: 120, col: RED, hand: false, stroke: '#fffaf0' }), -.08 + Math.sin(t * 30) * .02); }
  arrow(c, 'M 640 1120 C 540 1190 420 1190 330 1120', A(10.3, 10.7), { col: GOLD, w: 8 }); if (t > 10.7) write(c, 'и так по кругу', 485, 1225, A(10.7, 11.1), { size: 52, col: VIO });
}
sfx(6.65, 'whoosh', .7); sfx(7.4, 'chime', .7); sfx(8.5, 'swish'); sfx(8.8, 'pop'); sfx(9.4, 'scratch', .7); sfx(10.15, 'dun', .7);

// ===== 3. Кристин Нефф: самокритика не помогает =====
function S3(c) {
  const t = T;
  photo(c, IMG.psy, 260, 500, 330, 370, -.035, A(11.3, 11.75), { border: 15, tape: true });
  write(c, 'Кристин Нефф', 660, 380, A(11.7, 12.4), { size: 82, col: VIO }); write(c, 'психолог', 660, 440, A(12.4, 12.7), { font: 'note', size: 42 });
  if (t > 12.62) at(c, 660, 560, popK(12.62), cc => write(cc, '20+ лет', 0, 24, 1, { size: 118, col: COR, hand: false }), -.03);
  write(c, 'как мы говорим сами с собой', 660, 670, A(14.2, 15.7), { font: 'note', size: 34 });
  // мама бьёт себя словами — и стоит на месте
  write(c, 'САМОКРИТИКА', 540, 850, A(16.9, 17.9), { size: 110, col: RED });
  drawMom(c, 230, 960, .62, { p: A(16.0, 16.7), mood: 'tired', look: [.3, .6] });
  if (t > 16.6) { const n = [['«плохая»', 16.6], ['«опять!»', 17.2], ['«сама виновата»', 17.8]]; n.forEach(([s, a], i) => { if (t < a) return; const q = ease(A(a, a + .35)); c.save(); c.translate(lerp(900, 400 + i * 40, q), 940 + i * 62); c.rotate(-.05 + i * .04); write(c, s, 60, 0, 1, { size: 52, col: '#5a5366', hand: false, align: 'left' }); c.restore(); }); }
  stroke(c, 'M 230 800 L 850 836', A(18.2, 18.55), { w: 14, col: INK }); // зачёркнуто
  if (t > 18.6) at(c, 690, 1185, popK(18.6), cc => { write(cc, 'НЕ помогает', 0, 0, 1, { size: 92, col: VIO, hand: false }); });
  hilite(c, 500, 880, 1190, 40, A(18.8, 19.1));
}
sfx(11.3, 'tape'); sfx(12.62, 'stamp', .7); sfx(14.2, 'pencil', .5); sfx(16.6, 'whoosh', .6); sfx(17.2, 'whoosh', .6); sfx(17.8, 'whoosh', .6); sfx(18.2, 'scratch'); sfx(18.6, 'pop');

// ===== 4. По-доброму — выбирается из ямы =====
function S4(c) {
  const t = T;
  write(c, 'после ошибки', 480, 320, A(19.8, 20.5), { size: 76 }); write(c, 'ПО-ДОБРОМУ', 480, 440, A(20.9, 21.9), { size: 136, col: COR }); hilite(c, 200, 760, 456, 44, A(21.9, 22.2));
  const up = ease(A(23.3, 24.5)), G = 940;
  // яма и лестница
  stroke(c, `M 70 ${G} L 250 ${G} C 268 1040 270 1140 290 1210 L 620 1210 C 640 1140 640 1040 660 ${G} L 900 ${G}`, A(20.0, 20.8), { w: 8 });
  const n = 6; for (let i = 0; i < n; i++) { const a = 22.4 + i * .15; if (t < a) continue; stroke(c, `M 560 ${1180 - i * 44} L 650 ${1180 - i * 44}`, A(a, a + .12), { w: 9, col: GOLD }); } stroke(c, `M 560 1210 L 560 ${G - 30} M 650 1210 L 650 ${G - 30}`, A(22.3, 22.9), { w: 8, col: '#8a5a2b' });
  const x = up < .6 ? lerp(420, 600, clamp(up / .3)) : lerp(600, 790, (up - .6) / .4), y = up < .3 ? 1010 : up < .6 ? lerp(1010, 730, (up - .3) / .3) : 738;
  drawMom(c, x, y, .6, { p: A(20.1, 20.8), mood: t > 22 ? 'neutral' : 'tired', look: t > 22 ? [.3, -.5] : [0, .6], rot: up > 0 && up < 1 ? Math.sin(t * 14) * .04 : 0 });
  if (t > 20.9 && up < .05) bubble(c, 330, 660, 520, 190, 400, 950, 21.0, cc => { write(cc, 'я ошиблась.', 0, -14, A(21.1, 21.7), { size: 62 }); write(cc, 'и я учусь', 0, 56, A(21.8, 22.5), { size: 62, col: VIO }); });
  if (t > 24.3) { for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28, k = A(24.3, 25); sparkle(c, 790 + Math.cos(a) * (120 + 60 * k), 820 + Math.sin(a) * (120 + 60 * k), 18 * (1 - k * .4), 1, i % 2 ? YEL : PINK); } write(c, 'выбралась!', 700, 640, A(24.3, 24.8), { size: 72, col: GRN }); }
}
sfx(19.7, 'whoosh', .6); sfx(21.0, 'pop'); sfx(21.9, 'swish'); sfx(22.4, 'grow', .7); sfx(23.3, 'boing', .6); sfx(24.3, 'chime');

// ===== 5. «Я хорошая мама» — не верится =====
function S5(c) {
  const t = T; const fall = ei(A(27.75, 28.4));
  c.save(); c.translate(480, 340 + fall * 190); c.rotate(fall * .22); c.globalAlpha *= 1 - fall * .55; write(c, '«я ХОРОШАЯ мама»', 0, 0, A(25.4, 26.5), { size: 104, col: fall > 0 ? '#8d8796' : COR }); c.restore();
  if (t < 27.75) hilite(c, 150, 810, 356, 40, A(26.4, 26.65));
  nightWindow(c, 110, 610, 180, 200, A(25.2, 25.7)); clock(c, 810, 640, .78, 26.93);
  bedMom(c, 480, 850, A(25.2, 26.1), { mood: t > 27.7 ? 'tired' : 'neutral', look: t > 27.7 ? [Math.sin(t * 5) * .7, 0] : [0, -.8] });
  if (t > 28.6) imp(c, 745, 860, .62 * popK(28.6).s, 1, { look: [-.8, .1] });
  if (t > 28.77) at(c, 760, 1040, popK(28.77), cc => write(cc, 'не верится…', 0, 0, 1, { size: 78, col: VIO, hand: false, stroke: '#F7F1E4', strokeW: 14 }), -.05);
}
sfx(25.4, 'pencil', .5); sfx(26.93, 'tick'); sfx(27.75, 'shrink', .8); sfx(28.4, 'thump', .7); sfx(28.6, 'giggle', .5); sfx(FLIP0, 'crisp');

// ===== 6. Сказки для мам =====
function S6(c) {
  const t = T;
  write(c, 'СКАЗКИ', 480, 330, A(30.2, 30.75), { size: 130, col: VIO }); write(c, 'ДЛЯ МАМ', 480, 460, A(30.8, 31.4), { size: 150, col: COR }); hilite(c, 220, 740, 476, 46, A(31.4, 31.65));
  c.save(); c.translate(480, 850); const z = 1 + .05 * A(30.3, 33.4); c.scale(z, z); photo(c, IMG.mama, 0, 0, 440, 640, -.02 + Math.sin(t * 1.2) * .006, A(30.2, 30.65), { border: 18, tape: true }); c.restore();
  if (t > 30.8) for (let i = 0; i < 12; i++) sparkle(c, 480 + Math.cos(i * .52 + t * .5) * 330, 850 + Math.sin(i * .9 + t * .6) * 370, 14 + 7 * Math.sin(t * 5 + i), .95, i % 2 ? YEL : PINK);
  if (t > 31.91) bubble(c, 750, 1130, 300, 110, 640, 1010, 31.91, cc => write(cc, 'про одну…', 0, 18, 1, { size: 60, col: VIO, hand: false }));
}
sfx(30.2, 'magic'); sfx(30.8, 'swish'); sfx(31.4, 'sparkle'); sfx(31.91, 'pop');

// ===== 7. Королева и чертик внутри =====
function S7(c) {
  const t = T, big = popK(36.71);
  write(c, 'королева', 330, 325, A(34.6, 35.4), { size: 100, col: VIO }); write(c, 'и чертик', 680, 325, A(36.7, 37.4), { size: 100, col: RED });
  queen(c, 430, 560, 1.3, A(34.0, 35.4), { mood: t > 35.7 ? 'tired' : 'neutral', look: t > 36.7 ? [0, .9] : [.2, -.2], rot: t > 35.9 && t < 38 ? Math.sin(t * 16) * .015 : 0 });
  // окошко в груди: внутри грызёт чертик
  if (t > 36.1) { const q = eo(A(36.1, 36.6)), r = 108 * q; if (!DRY) { c.save(); c.beginPath(); c.arc(430, 770, r, 0, 7); c.fillStyle = '#2b2050'; c.fill(); c.clip(); heart(c, 398, 790, 48, 1, { hand: false }); c.restore(); } stroke(c, ellipsePath(430, 770, Math.max(r, 1), Math.max(r, 1), 1.03, -1.6, 5), 1, { w: 7, col: GOLD, hand: false });
    if (big.k > 0) imp(c, 450 + Math.sin(t * 13) * 4, 780, .78 * big.s, 1, { bite: true, look: [-.6, .2] }); }
  // его слова
  const w = (x, y, t0, s, rot) => { if (t > t0) at(c, x, y, popK(t0), cc => { const o = { size: 54, col: '#fff', hand: false }, W2 = measure(cc, s, o) / 2 + 26; if (!DRY) { cc.fillStyle = '#C9374F'; cc.beginPath(); cc.roundRect(-W2, -46, W2 * 2, 84, 18); cc.fill(); } write(cc, s, 0, 14, 1, o); }, rot + Math.sin(t * 3 + x) * .015); };
  w(735, 560, 38.95, '«ты недостаточна»', .04); w(745, 700, 40.0, '«другие лучше»', -.04); w(765, 850, 41.96, '«ты плохая»', .05);
}
sfx(33.4, 'whoosh', .6); sfx(34.9, 'chime'); sfx(36.1, 'whoosh', .5); sfx(36.71, 'giggle'); sfx(37.3, 'scratch', .6); sfx(37.9, 'scratch', .6); sfx(38.95, 'stamp', .6); sfx(40.0, 'stamp', .6); sfx(41.96, 'stamp', .8);

// ===== 8. Откуда этот голос =====
function S8(c) {
  const t = T;
  write(c, 'чей это голос?', 480, 320, A(42.9, 43.9), { size: 96, col: VIO });
  // дорожка фонаря в прошлое
  dotted(c, 'M 300 1130 C 420 1190 540 1180 660 1130', A(43.4, 44.6), { col: GOLD, w: 7, hand: false });
  const go = ease(A(43.3, 44.4)); queen(c, lerp(120, 225, go), 680, .98, A(42.8, 43.4), { lantern: true, mood: 'neutral', look: [.9, 0], rot: go > 0 && go < 1 ? Math.sin(t * 10) * .02 : 0 });
  const sm = 1 - .42 * ease(A(48.9, 49.6)); crone(c, 740, 820 + (1 - sm) * 330, .98 * sm, A(44.8, 45.9));
  write(c, 'голос из детства', 640, 460, A(46.5, 47.4), { size: 76, col: RED }); hilite(c, 400, 880, 476, 32, A(47.4, 47.7));
  if (t > 46.8) { const k = popK(46.8); drawKid(c, 480, 1010, .52 * k.s, { pose: 'stand', mood: t > 48.9 ? 'happy' : 'sad', look: [.7, -.3], alpha: k.a }); kidExtras(c, 480, 1010, .52 * k.s, { girl: true, alpha: k.a }); }
  if (t > 48.4) bubble(c, 620, 600, 440, 124, 310, 700, 48.4, cc => write(cc, 'это неправда!', 0, 20, A(48.45, 49.0), { size: 72, col: VIO }), { edge: VIO });
}
sfx(42.71, 'whoosh', .6); sfx(43.4, 'magic', .6); sfx(44.9, 'creep', .8); sfx(46.8, 'pop', .6); sfx(48.4, 'chime'); sfx(48.9, 'shrink', .8);

// ===== 9. Высвобождение, смелость, облегчение =====
function S9(c) {
  const t = T;
  queen(c, 480, 620, 1.2, A(50.0, 50.7), { mood: t > 53 ? 'calm' : 'neutral', look: [0, -.4] });
  if (t > 50.5) for (let i = 0; i < 14; i++) sparkle(c, 480 + Math.cos(i * .45 + t * .6) * 300, 760 + Math.sin(i * .45 + t * .6) * 380, 14 + 7 * Math.sin(t * 5 + i), .9, i % 2 ? YEL : PINK);
  const it = (x, y, t0, s, col, draw) => { if (t < t0) return; at(c, x, y, popK(t0), cc => { draw(cc); write(cc, s, 0, 120, 1, { size: 72, col, hand: false, stroke: '#F7F1E4', strokeW: 14 }); }); };
  it(190, 440, 50.95, 'свобода', VIO, cc => { drawBird(cc, Math.sin(t * 2) * 10, -10 - A(50.95, 54) * 20, .8, { p: 1, mood: 'happy', flap: Math.sin(t * 14) }); });
  it(790, 440, 52.11, 'смелость', COR, cc => { const D = 'M 0 -70 L 62 -48 C 62 20 40 54 0 76 C -40 54 -62 20 -62 -48 Z'; flat(cc, D, '#fffdf7'); fill(cc, D, 1, { col: YEL, gap: 9, hand: false }); stroke(cc, D, 1, { w: 6, hand: false }); heart(cc, 0, 0, 26, 1, { hand: false }); });
  it(790, 830, 53.15, 'легко', GRN, cc => { stroke(cc, 'M -80 -20 C -30 -60 30 20 50 -24 C 60 -50 24 -58 22 -34 M -80 20 C -20 -14 40 60 74 16 C 86 -8 50 -18 46 6', 1, { w: 8, col: BLU, hand: false }); });
}
sfx(49.87, 'whoosh', .6); sfx(50.95, 'chime'); sfx(52.11, 'stamp', .6); sfx(53.15, 'breath');

// ===== 10. Этот голос — не ты =====
function S10(c) {
  const t = T, tame = A(58.3, 59.0);
  write(c, 'этот голос —', 480, 330, A(55.7, 56.4), { size: 92 }); if (t > 56.68) at(c, 480, 460, popK(56.68), cc => write(cc, 'НЕ ТЫ', 0, 30, 1, { size: 190, col: COR, hand: false }), -.03);
  hilite(c, 270, 690, 500, 50, A(56.95, 57.2));
  drawMom(c, 270, 660, 1.0, { p: A(54.6, 55.4), mood: t > 58.9 ? 'calm' : 'neutral', look: [.7, .3] });
  // чертик: злой → маленький и ручной, в коробке «прошлое»
  const s = lerp(1.15, .62, ease(tame)), jump = ease(A(57.4, 58.0)), X = lerp(690, 700, jump), Y = lerp(770, 905, jump) - Math.sin(jump * Math.PI) * 130;
  if (t > 55.0) imp(c, X, Y, s * popK(55.0).s, 1, { mood: tame > .5 ? 'shy' : 'mean', look: [-.7, tame > .5 ? -.3 : .1] });
  if (t > 57.2) { const B = 'M 560 940 L 850 940 L 830 1130 L 580 1130 Z'; flat(c, B, '#fbf6ea'); fill(c, B, A(57.2, 57.6), { col: WOOD, gap: 12 }); stroke(c, B, A(57.2, 57.5), { w: 7 }); write(c, 'прошлое', 705, 1056, A(57.6, 58.1), { size: 74, col: VIO }); }
  if (t > 58.95) { at(c, 700, 730, popK(58.95), cc => write(cc, 'усмирили!', 0, 0, 1, { size: 80, col: GRN, hand: false }), .04); for (let i = 0; i < 3; i++) { const q = (t * .6 + i / 3) % 1; c.save(); c.globalAlpha *= 1 - q; heart(c, 600 + i * 90, 830 - q * 120, 16, 1, { hand: false }); c.restore(); } }
}
sfx(54.42, 'whoosh', .6); sfx(55.0, 'pop'); sfx(56.68, 'stamp'); sfx(57.4, 'boing', .7); sfx(58.0, 'thump', .6); sfx(58.95, 'chime');

// ===== 11. CTA: книга о себе раскрывается =====
function S11(c) {
  const t = T, k = ease(A(62.95, 63.35)) * (1 - ease(A(65.0, 65.4))), op = ease(A(63.15, 63.6)) * (1 - ease(A(64.75, 65.1)));
  if (DRY && t > 63.0 && t < 65.2) return;
  ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', gender: 'girl', cover: 'art', slow: .45, share: ' ', figure: (cc, x, y, kk) => queen(cc, x + 4, y - 30, .4 * kk.s, 1, { look: [.6, .3] }) });
  if (k > 0 && !DRY) {
    c.save(); c.globalAlpha *= .88 * k; const vg = c.createLinearGradient(0, 130, 0, 1420), P = 'rgba(241,234,221,'; vg.addColorStop(0, P + '0)'); vg.addColorStop(.13, P + '1)'); vg.addColorStop(.88, P + '1)'); vg.addColorStop(1, P + '0)'); c.fillStyle = vg; c.fillRect(-300, 130, 1700, 1290); c.restore();
    openBook(c, lerp(306, 480, k), lerp(874, 800, k), lerp(356, 640, k), lerp(368, 918, k), -.06 + .07 * k + Math.sin(t * 1.6) * .006 * k, k, op, IMG.page, IMG.art);
  }
}
sfx(62.95, 'magic'); sfx(63.15, 'flip'); sfx(63.7, 'sparkle'); sfx(64.75, 'flip', .8);
ctaSfx(CTA0, { slow: .45, share: true });
function S12(c) { followEnding(c, FIN0, { logo: IMG.logo, share: 'перешлите подруге' }); }
followSfx(FIN0);
const SCN = [[1, 0, S1, 0], [1, 1700, S2, 6.45], [1, 3400, S3, 11.0], [1, 5100, S4, 19.45], [1, 6800, S5, 24.85], [2, 0, S6, 29.4], [2, 1700, S7, 33.3], [2, 3400, S8, 42.45], [2, 5100, S9, 49.6], [2, 6800, S10, 54.2], [2, 8500, S11, 60.0], [2, 10200, S12, 67.9]]
  .map(([sheet, oy, fn, t0]) => ({ sheet, ox: 0, oy, t0, fn }));
const TRACK = { hints: [[1.6, 6.3, 'досмотрите — и галочка загорится'], [22.6, 26.2, 'дальше: почему это не работает ночью'], [38.0, 42.6, 'дальше: чей это голос на самом деле']], done: 'досмотрели — этот голос не вы!' };
sfx(VEND - .05, 'chime', 1.3); sfx(VEND + .05, 'magic', 1.2); sfx(VEND + .3, 'sparkle', 1.2);
const PUNCH = [];
const MUSIC = [[0, 'mystery'], [11.4, 'pluck'], [25.0, 'mystery'], [30.1, 'cel'], [36.6, 'mystery'], [48.3, 'cel'], [60.4, 'up'], [DURV - 4.4, 'end']];
const COVER = { t: 5.8, title: ['«Ты плохая', 'мать»'], sub: 'чей это голос в 2 часа ночи?', crop: [110, 640, 800, 800] };
