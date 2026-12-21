// ===== Рилс №6 «Обними тётю» и границы тела — голос Томирис 21.12.2026 (99,7 с) =====
// Хук: «Самая вежливая просьба учит ребёнка молчать, когда ему неприятно» → «Обними тётю / поцелуй бабушку» →
// ребёнок запоминает правило «моё «не хочу» не считается» → без мамы: щекотка до слёз, незнакомый в магазине →
// три правила → 4-летке нужна история → зайчонок: «нет», к маме, мама гордится, помахать / дать пять →
// сайт (скриншоты Томирис) → книжка → много вечеров → в жизни: «Нет, не хочу. Давай пять!» → CTA «перешли в семейный чат».
// С этого рилса — фирменные цвета логотипа (brandTheme): ночной синий, золото, розовый.
brandTheme();

const HERO = { name: 'Амина', gender: 'girl' };
const SPEED = { hide: 87.5 };

const ASSETS = [['covg', '../_engine/img/bb-cover-g.jpg'], ['p1', '../_engine/img/bb-p4-g.jpg'],
  ['logo', 'img/logo.jpg'], ['s1', 'img/site-step1.png'], ['s2', 'img/site-step2.png'], ['s4', 'img/site-styles.png'],
  ['home', 'img/site-home.png'], ['magic', 'img/magic-book.jpg']];

const DURV = 102.6;
const DUR = DURV;
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

const FLIP0 = 54.45, FLIP1 = 55.25;
const CAM_SHEET2_START = { x: 540, y: 670, z: 1.04, r: 0, sheet: 2 };
const CTA0 = 87.78;

// ---------- субтитры ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'Самая *вежливая* просьба к ребёнку'], [2.26, 'учит его *молчать,*'], [3.6, 'когда ему неприятно.'],
    [4.88, '«Обними тётю.'], [5.64, 'Ну что ты, поцелуй бабушку,'], [7.06, 'она обидится».'], [8.0, null],
    [8.18, 'Мы хотим вырастить вежливого ребёнка,'], [10.62, 'а ребёнок запоминает *правило:*'], [12.74, 'если взрослый хочет меня трогать,'],
    [14.84, 'моё «не хочу»'], [15.82, '*не* *считается.*'], [16.8, null],
    [17.02, 'Это правило остаётся с ним'], [18.3, 'и тогда, когда мамы рядом нет.'], [20.42, 'С родственником, который *щекочет* *до* *слёз,*'],
    [22.3, 'с незнакомым в магазине.'], [24.4, null],
    [25.16, 'Есть *три* *правила.*'], [26.4, 'Моё тело *принадлежит* *мне.*'], [28.32, 'Сказать «нет» можно *даже* *взрослому.*'],
    [31.12, 'Сюрприз от мамы скрывать *можно,*'], [33.66, 'а секрет от мамы — *нельзя.*'], [35.5, null],
    [35.72, 'Но если сказать ребёнку четырёх лет'], [37.34, '«у тебя есть границы» —'], [38.74, 'он не поймёт.'], [39.48, 'Ему нужна *история.*'], [40.9, null],
    [41.12, 'Про зайчонка, например,'], [42.46, 'который любит обнимашки,'], [43.68, 'но *не* *со* *всеми.*'], [44.9, 'Кто-то настаивает —'],
    [45.8, 'и зайчонок говорит *«нет»*'], [47.58, 'и рассказывает маме.'], [48.5, 'А мама *гордится.*'], [49.34, 'И вежливость тут остаётся:'],
    [51.6, 'вместо поцелуя можно *помахать* *рукой*'], [53.84, 'или *дать* *пять.*'],
    [54.5, 'А теперь покажу, как сделать такую сказку,'], [56.84, 'где вместо зайчонка может быть *ваш* *ребёнок.*'], [59.35, null],
    [59.6, 'Пишете имя и возраст,'], [61.02, 'загружаете фото'], [61.88, 'и выбираете героем *любимую* *игрушку.*'],
    [64.32, 'Выбираете тему *«личные* *границы»*'], [66.1, 'и получаете книжку,'], [67.32, 'где ваш ребёнок учится говорить *«нет»,*'],
    [71.1, 'бежит к маме,'], [72.5, 'и мама им *гордится.*'], [73.5, null],
    [73.96, 'Без страшных деталей.'], [75.22, 'Спокойно и понятно'], [76.38, 'для 3–6 лет.'], [77.7, null],
    [78.02, 'Ребёнок проживает эту сцену в сказке'], [80.88, '*много* *вечеров* *подряд.*'], [82.14, 'И когда в жизни кто-то начнёт настаивать,'],
    [85.84, 'у него уже будут *готовые* *слова.*'], [87.4, null],
    [87.78, 'Напишите *ИСТОРИЯ* —'], [88.58, 'и я пришлю код.'], [90.16, 'С ним вы уже сейчас бесплатно'], [91.98, 'создадите первые страницы'],
    [93.42, 'сказки, где герой — ваш ребёнок.'], [95.6, 'И *перешлите* в семейный чат'], [96.68, 'тем, кто просит вашего ребёнка'], [98.22, 'поцеловать тётю.'], [99.5, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера ----------
const C = oy => oy + 670;   // камера выше центра блока: всё в кадре ниже, заголовки не под ×2
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 640, z: 1.16, sheet: 1 }, { t: 2.6, x: 540, y: 670, z: 1.04 }, { t: 7.7, x: 540, y: 680, z: 1.0 },
    { t: 8.2, x: 540, y: C(1700), z: 1, dip: .25 }, { t: 16.8, x: 540, y: C(1700), z: 1.06 },
    { t: 17.3, x: 540, y: C(3400), z: 1, dip: .25 }, { t: 24.8, x: 540, y: C(3400), z: 1.05 },
    { t: 25.4, x: 540, y: C(5100), z: 1, dip: .25 }, { t: 35.3, x: 540, y: C(5100), z: 1.05 },
    { t: 35.9, x: 540, y: C(6800), z: 1, dip: .25 }, { t: 40.8, x: 540, y: C(6800), z: 1.05 },
    { t: 41.3, x: 540, y: C(8500), z: 1, dip: .25 }, { t: 54.2, x: 540, y: C(8500), z: 1.05 },
    { t: 55.25, x: 540, y: 670, z: 1.04, sheet: 2 }, { t: 59.0, x: 540, y: 680, z: 1.0 },
    { t: 59.5, x: 540, y: C(1700), z: 1, dip: .2 }, { t: 66.0, x: 540, y: C(1700), z: 1.04 },
    { t: 66.5, x: 540, y: C(3400), z: 1, dip: .2 }, { t: 77.6, x: 540, y: C(3400), z: 1.05 },
    { t: 78.1, x: 540, y: C(5100), z: 1, dip: .2 }, { t: 87.4, x: 540, y: C(5100), z: 1.05 },
    { t: 88.0, x: 540, y: 6800 + 790, z: 1, dip: .2 }, { t: DURV, x: 540, y: 6800 + 790, z: 1.03, e: sine },   // концовка — как в прошлых рилсах
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

const LINKS = [[1, 1700, 7.9], [1, 3400, 16.9], [1, 5100, 24.9], [1, 6800, 35.4], [1, 8500, 40.9], [2, 1700, 59.2], [2, 3400, 66.1], [2, 5100, 77.7], [2, 6800, 87.5]]
  .map(([sh, oy, tt], i) => ({ sheet: sh, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C ${i % 2 ? 440 : 640} ${oy - 300} ${i % 2 ? 640 : 440} ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .5), { col: GOLD, w: 6, head: true }) }));

// ---------- помощники ----------
function girl(c, x, y, s, o = {}) { drawKid(c, x, y, s, Object.assign({ pose: 'stand' }, o)); if ((o.p ?? 1) >= 1) kidExtras(c, x, y, s, { girl: true, alpha: o.alpha }); }
function girlHead(c, x, y, s, o = {}) { drawKid(c, x, y, s, Object.assign({ pose: 'head' }, o)); if ((o.p ?? 1) >= 1) kidExtras(c, x, y, s, { girl: true, alpha: o.alpha }); }
function check(c, x, y, s, p) { stroke(c, `M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 26 * s} L ${x + 38 * s} ${y - 30 * s}`, p, { col: GRN, w: 10 }); }
function cross(c, x, y, r, p, o = {}) { stroke(c, `M ${x - r} ${y - r} L ${x + r} ${y + r} M ${x + r} ${y - r} L ${x - r} ${y + r}`, p, Object.assign({ col: RED, w: 10 }, o)); }
// облачко реплики с хвостиком; draw(cc) — текст внутри (координаты от центра)
function bubble(c, x, y, w, h, tx, ty, p, draw, o = {}) {
  if (p <= 0) return; const k = popK(o.t0 ?? 0); const s = o.t0 != null ? k.s : 1;
  c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= o.t0 != null ? k.a : 1;
  const r = 34, hw = w / 2, hh = h / 2, bx = clamp((tx - x) * .35, -hw + 50, hw - 70);
  const d = `M ${-hw + r} ${-hh} L ${hw - r} ${-hh} Q ${hw} ${-hh} ${hw} ${-hh + r} L ${hw} ${hh - r} Q ${hw} ${hh} ${hw - r} ${hh} L ${bx + 46} ${hh} L ${tx - x} ${ty - y} L ${bx} ${hh} L ${-hw + r} ${hh} Q ${-hw} ${hh} ${-hw} ${hh - r} L ${-hw} ${-hh + r} Q ${-hw} ${-hh} ${-hw + r} ${-hh} Z`;
  if (!DRY) { c.save(); c.fillStyle = o.bg || '#fffdf7'; c.fill(new Path2D(d)); c.restore(); }
  stroke(c, d, clamp(p * 1.6), { w: 4.5, col: o.edge || INK, hand: false });
  if (draw) draw(c);
  c.restore();
}
// ладошка (помахать / дать пять / стоп)
const PALM = 'M -40 10 C -70 -5 -75 -30 -60 -35 C -50 -38 -42 -20 -38 -10 L -34 -78 C -33 -94 -14 -94 -14 -78 L -12 -24 L -10 -95 C -10 -110 8 -110 8 -95 L 9 -24 L 12 -84 C 12 -100 30 -100 30 -84 L 29 -18 L 36 -58 C 38 -73 55 -71 52 -56 L 44 20 C 40 60 20 72 0 72 C -30 72 -40 50 -40 10 Z';
function palm(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  fill(c, PALM, clamp(p * 2 - .6), { col: o.col || SKIN, gap: 8 }); stroke(c, PALM, clamp(p * 1.6), { w: 4.5 / s * .9, hand: false });
  c.restore();
}
// телефон в фирменных цветах со скриншотом сайта; sc — прокрутка (px исходной картинки)
function sitePhone(c, x, y, w, p, im, sc = 0, o = {}) {
  if (p <= 0 || !im) return; const k = eo(clamp(p)); const h = w * 2.05;
  c.save(); c.translate(x, y); c.rotate((o.rot || 0) + (1 - k) * .12); c.scale(lerp(.8, 1, k), lerp(.8, 1, k)); c.globalAlpha *= clamp(p * 3);
  shadowRect(c, -w / 2, -h / 2, w, h, 14, 22, .32);
  if (!DRY) {
    c.fillStyle = NAVY; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 44); c.fill();
    c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
    const sw = w - 26, sh = h - 30, s = sw / im.width;
    c.save(); c.beginPath(); c.roundRect(-sw / 2, -sh / 2, sw, sh, 32); c.clip();
    c.fillStyle = '#1b1747'; c.fillRect(-sw / 2, -sh / 2, sw, sh);
    c.drawImage(im, -sw / 2, -sh / 2 - sc * s, sw, im.height * s);
    if (o.fade && o.im2) { c.globalAlpha *= o.fade; c.drawImage(o.im2, -sw / 2, -sh / 2 - (o.sc2 || 0) * s, sw, o.im2.height * s); }
    c.restore();
    c.fillStyle = '#0d0b2a'; c.beginPath(); c.roundRect(-40, -h / 2 + 22, 80, 18, 9); c.fill();
  }
  c.restore();
  return { h, s: (w - 26) / im.width };
}
// чип-карточка анкеты (золотая кайма — как на сайте)
function chip(c, x, y, w, str, p, o = {}) {
  card(c, x, y, w, 96, o.rot || 0, p, (cc) => {
    if (!DRY) { cc.strokeStyle = GOLD; cc.lineWidth = 4; cc.beginPath(); cc.roundRect(-w / 2 + 8, -40, w - 16, 80, 30); cc.stroke(); }
    write(cc, str, 0, 14, 1, { size: o.size || 44, col: NAVY, hand: false });
  }, { bg: o.bg || '#fffdf7' });
}
function logoRound(c, x, y, r, p) {
  if (p <= 0 || !IMG.logo) return; const k = popK(0); const e = eo(clamp(p));
  c.save(); c.translate(x, y); c.scale(lerp(.6, 1, e), lerp(.6, 1, e)); c.globalAlpha *= clamp(p * 3);
  if (!DRY) { c.save(); c.shadowColor = 'rgba(233,185,73,.7)'; c.shadowBlur = 40; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fillStyle = NAVY; c.fill(); c.restore();
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip(); c.drawImage(IMG.logo, -r * 1.04, -r * 1.04, r * 2.08, r * 2.08); c.restore(); }
  c.restore();
}

// ===================== СЦЕНА 1: «Обними тётю» =====================
function S1(c) {
  const t = T;
  write(c, 'САМАЯ ВЕЖЛИВАЯ', 540, 300, A(0.05, 0.9), { size: 100, col: VIO });
  write(c, 'просьба к ребёнку', 540, 400, A(0.9, 1.7), { font: 'note', size: 52 });
  // девочка: «не хочу…» закрыто молнией
  girl(c, 300, 900, 1.0, { p: A(1.4, 2.0), mood: t > 3.6 ? (t > 5.2 ? 'sad' : 'cautious') : 'neutral', look: t > 5 ? [-.5, .1] : [.4, -.2], rot: t > 5.6 ? -.04 : 0 });
  if (t > 1.9) bubble(c, 300, 520, 320, 130, 300, 630, A(1.9, 2.3), cc => {
    write(cc, 'не хочу…', 0, 14, A(2.0, 2.5), { size: 54, hand: false });
    if (t > 2.88) { stroke(cc, 'M -104 6 L 104 6', A(2.88, 3.2), { w: 7, col: RED, hand: false });
      for (let i = 0; i < 9; i++) if (t > 2.9 + i * .03) stroke(cc, `M ${-96 + i * 24} -6 L ${-96 + i * 24} 18`, 1, { w: 4, col: RED, hand: false }); }
  }, { t0: 1.9 });
  // тётя
  drawMom(c, 760, 900, 1.0, { p: A(4.7, 5.3), mood: 'calm', look: [-.6, .2] });
  if (t > 4.9 && t < 6.2) bubble(c, 700, 520, 420, 120, 760, 640, A(4.9, 5.3), cc => write(cc, '«Обними тётю!»', 0, 14, A(4.95, 5.6), { size: 50, col: VIO, hand: false }), { t0: 4.9 });
  if (t >= 6.2) bubble(c, 700, 700, 460, 160, 760, 830, 1, cc => {
    write(cc, '«Поцелуй бабушку —', 0, -24, A(6.25, 6.9), { size: 42, col: VIO, hand: false });
    write(cc, 'она обидится!»', 0, 34, A(7.0, 7.5), { size: 42, col: COR, hand: false });
  }, { t0: 6.2 });
  if (t > 6.9 && !DRY) { const w = Math.sin(t * 22) * 4; write(c, '!!', 140 + w, 700, A(6.9, 7.1), { size: 70, col: RED, hand: false }); }
}
sfx(0.05, 'pencil', .5); sfx(1.4, 'pop'); sfx(1.9, 'pop', .6); sfx(2.88, 'scratch', .7); sfx(4.7, 'pop'); sfx(4.9, 'pop', .7); sfx(6.2, 'pop', .7); sfx(6.9, 'tremble', .5);

// ===================== СЦЕНА 2: ребёнок запоминает правило =====================
function S2(c) {
  const t = T;
  card(c, 540, 330, 780, 150, -.02, A(8.2, 8.6), (cc) => {
    write(cc, 'Мы хотим:', -210, 14, A(8.3, 8.9), { size: 52, hand: false });
    write(cc, 'вежливого ребёнка', 120, 14, A(8.9, 9.8), { size: 52, col: VIO, hand: false });
  });
  if (t > 9.8) star(c, 880, 260, 34, A(9.8, 10.2), { hand: false });
  write(c, 'а ребёнок запоминает ПРАВИЛО:', 540, 540, A(10.62, 11.9), { size: 58 });
  hilite(c, 640, 860, 556, 36, A(11.9, 12.3));
  card(c, 540, 840, 880, 400, .015, A(12.5, 12.9), (cc) => {
    tape(cc, 0, -196, 220, -.03);
    write(cc, 'Если взрослый хочет', 0, -110, A(12.74, 13.6), { size: 54, hand: false });
    write(cc, 'меня трогать —', 0, -40, A(13.6, 14.4), { size: 54, hand: false });
    write(cc, 'моё «не хочу»', 0, 50, A(14.84, 15.6), { size: 64, col: VIO, hand: false });
    stroke(cc, 'M -200 44 L 200 40', A(15.82, 16.1), { w: 8, col: RED, hand: false });
    if (t > 16.0) { const k = popK(16.0, .35); cc.save(); cc.translate(0, 140); cc.rotate(-.05); cc.scale(k.s, k.s); cc.globalAlpha *= k.a;
      write(cc, 'НЕ СЧИТАЕТСЯ', 0, 0, 1, { size: 74, col: RED, hand: false }); cc.restore(); }
  });
  if (t > 16.2) circleAround(c, 540, 978, 290, 62, A(16.2, 16.6), { col: RED, w: 6, seed: 5 });
}
sfx(8.2, 'paper'); sfx(9.8, 'sparkle'); sfx(10.62, 'pencil', .5); sfx(12.5, 'tape'); sfx(15.82, 'scratch'); sfx(16.0, 'stamp');

// ===================== СЦЕНА 3: и когда мамы рядом нет =====================
function S3(c) {
  const t = T;
  write(c, 'правило остаётся', 540, 290, A(17.02, 18.2), { size: 72, col: VIO });
  // мама исчезает пунктиром
  const ma = 1 - .8 * eo(A(19.1, 19.8));
  drawMom(c, 300, 620, .85, { p: A(17.4, 18.0), mood: 'calm', alpha: ma, look: [.5, 0] });
  if (t > 19.4) write(c, 'мамы рядом нет', 300, 440, A(19.4, 20.2), { font: 'note', size: 40, col: '#6a6478' });
  girl(c, 720, 700, .85, { p: A(17.6, 18.2), mood: t > 21.3 ? 'sad' : 'neutral', look: t > 22.4 ? [.6, .2] : [-.5, 0] });
  // родственник щекочет до слёз
  card(c, 280, 1110, 400, 250, -.03, A(20.42, 20.8), (cc) => {
    write(cc, 'щекочет до слёз', 0, 95, A(21.3, 22.1), { font: 'note', size: 36, hand: false });
    if (T > 20.6) for (let i = 0; i < 3; i++) { const w = Math.sin(T * 18 + i) * 8; stroke(cc, `M ${-120 + i * 70} ${-60 + w} q 20 -30 40 0 q 20 30 40 0`, A(20.6 + i * .15, 21.0 + i * .15), { w: 5, col: COR, hand: false }); }
    if (T > 21.84 && !DRY) for (let i = 0; i < 3; i++) { const k = (T * 1.3 + i * .33) % 1; cc.save(); cc.globalAlpha *= 1 - k; cc.fillStyle = BLU; cc.beginPath(); cc.ellipse(-60 + i * 60, 30 + k * 40, 8, 12, 0, 0, 7); cc.fill(); cc.restore(); }
  });
  // незнакомый в магазине
  card(c, 735, 1110, 360, 250, .03, A(22.3, 22.7), (cc) => {
    stroke(cc, 'M -160 -70 L -130 -70 L -105 20 L -10 20 L 10 -45 L -118 -45 M -95 50 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0 M -20 50 m -12 0 a 12 12 0 1 0 24 0 a 12 12 0 1 0 -24 0', A(22.4, 23.0), { w: 5 });
    const SIL = 'M 110 -110 m -32 0 a 32 32 0 1 0 64 0 a 32 32 0 1 0 -64 0 M 50 60 C 50 -20 70 -62 110 -62 C 150 -62 170 -20 170 60 Z';
    fill(cc, SIL, A(22.9, 23.4), { col: '#9a93a8', gap: 8 }); stroke(cc, SIL, A(22.7, 23.2), { w: 5 });
    write(cc, '?', 110, -100, A(23.3, 23.6), { size: 50, col: '#fff', hand: false });
    write(cc, 'незнакомый', 0, 95, A(23.5, 24.2), { font: 'note', size: 36, hand: false });
  });
}
sfx(17.02, 'pencil', .5); sfx(17.4, 'pop'); sfx(19.1, 'whoosh', .5); sfx(20.42, 'paper'); sfx(20.6, 'giggle', .5); sfx(21.84, 'tremble', .4); sfx(22.3, 'paper'); sfx(23.3, 'dun', .5);

// ===================== СЦЕНА 4: три правила =====================
function S4(c) {
  const t = T;
  write(c, 'ТРИ ПРАВИЛА', 540, 300, A(25.16, 26.0), { size: 100, col: VIO });
  hilite(c, 300, 780, 318, 44, A(26.0, 26.4));
  const num = (n, y, a) => { if (t < a) return; const k = popK(a); c.save(); c.translate(110, y); c.scale(k.s, k.s); c.globalAlpha *= k.a;
    if (!DRY) { c.fillStyle = YEL; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); } stroke(c, ellipsePath(0, 0, 44, 44, 1.05, -1.6, n), 1, { w: 4, hand: false });
    write(c, '' + n, 0, 18, 1, { size: 60, col: NAVY, hand: false }); c.restore(); };
  // 1. моё тело — моё
  num(1, 500, 26.4);
  girlHead(c, 260, 520, .55, { p: A(26.5, 26.9), mood: 'happy' });
  heart(c, 330, 440, 22, A(27.3, 27.7), { fillCol: PINK });
  write(c, 'Моё тело —', 560, 480, A(26.6, 27.3), { size: 60 });
  write(c, 'принадлежит мне', 600, 550, A(27.34, 28.1), { size: 54, col: VIO });
  // 2. «нет» можно даже взрослому
  num(2, 740, 28.32);
  palm(c, 260, 760, .9, A(28.4, 28.9), { col: '#FFB3B0' });
  write(c, '«НЕТ» можно', 600, 730, A(29.32, 29.9), { size: 64, col: RED });
  write(c, 'даже взрослому', 600, 800, A(29.96, 30.8), { size: 54 });
  // 3. сюрприз — можно, секрет — нельзя
  num(3, 980, 31.12);
  const GB = 'M 200 960 L 320 960 L 320 1050 L 200 1050 Z M 190 930 L 330 930 L 330 960 L 190 960 Z M 260 930 L 260 1050 M 260 930 C 230 890 205 905 225 925 C 235 935 250 932 260 930 C 270 932 285 935 295 925 C 315 905 290 890 260 930';
  fill(c, 'M 200 960 L 320 960 L 320 1050 L 200 1050 Z M 190 930 L 330 930 L 330 960 L 190 960 Z', A(31.6, 31.9), { col: PINK, gap: 8 }); stroke(c, GB, A(31.3, 31.8), { w: 5 });
  write(c, 'сюрприз —', 520, 990, A(31.34, 32.0), { size: 56 });
  write(c, 'можно', 770, 990, A(32.9, 33.3), { size: 56, col: GRN });
  check(c, 900, 975, .8, A(33.1, 33.5));
  const LK = 'M 220 1130 L 300 1130 L 300 1200 L 220 1200 Z M 235 1130 L 235 1105 C 235 1075 285 1075 285 1105 L 285 1130';
  fill(c, 'M 220 1130 L 300 1130 L 300 1200 L 220 1200 Z', A(34.0, 34.3), { col: '#9a93a8', gap: 8 }); stroke(c, LK, A(33.74, 34.2), { w: 5, hand: false });
  write(c, 'секрет от мамы —', 520, 1170, A(33.74, 34.5), { size: 50, hand: false });
  write(c, 'нельзя', 800, 1170, A(34.88, 35.3), { size: 56, col: RED, hand: false });
}
sfx(25.16, 'pencil', .5); sfx(26.4, 'pop'); sfx(27.3, 'sparkle'); sfx(28.32, 'pop'); sfx(28.4, 'boing', .5); sfx(31.12, 'pop'); sfx(31.3, 'magic', .6); sfx(33.1, 'tick'); sfx(33.74, 'click', .6); sfx(34.88, 'stamp', .7);

// ===================== СЦЕНА 5: «у тебя есть границы» — не поймёт; нужна история =====================
function S5(c) {
  const t = T;
  card(c, 540, 310, 720, 140, -.02, A(37.2, 37.6), (cc) => write(cc, '«У тебя есть границы»', 0, 16, A(37.34, 38.0), { size: 56, col: VIO, hand: false }));
  girlHead(c, 240, 620, .9, { p: A(35.9, 36.5), mood: t > 38.7 ? 'cautious' : 'neutral', look: [.6, -.5] });
  if (t > 36.4) write(c, '4 года', 240, 800, A(36.68, 37.2), { font: 'note', size: 40, col: '#6a6478' });
  thought(c, 560, 560, 300, 180, A(38.74, 39.1), { tail: [330, 600], draw: cc => write(cc, '???', 0, 20, A(38.8, 39.2), { size: 80, col: COR, hand: false }) });
  write(c, 'Ему нужна', 260, 990, A(39.48, 40.0), { size: 62 });
  write(c, 'ИСТОРИЯ', 260, 1080, A(40.02, 40.6), { size: 84, col: VIO });
  hilite(c, 120, 400, 1094, 40, A(40.5, 40.8));
  photo(c, IMG.magic, 740, 940, 300, 450, .04, A(39.6, 40.2), { border: 12, tape: true });
  if (t > 40.2) for (let i = 0; i < 6; i++) sparkle(c, 740 + Math.cos(i * 1.7 + t) * 190, 940 + Math.sin(i * 2.3 + t * .8) * 260, 10 + 5 * Math.sin(t * 5 + i), .9, YEL);
}
sfx(35.9, 'pop'); sfx(37.2, 'paper'); sfx(38.74, 'boing', .6); sfx(39.6, 'magic'); sfx(40.2, 'sparkle');

// ===================== СЦЕНА 6: сказка про зайчонка =====================
function S6(c) {
  const t = T;
  write(c, 'ПРО ЗАЙЧОНКА', 540, 290, A(41.12, 42.0), { size: 90, col: VIO });
  // зайчонок
  const bx = 260 + 60 * ease(A(47.6, 48.3));
  drawBunny(c, bx, 720, 1.05, { p: A(41.3, 41.9), mood: 'happy', look: t > 44.9 && t < 47.6 ? [.6, 0] : [.5, -.2] });
  // мама-зайчиха: есть → уходит, когда «кто-то» → возвращается
  const momIn = A(41.8, 42.3) * (1 - eo(A(44.8, 45.1))) + eo(A(47.7, 48.2));
  if (momIn > 0) drawBunny(c, 780, 690, 1.3, { p: 1, mood: 'happy', col: '#F6D9EA', alpha: clamp(momIn), look: [-.5, 0], seed: 4 });
  if (t > 42.66 && t < 44.9) { for (let i = 0; i < 3; i++) heart(c, 520 + i * 10, 560 - i * 60, 18 + i * 4, A(42.7 + i * .2, 43.0 + i * .2), { fillCol: PINK }); write(c, 'обнимашки', 520, 900, A(43.0, 43.6), { font: 'note', size: 40, col: COR }); }
  // «кто-то» настаивает
  const sa = A(44.9, 45.3) * (1 - eo(A(47.6, 48.0)));
  if (sa > 0) { c.save(); c.globalAlpha *= clamp(sa);
    const SIL = 'M 800 470 m -60 0 a 60 60 0 1 0 120 0 a 60 60 0 1 0 -120 0 M 690 880 C 690 690 720 560 800 560 C 880 560 910 690 910 880 Z';
    fill(c, SIL, 1, { col: '#a59fb4', gap: 9, hand: false }); stroke(c, SIL, 1, { w: 5, hand: false });
    arrow(c, 'M 690 640 C 620 620 560 640 520 670', A(45.14, 45.6), { w: 6, col: '#6a6478' });
    write(c, 'кто-то', 800, 950, 1, { font: 'note', size: 38, col: '#6a6478', hand: false });
    c.restore(); }
  if (t > 46.8 && t < 48.4) bubble(c, 300, 430, 230, 120, 280, 560, 1, cc => write(cc, 'НЕТ!', 0, 18, 1, { size: 72, col: RED, hand: false }), { t0: 46.8, edge: RED });
  if (t > 47.6 && t < 48.6) arrow(c, 'M 380 820 C 480 860 580 860 660 800', A(47.6, 48.0), { w: 6, col: VIO2 });
  // мама гордится
  if (t > 48.6) { bubble(c, 790, 420, 300, 110, 790, 520, 1, cc => write(cc, 'горжусь!', 0, 16, 1, { size: 54, col: COR, hand: false }), { t0: 48.6 });
    for (let i = 0; i < 5; i++) sparkle(c, 560 + Math.cos(i * 1.3 + t) * 120, 620 + Math.sin(i * 2 + t) * 90, 10 + 4 * Math.sin(t * 6 + i), .9, YEL); }
  // вежливость остаётся: помахать / дать пять
  write(c, 'вежливость остаётся:', 540, 960, A(49.34, 50.6), { size: 56, col: VIO });
  palm(c, 300, 1070, .8, A(52.6, 53.0), { rot: -.25 + .25 * Math.sin(Math.max(0, t - 53) * 9) });
  write(c, 'помахать', 300, 1180, A(52.96, 53.6), { font: 'note', size: 38, hand: false });
  palm(c, 720, 1070, .8, A(53.9, 54.2), { rot: .1, col: '#FFD9A8' });
  if (t > 54.2) { const k = popK(54.2); c.save(); c.translate(820, 1020); c.scale(k.s, k.s); c.globalAlpha *= k.a; star(c, 0, 0, 30, 1, { hand: false }); c.restore(); }
  write(c, 'дать пять', 720, 1180, A(54.02, 54.5), { font: 'note', size: 38, hand: false });
  // зачёркнутый поцелуй
  if (t > 52.1) { heart(c, 510, 1070, 30, A(52.1, 52.4), { fillCol: '#F28AA0', hand: false }); cross(c, 510, 1070, 40, A(52.4, 52.7), { w: 7, hand: false }); }
}
sfx(41.12, 'pencil', .5); sfx(41.3, 'pop'); sfx(41.8, 'pop'); sfx(42.7, 'sparkle'); sfx(44.9, 'dun', .6); sfx(46.8, 'stamp'); sfx(47.6, 'whoosh', .6); sfx(48.6, 'chime'); sfx(49.34, 'pencil', .5); sfx(52.1, 'scratch', .5); sfx(52.6, 'pop'); sfx(53.9, 'pop'); sfx(54.2, 'sparkle');

// ===================== СЦЕНА 7 (лист 2): сайт — ваш ребёнок вместо зайчонка =====================
function S7(c) {
  const t = T;
  logoRound(c, 540, 400, 170, A(55.2, 55.8));
  write(c, 'Мама, я в сказке!', 540, 650, A(55.6, 56.4), { size: 70, col: VIO });
  drawBunny(c, 250, 900, .75, { p: A(56.6, 57.0), mood: 'happy' });
  arrow(c, 'M 380 880 C 450 840 560 840 640 880', A(57.3, 57.8), { w: 6, col: GOLD });
  girl(c, 800, 820, .75, { p: A(57.84, 58.4), mood: 'happy', look: [-.4, -.2] });
  write(c, HERO.name, 800, 1080, A(58.5, 59.0), { size: 48, col: COR, hand: false });
}
sfx(55.2, 'magic'); sfx(56.6, 'pop'); sfx(57.3, 'whoosh', .5); sfx(57.84, 'pop'); sfx(58.5, 'chime', .6);

// ===================== СЦЕНА 8: анкета на сайте (скриншоты) =====================
function S8(c) {
  const t = T;
  const f2 = eo(A(61.0, 61.5)), f4 = eo(A(64.2, 64.7));
  const sc2 = 20 + 210 * eo(A(62.0, 62.8));
  const sc4 = 900 * ease(A(65.0, 66.6));
  let im = IMG.s1, opt = {};
  if (f4 > 0) { im = IMG.s2; opt = { im2: IMG.s4, fade: f4, sc2: sc4 }; } else if (f2 > 0) opt = { im2: IMG.s2, fade: f2, sc2: sc2 };
  sitePhone(c, 340, 760, 400, A(59.6, 60.1), im, f4 > 0 ? sc2 : 0, opt);
  // подсказки справа
  chip(c, 790, 420, 270, 'имя, возраст', A(59.88, 60.3), { size: 40, rot: .03 });
  chip(c, 790, 580, 270, '📷 фото', A(61.02, 61.4), { size: 40, rot: -.03 });
  chip(c, 790, 740, 300, 'любимая игрушка', A(62.64, 63.1), { size: 38, rot: .02 });
  if (t > 63.2 && t < 64.3) drawBunny(c, 900, 830, .32, { p: A(63.2, 63.5), mood: 'happy' });
  chip(c, 790, 920, 300, '«личные границы»', A(64.84, 65.3), { size: 38, rot: -.02, bg: '#FFF4D6' });
  if (t > 65.3) check(c, 920, 900, .6, A(65.3, 65.6));
}
sfx(59.6, 'pop'); sfx(59.88, 'pop', .6); sfx(61.0, 'swish', .6); sfx(61.02, 'pop', .6); sfx(62.64, 'pop', .6); sfx(63.2, 'giggle', .5); sfx(64.2, 'swish', .6); sfx(64.84, 'pop', .6); sfx(65.3, 'tick');

// ===================== СЦЕНА 9: книжка: «нет», к маме, мама гордится; без страшного =====================
function S9(c) {
  const t = T;
  write(c, 'КНИЖКА ПРО ' + mlUp(HERO.name), 540, 290, A(66.34, 67.3), { size: 80, col: VIO });
  // раскрытая книга
  const k = A(66.6, 67.0);
  if (k > 0) {
    c.save(); c.globalAlpha *= clamp(k * 3);
    shadowRect(c, 124, 390, 792, 500, 14, 18, .3);
    if (!DRY) { c.fillStyle = NAVY; c.beginPath(); c.roundRect(110, 378, 820, 524, 16); c.fill(); c.fillStyle = '#fffaf0'; c.fillRect(124, 392, 390, 496); c.fillRect(526, 392, 390, 496);
      if (IMG.p1) c.drawImage(IMG.p1, 132, 420, 374, 374); }
    c.restore();
    if (!DRY && k >= 1) { const g = c.createLinearGradient(500, 0, 540, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,.22)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(500, 392, 40, 496); }
  }
  // правая страница: девочка говорит «нет» → бежит к маме → мама гордится
  const gx = 600 + 110 * ease(A(71.1, 71.8));
  girl(c, gx, 590, .55, { p: A(67.4, 67.9), mood: t > 72.6 ? 'happy' : 'neutral', look: t > 71 ? [.6, -.2] : [-.3, -.2] });
  if (t > 68.3 && t < 71.1) bubble(c, 740, 470, 190, 100, 640, 580, 1, cc => write(cc, 'Нет!', 0, 16, 1, { size: 56, col: RED, hand: false }), { t0: 68.3, edge: RED });
  drawMom(c, 840, 590, .55, { p: A(70.6, 71.1), mood: 'calm', look: [-.6, 0] });
  if (t > 72.56) { heart(c, 780, 520, 30, A(72.56, 72.9), { fillCol: COR }); write(c, 'горжусь!', 780, 470, A(72.8, 73.3), { font: 'note', size: 34, col: COR, hand: false }); }
  // без страшного
  checklist(c, 170, 970, ['без страшных деталей', 'спокойно и понятно', 'для 3–6 лет'], 73.96, 1.21, { lh: 84, size: 50, w: 720 });
}
function mlUp(n) { return n.toUpperCase().replace(/А$/, 'У'); }
sfx(66.34, 'pencil', .5); sfx(66.6, 'flip'); sfx(67.4, 'pop'); sfx(68.3, 'stamp', .7); sfx(70.6, 'pop'); sfx(71.1, 'whoosh', .5); sfx(72.56, 'chime');

// ===================== СЦЕНА 10: много вечеров → в жизни (садик) → готовые слова =====================
function S10(c) {
  const t = T;
  write(c, 'МНОГО ВЕЧЕРОВ ПОДРЯД', 540, 290, A(78.02, 79.2), { size: 74, col: VIO });
  for (let i = 0; i < 7; i++) { const a = 79.3 + i * .33; if (t < a) continue; const k = popK(a); c.save(); c.translate(180 + i * 120, 420); c.scale(k.s, k.s); c.globalAlpha *= k.a;
    if (!DRY) { c.fillStyle = NAVY; c.beginPath(); c.arc(0, 0, 44, 0, 7); c.fill(); c.fillStyle = GOLD; c.beginPath(); c.arc(-4, 0, 26, 0, 7); c.fill(); c.fillStyle = NAVY; c.beginPath(); c.arc(8, -6, 22, 0, 7); c.fill(); }
    c.restore(); }
  // в жизни: девочка сама отвечает тёте (картинку садика с книгой — только когда в голосе переплёт / печатная книга)
  write(c, 'в жизни', 230, 540, A(82.14, 82.9), { font: 'note', size: 48, col: COR });
  girl(c, 320, 720, .95, { p: A(82.6, 83.2), mood: t > 86.6 ? 'happy' : 'neutral', look: [.6, -.1] });
  drawMom(c, 820, 700, .9, { p: A(83.44, 84.0), mood: 'calm', look: [-.6, .1] });
  if (t > 84.68) arrow(c, 'M 720 860 C 640 840 560 850 470 880', A(84.68, 85.2), { w: 6, col: '#8d8796' });
  if (t > 85.84) bubble(c, 560, 620, 310, 210, 400, 740, 1, cc => {
    write(cc, '«Нет,', 0, -54, A(86.0, 86.3), { size: 46, col: RED, hand: false });
    write(cc, 'не хочу.', 0, 0, A(86.3, 86.6), { size: 46, hand: false });
    write(cc, 'Давай пять!»', 0, 54, A(86.6, 87.0), { size: 42, col: VIO, hand: false });
  }, { t0: 85.84 });
  palm(c, 470, 930, .55, A(86.6, 86.9), { col: '#FFD9A8' });
  if (t > 86.9) for (let i = 0; i < 5; i++) sparkle(c, 470 + Math.cos(i * 1.3 + t * 2) * 80, 930 + Math.sin(i * 2 + t * 2) * 70, 8 + 4 * Math.sin(t * 6 + i), .9, YEL);
}
sfx(78.02, 'pencil', .5); for (let i = 0; i < 7; i++) sfx(79.3 + i * .33, 'pop', .45); sfx(82.6, 'pop'); sfx(83.44, 'pop'); sfx(84.68, 'dun', .4); sfx(85.84, 'chime'); sfx(86.6, 'pop');

function S11(c) { ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', gender: HERO.gender, slow: .9, share: 'в семейный чат!' }); }
ctaSfx(CTA0, { slow: .9, share: true });

const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 7.9, fn: S2 },
  { sheet: 1, ox: 0, oy: 3400, t0: 16.9, fn: S3 },
  { sheet: 1, ox: 0, oy: 5100, t0: 24.9, fn: S4 },
  { sheet: 1, ox: 0, oy: 6800, t0: 35.4, fn: S5 },
  { sheet: 1, ox: 0, oy: 8500, t0: 40.9, fn: S6 },
  { sheet: 2, ox: 0, oy: 0, t0: 55.0, fn: S7 },
  { sheet: 2, ox: 0, oy: 1700, t0: 59.2, fn: S8 },
  { sheet: 2, ox: 0, oy: 3400, t0: 66.1, fn: S9 },
  { sheet: 2, ox: 0, oy: 5100, t0: 77.7, fn: S10 },
  { sheet: 2, ox: 0, oy: 6800, t0: 87.5, fn: S11 },
];

// ---------- крупные слова ----------
const PUNCH = [[2.88, 'МОЛЧАТЬ', { y: 760, size: 150, col: RED }], [43.68, 'НЕ СО ВСЕМИ', { y: 1180, size: 120, col: COR }]];
// ---------- музыка ----------
const MUSIC = [[0, 'mystery'], [25.0, 'pluck'], [35.6, 'mystery'], [41.0, 'cel'], [54.6, 'play'], [77.9, 'calm'], [87.6, 'up'], [DURV - 3.2, 'end']];
// ---------- обложка ----------
const COVER = { t: 7.75, title: ['«Обними', 'тётю!»'], sub: 'чему учит эта просьба', crop: [90, 450, 900, 900] };
