// ===== Рилс №4 «Ревность к младшему: «Унеси его обратно»» — голос Томирис 21.12.2026 (115 с) =====
// Хук: «Как бы вы отреагировали, если бы муж привёл домой вторую жену?» → для двухлетки рождение малыша ощущается так же
// (сравнение из книги Адель Фабер и Элейн Мазлиш «Братья и сёстры», фото обложки прислала Томирис).
// Сказка: ёжик в норке, у которого появился малыш; мамина любовь как солнце — хватает всем, это не пирог.

const HERO = { name: 'Айлин', gender: 'girl' };   // старшая — девочка; малыш — Тимур
const BABY_NAME = 'Тимур';
const SPEED = { hide: 101.7 };                      // значок «×2» справа вверху, прячется к концовке

const ASSETS = [['covg', '../_engine/img/bb-cover-g.jpg'], ['p1', '../_engine/img/bb-p1-g.jpg'], ['p2', '../_engine/img/bb-p2-g.jpg'], ['p3', '../_engine/img/bb-p3-g.jpg'],
  ['faber', 'faber.jpg']];

const DURV = 118.5;
const DUR = DURV;
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

const FLIP0 = 46.0, FLIP1 = 46.8;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1.05, r: 0, sheet: 2 };

// ---------- субтитры ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'Как бы вы отреагировали,'], [1.48, 'если бы ваш муж привёл домой'], [2.82, '*вторую* *жену*'], [3.94, 'и сказал:'], [4.56, '«Теперь вы будете жить вместе.'], [6.18, 'Люби её»?'], [6.95, null],
    [7.12, 'Для двухлетки рождение малыша'], [8.56, 'ощущается *точно* *так* *же.*'], [9.82, 'Это сравнение из известной книги'], [11.38, 'Адель Фабер и Элейн Мазлиш'], [12.92, 'про детскую *ревность.*'], [14.4, null],
    [14.62, 'Представьте, что эта новая жена'], [16.0, 'совсем молоденькая, милая,'], [18.02, 'все ей восхищаются,'], [19.3, 'и делить с ней нужно *всё.*'], [21.1, null],
    [21.52, 'Вам бы хотелось её *ущипнуть?*'], [23.0, 'Малышу так же хочется.'], [24.8, null],
    [24.96, 'Когда мы ругаем ребёнка,'], [26.46, 'он слышит:'], [27.54, '«Малыш *важнее,*'], [29.04, 'а меня теперь только ругают».'],
    [30.88, 'И щиплет снова.'], [32.28, 'Просто аккуратнее,'], [33.26, 'чтобы *никто* *не* *видел.*'], [34.3, null],
    [34.44, 'Психологи предлагают другое правило:'], [36.4, '*Злиться* *можно.*'], [37.6, '*Обижать* *нельзя.*'], [38.94, 'Чувства разрешаем,'], [40.26, 'поступок останавливаем.'], [42.0, null],
    [42.28, 'А ещё старшему нужна'], [43.26, 'своя *важная* *роль,*'], [44.7, 'которой можно гордиться.'], [46.0, null],
    [46.26, 'В одной из наших сказок'], [47.88, 'у зверька в норке появляется малыш.'], [50.02, 'Зверьку *грустно* и обидно.'], [51.9, null],
    [52.08, 'Мама это замечает и обнимает его.'], [54.74, 'Он становится'], [56.28, '*главным* *помощником.*'], [57.4, null],
    [57.54, 'А мамина любовь в сказке'], [58.72, 'похожа на *солнце:*'], [60.0, 'его хватает *всем.*'], [61.32, 'И делить его, как пирог,'], [62.72, 'не нужно.'], [63.6, null],
    [63.88, 'Двухлетка не может объяснить словами,'], [65.5, 'что ревнует.'], [66.16, 'Но в сказке он *узнаёт* *себя.*'], [67.9, null],
    [68.2, 'А теперь покажу, как это выглядит,'], [69.62, 'когда зверёк в норке —'], [70.64, 'ваш старший малыш.'], [72.2, null],
    [72.46, 'Пишете его имя, возраст'], [74.0, 'и имя малыша.'], [75.0, null], [75.38, 'Загружаете фото.'],
    [76.74, 'Героем можно сделать'], [77.66, 'самого ребёнка'], [78.56, 'или его любимую игрушку.'],
    [79.98, 'И получаете короткую книжку'], [82.04, 'с крупными яркими картинками'], [83.9, 'и *повторяющимися* фразами,'], [85.5, 'как любят именно двухлетки.'],
    [86.8, 'Где старший *гордо* помогает маме'], [90.42, 'и знает, что солнца хватит всем.'], [92.8, null],
    [93.06, 'Её особенно удобно читать перед сном,'], [94.96, 'когда младший уже уснул.'], [96.36, 'В эти минуты у старшего'],
    [97.7, 'есть мама *только* *для* *него*'], [99.36, 'и история только про него.'], [101.6, null],
    [101.96, 'Напишите *ИСТОРИЯ* —'], [102.88, 'я пришлю промокод.'], [104.02, 'С ним вы уже сейчас бесплатно'], [105.58, 'создадите первые страницы сказки,'],
    [107.28, 'где герой — ваш старший.'], [109.12, 'А всю книжку получите'], [110.32, 'со скидкой *20%.*'], [111.8, null],
    [112.04, 'А это видео перешлите подруге,'], [113.54, 'которая ждёт *второго.*'], [114.9, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const CAM = (() => {
  const C = oy => oy + 790;
  const K = [
    { t: 0, x: 520, y: 720, z: 1.15, sheet: 1 }, { t: 2.6, x: 540, y: 760, z: 1.08 }, { t: 6.8, x: 540, y: 790, z: 1.0 },
    { t: 7.4, x: 540, y: C(1700), z: 1, dip: .25 }, { t: 9.6, x: 540, y: C(1700), z: 1.04 }, { t: 14.2, x: 540, y: C(1700) + 20, z: 1.04 },
    { t: 14.8, x: 540, y: C(3400), z: 1, dip: .25 }, { t: 21.0, x: 540, y: C(3400), z: 1.06 },
    { t: 21.6, x: 540, y: C(5100), z: 1, dip: .25 }, { t: 24.6, x: 540, y: C(5100), z: 1.04 }, { t: 30.6, x: 540, y: C(5100), z: 1.0 }, { t: 31.4, x: 540, y: C(5100) + 60, z: 1.03 }, { t: 34.0, x: 540, y: C(5100) + 60, z: 1.04 },
    { t: 34.6, x: 540, y: C(6800), z: 1, dip: .25 }, { t: 41.8, x: 540, y: C(6800), z: 1.06 },
    { t: 42.4, x: 540, y: C(8500), z: 1, dip: .25 }, { t: 45.9, x: 540, y: C(8500), z: 1.08 },
    { t: 46.8, x: 540, y: 790, z: 1.05, sheet: 2 }, { t: 51.5, x: 530, y: 790, z: 1.06 }, { t: 57.2, x: 540, y: 800, z: 1.02 },
    { t: 57.8, x: 540, y: C(1700), z: 1, dip: .2 }, { t: 63.4, x: 540, y: C(1700), z: 1.05 },
    { t: 64.0, x: 540, y: C(3400), z: 1, dip: .2 }, { t: 67.9, x: 540, y: C(3400), z: 1.06 },
    { t: 68.5, x: 540, y: C(5100), z: 1, dip: .2 }, { t: 80.0, x: 540, y: C(5100), z: 1.03 }, { t: 81.0, x: 540, y: C(5100), z: 1.0 }, { t: 92.6, x: 540, y: C(5100), z: 1.05 },
    { t: 93.2, x: 540, y: C(6800), z: 1, dip: .2 }, { t: 101.6, x: 540, y: C(6800), z: 1.07 },
    { t: 102.2, x: 540, y: C(8500), z: 1, dip: .2 }, { t: DURV, x: 540, y: C(8500), z: 1.03, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

const LINKS = [1700, 3400, 5100, 6800, 8500].map((oy, i) => {
  const tt = [7.0, 14.5, 21.3, 34.3, 42.1][i];
  return { sheet: 1, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C 640 ${oy - 300} 440 ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .5), { col: VIO2, w: 6, head: true }) };
}).concat([1700, 3400, 5100, 6800, 8500].map((oy, i) => {
  const tt = [57.3, 63.7, 68.1, 92.8, 101.7][i];
  return { sheet: 2, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C 440 ${oy - 300} 640 ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .5), { col: VIO2, w: 6, head: true }) };
}));

// ---------- помощники ----------
// пузырь речи: карточка + хвостик к говорящему
function bubble(c, x, y, w, h, k, tail, draw) {
  if (k <= 0) return;
  if (tail) stroke(c, `M ${x + tail[0] * .25 - 20} ${y + h / 2 - 4} L ${x + tail[0]} ${y + h / 2 + tail[1]} L ${x + tail[0] * .25 + 22} ${y + h / 2 - 4}`, clamp(k * 2 - 1), { w: 4.5, hand: false });
  card(c, x, y, w, h, -.02, k, draw);
}
// облако-тучка с дождём
function rainCloud(c, x, y, p, a = 1) {
  if (p <= 0 || a <= 0) return; c.save(); c.globalAlpha *= a;
  const CL = `M ${x - 110} ${y + 30} C ${x - 150} ${y + 30} ${x - 140} ${y - 30} ${x - 96} ${y - 26} C ${x - 90} ${y - 76} ${x - 20} ${y - 82} ${x} ${y - 46} C ${x + 30} ${y - 90} ${x + 110} ${y - 70} ${x + 104} ${y - 20} C ${x + 150} ${y - 20} ${x + 150} ${y + 32} ${x + 110} ${y + 30} Z`;
  fill(c, CL, p, { col: '#b8b4c6', gap: 10 }); stroke(c, CL, p, { w: 5 });
  if (p >= 1 && !DRY) { c.strokeStyle = BLU; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { const k = (T * 1.3 + i * .37) % 1; const rx = x - 80 + i * 32; c.globalAlpha = a * (1 - k); c.beginPath(); c.moveTo(rx, y + 44 + k * 90); c.lineTo(rx - 5, y + 62 + k * 90); c.stroke(); } }
  c.restore();
}
// фата и веночек для «второй жены» (рисовать после drawMom в тех же x, y, s)
function veil(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const V = 'M -44 -62 C -10 -92 34 -92 52 -60 C 82 -10 96 70 104 170 L 74 176 C 66 90 56 20 36 -34 C 10 -52 -20 -54 -44 -62 Z';
  fill(c, V, p, { col: '#EDE6FF', gap: 9, alpha: .8 }); stroke(c, V, p, { w: 3.5, col: VIO2 });
  [[-34, -66, COR], [-8, -80, YEL], [20, -82, PINK], [44, -68, COR]].forEach(([fx, fy, col], i) => { if (p > .5 + i * .1) { heart(c, fx, fy, 9, 1, { fillCol: col, hand: false }); } });
  c.restore();
}
// плюшевый мишка (любимая игрушка)
function teddy(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const B = ellipsePath(0, 60, 58, 66, 1.04, -1.6, 3), H = ellipsePath(0, -30, 50, 46, 1.04, -1.6, 5), E1 = ellipsePath(-40, -66, 18, 18, 1.05, 0, 2), E2 = ellipsePath(40, -66, 18, 18, 1.05, 0, 4);
  [E1, E2, B, H].forEach(d => fill(c, d, p, { col: '#C98E5A', gap: 9 }));
  [E1, E2, B, H].forEach(d => stroke(c, d, p, { w: 4.5 }));
  stroke(c, ellipsePath(0, -16, 20, 14, 1.05, 0, 6), p, { w: 3.5 });
  if (p >= 1 && !DRY) { eye(c, -18, -38, 7, 8, 5, [0, 0], blinkAt(T, 21)); eye(c, 18, -38, 7, 8, 5, [0, 0], blinkAt(T, 21)); c.fillStyle = INK; c.beginPath(); c.arc(0, -20, 5, 0, 7); c.fill(); cheeks(c, -30, 30, -16, 7, .5); }
  c.restore();
}
function ground(c, y, p) { stroke(c, `M 70 ${y} C 360 ${y - 6} 700 ${y + 6} 1000 ${y - 2}`, p, { w: 4 }); }
function girl(c, x, y, s, o) { drawKid(c, x, y, s, o); kidExtras(c, x, y, s, { p: o.p, girl: true, alpha: o.alpha }); }
// красный крест
function cross(c, x, y, r, p, o = {}) { stroke(c, `M ${x - r} ${y - r} L ${x + r} ${y + r} M ${x + r} ${y - r} L ${x - r} ${y + r}`, p, Object.assign({ col: RED, w: 10 }, o)); }
function check(c, x, y, s, p) { stroke(c, `M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 26 * s} L ${x + 38 * s} ${y - 30 * s}`, p, { col: GRN, w: 10 }); }

// ===================== СЦЕНА 1 (лист 1): вторая жена =====================
function S1(c) {
  const t = T;
  write(c, 'КАК БЫ ВЫ', 540, 330, A(0, .6), { size: 92 });
  write(c, 'ОТРЕАГИРОВАЛИ?', 540, 440, A(.5, 1.3), { size: 104, col: VIO });
  ground(c, 1090, A(1.3, 1.6));
  // жена (вы)
  drawMom(c, 200, 770, 1.0, { p: A(1.4, 2.2), mood: t > 3.6 ? 'tired' : 'neutral', look: [.8, 0] });
  // муж
  drawDad(c, 470, 760, 1.0, { p: A(1.9, 2.7), mood: 'happy', look: [-.5, 0] });
  // вторая жена: в фате
  drawMom(c, 720, 790, .92, { p: A(2.8, 3.5), mood: 'calm', look: [-.6, 0], seed: 9 });
  veil(c, 720, 790, .92, A(3.3, 3.9));
  if (t > 3.5) { const k = popK(3.5); c.save(); c.translate(130, 650); c.scale(k.s, k.s); c.globalAlpha = k.a; write(c, '?!', 0, 0, 1, { size: 110, col: RED, hand: false }); c.restore(); }
  if (t > 3.7 && !DRY) for (let i = 0; i < 3; i++) { const k = (t * 1.1 + i * .33) % 1; c.save(); c.globalAlpha = 1 - k; c.fillStyle = BLU; c.beginPath(); c.ellipse(270 + i * 14, 700 + k * 40, 5, 8, 0, 0, 7); c.fill(); c.restore(); }
  // реплика мужа
  bubble(c, 500, 575, 520, 120, A(4.4, 4.75), [-40, 40], (cc) => {
    write(cc, 'Теперь живём вместе.', 0, -8, A(4.6, 5.9), { size: 48, hand: false });
    write(cc, 'Люби её!', 0, 44, A(6.15, 6.7), { size: 56, col: COR, hand: false });
  });
  if (t > 3.9) heart(c, 820, 640, 20, A(3.9, 4.3));
}
sfx(0, 'pencil', .5); sfx(1.4, 'pop'); sfx(1.9, 'pop'); sfx(2.82, 'boing', .7); sfx(3.5, 'dun'); sfx(4.4, 'pop', .6); sfx(6.18, 'stamp', .7);

// ===================== СЦЕНА 2: для двухлетки так же + книга =====================
function S2(c) {
  const t = T;
  write(c, 'ДЛЯ ДВУХЛЕТКИ', 400, 330, A(7.12, 7.9), { size: 84 });
  girl(c, 170, 600, .85, { p: A(7.3, 8.1), pose: 'stand', mood: 'sad', look: [.8, .1] });
  drawMom(c, 440, 560, .92, { p: A(7.6, 8.3), mood: 'calm', look: [-.2, .6] });
  drawBaby(c, 450, 740, .56, { p: A(8.1, 8.5), mood: 'happy', pacifier: true });
  if (t > 8.2) for (let i = 0; i < 4; i++) sparkle(c, 440 + Math.cos(i * 1.7 + t) * 90, 760 + Math.sin(i * 2.3 + t) * 70, 8, A(8.2, 8.6), YEL);
  write(c, 'ощущается', 300, 980, A(8.56, 9.0), { font: 'note', size: 42 });
  write(c, 'ТОЧНО ТАК ЖЕ', 300, 1060, A(8.94, 9.6), { size: 76, col: VIO });
  underline(c, 90, 520, 1080, A(9.6, 10.0));
  // книга Фабер и Мазлиш (фото прислала Томирис)
  photo(c, IMG.faber, 770, 640, 270, 362, .05, A(9.9, 10.4), { border: 10, bottom: 10, seed: 2 });
  write(c, 'Адель Фабер', 770, 900, A(11.38, 11.95), { font: 'note', size: 34 });
  write(c, 'Элейн Мазлиш', 770, 944, A(12.0, 12.6), { font: 'note', size: 34 });
  write(c, 'про детскую', 700, 1140, A(12.92, 13.4), { font: 'note', size: 38 });
  write(c, 'РЕВНОСТЬ', 680, 1240, A(13.36, 14.0), { size: 96, col: RED });
  circleAround(c, 680, 1210, 200, 72, A(14.0, 14.4), { col: RED, w: 6 });
}
sfx(7.3, 'pop'); sfx(8.1, 'giggle', .5); sfx(8.94, 'chime'); sfx(9.9, 'tape'); sfx(13.36, 'dun', .7); sfx(14.0, 'scratch', .5);

// ===================== СЦЕНА 3: молоденькая, все восхищаются, делить всё =====================
function S3(c) {
  const t = T;
  write(c, 'ПРЕДСТАВЬТЕ…', 540, 320, A(14.62, 15.3), { size: 80 });
  drawBaby(c, 560, 620, 1.05, { p: A(15.4, 16.2), mood: 'happy' });
  // корона-бантик и сердечки: «молоденькая, милая»
  if (t > 16.3) { for (let i = 0; i < 6; i++) { const s0 = 16.3 + i * .18; if (t < s0) continue; const k = popK(s0).s; const a = -2.6 + i * .42; heart(c, 560 + Math.cos(a) * 210, 620 + Math.sin(a) * 180, 18 * k, 1, { hand: false, fillCol: i % 2 ? PINK : COR }); } }
  // «все восхищаются» — возгласы
  [['ах!', 300, 470, 18.0], ['какая милая!', 820, 480, 18.3], ['прелесть!', 820, 760, 18.6]].forEach(([s, x, y, t0]) => write(c, s, x, y, A(t0, t0 + .5), { font: 'note', size: 40, col: VIO, rot: -.05 }));
  // старшая в сторонке
  girl(c, 150, 700, .6, { p: A(15.8, 16.6), pose: 'stand', mood: 'sad', look: [.9, -.2] });
  // делить всё
  write(c, 'делить нужно', 360, 1000, A(19.3, 19.9), { font: 'note', size: 40 });
  write(c, 'ВСЁ', 620, 1010, A(20.4, 20.8), { size: 96, col: RED });
  [['маму', 230, -.04, 'h'], ['игрушки', 540, .03, 's'], ['колени', 820, -.03, 'k']].forEach(([lab, x, r, ic], i) => {
    const k = A(19.6 + i * .35, 19.95 + i * .35);
    card(c, x, 1170, 220, 120, r, k, (cc) => { if (ic === 'h') heart(cc, -60, 0, 20, 1, { hand: false }); if (ic === 's') star(cc, -76, 0, 22, 1, { hand: false }); write(cc, lab, ic === 'k' ? 0 : 22, 14, 1, { size: 40, hand: false }); });
    if (t > 20.5) dotted(c, `M ${x} 1100 L ${x} 1240`, A(20.5 + i * .12, 20.8 + i * .12), { col: RED, w: 4, gap: 12, dash: 8, hand: false });
  });
}
sfx(15.4, 'pop'); sfx(16.3, 'sparkle'); sfx(18.0, 'giggle', .5); sfx(19.6, 'pop'); sfx(19.95, 'pop'); sfx(20.3, 'pop'); sfx(20.5, 'scratch', .6);

// ===================== СЦЕНА 4: ущипнуть → ругаем → щиплет снова =====================
const SHH = 32.28;
function S4(c) {
  const t = T;
  const tA = 1 - A(26.2, 26.6);
  write(c, 'ЗАХОТЕЛОСЬ БЫ', 540, 320, A(21.52, 22.1), { size: 76, alpha: tA });
  write(c, 'УЩИПНУТЬ?', 540, 420, A(22.1, 22.9), { size: 96, col: RED, alpha: tA });
  girl(c, 250, 650, .82, { p: A(22.0, 22.8), pose: 'stand', mood: t > SHH ? 'neutral' : 'neutral', look: t > SHH ? [-1, -.2] : [.9, .2] });
  drawBaby(c, 520, 760, .62, { p: A(22.6, 23.0), mood: t > 23.05 && t < 31.0 ? 'cry' : (t > 31.6 ? 'cry' : 'happy') });
  // «щип!»
  [[23.0, 400, 760], [31.16, 410, 800]].forEach(([t0, x, y]) => { if (t > t0 && t < t0 + 1.6) { const k = popK(t0); c.save(); c.translate(x, y); c.scale(k.s, k.s); c.globalAlpha = k.a * (1 - seg(t, t0 + 1.2, t0 + 1.6)); star(c, 0, 0, 46, 1, { hand: false, fillCol: '#FFE27A' }); c.restore(); } });
  // мама ругает
  drawMom(c, 800, 640, .82, { p: A(24.96, 25.7), mood: 'neutral', look: [-.8, .2] });
  bubble(c, 790, 450, 260, 100, A(25.3, 25.6), [-10, 40], (cc) => write(cc, 'Нельзя!', 0, 16, A(25.4, 25.9), { size: 56, col: RED, hand: false }));
  // мысли старшей
  const thk = A(26.5, 27.0);
  thought(c, 330, 400, 520, 250, thk, { tail: [260, 560], draw: cc => {
    const a1 = 1 - A(28.9, 29.2), a2 = A(29.1, 29.4);
    if (a1 > 0) { write(cc, 'малыш', 0, -24, A(27.9, 28.3), { size: 60, hand: false, alpha: a1 }); write(cc, 'ВАЖНЕЕ', 0, 56, A(28.3, 28.8), { size: 80, col: RED, hand: false, alpha: a1 }); }
    if (a2 > 0) { write(cc, 'а меня только', 0, -24, A(29.2, 29.9), { size: 54, hand: false, alpha: a2 }); write(cc, 'РУГАЮТ', 0, 56, A(30.2, 30.7), { size: 80, col: RED, hand: false, alpha: a2 }); }
  } });
  // замкнутый круг
  const LC = 'M 400 1090 C 400 990 680 990 680 1090', LC2 = 'M 680 1130 C 680 1240 400 1240 400 1130';
  arrow(c, LC, A(30.9, 31.4), { w: 6, col: VIO });
  arrow(c, LC2, A(31.4, 31.9), { w: 6, col: VIO });
  write(c, 'ругаем', 250, 1130, A(30.9, 31.3), { font: 'note', size: 52 });
  write(c, 'щиплет', 830, 1130, A(31.3, 31.8), { font: 'note', size: 52, col: RED });
  write(c, 'снова', 540, 1128, A(31.66, 32.0), { size: 50, col: VIO });
  // «чтобы никто не видел»
  if (t > SHH) write(c, 'тсс…', 170, 590, A(SHH, SHH + .5), { font: 'note', size: 44, col: VIO, rot: -.1 });
  if (t > 33.4 && !DRY) for (let i = 0; i < 2; i++) { const k = A(33.4 + i * .2, 33.7 + i * .2); eye(c, 140 + i * 40, 660, 14 * k, 16 * k, 8 * k, [-1, 0], 0); }
}
sfx(21.52, 'pencil', .5); sfx(23.0, 'boing'); sfx(24.96, 'dun', .6); sfx(25.3, 'stamp', .6); sfx(26.5, 'pop'); sfx(28.3, 'creep', .6);
sfx(30.9, 'whoosh', .6); sfx(31.16, 'boing'); sfx(SHH, 'click', .6);

// ===================== СЦЕНА 5: злиться можно, обижать нельзя =====================
function S5(c) {
  const t = T;
  write(c, 'ДРУГОЕ ПРАВИЛО', 520, 360, A(34.44, 35.4), { size: 84, col: VIO });
  card(c, 520, 540, 760, 150, -.02, A(36.2, 36.5), (cc) => { write(cc, 'Злиться —', -120, 20, A(36.4, 36.8), { size: 60, hand: false }); write(cc, 'МОЖНО', 170, 22, A(36.86, 37.3), { size: 76, col: GRN, hand: false }); });
  check(c, 840, 520, 1, A(37.2, 37.5));
  card(c, 520, 740, 760, 150, .02, A(37.4, 37.7), (cc) => { write(cc, 'Обижать —', -120, 20, A(37.6, 38.0), { size: 60, hand: false }); write(cc, 'НЕЛЬЗЯ', 170, 22, A(38.1, 38.6), { size: 76, col: RED, hand: false }); });
  cross(c, 850, 740, 28, A(38.5, 38.8));
  // чувства — да, поступок — стоп
  heart(c, 280, 1000, 60, A(38.94, 39.6), { fillCol: COR });
  if (t > 39.4 && !DRY) { c.save(); c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(258, 978); c.lineTo(274, 986); c.moveTo(302, 978); c.lineTo(286, 986); c.stroke(); c.beginPath(); c.arc(280, 1012, 12, 3.6, 5.8); c.stroke(); c.restore(); }
  write(c, 'чувства', 280, 1130, A(39.0, 39.5), { font: 'note', size: 42 });
  write(c, 'разрешаем', 280, 1180, A(39.3, 39.9), { size: 54, col: GRN });
  let OCT = ''; for (let i = 0; i <= 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; OCT += (i ? 'L ' : 'M ') + (770 + Math.cos(a) * 82).toFixed(1) + ' ' + (1000 + Math.sin(a) * 82).toFixed(1) + ' '; }
  fill(c, OCT + 'Z', A(40.5, 40.9), { col: RED, gap: 8 }); stroke(c, OCT, A(40.26, 40.7), { w: 5 });
  write(c, 'СТОП', 770, 1018, A(40.9, 41.2), { size: 48, col: '#fff', hand: false });
  write(c, 'поступок', 770, 1130, A(40.3, 40.8), { font: 'note', size: 42 });
  write(c, 'останавливаем', 770, 1180, A(41.14, 41.9), { size: 50, col: RED });
}
sfx(34.44, 'pencil', .5); sfx(36.2, 'paper'); sfx(37.2, 'tick'); sfx(37.4, 'paper'); sfx(38.5, 'stamp', .6); sfx(38.94, 'pop'); sfx(40.5, 'stamp');

// ===================== СЦЕНА 6: своя важная роль =====================
function S6(c) {
  const t = T;
  write(c, 'СВОЯ', 540, 320, A(43.26, 43.7), { size: 76 });
  write(c, 'ВАЖНАЯ РОЛЬ', 540, 430, A(43.84, 44.6), { size: 110, col: VIO });
  hilite(c, 230, 850, 410, 44, A(44.5, 44.9));
  girl(c, 540, 640, 1.05, { p: A(42.3, 43.2), pose: 'stand', mood: t > 44.7 ? 'happy' : 'neutral', breath: t > 44.7 ? .5 + .5 * Math.sin(t * 3) : 0 });
  // медаль
  if (t > 44.0) { const k = popK(44.0); c.save(); c.translate(560, 830); c.scale(k.s, k.s); c.globalAlpha = k.a; stroke(c, 'M -20 -60 L 0 -10 L 20 -60', 1, { w: 8, col: COR, hand: false }); star(c, 0, 0, 34, 1, { hand: false }); c.restore(); }
  bubble(c, 810, 590, 250, 100, A(45.2, 45.5), [-60, 40], (cc) => write(cc, 'горжусь!', 0, 16, A(45.25, 45.8), { size: 58, col: VIO, hand: false }));
  if (t > 44.7) for (let i = 0; i < 8; i++) { const ph = t * 1.6 + i; sparkle(c, 540 + Math.cos(i * .8) * 260, 800 + Math.sin(i * .8) * 260, 10 + 5 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2), i % 2 ? YEL : VIO2); }
}
sfx(42.3, 'pop'); sfx(43.84, 'magic'); sfx(44.0, 'chime'); sfx(45.2, 'giggle', .6); sfx(FLIP0, 'flip');

// ===================== СЦЕНА 7 (лист 2): ёжик в норке =====================
function S7(c) {
  const t = T;
  write(c, 'В НАШЕЙ СКАЗКЕ', 500, 370, A(46.9, 47.7), { size: 80, col: VIO });
  ground(c, 960, A(47.2, 47.6));
  const hap = t > 53.6, sad = t > 50.0 && !hap;
  drawHedgehog(c, 290, 960, 1.45, { p: A(47.6, 48.0), peek: A(47.94, 48.6), mood: sad ? 'sad' : hap ? 'happy' : undefined, look: t < 52.1 ? [.8, .1] : [.6, -.3] });
  // малыш
  drawHedgehog(c, 790, 952, .74, { hole: false, p: A(48.66, 49.2), pacifier: true, col: '#a8876a', seed: 8 });
  write(c, 'малыш', 790, 1040, A(49.1, 49.6), { font: 'note', size: 36 });
  if (t > 48.7 && t < 51) for (let i = 0; i < 5; i++) sparkle(c, 790 + Math.cos(i * 1.3 + t) * 90, 850 + Math.sin(i * 1.9 + t) * 50, 8, A(48.7, 49.0) * (1 - A(50.4, 51)), YEL);
  // грустно и обидно
  rainCloud(c, 290, 560, A(50.2, 50.8), 1 - A(52.7, 53.3));
  write(c, 'грустно…', 260, 1100, A(50.5, 51.0), { font: 'note', size: 42, alpha: 1 - A(52.7, 53.0) });
  write(c, 'обидно…', 300, 1160, A(51.1, 51.6), { font: 'note', size: 42, alpha: 1 - A(52.7, 53.0) });
  // мама-ёжик замечает и обнимает
  drawHedgehog(c, 580, 960, 1.5, { hole: false, p: A(52.08, 52.7), bow: true, col: '#7a5a42', look: [-.8, .2], mood: t > 53.4 ? 'happy' : undefined, seed: 12, rot: t > 53.4 ? -.08 * eo(A(53.4, 53.9)) : 0 });
  if (t > 53.4) { heart(c, 440, 600, 40, A(53.4, 53.9)); heart(c, 510, 530, 24, A(53.7, 54.1), { fillCol: PINK }); }
  // главный помощник
  if (t > 54.74) { const k = popK(54.74); c.save(); c.translate(290, 740); c.scale(k.s, k.s); c.globalAlpha = k.a; star(c, 0, 0, 40, 1, { hand: false }); c.restore(); }
  write(c, 'ГЛАВНЫЙ', 330, 1120, A(56.28, 56.7), { size: 68, col: VIO });
  write(c, 'ПОМОЩНИК', 330, 1200, A(56.72, 57.3), { size: 68, col: VIO });
  hilite(c, 160, 500, 1180, 34, A(57.1, 57.4));
}
sfx(47.6, 'pop'); sfx(48.66, 'boing', .5); sfx(48.7, 'sparkle'); sfx(50.2, 'creep', .5); sfx(52.08, 'pop'); sfx(53.4, 'heartbeat', .6); sfx(54.74, 'chime'); sfx(56.28, 'magic');

// ===================== СЦЕНА 8: любовь как солнце, а не пирог =====================
function S8(c) {
  const t = T;
  drawSun(c, 540, 440, 120, A(58.72, 59.6));
  const HG = [[230, 1060, 1.0, '#7a5a42', true], [540, 1060, .85, '#8a6a4f', false], [810, 1062, .6, '#a8876a', false]];
  HG.forEach(([x, y, s, col, bow], i) => drawHedgehog(c, x, y, s, { hole: false, p: A(57.6 + i * .25, 58.0 + i * .25), col, bow, mood: t > 60.2 ? 'happy' : undefined, pacifier: i === 2, seed: 3 + i, look: [0, -.6] }));
  HG.forEach(([x, y], i) => dotted(c, `M 540 600 L ${x} ${y - 170}`, A(60.0 + i * .2, 60.4 + i * .2), { col: '#F2A93B', w: 6, gap: 16, dash: 10, hand: false }));
  write(c, 'хватает', 260, 740, A(60.2, 60.6), { font: 'note', size: 42 });
  write(c, 'ВСЕМ', 820, 750, A(60.7, 61.2), { size: 80, col: VIO });
  // не пирог
  const PC = ellipsePath(330, 1190, 96, 56, 1.05, -1.6, 7);
  fill(c, PC, A(61.84, 62.2), { col: '#E9B26A', gap: 9 }); stroke(c, PC, A(61.84, 62.2), { w: 5 });
  stroke(c, 'M 330 1190 L 330 1136 M 330 1190 L 420 1210 M 330 1190 L 248 1222', A(62.0, 62.4), { w: 4 });
  cross(c, 330, 1185, 76, A(62.72, 63.1));
  write(c, 'не пирог!', 640, 1210, A(62.72, 63.3), { size: 70, col: RED });
}
sfx(57.6, 'pop'); sfx(57.85, 'pop'); sfx(58.1, 'pop'); sfx(58.72, 'chime'); sfx(60.0, 'sparkle'); sfx(61.84, 'pop'); sfx(62.72, 'stamp');

// ===================== СЦЕНА 9: не может объяснить, но узнаёт себя =====================
function S9(c) {
  const t = T;
  girl(c, 250, 640, 1.0, { p: A(63.9, 64.6), pose: 'stand', mood: t > 66.9 ? 'happy' : 'sad', look: t > 66.2 ? [1, .3] : [0, 0] });
  bubble(c, 300, 380, 330, 120, A(64.4, 64.8), [-30, 50], (cc) => { stroke(cc, scribble(-110, 110, 0, 18, 11), A(64.6, 65.3), { w: 5, hand: false }); });
  cross(c, 300, 380, 60, A(65.5, 65.9), { w: 8 });
  write(c, 'словами — не может', 300, 260, A(64.56, 65.4), { font: 'note', size: 38 });
  // открытая книжка со сказкой про ёжика
  const BK = 'M 530 760 L 705 790 L 880 760 L 880 1000 L 705 1030 L 530 1000 Z M 705 790 L 705 1030';
  if (t > 66.2 && !DRY) { c.save(); c.globalAlpha = A(66.2, 66.5); c.fillStyle = '#FFFCF4'; c.fill(new Path2D(BK.split(' M 705 790')[0] + ' Z')); c.restore(); }
  stroke(c, BK, A(66.2, 66.6), { w: 5 });
  drawHedgehog(c, 615, 975, .55, { hole: false, p: A(66.5, 66.9), mood: 'happy', seed: 5 });
  if (t > 66.7) drawSun(c, 795, 860, 44, A(66.7, 67.1), { face: false });
  dotted(c, 'M 360 600 C 460 560 560 640 610 760', A(66.94, 67.3), { col: VIO2, w: 5, head: true });
  write(c, 'это я!', 690, 700, A(67.2, 67.7), { size: 62, col: COR, rot: -.06 });
}
sfx(63.9, 'pop'); sfx(64.6, 'scratch', .6); sfx(65.5, 'stamp', .6); sfx(66.2, 'flip'); sfx(66.94, 'magic'); sfx(67.2, 'giggle', .6);

// ===================== СЦЕНА 10: анкета → книжка =====================
function S10(c) {
  const t = T;
  const out = ease(A(80.2, 80.9));
  if (out < 1) {
    c.save(); if (out > 0) { c.translate(510, 800); c.scale(1 - out * .8, 1 - out * .8); c.rotate(out * .25); c.translate(-510, -800); c.globalAlpha = 1 - out; }
    write(c, 'КАК ЭТО ВЫГЛЯДИТ', 480, 330, A(68.3, 69.4), { size: 72, col: VIO });
    c.restore();
  }
  // «зверёк в норке = ваша старшая» (внизу, пока заполняется анкета)
  const ia = 1 - A(76.3, 76.7);
  if (ia > 0) {
    c.save(); c.globalAlpha *= ia;
    drawHedgehog(c, 290, 1210, .95, { p: A(69.7, 70.1), peek: A(69.8, 70.4), mood: 'happy', seed: 6 });
    write(c, '=', 520, 1150, A(70.5, 70.8), { size: 110, col: VIO });
    girl(c, 740, 1090, .75, { p: A(70.64, 71.4), pose: 'head', mood: 'happy' });
    write(c, 'ваша старшая', 740, 1230, A(71.16, 71.9), { font: 'note', size: 40, col: VIO });
    c.restore();
  }
  if (out < 1) {
    c.save(); if (out > 0) { c.translate(510, 800); c.scale(1 - out * .8, 1 - out * .8); c.rotate(out * .25); c.translate(-510, -800); c.globalAlpha = 1 - out; }
    const F = [['Имя:', HERO.name, 410, 72.46, 73.02], ['Возраст:', '2 года', 510, 73.5, 73.62], ['Имя малыша:', BABY_NAME, 610, 74.0, 74.32]];
    F.forEach(([lab, val, y, a, b]) => {
      const lw = measure(c, lab, { font: 'neu', size: 42 });
      write(c, lab, 100, y, A(a, a + .2), { font: 'neu', size: 42, col: PENCIL, align: 'left', hand: false });
      stroke(c, `M ${110 + lw} ${y + 12} L 640 ${y + 10}`, A(a, a + .2), { pencil: true, hand: false });
      write(c, val, 130 + lw, y - 4, A(b, b + .6), { size: 66, col: VIO, align: 'left' });
    });
    write(c, 'Фото:', 720, 400, A(75.38, 75.6), { font: 'neu', size: 40, col: PENCIL, align: 'left', hand: false });
    dotted(c, 'M 720 430 L 900 430 L 900 620 L 720 620 L 720 430', A(75.38, 75.6), { col: PENCIL, w: 3, gap: 14, dash: 7, hand: false });
    photo(c, IMG.covg, 810, 525, 150, 150, .06, A(75.7, 76.1), { src: [60, 140, 320, 320], filter: 'grayscale(1) sepia(.35) contrast(1.08)', border: 9, bottom: 26 });
    write(c, 'Герой:', 100, 740, A(76.74, 77.0), { font: 'neu', size: 42, col: PENCIL, align: 'left', hand: false });
    card(c, 300, 920, 300, 240, -.04, A(77.66, 78.0), (cc) => { girl(cc, 0, -40, .5, { pose: 'head', mood: 'happy' }); write(cc, 'сам ребёнок', 0, 98, 1, { font: 'note', size: 32, hand: false }); });
    card(c, 680, 920, 300, 240, .04, A(78.9, 79.3), (cc) => { teddy(cc, 0, -20, .7, 1); write(cc, 'игрушка', 0, 98, 1, { font: 'note', size: 32, hand: false }); });
    write(c, 'или', 490, 930, A(78.56, 78.8), { font: 'note', size: 40 });
    check(c, 220, 790, .9, A(78.1, 78.4)); check(c, 760, 790, .9, A(79.5, 79.8));
    c.restore();
  }
  if (t > 80.85) book(c, t);
}
// книжка: картинки с главной сайта (девочка) + две страницы, нарисованные здесь (ёжик-помощник, солнце для всех)
const SPREADS = [['covg', 'p1'], ['p2', 'p3'], ['help', 'sun']];
const FLIPS = [[83.0, 83.7], [86.6, 87.3]];
function pageDraw(c, key, x, y, w, h) {
  if (DRY || w < 2) return;
  if (IMG[key]) { c.drawImage(IMG[key], x, y, w, h); return; }
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.translate(x, y); c.scale(w / 410, h / 410);
  c.fillStyle = key === 'help' ? '#FFF3DA' : '#EAF3FF'; c.fillRect(0, 0, 410, 410);
  if (key === 'help') {
    drawHedgehog(c, 140, 310, .95, { hole: false, bow: true, col: '#7a5a42', mood: 'happy', seed: 31 });
    drawHedgehog(c, 310, 320, .68, { hole: false, mood: 'happy', seed: 32 });
    star(c, 310, 160, 26, 1, { hand: false });
    write(c, 'Я — помощник!', 205, 385, 1, { size: 40, col: VIO, hand: false });
  } else {
    drawSun(c, 205, 120, 62, 1);
    drawHedgehog(c, 95, 320, .58, { hole: false, mood: 'happy', bow: true, col: '#7a5a42', seed: 33 });
    drawHedgehog(c, 225, 324, .48, { hole: false, mood: 'happy', seed: 34 });
    drawHedgehog(c, 335, 326, .34, { hole: false, mood: 'happy', pacifier: true, col: '#a8876a', seed: 35 });
    write(c, 'Солнышка хватит всем!', 205, 385, 1, { size: 34, col: VIO, hand: false });
  }
  c.restore();
}
function book(c, t) {
  const k = popK(80.85, .5); const cx = 510, cy = 720, pw = 380, ph = 380;
  c.save(); c.translate(cx, cy); c.scale(clamp(k.s, 0, 1.15), clamp(k.s, 0, 1.15)); c.rotate(-.015); c.translate(-cx, -cy); c.globalAlpha = k.a;
  const x0 = cx - pw, y0 = cy - ph / 2;
  shadowRect(c, x0 - 16, y0 - 14, pw * 2 + 32, ph + 30, 18, 22, .35);
  if (!DRY) { c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(x0 - 18, y0 - 16, pw * 2 + 36, ph + 34, 14); c.fill(); c.fillStyle = '#efe8da'; c.fillRect(x0 - 6, y0 - 4, pw * 2 + 12, ph + 12); }
  let si = 0; FLIPS.forEach(([a, b]) => { if (t >= b) si++; });
  const fl = FLIPS.find(([a, b]) => t >= a && t < b);
  const cur = SPREADS[si], nxt = SPREADS[Math.min(si + 1, SPREADS.length - 1)];
  pageDraw(c, cur[0], x0, y0, pw, ph);
  pageDraw(c, fl ? nxt[1] : cur[1], cx, y0, pw, ph);
  if (fl && !DRY) {
    const th = ease(seg(t, fl[0], fl[1])) * Math.PI; const cs = Math.cos(th); const w = pw * Math.abs(cs), lift = Math.sin(th) * 26;
    c.save(); c.fillStyle = 'rgba(40,20,10,.25)'; c.fillRect(cs > 0 ? cx : cx - w, y0, w + 10, ph);
    if (cs > 0) { pageDraw(c, cur[1], cx, y0 - lift, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 - cs)})`; c.fillRect(cx, y0 - lift, w, ph + lift * 2); }
    else { pageDraw(c, nxt[0], cx - w, y0 - lift, w, ph + lift * 2); c.fillStyle = `rgba(0,0,0,${.3 * (1 + cs)})`; c.fillRect(cx - w, y0 - lift, w, ph + lift * 2); }
    c.restore();
  }
  if (!DRY) { const g = c.createLinearGradient(cx - 40, 0, cx + 40, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(cx - 40, y0, 80, ph); }
  c.restore();
  // пометки
  const a1 = 1 - A(86.4, 86.7);
  write(c, 'коротко', 220, 450, A(80.94, 81.5), { font: 'note', size: 40, col: VIO, alpha: a1 });
  write(c, 'крупные яркие картинки', 600, 450, A(82.28, 83.2), { font: 'note', size: 38, col: VIO, alpha: a1 });
  if (a1 > 0) arrow(c, 'M 760 470 C 790 500 790 520 770 560', A(83.2, 83.5), { w: 5, col: VIO, fade: a1 });
  ['Солнышка хватит всем!', 'Солнышка хватит всем!', 'Солнышка хватит всем!'].forEach((s, i) => write(c, s, 510, 1010 + i * 66, A(84.1 + i * .45, 84.5 + i * .45), { font: 'note', size: 44, col: i === 2 ? VIO : INK, alpha: a1 }));
  if (t > 85.5 && a1 > 0) write(c, '×3', 860, 1080, A(85.5, 85.9), { size: 70, col: RED, alpha: a1 });
  // гордо помогает
  write(c, 'гордо помогает', 300, 1010, A(88.8, 89.6), { size: 62, col: VIO });
  arrow(c, 'M 330 960 C 330 920 320 900 330 880', A(89.6, 89.9), { w: 5, col: VIO });
  write(c, 'солнца хватит всем', 690, 1100, A(91.4, 92.3), { size: 56, col: COR });
  if (t > 92.3) heart(c, 900, 1060, 20, A(92.3, 92.6));
}
sfx(68.3, 'pencil', .5); sfx(73.02, 'pencil', .6); sfx(74.32, 'pencil', .6); sfx(75.7, 'tape'); sfx(77.66, 'pop'); sfx(78.1, 'tick'); sfx(78.9, 'pop'); sfx(79.5, 'tick');
sfx(80.2, 'rustle'); sfx(80.85, 'magic'); sfx(83.0, 'flip'); [84.1, 84.55, 85.0].forEach(x => sfx(x, 'pop', .6)); sfx(86.6, 'flip'); sfx(88.8, 'chime'); sfx(91.4, 'sparkle');

// ===================== СЦЕНА 11: перед сном, младший уснул =====================
function S11(c) {
  const t = T;
  // окно с луной
  stroke(c, 'M 110 260 L 330 260 L 330 470 L 110 470 Z M 220 260 L 220 470 M 110 365 L 330 365', A(93.1, 93.6), { w: 5 });
  if (t > 93.5) { const M = 'M 280 300 C 240 300 236 350 270 360 C 250 340 256 312 280 300 Z'; fill(c, M, A(93.5, 93.8), { col: YEL, gap: 6, hand: false }); stroke(c, M, A(93.5, 93.8), { w: 3.5, hand: false }); }
  ground(c, 1000, A(93.3, 93.6));
  // кроватка с малышом
  stroke(c, 'M 630 990 L 630 760 M 880 990 L 880 760 M 630 840 L 880 840 M 660 840 L 660 990 M 695 840 L 695 990 M 730 840 L 730 990 M 780 840 L 780 990 M 815 840 L 815 990 M 850 840 L 850 990 M 630 940 L 880 940', A(94.96, 95.6), { w: 4.5 });
  drawBaby(c, 755, 790, .42, { p: A(95.3, 95.8), mood: t > 95.9 ? 'sleep' : 'happy' });
  if (t > 95.9 && !DRY) ['z', 'z', 'z'].forEach((z, i) => write(c, z, 790 + i * 24, 700 - i * 30 - Math.sin(t * 2 + i) * 6, 1, { font: 'note', size: 30 + i * 6, col: VIO, hand: false, alpha: A(95.9 + i * .2, 96.2 + i * .2) }));
  // мама и старшая читают
  if (!DRY && t > 93.6) { c.save(); const g = c.createRadialGradient(360, 780, 20, 360, 780, 380); g.addColorStop(0, `rgba(255,205,90,${.35 * A(93.6, 94.4)})`); g.addColorStop(1, 'rgba(255,205,90,0)'); c.globalCompositeOperation = 'multiply'; c.fillStyle = g; c.fillRect(0, 400, 760, 700); c.restore(); }
  drawMom(c, 300, 700, .9, { pose: 'sit', mood: 'calm', p: A(93.6, 94.4), rot: -.03 });
  girl(c, 470, 800, .58, { p: A(94.2, 94.8), pose: 'head', mood: 'happy', look: [-.4, .4] });
  stroke(c, 'M 360 850 L 430 862 L 500 850 L 500 900 L 430 912 L 360 900 Z M 430 862 L 430 912', A(94.62, 95.0), { w: 4.5 });
  // только для неё
  write(c, 'мама — только для неё', 500, 1110, A(97.7, 99.2), { size: 62, col: VIO });
  write(c, 'история — только про неё', 500, 1200, A(99.64, 101.1), { size: 62, col: COR });
  if (t > 99.2) heart(c, 850, 1090, 22, A(99.2, 99.5));
  if (t > 101.1) heart(c, 870, 1180, 22, A(101.1, 101.4), { fillCol: VIO2 });
}
sfx(93.1, 'pencil', .5); sfx(93.6, 'pop', .5); sfx(95.3, 'pop', .6); sfx(95.9, 'breath', .5); sfx(97.7, 'chime'); sfx(99.64, 'chime', 2);

// ===================== СЦЕНА 12: призыв =====================
const CTA0 = 101.96;
function S12(c) { ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', off: 20, gender: HERO.gender, slow: .9, share: 'перешли подруге!' }); }
ctaSfx(CTA0, { slow: .9, share: true });

const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 7.0, fn: S2 },
  { sheet: 1, ox: 0, oy: 3400, t0: 14.5, fn: S3 },
  { sheet: 1, ox: 0, oy: 5100, t0: 21.3, fn: S4 },
  { sheet: 1, ox: 0, oy: 6800, t0: 34.3, fn: S5 },
  { sheet: 1, ox: 0, oy: 8500, t0: 42.1, fn: S6 },
  { sheet: 2, ox: 0, oy: 0, t0: 46.5, fn: S7 },
  { sheet: 2, ox: 0, oy: 1700, t0: 57.3, fn: S8 },
  { sheet: 2, ox: 0, oy: 3400, t0: 63.7, fn: S9 },
  { sheet: 2, ox: 0, oy: 5100, t0: 68.1, fn: S10 },
  { sheet: 2, ox: 0, oy: 6800, t0: 92.8, fn: S11 },
  { sheet: 2, ox: 0, oy: 8500, t0: 101.7, fn: S12 },
];

// ---------- крупные слова ----------
const PUNCH = [[2.82, 'ВТОРУЮ ЖЕНУ?!', { y: 1230, size: 130, col: RED }], [22.44, 'ЩИП!', { y: 560, size: 170, col: RED }], [66.94, 'УЗНАЁТ СЕБЯ', { y: 1220, size: 120 }]];
// ---------- музыка ----------
const MUSIC = [[0, 'mystery'], [21.5, 'pluck'], [34.4, 'calm'], [46.0, 'cel'], [68.1, 'play'], [93.0, 'calm'], [101.9, 'up'], [DURV - 3.2, 'end']];
// ---------- обложка ----------
const COVER = { t: 6.9, title: ['Муж привёл', 'вторую жену?!'], sub: 'так двухлетка видит малыша', crop: [110, 500, 860, 860] };
