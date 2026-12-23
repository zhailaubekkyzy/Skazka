// ===== Рилс №5 «Мультик перед сном мешает засыпать» — голос Томирис 21.12.2026 (113 с) =====
// Хук: «Включали мультик, чтобы малыш уснул, а выходит наоборот» → режим «день» → ВОЗ 2019 (цифры) → заменить ритуалом
// (ванна, пижама, приглушённый свет, сборник сказок как сериал) → повтор = безопасность → сайт: малыш и его заяц → CTA «сохрани».
// Логотип ВОЗ не рисуем (чужой знак и стоковое фото) — только название и год карточкой.

const HERO = { name: 'Даниял', gender: 'boy' };
const SPEED = { hide: 102.1 };

const ASSETS = [['covb', '../_engine/img/bb-cover-b.jpg'], ['p1', '../_engine/img/bb-p1-b.jpg'], ['p2', '../_engine/img/bb-p2-b.jpg'],
  ['st1', '../_engine/img/watercolor.jpg'], ['st2', '../_engine/img/kz_felt.jpg'], ['st3', '../02-ty-zhe-umnyi/img/anime.jpg']];

const DURV = 116.5;
const DUR = DURV;
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

const FLIP0 = 62.3, FLIP1 = 63.1;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1.04, r: 0, sheet: 2 };

// ---------- субтитры ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'Мамочки, бывало, что включали мультик,'], [1.98, 'чтобы малыш уснул,'], [3.06, 'но потом замечаете,'], [4.22, 'что выходит *наоборот?*'],
    [5.52, 'После просмотра он капризничает больше.'], [7.3, null],
    [7.78, 'Вроде смотрит спокойно'], [8.96, 'и кажется, что работает,'], [10.7, 'а потом лежит с открытыми глазами'], [12.12, 'до *часу* *ночи.*'], [12.9, null],
    [13.14, 'Яркий экран и быстрая смена картинок'], [15.22, 'держат нервную систему ребёнка'], [17.24, 'в режиме *«день».*'],
    [18.64, 'И получается, после мультика'], [19.92, 'ему нужно ещё *больше* *времени,*'], [21.9, 'чтобы успокоиться.'], [23.1, null],
    [23.34, 'Всемирная организация здравоохранения'], [25.32, 'в 2019 году'], [26.4, 'дала конкретные цифры.'],
    [27.92, 'Детям до двух лет'], [29.48, 'экран не рекомендуют *совсем.*'], [32.42, 'С двух до четырёх лет'], [33.5, 'не больше *часа* *в* *день.*'],
    [35.12, 'И чем меньше, тем лучше.'], [36.5, null],
    [36.8, 'Но вы скажете:'], [37.7, 'если просто выключить мультик,'], [39.24, 'будут крики и слёзы.'], [40.72, 'Его нужно чем-то *заменить.*'],
    [42.24, 'Процесс замены будет нелёгким, да.'], [44.68, 'Но лучшая замена,'], [45.86, 'которую советуют детские психологи,'],
    [47.94, 'один и тот же *вечерний* *ритуал.*'], [50.2, null],
    [50.36, 'Это может быть ванна, пижама,'], [52.2, 'приглушённый свет'], [52.9, 'и сборник сказок —'], [54.24, '*как* *сериал,*'], [54.98, 'который будет ждать каждую ночь.'],
    [56.68, 'Повтор для малыша'], [58.34, 'даёт сигнал *безопасности,*'], [60.0, 'потому что всё идёт как вчера.'], [62.2, null],
    [62.48, 'А теперь покажу, чем можно заменить мультик'], [64.3, 'уже сегодня.'], [65.3, null],
    [65.52, 'Вы пишете имя малыша и возраст,'], [67.66, 'загружаете его фото'], [68.84, 'и называете *любимую* *игрушку.*'],
    [70.9, 'Выбираете стиль картинок, например:'], [72.86, 'мягкую акварель, казахский или аниме.'],
    [75.64, 'И получаете короткую сказку на ночь,'], [77.58, 'где ваш малыш вместе со своим *зайцем*'], [79.74, 'укладывается спать.'],
    [80.84, 'Сказку можно сделать на русском,'], [82.36, 'на казахском или английском.'],
    [83.78, 'Читать можете сами с телефона,'], [86.82, 'или распечатать ребёнку,'], [88.18, 'или заказать даже *твёрдый* *переплёт.*'],
    [90.58, 'И читать каждый вечер,'], [92.28, 'пока мозг ребёнка учится'], [93.72, '*представлять* и создавать,'], [96.36, 'как советуют психологи.'],
    [97.62, 'У телефона появляется *серьёзный* *конкурент* —'], [99.74, 'история, где главный герой — *он* *сам.*'], [102.0, null],
    [102.28, 'Напишите *ИСТОРИЯ* —'], [103.06, 'и я пришлю промокод.'], [103.98, 'С ним вы уже сейчас бесплатно'], [105.48, 'создадите первые страницы'],
    [106.94, 'сказки на ночь,'], [108.94, 'где герой — ваш малыш.'], [110.46, '*Сохраните,* чтобы попробовать'], [111.82, 'уже сегодня вечером.'], [113.0, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const C = oy => oy + 790;
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 760, z: 1.14, sheet: 1 }, { t: 3.0, x: 540, y: 790, z: 1.04 }, { t: 7.2, x: 540, y: 800, z: 1.0 },
    { t: 7.8, x: 540, y: C(1700), z: 1, dip: .25 }, { t: 12.8, x: 540, y: C(1700), z: 1.06 },
    { t: 13.4, x: 540, y: C(3400), z: 1, dip: .25 }, { t: 18.4, x: 540, y: C(3400), z: 1.04 }, { t: 22.9, x: 540, y: C(3400), z: 1.0 },
    { t: 23.5, x: 540, y: C(5100), z: 1, dip: .25 }, { t: 36.4, x: 540, y: C(5100), z: 1.05 },
    { t: 37.0, x: 540, y: C(6800), z: 1, dip: .25 }, { t: 44.0, x: 540, y: C(6800), z: 1.05 },
    { t: 44.6, x: 540, y: C(8500), z: 1, dip: .25 }, { t: 56.4, x: 540, y: C(8500), z: 1.04 },
    { t: 57.0, x: 540, y: C(10200), z: 1, dip: .25 }, { t: 62.2, x: 540, y: C(10200), z: 1.06 },
    { t: 63.1, x: 540, y: 790, z: 1.04, sheet: 2 }, { t: 75.4, x: 540, y: 800, z: 1.0 },
    { t: 76.0, x: 540, y: C(1700), z: 1, dip: .2 }, { t: 90.3, x: 540, y: C(1700), z: 1.04 },
    { t: 90.9, x: 540, y: C(3400), z: 1, dip: .2 }, { t: 101.9, x: 540, y: C(3400), z: 1.06 },
    { t: 102.5, x: 540, y: C(5100), z: 1, dip: .2 }, { t: DURV, x: 540, y: C(5100), z: 1.03, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

const LINKS = [[1, 1700, 7.6], [1, 3400, 13.2], [1, 5100, 23.2], [1, 6800, 36.7], [1, 8500, 44.4], [1, 10200, 56.8], [2, 1700, 75.6], [2, 3400, 90.6], [2, 5100, 102.1]]
  .map(([sh, oy, tt], i) => ({ sheet: sh, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C ${i % 2 ? 440 : 640} ${oy - 300} ${i % 2 ? 640 : 440} ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .5), { col: VIO2, w: 6, head: true }) }));

// ---------- помощники ----------
function boy(c, x, y, s, o) { drawKid(c, x, y, s, o); }
function cross(c, x, y, r, p, o = {}) { stroke(c, `M ${x - r} ${y - r} L ${x + r} ${y + r} M ${x + r} ${y - r} L ${x - r} ${y + r}`, p, Object.assign({ col: RED, w: 10 }, o)); }
function check(c, x, y, s, p) { stroke(c, `M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 26 * s} L ${x + 38 * s} ${y - 30 * s}`, p, { col: GRN, w: 10 }); }
function ground(c, y, p, x0 = 80, x1 = 900) { stroke(c, `M ${x0} ${y} C ${lerp(x0, x1, .35)} ${y - 6} ${lerp(x0, x1, .7)} ${y + 6} ${x1} ${y - 2}`, p, { w: 4 }); }
// часы со стрелками
function clock(c, x, y, r, p, h = 1, m = 0, col = INK) {
  stroke(c, ellipsePath(x, y, r, r, 1.05, -1.6, 4), p, { w: 5, col });
  if (p >= 1) { const ah = (h % 12) / 12 * Math.PI * 2 - Math.PI / 2 + m / 60 * Math.PI / 6, am = m / 60 * Math.PI * 2 - Math.PI / 2;
    stroke(c, `M ${x} ${y} L ${x + Math.cos(ah) * r * .5} ${y + Math.sin(ah) * r * .5} M ${x} ${y} L ${x + Math.cos(am) * r * .78} ${y + Math.sin(am) * r * .78}`, 1, { w: 5, hand: false, col }); }
}
// мультик на экране: мигающие яркие кадры (быстрая смена картинок)
function cartoon(cc, w, h) {
  const k = Math.floor(T * 3) % 4, cols = ['#ff6b6b', '#ffd93d', '#6bcB77', '#4d96ff'];
  cc.fillStyle = cols[k]; cc.fillRect(-w / 2, -h / 2, w, h);
  cc.fillStyle = cols[(k + 2) % 4]; cc.beginPath(); cc.arc(-30 + (k % 2) * 60, 0, 34, 0, 7); cc.fill();
  cc.fillStyle = '#fff'; for (let i = 0; i < 5; i++) { cc.beginPath(); cc.arc(-w / 2 + 20 + ((i * 47 + k * 31) % (w - 40)), -h / 2 + 20 + ((i * 29 + k * 53) % (h - 40)), 6, 0, 7); cc.fill(); }
}
function screenGlow(c, x, y, r, a) { if (DRY || a <= 0) return; c.save(); const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(127,200,255,${.45 * a})`); g.addColorStop(1, 'rgba(127,200,255,0)'); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
function warmGlow(c, x, y, r, a) { if (DRY || a <= 0) return; c.save(); const g = c.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(255,205,90,${.4 * a})`); g.addColorStop(1, 'rgba(255,205,90,0)'); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
// кровать с ребёнком под одеялом
function bed(c, x, y, p, mood, look) {
  stroke(c, `M ${x - 200} ${y + 110} L ${x - 200} ${y - 70} C ${x - 196} ${y - 100} ${x - 156} ${y - 100} ${x - 152} ${y - 70} L ${x - 152} ${y + 20} L ${x + 200} ${y + 18} L ${x + 202} ${y + 110}`, p, { w: 6 });
  drawKid(c, x - 90, y - 20, .72, { pose: 'head', mood, look, p: p >= 1 ? 1 : 0 });
  const BL = `M ${x - 140} ${y + 10} C ${x - 40} ${y - 16} ${x + 80} ${y - 10} ${x + 196} ${y - 6} L ${x + 198} ${y + 60} C ${x + 80} ${y + 66} ${x - 40} ${y + 64} ${x - 146} ${y + 58} Z`;
  stroke(c, BL, p, { w: 5 }); fill(c, BL, clamp(p * 2 - 1), { col: VIO2, gap: 12, hand: false });
}
function moon(c, x, y, s, p) { const M = `M ${x + 20 * s} ${y - 40 * s} C ${x - 30 * s} ${y - 40 * s} ${x - 34 * s} ${y + 30 * s} ${x + 14 * s} ${y + 40 * s} C ${x - 12 * s} ${y + 14 * s} ${x - 6 * s} ${y - 22 * s} ${x + 20 * s} ${y - 40 * s} Z`; fill(c, M, p, { col: YEL, gap: 6, hand: false }); stroke(c, M, p, { w: 4, hand: false }); }

// ===================== СЦЕНА 1: мультик, чтобы уснул → наоборот =====================
function S1(c) {
  const t = T;
  write(c, 'МУЛЬТИК', 540, 330, A(.9, 1.6), { size: 96 });
  write(c, 'ПЕРЕД СНОМ', 540, 440, A(1.6, 2.4), { size: 96, col: VIO });
  drawTV(c, 700, 760, .95, A(.1, .9), { screen: cartoon });
  screenGlow(c, 700, 760, 380, A(.9, 1.3));
  boy(c, 300, 720, .9, { p: A(.3, 1.1), pose: 'stand', mood: t > 5.6 ? 'sad' : 'neutral', look: t > 5.6 ? [-.3, .2] : [1, 0] });
  write(c, 'чтобы уснул…', 300, 1110, A(1.98, 2.8), { font: 'note', size: 42 });
  // «капризничает больше» — каракули-злость над головой
  if (t > 5.6) stroke(c, scribble(220, 380, 560, 22, 9), A(5.6, 6.2), { col: RED, w: 6 });
  if (t > 6.2) { const k = popK(6.2); c.save(); c.translate(140, 640); c.scale(k.s, k.s); c.globalAlpha = k.a; write(c, '!!', 0, 0, 1, { size: 90, col: RED, hand: false }); c.restore(); }
}
sfx(.1, 'pop'); sfx(.9, 'pencil', .5); sfx(3.06, 'dun', .5); sfx(5.6, 'scratch', .6); sfx(6.2, 'boing', .5);

// ===================== СЦЕНА 2: смотрит спокойно → лежит до часу ночи =====================
function S2(c) {
  const t = T;
  const a1 = 1 - A(10.4, 10.8);
  if (a1 > 0) { c.save(); c.globalAlpha *= a1;
    boy(c, 380, 700, .95, { p: A(7.8, 8.5), pose: 'stand', mood: 'neutral', look: [.8, .3] });
    drawPhone(c, 640, 760, .8, A(8.0, 8.6), { glow: true, screen: (cc, w, h) => cartoon(cc, w, h) });
    write(c, 'спокойно', 380, 1120, A(8.46, 9.0), { font: 'note', size: 44 });
    write(c, 'работает?', 640, 1060, A(9.1, 9.9), { size: 64, col: VIO });
    c.restore(); }
  if (t > 10.6) {
    // окно с луной
    stroke(c, 'M 120 300 L 340 300 L 340 500 L 120 500 Z M 230 300 L 230 500 M 120 400 L 340 400', A(10.6, 11.0), { w: 5 });
    moon(c, 290, 360, .8, A(10.9, 11.2));
    c.save(); c.translate(480, 820); c.scale(1.35, 1.35); c.translate(-480, -820); bed(c, 480, 820, A(10.7, 11.3), 'scared', [0, -.6]); c.restore();
    clock(c, 780, 420, 90, A(11.3, 11.8), 1, 0, RED);
    write(c, '01:00', 780, 580, A(12.12, 12.6), { size: 76, col: RED });
  }
}
sfx(7.8, 'pop'); sfx(8.0, 'click', .6); sfx(9.1, 'pencil', .5); sfx(10.7, 'paper'); sfx(11.3, 'tick'); sfx(12.12, 'tick'); sfx(12.4, 'tick');

// ===================== СЦЕНА 3: режим «день» + больше времени, чтобы успокоиться =====================
function S3(c) {
  const t = T;
  drawTV(c, 260, 470, .75, A(13.14, 13.7), { screen: cartoon });
  screenGlow(c, 260, 470, 260, A(13.7, 14));
  write(c, 'быстрая смена', 260, 660, A(14.02, 14.8), { font: 'note', size: 38 });
  arrow(c, 'M 430 470 C 500 440 560 440 610 470', A(15.2, 15.6), { w: 6 });
  drawKid(c, 780, 500, .95, { pose: 'head', mood: 'scared', p: A(15.3, 15.9) });
  thought(c, 620, 300, 260, 150, A(16.7, 17.2), { tail: [740, 430], draw: cc => drawSun(cc, 0, 0, 38, 1) });
  // больше времени, чтобы успокоиться
  write(c, 'время, чтобы успокоиться', 540, 820, A(18.7, 19.9), { font: 'note', size: 42 });
  compareBars(c, 260, 1240, 300, [['без\nмультика', .35, '#c9c2de'], ['после\nмультика', .9, RED]], 19.9, { bw: 200, gap: 160, dt: .6 });
  if (t > 21.0) write(c, 'дольше!', 700, 940, A(21.0, 21.6), { size: 64, col: RED, rot: -.06 });
}
sfx(13.14, 'pop'); sfx(15.2, 'whoosh', .5); sfx(15.3, 'pop'); sfx(16.7, 'magic'); sfx(19.9, 'grow'); sfx(20.6, 'grow'); sfx(21.0, 'stamp', .6);

// ===================== СЦЕНА 4: ВОЗ, 2019 — цифры =====================
function S4(c) {
  const t = T;
  card(c, 540, 380, 820, 220, -.02, A(23.34, 23.8), (cc) => {
    tape(cc, 0, -106, 260, .04);
    write(cc, 'Всемирная организация', 0, -26, A(23.4, 24.4), { size: 54, hand: false });
    write(cc, 'здравоохранения', 0, 34, A(24.4, 25.2), { size: 54, hand: false });
    write(cc, '2019', 300, 84, A(25.66, 26.2), { size: 58, col: VIO, hand: false });
  });
  if (t > 24.0) [[150, 290, 24.0], [930, 300, 24.6], [140, 480, 25.2], [940, 470, 25.9], [540, 230, 26.5]].forEach(([x, y, a], i) => { if (t > a) sparkle(c, x, y, (26 + 8 * Math.sin(t * 5 + i)) * Math.min(1, (t - a) * 3), .9, YEL); });
  write(c, 'конкретные цифры:', 540, 590, A(26.74, 27.6), { font: 'note', size: 42 });
  // до 2 лет — совсем нет
  drawBaby(c, 180, 760, .6, { p: A(27.92, 28.5), mood: 'happy', pacifier: true });
  write(c, 'до 2 лет', 400, 760, A(28.7, 29.3), { size: 62, align: 'left' });
  drawTV(c, 760, 760, .45, A(29.48, 29.9), { on: false });
  cross(c, 760, 762, 80, A(30.9, 31.4));
  write(c, 'СОВСЕМ НЕТ', 560, 900, A(31.5, 32.1), { size: 60, col: RED });
  // 2–4 года — не больше часа
  drawKid(c, 180, 1060, .55, { pose: 'stand', mood: 'happy', p: A(32.42, 33.0) });
  write(c, '2–4 года', 400, 1090, A(32.58, 33.3), { size: 62, align: 'left' });
  clock(c, 790, 1080, 70, A(33.5, 33.9), 1, 0);
  write(c, '≤ 1 часа в день', 560, 1230, A(33.72, 34.8), { size: 60, col: VIO });
  if (t > 35.12) { arrow(c, 'M 900 1000 L 900 1240', A(35.12, 35.6), { w: 6, col: GRN }); write(c, 'меньше —', 900, 960, A(35.3, 35.8), { font: 'note', size: 32, col: GRN }); write(c, 'лучше', 900, 1290, A(36.0, 36.4), { font: 'note', size: 32, col: GRN }); }
}
sfx(23.34, 'paper'); sfx(25.66, 'stamp', .6); sfx(27.92, 'pop'); sfx(29.48, 'pop'); sfx(30.9, 'stamp'); sfx(32.42, 'pop'); sfx(33.5, 'tick'); sfx(35.12, 'whoosh', .5);

// ===================== СЦЕНА 5: выключить — слёзы; заменить; нелегко =====================
function S5(c) {
  const t = T;
  write(c, 'ВЫКЛЮЧИТЬ?', 540, 330, A(37.9, 38.7), { size: 92 });
  drawTV(c, 300, 640, .8, A(36.9, 37.5), t > 38.4 ? { on: false } : { screen: cartoon });
  if (t > 38.2) { const k = popK(38.2); c.save(); c.translate(430, 520); c.scale(k.s, k.s); c.globalAlpha = k.a; stroke(c, ellipsePath(0, 0, 30, 30, 1.05, -1.6, 3) + ' M 0 -36 L 0 -8', 1, { w: 6, col: RED, hand: false }); c.restore(); }
  drawKid(c, 720, 620, .9, { pose: 'stand', mood: t > 39.2 ? 'sad' : 'neutral', p: A(37.2, 37.9), look: [-.6, .2] });
  if (t > 39.4) { write(c, 'ааа!', 860, 500, A(39.42, 39.8), { size: 62, col: RED, rot: .1 }); if (!DRY) for (let i = 0; i < 4; i++) { const k = (t * 1.4 + i * .25) % 1; c.save(); c.globalAlpha = 1 - k; c.fillStyle = BLU; c.beginPath(); c.ellipse(680 + (i % 2) * 70, 630 + k * 60, 6, 9, 0, 0, 7); c.fill(); c.restore(); } }
  // заменить
  write(c, 'нужно', 300, 1020, A(40.9, 41.3), { font: 'note', size: 42 });
  write(c, 'ЗАМЕНИТЬ', 560, 1030, A(41.5, 42.1), { size: 90, col: VIO });
  // нелегко — ступеньки
  stroke(c, 'M 160 1260 L 260 1260 L 260 1200 L 360 1200 L 360 1140 L 460 1140 L 460 1080', A(42.24, 43.0), { w: 5 });
  write(c, 'нелегко, да', 720, 1210, A(43.1, 44.0), { font: 'note', size: 44 });
}
sfx(36.9, 'pop'); sfx(38.2, 'click'); sfx(39.42, 'tremble', .5); sfx(41.5, 'magic'); sfx(42.24, 'pencil', .5);

// ===================== СЦЕНА 6: вечерний ритуал =====================
function S6(c) {
  const t = T;
  write(c, 'ВЕЧЕРНИЙ РИТУАЛ', 540, 330, A(44.8, 46.0), { size: 88, col: VIO });
  write(c, 'советуют психологи', 540, 420, A(46.0, 47.3), { font: 'note', size: 40 });
  write(c, 'один и тот же — каждый вечер', 540, 480, A(47.94, 49.0), { font: 'note', size: 40, col: VIO });
  hilite(c, 200, 880, 310, 40, A(49.0, 49.5));
  // ванна
  const BT = 'M 90 640 L 330 640 C 330 720 290 750 210 750 C 130 750 90 720 90 640 Z';
  stroke(c, BT + ' M 120 750 L 110 780 M 300 750 L 310 780 M 300 640 L 300 570 C 300 550 330 550 330 570', A(50.94, 51.4), { w: 5 });
  if (t > 51.2 && !DRY) for (let i = 0; i < 5; i++) { const k = (t * .6 + i * .2) % 1; c.save(); c.globalAlpha = .7 * (1 - k); c.strokeStyle = BLU; c.lineWidth = 3; c.beginPath(); c.arc(130 + i * 40, 620 - k * 80, 10 + i % 2 * 5, 0, 7); c.stroke(); c.restore(); }
  write(c, 'ванна', 210, 850, A(51.0, 51.5), { font: 'note', size: 40 });
  // пижама
  const PJ = 'M 470 560 L 420 600 L 440 640 L 470 620 L 470 760 L 590 760 L 590 620 L 620 640 L 640 600 L 590 560 C 570 580 490 580 470 560 Z';
  fill(c, PJ, A(51.8, 52.2), { col: '#9fd3f5', gap: 10 }); stroke(c, PJ, A(51.56, 52.0), { w: 5 });
  if (t > 52.0) [[500, 640], [560, 690], [510, 730]].forEach(([x, y]) => star(c, x, y, 12, 1, { hand: false }));
  write(c, 'пижама', 530, 850, A(51.6, 52.1), { font: 'note', size: 40 });
  // приглушённый свет — ночник
  warmGlow(c, 800, 640, 220, A(52.4, 52.9));
  stroke(c, 'M 740 700 L 860 700 L 830 600 L 770 600 Z M 800 700 L 800 760 M 760 760 L 840 760', A(52.2, 52.6), { w: 5 });
  fill(c, 'M 740 700 L 860 700 L 830 600 L 770 600 Z', A(52.5, 52.8), { col: '#FFE6A0', gap: 9 });
  write(c, 'мягкий свет', 800, 850, A(52.3, 52.8), { font: 'note', size: 40 });
  // сборник сказок как сериал
  ['серия 1', 'серия 2', 'серия 3'].forEach((s, i) => {
    const k = A(53.2 + i * .35, 53.55 + i * .35);
    card(c, 260 + i * 270, 1080, 220, 170, [-.05, .02, .05][i], k, (cc) => { stroke(cc, 'M -70 -40 L 70 -40 M -70 -10 L 50 -10 M -70 20 L 60 20', 1, { col: '#b9b2c8', w: 5, hand: false }); write(cc, s, 0, 66, 1, { font: 'note', size: 30, col: VIO, hand: false }); });
  });
  write(c, 'сказки — как сериал', 540, 1250, A(54.3, 55.3), { size: 62, col: COR, hand: false });
  if (t > 55.5) { moon(c, 860, 1220, .6, A(55.5, 55.9)); }
}
sfx(48.8, 'magic'); sfx(50.94, 'pop'); sfx(51.2, 'sparkle', .5); sfx(51.56, 'pop'); sfx(52.2, 'click', .6); [53.2, 53.55, 53.9].forEach(x => sfx(x, 'paper', .7)); sfx(54.3, 'chime');

// ===================== СЦЕНА 7: повтор = безопасность =====================
function S7(c) {
  const t = T;
  write(c, 'ПОВТОР', 540, 340, A(56.68, 57.4), { size: 100, col: VIO });
  // 7 вечеров — одинаковые луны
  for (let i = 0; i < 7; i++) { const x = 150 + i * 120, k = A(57.0 + i * .18, 57.3 + i * .18); stroke(c, ellipsePath(x, 520, 46, 46, 1.05, -1.6, i), k, { w: 4.5 }); if (k >= 1) moon(c, x, 520, .55, 1); }
  write(c, 'как вчера', 540, 650, A(60.72, 61.6), { size: 60 });
  check(c, 760, 620, 1, A(61.6, 62.0));
  // щит-сердце безопасности над спящим малышом
  const SH = 'M 540 760 C 620 790 680 780 700 770 C 700 900 640 980 540 1020 C 440 980 380 900 380 770 C 400 780 460 790 540 760 Z';
  fill(c, SH, A(58.9, 59.4), { col: '#CDEBD2', gap: 11 }); stroke(c, SH, A(58.34, 58.9), { w: 6 });
  heart(c, 540, 880, 44, A(59.2, 59.8));
  write(c, 'безопасно', 540, 1130, A(58.88, 59.9), { size: 70, col: GRN });
  drawBaby(c, 540, 1240, .4, { p: A(60.0, 60.4), mood: 'sleep' });
}
sfx(56.68, 'chime'); for (let i = 0; i < 7; i++) sfx(57.0 + i * .18, 'pop', .4); sfx(58.34, 'magic'); sfx(59.2, 'heartbeat', .6); sfx(61.6, 'tick'); sfx(FLIP0, 'flip');

// ===================== СЦЕНА 8 (лист 2): анкета =====================
function S8(c) {
  const t = T;
  write(c, 'ЧЕМ ЗАМЕНИТЬ', 520, 330, A(63.2, 64.2), { size: 80, col: VIO });
  write(c, 'уже сегодня', 520, 410, A(64.3, 65.0), { font: 'note', size: 40 });
  const F = [['Имя:', HERO.name, 530, 65.52, 65.94], ['Возраст:', '2 года', 620, 66.76, 66.9]];
  F.forEach(([lab, val, y, a, b]) => {
    const lw = measure(c, lab, { font: 'neu', size: 42 });
    write(c, lab, 100, y, A(a, a + .2), { font: 'neu', size: 42, col: PENCIL, align: 'left', hand: false });
    stroke(c, `M ${110 + lw} ${y + 12} L 620 ${y + 10}`, A(a, a + .2), { pencil: true, hand: false });
    write(c, val, 130 + lw, y - 4, A(b, b + .6), { size: 66, col: VIO, align: 'left' });
  });
  write(c, 'Фото:', 700, 500, A(67.66, 67.9), { font: 'neu', size: 40, col: PENCIL, align: 'left', hand: false });
  dotted(c, 'M 700 520 L 890 520 L 890 700 L 700 700 L 700 520', A(67.66, 67.9), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
  photo(c, IMG.covb, 795, 610, 140, 140, .06, A(68.0, 68.4), { src: [60, 140, 320, 320], filter: 'grayscale(1) sepia(.35) contrast(1.08)', border: 9, bottom: 24 });
  write(c, 'Любимая игрушка:', 100, 760, A(69.16, 69.5), { font: 'neu', size: 42, col: PENCIL, align: 'left', hand: false });
  write(c, 'заяц', 470, 756, A(69.64, 70.2), { size: 66, col: VIO, align: 'left' });
  drawBunny(c, 720, 760, .55, { p: A(69.8, 70.4), mood: 'happy' });
  write(c, 'Стиль картинок:', 100, 900, A(70.9, 71.2), { font: 'neu', size: 42, col: PENCIL, align: 'left', hand: false });
  [['Акварель', 'st1', 230, 72.86], ['Казахский', 'st2', 510, 74.02], ['Аниме', 'st3', 790, 74.7]].forEach(([lab, key, x, a], i) =>
    photo(c, IMG[key], x, 1080, 160, 230, [-.05, .02, .05][i], A(a, a + .35), { border: 10, bottom: 44, cap: lab, capSize: 28, seed: i }));
  circleAround(c, 230, 1090, 120, 162, A(75.1, 75.5), { col: RED, w: 7 });
}
sfx(63.2, 'pencil', .5); sfx(65.94, 'pencil', .6); sfx(67.0, 'pencil', .6); sfx(68.0, 'tape'); sfx(69.8, 'pop'); sfx(70.0, 'giggle', .5); [72.86, 74.02, 74.7].forEach(x => sfx(x, 'tape')); sfx(75.1, 'chime');

// ===================== СЦЕНА 9: книжка, языки, как читать =====================
const SPREADS = [['covb', 'p1'], ['p2', 'night']];
const FLIPS = [[78.0, 78.7]];
function pageDraw(c, key, x, y, w, h) {
  if (DRY || w < 2) return;
  if (IMG[key]) { c.drawImage(IMG[key], x, y, w, h); return; }
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(w / 360, h / 360);
  c.fillStyle = '#E7E2F7'; c.fillRect(0, 0, 360, 360);
  moon(c, 290, 70, .8, 1);
  drawKid(c, 130, 200, .7, { pose: 'head', mood: 'sleep', noBlink: true });
  drawBunny(c, 250, 200, .42, { mood: 'sleep', noBlink: true });
  c.fillStyle = 'rgba(155,107,224,.85)'; c.beginPath(); c.roundRect(20, 240, 320, 90, 16); c.fill();
  write(c, 'Спокойной ночи!', 180, 300, 1, { size: 36, col: '#fff', hand: false });
  c.restore();
}
function S9(c) {
  const t = T;
  const k = popK(75.7, .5); const cx = 520, cy = 560, pw = 330, ph = 330;
  if (t > 75.7) {
    c.save(); c.translate(cx, cy); c.scale(clamp(k.s, 0, 1.15), clamp(k.s, 0, 1.15)); c.translate(-cx, -cy); c.globalAlpha = k.a;
    const x0 = cx - pw, y0 = cy - ph / 2;
    shadowRect(c, x0 - 16, y0 - 14, pw * 2 + 32, ph + 30, 18, 22, .35);
    if (!DRY) { c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(x0 - 18, y0 - 16, pw * 2 + 36, ph + 34, 14); c.fill(); c.fillStyle = '#efe8da'; c.fillRect(x0 - 6, y0 - 4, pw * 2 + 12, ph + 12); }
    let si = 0; FLIPS.forEach(([a, b]) => { if (t >= b) si++; });
    const fl = FLIPS.find(([a, b]) => t >= a && t < b); const cur = SPREADS[si], nxt = SPREADS[Math.min(si + 1, SPREADS.length - 1)];
    pageDraw(c, cur[0], x0, y0, pw, ph); pageDraw(c, fl ? nxt[1] : cur[1], cx, y0, pw, ph);
    if (fl && !DRY) { const th = ease(seg(t, fl[0], fl[1])) * Math.PI; const cs = Math.cos(th); const w = pw * Math.abs(cs), lift = Math.sin(th) * 22;
      if (cs > 0) pageDraw(c, cur[1], cx, y0 - lift, w, ph + lift * 2); else pageDraw(c, nxt[0], cx - w, y0 - lift, w, ph + lift * 2);
      c.fillStyle = `rgba(0,0,0,${.25 * Math.sin(th)})`; c.fillRect(cs > 0 ? cx : cx - w, y0 - lift, w, ph + lift * 2); }
    if (!DRY) { const g = c.createLinearGradient(cx - 40, 0, cx + 40, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(cx - 40, y0, 80, ph); }
    c.restore();
  }
  write(c, 'со своим зайцем', 700, 300, A(79.14, 79.9), { font: 'note', size: 40, col: VIO });
  arrow(c, 'M 760 320 C 800 350 800 380 780 420', A(79.9, 80.2), { w: 5, col: VIO });
  // языки
  [['РУС', 230, 80.84], ['ҚАЗ', 470, 82.36], ['ENG', 710, 82.88]].forEach(([s, x, a], i) =>
    card(c, x, 870, 180, 100, [-.04, .03, -.02][i], A(a, a + .35), (cc) => write(cc, s, 0, 18, 1, { size: 56, col: VIO, hand: false })));
  // как читать
  const rk = A(83.78, 84.2);
  drawPhone(c, 200, 1150, .5, A(85.64, 86.2), { screen: (cc, w, h) => { if (IMG.p1) cc.drawImage(IMG.p1, -w / 2, -w / 2 - 20, w, w); } });
  write(c, 'с телефона', 200, 1290, A(86.12, 86.8), { font: 'note', size: 34, hand: false });
  // распечатка
  stroke(c, 'M 420 1050 L 520 1070 L 520 1230 L 420 1210 Z M 520 1070 L 620 1050 L 620 1210 L 520 1230', A(86.96, 87.5), { w: 5 });
  write(c, 'распечатать', 520, 1290, A(87.0, 87.6), { font: 'note', size: 34, hand: false });
  // твёрдый переплёт
  if (t > 88.3) { const kk = popK(88.3); c.save(); c.translate(810, 1140); c.rotate(-.05); c.scale(kk.s, kk.s); c.globalAlpha = kk.a;
    shadowRect(c, -80, -100, 160, 200, 10, 12, .3);
    if (!DRY) { c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-80, -100, 160, 200, 8); c.fill(); if (IMG.covb) c.drawImage(IMG.covb, -66, -86, 132, 132); c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(-80, -100, 12, 200); }
    c.restore(); }
  write(c, 'твёрдый переплёт', 810, 1290, A(89.5, 90.2), { font: 'note', size: 34, col: VIO, hand: false });
  if (rk <= 0) return;
}
sfx(75.7, 'magic'); sfx(78.0, 'flip'); sfx(79.14, 'pencil', .5); [80.84, 82.36, 82.88].forEach(x => sfx(x, 'pop')); sfx(85.64, 'pop'); sfx(86.96, 'paper'); sfx(88.3, 'thump'); sfx(89.5, 'chime');

// ===================== СЦЕНА 10: воображение; конкурент телефону =====================
function S10(c) {
  const t = T;
  write(c, 'КАЖДЫЙ ВЕЧЕР', 520, 330, A(90.68, 91.6), { size: 84, col: VIO });
  drawKid(c, 260, 600, .95, { pose: 'head', mood: 'happy', p: A(91.0, 91.6), look: [.6, -.6] });
  thought(c, 640, 560, 440, 280, A(92.4, 92.9), { tail: [340, 560], draw: cc => {
    if (T > 93.7) drawSun(cc, -120, -40, 40, A(93.7, 94.2), { face: false });
    if (T > 94.2) { stroke(cc, 'M -20 70 L -20 -10 L 20 -50 L 60 -10 L 60 70 Z M 10 70 L 10 30 L 30 30 L 30 70', A(94.2, 94.8), { w: 4.5 }); }
    if (T > 94.8) drawBunny(cc, 140, 30, .35, { p: A(94.8, 95.3), mood: 'happy' });
    if (T > 95.3) star(cc, -100, 70, 16, A(95.3, 95.6), { hand: false });
  } });
  write(c, 'учится представлять', 540, 820, A(93.72, 95.0), { size: 56 });
  // телефон против книжки
  drawPhone(c, 260, 1120, .55, A(97.62, 98.1), { glow: true, screen: (cc, w, h) => cartoon(cc, w, h) });
  write(c, 'VS', 520, 1140, A(98.6, 99.0), { size: 90, col: RED });
  if (t > 99.74) { const kk = popK(99.74); c.save(); c.translate(780, 1100); c.rotate(.05); c.scale(kk.s * 1.05, kk.s * 1.05); c.globalAlpha = kk.a;
    shadowRect(c, -100, -110, 200, 220, 10, 12, .3);
    if (!DRY) { c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-100, -110, 200, 220, 10); c.fill(); if (IMG.covb) c.drawImage(IMG.covb, -86, -96, 172, 172); }
    c.restore(); }
  write(c, 'герой — он сам!', 760, 1290, A(100.88, 101.7), { size: 54, col: COR, hand: false });
  if (t > 101.0) for (let i = 0; i < 6; i++) sparkle(c, 780 + Math.cos(i + t) * 150, 1100 + Math.sin(i * 2 + t) * 140, 9 + 4 * Math.sin(t * 6 + i), .9, YEL);
}
sfx(90.68, 'pencil', .5); sfx(91.0, 'pop'); sfx(92.4, 'magic'); sfx(93.7, 'sparkle'); sfx(94.8, 'pop', .6); sfx(97.62, 'click', .6); sfx(98.6, 'stamp'); sfx(99.74, 'chime'); sfx(101.0, 'sparkle');

// ===================== СЦЕНА 11: призыв =====================
const CTA0 = 102.28;
function S11(c) { ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', off: 20, gender: HERO.gender, slow: .85 }); }
ctaSfx(CTA0, { slow: .85 });

const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 7.6, fn: S2 },
  { sheet: 1, ox: 0, oy: 3400, t0: 13.0, fn: S3 },
  { sheet: 1, ox: 0, oy: 5100, t0: 23.2, fn: S4 },
  { sheet: 1, ox: 0, oy: 6800, t0: 36.7, fn: S5 },
  { sheet: 1, ox: 0, oy: 8500, t0: 44.4, fn: S6 },
  { sheet: 1, ox: 0, oy: 10200, t0: 56.6, fn: S7 },
  { sheet: 2, ox: 0, oy: 0, t0: 62.8, fn: S8 },
  { sheet: 2, ox: 0, oy: 1700, t0: 75.5, fn: S9 },
  { sheet: 2, ox: 0, oy: 3400, t0: 90.5, fn: S10 },
  { sheet: 2, ox: 0, oy: 5100, t0: 102.0, fn: S11 },
];

// ---------- крупные слова ----------
const PUNCH = [[4.64, 'НАОБОРОТ!', { y: 1240, size: 150, col: RED }], [17.44, 'РЕЖИМ «ДЕНЬ»', { y: 1050, size: 120 }], [54.32, 'КАК СЕРИАЛ', { y: 960, size: 120, col: COR }]];
// ---------- музыка ----------
const MUSIC = [[0, 'mystery'], [23.2, 'pluck'], [36.7, 'mystery'], [44.4, 'calm'], [62.4, 'play'], [90.5, 'cel'], [102.2, 'up'], [DURV - 3.2, 'end']];
// ---------- обложка ----------
const COVER = { t: 3.5, title: ['Мультик', 'перед сном?'], sub: 'почему выходит наоборот', crop: [110, 450, 860, 860] };
