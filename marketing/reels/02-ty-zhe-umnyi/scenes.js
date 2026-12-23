// ===== Рилс №2 «Ты же умный!» — время везде по голосу Томирис (2:33) =====
const ASSETS = [['dweck', 'media/dweck-face.jpg'], ['kid', '../_engine/img/bb-cover-b.jpg'],
  ['c3', 'img/c3.jpg'], ['brc', 'img/br-c.jpg'], ['br1', 'img/br-1.jpg'], ['br2', 'img/br-2.jpg'],
  ['st1', 'img/anime.jpg'], ['st2', 'img/cartoon3d.jpg'], ['st3', 'img/watercolor.jpg']];

const DURV = 156.6;
const DUR = DURV;
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

const FLIP0 = 65.85, FLIP1 = 66.5;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1, r: 0, sheet: 2 };
const SPEED = true; // значок «×2» справа вверху

// ---------- субтитры ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'Самая *добрая* фраза мамы'], [2.86, 'делает ребёнка *трусливее.*'], [4.7, null],
    [5.18, 'Представьте картину:'], [6.36, 'ребёнок делает домашку,'], [8.14, 'не понимает тему,'], [9.88, 'рвёт тетрадь'],
    [11.34, 'и со слезами говорит:'], [12.98, '«Я *тупой».*'], [14.2, null],
    [14.46, 'А мы ему: «Сыночек, ты что?'], [16.74, 'Ты же у нас *умный!»*'], [18.2, null],
    [18.5, 'Профессор Стэнфорда'], [19.54, '*Кэрол* *Дуэк*'], [20.26, 'проверила эту фразу'], [21.7, 'на *сотнях* школьников.'], [23.3, null],
    [23.5, 'Все решали одно и то же задание.'], [26.2, null],
    [26.46, 'Одних потом хвалили:'], [27.88, '«Ты *умный».*'], [28.66, 'Других:'], [30.1, '«Ты *старался».*'], [31.2, null],
    [31.38, 'Потом детям дали выбрать'], [32.56, 'следующее задание.'], [33.9, null],
    [34.04, 'Те, кого хвалили за ум,'], [36.4, 'чаще брали *лёгкое.*'], [38.1, null],
    [38.42, 'Им было страшно'], [39.38, 'потерять звание умного.'], [41.4, null],
    [41.7, 'А тех, кого хвалили за старание,'], [44.66, 'за сам процесс,'], [46.14, 'тянуло к *трудным.*'], [47.9, null],
    [48.1, 'Получается, «ты умный» учит:'], [50.72, 'одна *ошибка*'], [52.36, 'докажет обратное,'], [53.44, 'и безопаснее'], [55.3, 'вообще *не* *пробовать.*'],
    [56.66, 'Но в девять вечера,'], [58.4, 'когда ребёнок в слезах,'], [60.0, null],
    [61.0, 'лекция про старание'], [62.42, 'тоже не сработает.'], [64.1, null], [64.26, 'Сработает *история.*'], [66.2, null],
    [66.5, 'Герой идёт, допустим,'], [68.8, 'за *кристаллом*'], [70.52, 'и три раза падает с моста.'], [72.5, null],
    [72.64, 'Наставник говорит ему:'], [74.5, '«Ошибка показывает *дорогу».*'], [76.7, null],
    [76.9, 'А в конце — фраза,'], [78.44, 'которую он унесёт в школу:'], [80.7, null],
    [81.02, '«Я *ещё* не умею,'], [82.66, 'но я *учусь».*'], [83.7, null],
    [83.78, 'А теперь самое интересное.'], [85.54, 'Покажу, как сделать,'], [87.0, 'чтобы по этому мосту'], [88.42, 'шёл *ваш* *ребёнок.*'], [90.2, null],
    [90.48, 'Пишете имя, возраст'], [92.12, 'и что происходит:'], [93.92, 'плачет над домашкой,'], [95.86, 'боится ошибок,'],
    [97.4, 'не поднимает руку на уроке'], [99.28, 'и так далее.'], [100.22, 'У каждого своё.'], [101.3, null],
    [101.5, 'Загружаете фото,'], [103.02, 'выбираете стиль:'], [104.48, 'аниме, 3D-мультфильм'], [106.3, 'или акварель.'], [107.5, null],
    [107.72, 'И получаете книжку,'], [110.06, 'где ваш ребёнок сам *падает,*'], [112.98, 'пробует *снова*'], [113.96, 'и доходит до *кристалла.*'], [116.3, null],
    [116.6, 'Текст написан под его возраст,'], [119.26, 'так что он может прочитать его *сам*'], [121.3, 'и заодно потренировать чтение.'], [123.3, null],
    [123.54, 'А фразу «Я ещё не умею,'], [126.08, 'но я учусь»'], [127.38, 'он услышит от героя'], [128.76, 'с его *именем*'], [130.42, 'или от имени его игрушки.'], [133.0, null],
    [133.22, 'Вместо очередной'], [134.38, 'лекции от мамы.'], [135.5, null],
    [135.58, 'Напишите *ИСТОРИЯ* —'], [137.28, 'и я пришлю промокод.'], [139.12, 'С ним вы уже сейчас *бесплатно*'],
    [140.56, 'создадите первые страницы сказки,'], [142.98, 'где герой — ваш ребёнок.'], [144.9, null],
    [145.18, 'А всю книжку получите'], [146.44, 'со скидкой *20%.*'], [148.2, null],
    [148.52, 'Перешлите той,'], [149.74, 'кто тоже сидит с ребёнком'], [151.5, 'над домашкой.'], [153.2, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 400, z: 1.3, sheet: 1 }, { t: 1.8, x: 540, y: 420, z: 1.25 }, { t: 2.8, x: 540, y: 720, z: 1.0 }, { t: 4.9, x: 540, y: 730, z: 1.04, e: sine },
    { t: 5.9, x: 540, y: 2490, z: 1, dip: .3 }, { t: 17.9, x: 540, y: 2500, z: 1.04, e: sine },
    { t: 18.9, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 25.9, x: 1740, y: 2500, z: 1.03, e: sine },
    { t: 26.7, x: 1740, y: 4190, z: 1, dip: .3 }, { t: 47.6, x: 1740, y: 4200, z: 1.03, e: sine },
    { t: 48.5, x: 540, y: 4190, z: 1, dip: .3 }, { t: 56.3, x: 540, y: 4200, z: 1.03, e: sine },
    { t: 57.2, x: 540, y: 5890, z: 1, dip: .3 }, { t: 65.85, x: 540, y: 5895, z: 1.03, e: sine },
    { t: 66.5, x: 540, y: 790, z: 1, sheet: 2 }, { t: 67.6, x: 540, y: 820, z: 1.0 }, { t: 80.6, x: 540, y: 820, z: 1.0 },
    { t: 81.4, x: 540, y: 760, z: 1.0 }, { t: 83.6, x: 540, y: 770, z: 1.04, e: sine },
    { t: 84.6, x: 540, y: 2490, z: 1, dip: .3 }, { t: 101.0, x: 540, y: 2500, z: 1.03, e: sine },
    { t: 101.9, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 116.2, x: 1740, y: 2500, z: 1.03, e: sine },
    { t: 117.1, x: 1740, y: 4190, z: 1, dip: .3 }, { t: 135.0, x: 1740, y: 4200, z: 1.03, e: sine },
    { t: 135.9, x: 540, y: 4190, z: .98, dip: .25 }, { t: 152, x: 540, y: 4190, z: .98 }, { t: DURV, x: 540, y: 4180, z: 1.03, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

const LINKS = [
  { sheet: 1, t0: 4.6, fn: c => dotted(c, 'M 540 1360 C 620 1500 460 1700 540 1900', A(4.6, 5.3), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 17.9, fn: c => dotted(c, 'M 960 2720 C 1050 2760 1150 2660 1290 2720', A(17.9, 18.5), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 25.9, fn: c => dotted(c, 'M 1740 2960 C 1820 3200 1660 3450 1740 3680', A(25.9, 26.5), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 47.6, fn: c => dotted(c, 'M 1300 4720 C 1200 4780 1080 4660 950 4720', A(47.6, 48.2), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 56.3, fn: c => dotted(c, 'M 540 4720 C 620 4950 460 5200 540 5380', A(56.3, 56.9), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 83.6, fn: c => dotted(c, 'M 540 1260 C 620 1450 460 1650 540 1880', A(83.6, 84.3), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 101.0, fn: c => dotted(c, 'M 960 2900 C 1050 2950 1150 2850 1290 2900', A(101.0, 101.6), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 116.2, fn: c => dotted(c, 'M 1740 2990 C 1820 3200 1660 3450 1740 3680', A(116.2, 116.8), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 135.0, fn: c => dotted(c, 'M 1300 4640 C 1200 4700 1080 4580 950 4640', A(135.0, 135.6), { col: VIO2, w: 6, head: true }) },
];
[4.6, 17.9, 25.9, 47.6, 56.3, 83.6, 101.0, 116.2, 135.0].forEach(t => sfx(t, 'whoosh'));

// ---------- помощники ----------
function bubblePath(cx, cy, w, h, tx, ty) {
  const l = cx - w / 2, r = cx + w / 2, tp = cy - h / 2, bt = cy + h / 2;
  return `M ${l} ${cy} C ${l} ${tp} ${cx - w / 4} ${tp} ${cx} ${tp} C ${cx + w / 4} ${tp} ${r} ${tp} ${r} ${cy} C ${r} ${bt} ${cx + w / 4} ${bt} ${cx + w * .12} ${bt} L ${tx} ${ty} L ${cx - w * .06} ${bt} C ${cx - w / 4} ${bt} ${l} ${bt} ${l} ${cy}`;
}
function bubble(c, cx, cy, w, h, tx, ty, p, fillCol = '#FFFDF7') {
  const d = bubblePath(cx, cy, w, h, tx, ty);
  if (p >= 1 && !DRY) { c.save(); c.fillStyle = fillCol; c.fill(new Path2D(d + ' Z')); c.restore(); }
  stroke(c, d, p, { w: 5, bleed: true });
}
const CROWN = 'M -40 18 L -48 -22 L -20 2 L 0 -32 L 20 2 L 48 -22 L 40 18 Z';
function crown(c, x, y, s, p, rot = 0) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  fill(c, CROWN, clamp(p * 2 - 1), { col: YEL, gap: 7, hand: false });
  stroke(c, CROWN, clamp(p * 2), { w: 5 / s, hand: false });
  c.restore();
}
const CRYS = 'M 0 -62 L 36 -20 L 0 62 L -36 -20 Z';
function crystal(c, x, y, s, p, glow = 0) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  if (glow > 0 && !DRY) { const g = c.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, `rgba(120,200,255,${.45 * glow})`); g.addColorStop(1, 'rgba(120,200,255,0)'); c.fillStyle = g; c.fillRect(-160, -160, 320, 320); }
  fill(c, CRYS, clamp(p * 2 - 1), { col: '#7CC8F2', gap: 8, hand: false });
  stroke(c, CRYS + ' M -36 -20 L 36 -20 M 0 -62 L -12 -20 L 0 62 M 0 -62 L 12 -20 L 0 62', clamp(p * 2), { w: 4.5 / s, hand: false });
  c.restore();
  if (glow > 0) for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + T; sparkle(c, x + Math.cos(a) * 95 * s, y + Math.sin(a) * 95 * s, 10 + 5 * Math.sin(T * 5 + i), glow, i % 2 ? YEL : '#fff'); }
}
function tear(c, x, y, k) { if (DRY || k <= 0) return; c.save(); c.globalAlpha = .85 * clamp(k * 3) * (1 - clamp((k - .8) * 5)); c.fillStyle = BLU; const yy = y + k * 60; c.beginPath(); c.moveTo(x, yy - 14); c.quadraticCurveTo(x - 9, yy + 2, x, yy + 6); c.quadraticCurveTo(x + 9, yy + 2, x, yy - 14); c.fill(); c.restore(); }

// ===================== СЦЕНА 1: хук =====================
function S1(c) {
  const t = T;
  write(c, 'САМАЯ ДОБРАЯ', 540, 330, A(0.05, 0.95), { size: 112 });
  const oM = { size: 112 }; const wM = measure(c, 'ФРАЗА МАМЫ', oM);
  write(c, 'ФРАЗА МАМЫ', 540, 452, A(1.0, 1.85), oM);
  if (t > 1.85) heart(c, 540 + wM / 2 + 50, 420, 26, popK(1.85).k, { hand: false });
  drawMom(c, 330, 690, .95, { p: A(2.2, 3.0), mood: 'neutral', look: [.6, .3] });
  bubble(c, 330, 560 - 18, 210, 86, 360, 600, A(2.6, 2.95));
  if (t > 2.95) heart(c, 330, 540, 22, popK(2.95).k, { hand: false });
  // ребёнок съёживается
  const sh = ease(A(3.9, 4.6));
  drawKid(c, 760, 860 + sh * 40, .8 * (1 - sh * .18), { pose: 'stand', mood: t > 3.9 ? 'scared' : 'cautious', look: [-.7, .2], p: A(2.9, 3.6) });
  write(c, 'ДЕЛАЕТ РЕБЁНКА', 540, 1200, A(2.86, 3.8), { size: 76 });
  const oT = { size: 124, col: RED }; const wT = measure(c, 'ТРУСЛИВЕЕ', oT);
  write(c, 'ТРУСЛИВЕЕ', 540, 1330, A(3.86, 4.55), oT);
  circleAround(c, 540, 1290, wT / 2 + 40, 84, A(4.5, 5.0), { col: RED, w: 8 });
  if (t > 4.0) for (let i = 0; i < 3; i++) { const k = A(4.0 + i * .12, 4.4 + i * .12); stroke(c, `M ${860 + i * 14} ${760 + i * 26} L ${900 + i * 14} ${750 + i * 30}`, k, { w: 4, hand: false }); }
}
sfx(1.85, 'pop'); sfx(2.95, 'pop'); sfx(3.9, 'tremble'); sfx(3.86, 'dun'); sfx(4.5, 'chime', 1);

// ===================== СЦЕНА 2: домашка =====================
const NB = 'M -120 -78 L 0 -82 L 8 -44 L -4 -6 L 10 30 L 0 78 L -118 80 Z';
const NBR = 'M 0 -82 L 120 -78 L 118 80 L 0 78 L 10 30 L -4 -6 L 8 -44 Z';
function nbHalf(c, d, lines) {
  if (!DRY) { c.save(); c.fillStyle = '#FFFEFA'; c.fill(new Path2D(d)); c.restore(); }
  stroke(c, d, 1, { w: 4.5, hand: false });
  lines.forEach(([x0, x1, y]) => stroke(c, `M ${x0} ${y} L ${x1} ${y}`, 1, { w: 2.5, col: BLU, alpha: .5, hand: false }));
}
function S2(c) {
  const t = T;
  const oD = { size: 96 }; const wD = measure(c, 'ДОМАШКА', oD);
  write(c, 'ДОМАШКА', 540, 300, A(6.4, 7.4), oD);
  underline(c, 540 - wD / 2, 540 + wD / 2, 322, A(7.4, 7.8), { col: YEL, w: 14 });
  // стол
  stroke(c, 'M 80 1000 L 1000 996 M 130 1000 L 128 1240 M 950 998 L 952 1240', A(5.3, 5.9), { w: 6, bleed: true });
  // ребёнок
  const mood = t > 11.3 ? 'sad' : t > 8.1 ? 'cautious' : 'neutral';
  drawKid(c, 330, 840, 1.15, { pose: 'head', mood, look: t > 14.6 ? [.8, -.2] : [0, .7], p: A(5.5, 6.4) });
  if (t > 17.3) crown(c, 336, 742, 1.0, A(17.3, 17.8), -.08);
  // тетрадь: целая → рвётся
  if (t > 6.6) {
    const r = ease(A(9.9, 10.7)), k = A(6.6, 7.0);
    c.save(); c.globalAlpha = clamp(k * 3);
    c.save(); c.translate(330 - r * 90, 950 - r * 30); c.rotate(-r * .35); nbHalf(c, NB, [[-100, -10, -40], [-100, -8, 0], [-100, -10, 40]]); c.restore();
    c.save(); c.translate(330 + r * 90, 950 - r * 20); c.rotate(r * .4); nbHalf(c, NBR, [[14, 100, -40], [12, 100, 0], [16, 100, 40]]); c.restore();
    c.restore();
    if (r > 0 && r < 1) for (let i = 0; i < 6; i++) sparkle(c, 330 + nz(i * 3) * 60, 950 + nz(i * 5) * 70 - r * 40, 8, 1 - r, PENCIL);
  }
  // вопросы
  [[200, 640, 8.3], [470, 610, 8.6], [520, 700, 8.9]].forEach(([x, y, t0]) => { if (t > t0 && t < 12.4) { const k = popK(t0); write(c, '?', x, y, 1, { size: 70 * k.s, col: VIO, hand: false, alpha: k.a * (1 - A(12.0, 12.4)) }); } });
  // слёзы
  if (t > 11.5) for (let i = 0; i < 3; i++) { const ph = ((t - 11.5 - i * .6) % 1.8) / 1.8; if (t - 11.5 > i * .6) { tear(c, 300, 870, ph); tear(c, 362, 870, (ph + .5) % 1); } }
  // «я тупой»
  bubble(c, 250, 480, 300, 110, 300, 580, A(12.3, 12.75));
  write(c, 'я тупой…', 250, 500, A(12.85, 13.6), { font: 'note', size: 50, col: RED });
  // мама
  drawMom(c, 790, 680, .95, { p: A(14.5, 15.4), mood: 'neutral', look: [-.7, .3] });
  bubble(c, 760, 450, 400, 150, 780, 560, A(15.4, 15.9));
  write(c, 'Ты же у нас', 760, 430, A(16.6, 17.1), { font: 'note', size: 42 });
  write(c, 'УМНЫЙ!', 760, 494, A(17.1, 17.7), { size: 66, col: VIO });
  if (t > 17.7) { heart(c, 990, 380, 20, popK(17.7).k, { hand: false }); heart(c, 560, 380, 16, popK(17.9).k, { hand: false }); }
}
sfx(5.3, 'pencil', .6); sfx(6.6, 'pop'); sfx(7.4, 'chime', 1); [8.3, 8.6, 8.9].forEach(t => sfx(t, 'pop', .6)); sfx(9.9, 'scratch'); sfx(12.3, 'dun');
sfx(14.5, 'pop'); sfx(17.1, 'chime', 3); sfx(17.3, 'magic'); sfx(17.7, 'pop');

// ===================== СЦЕНА 3: Кэрол Дуэк и сотни школьников =====================
function S3(c) {
  const t = T;
  card(c, 500, 330, 760, 92, -.02, A(18.6, 18.95), (cc) => { write(cc, 'Стэнфорд · Кэрол Дуэк', 0, 12, A(19.0, 20.4), { font: 'type', size: 40, hand: false }); });
  if (t > 18.6) { tape(c, 140, 294, 90, -.5); tape(c, 860, 302, 90, .45); }
  photo(c, IMG.dweck, 330, 660, 340, 400, -.04, A(19.5, 20.1), { bottom: 64, cap: 'профессор психологии', capSize: 28 });
  // задание
  card(c, 790, 600, 330, 300, .05, A(23.9, 24.4), (cc) => {
    write(cc, 'ЗАДАНИЕ', 0, -82, 1, { size: 50, col: VIO, hand: false });
    write(cc, '7 × 8 = ?', 0, 10, A(24.4, 25.0), { size: 60 });
    [[-110, 110, 70], [-110, 60, 110]].forEach(([a, b, y], i) => stroke(cc, `M ${a} ${y} L ${b} ${y}`, A(25.0 + i * .2, 25.2 + i * .2), { pencil: true, hand: false }));
  });
  if (t > 23.9) tape(c, 790, 452, 110, .04);
  // сотни школьников
  let n = 0;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) {
    const t0 = 21.75 + n * .045; n++;
    if (t < t0) continue; const k = popK(t0, .3);
    drawKid(c, 120 + i * 120 + (r % 2) * 30, 960 + r * 120, .36 * clamp(k.s, 0, 1.2), { pose: 'head', mood: (r * 8 + i) % 5 === 0 ? 'cautious' : 'neutral', seed: r * 8 + i, look: t > 24.4 ? [.5, -.5] : [0, 0], alpha: k.a });
  }
  if (t > 22.4) { const k = popK(22.4); write(c, 'сотни школьников', 540, 1310, 1, { size: 60 * k.s, col: COR, hand: false, alpha: k.a, rot: -.03 }); }
  dotted(c, 'M 790 770 C 780 820 700 860 640 900', A(25.2, 25.7), { col: VIO2, w: 4 });
}
for (let i = 0; i < 21; i++) sfx(19.0 + i * (1.4 / 21), 'type');
sfx(18.6, 'tape'); sfx(19.5, 'tape'); sfx(23.9, 'tape'); for (let i = 0; i < 8; i++) sfx(21.75 + i * .14, 'pop', .4); sfx(22.4, 'chime', 2);

// ===================== СЦЕНА 4: эксперимент =====================
const STEP = 'M 170 1040 L 250 1040 L 250 1000 L 330 1000 L 330 1040 L 410 1040';
const MNT = 'M 620 1080 L 740 900 L 790 950 L 860 840 L 980 1080 Z';
function S4(c) {
  const t = T;
  // левый: «ты умный»
  const lMood = t > 38.4 ? 'scared' : t > 34.0 ? 'cautious' : 'happy';
  drawKid(c, 270, 430, 1.0, { pose: 'head', mood: lMood, look: t > 34 ? [0, .6] : [.3, 0], p: A(26.5, 27.2), seed: 3 });
  crown(c, 276, 340, 1.0, A(28.2, 28.7), t > 38.4 ? Math.sin(t * 9) * .15 * (1 - A(40.6, 41.2)) : -.06);
  write(c, '«ты умный»', 270, 600, A(27.88, 28.6), { size: 70, col: VIO });
  // правый: «ты старался»
  drawKid(c, 800, 430, 1.0, { pose: 'head', mood: t > 46.1 ? 'happy' : 'neutral', look: t > 44 ? [0, .6] : [-.3, 0], p: A(28.7, 29.4), seed: 8 });
  write(c, '«ты старался»', 800, 600, A(30.1, 31.0), { size: 70, col: GRN });
  if (t > 31.0) star(c, 930, 360, 22, popK(31.0).k, { hand: false });
  write(c, 'за сам процесс', 800, 660, A(44.7, 45.6), { font: 'note', size: 34, col: PENCIL });
  // вопрос
  write(c, 'СЛЕДУЮЩЕЕ ЗАДАНИЕ?', 540, 770, A(31.4, 33.2), { size: 70 });
  dotted(c, 'M 540 820 L 540 1270', A(33.2, 33.7), { col: PENCIL, w: 4, gap: 20, hand: false });
  // лёгкое
  arrow(c, 'M 270 680 C 250 800 300 880 280 960', A(36.4, 36.8), { w: 5, col: VIO });
  stroke(c, STEP, A(36.8, 37.3), { w: 6 });
  write(c, 'ЛЁГКОЕ', 290, 1110, A(37.0, 37.6), { size: 64, col: VIO });
  write(c, 'страшно потерять', 290, 1180, A(38.84, 39.8), { font: 'note', size: 34, col: RED });
  write(c, 'звание «умного»', 290, 1226, A(39.8, 40.9), { font: 'note', size: 34, col: RED });
  // трудное
  arrow(c, 'M 800 700 C 820 800 760 860 790 880', A(46.2, 46.6), { w: 5, col: GRN });
  fill(c, MNT, A(46.9, 47.2), { col: '#BFE3C8', gap: 12, hand: false });
  stroke(c, MNT + ' M 860 840 L 860 790 L 900 805 L 860 818', A(46.4, 46.9), { w: 6 });
  write(c, 'ТРУДНОЕ', 800, 1150, A(46.8, 47.5), { size: 64, col: GRN });
  if (t > 47.4) { heart(c, 990, 1100, 18, popK(47.4).k, { hand: false, fillCol: GRN }); }
}
sfx(26.5, 'pop'); sfx(28.2, 'chime', 2); sfx(28.7, 'pop'); sfx(31.0, 'pop'); sfx(31.4, 'pencil', .6); sfx(36.8, 'pop'); sfx(38.4, 'tremble'); sfx(46.4, 'chime', 4); sfx(47.4, 'pop');

// ===================== СЦЕНА 5: «не пробовать» =====================
const BOX = 'M 330 1130 L 750 1124 L 754 1290 L 334 1294 Z';
function S5(c) {
  const t = T;
  const oU = { size: 96, col: VIO }; const wU = measure(c, '«ТЫ УМНЫЙ»', oU);
  write(c, '«ТЫ УМНЫЙ»', 520, 330, A(48.1, 49.6), oU);
  crown(c, 540 - wU / 2 - 50, 290, .8, A(49.2, 49.6), -.2);
  arrow(c, 'M 540 356 L 540 430', A(49.74, 50.1), { w: 6 });
  write(c, 'учит:', 640, 400, A(49.74, 50.3), { font: 'note', size: 40, col: PENCIL });
  const oE = { size: 92, col: RED }; const wE = measure(c, 'ОДНА ОШИБКА', oE);
  write(c, 'ОДНА ОШИБКА', 540, 520, A(50.72, 51.9), oE);
  write(c, '= «я не умный»', 540, 610, A(52.36, 53.4), { font: 'note', size: 50 });
  write(c, 'безопаснее', 540, 760, A(54.5, 55.3), { size: 80 });
  const oN = { size: 110, col: RED }; const wN = measure(c, 'НЕ ПРОБОВАТЬ', oN);
  hilite(c, 540 - wN / 2 - 10, 540 + wN / 2 + 10, 860, 56, A(56.2, 56.6));
  write(c, 'НЕ ПРОБОВАТЬ', 540, 890, A(55.3, 56.2), oN);
  // прячется за коробкой
  const peek = ease(A(53.6, 54.4));
  drawKid(c, 540, 1150 - peek * 70, 1.0, { pose: 'head', mood: 'cautious', look: [.4, -.4], p: A(53.44, 53.7) > 0 ? 1 : 0 });
  if (!DRY && t > 53.44) { c.save(); c.fillStyle = '#E9C38C'; c.fill(new Path2D(BOX)); c.restore(); }
  stroke(c, BOX + ' M 340 1150 L 748 1146', A(53.44, 53.9), { w: 6 });
  if (t > 54.2) crown(c, 540, 1040 - peek * 70, .7, 1, -.1);
}
sfx(48.1, 'pencil', .6); sfx(49.2, 'chime', 2); sfx(50.72, 'dun'); sfx(53.44, 'thump'); sfx(55.3, 'chime', 1); sfx(56.2, 'stamp');

// ===================== СЦЕНА 6: 21:00 → история =====================
function S6(c) {
  const t = T;
  stroke(c, ellipsePath(210, 330, 80, 80, 1.05, -1.6, 4) + ' M 210 330 L 210 278 M 210 330 L 244 344', A(57.2, 57.9), { w: 6 });
  write(c, '21:00', 210, 470, A(57.56, 58.2), { size: 66, col: RED });
  drawKid(c, 640, 380, 1.15, { pose: 'head', mood: 'sad', look: [-.4, .4], p: A(58.4, 59.2) });
  if (t > 59.2) for (let i = 0; i < 3; i++) { const ph = ((t - 59.2 - i * .6) % 1.8) / 1.8; if (t - 59.2 > i * .6) { tear(c, 610, 410, ph); tear(c, 680, 410, (ph + .5) % 1); } }
  // лекция
  card(c, 540, 740, 820, 230, -.02, A(61.0, 61.35), (cc) => {
    write(cc, 'Пойми, главное —', -360, -40, A(61.4, 62.3), { font: 'type', size: 40, align: 'left', hand: false });
    write(cc, 'это старание, и…', -360, 20, A(62.3, 63.0), { font: 'type', size: 40, align: 'left', hand: false });
    stroke(cc, 'M -360 70 L 300 70', A(63.0, 63.3), { pencil: true, hand: false });
  });
  stroke(c, 'M 180 640 L 900 850 M 900 640 L 180 850', A(63.36, 63.9), { col: RED, w: 10 });
  write(c, 'СРАБОТАЕТ', 540, 1050, A(64.26, 65.0), { size: 90 });
  const oI = { size: 140, col: VIO }; const wI = measure(c, 'ИСТОРИЯ', oI);
  underline(c, 540 - wI / 2, 540 + wI / 2, 1210, A(65.6, 65.85), { col: YEL, w: 16 });
  write(c, 'ИСТОРИЯ', 540, 1190, A(65.0, 65.6), oI);
  if (t > 65.5) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t; sparkle(c, 540 + Math.cos(a) * 360, 1140 + Math.sin(a) * 110, 12 + 5 * Math.sin(t * 5 + i), A(65.5, 65.8), i % 2 ? YEL : VIO2); }
}
sfx(57.2, 'pencil', .6); sfx(57.56, 'dun'); sfx(58.4, 'pop'); for (let i = 0; i < 20; i++) sfx(61.4 + i * .08, 'type'); sfx(63.36, 'scratch'); sfx(64.26, 'chime', 1); sfx(65.0, 'magic'); sfx(65.85, 'flip');

// ===================== СЦЕНА 7: мост и кристалл (лист 2) =====================
const CLF_L = 'M 40 1000 L 300 1000 C 320 1080 290 1180 320 1280 L 40 1280';
const CLF_R = 'M 1040 1000 L 760 1000 C 740 1080 770 1180 740 1280 L 1040 1280';
// шаги героя: [время, x]; падения: [начало]
const FALLS = [70.6, 71.7, 72.8];
function heroAt(t) {
  if (t < 66.9) return null;
  for (let i = 0; i < 3; i++) {
    const f = FALLS[i], s = f - (i ? .55 : 3.6);
    if (t >= s && t < f) return { x: lerp(i ? 200 : 140, 470, sine(seg(t, s, f))), y: 0, rot: 0, a: 1, walk: true };
    if (t >= f && t < f + .55) { const k = seg(t, f, f + .55); return { x: 470 + k * 40, y: ei(k) * 380, rot: k * 1.2, a: 1 - clamp((k - .6) * 2.5), walk: false, fall: true }; }
  }
  if (t < 73.9) return { x: 200, y: 0, rot: 0, a: clamp((t - 73.35) * 3), walk: false };
  if (t < 76.3) return { x: 200, y: 0, rot: 0, a: 1, walk: false };
  if (t < 78.6) return { x: lerp(200, 840, sine(seg(t, 76.3, 78.6))), y: -Math.abs(Math.sin(seg(t, 76.3, 78.6) * Math.PI * 6)) * 14, rot: 0, a: 1, walk: true };
  return { x: 840, y: -Math.abs(Math.sin((t - 78.6) * 5)) * 18 * (1 - A(78.6, 80)), rot: 0, a: 1, walk: false, win: true };
}
function S7(c) {
  const t = T;
  stroke(c, CLF_L, A(66.6, 67.2), { w: 6, bleed: true }); stroke(c, CLF_R, A(67.2, 67.8), { w: 6, bleed: true });
  fill(c, CLF_L + ' Z', A(67.2, 67.5), { col: '#D9C9A8', gap: 14, hand: false }); fill(c, CLF_R + ' Z', A(67.8, 68.1), { col: '#D9C9A8', gap: 14, hand: false });
  // мост с провалом
  const PL = 'M 300 1000 L 440 1002 M 640 1002 L 760 1000 M 300 990 C 360 980 400 985 440 992 M 640 992 C 690 984 730 982 760 990';
  stroke(c, PL, A(68.1, 68.7), { w: 5 });
  [320, 350, 380, 410].concat([660, 690, 720]).forEach((x, i) => stroke(c, `M ${x} 994 L ${x} 1010`, A(68.4 + i * .04, 68.5 + i * .04), { w: 4, hand: false }));
  // камни-дорога после слов наставника
  [[470, 1006], [520, 1000], [575, 1006], [625, 1001]].forEach(([x, y], i) => { if (t > 75.2 + i * .18) { const k = popK(75.2 + i * .18); c.save(); c.translate(x, y); c.scale(clamp(k.s, 0, 1.2), clamp(k.s, 0, 1.2)); fill(c, 'M -24 0 C -24 -14 24 -14 24 0 C 24 10 -24 10 -24 0 Z', 1, { col: YEL, gap: 6, hand: false }); stroke(c, 'M -24 0 C -24 -14 24 -14 24 0 C 24 10 -24 10 -24 0', 1, { w: 4, hand: false }); c.restore(); } });
  // кристалл
  crystal(c, 900, 900, 1.0, A(69.7, 70.4), t > 78.6 ? A(78.6, 79.2) : .35 * A(70.4, 71));
  // герой
  const h = heroAt(t);
  if (h && h.a > 0) {
    c.save(); c.translate(h.x, 1000 + h.y); c.rotate(h.rot); c.globalAlpha = h.a;
    drawKid(c, 0, -254 * .55, .55, { pose: 'stand', mood: h.fall ? 'scared' : h.win ? 'happy' : t > 73.4 && t < 76.3 ? 'cautious' : 'neutral', look: [.7, 0], p: A(66.9, 67.6) });
    c.restore();
  }
  // счёт падений
  FALLS.forEach((f, i) => { if (t > f + .3) { const k = popK(f + .3); write(c, String(i + 1), 120 + i * 60, 720, 1, { size: 70 * clamp(k.s, 0, 1.2), col: RED, hand: false, alpha: k.a }); } });
  if (t > 73.2) write(c, 'раза', 230, 790, A(73.2, 73.6), { font: 'note', size: 34, col: RED });
  // наставник — Бубука
  if (t > 72.6) { const k = popK(72.6, .5); drawBubuka(c, 900, 720, .5 * clamp(k.s, 0, 1.2), { mood: t > 76 ? 'happy' : 'curious', look: [-.7, .1], alpha: k.a }); }
  { const fa = 1 - A(80.6, 81.0); if (fa > 0) { c.save(); c.globalAlpha = fa;
  bubble(c, 580, 560, 520, 140, 800, 670, A(73.2, 73.8));
  write(c, 'Ошибка показывает', 580, 546, A(74.5, 75.4), { font: 'note', size: 42 });
  write(c, 'ДОРОГУ', 580, 606, A(75.4, 76.0), { size: 62, col: VIO }); c.restore(); } }
  // итоговая фраза
  const oA = { size: 84 }; write(c, 'Я ЕЩЁ НЕ УМЕЮ,', 540, 360, A(81.0, 82.4), oA);
  const oB = { size: 110, col: VIO }; const wB = measure(c, 'НО Я УЧУСЬ!', oB);
  underline(c, 540 - wB / 2, 540 + wB / 2, 512, A(83.1, 83.5), { col: YEL, w: 16 });
  write(c, 'НО Я УЧУСЬ!', 540, 492, A(82.66, 83.3), oB);
  // рюкзак «в школу»
  if (t > 79.2) { write(c, 'и в школу!', 560, 810, A(79.2, 80.0), { font: 'note', size: 40, col: VIO }); }
}
sfx(66.6, 'pencil', .7); sfx(69.7, 'magic'); FALLS.forEach(f => { sfx(f, 'whoosh', .7); sfx(f + .4, 'thump'); sfx(f + .3, 'pop', .6); });
sfx(72.6, 'boing', .5); sfx(75.2, 'chime', 2); sfx(76.3, 'pop'); sfx(78.6, 'finale'); sfx(81.0, 'chime', 1); sfx(82.66, 'chime', 3);

// ===================== СЦЕНА 8: анкета =====================
const CHIPS = [['плачет над домашкой', 93.92], ['боится ошибок', 95.86], ['не поднимает руку', 97.4]];
function S8(c) {
  const t = T;
  write(c, 'САМОЕ ИНТЕРЕСНОЕ', 500, 320, A(84.3, 85.4), { size: 74 });
  if (t > 85.4) { star(c, 90, 290, 22, popK(85.4).k, { hand: false }); }
  if (t > 90.6) write(c, 'Имя:', 110, 420, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(90.5, 90.7) });
  stroke(c, 'M 220 434 L 640 430', A(90.5, 90.7), { pencil: true, hand: false });
  write(c, 'Арман', 240, 416, A(90.86, 91.6), { size: 76, col: VIO, align: 'left' });
  if (t > 91.7) write(c, 'Возраст:', 110, 530, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(91.7, 91.9) });
  stroke(c, 'M 300 544 L 640 540', A(91.7, 91.9), { pencil: true, hand: false });
  write(c, '8 лет', 330, 526, A(92.0, 92.6), { size: 72, col: VIO, align: 'left' });
  drawKid(c, 840, 470, .9, { pose: 'head', mood: t > 100 ? 'happy' : 'cautious', look: [-.5, .3], p: A(91.0, 91.8) });
  if (t > 92.4) write(c, 'Что происходит?', 110, 660, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(92.4, 92.6) });
  CHIPS.forEach(([lab, t0], i) => {
    card(c, 520, 790 + i * 125, 760, 100, [-.015, .012, -.01][i], A(t0, t0 + .35), (cc) => write(cc, lab, 0, 16, 1, { size: 50, hand: false }));
    stroke(c, `M ${850} ${790 + i * 125} L ${872} ${812 + i * 125} L ${920} ${760 + i * 125}`, A(t0 + .5, t0 + .75), { col: GRN, w: 9 });
  });
  dotted(c, 'M 150 1150 L 890 1150 L 890 1240 L 150 1240 L 150 1150', A(99.3, 99.8), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
  write(c, 'своё: …', 520, 1212, A(100.2, 101.0), { font: 'note', size: 44, col: VIO });
}
sfx(84.3, 'chime', 1); sfx(85.4, 'pop'); sfx(90.86, 'pencil', .6); sfx(92.0, 'pencil', .6); CHIPS.forEach(([l, t0]) => { sfx(t0, 'pop'); sfx(t0 + .5, 'chime', 3); }); sfx(100.2, 'pencil', .6);

// ===================== СЦЕНА 9: фото, стиль, книжка =====================
const STYLES = [['Аниме', 'st1', 230, 104.48], ['3D', 'st2', 510, 105.3], ['Акварель', 'st3', 790, 106.5]];
function S9(c) {
  const t = T;
  const out = ease(A(107.6, 108.3));
  if (out < 1) {
    c.save(); if (out > 0) { c.translate(510, 700); c.scale(1 - out * .8, 1 - out * .8); c.rotate(out * .25); c.translate(-510, -700); c.globalAlpha = 1 - out; }
    if (t > 101.5) write(c, 'Фото:', 110, 300, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(101.5, 101.7) });
    dotted(c, 'M 300 250 L 560 250 L 560 510 L 300 510 L 300 250', A(101.5, 101.8), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
    photo(c, IMG.kid, 430, 380, 220, 220, .05, A(102.0, 102.5), { src: [60, 140, 320, 320], border: 10, bottom: 30 });
    if (t > 103.0) write(c, 'Стиль:', 110, 640, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(103.0, 103.2) });
    STYLES.forEach(([lab, key, x, t0], i) => photo(c, IMG[key], x, 860, 200, 300, [-.05, .02, .05][i], A(t0, t0 + .4), { border: 10, bottom: 48, cap: lab, capSize: 32, seed: i }));
    circleAround(c, 230, 870, 150, 205, A(106.9, 107.4), { col: RED, w: 7 });
    c.restore();
  }
  if (t > 108.1) book(c, t);
}
const SPREADS = [['brc', 'br1'], ['br2', 'end']];
const FLIPS = [[112.2, 112.9]];
function pageImg(c, key, x, y, w, h) {
  if (DRY) return;
  if (key === 'end') {
    c.fillStyle = '#FFFCF4'; c.fillRect(x, y, w, h);
    c.save(); c.translate(x + w / 2, y + h / 2);
    crystal(c, 0, -40, 1.1, 1, T > 114.5 ? A(114.5, 115.2) : 0);
    write(c, 'Я учусь!', 0, 130, 1, { size: 62, col: VIO, hand: false });
    c.restore(); return;
  }
  c.drawImage(IMG[key], x, y, w, h);
}
function book(c, t) {
  const k = popK(108.1, .5); const cx = 510, cy = 760, pw = 410, ph = 410;
  c.save(); c.translate(cx, cy); c.scale(clamp(k.s, 0, 1.15), clamp(k.s, 0, 1.15)); c.rotate(-.015); c.translate(-cx, -cy); c.globalAlpha = k.a;
  const x0 = cx - pw, y0 = cy - ph / 2;
  shadowRect(c, x0 - 16, y0 - 14, pw * 2 + 32, ph + 30, 18, 22, .35);
  if (!DRY) { c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(x0 - 18, y0 - 16, pw * 2 + 36, ph + 34, 14); c.fill(); c.fillStyle = '#efe8da'; c.fillRect(x0 - 6, y0 - 4, pw * 2 + 12, ph + 12); }
  let si = 0; FLIPS.forEach(([a, b]) => { if (t >= b) si++; });
  const fl = FLIPS.find(([a, b]) => t >= a && t < b);
  const cur = SPREADS[si], nxt = SPREADS[Math.min(si + 1, SPREADS.length - 1)];
  pageImg(c, cur[0], x0, y0, pw, ph);
  pageImg(c, fl ? nxt[1] : cur[1], cx, y0, pw, ph);
  if (fl && !DRY) {
    const th = ease(seg(t, fl[0], fl[1])) * Math.PI; const cs = Math.cos(th);
    const w = pw * Math.abs(cs), lift = Math.sin(th) * 26;
    c.save(); c.fillStyle = 'rgba(40,20,10,.25)'; c.fillRect(cs > 0 ? cx : cx - w, y0, w + 10, ph);
    if (cs > 0) { c.drawImage(IMG[cur[1]], cx, y0 - lift, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 - cs)})`; c.fillRect(cx, y0 - lift, w, ph + lift * 2); }
    else { c.translate(cx - w, y0 - lift); pageImg(c, nxt[0], 0, 0, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 + cs)})`; c.fillRect(0, 0, w, ph + lift * 2); }
    c.restore();
  }
  if (!DRY) { const g = c.createLinearGradient(cx - 40, 0, cx + 40, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(cx - 40, y0, 80, ph); }
  c.restore();
  const a1 = 1 - A(112.0, 112.3);
  write(c, 'это он!', 230, 500, A(109.2, 109.8), { font: 'note', size: 44, col: VIO, alpha: a1 });
  write(c, 'падает…', 720, 500, A(111.6, 112.1), { font: 'note', size: 44, col: RED, alpha: a1 });
  write(c, 'пробует снова', 300, 1050, A(112.98, 113.7), { font: 'note', size: 44, col: COR });
  write(c, 'дошёл!', 720, 1050, A(114.5, 115.1), { font: 'note', size: 50, col: GRN });
  if (t > 115.1) heart(c, 850, 1030, 20, A(115.1, 115.5));
}
sfx(101.5, 'pencil', .5); sfx(102.0, 'tape'); STYLES.forEach(s => sfx(s[3], 'tape')); sfx(106.9, 'chime', 2); sfx(107.6, 'rustle'); sfx(108.1, 'magic'); sfx(112.2, 'flip'); sfx(113.0, 'pop'); sfx(114.5, 'chime', 5); sfx(115.1, 'pop');

// ===================== СЦЕНА 10: читает сам, слышит от героя =====================
const OBK = 'M 330 700 C 400 670 470 670 540 700 C 610 670 680 670 750 700 L 750 830 C 680 800 610 800 540 830 C 470 800 400 800 330 830 Z';
function S10(c) {
  const t = T;
  write(c, 'ПОД ЕГО ВОЗРАСТ', 520, 320, A(116.6, 118.3), { size: 80 });
  drawKid(c, 540, 560, 1.1, { pose: 'head', mood: t > 121.3 ? 'happy' : 'neutral', look: [0, .7], p: A(118.3, 119.0) });
  if (!DRY && t > 119.0) { c.save(); c.fillStyle = '#FFFEFA'; c.fill(new Path2D(OBK)); c.restore(); }
  stroke(c, OBK + ' M 540 700 L 540 830', A(119.0, 119.4), { w: 5 });
  [[360, 520, 725], [360, 500, 755], [560, 720, 725], [560, 700, 755]].forEach(([a, b, y], i) => stroke(c, `M ${a} ${y} C ${(a + b) / 2} ${y - 6} ${(a + b) / 2} ${y - 6} ${b} ${y}`, A(119.4 + i * .1, 119.6 + i * .1), { w: 3, col: PENCIL, hand: false }));
  write(c, 'читает САМ', 830, 560, A(120.06, 120.9), { font: 'note', size: 42, col: VIO });
  if (t > 121.0) stroke(c, 'M 790 590 L 812 614 L 860 566', A(121.0, 121.25), { col: GRN, w: 8 });
  if (t > 121.9) { [[220, 520], [190, 640], [880, 680]].forEach(([x, y], i) => star(c, x, y, 18, popK(121.9 + i * .15).k, { hand: false })); }
  // фраза от героя
  bubble(c, 540, 1000, 760, 190, 330, 1150, A(123.6, 124.2), '#F3ECFF');
  write(c, '«Я ещё не умею,', 540, 980, A(124.4, 125.2), { size: 64 });
  write(c, 'но я учусь!»', 540, 1060, A(126.08, 126.8), { size: 72, col: VIO });
  card(c, 300, 1200, 300, 84, -.04, A(128.76, 129.1), (cc) => write(cc, 'Арман', 0, 16, 1, { size: 56, col: VIO, hand: false }));
  write(c, 'или', 540, 1214, A(130.42, 130.8), { font: 'neu', size: 40, col: PENCIL });
  if (t > 131.5) { const k = popK(131.5, .45); c.save(); c.translate(760, 1200); c.scale(clamp(k.s, 0, 1.2), clamp(k.s, 0, 1.2));
    const TB = 'M -40 -10 C -40 -50 40 -50 40 -10 C 40 30 -40 30 -40 -10 Z M -44 -44 C -58 -44 -58 -26 -40 -30 M 44 -44 C 58 -44 58 -26 40 -30';
    fill(c, 'M -40 -10 C -40 -50 40 -50 40 -10 C 40 30 -40 30 -40 -10 Z', 1, { col: WOOD, gap: 8, hand: false }); stroke(c, TB, 1, { w: 4, hand: false });
    if (!DRY) { c.fillStyle = INK; c.beginPath(); c.arc(-14, -16, 4, 0, 7); c.arc(14, -16, 4, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 0, 7, 5, 0, 0, 7); c.fill(); }
    c.restore(); write(c, 'мишка', 880, 1214, A(132.0, 132.5), { font: 'note', size: 34, col: VIO }); }
  // вместо лекции
  if (t > 133.2) { const k = A(133.2, 133.8); write(c, 'лекция: бла-бла-бла…', 540, 1320, k, { font: 'type', size: 40, col: PENCIL, hand: false }); stroke(c, scribble(300, 780, 1308, 14, 17), A(134.4, 135.0), { col: RED, w: 7 }); }
}
sfx(116.6, 'pencil', .6); sfx(118.3, 'pop'); sfx(119.0, 'flip', .5); sfx(121.0, 'chime', 3); sfx(121.9, 'pop'); sfx(123.6, 'pop'); sfx(124.4, 'chime', 1); sfx(126.08, 'chime', 4); sfx(128.76, 'tape'); sfx(131.5, 'boing', .5); sfx(134.4, 'scratch');

// ===================== СЦЕНА 11: призыв =====================
const TAG = 'M 640 700 L 900 690 L 940 740 L 945 1060 L 600 1070 L 596 760 Z';
const PLANE = 'M 0 0 L 110 -40 L 40 50 L 30 10 Z M 30 10 L 110 -40';
function S11(c) {
  const t = T;
  write(c, 'НАПИШИ', 500, 300, A(135.6, 136.2), { size: 88 });
  const oS = { size: 176, col: VIO }; const wS = measure(c, '«ИСТОРИЯ»', oS);
  circleAround(c, 500, 440, Math.max(340, wS / 2 + 24), 118, A(137.3, 137.8), { col: YEL, w: 18, mul: true, turns: 1.1 });
  write(c, '«ИСТОРИЯ»', 500, 500, A(136.22, 137.2), oS);
  circleAround(c, 500, 440, Math.max(352, wS / 2 + 36), 132, A(137.8, 138.3), { col: VIO, w: 7, a0: -2.0, seed: 9 });
  [[120, 330, 's', 22], [905, 345, 'h', 20], [100, 560, 'h', 16], [910, 560, 's', 18], [810, 240, 's', 14]].forEach(([x, y, ty, r], i) => {
    const t0 = 138.3 + i * .12; if (t < t0) return; const k = popK(t0).s;
    if (ty === 's') star(c, x, y, r * k, 1, { hand: false, w: 3.5 }); else heart(c, x, y, r * k, 1, { hand: false });
  });
  if (t > 139.9) { const k = eo(A(139.9, 140.4)); drawBubuka(c, 470, 800 - 92 * k, .5, { mood: 'happy', look: [-.4, .3] }); }
  if (t > 138.8) {
    const k = A(138.8, 139.25);
    c.save(); c.translate(330, 880); c.rotate(-.06); c.scale(lerp(1.3, 1, eo(k)), lerp(1.3, 1, eo(k))); c.globalAlpha = clamp(k * 3);
    shadowRect(c, -180, -190, 380, 390, 16 + (1 - k) * 30, 18, .35);
    if (!DRY) {
      c.fillStyle = '#efe8da'; c.fillRect(-164, -176, 352, 362); c.strokeStyle = '#c8bca5'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-160, 178 + i * 2); c.lineTo(186, 176 + i * 2); c.stroke(); }
      c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-182, -190, 356, 368, 12); c.fill();
      c.drawImage(IMG.brc, -166, -160, 324, 324);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-182, -190, 16, 368);
    }
    c.restore();
  }
  if (t > 139.5) { const k = popK(139.5); drawKid(c, 108, 935, .56 * clamp(k.s, 0, 1.2), { pose: 'stand', mood: 'happy', look: [.6, -.3], alpha: k.a }); }
  // бесплатно
  const oF = { size: 86, col: '#C0262D' }; const wF = measure(c, 'БЕСПЛАТНО', oF);
  hilite(c, 510 - wF / 2 - 10, 510 + wF / 2 + 10, 1262, 40, A(142.0, 142.4), YEL, { alpha: .42 });
  write(c, 'Первые страницы —', 510, 1180, A(139.6, 140.9), { size: 60 });
  write(c, 'БЕСПЛАТНО', 510, 1276, A(141.0, 141.9), oF);
  // ценник
  fill(c, TAG, A(144.9, 145.3) >= 1 ? 1 : 0, { col: '#FFF1BF', gap: 20, hand: false, normal: true, alpha: 1 });
  stroke(c, TAG + ' M 915 728 C 905 716 922 708 926 722 C 930 734 914 740 912 730 M 920 716 C 940 690 980 670 1010 690', A(144.9, 145.3), { w: 6 });
  const r1 = write(c, '1990', 750, 836, A(145.4, 145.9), { size: 76, col: '#7d7770' }); if (r1) tenge(c, r1.x1 + 14, 836, 58, A(145.85, 146.0), '#7d7770');
  stroke(c, 'M 650 818 L 890 836', A(146.1, 146.4), { col: RED, w: 9 });
  const r2 = write(c, '1590', 730, 985, A(146.6, 147.2), { size: 108, col: RED }); if (r2) tenge(c, r2.x1 + 18, 990, 92, A(147.15, 147.4), RED);
  if (t > 145.3) {
    const k = popK(145.3, .25);
    c.save(); c.translate(858, 702); c.rotate(.2); c.scale(lerp(1.6, 1, clamp(k.s, 0, 1)), lerp(1.6, 1, clamp(k.s, 0, 1))); c.globalAlpha = k.a * .9;
    if (!DRY) { c.strokeStyle = RED; c.lineWidth = 6; c.beginPath(); c.roundRect(-126, -46, 252, 92, 14); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.roundRect(-116, -36, 232, 72, 10); c.stroke(); }
    write(c, 'СКИДКА 20%', 0, 12, 1, { size: 38, col: RED, hand: false });
    c.restore();
  }
  // «перешли подруге» — бумажный самолётик
  if (t > 148.5) {
    const fly = ease(A(148.5, 149.6));
    c.save(); c.translate(lerp(60, 860, fly), 1330 - Math.sin(fly * Math.PI) * 60); c.rotate(-.1 + fly * .15);
    if (!DRY) { c.fillStyle = '#E9F3FF'; c.fill(new Path2D('M 0 0 L 110 -40 L 40 50 L 30 10 Z')); }
    stroke(c, PLANE, 1, { w: 4.5, hand: false }); c.restore();
    
  }
  write(c, 'перешли подруге!', 470, 1360, A(149.0, 150.0), { size: 58, col: VIO, rot: -.02 });
  heart(c, Math.min(500 + wS / 2 + 60, 925), 300, 40, A(150.5, 151.2), { fillCol: VIO2 });
  if (t > 151.2) for (let i = 0; i < 8; i++) { const ph = t * 1.4 + i * 1.7; sparkle(c, 330 + Math.cos(i * 2.1) * 230, 880 + Math.sin(i * 1.3) * 230, 10 + 5 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2), i % 2 ? YEL : VIO2); }
}
sfx(136.22, 'chime', 1); sfx(137.3, 'chime', 2); sfx(137.8, 'chime', 3); for (let i = 0; i < 5; i++) sfx(138.3 + i * .12, 'pop', .6);
sfx(138.8, 'thump'); sfx(139.5, 'pop'); sfx(139.9, 'boing', .5); sfx(142.0, 'chime', 4); sfx(145.3, 'stamp'); sfx(146.1, 'scratch'); sfx(146.6, 'chime', 5); sfx(148.5, 'whoosh'); sfx(150.5, 'chime', 6); sfx(151.3, 'finale');

// ---------- сцены ----------
const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 5.2, fn: S2 },
  { sheet: 1, ox: 1200, oy: 1700, t0: 18.5, fn: S3 },
  { sheet: 1, ox: 1200, oy: 3400, t0: 26.3, fn: S4 },
  { sheet: 1, ox: 0, oy: 3400, t0: 48.0, fn: S5 },
  { sheet: 1, ox: 0, oy: 5100, t0: 56.8, fn: S6 },
  { sheet: 2, ox: 0, oy: 0, t0: 66.4, fn: S7 },
  { sheet: 2, ox: 0, oy: 1700, t0: 84.2, fn: S8 },
  { sheet: 2, ox: 1200, oy: 1700, t0: 101.4, fn: S9 },
  { sheet: 2, ox: 1200, oy: 3400, t0: 116.5, fn: S10 },
  { sheet: 2, ox: 0, oy: 3400, t0: 135.4, fn: S11 },
];
