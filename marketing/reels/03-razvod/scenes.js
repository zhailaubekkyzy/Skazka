// ===== Рилс №3 «Ребёнок винит себя в разводе» — время по голосу Томирис (2:07) =====
const ASSETS = [['zink', 'media/zinkevich-hq.jpg'], ['kid', '../_engine/img/bb-cover-b.jpg']];

const DURV = 131.2;
const DUR = DURV;
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

const FLIP0 = 75.75, FLIP1 = 76.4;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1, r: 0, sheet: 2 };
const SPEED = true;

// ---------- субтитры ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'В 4 года ребёнок считает себя'], [2.14, '*причиной* всего, что происходит дома.'], [4.48, 'К сожалению, даже вашего *развода.*'], [6.5, null],
    [6.74, 'Допустим, вы ссоритесь на кухне шёпотом,'], [9.54, 'а он в комнате уже решил:'], [10.92, '«Папа ушёл,'], [11.7, 'потому что я плохо себя вёл».'], [13.1, null],
    [13.32, 'Психологи называют это'], [14.44, 'детским *эгоцентризмом.*'], [15.9, null],
    [16.04, 'Примерно до 6–7 лет'], [17.76, 'мир ребёнка крутится вокруг него.'], [20.14, 'И всё *плохое* в этом мире — тоже.'], [22.3, null],
    [22.5, 'Поэтому «у нас всё хорошо»'], [24.08, 'не помогает.'], [25.0, null],
    [25.16, 'Он видит, что не всё,'], [26.72, 'и делает вывод:'], [27.62, 'правду мне не скажут,'], [29.04, 'а *виноват* я.'], [30.0, null],
    [30.22, 'Ребёнку нужно услышать'], [31.36, 'и принять *три* фразы.'], [33.0, null],
    [33.26, 'Первая: «Это *не* из-за тебя».'], [35.04, 'Вторая: «Любить и маму, и папу *можно*».'], [38.3, null],
    [38.46, 'А третью скажу в конце —'], [39.68, 'она самая *важная.*'], [40.8, null],
    [40.98, 'Только вот четырёхлетний'], [42.0, 'плохо понимает прямые слова.'], [43.8, null],
    [43.98, 'Он думает *картинками.*'], [45.5, 'Поэтому в сказкотерапии'], [46.68, '*Зинкевич-Евстигнеевой*'], [48.22, 'есть история про птенца'], [49.66, 'с двумя гнёздами.'], [50.8, null],
    [50.9, 'Птицы живут на разных ветках,'], [52.64, 'и обе *любят* птенца.'], [54.3, null],
    [54.48, 'Злодея нет:'], [55.42, 'ни мама, ни папа не плохие.'], [57.2, null],
    [57.36, 'И третья фраза:'], [59.4, '«Взрослые решают'], [60.7, 'свои *взрослые* *дела*».'], [62.4, null],
    [62.62, 'Она снимает с ребёнка ношу,'], [64.1, 'которую он не должен нести.'], [66.0, null],
    [66.32, 'Если ребёнок перестал есть'], [67.64, 'или снова мочится ночью,'], [69.16, 'сказка поддержит, поможет'], [71.1, 'и шаг за шагом даст *внутреннюю* *опору.*'], [73.8, null],
    [74.02, 'Но, конечно, это не заменяет *психолога.*'], [75.7, null],
    [75.82, 'А теперь покажу, как эти три фразы'], [77.66, 'попадают к вашему ребёнку через сказку.'], [79.3, null],
    [79.56, 'Вы пишете имя ребёнка, возраст'], [81.6, 'и что изменилось в семье.'], [83.7, null],
    [83.92, 'Загружаете фото,'], [85.5, 'и сайт сам пишет *уникальную* историю'], [88.82, 'под вашего ребёнка или под вас.'], [91.0, null],
    [91.24, 'Например, одна из них,'], [92.62, 'где птенец с лицом *вашего* *ребёнка*'], [94.62, 'спрашивает то, что он не решается'], [96.62, 'спросить у вас,'],
    [97.5, 'и получает *ответы,*'], [99.42, 'которые вы хотите ему дать.'], [102.0, null],
    [102.28, 'Все три фразы уже внутри сюжета.'], [104.5, null],
    [104.76, 'Вам не нужно подбирать слова'], [105.94, 'в самый тяжёлый момент.'], [107.6, null],
    [107.84, 'Они уже написаны —'], [109.0, 'мягко и без злодеев.'], [110.66, 'Вы просто читаете вместе с ним.'],
    [111.94, 'Напишите *ИСТОРИЯ* —'], [113.36, 'и я пришлю промокод.'], [114.64, 'С ним вы уже сейчас *бесплатно*'], [115.88, 'создадите первые страницы сказки,'],
    [117.7, 'где герой — ваш ребёнок.'], [119.08, 'А всю книжку — со скидкой *20%.*'], [121.0, null],
    [121.28, 'А пока отправьте подруге,'], [123.18, 'которая проходит через развод.'], [125.4, null],
    [125.62, 'Сама она точно не попросит.'], [127.6, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 430, z: 1.3, sheet: 1 }, { t: 2.2, x: 540, y: 450, z: 1.25 }, { t: 3.4, x: 540, y: 760, z: 1.0 }, { t: 6.2, x: 540, y: 770, z: 1.04, e: sine },
    { t: 7.1, x: 540, y: 2490, z: 1, dip: .3 }, { t: 13.0, x: 540, y: 2500, z: 1.04, e: sine },
    { t: 14.0, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 29.9, x: 1740, y: 2500, z: 1.03, e: sine },
    { t: 30.9, x: 1740, y: 4190, z: 1, dip: .3 }, { t: 43.4, x: 1740, y: 4200, z: 1.03, e: sine },
    { t: 44.3, x: 540, y: 4190, z: 1, dip: .3 }, { t: 57.0, x: 540, y: 4200, z: 1.03, e: sine },
    { t: 57.9, x: 540, y: 5890, z: 1, dip: .3 }, { t: 75.75, x: 540, y: 5895, z: 1.03, e: sine },
    { t: 76.4, x: 540, y: 790, z: 1, sheet: 2 }, { t: 90.8, x: 540, y: 800, z: 1.03, e: sine },
    { t: 91.7, x: 540, y: 2490, z: 1, dip: .3 }, { t: 104.3, x: 540, y: 2500, z: 1.03, e: sine },
    { t: 105.1, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 111.5, x: 1740, y: 2500, z: 1.03, e: sine },
    { t: 112.3, x: 1740, y: 4190, z: .98, dip: .25 }, { t: 127, x: 1740, y: 4190, z: .98 }, { t: DURV, x: 1740, y: 4180, z: 1.03, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

const LINKS = [
  { sheet: 1, t0: 6.2, fn: c => dotted(c, 'M 540 1360 C 620 1500 460 1700 540 1900', A(6.2, 6.9), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 13.0, fn: c => dotted(c, 'M 960 2720 C 1050 2760 1150 2660 1290 2720', A(13.0, 13.7), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 29.9, fn: c => dotted(c, 'M 1740 3000 C 1820 3200 1660 3450 1740 3680', A(29.9, 30.6), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 43.4, fn: c => dotted(c, 'M 1300 4720 C 1200 4780 1080 4660 950 4720', A(43.4, 44.0), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 57.0, fn: c => dotted(c, 'M 540 4740 C 620 4950 460 5200 540 5380', A(57.0, 57.6), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 90.8, fn: c => dotted(c, 'M 540 1300 C 620 1450 460 1650 540 1880', A(90.8, 91.4), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 104.3, fn: c => dotted(c, 'M 960 2900 C 1050 2950 1150 2850 1290 2900', A(104.3, 104.9), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 111.5, fn: c => dotted(c, 'M 1740 3000 C 1820 3200 1660 3450 1740 3680', A(111.5, 112.1), { col: VIO2, w: 6, head: true }) },
];
[6.2, 13.0, 29.9, 43.4, 57.0, 90.8, 104.3, 111.5].forEach(t => sfx(t, 'whoosh'));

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
function solid(c, d, col, a = 1) { if (DRY) return; c.save(); c.globalAlpha *= a; c.fillStyle = col; c.fill(new Path2D(d)); c.restore(); }
// птица: o.col — цвет, o.flip — смотрит влево, o.p — прорисовка
const BIRD = 'M -58 6 C -58 -40 30 -52 52 -14 C 64 6 54 40 10 46 C -30 50 -58 36 -58 6 Z';
function bird(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s * (o.flip ? -1 : 1), s); if (o.alpha != null) c.globalAlpha = o.alpha;
  fill(c, BIRD, clamp(p * 2 - .6), { col: o.col || PINK, gap: 8, hand: false });
  stroke(c, BIRD + ' M -58 0 L -84 -14 L -78 8 Z', clamp(p * 1.6), { w: 4.5 / s, hand: false });
  stroke(c, 'M -20 4 C -6 22 18 22 28 4', clamp(p * 2 - .8), { w: 4 / s, hand: false });
  if (p > .6 && !DRY) {
    c.fillStyle = '#F5A623'; c.beginPath(); c.moveTo(52, -24); c.lineTo(78, -16); c.lineTo(52, -6); c.closePath(); c.fill(); c.strokeStyle = INK; c.lineWidth = 3 / s; c.stroke();
    const bl = blinkAt(T, (o.seed || 2) + 5);
    c.fillStyle = INK; c.beginPath(); c.ellipse(30, -22, 6, 7 * (1 - bl * .9), 0, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(32, -25, 2, 0, 7); c.fill();
    c.globalAlpha *= .5; c.fillStyle = PINK; c.beginPath(); c.ellipse(26, -4, 8, 5, 0, 0, 7); c.fill();
  }
  c.restore();
}
// птенец: жёлтый, с лицом ребёнка из фото (o.photo) или нарисованным
function chick(c, x, y, s, o = {}) {
  const p = o.p ?? 1; if (p <= 0) return;
  c.save(); c.translate(x, y); c.scale(s, s); if (o.alpha != null) c.globalAlpha = o.alpha;
  const B = 'M -44 0 C -44 -48 44 -48 44 0 C 44 40 -44 40 -44 0 Z';
  fill(c, B, clamp(p * 2 - .6), { col: YEL, gap: 7, hand: false });
  stroke(c, B + ' M -44 -4 C -60 -16 -60 6 -46 8 M 44 -4 C 60 -16 60 6 46 8', clamp(p * 1.6), { w: 4 / s, hand: false });
  if (p > .6 && !DRY) {
    if (o.photo && IMG.kid) {
      c.save(); c.beginPath(); c.arc(0, -8, 30, 0, 7); c.clip(); c.drawImage(IMG.kid, 60, 140, 320, 320, -32, -40, 64, 64); c.restore();
      c.strokeStyle = INK; c.lineWidth = 3 / s; c.beginPath(); c.arc(0, -8, 30, 0, 7); c.stroke();
      c.fillStyle = '#F5A623'; c.beginPath(); c.moveTo(-6, 22); c.lineTo(6, 22); c.lineTo(0, 30); c.closePath(); c.fill();
    } else {
      c.fillStyle = INK; c.beginPath(); c.arc(-14, -10, 5, 0, 7); c.arc(14, -10, 5, 0, 7); c.fill();
      c.fillStyle = '#F5A623'; c.beginPath(); c.moveTo(-8, 2); c.lineTo(8, 2); c.lineTo(0, 12); c.closePath(); c.fill();
    }
    stroke(c, 'M -2 -48 C -8 -62 6 -66 4 -54', 1, { w: 3.5 / s, hand: false });
  }
  c.restore();
}
const NEST = 'M -86 -6 C -80 40 80 40 86 -6 C 60 4 -60 4 -86 -6 Z';
function nest(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  fill(c, NEST, clamp(p * 2 - 1), { col: WOOD, gap: 8, hand: false });
  stroke(c, NEST + ' M -70 10 C -30 2 30 18 70 6 M -60 20 C -20 12 30 26 60 16', clamp(p * 2), { w: 4.5 / s, hand: false });
  c.restore();
}

// ===================== СЦЕНА 1: хук =====================
const HOUSE_L = 'M 540 700 L 330 860 L 330 1150 L 540 1150';
const HOUSE_R = 'M 540 700 L 750 860 L 750 1150 L 540 1150';
function S1(c) {
  const t = T;
  write(c, 'В 4 ГОДА', 540, 330, A(0.05, 0.95), { size: 120 });
  write(c, 'ребёнок считает себя', 540, 440, A(1.0, 2.1), { size: 64 });
  const oP = { size: 100, col: RED }; const wP = measure(c, 'ПРИЧИНОЙ ВСЕГО', oP);
  hilite(c, 540 - wP / 2 - 10, 540 + wP / 2 + 10, 530, 54, A(3.4, 3.8));
  write(c, 'ПРИЧИНОЙ ВСЕГО', 540, 560, A(2.14, 3.4), oP);
  // дом раскалывается
  const sp = ease(A(5.5, 6.3));
  c.save(); c.translate(-sp * 60, 0); c.rotate(-sp * .03);
  stroke(c, HOUSE_L + ' M 400 930 L 480 930 L 480 1010 L 400 1010 Z', A(3.5, 4.1), { w: 6, bleed: true }); c.restore();
  c.save(); c.translate(sp * 60, 0); c.rotate(sp * .03);
  stroke(c, HOUSE_R + ' M 600 1150 L 600 1030 L 680 1030 L 680 1150', A(4.1, 4.6), { w: 6, bleed: true }); c.restore();
  if (sp > 0) stroke(c, 'M 540 700 L 520 800 L 560 880 L 515 980 L 555 1060 L 535 1150', A(5.38, 5.6), { col: RED, w: 6 });
  drawKid(c, 540, 1000, .55, { pose: 'stand', mood: t > 5.4 ? 'sad' : 'cautious', look: [0, .2], p: A(4.4, 4.9) });
  if (t > 4.9 && t < 5.6) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; stroke(c, `M ${540 + Math.cos(a) * 120} ${960 + Math.sin(a) * 120} L ${540 + Math.cos(a) * 90} ${960 + Math.sin(a) * 90}`, A(4.9 + i * .03, 5.0 + i * .03), { w: 4, hand: false, col: COR }); }
  const oR = { size: 96, col: RED }; write(c, 'ДАЖЕ РАЗВОДА', 540, 1290, A(5.38, 6.2), oR);
}
sfx(0.05, 'pencil', .5); sfx(2.14, 'dun'); sfx(3.4, 'chime', 1); sfx(4.9, 'pop'); sfx(5.5, 'scratch'); sfx(5.6, 'thump');

// ===================== СЦЕНА 2: кухня / комната =====================
const CLOUDT = 'M 600 520 C 560 510 562 440 610 432 C 610 380 690 360 725 392 C 752 340 850 344 862 396 C 914 390 948 440 918 482 C 958 512 928 574 876 564 C 856 606 770 606 748 574 C 716 606 636 596 636 560 C 604 566 586 536 600 520';
function S2(c) {
  const t = T;
  write(c, 'кухня', 270, 360, A(7.3, 7.8), { font: 'neu', size: 48, col: PENCIL, pencil: true });
  stroke(c, 'M 90 1180 L 90 420 L 450 420 L 450 1180', A(6.8, 7.4), { w: 6, bleed: true });
  if (t > 7.4) solid(c, 'M 96 426 L 444 426 L 444 1176 L 96 1176 Z', 'rgba(255,214,120,.35)', A(7.4, 7.7));
  // ссора шёпотом
  bubble(c, 210, 600, 220, 110, 200, 700, A(7.9, 8.2));
  stroke(c, scribble(140, 280, 600, 16, 8), A(8.2, 8.6), { col: RED, w: 5 });
  bubble(c, 340, 820, 200, 100, 330, 910, A(8.6, 8.9));
  stroke(c, scribble(276, 404, 820, 14, 7), A(8.9, 9.3), { col: RED, w: 5 });
  write(c, 'шш…', 230, 1040, A(8.6, 9.0), { font: 'note', size: 46, col: PENCIL });
  // стена
  stroke(c, 'M 520 400 L 518 1200', A(9.3, 9.6), { w: 10, col: '#9a958e' });
  // комната
  write(c, 'комната', 780, 360, A(9.6, 10.1), { font: 'neu', size: 48, col: PENCIL, pencil: true });
  stroke(c, 'M 600 1180 L 602 1060 C 604 1030 640 1030 642 1060 L 642 1110 L 960 1108 L 962 1180', A(9.7, 10.1), { w: 5 });
  drawKid(c, 720, 1030, .75, { pose: 'head', mood: t > 10.9 ? 'sad' : 'cautious', look: [-.7, -.2], p: A(9.8, 10.4) });
  const BL = 'M 680 1090 C 760 1074 860 1080 958 1082 L 960 1140 C 860 1146 760 1144 682 1142 C 678 1120 678 1104 680 1090';
  stroke(c, BL, A(10.4, 10.6), { w: 5, hand: false }); fill(c, BL + ' Z', A(10.6, 10.8), { col: VIO2, gap: 12, hand: false });
  // мысли ребёнка
  if (t > 10.6) solid(c, CLOUDT + ' Z', '#FFFDF7', A(10.6, 10.8));
  stroke(c, CLOUDT + ' M 700 640 C 690 628 712 620 714 634 M 700 690 C 694 682 708 676 710 686', A(10.6, 10.95), { w: 5 });
  write(c, 'папа ушёл,', 760, 450, A(10.92, 11.6), { font: 'note', size: 36 });
  write(c, 'потому что', 760, 494, A(11.7, 12.1), { font: 'note', size: 36 });
  write(c, 'я плохо себя вёл', 760, 540, A(12.08, 13.0), { font: 'note', size: 36, col: RED });
  if (t > 11.6) { tear(c, 700, 1050, ((t - 11.6) % 1.6) / 1.6); tear(c, 745, 1050, ((t - 12.2) % 1.6) / 1.6); }
}
function tear(c, x, y, k) { if (DRY || k <= 0) return; c.save(); c.globalAlpha = .85 * clamp(k * 3) * (1 - clamp((k - .8) * 5)); c.fillStyle = BLU; const yy = y + k * 50; c.beginPath(); c.moveTo(x, yy - 12); c.quadraticCurveTo(x - 8, yy + 2, x, yy + 5); c.quadraticCurveTo(x + 8, yy + 2, x, yy - 12); c.fill(); c.restore(); }
sfx(6.8, 'pencil', .6); sfx(8.2, 'scratch', .6); sfx(8.9, 'scratch', .6); sfx(9.3, 'thump'); sfx(10.6, 'pop'); sfx(12.08, 'dun');

// ===================== СЦЕНА 3: эгоцентризм =====================
const ORB = [['sun', 17.8], ['heart', 18.3], ['house', 18.8], ['star', 19.3]];
function orbIcon(c, kind, x, y) {
  if (kind === 'sun') { star(c, x, y, 26, 1, { hand: false, fillCol: YEL }); }
  if (kind === 'heart') heart(c, x, y, 22, 1, { hand: false });
  if (kind === 'house') { fill(c, `M ${x - 26} ${y + 24} L ${x - 26} ${y - 4} L ${x} ${y - 28} L ${x + 26} ${y - 4} L ${x + 26} ${y + 24} Z`, 1, { col: COR, gap: 6, hand: false }); stroke(c, `M ${x - 26} ${y + 24} L ${x - 26} ${y - 4} L ${x} ${y - 28} L ${x + 26} ${y - 4} L ${x + 26} ${y + 24} Z`, 1, { w: 4, hand: false }); }
  if (kind === 'star') star(c, x, y, 20, 1, { hand: false, fillCol: VIO2 });
  if (kind === 'storm') {
    fill(c, `M ${x - 40} ${y} C ${x - 44} ${y - 30} ${x - 10} ${y - 40} ${x} ${y - 24} C ${x + 14} ${y - 44} ${x + 48} ${y - 30} ${x + 40} ${y} Z`, 1, { col: '#7d7a86', gap: 6, hand: false });
    stroke(c, `M ${x - 40} ${y} C ${x - 44} ${y - 30} ${x - 10} ${y - 40} ${x} ${y - 24} C ${x + 14} ${y - 44} ${x + 48} ${y - 30} ${x + 40} ${y} Z M ${x} ${y + 2} L ${x - 10} ${y + 26} L ${x + 4} ${y + 24} L ${x - 6} ${y + 46}`, 1, { w: 4, hand: false });
  }
}
function S3(c) {
  const t = T;
  card(c, 520, 320, 780, 96, -.02, A(13.4, 13.8), (cc) => write(cc, 'детский эгоцентризм', 0, 14, A(14.44, 15.8), { font: 'type', size: 46, hand: false }));
  if (t > 13.4) { tape(c, 150, 284, 90, -.5); tape(c, 880, 292, 90, .45); }
  write(c, 'до 6–7 лет', 540, 470, A(16.5, 17.4), { size: 60, col: VIO });
  const cx = 540, cy = 720, R = 210;
  stroke(c, ellipsePath(cx, cy, R, R * .62, 1.02, -1.6, 7), A(17.6, 18.2), { col: PENCIL, w: 3, pencil: true });
  drawKid(c, cx, cy, .95, { pose: 'head', mood: t > 28.4 ? 'sad' : t > 20.6 ? 'cautious' : 'happy', look: t > 20.6 ? [.6, .5] : [0, 0], p: A(17.0, 17.7) });
  const items = ORB.concat([['storm', 20.5]]);
  items.forEach(([k, t0], i) => {
    if (t < t0) return; const pk = popK(t0, .4);
    const a = i / items.length * 6.28 + (t - 17.6) * .55;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * .62;
    c.save(); c.translate(x, y); c.scale(clamp(pk.s, 0, 1.2), clamp(pk.s, 0, 1.2)); c.translate(-x, -y); orbIcon(c, k, x, y); c.restore();
  });
  write(c, 'и всё плохое — тоже', 540, 960, A(20.5, 21.6), { font: 'note', size: 44, col: RED });
  // «у нас всё хорошо»
  const fa = 1 - A(26.8, 27.3);
  if (fa > 0) { c.save(); c.globalAlpha = fa;
    bubble(c, 540, 1080, 520, 100, 520, 1150, A(22.6, 23.0));
    write(c, '«У нас всё хорошо!»', 540, 1096, A(22.9, 24.0), { font: 'note', size: 44 });
    stroke(c, scribble(310, 770, 1084, 14, 15), A(24.5, 25.1), { col: RED, w: 7 });
    c.restore(); }
  write(c, 'правду мне не скажут…', 540, 1080, A(27.62, 28.8), { font: 'note', size: 46, col: VIO });
  const oV = { size: 104, col: RED }; const wV = measure(c, 'ВИНОВАТ — Я', oV);
  write(c, 'ВИНОВАТ — Я', 540, 1210, A(29.04, 29.8), oV);
  circleAround(c, 540, 1176, wV / 2 + 30, 74, A(29.7, 30.1), { col: RED, w: 7 });
}
for (let i = 0; i < 19; i++) sfx(14.44 + i * .07, 'type'); sfx(13.4, 'tape'); ORB.forEach(([k, t0]) => sfx(t0, 'pop', .7)); sfx(20.5, 'dun'); sfx(22.6, 'pop'); sfx(24.5, 'scratch'); sfx(29.04, 'dun'); sfx(29.7, 'chime', 1);

// ===================== СЦЕНА 4: три фразы =====================
function S4(c) {
  const t = T;
  write(c, 'ЕМУ НУЖНО УСЛЫШАТЬ', 520, 320, A(30.22, 31.4), { size: 70 });
  const o3 = { size: 110, col: VIO }; const w3 = measure(c, '3 ФРАЗЫ', o3);
  underline(c, 540 - w3 / 2, 540 + w3 / 2, 450, A(32.4, 32.8), { col: YEL, w: 16 });
  write(c, '3 ФРАЗЫ', 540, 430, A(31.8, 32.4), o3);
  const ROWS = [
    [33.26, 'Это не из-за тебя', GRN],
    [35.04, 'Любить и маму, и папу — можно', GRN],
  ];
  ROWS.forEach(([t0, txt, col], i) => {
    card(c, 540, 580 + i * 150, 900, 116, [-.012, .01][i], A(t0, t0 + .35), (cc) => {
      write(cc, String(i + 1), -400, 20, 1, { size: 70, col: VIO, hand: false });
      write(cc, txt, 30, 18, A(t0 + .3, t0 + 1.6), { size: i ? 48 : 56, hand: false });
    });
  });
  // третья — секрет
  card(c, 540, 880, 900, 116, -.015, A(38.46, 38.8), (cc) => {
    write(cc, '3', -400, 20, 1, { size: 70, col: VIO, hand: false });
    if (!DRY) { cc.save(); cc.fillStyle = 'rgba(155,107,224,.18)'; cc.fillRect(-340, -40, 700, 80); cc.restore(); }
    write(cc, '? ? ?', 0, 22, A(38.8, 39.4), { size: 64, col: VIO, hand: false });
  });
  write(c, 'скажу в конце — самая важная', 540, 1000, A(39.0, 40.4), { font: 'note', size: 40, col: COR });
  if (t > 40.3) star(c, 900, 960, 22, popK(40.3).k, { hand: false });
  // прямые слова
  drawKid(c, 230, 1170, .85, { pose: 'head', mood: 'cautious', look: [.6, -.3], p: A(41.0, 41.6) });
  write(c, 'прямые слова?', 600, 1160, A(42.0, 43.0), { font: 'note', size: 48, col: PENCIL });
  [[330, 1080, 42.3], [360, 1130, 42.6]].forEach(([x, y, t0]) => { if (t > t0) { const k = popK(t0); write(c, '?', x, y, 1, { size: 60 * k.s, col: VIO, hand: false, alpha: k.a }); } });
}
sfx(30.22, 'pencil', .6); sfx(31.8, 'chime', 1); sfx(33.26, 'pop'); sfx(33.6, 'chime', 2); sfx(35.04, 'pop'); sfx(35.4, 'chime', 3); sfx(38.46, 'pop'); sfx(40.3, 'pop'); sfx(42.3, 'pop', .6);

// ===================== СЦЕНА 5: птенец с двумя гнёздами =====================
const TRUNK = 'M 690 1270 C 700 1060 676 880 696 520 M 742 1270 C 734 1060 752 880 732 520 M 700 820 C 620 790 540 800 470 790 M 728 680 C 800 640 880 640 960 630';
function S5(c) {
  const t = T;
  write(c, 'он думает', 300, 330, A(43.98, 44.6), { size: 64 });
  write(c, 'КАРТИНКАМИ', 560, 440, A(44.62, 45.4), { size: 96, col: VIO });
  photo(c, IMG.zink, 240, 700, 290, 290, -.05, A(46.4, 47.0), { bottom: 20 });
  write(c, 'Т. Зинкевич-', 240, 920, A(46.68, 47.4), { font: 'note', size: 36 });
  write(c, 'Евстигнеева', 240, 966, A(47.2, 47.9), { font: 'note', size: 36 });
  write(c, 'сказкотерапия', 240, 1040, A(45.7, 46.5), { font: 'type', size: 34, hand: false });
  // дерево
  stroke(c, TRUNK, A(48.2, 49.2), { w: 7, bleed: true });
  fill(c, 'M 690 1270 C 700 1060 676 880 696 520 L 732 520 C 752 880 734 1060 742 1270 Z', A(49.0, 49.3), { col: '#C79A63', gap: 10, hand: false });
  nest(c, 500, 780, 1.0, A(49.66, 50.1));
  nest(c, 920, 620, 1.0, A(49.9, 50.4));
  // птицы
  bird(c, 500, 730, .8, { col: PINK, p: A(50.9, 51.5), seed: 1 });
  bird(c, 920, 570, .8, { col: BLU, flip: true, p: A(51.3, 51.9), seed: 4 });
  // птенец летает между гнёздами
  if (t > 49.6) {
    const ph = (t - 49.6) * .5;
    const k = (Math.sin(ph * Math.PI) + 1) / 2;
    const x = lerp(560, 860, k), y = 900 - Math.abs(Math.sin(ph * Math.PI)) * 40;
    chick(c, x, y + Math.sin(t * 7) * 6, .85, { p: A(49.6, 50.2) });
  }
  if (t > 53.1) { heart(c, 600, 690, 20, popK(53.1).k, { hand: false }); heart(c, 820, 540, 20, popK(53.3).k, { hand: false }); }
  write(c, 'злодея нет', 540, 1180, A(54.48, 55.3), { size: 68, col: GRN });
  write(c, 'ни мама, ни папа не плохие', 540, 1260, A(55.42, 57.0), { font: 'note', size: 42 });
}
sfx(43.98, 'chime', 1); sfx(46.4, 'tape'); sfx(48.2, 'pencil', .8); sfx(49.66, 'pop'); sfx(49.9, 'pop'); sfx(50.9, 'pop'); sfx(51.3, 'pop'); sfx(53.1, 'chime', 3); sfx(54.48, 'chime', 2);

// ===================== СЦЕНА 6: третья фраза, ноша, психолог =====================
const ROCK = 'M -110 20 C -126 -40 -70 -96 0 -92 C 74 -98 124 -40 112 18 C 104 64 -96 66 -110 20 Z';
function S6(c) {
  const t = T;
  write(c, 'ТРЕТЬЯ ФРАЗА:', 520, 300, A(57.86, 58.9), { size: 76 });
  card(c, 540, 470, 920, 200, .012, A(59.2, 59.6), (cc) => {
    write(cc, 'Взрослые решают', 0, -18, A(59.4, 60.6), { size: 72, col: VIO, hand: false });
    write(cc, 'взрослые дела', 0, 62, A(60.7, 61.8), { size: 72, col: VIO, hand: false });
  });
  if (t > 61.8) { star(c, 100, 400, 24, popK(61.8).k, { hand: false }); star(c, 980, 540, 20, popK(62.0).k, { hand: false }); }
  // ноша
  const out = ease(A(66.0, 66.5));
  if (out < 1) {
    c.save(); c.globalAlpha = 1 - out;
    const lift = ease(A(63.6, 65.2));
    drawKid(c, 540, 880, .9, { pose: 'stand', mood: lift > .6 ? 'happy' : 'sad', look: lift > .6 ? [0, -.5] : [0, .6], p: A(62.6, 63.2) });
    c.save(); c.translate(540 + lift * 720, 770 - lift * 120); c.rotate(lift * .6); c.scale(1 - lift * .3, 1 - lift * .3);
    fill(c, ROCK, A(62.9, 63.2), { col: '#9a958e', gap: 12, hand: false }); stroke(c, ROCK, A(62.7, 63.0), { w: 6, hand: false });
    write(c, 'ВИНА', 0, 0, A(63.0, 63.4), { size: 56, col: '#fff', stroke: INK, strokeW: 6, hand: false });
    c.restore();
    if (lift > 0) for (let i = 0; i < 8; i++) sparkle(c, 540 + nz(i * 4) * 220, 900 - lift * 300 + nz(i * 7) * 120, 12, lift * (1 - A(65.6, 66)), i % 2 ? YEL : VIO2);
    c.restore();
  }
  // когда к психологу
  if (t > 66.3) {
    card(c, 540, 850, 900, 560, -.01, A(66.3, 66.7), (cc) => {
      write(cc, 'Если ребёнок:', -400, -200, 1, { font: 'neu', size: 44, col: PENCIL, align: 'left', hand: false });
      write(cc, '• перестал есть', -380, -120, A(66.84, 67.6), { size: 54, align: 'left' });
      write(cc, '• снова мочится ночью', -380, -40, A(67.86, 68.9), { size: 54, align: 'left' });
      write(cc, 'сказка — внутренняя опора', 0, 60, A(71.1, 73.3), { size: 56, col: VIO, hand: false });
      write(cc, 'но нужен ПСИХОЛОГ', 0, 170, A(74.42, 75.4), { size: 66, col: RED });
    });
    if (t > 73.3) heart(c, 950, 900, 22, popK(73.3).k, { hand: false, fillCol: VIO2 });
  }
}
sfx(57.86, 'chime', 1); sfx(59.2, 'tape'); sfx(61.8, 'chime', 3); sfx(62.7, 'thump'); sfx(63.6, 'magic'); sfx(66.3, 'pop'); sfx(73.3, 'pop'); sfx(74.42, 'stamp'); sfx(75.75, 'flip');

// ===================== СЦЕНА 7 (лист 2): анкета =====================
function S7(c) {
  const t = T;
  write(c, 'КАК ЭТО РАБОТАЕТ', 500, 320, A(76.6, 77.8), { size: 76 });
  if (t > 79.7) write(c, 'Имя:', 110, 450, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(79.6, 79.8) });
  stroke(c, 'M 220 464 L 640 460', A(79.6, 79.8), { pencil: true, hand: false });
  write(c, 'Арман', 240, 446, A(80.08, 80.8), { size: 76, col: VIO, align: 'left' });
  if (t > 80.9) write(c, 'Возраст:', 110, 560, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(80.9, 81.1) });
  stroke(c, 'M 300 574 L 640 570', A(80.9, 81.1), { pencil: true, hand: false });
  write(c, '4 года', 330, 556, A(81.1, 81.7), { size: 72, col: VIO, align: 'left' });
  if (t > 81.7) write(c, 'Что изменилось в семье?', 110, 680, 1, { font: 'neu', size: 46, col: PENCIL, align: 'left', hand: false, alpha: A(81.7, 81.9) });
  stroke(c, 'M 110 780 L 900 776', A(81.9, 82.1), { pencil: true, hand: false });
  write(c, 'мы с папой развелись…', 130, 762, A(82.1, 83.6), { size: 60, col: VIO, align: 'left' });
  // фото
  dotted(c, 'M 700 380 L 920 380 L 920 600 L 700 600 L 700 380', A(83.7, 84.0), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
  photo(c, IMG.kid, 810, 490, 190, 190, .05, A(84.0, 84.5), { src: [60, 140, 320, 320], border: 9, bottom: 26 });
  // сайт пишет
  card(c, 540, 930, 820, 110, -.015, A(85.5, 85.85), (cc) => write(cc, 'сайт пишет уникальную историю', 0, 14, A(85.9, 88.0), { font: 'type', size: 38, hand: false }));
  [['для ребёнка', 290, 89.3], ['для мамы', 770, 90.4]].forEach(([lab, x, t0]) => {
    card(c, x, 1100, 380, 100, [-.03, .03][x > 500 ? 1 : 0], A(t0, t0 + .35), (cc) => write(cc, lab, 0, 16, 1, { size: 52, col: VIO, hand: false }));
  });
  write(c, 'или', 530, 1114, A(90.1, 90.4), { font: 'neu', size: 40, col: PENCIL });
}
sfx(76.6, 'chime', 1); sfx(80.08, 'pencil', .5); sfx(81.1, 'pencil', .5); sfx(82.1, 'pencil', .8); sfx(84.0, 'tape'); for (let i = 0; i < 26; i++) sfx(85.9 + i * .08, 'type'); sfx(89.3, 'pop'); sfx(90.4, 'pop');

// ===================== СЦЕНА 8: птенец с лицом ребёнка спрашивает =====================
function S8(c) {
  const t = T;
  stroke(c, TRUNK, A(91.3, 92.0), { w: 7, bleed: true });
  fill(c, 'M 690 1270 C 700 1060 676 880 696 520 L 732 520 C 752 880 734 1060 742 1270 Z', A(91.9, 92.2), { col: '#C79A63', gap: 10, hand: false });
  nest(c, 500, 780, 1.0, A(92.0, 92.3)); nest(c, 920, 620, 1.0, A(92.1, 92.4));
  bird(c, 500, 730, .8, { col: PINK, p: A(92.2, 92.7), seed: 1 });
  bird(c, 920, 570, .8, { col: BLU, flip: true, p: A(92.3, 92.8), seed: 4 });
  const k = popK(92.72, .5);
  if (t > 92.72) { chick(c, 330, 1170, 1.5 * clamp(k.s, 0, 1.2), { photo: true }); }
  write(c, 'это он!', 140, 1300, A(93.4, 94.0), { font: 'note', size: 42, col: VIO });
  bubble(c, 320, 960, 440, 130, 330, 1090, A(94.62, 95.1));
  write(c, 'Это из-за меня?', 320, 976, A(95.5, 97.0), { size: 60 });
  // ответы
  bubble(c, 300, 560, 380, 110, 440, 700, A(98.16, 98.5), '#FFEFF3');
  write(c, 'Нет, малыш!', 300, 576, A(98.5, 99.4), { font: 'note', size: 46, col: COR });
  bubble(c, 820, 400, 440, 140, 900, 520, A(99.42, 99.8), '#EAF4FF');
  write(c, 'Мы оба', 820, 384, A(99.8, 100.4), { font: 'note', size: 44, col: BLU });
  write(c, 'тебя любим', 820, 438, A(100.4, 101.3), { font: 'note', size: 44, col: BLU });
  if (t > 101.3) { heart(c, 1010, 330, 20, popK(101.3).k, { hand: false }); }
  // три фразы внутри
  if (t > 102.28) {
    card(c, 800, 1130, 400, 230, .02, A(102.28, 102.6), (cc) => {
      ['не из-за тебя', 'любить обоих — можно', 'взрослые дела'].forEach((s2, i) => {
        stroke(cc, `M -200 ${-60 + i * 62} L -186 ${-46 + i * 62} L -160 ${-78 + i * 62}`, A(102.6 + i * .4, 102.8 + i * .4), { col: GRN, w: 7 });
        write(cc, s2, -140, -50 + i * 62, A(102.8 + i * .4, 103.2 + i * .4), { font: 'note', size: 32, align: 'left', hand: false });
      });
    });
  }
}
sfx(91.3, 'pencil', .6); sfx(92.72, 'magic'); sfx(94.62, 'pop'); sfx(98.16, 'pop'); sfx(98.5, 'chime', 2); sfx(99.42, 'pop'); sfx(99.8, 'chime', 3); sfx(101.3, 'pop'); [102.6, 103.0, 103.4].forEach((t, i) => sfx(t, 'chime', 4 + i));

// ===================== СЦЕНА 9: читаете вместе =====================
const OBK = 'M 330 820 C 400 790 470 790 540 820 C 610 790 680 790 750 820 L 750 960 C 680 930 610 930 540 960 C 470 930 400 930 330 960 Z';
function S9(c) {
  const t = T;
  write(c, 'слова уже написаны', 520, 320, A(107.84, 109.0), { size: 70 });
  write(c, 'мягко и без злодеев', 540, 420, A(109.0, 110.0), { font: 'note', size: 46, col: VIO });
  if (t > 110.0) heart(c, 860, 400, 22, popK(110.0).k, { hand: false });
  // не подбирать слова — зачёркнутые черновики
  const fa = 1 - A(107.4, 107.9);
  if (fa > 0) { c.save(); c.globalAlpha = fa;
    bubble(c, 720, 560, 460, 150, 450, 640, A(104.8, 105.1));
    write(c, 'как ему сказать?..', 720, 578, A(105.0, 105.9), { font: 'note', size: 48, col: PENCIL });
    stroke(c, scribble(540, 900, 566, 16, 13), A(106.5, 107.1), { col: RED, w: 7 });
    c.restore(); }
  drawMom(c, 330, 700, .8, { p: A(104.8, 105.4), mood: t > 110.6 ? 'calm' : 'tired', look: [.5, .5] });
  drawKid(c, 720, 760, .9, { pose: 'head', mood: 'happy', look: [-.3, .6], p: A(110.8, 111.3) });
  if (t > 110.8 && !DRY) solid(c, OBK, '#FFFEFA', A(110.8, 111.0));
  stroke(c, OBK + ' M 540 820 L 540 960', A(110.8, 111.2), { w: 5 });
  if (t > 111.2) { const g = A(111.2, 111.6); for (let i = 0; i < 6; i++) sparkle(c, 540 + Math.cos(i + t) * 160, 860 + Math.sin(i * 2 + t) * 60 - 60, 10, g, i % 2 ? YEL : VIO2); }
}
sfx(104.8, 'pencil', .5); sfx(106.5, 'scratch'); sfx(107.84, 'chime', 1); sfx(110.0, 'pop'); sfx(110.8, 'magic');

// ===================== СЦЕНА 10: призыв =====================
const TAG = 'M 640 700 L 900 690 L 940 740 L 945 1060 L 600 1070 L 596 760 Z';
const PLANE = 'M 0 0 L 110 -40 L 40 50 L 30 10 Z M 30 10 L 110 -40';
function S10(c) {
  const t = T;
  write(c, 'НАПИШИ', 500, 300, A(111.94, 112.6), { size: 88 });
  const oS = { size: 176, col: VIO }; const wS = measure(c, '«ИСТОРИЯ»', oS);
  circleAround(c, 500, 440, Math.max(340, wS / 2 + 24), 118, A(113.4, 113.9), { col: YEL, w: 18, mul: true, turns: 1.1 });
  write(c, '«ИСТОРИЯ»', 500, 500, A(112.7, 113.4), oS);
  circleAround(c, 500, 440, Math.max(352, wS / 2 + 36), 132, A(113.9, 114.4), { col: VIO, w: 7, a0: -2.0, seed: 9 });
  [[120, 330, 's', 22], [905, 345, 'h', 20], [100, 560, 'h', 16], [910, 560, 's', 18], [810, 240, 's', 14]].forEach(([x, y, ty, r], i) => {
    const t0 = 114.4 + i * .12; if (t < t0) return; const k = popK(t0).s;
    if (ty === 's') star(c, x, y, r * k, 1, { hand: false, w: 3.5 }); else heart(c, x, y, r * k, 1, { hand: false });
  });
  // книга «Два гнезда»
  if (t > 114.6) {
    const k = A(114.6, 115.05);
    c.save(); c.translate(330, 880); c.rotate(-.06); c.scale(lerp(1.3, 1, eo(k)), lerp(1.3, 1, eo(k))); c.globalAlpha = clamp(k * 3);
    shadowRect(c, -180, -190, 380, 390, 16 + (1 - k) * 30, 18, .35);
    if (!DRY) {
      c.fillStyle = '#efe8da'; c.fillRect(-164, -176, 352, 362);
      c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-182, -190, 356, 368, 12); c.fill();
      c.fillStyle = '#FFF8EA'; c.fillRect(-160, -168, 312, 324);
    }
    write(c, 'ДВА ГНЕЗДА', -4, -112, 1, { size: 50, col: VIO, hand: false });
    nest(c, -80, 40, .6, 1); nest(c, 80, -10, .6, 1);
    bird(c, -80, 12, .45, { col: PINK, seed: 1 }); bird(c, 80, -38, .45, { col: BLU, flip: true, seed: 4 });
    chick(c, 0, 100, .7, { photo: true });
    if (!DRY) { c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-182, -190, 16, 368); }
    c.restore();
  }
  if (t > 115.2) { const k = popK(115.2); drawKid(c, 108, 935, .56 * clamp(k.s, 0, 1.2), { pose: 'stand', mood: 'happy', look: [.6, -.3], alpha: k.a }); }
  const oF = { size: 86, col: '#C0262D' }; const wF = measure(c, 'БЕСПЛАТНО', oF);
  hilite(c, 510 - wF / 2 - 10, 510 + wF / 2 + 10, 1262, 40, A(117.5, 117.9), YEL, { alpha: .42 });
  write(c, 'Первые страницы —', 510, 1180, A(115.3, 116.5), { size: 60 });
  write(c, 'БЕСПЛАТНО', 510, 1276, A(116.6, 117.5), oF);
  fill(c, TAG, A(118.9, 119.3) >= 1 ? 1 : 0, { col: '#FFF1BF', gap: 20, hand: false, normal: true, alpha: 1 });
  stroke(c, TAG + ' M 915 728 C 905 716 922 708 926 722 C 930 734 914 740 912 730 M 920 716 C 940 690 980 670 1010 690', A(118.9, 119.3), { w: 6 });
  const r1 = write(c, '1990', 750, 836, A(119.4, 119.9), { size: 76, col: '#7d7770' }); if (r1) tenge(c, r1.x1 + 14, 836, 58, A(119.85, 120.0), '#7d7770');
  stroke(c, 'M 650 818 L 890 836', A(120.0, 120.3), { col: RED, w: 9 });
  const r2 = write(c, '1590', 730, 985, A(120.3, 120.9), { size: 108, col: RED }); if (r2) tenge(c, r2.x1 + 18, 990, 92, A(120.85, 121.1), RED);
  if (t > 119.3) {
    const k = popK(119.3, .25);
    c.save(); c.translate(820, 640); c.rotate(.12); c.scale(lerp(1.6, 1, clamp(k.s, 0, 1)), lerp(1.6, 1, clamp(k.s, 0, 1))); c.globalAlpha = k.a * .9;
    if (!DRY) { c.strokeStyle = RED; c.lineWidth = 6; c.beginPath(); c.roundRect(-126, -46, 252, 92, 14); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.roundRect(-116, -36, 232, 72, 10); c.stroke(); }
    write(c, 'СКИДКА 20%', 0, 12, 1, { size: 38, col: RED, hand: false });
    c.restore();
  }
  if (t > 121.6) {
    const fly = ease(A(121.6, 122.8));
    c.save(); c.translate(lerp(60, 860, fly), 1330 - Math.sin(fly * Math.PI) * 60); c.rotate(-.1 + fly * .15);
    if (!DRY) { c.fillStyle = '#E9F3FF'; c.fill(new Path2D('M 0 0 L 110 -40 L 40 50 L 30 10 Z')); }
    stroke(c, PLANE, 1, { w: 4.5, hand: false }); c.restore();
  }
  write(c, 'отправь подруге!', 470, 1360, A(122.2, 123.2), { size: 58, col: VIO, rot: -.02 });
  heart(c, Math.min(500 + wS / 2 + 60, 925), 300, 40, A(125.6, 126.3), { fillCol: VIO2 });
  if (t > 126.3) for (let i = 0; i < 8; i++) { const ph = t * 1.4 + i * 1.7; sparkle(c, 330 + Math.cos(i * 2.1) * 230, 880 + Math.sin(i * 1.3) * 230, 10 + 5 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2), i % 2 ? YEL : VIO2); }
}
sfx(112.7, 'chime', 1); sfx(113.4, 'chime', 2); sfx(113.9, 'chime', 3); for (let i = 0; i < 5; i++) sfx(114.4 + i * .12, 'pop', .6);
sfx(114.6, 'thump'); sfx(115.2, 'pop'); sfx(117.5, 'chime', 4); sfx(119.3, 'stamp'); sfx(120.0, 'scratch'); sfx(120.3, 'chime', 5); sfx(121.6, 'whoosh'); sfx(125.6, 'chime', 6); sfx(126.4, 'finale');

// ---------- сцены ----------
const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 6.7, fn: S2 },
  { sheet: 1, ox: 1200, oy: 1700, t0: 13.3, fn: S3 },
  { sheet: 1, ox: 1200, oy: 3400, t0: 30.2, fn: S4 },
  { sheet: 1, ox: 0, oy: 3400, t0: 43.7, fn: S5 },
  { sheet: 1, ox: 0, oy: 5100, t0: 57.4, fn: S6 },
  { sheet: 2, ox: 0, oy: 0, t0: 76.3, fn: S7 },
  { sheet: 2, ox: 0, oy: 1700, t0: 91.1, fn: S8 },
  { sheet: 2, ox: 1200, oy: 1700, t0: 104.6, fn: S9 },
  { sheet: 2, ox: 1200, oy: 3400, t0: 111.8, fn: S10 },
];
