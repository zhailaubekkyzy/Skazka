// ===== Рилс №9 «Вас буллили в школе?» — голос Томирис 25.12.2026 (91,8 с → 70,0 с: паузы короче, темп ×1,2 — _engine/cut.py) =====
// Хук-вопрос маме → «я болею» 36,6 → «всё нормально» → изгой → Дан Ольвеус: дети скрывают, допрашивать бессмысленно → сказка: мальчик и старый ворон
// → «слова говорят про того, кто кричит» → понять, ответить спокойно, друг, учитель → «это смело» → книга с игрушкой / с ним самим → CTA → финал.
brandTheme();
const HERO = { name: 'Ерасыл', gender: 'boy' };
const SPEED = { hide: 1e9, hint: false };
const ASSETS = [['psy', 'media/psy.jpg'], ['logo', 'img/logo.jpg'], ['artA', 'img/art-toy.jpg'], ['artB', 'img/art-boy.jpg'], ['pageA', 'img/page-toy.jpg'], ['pageB', 'img/page-boy.jpg']];
const VEND = 70.0, DURV = 75.4, DUR = DURV, WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);
const FLIP0 = 30.25, FLIP1 = 30.85, CAM_SHEET2_START = { x: 540, y: 670, z: 1.04, r: 0, sheet: 2 };
const CTA0 = 61.15, FIN0 = 69.9;

const SUBT_V = (() => {
  const L = [
    [0, 'Вас *буллили* в школе?'], [1.41, 'А *вашего* *ребёнка?*'], [2.41, 'Потому что в очередной раз'], [3.49, 'он настойчиво *не* *хочет*'], [4.79, 'идти в школу.'],
    [5.69, 'Говорит, что *болеет,*'], [6.78, 'но вы чувствуете,'], [7.48, 'что это *отговорки.*'], [9.19, 'Спрашиваете,'], [9.83, 'но он *врёт,*'], [10.41, 'потому что *боится,*'], [11.26, 'что вы пойдёте разбираться'], [12.53, 'в школу'], [13.13, 'и станет *только* *хуже.*'],
    [14.75, 'А *как* *помочь*'], [15.67, 'по-другому,'], [16.59, 'вы не знаете,'], [17.26, 'пока ваш ребёнок'], [18.16, 'чувствует себя *изгоем.*'],
    [19.39, 'Норвежский психолог'], [20.48, '*Дан* *Ольвеус*'], [21.44, '*десятки* *лет* изучал'], [23.0, 'травлю в школе,'], [23.95, 'и везде один и тот же *паттерн:*'], [25.87, 'дети *скрывают* буллинг'], [27.63, 'над ними,'], [28.31, 'поэтому *допрашивать*'], [29.48, '*бессмысленно.*'],
    [30.4, 'Лучше расскажите *историю.*'], [32.08, 'Например,'], [32.68, 'про *мальчика,*'], [33.23, 'которого буллят'], [34.09, 'одноклассники.'], [34.98, 'И в один день он встречает'], [36.13, '*старого* *ворона,*'], [37.04, 'и тот рассказывает:'],
    [38.12, '«Слова, которые *кричат*'], [39.62, 'тебе вслед,'], [40.38, '*не* говорят *о* *тебе,*'], [41.64, 'а говорят про *кричащего*».'],
    [43.23, 'Мальчик учится понимать,'], [44.83, '*зачем* дети так поступают,'], [46.38, 'отвечать *спокойно,*'], [47.9, 'находить *друга*'], [49.05, 'и рассказывать всё *учителю.*'],
    [50.96, 'Потому что рассказывать'], [52.23, 'взрослому *не* *стыдно,*'], [53.5, 'это *смело.*'],
    [54.63, 'А на примере истории-сказки'], [56.18, 'с его *игрушкой*'], [57.03, 'или *с* *ним* *самим*'], [58.03, 'он сможет перенести опыт'], [59.35, 'на себя'], [59.92, 'намного *легче.*'],
    [61.18, 'Напишите *ИСТОРИЯ* —'], [62.03, 'я пришлю промокод.'], [62.9, 'С ним вы уже сейчас *бесплатно*'], [64.32, 'создадите такие сказки,'], [65.83, 'где герой — *ваш* *ребёнок.*'], [67.07, '*Перешлите* подруге,'], [68.12, 'у которой ребёнок'], [68.92, 'тоже не хочет в школу.'], [69.98, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : VEND, L[i][1]]);
  return out;
})();

const C = oy => oy + 670;
const CAM = (() => {
  const go = (t, oy, z = 1) => ({ t: t + .4, x: 540, y: C(oy), z, dip: .22 });
  const K = [
    { t: 0, x: 540, y: 600, z: 1.14, sheet: 1 }, { t: 1.4, x: 540, y: 670, z: 1.0 }, { t: 5.5, x: 540, y: 680, z: 1.03 },
    go(5.5, 1700), { t: 9.05, x: 540, y: C(1700), z: 1.05 }, go(9.05, 3400), { t: 14.55, x: 540, y: C(3400), z: 1.04 },
    go(14.55, 5100), { t: 19.2, x: 540, y: C(5100), z: 1.05 }, go(19.2, 6800), { t: 30.25, x: 540, y: C(6800), z: 1.05 },
    { t: 30.85, x: 540, y: 670, z: 1.04, sheet: 2 }, { t: 36.9, x: 540, y: 680, z: 1.0 },
    go(36.9, 1700), { t: 43.0, x: 540, y: C(1700), z: 1.04 }, go(43.0, 3400), { t: 50.75, x: 540, y: C(3400), z: 1.03 },
    go(50.75, 5100), { t: 54.4, x: 540, y: C(5100), z: 1.05 }, go(54.4, 6800), { t: 60.95, x: 540, y: C(6800), z: 1.03 },
    { t: 61.35, x: 540, y: 8500 + 720, z: .95, dip: .2 }, { t: 69.85, x: 540, y: 8500 + 720, z: .97 },
    { t: 70.3, x: 510, y: 10200 + 620, z: 1, dip: .2 }, { t: DUR, x: 510, y: 10200 + 620, z: 1.05, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();
const SFX = []; const sfx = (t, type, v = 1) => SFX.push([t, type, v]);
const LINKS = [[1, 1700, 5.5], [1, 3400, 9.05], [1, 5100, 14.55], [1, 6800, 19.2], [2, 1700, 36.9], [2, 3400, 43.0], [2, 5100, 50.75], [2, 6800, 54.4], [2, 8500, 60.95], [2, 10200, 69.85]]
  .map(([sh, oy, tt], i) => ({ sheet: sh, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C ${i % 2 ? 440 : 640} ${oy - 300} ${i % 2 ? 640 : 440} ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .45), { col: GOLD, w: 6, head: true }) }));

// ---------- помощники ----------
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
// обидное слово на красной бумажке
function tag(c, x, y, s, k, rot = 0, o = {}) { if (k.k <= 0) return; at(c, x, y, k, cc => { const O = { size: o.size || 54, col: '#fff', hand: false }, w2 = measure(cc, s, O) / 2 + 24, h = O.size * .8; if (!DRY) { cc.fillStyle = o.col || '#C9374F'; cc.beginPath(); cc.roundRect(-w2, -h, w2 * 2, h * 1.6, 16); cc.fill(); } write(cc, s, 0, O.size * .26, 1, O); }, rot); }
const kid = (c, x, y, s, p, o = {}) => drawKid(c, x, y, s, Object.assign({ pose: 'stand', p }, o));
// школа: x,y — середина низа
function school(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const B = 'M -190 0 L -190 -190 L 190 -190 L 190 0 Z', R = 'M -80 -190 L 0 -270 L 80 -190 Z', D = 'M -32 0 L -32 -84 L 32 -84 L 32 0 Z';
  flat(c, B, '#fbf6ea'); fill(c, B, clamp(p * 2 - .8), { col: '#FFD58A', gap: 13, hand: false }); fill(c, R, clamp(p * 2 - 1), { col: COR, gap: 10, hand: false }); stroke(c, B + ' ' + R, clamp(p * 1.7), { w: 6 });
  let w = ''; for (const X of [-150, -90, 50, 110]) for (const Y of [-160, -80]) w += `M ${X} ${Y} h 42 v 46 h -42 Z `; if (p > .6) flat(c, w, '#BFE3F7'); stroke(c, w, clamp(p * 2 - .8), { w: 4, hand: false }); if (p > .6) flat(c, D, '#8a5a2b'); stroke(c, D, clamp(p * 2 - 1), { w: 5, hand: false }); stroke(c, `M 0 -270 L 0 -334 Q 34 ${-340 + Math.sin(T * 5) * 6} 62 -322 L 60 -290 Q 30 -304 0 -296`, clamp(p * 2 - 1), { w: 5, col: VIO, hand: false }); c.restore();
}
// старый ворон, смотрит влево (dir = -1 — вправо); x,y — грудь
const RB = 'M 44 -62 C 96 -34 122 44 98 130 C 84 182 40 200 0 190 C -52 176 -70 108 -58 40 C -52 2 -62 -18 -54 -62 C -44 -116 24 -116 44 -62 Z', RT = 'M 66 160 L 128 268 L 92 272 L 74 258 L 58 270 L 24 188 Z', RW = 'M 34 8 C 100 22 114 100 66 168 C 26 136 8 66 34 8 Z';
function raven(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y + Math.sin(T * 2.4) * 3); c.scale(s * (o.dir || 1), s); if (o.rot) c.rotate(o.rot);
  const op = o.talk ? 11 * Math.abs(Math.sin(T * 10)) : 0, BK = `M -50 -86 C -104 -88 -146 -66 -154 -36 C -122 -48 -84 -50 -50 -52 Z`, BL = `M -50 -52 C -84 -48 -112 ${-46 + op} -128 ${-36 + op} C -98 ${-24 + op} -70 -28 -50 -34 Z`, on = clamp(p * 2 - .9);
  if (on > 0 && !DRY) { c.save(); c.globalAlpha *= on; flat(c, RT, '#46426a'); flat(c, RB, '#5b567f'); flat(c, RW, '#46426a'); flat(c, BL, '#D98B2B'); flat(c, BK, '#F2A93B'); c.restore(); }
  fill(c, RB, clamp(p * 2 - 1), { col: '#4b4670', gap: 10, hand: false }); stroke(c, RT, clamp(p * 2 - .5), { w: 5 }); stroke(c, RB, clamp(p * 1.7), { w: 6 }); stroke(c, RW, clamp(p * 2 - .6), { w: 5 }); stroke(c, 'M 48 50 C 70 80 74 110 66 140 M 34 60 C 48 92 52 118 48 138', on, { w: 3.5, hand: false, col: '#cfcbe6' });
  stroke(c, BK + ' ' + BL, clamp(p * 2 - .7), { w: 5 }); stroke(c, 'M -6 190 L -10 222 M -10 222 l -20 8 M -10 222 l 4 12 M 34 190 L 36 222 M 36 222 l -18 10 M 36 222 l 14 10', on, { w: 5, hand: false });
  if (p > .9 && !DRY) { eye(c, -16, -72, 15, 16, 8, o.look || [-.6, .2], blinkAt(T, 9)); c.strokeStyle = GOLD; c.lineWidth = 4.5; c.beginPath(); c.arc(-16, -72, 23, 0, 7); c.moveTo(8, -74); c.lineTo(46, -62); c.stroke();
    c.strokeStyle = '#efeef6'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(-40, -106); c.quadraticCurveTo(-18, -118, 4, -104); c.stroke(); c.lineWidth = 5; c.beginPath(); for (const [a, b] of [[-54, 0], [-42, 10], [-30, 4]]) { c.moveTo(a, -22 + b * .3); c.lineTo(a - 4, 16 + b); } c.stroke(); }
  c.restore();
}
const branch = (c, x0, y, x1, p) => { stroke(c, `M ${x1} ${y - 30} C ${lerp(x1, x0, .3)} ${y + 14} ${lerp(x1, x0, .7)} ${y - 10} ${x0} ${y + 6}`, p, { w: 16, col: '#8a5a2b' }); if (p >= 1) for (const [k, d] of [[.12, -1], [.9, -1], [.8, 1]]) { const X = lerp(x0, x1, k); const L = `M ${X} ${y} q ${-24} ${d * 20} ${-6} ${d * 48} q 26 ${-d * 18} 6 ${-d * 48} Z`; flat(c, L, '#E9B949'); stroke(c, L, 1, { w: 3.5, hand: false }); } };

// ===== 1. Вас буллили в школе? =====
function S1(c) {
  const t = T;
  write(c, 'ВАС', 160, 340, A(0, .2), { size: 120 }); write(c, 'БУЛЛИЛИ', 590, 340, A(.15, .6), { size: 138, col: RED }); write(c, 'В ШКОЛЕ?', 480, 475, A(.6, 1.15), { size: 142, col: VIO }); hilite(c, 220, 740, 492, 44, A(1.1, 1.35));
  drawMom(c, 250, 700, 1.1, { p: A(.02, .9), mood: t > 1.4 ? 'worry' : 'tired', look: t > 1.6 ? [.9, .3] : [-.1, -.8] });
  // её собственные «обзывалки» из прошлого
  if (t < 3.4) { tag(c, 120, 600, '«фу!»', popK(.35), -.12, { size: 50 }); tag(c, 420, 620, '«уйди!»', popK(.65), .08, { size: 50 }); tag(c, 420, 930, '«ха-ха»', popK(.95), -.06, { size: 50 }); }
  if (t > 1.35) { backpackBehind(c, 690, 800, 1.12, A(1.5, 1.8)); kid(c, 690, 800, 1.12, A(1.35, 2.1), { mood: 'sad', look: [-.5, .6], rot: t > 3.7 && t < 5 ? Math.sin(t * 18) * .025 : 0 }); kidExtras(c, 690, 800, 1.12, { backpack: true, p: A(1.9, 2.2) }); }
  if (t > 1.41 && t < 3.3) { arrow(c, 'M 380 800 C 440 740 540 740 590 790', A(1.45, 1.8), { col: GOLD, w: 9 }); }
  if (t > 3.6) bubble(c, 520, 610, 400, 130, 650, 745, 3.6, cc => write(cc, 'НЕ ПОЙДУ!', 0, 22, A(3.65, 4.4), { size: 80, col: RED }));
  if (t > 4.7) at(c, 430, 1130, popK(4.7), cc => school(cc, 0, 60, .62, A(4.7, 5.2)));
}
sfx(0, 'dun', .8); sfx(.35, 'stamp', .5); sfx(.65, 'stamp', .5); sfx(.95, 'giggle', .5); sfx(1.4, 'pop'); sfx(1.5, 'swish'); sfx(3.6, 'pop'); sfx(4.7, 'thump', .7);

// ===== 2. «Я болею» — 36,6 =====
function S2(c) {
  const t = T;
  write(c, '«я болею…»', 480, 345, A(5.75, 6.6), { size: 118, col: VIO });
  // мальчик под одеялом
  const x = 300, y = 720; stroke(c, `M ${x - 220} ${y + 300} L ${x - 220} ${y - 90} Q ${x} ${y - 170} ${x + 220} ${y - 90} L ${x + 220} ${y + 300}`, A(5.6, 6.0), { w: 8, col: '#8a5a2b' });
  drawKid(c, x, y, 1.35, { p: A(5.7, 6.4), mood: 'sad', look: t > 7 ? [Math.sin(t * 3) > 0 ? .9 : -.3, .1] : [.5, -.2] });
  const B = `M ${x - 216} ${y + 110} Q ${x - 100} ${y + 70} ${x} ${y + 92} Q ${x + 120} ${y + 112} ${x + 216} ${y + 84} L ${x + 216} ${y + 330} L ${x - 216} ${y + 330} Z`; if (t > 5.9) { flat(c, B, '#fbf6ea'); fill(c, B, A(6.0, 6.5), { col: BLU, gap: 13 }); stroke(c, B, A(5.9, 6.2), { w: 6 }); }
  // градусник: 36,6
  if (t > 6.3) at(c, 700, 600, popK(6.3), cc => { const D = 'M -160 -34 L 90 -34 Q 104 -14 150 -10 L 150 10 Q 104 14 90 34 L -160 34 Q -184 0 -160 -34 Z'; flat(cc, D, '#fffdf7'); stroke(cc, D, 1, { w: 6, hand: false }); if (!DRY) { cc.fillStyle = '#DDF3DC'; cc.fillRect(-140, -24, 150, 48); } write(cc, t > 7.0 ? '36,6' : '3…', -65, 18, 1, { size: 54, hand: false, col: GRN }); }, -.12);
  drawMom(c, 730, 780, .95, { p: A(6.8, 7.4), mood: 'worry', look: [-.9, -.1] });
  if (t > 7.85) at(c, 480, 1175, popK(7.85), cc => { write(cc, 'ОТГОВОРКИ?', 0, 34, 1, { size: 128, col: RED, hand: false, stroke: '#F7F1E4', strokeW: 16 }); }, -.03);
  if (t > 8.2) for (let i = 0; i < 3; i++) at(c, 640 + i * 90, 475 + (i % 2) * 26, popK(8.2 + i * .14), cc => write(cc, '?', 0, 0, 1, { size: 90, col: GOLD, hand: false }), Math.sin(t * 4 + i) * .15);
}
sfx(5.55, 'whoosh', .7); sfx(6.3, 'pop'); sfx(7.0, 'tick'); sfx(7.85, 'stamp', .8); sfx(8.2, 'pop', .6);

// ===== 3. «Всё нормально» — врёт, потому что боится =====
function S3(c) {
  const t = T;
  drawMom(c, 200, 750, .92, { p: A(9.1, 9.6), mood: 'worry', look: [.9, .1] }); kid(c, 700, 800, 1.0, A(9.3, 9.9), { mood: t > 10.7 ? 'scared' : 'sad', look: t > 10.7 ? [0, -.8] : [.8, .6], rot: t > 10.8 ? Math.sin(t * 22) * .012 : 0 });
  if (t < 11.2) { bubble(c, 290, 440, 440, 140, 220, 640, 9.2, cc => write(cc, 'что случилось?', 0, 18, A(9.2, 9.75), { size: 68 })); if (t > 9.95) bubble(c, 660, 620, 430, 130, 690, 725, 9.95, cc => write(cc, 'всё нормально', 0, 18, A(9.95, 10.4), { size: 66, col: VIO }), { edge: VIO }); if (t > 10.35) tag(c, 480, 800, 'ВРЁТ', popK(10.35), -.12, { size: 84 }); }
  // чего он боится
  if (t >= 11.2) {
    const q = popK(11.2, .5); at(c, 500, 425, q, cc => { thought(cc, 0, 0, 780, 330, A(11.2, 11.8), { draw: d => { school(d, 150, 118, .62, 1); const w = ease(A(11.7, 12.9)); drawMom(d, lerp(-290, -80, w), -20, .42, { mood: 'neutral', look: [.8, 0], rot: Math.sin(t * 14) * .05 * (w < 1 ? 1 : 0) }); if (t > 12.6) write(d, 'БУМ!', -170, -70, 1, { size: 56, col: RED, hand: false }); } }); });
    for (let i = 0; i < 3; i++) if (t > 11.5 && !DRY) { const r = 22 - i * 5; stroke(c, ellipsePath(600 + i * 34, 640 + i * 34, r, r, 1, 0, i), 1, { w: 4, hand: false }); }
  }
  if (t > 13.7) { at(c, 470, 1155, popK(13.7), cc => write(cc, 'ТОЛЬКО ХУЖЕ', 0, 36, 1, { size: 128, col: RED, hand: false, stroke: '#F7F1E4', strokeW: 16 }), -.03); }
}
sfx(9.05, 'whoosh', .6); sfx(9.2, 'pop'); sfx(9.95, 'pop'); sfx(10.35, 'stamp'); sfx(10.8, 'heartbeat'); sfx(11.2, 'creep', .7); sfx(12.6, 'thump'); sfx(13.7, 'dun', .8);

// ===== 4. Изгой =====
function S4(c) {
  const t = T;
  write(c, 'как помочь', 400, 330, A(14.75, 15.5), { size: 112, col: VIO }); write(c, 'по-другому?', 520, 445, A(15.6, 16.2), { size: 112, col: VIO });
  if (t < 17.5) { drawMom(c, 480, 720, 1.15, { p: A(14.6, 15.2), mood: 'tired', look: [Math.sin(t * 3) * .8, -.6], alpha: 1 - A(17.15, 17.5) }); for (let i = 0; i < 6; i++) { const k = popK(15.3 + i * .22); if (k.k > 0) at(c, 480 + Math.cos(i * 1.05 + 3.4) * 330, 800 + Math.sin(i * 1.05 + 3.4) * 250, { s: k.s, a: k.a * (1 - A(17.1, 17.4)), k: k.k }, cc => write(cc, '?', 0, 30, 1, { size: 130, col: i % 2 ? GOLD : RED, hand: false }), Math.sin(t * 3 + i) * .2); } }
  else {
    const sp = ease(A(18.2, 19.0)); // класс отодвигается, он один
    [[0, GRN, '#3a2a20', 0], [150, '#F2A93B', '#7a4a26', 40], [280, BLU, '#2a2230', -6]].forEach(([dx, col, hair, dy], i) => { kid(c, 520 + dx + sp * 60, 820 + dy, .82, A(17.3 + i * .12, 17.9 + i * .12), { col, hair, seed: 3 + i, mood: 'happy', look: [.8, 0] }); });
    kid(c, 215, 870, .95, A(17.3, 17.9), { mood: 'sad', look: [.3, .7] });
    circleAround(c, 215, 940, 145, 250, A(18.5, 19.0), { col: RED, w: 9 }); dotted(c, 'M 410 620 C 380 780 440 940 400 1120', A(18.2, 18.7), { col: '#8d8796', w: 8 });
    if (t > 18.75) at(c, 225, 590, popK(18.75), cc => write(cc, 'ИЗГОЙ', 0, 30, 1, { size: 108, col: RED, hand: false }), -.05);
    if (t > 17.6) { const D = 'M -90 20 C -120 -20 -80 -60 -40 -44 C -20 -84 50 -76 56 -36 C 104 -44 116 20 76 26 Z'; if (t < 18.7) at(c, 215, 670, popK(17.6), cc => { flat(cc, D, '#d6d3e4'); stroke(cc, D, 1, { w: 5, hand: false }); for (let i = 0; i < 4; i++) { const q = (t * 1.6 + i * .27) % 1; stroke(cc, `M ${-60 + i * 40} ${36 + q * 50} l -6 20`, 1, { w: 5, col: BLU, hand: false }); } }); }
  }
}
sfx(14.55, 'whoosh', .6); sfx(15.3, 'pop', .6); sfx(15.75, 'pop', .6); sfx(16.2, 'pop', .6); sfx(17.3, 'swish'); sfx(18.2, 'shrink', .7); sfx(18.75, 'stamp', .8);

// ===== 5. Дан Ольвеус: дети скрывают =====
function S5(c) {
  const t = T;
  photo(c, IMG.psy, 255, 500, 340, 340, -.035, A(19.3, 19.75), { border: 15, tape: true });
  write(c, 'Дан Ольвеус', 660, 390, A(20.3, 21.1), { size: 86, col: VIO }); write(c, 'психолог, Норвегия', 660, 450, A(20.95, 21.4), { font: 'note', size: 36 });
  if (t > 21.44) at(c, 672, 565, popK(21.44), cc => write(cc, 'десятки лет', 0, 24, 1, { size: 92, col: COR, hand: false }), -.03);
  write(c, 'изучал травлю в школе', 660, 665, A(22.5, 23.5), { font: 'note', size: 34 });
  if (t < 28.35) {
    const n = 4; for (let i = 0; i < n; i++) { const x = 150 + i * 215, k = 23.95 + i * .28; kid(c, x, 890, .74, A(k, k + .4), { mood: 'cautious', look: [i % 2 ? .7 : -.7, .2], col: [VIO2, GRN, '#F2A93B', BLU][i], hair: ['', '#7a4a26', '#3a2a20', '#2a2230'][i] || HAIR, seed: i + 2 });
      if (i === 1 || i === 3) kidExtras(c, x, 890, .74, { girl: true, p: A(k + .2, k + .5) });
      if (t > 26.2 + i * .12) at(c, x, 910, popK(26.2 + i * .12), cc => { if (!DRY) { cc.fillStyle = '#FFF1BF'; cc.strokeStyle = INK; cc.lineWidth = 3.5; cc.beginPath(); cc.roundRect(-32, -13, 64, 27, 6); cc.fill(); cc.stroke(); } stroke(cc, 'M -12 -7 L 12 9 M 12 -7 L -12 9', 1, { w: 4, col: RED, hand: false }); }, (i % 2 ? .08 : -.08)); }
    write(c, 'один и тот же паттерн', 480, 1160, A(24.35, 25.6), { size: 72, col: VIO, alpha: 1 - A(25.95, 26.1) }); if (t > 26.13) { if (!DRY) { c.fillStyle = '#F7F1E4'; c.fillRect(150, 1088, 660, 100); } at(c, 480, 1150, popK(26.13), cc => write(cc, 'СКРЫВАЮТ', 0, 36, 1, { size: 140, col: RED, hand: false })); }
  } else {
    // допрос: лампа и мальчик
    const k = popK(28.4); at(c, 0, 0, { s: 1, a: k.a, k: k.k }, cc => { if (!DRY) { const g = cc.createLinearGradient(300, 780, 640, 960); g.addColorStop(0, 'rgba(255,214,90,.75)'); g.addColorStop(1, 'rgba(255,214,90,.05)'); cc.fillStyle = g; cc.beginPath(); cc.moveTo(280, 800); cc.lineTo(780, 780); cc.lineTo(780, 1130); cc.closePath(); cc.fill(); }
      stroke(cc, 'M 150 1130 L 150 860 L 250 770 M 90 1130 L 210 1130', A(28.4, 28.7), { w: 9 }); const L = 'M 215 750 L 300 720 L 330 830 L 240 830 Z'; flat(cc, L, COR); stroke(cc, L, A(28.4, 28.7), { w: 6 }); });
    kid(c, 660, 880, .9, A(28.4, 28.8), { mood: 'scared', look: [-.9, -.1] }); [['«кто?»', 400, 800], ['«когда?»', 440, 900], ['«почему молчал?»', 370, 1010]].forEach(([s, x, y], i) => { const a = 28.7 + i * .2; if (t > a) at(c, x, y, popK(a), cc => write(cc, s, 0, 0, 1, { size: 60, col: INK, hand: false, stroke: '#fff3c4', strokeW: 10 }), -.05 + i * .04); });
    stroke(c, 'M 90 770 L 830 1130', A(29.4, 29.65), { w: 18, col: RED }); stroke(c, 'M 830 770 L 90 1130', A(29.65, 29.85), { w: 18, col: RED });
  }
}
sfx(19.2, 'whoosh', .6); sfx(19.3, 'tape'); sfx(21.44, 'stamp', .7); sfx(23.95, 'pop', .7); sfx(24.23, 'pop', .7); sfx(24.51, 'pop', .7); sfx(24.79, 'pop', .7); sfx(26.2, 'tape', .8); sfx(26.4, 'tape', .6); sfx(28.4, 'click'); sfx(28.7, 'dun', .5); sfx(29.4, 'scratch'); sfx(29.65, 'scratch'); sfx(FLIP0, 'crisp');

// ===== 6. Лучше расскажите историю =====
function S6(c) {
  const t = T, bye = A(34.9, 35.3);
  write(c, 'расскажите', 480, 325, A(30.7, 31.25), { size: 92 }); write(c, 'ИСТОРИЮ', 480, 455, A(31.25, 31.9), { size: 150, col: VIO }); hilite(c, 230, 730, 472, 46, A(31.9, 32.1));
  if (t > 31.3) for (let i = 0; i < 10; i++) sparkle(c, 480 + Math.cos(i * .63 + t * .5) * 380, 440 + Math.sin(i * .63 + t * .5) * 130, 13 + 6 * Math.sin(t * 5 + i), .9, i % 2 ? YEL : PINK);
  // мальчик идёт по дороге, в него летят слова
  stroke(c, 'M 60 1130 C 260 1100 520 1150 900 1118', A(32.0, 32.6), { w: 7, col: '#8a5a2b' });
  const wk = ease(A(34.98, 36.1)), x = lerp(300, 380, wk), st = wk > 0 && wk < 1 ? Math.sin(t * 13) * .04 : 0;
  backpackBehind(c, x, 850, 1.05, A(32.7, 33.0)); kid(c, x, 850, 1.05, A(32.5, 33.2), { mood: t > 36.2 ? 'neutral' : 'sad', look: t > 36 ? [.9, -.7] : [.2, .7], rot: st }); kidExtras(c, x, 850, 1.05, { backpack: true, p: A(33.0, 33.2) });
  if (t < 35.3) { [['«слабак!»', 33.3, 660, 650], ['«фу, это он»', 33.7, 660, 770], ['«ха-ха-ха»', 34.1, 660, 890], ['«уйди!»', 34.5, 660, 1010]].forEach(([s, a, X, Y], i) => { if (t < a) return; const q = eo(A(a, a + .35)), k = popK(a, .2); tag(c, lerp(960, X, q) + Math.sin(t * 20 + i) * 3, Y, s, { s: 1, a: k.a * (1 - bye), k: k.k }, -.06 + i * .04); }); }
  if (t > 35.2) { branch(c, 560, 955, 930, A(35.2, 35.7)); raven(c, 705, 730, 1.0, A(35.5, 36.5), {}); }
  if (t > 36.4) at(c, 700, 1070, popK(36.4), cc => write(cc, 'старый ворон', 0, 0, 1, { size: 70, col: VIO, hand: false, stroke: '#F7F1E4', strokeW: 12 }), -.03);
}
sfx(30.5, 'magic'); sfx(31.9, 'swish'); sfx(33.3, 'whoosh', .5); sfx(33.7, 'whoosh', .5); sfx(34.1, 'giggle', .5); sfx(34.5, 'whoosh', .5); sfx(35.5, 'flip', .7); sfx(36.4, 'chime', .8);

// ===== 7. Слова говорят про того, кто кричит =====
function S7(c) {
  const t = T, turn = ease(A(41.6, 42.3)), hit = t > 40.4;
  raven(c, 725, 500, .82, A(37.0, 37.5), { talk: t > 37.6 && t < 43 }); branch(c, 600, 688, 930, A(37.0, 37.3));
  if (t > 37.4) bubble(c, 310, 370, 490, 180, 588, 482, 37.4, cc => { write(cc, 'слова, которые', 0, -18, A(38.1, 38.9), { size: 68 }); write(cc, 'кричат тебе вслед…', 0, 54, A(38.9, 39.9), { size: 62, col: RED }); }, { edge: VIO });
  // кричащий справа, герой слева
  kid(c, 190, 880, .92, A(37.7, 38.4), { mood: t > 40.6 ? 'happy' : 'sad', look: t > 40.6 ? [.8, -.3] : [-.2, .7] });
  const sad = t > 42.4; kid(c, 740, 880, .92, A(38.2, 38.8), { col: '#F2A93B', hair: '#7a4a26', seed: 4, mood: sad ? 'sad' : 'blow', look: sad ? [0, .7] : [-.9, 0], rot: !sad && t > 38.8 ? Math.sin(t * 24) * .02 : 0 });
  // слова летят к герою, отскакивают от света и возвращаются
  if (t > 38.9) [['«слабак!»', 38.95, 800], ['«фу!»', 39.35, 905], ['«трус!»', 39.75, 1010]].forEach(([s, a, y], i) => { const q = eo(A(a, a + .5)), X = lerp(lerp(640, 400, q), 745, turn), Y = y + (turn > 0 ? lerp(0, [-90, 20, 100][i], turn) : 0); tag(c, X, Y, s, { s: 1 - turn * .22, a: popK(a, .2).a * (1 - A(42.5, 42.8)), k: 1 }, -.08 + i * .07 + turn * 6.28, { size: 56 }); });
  if (hit) { stroke(c, 'M 306 760 Q 350 930 306 1110', A(40.4, 40.7), { w: 11, col: GOLD, hand: false }); for (let i = 0; i < 6; i++) sparkle(c, 312 + Math.sin(i * 1.9) * 22, 770 + i * 64, 13 + 6 * Math.sin(t * 6 + i), .95); }
  if (hit) at(c, 275, 690, popK(40.5), cc => write(cc, 'НЕ О ТЕБЕ', 0, 20, 1, { size: 92, col: GRN, hand: false, stroke: '#F7F1E4', strokeW: 14 }), -.04);
  if (t > 42.2) at(c, 665, 1175, popK(42.2), cc => write(cc, 'о том, кто кричит', 0, 20, 1, { size: 84, col: RED, hand: false, stroke: '#F7F1E4', strokeW: 14 }), -.02);
  if (t > 42.45) at(c, 505, 830, popK(42.45), cc => { const o = { size: 56, col: VIO, hand: false }; write(cc, '«мне самому', 0, 0, 1, o); write(cc, 'плохо»', 0, 54, 1, o); }, -.03);
}
sfx(36.9, 'whoosh', .6); sfx(37.4, 'pop'); sfx(38.95, 'whoosh', .5); sfx(39.35, 'whoosh', .5); sfx(39.75, 'whoosh', .5); sfx(40.4, 'magic'); sfx(41.6, 'whoosh'); sfx(42.2, 'stamp', .8);

// ===== 8. Чему учится мальчик =====
function S8(c) {
  const t = T, st = [43.6, 46.38, 47.9, 49.1];
  const cell = (i, x, y, s, draw) => { if (t < st[i]) return; at(c, x, y, popK(st[i], .4), cc => { const D = 'M -190 -230 L 190 -234 L 194 170 L -192 174 Z'; if (!DRY) { cc.save(); cc.shadowColor = 'rgba(60,40,20,.22)'; cc.shadowBlur = 16; cc.shadowOffsetY = 8; cc.fillStyle = '#fffdf7'; cc.fill(new Path2D(D)); cc.restore(); } stroke(cc, D, 1, { w: 5, hand: false, col: [GOLD, VIO, COR, GRN][i] }); draw(cc); write(cc, s, 0, 148, 1, { size: 58, col: [INK, VIO, COR, '#2b8a4a'][i], hand: false }); }, (i % 2 ? .015 : -.015)); if (t > st[i] + .75) check(c, x + 160, y - 205, .9, A(st[i] + .75, st[i] + 1.0)); };
  cell(0, 270, 520, 'понять, зачем', cc => { kid(cc, -88, -40, .56, 1, { mood: 'neutral', look: [.9, 0] }); kid(cc, 92, -40, .56, 1, { col: '#F2A93B', hair: '#7a4a26', seed: 4, mood: 'sad', look: [-.3, .6] }); if (t > 44.8) { const k = popK(44.8); at(cc, 40, -150, k, d => write(d, 'а что у тебя?', -30, 0, 1, { size: 50, col: VIO, hand: false })); } });
  cell(1, 700, 520, 'ответить', cc => { kid(cc, -92, -48, .6, 1, { mood: 'neutral', look: [.7, -.1] }); at(cc, 62, -110, popK(46.6), d => { const B = 'M -112 -62 L 112 -62 L 112 52 L -50 52 L -104 84 L -90 52 L -112 52 Z'; flat(d, B, '#E3F1FF'); stroke(d, B, 1, { w: 4.5, hand: false }); write(d, '«Стоп.', 0, -14, 1, { size: 48, hand: false }); write(d, 'Мне неприятно»', 0, 30, 1, { size: 35, hand: false }); }); write(cc, 'спокойно', 84, 52, 1, { size: 50, col: GRN, hand: false }); });
  cell(2, 270, 960, 'найти друга', cc => { kid(cc, -72, -50, .62, 1, { mood: 'happy', look: [.6, 0] }); kid(cc, 76, -50, .62, 1, { col: GRN, hair: '#3a2a20', seed: 6, mood: 'happy', look: [-.6, 0] }); heart(cc, 2, -150, 30 + 3 * Math.sin(t * 7), 1, { hand: false }); });
  cell(3, 700, 960, 'сказать учителю', cc => { drawMom(cc, 86, -100, .56, { mood: 'neutral', look: [-.8, .3], col: BLU, hair: '#8a5a2b', seed: 2 }); if (!DRY) { cc.strokeStyle = INK; cc.lineWidth = 3.5; cc.beginPath(); cc.arc(77, -98, 11, 0, 7); cc.moveTo(106, -98); cc.arc(95, -98, 11, 0, 7); cc.stroke(); } kid(cc, -90, -44, .56, 1, { mood: 'neutral', look: [.8, -.6] }); });
}
sfx(43.0, 'whoosh', .6); sfx(43.6, 'paper'); sfx(44.35, 'tick'); sfx(44.8, 'pop', .6); sfx(46.38, 'paper'); sfx(47.13, 'tick'); sfx(47.9, 'paper'); sfx(48.65, 'tick'); sfx(49.1, 'paper'); sfx(49.85, 'tick');

// ===== 9. Не стыдно, это смело =====
function S9(c) {
  const t = T, br = t > 53.7;
  write(c, 'рассказать взрослому', 480, 330, A(51.0, 52.1), { size: 86, col: VIO }); write(c, 'СТЫДНО', 480, 470, A(52.2, 52.7), { size: 130, col: '#8d8796', alpha: 1 }); stroke(c, 'M 250 450 L 710 410', A(52.85, 53.1), { w: 15, col: RED });
  if (br) { const q = 1 + Math.sin(t * 5) * .02; // плащ героя
    const K = `M 440 800 C 330 860 250 980 ${220 + Math.sin(t * 5) * 14} 1140 L 740 ${1140} C 720 980 630 860 520 800 Z`; flat(c, K, '#fbf6ea'); fill(c, K, A(53.7, 53.95), { col: COR, gap: 11, hand: false }); stroke(c, K, A(53.7, 53.9), { w: 6, hand: false });
    for (let i = 0; i < 12; i++) sparkle(c, 480 + Math.cos(i * .52 + t * .7) * 370, 830 + Math.sin(i * .52 + t * .7) * 290, 17 + 8 * Math.sin(t * 5 + i), .95, i % 2 ? YEL : PINK); }
  if (br && !DRY) { c.save(); c.translate(480, 790); c.scale(1.35, 1.35); for (const d of [KID.torsoF, KID.legsF, KID.ears + ' Z', KID.headF, KID.hairF]) flat(c, d, '#fbf6ea'); c.restore(); }
  kid(c, 480, 790, 1.35, A(50.85, 51.7), { mood: br ? 'happy' : t > 52.9 ? 'neutral' : 'cautious', look: br ? [0, -.4] : [.5, .3] });
  if (br) at(c, 480, 965, popK(53.85), cc => star(cc, 0, 0, 40, 1, { hand: false, w: 5 }));
  if (br) at(c, 480, 610, popK(53.74), cc => write(cc, 'ЭТО СМЕЛО!', 0, 30, 1, { size: 150, col: COR, hand: false, stroke: '#F7F1E4', strokeW: 18 }), -.03);
}
sfx(50.75, 'whoosh', .6); sfx(52.85, 'scratch'); sfx(53.74, 'stamp'); sfx(53.85, 'chime'); sfx(54.0, 'sparkle');

// ===== 10. Книга с игрушкой или с ним самим =====
function S10(c) {
  const t = T, k = ease(A(54.7, 55.2)), op = ease(A(55.2, 55.75)), sw = ease(A(56.95, 57.4)), side = ease(A(58.05, 58.6));
  const x = lerp(480, 255, side), y = lerp(790, 700, side), w = lerp(580, 370, side), h = w * 1.435;
  write(c, side > .5 ? '' : sw > .5 ? 'с ним самим' : t > 56.15 ? 'с его игрушкой' : '', 480, 312, 1, { size: 88, col: sw > .5 ? VIO : COR, hand: false });
  if (!DRY) { openBook(c, x, y, w * Math.max(k, .01), h * Math.max(k, .01), -.02 + Math.sin(t * 1.5) * .006, k, op, sw > .5 ? IMG.pageB : IMG.pageA, IMG.artB); }
  if (sw > 0 && sw < 1 && !DRY) { c.save(); c.globalAlpha = Math.sin(sw * Math.PI) * .9; c.fillStyle = '#f8efdc'; c.fillRect(x - w / 2, y - h / 2, w, h); c.restore(); }
  if (side > .5) {
    const e = A(58.4, 59.6), lg = A(60.0, 60.6); write(c, 'опыт героя', 250, 380, A(58.4, 58.9), { size: 68, col: VIO }); write(c, 'станет его опытом', 665, 385, A(59.35, 59.9), { size: 56, col: COR });
    kid(c, 700, 740, 1.1, A(58.3, 58.9), { mood: t > 59.9 ? 'happy' : 'sad', look: t > 59.9 ? [0, -.4] : [-.8, .1] });
    dotted(c, 'M 440 640 C 500 560 570 600 620 830', e, { col: GOLD, w: 9, head: true, hand: false }); if (e > .1) for (let i = 0; i < 4; i++) { const q = (t * .9 + i / 4) % 1; sparkle(c, lerp(440, 640, q), 640 - Math.sin(q * Math.PI) * 60 + q * 180, 18, 1); }
    if (t > 59.5) at(c, 700, 860, popK(59.5), cc => heart(cc, 0, 0, 34 + 3 * Math.sin(t * 7), 1, { hand: false }));
    // камень с плеч улетает
    const ry = lerp(600, 580, ease(lg)); c.save(); c.globalAlpha *= 1 - A(60.45, 60.8); c.translate(700 + lg * 190, ry - lg * 40); c.rotate(lg * 1.2); const R = 'M -80 40 C -100 -20 -50 -66 0 -62 C 60 -64 100 -10 82 42 C 40 60 -40 60 -80 40 Z'; if (t > 58.5) { flat(c, R, '#bdb8cc'); stroke(c, R, A(58.5, 58.8), { w: 6, hand: false }); write(c, 'обида', 0, 16, A(58.7, 59.0), { size: 52, hand: false }); } c.restore();
    if (t > 60.3) at(c, 480, 1170, popK(60.3), cc => write(cc, 'ЛЕГЧЕ!', 0, 34, 1, { size: 130, col: GRN, hand: false, stroke: '#F7F1E4', strokeW: 16 }), -.03);
  }
}
sfx(54.4, 'whoosh', .6); sfx(54.7, 'magic'); sfx(55.2, 'flip'); sfx(56.95, 'flip'); sfx(58.05, 'paper'); sfx(59.5, 'chime'); sfx(60.0, 'whoosh', .7); sfx(60.3, 'sparkle');

// ===== 11. CTA =====
function S11(c) {
  const t = T, k = ease(A(65.1, 65.5)) * (1 - ease(A(66.75, 67.1))), op = ease(A(65.3, 65.75)) * (1 - ease(A(66.5, 66.85)));
  if (DRY && t > 65.15 && t < 66.9) return;
  ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', gender: 'boy', cover: 'artB', slow: .45, share: ' ' });
  if (k > 0 && !DRY) {
    c.save(); c.globalAlpha *= .88 * k; const vg = c.createLinearGradient(0, 130, 0, 1420), P = 'rgba(241,234,221,'; vg.addColorStop(0, P + '0)'); vg.addColorStop(.13, P + '1)'); vg.addColorStop(.88, P + '1)'); vg.addColorStop(1, P + '0)'); c.fillStyle = vg; c.fillRect(-300, 130, 1700, 1290); c.restore();
    openBook(c, lerp(306, 480, k), lerp(874, 800, k), lerp(356, 640, k), lerp(368, 918, k), -.06 + .07 * k + Math.sin(t * 1.6) * .006 * k, k, op, IMG.pageB, IMG.artB);
  }
}
sfx(65.1, 'magic'); sfx(65.3, 'flip'); sfx(65.9, 'sparkle'); sfx(66.5, 'flip', .8);
ctaSfx(CTA0, { slow: .45, share: true });
function S12(c) { followEnding(c, FIN0, { logo: IMG.logo, share: 'перешлите подруге' }); }
followSfx(FIN0);
const SCN = [[1, 0, S1, 0], [1, 1700, S2, 5.5], [1, 3400, S3, 9.05], [1, 5100, S4, 14.55], [1, 6800, S5, 19.2], [2, 0, S6, 30.2], [2, 1700, S7, 36.9], [2, 3400, S8, 43.0], [2, 5100, S9, 50.75], [2, 6800, S10, 54.4], [2, 8500, S11, 60.95], [2, 10200, S12, 69.85]]
  .map(([sheet, oy, fn, t0]) => ({ sheet, ox: 0, oy, t0, fn }));
const TRACK = { hints: [[1.6, 6.3, 'досмотрите — и галочка загорится'], [24.0, 28.2, 'дальше: что делать вместо допроса'], [32.6, 36.8, 'дальше: что ответил ворон']], done: 'досмотрели — теперь вы знаете как!' };
sfx(VEND - .05, 'chime', 1.3); sfx(VEND + .05, 'magic', 1.2); sfx(VEND + .3, 'sparkle', 1.2);
const PUNCH = [];
const MUSIC = [[0, 'mystery'], [19.3, 'pluck'], [30.7, 'cel'], [33.2, 'mystery'], [36.2, 'cel'], [43.2, 'play'], [54.6, 'cel'], [61.1, 'up'], [DURV - 4.4, 'end']];
const COVER = { t: 3.25, title: ['Вас буллили', 'в школе?'], sub: 'а вашего ребёнка?', crop: [20, 662, 780, 780] };
