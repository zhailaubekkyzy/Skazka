// ===== Сценарий: время, камера, сцены, субтитры, звуки =====
// Картинки этого рилса: [ключ для IMG, путь от папки рилса]
const ASSETS = [['cov','../_engine/img/bb-cover-b.jpg'],['p1','../_engine/img/bb-p1-b.jpg'],['p2','../_engine/img/bb-p2-b.jpg'],['p3','../_engine/img/bb-p3-b.jpg'],['p4','../_engine/img/bb-p4-b.jpg'],
  ['st1','../_engine/img/cartoon3d.jpg'],['st2','../_engine/img/watercolor.jpg'],['st3','../_engine/img/kz_felt.jpg']];
const DUR = 117.0, FLIP0 = 63.2, FLIP1 = 64.0;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1, r: 0, sheet: 2 };

// ---------- субтитры: [начало, конец, текст] (*слово* — подсветка) ----------
const SUBT = (() => {
  const L = [
    [0.0, 'Есть фраза, которую каждая мама'], [1.7, 'говорит перед сном,'], [2.8, 'чтобы ребёнок успокоился.'],
    [4.4, 'И как ни странно,'], [5.5, 'от неё *страх* ребёнка'], [6.8, 'только растёт.'], [8.6, null],
    [9.2, '«Там никого нет, спи».'], [11.0, 'Знакомо?'], [11.9, 'Да, нам-то говорили наоборот:'],
    [13.6, '«Спи, а то бабайка заберёт».'], [15.4, 'Но сейчас не об этом.'],
    [16.8, 'Для ребёнка четырёх лет'], [18.2, 'тень на стене —'], [19.2, 'и есть настоящий *монстр.*'],
    [20.8, 'Когда мы говорим «там никого нет»,'], [22.6, 'он слышит: «Мама мне не верит».'],
    [24.6, 'Значит, со страхом'], [25.7, 'я остаюсь *один.*'], [27.0, null],
    [27.4, 'Детские психологи делают наоборот.'], [29.4, 'Есть приём из нарративной терапии'], [31.3, 'Майкла Уайта:'],
    [32.3, 'страху дают *смешное* *имя*'], [33.8, 'и делают его героем истории.'], [35.8, null],
    [36.2, 'Например, *Бубука.*'], [37.5, 'Он живёт в шкафу'], [38.6, 'и сам боится темноты.'],
    [40.0, 'В сказке ребёнок с ним знакомится,'], [41.9, 'они вместе надувают «шарик»,'],
    [43.6, 'и с каждым выдохом'], [44.7, 'шарик становится больше,'], [46.1, 'а Бубука — маленьким'],
    [47.4, 'и не таким уж страшным.'], [49.0, null],
    [49.4, 'Это медленный, но эффективный способ'], [51.4, 'пройти через страх.'], [52.5, 'Не только для детей, кстати.'],
    [54.2, 'Такую сказку читают'], [55.3, 'минимум *семь* *вечеров* подряд.'], [57.0, 'Потому что именно повтор'],
    [58.4, 'даёт ребёнку предсказуемость.'], [60.2, 'А предсказуемость даёт'], [61.3, 'чувство *безопасности.*'], [63.0, null],
    [63.4, 'А теперь покажу, как выглядит сказка,'], [65.4, 'где к Бубуке в шкаф'], [66.6, 'заглядывает *ваш* *ребёнок.*'], [68.2, null],
    [68.6, 'Вы пишете его имя и возраст.'], [70.4, 'Загружаете фото.'], [71.6, 'Выбираете, чего он боится:'],
    [73.0, 'темноты, монстров, врача.'], [74.8, 'Выбираете стиль картинок —'], [76.2, 'от мультфильма до казахской сказки.'],
    [78.2, 'И сайт собирает книжку,'], [79.6, 'где на каждой странице'], [80.7, 'ваш ребёнок с его лицом'],
    [82.0, 'знакомится со своим страхом'], [83.5, 'и *приручает* его.'], [85.0, null],
    [85.4, 'Её можно читать с телефона'], [87.0, 'или распечатать'], [87.9, 'и сложить в маленькую книжку.'],
    [89.6, 'Задача одна:'], [90.6, 'чтобы через неделю он *засыпал* *сам,*'], [92.6, 'а вечер снова стал вашим,'],
    [94.1, 'а не дежурством на полу.'], [95.8, null],
    [96.2, 'Напишите в комментариях'], [97.5, '*ИСТОРИЯ* —'], [98.3, 'и я пришлю промокод.'],
    [99.6, 'С ним вы уже сейчас бесплатно'], [101.3, 'создадите первые страницы сказки,'], [103.0, 'где герой — ваш ребёнок.'],
    [104.5, 'А всю книжку — со скидкой *20%:*'], [106.4, 'за 1590 вместо 1990.'],
    [108.3, 'Сохраните, чтобы найти в тот вечер,'], [110.3, 'когда опять позовут'], [111.4, 'проверять под кроватью.'], [113.0, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DUR, L[i][1]]);
  return out;
})();


// ---------- голос Томирис: время голоса (V) ↔ время сцен (W) ----------
const DURV = 114.0;
const WARP = [[0,0],[7.12,9.2],[9.70,11.9],[14.06,16.8],[18.16,20.8],[21.78,24.6],[24.20,27.4],[26.10,29.4],[28.76,32.3],[33.22,36.2],[36.84,40],
  [41.46,43.6],[44.66,46.1],[48.40,49.4],[53.24,54.2],[56.36,57],[60.02,60.2],[62.8,63.2],[67.80,68.6],[71.30,71.6],[75.54,74.8],[79.08,78.2],
  [84.88,82],[88.38,85.4],[92.20,89.6],[97.58,96.2],[104.80,104.5],[107.36,108.3],[110.5,113],[DURV,DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);
const SUBT_V = (() => {
  const L = [
    [0.0, 'Есть фраза, которую каждая мама'], [2.0, 'говорит перед сном,'], [2.6, 'чтобы ребёнок успокоился.'],
    [3.98, 'И, как ни странно,'], [4.86, 'от неё *страх* ребёнка'], [5.78, 'только растёт.'], [6.9, null],
    [7.12, '«Там никого нет, спи уже».'], [8.86, 'Знакомо?'], [9.70, 'Да, нам так говорили наоборот:'],
    [11.42, '«Спи, а то бабайка заберёт».'], [12.76, 'Но сейчас не об этом.'],
    [14.06, 'Для ребёнка четырёх лет'], [15.06, 'тень на стене'], [16.52, 'есть настоящий *монстр.*'],
    [18.16, 'Когда мы говорим «там никого нет»,'], [20.02, 'он слышит: «Мама мне не верит».'],
    [21.78, 'Значит, со страхом'], [22.74, 'я остаюсь *один.*'], [23.9, null],
    [24.20, 'Детские психологи делают наоборот.'], [26.10, 'Есть приём из нарративной терапии'], [27.96, 'Майкла Уайта.'],
    [28.76, 'Страху дают *смешное* *имя*'], [30.68, 'и делают его героем истории.'], [32.9, null],
    [33.22, 'Например, *Бубука.*'], [34.26, 'Он живёт в шкафу'], [35.36, 'и сам боится темноты.'],
    [36.84, 'В сказке ребёнок с ним знакомится,'], [39.46, 'они вместе надувают «шарик»,'], [41.46, 'и с каждым выдохом'],
    [42.32, 'шарик становится больше и больше,'], [44.66, 'а Бубука становится меньше и меньше'], [46.94, 'и не таким уж и страшным.'],
    [48.40, 'Это медленный, но эффективный способ'], [51.06, 'пройти через страх.'], [52.30, 'Не только для детей, кстати.'],
    [53.24, 'Такую сказку читают'], [54.60, 'минимум *семь* *вечеров* подряд,'], [56.36, 'потому что именно повтор'],
    [57.58, 'даёт ребёнку предсказуемость,'], [60.02, 'а предсказуемость даёт'], [61.36, 'чувство *безопасности.*'], [62.8, null],
    [62.98, 'А теперь покажу, как выглядит сказка,'], [64.30, 'где к Бубуке в шкаф'], [66.22, 'заглядывает *ваш* *ребёнок.*'],
    [67.80, 'Вы пишете его имя и возраст,'], [70.02, 'загружаете фото,'], [71.30, 'выбираете, чего он боится:'],
    [73.02, 'темноты, монстров или врача, например.'], [75.54, 'Выбираете стиль картинок —'], [77.14, 'от 3D-мультфильма до казахской сказки,'],
    [79.08, 'и сайт сам собирает книжку,'], [81.44, 'где на каждой странице'], [82.82, 'ваш ребёнок с его лицом'],
    [84.88, 'знакомится со своим страхом'], [86.42, 'и *приручает* его.'], [87.9, null],
    [88.38, 'Её можно читать с телефона'], [89.76, 'или распечатать,'], [90.52, 'или заказать переплёт.'], [91.9, null],
    [92.20, 'Задача тут одна:'], [93.32, 'чтобы через неделю он *засыпал* *сам,*'], [95.62, 'а вечер снова стал вашим.'], [97.3, null],
    [97.58, 'Напишите в комментариях'], [98.36, '*ИСТОРИЯ* —'], [99.04, 'и я пришлю промокод.'],
    [99.92, 'С ним вы уже сейчас бесплатно'], [101.40, 'создадите первые страницы сказки,'], [103.26, 'где герой — ваш ребёнок.'],
    [104.80, 'А всю книжку получите'], [105.86, 'со скидкой *20%.*'], [107.36, 'Сохраните, чтобы найти в тот вечер,'],
    [109.14, 'когда опять позовут проверять.'], [110.9, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const CAM = (() => {
  const K = [
    { t: 0, x: 400, y: 860, z: 2.0, sheet: 1 }, { t: 2.4, x: 540, y: 750, z: 1.12 }, { t: 7.2, x: 540, y: 750, z: 1.12 },
    { t: 8.2, x: 690, y: 1028, z: 2.4, e: eo }, { t: 9.0, x: 690, y: 1028, z: 2.4 },
    { t: 10.2, x: 540, y: 2490, z: 1, dip: .35 }, { t: 16.0, x: 540, y: 2490, z: 1 }, { t: 27.4, x: 540, y: 2500, z: 1.04, e: sine },
    { t: 28.8, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 35.6, x: 1740, y: 2490, z: 1.03 },
    { t: 36.7, x: 1760, y: 4130, z: 1.15, dip: .3 }, { t: 43.6, x: 1760, y: 4130, z: 1.15 },
    { t: 48.6, x: 1700, y: 4140, z: 1.24, e: sine }, { t: 49.2, x: 1700, y: 4140, z: 1.24 },
    { t: 50.3, x: 540, y: 4190, z: .97, dip: .3 }, { t: 63.2, x: 540, y: 4190, z: 1.0 },
    { t: 64.0, x: 540, y: 790, z: 1, sheet: 2 }, { t: 66.0, x: 540, y: 790, z: 1 }, { t: 68.2, x: 545, y: 800, z: 1.06, e: sine },
    { t: 69.1, x: 540, y: 2490, z: 1, dip: .3 }, { t: 78.8, x: 540, y: 2490, z: 1 }, { t: 84.8, x: 510, y: 2500, z: 1.06, e: sine },
    { t: 85.9, x: 1740, y: 2490, z: 1, dip: .3 }, { t: 89.0, x: 1740, y: 2490, z: 1 }, { t: 89.8, x: 1740, y: 2820, z: 1.1 },
    { t: 95.6, x: 1740, y: 2830, z: 1.12 }, { t: 96.6, x: 1740, y: 4190, z: .98, dip: .25 }, { t: 112, x: 1740, y: 4190, z: .98 },
    { t: 117, x: 1740, y: 4180, z: 1.03, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

// ---------- звуки (время, тип, параметр) ----------
const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

// ---------- переходы-пунктиры между сценами (мировые координаты) ----------
const LINKS = [
  { sheet: 1, t0: 9.0, fn: c => dotted(c, 'M 540 1180 C 620 1350 460 1560 540 1880', A(9.0, 10.0), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 27.6, fn: c => dotted(c, 'M 950 3000 C 1050 3040 1150 2940 1290 3000', A(27.6, 28.4), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 35.7, fn: c => dotted(c, 'M 1740 2990 C 1820 3200 1660 3450 1740 3690', A(35.7, 36.5), { col: VIO2, w: 6, head: true }) },
  { sheet: 1, t0: 49.2, fn: c => dotted(c, 'M 1300 4520 C 1200 4580 1080 4460 950 4520', A(49.2, 49.9), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 68.2, fn: c => dotted(c, 'M 540 1150 C 620 1350 460 1600 540 1890', A(68.2, 68.8), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 84.8, fn: c => dotted(c, 'M 950 2640 C 1050 2690 1150 2590 1290 2640', A(84.8, 85.5), { col: VIO2, w: 6, head: true }) },
  { sheet: 2, t0: 95.6, fn: c => dotted(c, 'M 1740 3060 C 1820 3300 1660 3500 1740 3700', A(95.6, 96.3), { col: VIO2, w: 6, head: true }) },
];
[9.0, 27.6, 35.7, 49.2, 68.2, 84.8, 95.6].forEach(t => sfx(t, 'whoosh'));

// ===================== СЦЕНА 1: хук =====================
const PIL = 'M 285 880 C 268 842 300 826 350 830 C 400 826 434 838 426 872 C 432 902 330 906 285 880';
const BL1 = 'M 340 884 C 420 862 520 872 600 864 C 680 858 760 866 840 872 L 842 990 C 760 1000 520 996 356 994 C 348 950 344 914 340 884';
function S1(c) {
  const t = T;
  // под кроватью — темнота и монстр (рисуем первым, кровать поверх)
  if (t > 5.5) {
    c.save(); c.beginPath(); c.rect(254, 986, 586, 76); c.clip();
    if (!DRY) { c.fillStyle = `rgba(35,28,50,${.55 * A(5.5, 6.2)})`; c.fillRect(254, 986, 586, 76); }
    const rise = eo(A(5.7, 7.0)); const look = t < 7.6 ? [0, -.3] : t < 8.6 ? [-.6, -.2] : [0, .3];
    drawMonster(c, 690, 1067 + (1 - rise) * 90, .62, { p: 1, look });
    c.restore();
    // лапка-коготок у края
    if (t > 6.8) stroke(c, 'M 820 1062 C 836 1040 856 1046 850 1060 M 836 1060 C 850 1046 866 1052 860 1062', A(6.8, 7.1), { w: 5, hand: false });
  }
  stroke(c, PIL, A(0, .3), { w: 5, bleed: true });
  fill(c, PIL + ' Z', A(2.25, 2.6), { col: '#BFE0F5', gap: 10, hand: false });
  const scared = t > 6.2;
  drawKid(c, 372, 834, 1.0, { pose: 'head', mood: scared ? 'scared' : 'cautious', look: scared ? [.75, .6] : [.4, .2], p: A(.3, 1.2) });
  stroke(c, 'M 250 1000 L 248 760 C 250 712 330 708 332 760 L 334 912', A(1.2, 1.5), { w: 6, bleed: true });
  stroke(c, 'M 250 915 L 840 912 L 842 985 L 252 990 M 268 990 L 266 1062 M 826 986 L 828 1060', A(1.5, 1.85), { w: 6, bleed: true });
  stroke(c, 'M 110 1064 C 400 1060 700 1066 970 1060', A(1.85, 2.0), { w: 4 });
  stroke(c, BL1, A(2.0, 2.3), { w: 6, bleed: true });
  fill(c, BL1 + ' Z', A(2.3, 2.65), { col: VIO2, gap: 15 });
  if (t > 2.6) [[430, 930], [520, 960], [610, 915], [700, 955], [790, 925], [560, 905]].forEach(([x, y], i) => sparkle(c, x, y, 10, A(2.6 + i * .05, 2.8 + i * .05), '#FFE27A'));
  // надпись
  write(c, 'СПИ.', 540, 350, A(2.65, 3.15), { size: 130 });
  const o2 = { size: 104 }; const L2 = 'ТАМ НИКОГО НЕТ'; const wT = measure(c, L2, o2), wp = measure(c, 'ТАМ ', o2), ww = measure(c, 'НИКОГО', o2);
  const x0 = 540 - wT / 2;
  hilite(c, x0 + wp - 6, x0 + wp + ww + 6, 452, 60, A(4.65, 5.0));
  write(c, L2, 540, 480, A(3.2, 4.55), o2);
  circleAround(c, x0 + wp + ww / 2, 448, ww / 2 + 34, 66, A(5.05, 5.65), { col: RED, w: 8 });
  // «?!» у ребёнка
  if (t > 6.4) { const k = popK(6.4); write(c, '?!', 455, 760, 1, { size: 70 * k.s, col: RED, hand: false, alpha: k.a }); }
}
sfx(4.65, 'chime', 1); sfx(5.05, 'chime', 2); sfx(5.7, 'creep'); sfx(7.25, 'dun'); sfx(6.4, 'pop');

// ===================== СЦЕНА 2: почему не работает =====================
const BUB2 = 'M 110 300 C 100 240 200 226 300 228 C 410 226 482 246 478 300 C 482 352 400 364 300 362 L 262 412 L 258 362 C 160 362 104 350 110 300';
const CLOUD = 'M 620 700 C 580 690 584 620 630 612 C 630 560 700 540 735 570 C 760 520 850 524 860 575 C 910 570 940 620 910 660 C 950 690 920 750 870 740 C 850 780 770 780 750 750 C 720 780 640 770 640 735 C 610 740 600 712 620 700';
function S2(c) {
  const t = T;
  stroke(c, BUB2, A(9.9, 10.4), { w: 5, bleed: true });
  write(c, 'Там никого нет,', 296, 296, A(10.4, 11.0), { font: 'note', size: 42 });
  write(c, 'спи!', 296, 348, A(11.0, 11.25), { font: 'note', size: 42 });
  const momA = t < 24.6 ? 1 : t < 26.2 ? lerp(1, .22, ease(A(24.6, 25.3))) : lerp(.22, 1, ease(A(26.2, 26.8)));
  drawMom(c, 280, 560, 1.0, { p: A(11.25, 12.2), mood: 'neutral', look: [.6, .2], alpha: momA });
  // «бабайка»
  const scr = A(15.5, 16.1);
  const na = 1 - .45 * scr;
  write(c, 'а нам говорили:', 760, 280, A(12.2, 12.9), { font: 'neu', size: 38, col: PENCIL, pencil: true, alpha: na });
  write(c, '«спи, а то', 760, 336, A(13.4, 14.0), { font: 'neu', size: 42, col: PENCIL, pencil: true, alpha: na });
  write(c, 'бабайка заберёт!»', 760, 386, A(14.0, 14.9), { font: 'neu', size: 42, col: PENCIL, pencil: true, alpha: na });
  stroke(c, scribble(600, 920, 336, 40, 11), scr, { pencil: true, w: 3 });
  // разделитель
  dotted(c, 'M 540 470 C 534 700 546 900 540 1060', A(16.3, 16.75), { col: PENCIL, w: 4, gap: 20 });
  // ребёнок в кровати справа
  stroke(c, 'M 600 1040 L 602 930 C 604 900 640 900 642 930 L 642 980 L 930 978 L 932 1040', A(16.8, 17.15), { w: 5 });
  const kidMood = t > 26.6 ? 'cautious' : t > 23.4 ? 'sad' : 'scared';
  drawKid(c, 692, 926, .75, { pose: 'head', mood: kidMood, look: t > 23.4 && t < 26.6 ? [-.6, .3] : [.2, -.8], p: A(17.15, 17.9) });
  const BL = 'M 650 962 C 720 944 820 950 928 952 L 930 1008 C 840 1014 720 1012 652 1010 C 648 990 648 975 650 962';
  stroke(c, BL, A(17.15, 17.9) > .99 ? 1 : 0, { w: 5, hand: false });
  fill(c, BL + ' Z', A(17.9, 18.15), { col: VIO2, gap: 12, hand: false });
  // лампочка над мамой
  stroke(c, 'M 432 548 C 408 516 420 484 450 484 C 480 484 492 516 468 548 L 466 562 L 434 562 Z M 438 572 L 462 572 M 410 470 L 398 458 M 450 458 L 450 440 M 490 470 L 502 458', A(17.95, 18.3), { w: 4 });
  fill(c, 'M 432 548 C 408 516 420 484 450 484 C 480 484 492 516 468 548 L 466 562 L 434 562 Z', A(18.3, 18.4), { col: YEL, gap: 8, hand: false });
  // облако воображения с огромным монстром
  stroke(c, CLOUD + ' M 700 802 C 690 790 712 782 714 796 M 690 846 C 684 838 698 832 700 842', A(18.4, 18.95), { w: 5, bleed: true });
  fill(c, CLOUD + ' Z', A(18.95, 19.1), { col: '#EFE7FB', gap: 14, hand: false });
  drawMonster(c, 776, 724, .9, { p: A(18.95, 19.7), teeth: true, hand: true, look: [-.5, .6] });
  // тень на стене у мамы
  fill(c, 'M 452 650 L 492 650 L 504 712 C 508 770 492 806 472 806 C 452 806 438 770 442 712 Z', A(19.75, 20.05), { col: '#9a958e', gap: 9, alpha: .55 });
  stroke(c, 'M 472 650 C 470 632 486 628 488 640', A(19.7, 19.75), { pencil: true });
  // подписи
  write(c, 'просто тень', 270, 1112, A(20.1, 20.6), { font: 'note', size: 40 });
  arrow(c, 'M 410 1098 C 470 1076 540 1078 604 1096', A(20.6, 20.9), { w: 5 });
  write(c, 'МОНСТР!', 780, 1116, A(20.9, 21.35), { size: 64, col: RED });
  // фраза, которую зачёркиваем
  const o3 = { size: 74 }; const P3 = 'ТЕБЕ НЕЧЕГО БОЯТЬСЯ'; const w3 = measure(c, P3, o3);
  write(c, P3, 540, 1225, A(21.5, 22.6), o3);
  stroke(c, scribble(540 - w3 / 2 - 10, 540 + w3 / 2 + 10, 1205, 16, 15), A(25.3, 25.9), { col: RED, w: 7 });
  write(c, 'мама мне не верит…', 796, 862, A(22.8, 23.8), { font: 'note', size: 30, col: VIO });
  const P4 = 'Я ВИЖУ, ЧТО ТЕБЕ СТРАШНО'; const o4 = { size: 64, col: VIO }; const w4 = measure(c, P4, o4);
  underline(c, 540 - w4 / 2, 540 + w4 / 2, 1340, A(27.3, 27.75), { col: COR, w: 9 });
  write(c, P4, 540, 1322, A(26.0, 27.3), o4);
  if (t > 27.75) heart(c, 540 + w4 / 2 + 36, 1290, 18, popK(27.75).k, { hand: false });
}
sfx(9.9, 'pop'); sfx(18.4, 'pop'); sfx(19.0, 'creep', .6); sfx(20.9, 'chime', 1); sfx(25.3, 'scratch'); sfx(26.0, 'chime', 3); sfx(27.75, 'pop');

// ===================== СЦЕНА 3: Бубука =====================
function spiralPath(cx, cy, R, turns) { let d = ''; const N = Math.ceil(turns * 60); for (let i = 0; i <= N; i++) { const k = i / N, a = k * turns * Math.PI * 2, r = 6 + R * k; d += (i ? 'L ' : 'M ') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1) + ' '; } return d; }
const SPI = spiralPath(0, 0, 230, 3.2);
function S3(c) {
  const t = T;
  card(c, 540, 282, 780, 92, -.025, A(28.4, 28.75) * 1.0, (cc) => {
    write(cc, 'нарративная терапия · Майкл Уайт', 0, 12, A(28.8, 30.6), { font: 'type', size: 34, hand: false });
  });
  if (t > 28.4) { tape(c, 170, 248, 90, -.5); tape(c, 905, 262, 90, .45); }
  // спираль
  const sf = t < 32 ? 1 : lerp(1, .28, A(32, 33));
  c.save(); c.translate(540, 830); c.rotate(t > 31.9 ? (t - 31.9) * .9 : 0);
  stroke(c, SPI, A(30.6, 31.9), { col: VIO, w: 9, dbl: true, fade: sf });
  c.restore();
  // Бубука появляется из спирали
  const k = A(31.9, 32.9);
  if (k > 0) {
    const s = 1.85 * elastic(k);
    const mood = t < 34.0 ? 'surprised' : 'curious';
    const look = t < 34.4 ? [0, 0] : [Math.sin((t - 34.4) * 1.6) * .7, -.1];
    drawBubuka(c, 540, 830, s, { mood, look, squash: Math.sin(k * Math.PI * 3) * (1 - k) * .8 });
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + t; const r = 220 + 60 * Math.sin(t * 2 + i); sparkle(c, 540 + Math.cos(a) * r, 830 + Math.sin(a) * r * .9, 12 + 6 * Math.sin(t * 5 + i), (1 - A(33.4, 34.4)) * clamp(k * 3), i % 2 ? YEL : VIO2); }
  }
  write(c, 'ЗНАКОМЬТЕСЬ,', 540, 448, A(32.95, 33.8), { size: 84 });
  const oB = { size: 150, col: VIO }; const wB = measure(c, 'БУБУКА!', oB);
  underline(c, 540 - wB / 2, 540 + wB / 2, 1232, A(34.9, 35.4), { col: YEL, w: 16 });
  write(c, 'БУБУКА!', 540, 1210, A(33.9, 34.9), oB);
  if (t > 35.0) { star(c, 540 - wB / 2 - 50, 1140, 22, popK(35.0).k, { hand: false }); star(c, 540 + wB / 2 + 50, 1150, 18, popK(35.2).k, { hand: false }); }
}
for (let i = 0; i < 31; i++) sfx(28.8 + i * (1.8 / 31), 'type');
sfx(28.4, 'tape'); sfx(30.6, 'pencil', 1.3); sfx(31.95, 'boing'); sfx(32.2, 'magic'); sfx(33.9, 'chime', 2); sfx(35.0, 'pop'); sfx(35.2, 'pop');

// ===================== СЦЕНА 4: шкаф и шарик =====================
const CLO = 'M 600 1020 L 598 452 C 640 412 862 412 904 452 L 906 1020 M 584 454 L 920 450 M 752 462 L 752 1010 M 598 1010 L 906 1010 M 614 1020 L 614 1044 M 892 1020 L 892 1044';
const CLOF = 'M 600 1020 L 598 452 C 640 412 862 412 904 452 L 906 1020 Z';
const BALL = 'M 0 -26 C 20 -26 26 -10 25 2 C 24 18 12 30 0 31 C -12 30 -24 18 -25 2 C -26 -10 -20 -26 0 -26';
function breathAt(t) {
  // [вдох0, вдох1(=выдох0), выдох1]
  const C = [[43.6, 44.3, 45.3], [45.4, 46.0, 47.0], [47.1, 47.6, 48.6]];
  let n = 0, inh = 0, exh = 0, state = 'none';
  for (let i = 0; i < 3; i++) {
    const [a, b, e] = C[i];
    if (t >= e) n = i + 1;
    if (t >= a && t < b) { inh = sine(seg(t, a, b)); state = 'in'; }
    if (t >= b && t < e) { exh = ease(seg(t, b, e)); inh = 1 - exh; n = i + exh; state = 'out'; }
  }
  return { n, inh, state };
}
function S4(c) {
  const t = T; const br = breathAt(t);
  // шкаф
  fill(c, CLOF, A(37.6, 38.1), { col: WOOD, gap: 15 });
  stroke(c, CLO, A(36.6, 37.6), { w: 6, bleed: true });
  const dk = ease(A(38.1, 38.9));
  if (dk > 0) {
    if (!DRY) { c.save(); c.fillStyle = `rgba(40,30,64,${.95 * dk})`; c.fillRect(755, 465, 148, 542); c.restore(); }
    // Бубука внутри (до выхода)
    if (t < 41.4) { c.save(); c.beginPath(); c.rect(755, 465, 148, 542); c.clip(); drawBubuka(c, 830, 800, .6, { mood: 'scared', tremble: 1, look: [-.5, 0], alpha: clamp(A(38.5, 39.0)) }); c.restore(); }
    // открытая дверца
    if (!DRY) {
      const w = 130 * dk; c.save(); c.beginPath(); c.moveTo(906, 462); c.lineTo(906 + w, 436); c.lineTo(906 + w, 1036); c.lineTo(906, 1010); c.closePath();
      c.fillStyle = '#E2A85E'; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke();
      c.fillStyle = INK; c.beginPath(); c.arc(906 + w * .82, 736, 7, 0, 7); c.fill(); c.restore();
    }
  }
  if (dk < 1 && !DRY) { c.save(); c.fillStyle = INK; c.beginPath(); c.arc(768, 736, 7, 0, 7); c.fill(); c.restore(); }
  if (!DRY && t > 37.0) { c.save(); c.globalAlpha = A(37.0, 37.2); c.fillStyle = INK; c.beginPath(); c.arc(736, 736, 7, 0, 7); c.fill(); c.restore(); }
  write(c, 'я вообще-то тоже', 752, 318, A(38.9, 39.6), { font: 'note', size: 36, col: VIO });
  write(c, 'боюсь темноты…', 752, 364, A(39.6, 40.2), { font: 'note', size: 36, col: VIO });
  // ребёнок
  const kidMood = t > 48.4 ? 'happy' : br.state === 'out' ? 'blow' : t > 43.0 ? 'neutral' : 'cautious';
  drawKid(c, 240, 640, 1.25, { pose: 'stand', mood: kidMood, look: [.7, .2], p: A(40.2, 41.4), breath: br.inh });
  // Бубука выходит и «раздувается», потом уменьшается с каждым выдохом
  if (t >= 41.4) {
    const kk = ease(A(41.4, 42.0));
    const sizes = [1.25, .98, .74, .52];
    const n = br.n; const i0 = Math.floor(n), f = n - i0;
    const sTarget = i0 >= 3 ? sizes[3] : lerp(sizes[i0], sizes[i0 + 1], f);
    const s = lerp(.6, sTarget, kk);
    const x = lerp(830, 650, kk), yFeet = 1000;
    const hop = t > 48.6 ? Math.abs(Math.sin((t - 48.6) * 6)) * 30 * (1 - A(48.6, 49.4)) : 0;
    const mood = t > 47.0 ? 'happy' : t > 45.3 ? 'curious' : 'scared';
    const squash = br.state === 'out' ? Math.sin(f * Math.PI * 4) * .4 : 0;
    drawBubuka(c, x, yFeet - 130 * s - hop, s, { mood, tremble: t < 45.3 ? .6 : 0, look: [-.6, -.1], squash });
  }
  // шарик
  const n = br.n; const r = 26 + 24 * n;
  const bx = 412, by = 600 - (r - 26) * .9;
  if (t > 42.0) {
    stroke(c, `M 322 836 C 360 760 380 ${by + r + 60} ${bx} ${by + r + 8}`, A(42.35, 42.55), { w: 3 });
    c.save(); c.translate(bx, by); const pul = 1 + Math.sin(t * 6) * .015 * (br.state === 'none' ? 0 : 1); c.scale(r / 26 * pul, r / 26 * pul);
    fill(c, BALL + ' Z', A(42.2, 42.35), { col: RED, gap: 6, alpha: .8 });
    stroke(c, BALL, A(42.0, 42.2), { w: 5 * 26 / r, col: INK });
    stroke(c, 'M -4 31 L 0 37 L 4 31', A(42.2, 42.25), { w: 4 * 26 / r, hand: false });
    if (!DRY) { c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(-9, -12, 5, 9, -.5, 0, 7); c.fill(); }
    c.restore();
  }
  // пунктир «ребёнок — шарик — Бубука»
  dotted(c, 'M 286 700 C 310 630 340 600 380 600', A(42.6, 42.95), { col: VIO2, w: 5 });
  dotted(c, 'M 446 600 C 500 596 560 640 590 700', A(42.95, 43.3), { col: VIO2, w: 5, head: true });
  // дыхание: цветные линии и кольца
  if (br.state === 'out' && !DRY) {
    const f = br.n % 1;
    c.save(); c.lineCap = 'round';
    [COR, YEL, BLU].forEach((col, i) => { c.strokeStyle = col; c.globalAlpha = .55 * Math.sin(f * Math.PI); c.lineWidth = 5; c.setLineDash([16, 14]); c.lineDashOffset = -t * 120;
      c.beginPath(); c.moveTo(268, 680 + i * 8); c.quadraticCurveTo(330, 640 - i * 12, bx - r, by + i * 10); c.stroke(); });
    c.setLineDash([]);
    for (let i = 0; i < 3; i++) { const rr = r + 30 + ((f * 120 + i * 40) % 120); c.strokeStyle = [VIO2, BLU, GRN][i]; c.globalAlpha = .35 * (1 - (rr - r - 30) / 120); c.lineWidth = 4; c.beginPath(); c.ellipse(bx, by, rr, rr * .95, 0, 0, 7); c.stroke(); }
    c.restore();
  }
  // «вдох / выдох»
  if (br.state !== 'none' && !DRY) {
    const isIn = br.state === 'in';
    write(c, isIn ? 'вдох…' : 'выдох…', 240, 520, 1, { font: 'note', size: 40, col: isIn ? BLU : VIO, hand: false, alpha: .85 });
  }
  if (t > 48.6) { heart(c, 760, 720, 20, popK(48.6).k, { hand: false, fillCol: PINK }); heart(c, 560, 690, 14, popK(48.8).k, { hand: false, fillCol: PINK }); }
}
sfx(38.1, 'creak'); sfx(38.6, 'tremble'); sfx(41.4, 'boing', .7); sfx(42.0, 'pop');
[[44.3, 1], [46.0, 2], [47.6, 3]].forEach(([t, i]) => { sfx(t, 'inflate', i); sfx(t + .2, 'shrink', i); });
[43.6, 45.4, 47.1].forEach(t => sfx(t, 'breath'));
sfx(48.6, 'giggle'); sfx(48.8, 'pop');

// ===================== СЦЕНА 5: семь вечеров =====================
const CELLS = [[195, 592], [405, 592], [615, 592], [825, 592], [195, 838], [405, 838], [615, 838]];
function cellContent(c, i, cx, cy, k) {
  c.save(); c.beginPath(); c.rect(cx - 103, cy - 120, 206, 240); c.clip();
  c.translate(cx, cy); c.scale(k * 1.22, k * 1.22); c.translate(-cx, -cy - 6);
  const B = (x, y, s, mood, lid) => drawBubuka(c, cx + x, cy + y, s, { mood, lid, seed: i * 5 });
  const K = (x, y, s, mood) => drawKid(c, cx + x, cy + y, s, { pose: 'head', mood, seed: i * 3 });
  if (i === 0) { B(28, 0, .5, 'scared'); K(-62, 78, .3, 'scared'); }
  if (i === 1) { B(30, 5, .44, 'curious'); K(-62, 78, .3, 'cautious'); }
  if (i === 2) { B(32, 14, .38, 'happy'); K(-56, 70, .32, 'neutral'); }
  if (i === 3) { B(36, 26, .32, 'happy'); K(-44, 50, .34, 'happy'); }
  if (i === 4) { K(-38, 30, .36, 'happy'); B(48, 52, .26, 'happy'); }
  if (i === 5) { K(-20, 30, .38, 'happy'); B(52, -36, .18, 'happy'); }
  if (i === 6) {
    stroke(c, `M ${cx - 90} ${cy + 70} C ${cx - 40} ${cy + 40} ${cx + 40} ${cy + 46} ${cx + 96} ${cy + 60} L ${cx + 96} ${cy + 115} L ${cx - 90} ${cy + 115} Z`, 1, { w: 4, hand: false });
    fill(c, `M ${cx - 90} ${cy + 70} C ${cx - 40} ${cy + 40} ${cx + 40} ${cy + 46} ${cx + 96} ${cy + 60} L ${cx + 96} ${cy + 115} L ${cx - 90} ${cy + 115} Z`, 1, { col: VIO2, gap: 9, hand: false });
    K(-34, 30, .38, 'sleep'); B(48, 22, .16, 'happy', 1);
    write(c, 'z', cx + 30, cy - 40, 1, { font: 'note', size: 30, col: VIO, hand: false }); write(c, 'z', cx + 50, cy - 66, 1, { font: 'note', size: 24, col: VIO, hand: false });
  }
  c.restore();
}
function S5(c) {
  const t = T;
  write(c, 'страх', 150, 306, A(50.0, 50.5), { size: 60, col: COR });
  dotted(c, 'M 245 292 C 320 240 380 334 460 286 C 540 240 600 322 664 290', A(50.5, 51.35), { col: INK, w: 5, head: true });
  write(c, 'спокойствие', 815, 306, A(51.4, 52.35), { size: 56, col: GRN });
  const wn = write(c, 'и для мам тоже', 470, 396, A(52.5, 53.35), { font: 'note', size: 38, col: VIO });
  if (wn) { const fx = wn.x1 + 40, fy = 382; stroke(c, `M ${fx - 20} ${fy} C ${fx - 20} ${fy - 26} ${fx + 20} ${fy - 26} ${fx + 20} ${fy} C ${fx + 20} ${fy + 26} ${fx - 20} ${fy + 26} ${fx - 22} ${fy - 2} M ${fx - 10} ${fy - 6} L ${fx - 4} ${fy - 6} M ${fx + 4} ${fy - 9} C ${fx + 6} ${fy - 3} ${fx + 10} ${fy - 3} ${fx + 12} ${fy - 9} M ${fx - 10} ${fy + 8} C ${fx - 2} ${fy + 14} ${fx + 6} ${fy + 14} ${fx + 12} ${fy + 6}`, A(53.4, 53.85), { w: 3.5 }); }
  // календарь
  stroke(c, 'M 90 470 L 930 470 L 930 960 L 90 960 L 90 468 M 300 470 L 300 960 M 510 470 L 510 960 M 720 470 L 720 960 M 90 715 L 930 715', A(54.0, 55.0), { w: 5 });
  CELLS.forEach(([cx, cy], i) => {
    const t0 = 55.3 + i * .42; if (t < t0) return; const k = popK(t0, .4);
    write(c, String(i + 1), cx - 82, cy - 88, 1, { font: 'note', size: 34, col: PENCIL, hand: false, alpha: k.a });
    cellContent(c, i, cx, cy + 10, clamp(k.s, 0, 1.2));
    if (t > t0 + .22) star(c, cx + 74, cy - 92, 20, popK(t0 + .22, .3).s, { hand: false, w: 3.5 });
  });
  if (t > 58.4) { const k = popK(58.4); write(c, '7 вечеров', 825, 822, 1, { size: 46 * k.s, col: VIO, hand: false, alpha: k.a }); write(c, 'подряд', 825, 872, 1, { size: 46 * k.s, col: VIO, hand: false, alpha: k.a }); }
  // формула
  const e1 = write(c, 'ПОВТОРЕНИЕ', 510, 1078, A(57.0, 58.2), { size: 80, col: VIO });
  if (e1) underline(c, e1.x0, e1.x1, 1098, A(58.2, 58.5), { col: YEL, w: 12, hand: false });
  const e2 = write(c, '= ПРЕДСКАЗУЕМОСТЬ', 510, 1182, A(58.4, 59.8), { size: 70, col: COR });
  if (e2) underline(c, e2.x0 + 50, e2.x1, 1200, A(59.8, 60.1), { col: BLU, w: 10, hand: false, mul: false, alpha: .7 });
  const o6 = { size: 80, col: GRN }; const w6 = measure(c, '= БЕЗОПАСНОСТЬ', o6);
  write(c, '= БЕЗОПАСНОСТЬ', 510, 1290, A(60.2, 61.3), o6);
  circleAround(c, 510 + 28, 1266, w6 / 2 + 10, 64, A(61.4, 62.0), { col: VIO, w: 7 });
  if (t > 62.0) { heart(c, 510 - w6 / 2 - 50, 1240, 18, popK(62.0).k, { hand: false }); heart(c, 510 + w6 / 2 + 70, 1220, 14, popK(62.2).k, { hand: false }); }
}
for (let i = 0; i < 7; i++) { sfx(55.3 + i * .42, 'pop'); sfx(55.52 + i * .42, 'chime', 4 + i); }
sfx(58.4, 'pop'); sfx(57.0, 'chime', 1); sfx(58.4, 'chime', 2); sfx(60.2, 'chime', 3); sfx(62.0, 'pop'); sfx(53.4, 'giggle', .5);

// ===================== СЦЕНА 6: обложка + фото =====================
const BK = 'M 250 300 C 400 296 680 298 830 296 L 836 1112 C 640 1116 420 1114 246 1114 Z';
function S6(c) {
  const t = T;
  fill(c, BK, A(64.6, 65.1), { col: VIO, gap: 20 });
  stroke(c, BK + ' M 292 302 L 288 1112', A(64.0, 64.6), { w: 7, bleed: true });
  [[330, 640, 16], [770, 650, 20], [350, 1040, 14], [760, 380, 12], [320, 380, 10]].forEach(([x, y, r], i) => { if (t > 65.0 + i * .08) star(c, x, y, r, popK(65.0 + i * .08).s, { hand: false, w: 3 }); });
  write(c, 'МОЯ ИСТОРИЯ', 548, 430, A(65.1, 65.7), { size: 84, col: YEL, stroke: INK, strokeW: 9 });
  write(c, 'С БУБУКОЙ', 548, 528, A(65.7, 66.2), { size: 84, col: YEL, stroke: INK, strokeW: 9 });
  // фото → герой сказки
  const kp = A(66.2, 66.6);
  if (kp > 0) {
    const rv = ease(A(66.95, 67.85));
    photo(c, IMG.cov, 548, 790, 300, 300, -.05, kp, {
      src: [60, 140, 320, 320], filter: 'grayscale(1) sepia(.35) contrast(1.08) brightness(1.04)', bottom: 64,
      cap: t > 67.6 ? 'это я!' : '', capSize: 34,
      over: (cc, w, h) => {
        if (rv <= 0) return; cc.save(); cc.beginPath(); cc.arc(0, 0, rv * w * .75, 0, 7); cc.clip(); cc.drawImage(IMG.cov, 60, 140, 320, 320, -w / 2, -h / 2, w, h); cc.restore();
        for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28 + t * 2; const rr = rv * w * .75; if (rv < 1) sparkle(cc, Math.cos(a) * rr, Math.sin(a) * rr, 14, Math.min(1, (1 - rv) * 2), i % 2 ? YEL : '#fff'); }
      }
    });
    if (t > 66.5 && t < 66.9) pen(c, 560, 800, INK);
  }
  if (t > 67.85) for (let i = 0; i < 6; i++) sparkle(c, 548 + Math.cos(i + t) * 190, 790 + Math.sin(i * 2 + t) * 190, 10 + 6 * Math.sin(t * 6 + i), .9, YEL);
  if (t > 67.6) { const k = popK(67.6); drawBubuka(c, 790, 1080 - 30 * k.s, .42 * k.s, { mood: 'happy', look: [-.6, -.3] }); }
}
sfx(64.0, 'pop'); sfx(65.1, 'chime', 1); sfx(66.25, 'tape'); sfx(66.95, 'magic'); sfx(67.6, 'boing', .5);

// ===================== СЦЕНА 7: анкета → книжка =====================
const FEARS = [['ТЕМНОТА', 230], ['МОНСТРЫ', 510], ['ВРАЧ', 790]];
const STYLES = [['Мультфильм', 'st1', 230], ['Волшебная', 'st2', 510], ['Казахская', 'st3', 790]];
function fearIcon(c, i) {
  if (i === 0) { c.translate(-14, 8); fill(c, 'M -78 -2 C -98 -40 -60 -66 -40 -60 C -62 -48 -66 -14 -40 4 C -56 10 -72 8 -78 -2 Z', 1, { col: YEL, gap: 6, hand: false }); stroke(c, 'M -78 -2 C -98 -40 -60 -66 -40 -60 C -62 -48 -66 -14 -40 4 C -56 10 -72 8 -78 -2', 1, { w: 3.5, hand: false }); }
  if (i === 1) drawMonster(c, -88, 4, .2, { p: 1 });
  if (i === 2) { stroke(c, 'M -88 -36 L -88 12 M -112 -12 L -64 -12', 1, { col: RED, w: 11, hand: false }); }
}
function S7(c) {
  const t = T;
  const out = ease(A(78.2, 78.9));
  if (out < 1) {
    c.save(); if (out > 0) { c.translate(510, 800); c.scale(1 - out * .8, 1 - out * .8); c.rotate(out * .25); c.translate(-510, -800); c.globalAlpha = 1 - out; }
    if (t > 68.7) write(c, 'Имя:', 110, 330, 1, { font: 'neu', size: 44, col: PENCIL, align: 'left', hand: false, alpha: A(68.6, 68.8) });
    stroke(c, 'M 220 344 L 640 340', A(68.6, 68.8), { pencil: true, hand: false });
    write(c, 'Арман', 240, 328, A(68.9, 69.7), { size: 74, col: VIO, align: 'left' });
    if (t > 69.6) write(c, 'Возраст:', 110, 440, 1, { font: 'neu', size: 44, col: PENCIL, align: 'left', hand: false, alpha: A(69.6, 69.8) });
    stroke(c, 'M 290 452 L 640 450', A(69.6, 69.8), { pencil: true, hand: false });
    write(c, '4 года', 320, 438, A(69.8, 70.4), { size: 70, col: VIO, align: 'left' });
    if (t > 70.2) write(c, 'Фото:', 700, 330, 1, { font: 'neu', size: 40, col: PENCIL, align: 'left', hand: false, alpha: A(70.2, 70.4) });
    dotted(c, 'M 712 360 L 902 360 L 902 560 L 712 560 L 712 360', A(70.2, 70.45), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
    photo(c, IMG.cov, 806, 458, 150, 150, .06, A(70.5, 70.9), { src: [60, 140, 320, 320], filter: 'grayscale(1) sepia(.35) contrast(1.08)', border: 9, bottom: 26 });
    if (t > 71.6) write(c, 'Чего боится?', 110, 645, 1, { font: 'neu', size: 44, col: PENCIL, align: 'left', hand: false, alpha: A(71.6, 71.8) });
    FEARS.forEach(([lab, x], i) => card(c, x, 770, 250, 118, [-.04, .03, -.02][i], A(73.0 + i * .55, 73.35 + i * .55), (cc) => { fearIcon(cc, i); write(cc, lab, 36, 15, 1, { size: lab.length > 5 ? 36 : 44, hand: false }); }));
    circleAround(c, 230, 770, 152, 84, A(74.4, 74.9), { col: RED, w: 7 });
    stroke(c, 'M 318 690 L 338 716 L 384 664', A(74.9, 75.1), { col: GRN, w: 9 });
    if (t > 74.8) write(c, 'Стиль картинок:', 110, 905, 1, { font: 'neu', size: 44, col: PENCIL, align: 'left', hand: false, alpha: A(74.8, 75.0) });
    STYLES.forEach(([lab, key, x], i) => photo(c, IMG[key], x, 1100, 170, 255, [-.05, .02, .05][i], A(75.4 + i * .5, 75.75 + i * .5), { border: 10, bottom: 44, cap: lab, capSize: 28, seed: i }));
    circleAround(c, 230, 1110, 128, 176, A(77.0, 77.6), { col: RED, w: 7 });
    stroke(c, 'M 300 950 L 320 976 L 366 924', A(77.6, 77.8), { col: GRN, w: 9 });
    c.restore();
  }
  if (t > 78.75) book(c, t);
}
// раскрытая книжка с перелистыванием
const SPREADS = [['cov', 'p1'], ['p2', 'p3'], ['p4', 'end']];
const FLIPS = [[80.9, 81.6], [82.6, 83.3]];
function pageImg(c, key, x, y, w, h) {
  if (DRY) return;
  if (key === 'end') {
    c.fillStyle = '#FFFCF4'; c.fillRect(x, y, w, h);
    c.save(); c.translate(x + w / 2, y + h / 2);
    write(c, 'Конец', 0, -90, 1, { size: 70, col: VIO, hand: false });
    drawBubuka(c, 0, 50, .62, { mood: 'happy', look: [0, 0] });
    c.restore(); return;
  }
  c.drawImage(IMG[key], x, y, w, h);
}
function book(c, t) {
  const k = popK(78.75, .5); const cx = 510, cy = 800, pw = 410, ph = 410;
  c.save(); c.translate(cx, cy); c.scale(clamp(k.s, 0, 1.15), clamp(k.s, 0, 1.15)); c.rotate(-.015); c.translate(-cx, -cy); c.globalAlpha = k.a;
  const x0 = cx - pw, y0 = cy - ph / 2;
  shadowRect(c, x0 - 16, y0 - 14, pw * 2 + 32, ph + 30, 18, 22, .35);
  if (!DRY) {
    c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(x0 - 18, y0 - 16, pw * 2 + 36, ph + 34, 14); c.fill();
    c.fillStyle = '#efe8da'; c.fillRect(x0 - 6, y0 - 4, pw * 2 + 12, ph + 12);
  }
  let si = 0; FLIPS.forEach(([a, b]) => { if (t >= b) si++; });
  const fl = FLIPS.find(([a, b]) => t >= a && t < b);
  const cur = SPREADS[si], nxt = SPREADS[Math.min(si + 1, SPREADS.length - 1)];
  pageImg(c, cur[0], x0, y0, pw, ph);
  pageImg(c, fl ? nxt[1] : cur[1], cx, y0, pw, ph);
  if (fl && !DRY) {
    const th = ease(seg(t, fl[0], fl[1])) * Math.PI; const cs = Math.cos(th);
    const w = pw * Math.abs(cs), lift = Math.sin(th) * 26;
    c.save();
    c.fillStyle = 'rgba(40,20,10,.25)'; c.fillRect(cs > 0 ? cx : cx - w, y0, w + 10, ph);
    if (cs > 0) { c.drawImage(IMG[cur[1]] || IMG.cov, cx, y0 - lift, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 - cs)})`; c.fillRect(cx, y0 - lift, w, ph + lift * 2); }
    else { c.translate(cx - w, y0 - lift); pageImg(c, nxt[0], 0, 0, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 + cs)})`; c.fillRect(0, 0, w, ph + lift * 2); }
    c.restore();
  }
  if (!DRY) { // тень корешка
    const g = c.createLinearGradient(cx - 40, 0, cx + 40, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.fillRect(cx - 40, y0, 80, ph);
  }
  c.restore();
  // пометки
  const a1 = 1 - A(81.0, 81.3);
  write(c, 'его лицо!', 250, 545, A(80.1, 80.6), { font: 'note', size: 40, col: VIO, alpha: a1 });
  if (a1 > 0) arrow(c, 'M 250 562 C 220 620 230 690 246 750', A(80.6, 80.95), { w: 5, col: VIO, fade: a1 });
  write(c, 'приручил!', 300, 548, A(83.6, 84.3), { font: 'note', size: 44, col: COR });
  if (t > 84.3) heart(c, 430, 530, 18, A(84.3, 84.7));
}
sfx(68.9, 'pencil', .6); sfx(70.5, 'tape'); [73.0, 73.55, 74.1].forEach(t => sfx(t, 'pop')); sfx(74.4, 'chime', 2);
[75.4, 75.9, 76.4].forEach(t => sfx(t, 'tape')); sfx(77.6, 'chime', 3); sfx(78.2, 'rustle'); sfx(78.75, 'magic'); sfx(80.9, 'flip'); sfx(82.6, 'flip'); sfx(84.3, 'pop');

// ===================== СЦЕНА 8: телефон / печать / спокойная ночь =====================
const PH = 'M 150 360 C 150 340 160 330 180 330 L 380 330 C 400 330 410 340 410 360 L 410 860 C 410 880 400 890 380 890 L 180 890 C 160 890 150 880 150 860 Z';
function S8(c) {
  const t = T;
  const topA = 1 - A(89.2, 89.9); c.save(); c.globalAlpha = topA;
  stroke(c, PH + ' M 250 350 L 310 350', A(85.7, 86.3), { w: 6, bleed: true });
  if (t > 86.3) { const k = popK(86.3); c.save(); c.globalAlpha = k.a; if (!DRY) { c.drawImage(IMG.p3, 168, 372, 224, 224); c.fillStyle = '#FFFCF4'; c.fillRect(168, 600, 224, 262); }
    [640, 680, 720, 760, 800].forEach((y, i) => stroke(c, `M 186 ${y} L ${370 - (i === 4 ? 90 : 0)} ${y}`, 1, { col: '#b9b2c8', w: 6, hand: false })); c.restore(); }
  write(c, 'с телефона', 280, 950, A(86.4, 87.0), { font: 'note', size: 38 });
  arrow(c, 'M 440 600 C 480 560 520 560 562 600', A(87.0, 87.25), { w: 5 });
  write(c, 'или', 500, 540, A(87.25, 87.45), { font: 'neu', size: 40 });
  stroke(c, 'M 590 470 L 744 502 L 744 806 L 590 772 Z M 744 502 L 900 470 L 900 772 L 744 806', A(87.45, 87.95), { w: 5, bleed: true });
  if (t > 87.95 && !DRY) {
    const k = clamp(A(87.95, 88.2));
    c.save(); c.globalAlpha = k; c.setTransform(c.getTransform().multiply(new DOMMatrix([150 / 640, 32 / 640, 0, 300 / 640, 593, 474])));
    c.drawImage(IMG.p2, 0, 0); c.restore();
    c.save(); c.globalAlpha = k; c.setTransform(c.getTransform().multiply(new DOMMatrix([152 / 640, -32 / 640, 0, 300 / 640, 746, 503])));
    c.drawImage(IMG.p4, 0, 0); c.restore();
  }
  write(c, 'на бумаге', 745, 870, A(88.0, 88.6), { font: 'note', size: 38 });
  c.restore();
  // нижняя сцена
  const cozy = ease(A(91.8, 92.6));
  stroke(c, 'M 100 1300 C 400 1296 700 1302 960 1296', A(89.5, 89.65), { w: 4 });
  stroke(c, 'M 560 1290 L 562 1090 C 566 1060 606 1060 610 1090 L 610 1180 L 930 1178 L 932 1290', A(89.65, 89.95), { w: 6 });
  const BLB = 'M 600 1150 C 700 1126 820 1132 926 1136 L 928 1200 C 820 1208 700 1206 604 1204 C 600 1186 600 1166 600 1150';
  drawKid(c, 660, 1120, .8, { pose: 'head', mood: t > 92.6 ? 'sleep' : 'neutral', look: [-.8, .2], p: A(89.95, 90.3) > 0 ? 1 : 0, noBlink: false });
  stroke(c, BLB, A(89.95, 90.3), { w: 5 }); fill(c, BLB + ' Z', A(90.3, 90.45), { col: VIO2, gap: 12, hand: false });
  // уставшая мама на полу + часы
  if (cozy < 1) {
    c.save(); c.globalAlpha = 1 - cozy;
    drawMom(c, 330, 1080, .95, { pose: 'sit', mood: 'tired', look: [-.7, -.7], p: A(90.3, 90.95), rot: -.06 });
    stroke(c, ellipsePath(150, 960, 52, 52, 1.05, -1.6, 4) + ' M 150 960 L 140 928 M 150 960 L 118 974', A(90.95, 91.35), { w: 5 });
    if (t > 91.3) write(c, '23:40', 150, 1046, 1, { font: 'note', size: 32, col: RED, hand: false, alpha: A(91.3, 91.5) });
    c.restore();
    if (cozy > 0) for (let i = 0; i < 10; i++) sparkle(c, 250 + hash(i) * 200, 1000 + hash(i + 5) * 260 - cozy * 60, 8, 1 - cozy, PENCIL);
  }
  // уютная сцена: тёплый свет, дверь, мама в дверях
  if (cozy > 0) {
    if (!DRY) { c.save(); const g = c.createRadialGradient(760, 1130, 20, 760, 1130, 420); g.addColorStop(0, `rgba(255,205,90,${.35 * cozy})`); g.addColorStop(1, 'rgba(255,205,90,0)'); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(300, 700, 700, 650); c.restore(); }
    stroke(c, 'M 120 1298 L 118 940 L 300 938 L 302 1298', A(92.0, 92.45), { w: 6 });
    if (!DRY && cozy > .5) { c.save(); c.globalAlpha = cozy; c.fillStyle = 'rgba(255,214,120,.55)'; c.fillRect(124, 944, 172, 352); c.restore(); }
    drawMom(c, 214, 1012, .78, { pose: 'stand', mood: 'calm', p: A(92.45, 93.3) });
    const dc = ease(A(94.6, 95.6));
    if (!DRY && A(92.45, 93.3) >= 1) { const w = lerp(30, 70, dc); c.save(); c.beginPath(); c.moveTo(302, 940); c.lineTo(302 - w, 930); c.lineTo(302 - w, 1306); c.lineTo(302, 1298); c.closePath(); c.fillStyle = '#E2A85E'; c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); c.restore(); }
  }
  const o9 = { size: 88, col: VIO }; const w9 = measure(c, 'СПОКОЙНОЙ НОЧИ', o9);
  write(c, 'СПОКОЙНОЙ НОЧИ', 530, 950, A(93.5, 95.0), o9);
  heart(c, 530 + w9 / 2 + 46, 920, 24, A(95.0, 95.4));
  if (t > 95.4) photo(c, IMG.cov, 860, 1120, 70, 70, .2, A(95.4, 95.75), { border: 5, bottom: 5, tape: false });
  if (t > 95.4 && t < 95.8) pen(c, 860, 1120, INK);
  if (t > 92.8 && !DRY) { write(c, 'z', 720, 1060 - Math.sin(t * 2) * 6, 1, { font: 'note', size: 34, col: VIO, hand: false, alpha: A(92.8, 93.2) }); write(c, 'z', 745, 1028 - Math.sin(t * 2 + 1) * 6, 1, { font: 'note', size: 26, col: VIO, hand: false, alpha: A(93.0, 93.4) }); }
}
sfx(86.3, 'pop'); sfx(87.95, 'pop'); sfx(91.8, 'magic'); sfx(93.5, 'chime', 1); sfx(95.0, 'chime', 3); sfx(95.4, 'tape'); sfx(94.6, 'door');

// ===================== СЦЕНА 9: призыв =====================
const TAG = 'M 640 700 L 900 690 L 940 740 L 945 1060 L 600 1070 L 596 760 Z';
function S9(c) {
  const t = T;
  write(c, 'НАПИШИ', 500, 300, A(96.4, 97.2), { size: 88 });
  const oS = { size: 176, col: VIO }; const wS = measure(c, '«ИСТОРИЯ»', oS);

  circleAround(c, 500, 440, Math.max(340, wS / 2 + 24), 118, A(98.6, 99.1), { col: YEL, w: 18, mul: true, turns: 1.1 });
  write(c, '«ИСТОРИЯ»', 500, 500, A(97.3, 98.5), oS);
  circleAround(c, 500, 440, Math.max(352, wS / 2 + 36), 132, A(99.1, 99.6), { col: VIO, w: 7, a0: -2.0, seed: 9 });
  [[120, 330, 's', 22], [905, 345, 'h', 20], [100, 560, 'h', 16], [910, 560, 's', 18], [810, 240, 's', 14]].forEach(([x, y, ty, r], i) => {
    const t0 = 99.6 + i * .12; if (t < t0) return; const k = popK(t0).s;
    if (ty === 's') star(c, x, y, r * k, 1, { hand: false, w: 3.5 }); else heart(c, x, y, r * k, 1, { hand: false });
  });
  // Бубука за книгой
  if (t > 101.2) { const k = eo(A(101.2, 101.7)); const lid = t > 110.4 && t < 110.75 ? 1 : 0; drawBubuka(c, 470, 800 - 92 * k, .5, { mood: 'happy', look: [-.4, .3], lid }); }
  // книга
  if (t > 99.9) {
    const k = A(99.9, 100.35);
    c.save(); c.translate(330, 880); c.rotate(-.06); c.scale(lerp(1.3, 1, eo(k)), lerp(1.3, 1, eo(k))); c.globalAlpha = clamp(k * 3);
    shadowRect(c, -180, -190, 380, 390, 16 + (1 - k) * 30, 18, .35);
    if (!DRY) {
      c.fillStyle = '#efe8da'; c.fillRect(-164, -176, 352, 362); c.strokeStyle = '#c8bca5'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-160, 178 + i * 2); c.lineTo(186, 176 + i * 2); c.stroke(); }
      c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-182, -190, 356, 368, 12); c.fill();
      c.drawImage(IMG.cov, -166, -160, 324, 324);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-182, -190, 16, 368);
    }
    c.restore();
  }
  if (t > 100.8) { const k = popK(100.8); drawKid(c, 108, 935, .56 * clamp(k.s, 0, 1.2), { pose: 'stand', mood: 'happy', look: [.6, -.3], alpha: k.a }); }
  // ценник
  fill(c, TAG, A(104.5, 104.95) >= 1 ? 1 : 0, { col: '#FFF1BF', gap: 20, hand: false, normal: true, alpha: 1 });
  stroke(c, TAG + ' M 915 728 C 905 716 922 708 926 722 C 930 734 914 740 912 730 M 920 716 C 940 690 980 670 1010 690', A(104.5, 104.95), { w: 6 });
  const r1 = write(c, '1990', 750, 836, A(105.0, 105.5), { size: 76, col: '#7d7770' }); if (r1) tenge(c, r1.x1 + 14, 836, 58, A(105.45, 105.6), '#7d7770');
  stroke(c, 'M 650 818 L 890 836', A(105.7, 106.0), { col: RED, w: 9 });
  const r2 = write(c, '1590', 730, 985, A(106.1, 106.75), { size: 108, col: RED }); if (r2) tenge(c, r2.x1 + 18, 990, 92, A(106.7, 106.95), RED);
  if (t > 104.95) { // штамп
    const k = popK(104.95, .25);
    c.save(); c.translate(858, 702); c.rotate(.2); c.scale(lerp(1.6, 1, clamp(k.s, 0, 1)), lerp(1.6, 1, clamp(k.s, 0, 1))); c.globalAlpha = k.a * .9;
    if (!DRY) { c.strokeStyle = RED; c.lineWidth = 6; c.beginPath(); c.roundRect(-126, -46, 252, 92, 14); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.roundRect(-116, -36, 232, 72, 10); c.stroke(); }
    write(c, 'СКИДКА 20%', 0, 12, 1, { size: 38, col: RED, hand: false });
    c.restore();
  }
  // бесплатно
  const oF = { size: 86, col: '#C0262D' }; const wF = measure(c, 'БЕСПЛАТНО', oF);
  hilite(c, 510 - wF / 2 - 10, 510 + wF / 2 + 10, 1262, 40, A(103.75, 104.2), YEL, { alpha: .42 });
  write(c, 'Первые страницы —', 510, 1180, A(101.3, 102.6), { size: 60 });
  write(c, 'БЕСПЛАТНО', 510, 1276, A(102.7, 103.7), oF);
  // закладка «сохрани»
  stroke(c, 'M 64 1110 L 130 1110 L 130 1236 L 97 1208 L 64 1236 Z', A(108.4, 108.85), { w: 5 });
  fill(c, 'M 64 1110 L 130 1110 L 130 1236 L 97 1208 L 64 1236 Z', A(108.85, 109.0), { col: VIO2, gap: 8, hand: false });
  write(c, 'сохрани!', 98, 1290, A(109.0, 109.6), { font: 'note', size: 30, col: VIO, rot: -.05 });
  // сердце рядом со «СКАЗКА»
  heart(c, Math.min(500 + wS / 2 + 60, 925), 300, 40, A(111.6, 112.3), { fillCol: VIO2 });
  if (t > 112.3) for (let i = 0; i < 8; i++) { const ph = t * 1.4 + i * 1.7; sparkle(c, 330 + Math.cos(i * 2.1) * 230, 880 + Math.sin(i * 1.3) * 230, 10 + 5 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2), i % 2 ? YEL : VIO2); }
}
sfx(97.3, 'chime', 1); sfx(98.6, 'chime', 2); sfx(99.1, 'chime', 3); for (let i = 0; i < 5; i++) sfx(99.6 + i * .12, 'pop', .6);
sfx(99.9, 'thump'); sfx(100.8, 'pop'); sfx(101.2, 'boing', .5); sfx(103.75, 'chime', 4); sfx(104.95, 'stamp'); sfx(105.7, 'scratch'); sfx(106.1, 'chime', 5); sfx(110.4, 'giggle', .6); sfx(111.6, 'chime', 6); sfx(112.4, 'finale');

// ---------- сцены ----------
const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 9.8, fn: S2 },
  { sheet: 1, ox: 1200, oy: 1700, t0: 28.3, fn: S3 },
  { sheet: 1, ox: 1200, oy: 3400, t0: 36.5, fn: S4 },
  { sheet: 1, ox: 0, oy: 3400, t0: 49.9, fn: S5 },
  { sheet: 2, ox: 0, oy: 0, t0: 63.9, fn: S6 },
  { sheet: 2, ox: 0, oy: 1700, t0: 68.5, fn: S7 },
  { sheet: 2, ox: 1200, oy: 1700, t0: 85.5, fn: S8 },
  { sheet: 2, ox: 1200, oy: 3400, t0: 96.2, fn: S9 },
];
sfx(63.2, 'flip');

// ---------- обложка (node _engine/cover.js 01-tam-nikogo-net) ----------
const COVER = { t: 6, title: ['«Там никого нет,', 'спи»'], sub: 'почему эта фраза не помогает', crop: [110, 260, 860, 860] };

// ---------- музыка по разделам: [время сцены, стиль, громкость] (стили — в _engine/audio.py) ----------
const MUSIC = [[0, 'mystery'], [9.2, 'pluck', .8], [27.4, 'play'], [43.6, 'calm'], [49.2, 'pluck', .9], [63.2, 'cel'], [85, 'pad', .8], [96, 'up'], [112.4, 'end']];
