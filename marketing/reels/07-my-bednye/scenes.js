// ===== Рилс №7 «Мы бедные» — голос Томирис 22.12.2026 (69,3 с → 55,2 с: паузы короче, темп ×1,2 — cut.py) =====
// Хук: «У нас нет денег» в магазине → запоминает на всю жизнь → «вы имеете в виду / ребёнок слышит» → вырос: стесняется назвать цену,
// дырявая копилка → книга Брэда Клонца, «денежные сценарии» → две фразы лучше → история: велосипед, пирожки, две банки, «САМ!» →
// CTA «пришлю код» → новый финальный кадр «Подписывайтесь @mama_ya_v_skazke · сохраните · перешлите».
brandTheme();
const HERO = { name: 'Алихан', gender: 'boy' };
const SPEED = { hide: 1e9, hint: false };
const ASSETS = [['book', 'media/book.jpg'], ['logo', 'img/logo.jpg'], ['prin', 'img/princess.jpg'], ['page', 'img/page.jpg'], ['kinder', 'img/kinder.jpg']];

// Сцены нарисованы во времени первой версии голоса; OLD2NEW (words.js, пишет cut.py) растягивает их под нынешний темп.
const DUR = 59.6, VEND = OLD2NEW[OLD2NEW.length - 1], DURV = Math.round((VEND[1] + 5.4) * 30) / 30; // голос + 5,4 с на финал
const WARP = OLD2NEW.map(([o, n]) => [n, o]).concat([[VEND[1] + 4.1, VEND[0] + 4.1], [DURV, DUR]]);
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);
const FLIP0 = 34.75, FLIP1 = 35.4;
const CAM_SHEET2_START = { x: 540, y: 670, z: 1.04, r: 0, sheet: 2 };
const CTA0 = 47.5, FIN0 = 55.0;

const SUBT_V = (() => {
  const L = [
    [0.0, '«У нас *нет* *денег*», —'], [1.44, 'говорите вы ребёнку,'], [2.36, 'который просит в очередной раз'], [3.62, 'что-то купить в магазине.'],
    [4.68, 'А он запоминает это'], [5.58, 'как *убеждение* о деньгах'], [7.0, '*на* *всю* *жизнь.*'],
    [8.0, 'Вы имеете в виду:'], [9.02, '«сейчас не собираемся покупать»,'], [10.78, 'а ребёнок пяти лет *слышит:*'], [12.0, '«мы *бедные*»,'], [12.8, '«хотеть *плохо*»,'], [13.72, '«денег всегда *не* *хватает*».'],
    [15.28, 'Этот ребёнок вырастет,'], [16.52, 'будет *стесняться* назвать цену'], [17.78, 'своей работе'], [18.6, 'и не сможет *накопить,*'], [19.72, 'даже когда начнёт хорошо зарабатывать.'],
    [21.22, 'Финансовый психолог *Брэд* *Клонц*'], [22.6, 'называет такие убеждения'], [23.66, '*денежными* *сценариями.*'], [24.86, 'Они складываются в детстве,'], [26.16, 'а потом мы годами живём по ним'], [27.72, 'и даже *не* *замечаем.*'],
    [28.7, 'Есть фраза, которая работает *лучше.*'], [30.68, 'Например,'], [31.16, '«мы на это *не* *планировали*»'], [32.5, 'или «давай подумаем,'], [33.76, 'как на это *накопить*».'],
    [35.06, 'А ещё сильнее работает *история.*'], [36.98, 'Герой мечтает о *велосипеде,*'], [38.5, 'допустим.'], [39.34, 'Для этого печёт *пирожки*'], [40.58, 'и продаёт соседям, например.'],
    [42.38, 'И часть денег *откладывает,*'], [43.86, 'часть тратит на *подарок* другу'], [45.3, 'и через месяц'], [46.0, 'покупает мечту *сам.*'],
    [47.5, 'Напишите *ИСТОРИЯ* —'], [48.16, 'и я пришлю промокод.'], [49.22, 'С ним вы уже сейчас *бесплатно*'], [50.32, 'создадите первые страницы'], [51.42, 'сказки,'], [51.84, 'где герой — *ваш* *ребёнок.*'],
    [53.34, '*Сохраните* до следующего'], [54.36, 'похода в магазин.'], [55.15, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out.map(([a, b, x]) => [vt(a), vt(b), x]);
})();

const C = oy => oy + 670;
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 560, z: 1.22, sheet: 1 }, { t: 1.6, x: 540, y: 670, z: 1.03 }, { t: 4.4, x: 540, y: 680, z: 1.0 },
    { t: 4.85, x: 540, y: C(1700), z: 1, dip: .22 }, { t: 7.75, x: 540, y: C(1700), z: 1.06 },
    { t: 8.2, x: 540, y: C(3400), z: 1, dip: .22 }, { t: 15.0, x: 540, y: C(3400), z: 1.05 },
    { t: 15.45, x: 540, y: C(5100), z: 1, dip: .22 }, { t: 21.0, x: 540, y: C(5100), z: 1.05 },
    { t: 21.4, x: 540, y: C(6800), z: 1, dip: .22 }, { t: 28.4, x: 540, y: C(6800), z: 1.05 },
    { t: 28.85, x: 540, y: C(8500), z: 1, dip: .22 }, { t: 34.7, x: 540, y: C(8500), z: 1.05 },
    { t: 35.4, x: 540, y: 670, z: 1.04, sheet: 2 }, { t: 38.9, x: 540, y: 680, z: 1.0 },
    { t: 39.35, x: 540, y: C(1700), z: 1, dip: .22 }, { t: 42.0, x: 540, y: C(1700), z: 1.04 },
    { t: 42.45, x: 540, y: C(3400), z: 1, dip: .22 }, { t: 47.1, x: 540, y: C(3400), z: 1.05 },
    { t: 47.6, x: 540, y: 5100 + 720, z: .95, dip: .2 }, { t: 54.9, x: 540, y: 5100 + 720, z: .97 },
    { t: 55.45, x: 510, y: 6800 + 620, z: 1, dip: .2 }, { t: DUR, x: 510, y: 6800 + 620, z: 1.05, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();
const SFX = []; const sfx = (t, type, v = 1) => SFX.push([t, type, v]);
const LINKS = [[1, 1700, 4.45], [1, 3400, 7.8], [1, 5100, 15.05], [1, 6800, 21.05], [1, 8500, 28.45], [2, 1700, 38.95], [2, 3400, 42.05], [2, 5100, 47.2], [2, 6800, 55.0]]
  .map(([sh, oy, tt], i) => ({ sheet: sh, t0: tt, fn: c => dotted(c, `M 540 ${oy - 440} C ${i % 2 ? 440 : 640} ${oy - 300} ${i % 2 ? 640 : 440} ${oy - 140} 540 ${oy + 60}`, A(tt, tt + .45), { col: GOLD, w: 6, head: true }) }));

// ---------- помощники ----------
const boy = (c, x, y, s, o = {}) => drawKid(c, x, y, s, Object.assign({ pose: 'stand' }, o));
function check(c, x, y, s, p) { stroke(c, `M ${x - 30 * s} ${y} L ${x - 8 * s} ${y + 26 * s} L ${x + 38 * s} ${y - 30 * s}`, p, { col: GRN, w: 10 }); }
function at(c, x, y, k, draw, rot = 0) { if (k.k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(k.s, k.s); c.globalAlpha *= k.a; draw(c); c.restore(); }
function bubble(c, x, y, w, h, tx, ty, t0, draw, o = {}) {
  if (T < t0) return; const k = popK(t0); c.save(); c.translate(x, y); c.scale(k.s, k.s); c.globalAlpha *= k.a;
  const r = 34, hw = w / 2, hh = h / 2, bx = clamp((tx - x) * .35, -hw + 50, hw - 90);
  const d = `M ${-hw + r} ${-hh} L ${hw - r} ${-hh} Q ${hw} ${-hh} ${hw} ${-hh + r} L ${hw} ${hh - r} Q ${hw} ${hh} ${hw - r} ${hh} L ${bx + 46} ${hh} L ${tx - x} ${ty - y} L ${bx} ${hh} L ${-hw + r} ${hh} Q ${-hw} ${hh} ${-hw} ${hh - r} L ${-hw} ${-hh + r} Q ${-hw} ${-hh} ${-hw + r} ${-hh} Z`;
  if (!DRY) { c.fillStyle = o.bg || '#fffdf7'; c.fill(new Path2D(d)); }
  stroke(c, d, 1, { w: 4.5, col: o.edge || INK, hand: false }); draw(c); c.restore();
}
function coin(c, x, y, r, a = 1) {
  if (a <= 0) return; c.save(); c.translate(x, y); c.globalAlpha *= a; const O = ellipsePath(0, 0, r, r, 1.03, -1.6, 2);
  if (!DRY) { c.fillStyle = YEL; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); } stroke(c, O, 1, { w: 4, hand: false });
  tenge(c, -r * .32, r * .5, r, 1, NAVY); c.restore();
}
// велосипед (центр — между колёсами, на земле y=0); spin — вращение спиц
function bike(c, x, y, s, p, spin = 0) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const wh = cx => { stroke(c, ellipsePath(cx, -62, 60, 60, 1.03, -1.6, 4), clamp(p * 2), { w: 8 });
    let d = ''; for (let i = 0; i < 4; i++) { const a = spin + i * Math.PI / 4; d += `M ${(cx - Math.cos(a) * 54).toFixed(1)} ${(-62 - Math.sin(a) * 54).toFixed(1)} L ${(cx + Math.cos(a) * 54).toFixed(1)} ${(-62 + Math.sin(a) * 54).toFixed(1)} `; }
    if (p > .5 && !DRY) { c.save(); c.strokeStyle = '#8d8796'; c.lineWidth = 2.5; c.stroke(new Path2D(d)); c.restore(); } };
  wh(-105); wh(105);
  stroke(c, 'M -105 -62 L -50 -150 L 65 -150 L 0 -62 L -105 -62 M -50 -150 L 0 -62 M 105 -62 L 58 -178', clamp(p * 2 - .7), { w: 11, col: COR });
  stroke(c, 'M -62 -172 L -50 -150 M -92 -176 L -34 -176 M 58 -178 L 88 -196 M 58 -178 L 30 -192', clamp(p * 2 - 1), { w: 9 });
  c.restore();
}
// копилка-хрюшка
const PIG = 'M -110 0 C -115 -70 -40 -95 20 -90 C 60 -88 95 -60 104 -30 L 128 -28 L 128 22 L 104 24 C 90 50 70 62 62 68 L 58 100 L 24 100 L 20 78 L -40 78 L -46 100 L -80 100 L -84 62 C -102 44 -110 24 -110 0 Z';
function piggy(c, x, y, s, p, o = {}) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  fill(c, PIG, clamp(p * 2 - .8), { col: PINK, gap: 10 }); stroke(c, PIG, clamp(p * 1.7), { w: 6 });
  stroke(c, 'M 30 -88 L 52 -122 L 74 -72 M -108 -14 C -134 -20 -138 -46 -118 -44 C -104 -42 -112 -26 -124 -30 M -34 -90 L 8 -92', clamp(p * 2 - 1), { w: 5.5 });
  if (p >= 1 && !DRY) { eye(c, 66, -26, 10, 12, 7, [0, .3], blinkAt(T, 3)); c.fillStyle = INK; c.beginPath(); c.arc(114, -8, 4, 0, 7); c.arc(114, 8, 4, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); if (o.sad) c.arc(84, 34, 13, 3.6, 5.8); else c.arc(84, 14, 13, .4, 2.4); c.stroke(); }
  if (o.hole) { const H = 'M -44 60 L -22 38 L -4 58 L 16 42 L 22 78 L -40 80 Z'; if (!DRY) { c.fillStyle = '#3b2a3a'; c.fill(new Path2D(H)); } stroke(c, H, 1, { w: 4, hand: false }); }
  c.restore();
}
// банка: lv 0..1 — сколько монет
function jar(c, x, y, s, p, lv = 0) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s);
  const J = 'M -78 -110 C -100 -96 -104 -80 -104 -60 L -104 84 C -104 104 -90 112 -74 112 L 74 112 C 90 112 104 104 104 84 L 104 -60 C 104 -80 100 -96 78 -110';
  if (!DRY) { c.save(); c.globalAlpha *= .35 * clamp(p * 2); c.fillStyle = '#CFE8FF'; c.fill(new Path2D(J + ' Z')); c.restore(); }
  const n = Math.round(lv * 11); for (let i = 0; i < n; i++) { const row = i < 4 ? 0 : i < 8 ? 1 : 2, j = i < 4 ? i : i < 8 ? i - 4 : i - 8; coin(c, -69 + j * 46 + (row % 2 ? 10 : 0), 84 - row * 40, 25); }
  stroke(c, J, clamp(p * 1.5), { w: 6 }); stroke(c, 'M -84 -128 L 84 -128 L 84 -108 L -84 -108 Z', clamp(p * 2 - 1), { w: 6 }); c.restore();
}
function pie(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const D = 'M -70 14 C -66 -34 -30 -46 0 -46 C 30 -46 66 -34 70 14 C 40 30 -40 30 -70 14 Z';
  fill(c, D, clamp(p * 2 - .7), { col: '#E9A84E', gap: 8 }); stroke(c, D, clamp(p * 1.6), { w: 5.5 }); stroke(c, 'M -42 -20 q 10 -12 20 0 q 10 12 20 0 q 10 -12 20 0 q 10 12 20 0', clamp(p * 2 - 1), { w: 4, col: '#9a5b1e', hand: false }); c.restore();
}
function gift(c, x, y, s, p) {
  if (p <= 0) return; c.save(); c.translate(x, y); c.scale(s, s); const B = 'M -70 -30 L 70 -30 L 70 80 L -70 80 Z M -80 -62 L 80 -62 L 80 -30 L -80 -30 Z';
  fill(c, B, clamp(p * 2 - .7), { col: BLU, gap: 10 }); stroke(c, B, clamp(p * 1.6), { w: 5.5 });
  stroke(c, 'M 0 -62 L 0 80 M 0 -62 C -34 -112 -66 -84 -38 -66 C -24 -58 -8 -60 0 -62 C 34 -112 66 -84 38 -66 C 24 -58 8 -60 0 -62', clamp(p * 2 - 1), { w: 8, col: COR }); c.restore();
}
function note(c, x, y, s, rot = 0, a = 1) { // записка «нет денег»
  if (a <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.globalAlpha *= a; shadowRect(c, -120, -46, 240, 92, 6, 8, .25);
  if (!DRY) { c.fillStyle = '#FFF1BF'; c.fillRect(-120, -46, 240, 92); } stroke(c, 'M -120 -46 L 120 -46 L 120 46 L -120 46 Z', 1, { w: 4, hand: false });
  write(c, '«нет денег»', 0, 16, 1, { size: 50, col: RED, hand: false }); c.restore();
}

// ===== 1. Магазин: «У нас нет денег» =====
function S1(c) {
  const t = T;
  write(c, '«У НАС', 540, 320, A(0, .35), { size: 120, col: INK });
  write(c, 'НЕТ ДЕНЕГ»', 540, 440, A(.35, 1.05), { size: 156, col: RED });
  hilite(c, 210, 870, 456, 50, A(1.05, 1.35));
  // мама и мальчик в магазине
  drawMom(c, 790, 740, 1.08, { p: A(.1, .9), look: [-.6, .3], mood: t > 1.4 ? 'neutral' : 'tired' });
  boy(c, 480, 860, .98, { p: A(1.4, 2.0), mood: t > 2.4 ? 'sad' : 'neutral', look: t > 3.6 ? [.5, -.5] : [-.7, -.1], rot: Math.sin(t * 7) * (t > 2.4 && t < 4.4 ? .03 : 0) });
  // полка с игрушками
  stroke(c, 'M 90 800 L 350 800 M 90 1040 L 350 1040 M 90 600 L 90 1100 M 350 600 L 350 1100', A(1.5, 2.2), { w: 7, col: '#8a5a2b' });
  if (t > 2.0) { const k = popK(2.0); at(c, 220, 770, k, cc => { const B = 'M -80 0 L -80 -34 L -48 -40 L -26 -72 L 32 -72 L 52 -40 L 82 -32 L 82 0 Z'; fill(cc, B, 1, { col: RED, gap: 8, hand: false }); stroke(cc, B, 1, { w: 5, hand: false }); if (!DRY) { cc.fillStyle = INK; cc.beginPath(); cc.arc(-42, 4, 19, 0, 7); cc.arc(44, 4, 19, 0, 7); cc.fill(); } }); }
  if (t > 2.3) at(c, 160, 990, popK(2.3), cc => { stroke(cc, ellipsePath(0, 0, 46, 46, 1.03, -1.6, 3), 1, { w: 5, hand: false }); fill(cc, ellipsePath(0, 0, 46, 46, 1, -1.6, 3) + 'Z', 1, { col: BLU, gap: 8, hand: false }); star(cc, 0, 0, 24, 1, { hand: false }); });
  if (t > 2.55) drawBunny(c, 280, 960, .5, { p: 1, mood: 'happy', alpha: popK(2.55).a });
  if (t > 2.6) bubble(c, 330, 560, 250, 110, 430, 790, 2.6, cc => write(cc, t > 3.7 ? 'ну ку-у-пи!' : 'купи!', 0, 18, 1, { size: t > 3.7 ? 50 : 62, col: VIO, hand: false }));
  if (t > 3.0 && !DRY) for (let i = 0; i < 3; i++) sparkle(c, 130 + i * 90, 690 + Math.sin(t * 4 + i) * 14, 12 + 4 * Math.sin(t * 7 + i), .9);
}
sfx(0, 'stamp', .7); sfx(1.05, 'swish'); sfx(1.4, 'pop', .7); sfx(2.0, 'pop'); sfx(2.3, 'boing', .5); sfx(2.6, 'pop'); sfx(3.7, 'giggle', .5);

// ===== 2. Записка падает в голову — на всю жизнь =====
function S2(c) {
  const t = T;
  write(c, 'убеждение о деньгах', 540, 300, A(5.55, 6.6), { size: 74, col: VIO });
  hilite(c, 270, 810, 316, 38, A(6.6, 6.9));
  const fall = ease(A(4.75, 5.5));
  drawKid(c, 540, 740, 2.2, { p: 1, pose: 'head', mood: t > 5.5 ? 'cautious' : 'neutral', look: [0, t < 5.5 ? -.9 : 0] });
  if (fall < 1) note(c, lerp(840, 540, fall), 440 - Math.sin(fall * Math.PI) * 60 + fall * 190, lerp(1.3, .8, fall), .3 - fall * .3);
  else { note(c, 540, 632 + Math.sin(t * 5) * 2, .8, -.04); if (t < 6.4) for (let i = 0; i < 8; i++) { const k = A(5.5, 6.3), a = i / 8 * 6.28; sparkle(c, 540 + Math.cos(a) * (130 + 120 * k), 632 + Math.sin(a) * (60 + 90 * k), 16 * (1 - k), 1 - k, COR); } }
  // дорога жизни: 5 → 15 → 35 лет, записка с ним
  stroke(c, wavy(130, 900, 1090, 6, 240), A(6.1, 6.9), { w: 7 });
  [['5 лет', 190, 6.4], ['15', 500, 6.75], ['35 лет', 810, 7.1]].forEach(([s, x, a], i) => { if (t < a) return; at(c, x, 1088, popK(a), cc => { if (!DRY) { cc.fillStyle = YEL; cc.beginPath(); cc.arc(0, 0, 20, 0, 7); cc.fill(); } stroke(cc, ellipsePath(0, 0, 20, 20, 1.03, 0, i), 1, { w: 5, hand: false }); });
    write(c, s, x, 1160, A(a, a + .3), { font: 'note', size: 42, hand: false }); note(c, x, 1010, .62 * popK(a + .08).s, (i - 1) * .06, popK(a + .08).a); });
}
sfx(4.75, 'whoosh'); sfx(5.5, 'stamp'); sfx(5.55, 'pencil', .5); sfx(6.4, 'pop'); sfx(6.75, 'pop'); sfx(7.1, 'pop');

// ===== 3. Вы имеете в виду ↔ ребёнок слышит =====
function S3(c) {
  const t = T;
  write(c, 'вы имеете в виду:', 610, 300, A(8.0, 8.8), { size: 64, col: VIO });
  drawMom(c, 200, 410, .74, { p: A(8.0, 8.7), look: [.6, .1] });
  bubble(c, 610, 460, 600, 200, 275, 590, 9.0, cc => { write(cc, 'сейчас не собираемся', 0, -16, A(9.02, 9.9), { size: 62 }); write(cc, 'покупать', 0, 54, A(9.95, 10.5), { size: 62 }); });
  check(c, 860, 600, 1, A(10.35, 10.7));
  stroke(c, wavy(330, 910, 690, 5, 90), A(10.6, 10.95), { w: 5, col: GOLD });
  write(c, 'ребёнок слышит:', 610, 800, A(10.8, 11.7), { size: 70, col: RED });
  const sad = seg(t, 12, 15); boy(c, 200, 900 + sad * 10, .92 - sad * .06, { p: A(10.8, 11.4), mood: t > 12 ? 'sad' : 'neutral', look: [.5, t > 12 ? .5 : -.4] });
  if (t > 12.3) { // тучка тяжелеет
    const k = popK(12.3).s; c.save(); c.translate(200 + Math.sin(t * 2) * 6, 775); c.scale(k, k * (.85 + sad * .2)); const CL = 'M -90 20 C -120 -20 -70 -50 -50 -34 C -40 -76 30 -76 40 -40 C 80 -56 116 -10 86 20 Z'; fill(c, CL, 1, { col: '#8f8aa3', gap: 9, hand: false }); stroke(c, CL, 1, { w: 5, hand: false }); c.restore();
    if (!DRY) for (let i = 0; i < 4; i++) { const q = (t * 1.5 + i * .27) % 1; c.save(); c.globalAlpha *= 1 - q; c.strokeStyle = BLU; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(140 + i * 40, 805 + q * 60); c.lineTo(136 + i * 40, 822 + q * 60); c.stroke(); c.restore(); } }
  [['«мы бедные»', 12.0, 78], ['«хотеть — плохо»', 12.8, 70], ['«денег всегда не хватает»', 13.75, 54]].forEach(([s, a, sz], i) => card(c, 625, 900 + i * 118, 570, 104, (i % 2 ? .015 : -.02), A(a - .08, a + .25), cc => write(cc, s, 0, 20, A(a, a + .5), { size: sz, col: RED, hand: false }), { bg: '#FFE7E4' }));
}
sfx(8.0, 'pop'); sfx(9.0, 'pop'); sfx(10.35, 'tick'); sfx(10.8, 'pop', .7); sfx(11.95, 'stamp', .8); sfx(12.3, 'dun', .5); sfx(12.75, 'stamp', .8); sfx(13.7, 'stamp', .8);

// ===== 4. Вырос: не назвать цену, дырявая копилка =====
function S4(c) {
  const t = T;
  write(c, 'он вырастет…', 540, 290, A(15.3, 16.2), { size: 78, col: VIO });
  boy(c, 160, 560, .62, { p: A(15.35, 15.8), mood: 'sad', look: [.6, 0] });
  arrow(c, 'M 240 620 Q 300 560 360 600', A(15.8, 16.2), { w: 7, col: GOLD });
  drawDad(c, 480, 460, .95, { p: A(15.95, 16.6), mood: t > 17.2 ? 'scared' : 'neutral', look: t > 17.2 ? [-.6, .6] : [.5, 0], glasses: true, col: BLU });
  bubble(c, 760, 430, 300, 130, 575, 535, 16.9, cc => write(cc, 'ну… эм…', 0, 18, 1, { size: 58, hand: false }));
  // ценник ???
  if (t > 17.45) { c.save(); c.translate(760, 640); c.rotate(.06 * Math.sin(t * 5)); const k = popK(17.45); c.scale(k.s, k.s); const G = 'M -130 0 L -84 -56 L 130 -56 L 130 56 L -84 56 Z'; if (!DRY) { c.fillStyle = '#FFF1BF'; c.fill(new Path2D(G)); } stroke(c, G, 1, { w: 5.5, hand: false }); stroke(c, ellipsePath(-86, 0, 10, 10, 1, 0, 1), 1, { w: 4, hand: false }); write(c, 'цена ???', 24, 18, A(17.5, 17.95), { size: 60, col: RED, hand: false }); c.restore(); }
  // копилка с дыркой: монеты сыплются внутрь и вываливаются
  piggy(c, 480, 1010, 1.25, A(18.55, 19.2), { sad: t > 19.3, hole: t > 19.2 });
  if (t > 19.35) { const rate = t > 20.1 ? 1.5 : 1.1; for (let i = 0; i < 7; i++) { const q = ((t - 19.35) * rate - i * .22); if (q < 0) continue; const u = q % 1.54; if (u < .8) { const k = u / .8; coin(c, 470 + (i % 3 - 1) * 14, lerp(800, 895, k * k), 26); } else { const k = (u - .8) / .74; coin(c, 460 + (i % 2 ? -1 : 1) * k * 150, 1095 + k * k * 95, 26, 1 - k * k); } } }
  write(c, 'не накопить', 780, 930, A(18.9, 19.6), { size: 62, col: RED, rot: -.04 });
  if (t > 20.36) arrow(c, 'M 190 1130 L 190 880', A(20.3, 20.7), { col: GRN, w: 9 }); write(c, 'зарплата', 190, 860, A(20.6, 21.0), { font: 'note', size: 40, col: GRN, hand: false });
}
sfx(15.35, 'pop', .7); sfx(15.95, 'grow', .7); sfx(16.9, 'boing', .5); sfx(17.45, 'pop'); sfx(18.55, 'pop'); sfx(19.2, 'crisp', .5); for (let i = 0; i < 6; i++) sfx(19.6 + i * .24, 'click', .5); sfx(20.3, 'grow', .6);

// ===== 5. Книга Брэда Клонца: денежные сценарии =====
function S5(c) {
  const t = T;
  if (IMG.book) photo(c, IMG.book, 300, 520, 330, 381, -.045 + Math.sin(t * .9) * .006, A(21.2, 21.75), { border: 14, tape: true });
  write(c, 'Брэд Клонц', 720, 380, A(21.95, 22.6), { size: 82, col: VIO });
  write(c, 'финансовый психолог', 720, 440, A(22.6, 23.2), { font: 'note', size: 36 });
  write(c, 'ДЕНЕЖНЫЕ', 720, 580, A(23.6, 24.15), { size: 92, col: COR }); write(c, 'СЦЕНАРИИ', 720, 670, A(24.15, 24.75), { size: 92, col: COR });
  hilite(c, 540, 900, 688, 40, A(24.7, 24.95));
  // детство: сценарий пишется
  if (t > 24.9) { boy(c, 170, 890, .72, { p: A(24.95, 25.4), mood: 'cautious', look: [.7, .3] });
    card(c, 370, 920, 230, 250, .04, A(25.1, 25.45), (cc) => { write(cc, 'сценарий', 0, -68, A(25.2, 25.55), { size: 44, col: VIO, hand: false }); ['мы бедные', 'хотеть плохо'].forEach((s, i) => write(cc, s, 0, -8 + i * 50, A(25.5 + i * .25, 25.8 + i * .25), { font: 'note', size: 32, hand: false })); stroke(cc, scribble(-70, 70, 90, 5, 14), A(26, 26.2), { w: 3, hand: false }); });
    write(c, 'детство', 250, 1140, A(25.4, 25.9), { font: 'note', size: 42 }); }
  // а потом годами живём по ним — ходит по кругу
  if (t > 26.15) { dotted(c, ellipsePath(720, 1090, 190, 70, 1, -2.6, 2), A(26.2, 27.0), { col: VIO2, w: 6 });
    const a = -2.6 + (t - 26.2) * 2.1; drawDad(c, 720 + Math.cos(a) * 190, 945 + Math.sin(a) * 70, .4, { p: A(26.3, 26.6), mood: 'tired', glasses: true, rot: Math.sin(t * 9) * .06 });
    write(c, 'живём годами', 720, 795, A(26.55, 27.0), { size: 60, col: VIO }); write(c, 'и не замечаем', 720, 845, A(27.9, 28.4), { font: 'note', size: 34, col: RED }); }
}
sfx(21.2, 'tape'); sfx(21.95, 'pencil', .4); sfx(23.6, 'magic', .7); sfx(24.95, 'pop', .7); sfx(25.1, 'paper'); sfx(26.2, 'whoosh', .5); for (let i = 0; i < 5; i++) sfx(26.6 + i * .36, 'click', .35);

// ===== 6. Две фразы лучше =====
function S6(c) {
  const t = T;
  write(c, 'СКАЖИТЕ ТАК:', 540, 300, A(29.1, 30.0), { size: 100, col: VIO });
  hilite(c, 270, 810, 318, 42, A(30.0, 30.3));
  write(c, '«у нас нет денег»', 540, 420, A(28.75, 29.3), { size: 60, col: '#8d8796' });
  stroke(c, 'M 330 408 L 750 398', A(30.2, 30.5), { col: RED, w: 9 });
  const L = [[30.95, 600, 'Мы на это', 'не планировали', 31.24, 31.74], [32.45, 850, 'Давай подумаем,', 'как на это накопить', 32.8, 33.76]];
  L.forEach(([a, y, s1, s2, a1, a2], i) => { card(c, 540, y, 780, 215, i ? .015 : -.015, A(a, a + .35), cc => { tape(cc, 0, -106, 170, i ? .05 : -.05); write(cc, '«' + s1, 0, -18, A(a1, a1 + .5), { size: 74 }); write(cc, s2 + '»', 0, 62, A(a2, a2 + .65), { size: 74, col: i ? COR : VIO }); }, { bg: i ? '#FFF0F6' : '#FFF6D8' }); });
  check(c, 890, 520, 1.1, A(32.1, 32.45)); check(c, 890, 770, 1.1, A(34.3, 34.6));
  drawMom(c, 300, 1050, .5, { p: A(30.7, 31.2), look: [.6, .1] }); boy(c, 420, 1080, .5, { p: A(30.9, 31.4), mood: 'happy', look: t > 33.7 ? [.7, .1] : [-.5, -.4] });
  heart(c, 362, 1000, 20 + 3 * Math.sin(t * 6), A(32.0, 32.4), { fillCol: COR, hand: false });
  jar(c, 740, 1120, .75, A(33.5, 33.95), seg(t, 33.95, 34.75));
}
sfx(28.75, 'pencil', .4); sfx(30.2, 'scratch'); sfx(30.95, 'paper'); sfx(32.1, 'tick'); sfx(32.45, 'paper'); sfx(33.5, 'pop'); for (let i = 0; i < 4; i++) sfx(34 + i * .18, 'click', .6); sfx(34.3, 'tick');

// ===== 7 (лист 2). История: герой мечтает о велосипеде =====
function S7(c) {
  const t = T;
  write(c, 'ещё сильнее —', 540, 290, A(35.4, 35.95), { size: 64 });
  write(c, 'ИСТОРИЯ', 540, 420, A(35.95, 36.7), { size: 160, col: VIO }); hilite(c, 270, 810, 440, 52, A(36.7, 36.95));
  if (t > 36.5) for (let i = 0; i < 9; i++) sparkle(c, 540 + Math.cos(i * .9 + t * .6) * 400, 400 + Math.sin(i * 1.7 + t * .8) * 130, 12 + 6 * Math.sin(t * 5 + i), .8, i % 2 ? YEL : PINK);
  boy(c, 270, 870, 1.15, { p: A(36.6, 37.2), mood: 'happy', look: [.7, -.5] });
  write(c, HERO.name, 270, 1200, A(37.1, 37.5), { size: 58, col: COR });
  thought(c, 680, 760, 440, 330, A(37.4, 37.95), { tail: [360, 850], draw: cc => { bike(cc, 0, 90 + Math.sin(t * 3) * 4, 1.0, A(37.7, 38.4), t * 3); } });
  heart(c, 850, 610, 26 + 3 * Math.sin(t * 6), A(38.3, 38.6), { fillCol: COR, hand: false });
}
sfx(35.95, 'magic'); sfx(36.5, 'sparkle'); sfx(36.6, 'pop'); sfx(37.4, 'pop'); sfx(38.3, 'chime', .7);

// ===== 8. Печёт пирожки, продаёт соседям =====
function S8(c) {
  const t = T;
  write(c, 'печёт пирожки', 540, 300, A(39.35, 40.1), { size: 90, col: VIO });
  boy(c, 210, 640, .95, { p: A(39.2, 39.6), mood: 'happy', look: [.6, .4] });
  // колпак поварёнка
  if (t > 39.5) at(c, 210, 576, popK(39.5), cc => { const H = 'M -44 0 L -48 -40 C -84 -60 -62 -104 -28 -92 C -14 -120 26 -118 32 -92 C 68 -100 80 -58 48 -40 L 46 0 Z'; if (!DRY) { cc.fillStyle = '#fff'; cc.fill(new Path2D(H)); } stroke(cc, H, 1, { w: 5, hand: false }); });
  if (!DRY && t > 39.2) { c.fillStyle = '#FFE3EE'; c.fillRect(100, 800, 530, 140 * A(39.2, 39.4)); }
  stroke(c, 'M 90 800 L 640 796 M 100 800 L 100 940 Q 133 965 166 940 Q 199 965 232 940 Q 265 965 298 940 Q 331 965 364 940 Q 397 965 430 940 Q 463 965 496 940 Q 529 965 562 940 Q 595 965 630 940 L 630 800', A(39.4, 39.9), { w: 8, col: '#8a5a2b' });
  [[350, 772], [500, 772], [425, 715]].forEach(([x, y], i) => pie(c, x, y, .95, A(39.85 + i * .2, 40.2 + i * .2)));
  if (t > 40.3 && !DRY) for (let i = 0; i < 3; i++) { const q = (t * .7 + i * .33) % 1; c.save(); c.globalAlpha *= .5 * (1 - q); c.strokeStyle = '#8d8796'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(360 + i * 65, 660 - q * 60); c.bezierCurveTo(345 + i * 65, 640 - q * 60, 375 + i * 65, 620 - q * 60, 360 + i * 65, 600 - q * 60); c.stroke(); c.restore(); }
  // соседи
  drawMom(c, 740, 660, .82, { p: A(40.6, 41.0), hair: '#c9c4d2', col: '#8FC7A4', look: [-.6, .1] });
  drawDad(c, 890, 650, .8, { p: A(40.85, 41.25), mood: 'happy', col: '#F2A93B', look: [-.6, .1] });
  write(c, 'соседи', 810, 1010, A(41.35, 41.75), { font: 'note', size: 46, col: COR });
  // монеты летят к герою, пирожки — соседям
  [41.1, 41.4, 41.7].forEach((a, i) => { const k = A(a, a + .55); if (k > 0) coin(c, lerp(720, 250 + i * 60, ease(k)), lerp(760, 1090, k) - Math.sin(k * Math.PI) * 120, 34); });
  if (t > 40.9 && t < 41.9) { const k = ease(A(40.9, 41.5)); pie(c, lerp(500, 700, k), 740 - Math.sin(k * Math.PI) * 90, .7, 1); }
  write(c, 'заработал!', 330, 1200, A(41.75, 42.1), { size: 54, col: GRN, hand: false });
}
sfx(39.2, 'pop', .7); sfx(39.5, 'boing', .5); sfx(39.9, 'pop'); sfx(40.1, 'pop'); sfx(40.3, 'pop'); sfx(40.6, 'pop', .7); [41.1, 41.4, 41.7].forEach(a => sfx(a + .4, 'click', .9)); sfx(41.8, 'chime', .6);

// ===== 9. Две банки → через месяц велосипед =====
function S9(c) {
  const t = T;
  const f = 1 - A(45.25, 45.6);
  if (f > 0) { c.save(); c.globalAlpha *= f;
    write(c, 'часть — на мечту', 300, 340, A(42.45, 43.2), { size: 56, col: VIO }); jar(c, 300, 600, 1.3, A(42.4, 42.85), seg(t, 42.9, 43.8));
    if (t > 42.8 && t < 43.9) for (let i = 0; i < 4; i++) { const q = seg(t, 42.8 + i * .22, 43.1 + i * .22); if (q > 0 && q < 1) coin(c, 290 + (i % 2) * 30, lerp(370, 640, q * q), 32); }
    write(c, 'часть — другу', 750, 340, A(43.86, 44.4), { size: 56, col: COR }); gift(c, 750, 600, 1.35, A(44.0, 44.6));
    boy(c, 520, 880, .8, { p: A(42.7, 43.1), mood: 'happy', look: t > 43.9 ? [.6, -.5] : [-.6, -.5] });
    boy(c, 780, 880, .8, { p: A(44.4, 44.8), mood: 'happy', look: [-.5, -.4], seed: 6 }); kidExtras(c, 780, 880, .8, { girl: true, p: A(44.6, 44.85) }); heart(c, 650, 840, 26, A(44.9, 45.15), { fillCol: COR, hand: false });
    c.restore(); }
  if (t > 45.3) {
    write(c, 'через месяц', 540, 330, A(45.4, 45.95), { size: 80, col: VIO });
    for (let i = 0; i < 15; i++) { const a = 45.42 + i * .035; if (t < a) continue; const k = popK(a, .2); coin(c, 190 + (i % 8) * 100 + (i > 7 ? 50 : 0), 410 + (i > 7 ? 62 : 0), 20 * k.s, k.a); }
    const go = eo(A(45.95, 46.75)), bx = lerp(-160, 520, go), bob = Math.sin(t * 9) * 5; const sp = go * 9 + t * 2;
    if (t > 45.95) { c.save(); c.translate(bx, 1010 + bob); boy(c, -36, -372, 1.28, { mood: 'happy', look: [.5, 0], rot: .03 }); bike(c, 0, 90, 1.75, 1, sp); c.restore();
      if (!DRY) { c.save(); c.strokeStyle = VIO2; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 4; i++) { const q = (t * 2.4 + i * .25) % 1; c.globalAlpha = .7 * (1 - q); c.beginPath(); c.moveTo(bx - 330 - q * 60, 760 + i * 80); c.lineTo(bx - 260 - q * 40, 760 + i * 80); c.stroke(); } c.restore(); } }
    stroke(c, wavy(90, 900, 1115, 4, 160), A(45.7, 46.2), { w: 7, col: GRN });
    if (t > 46.5) for (let i = 0; i < 10; i++) sparkle(c, 540 + Math.cos(i * .63 * 1 + t) * 360, 760 + Math.sin(i * 1.26 + t) * 260, 14 + 6 * Math.sin(t * 6 + i), .9, i % 2 ? YEL : COR);
  }
}
sfx(42.4, 'pop', .7); for (let i = 0; i < 4; i++) sfx(43.05 + i * .22, 'click', .8); sfx(44.0, 'pop'); sfx(44.9, 'sparkle'); sfx(45.4, 'tick'); sfx(45.95, 'whoosh'); sfx(46.6, 'magic');

// ===== 10. Призыв и 11. Подпишитесь =====
// страница сказки как на сайте: картинка + текст с буквицей (img/page.html → page.jpg; просьба Томирис). Книга вырастает, обложка открывается, потом закрывается
function S10(c) {
  const t = T, k = ease(A(50.85, 51.25)) * (1 - ease(A(53.3, 53.7))), op = ease(A(51.05, 51.5)) * (1 - ease(A(53.05, 53.4)));
  if (DRY && t > 50.95 && t < 53.5) return; // рука не рисует, пока книга открыта
  ctaEnding(c, CTA0, { word: 'ИСТОРИЯ', gender: 'girl', cover: 'prin', slow: .45 });
  if (k > 0 && IMG.page && !DRY) {
    c.save(); c.globalAlpha *= .88 * k; const vg = c.createLinearGradient(0, 130, 0, 1420), P = 'rgba(241,234,221,'; vg.addColorStop(0, P + '0)'); vg.addColorStop(.13, P + '1)'); vg.addColorStop(.88, P + '1)'); vg.addColorStop(1, P + '0)'); c.fillStyle = vg; c.fillRect(-300, 130, 1700, 1290); c.restore(); // приглушаем надписи позади
    const w = lerp(356, 550, k), h = lerp(368, 789, k);
    c.save(); c.translate(lerp(306, 318, k), lerp(874, 850, k)); c.rotate(-.06 + .035 * k + Math.sin(t * 1.6) * .006 * k);
    shadowRect(c, -w / 2, -h / 2, w + 14, h + 10, 18, 26, .4 * k);
    c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-w / 2 - 14 * k, -h / 2 - 12 * k, w + 30 * k, h + 26 * k, 14); c.fill(); // задняя обложка
    c.fillStyle = '#efe8da'; c.fillRect(-w / 2, -h / 2, w + 9 * k, h + 7 * k); c.strokeStyle = '#c8bca5'; c.lineWidth = 1.5; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(w / 2 + i * 2.4 * k, -h / 2); c.lineTo(w / 2 + i * 2.4 * k, h / 2 + 5); c.stroke(); }
    c.drawImage(IMG.page, -w / 2, -h / 2, w, h);
    const g = c.createLinearGradient(-w / 2, 0, -w / 2 + 60, 0); g.addColorStop(0, 'rgba(40,20,10,.35)'); g.addColorStop(1, 'rgba(40,20,10,0)'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, 60, h);
    const sx = Math.cos(op * Math.PI / 2); // передняя обложка поворачивается у корешка
    if (sx > .02) { c.save(); c.translate(-w / 2 - 14 * k, 0); c.transform(sx, -.12 * op * sx, 0, 1, 0, 0); c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(0, -h / 2 - 12 * k, w + 30 * k, h + 26 * k, 12); c.fill(); const q = w - 32; c.drawImage(IMG.prin, 16 + 15 * k, -q / 2, q, q); c.fillStyle = `rgba(0,0,0,${.35 * op})`; c.fillRect(0, -h / 2 - 12 * k, w + 30 * k, h + 26 * k); c.restore(); }
    for (let i = 0; i < 14; i++) sparkle(c, Math.cos(i * .45 + t * .5) * w * .56, Math.sin(i * .9 + t * .6) * h * .53, (14 + 7 * Math.sin(t * 6 + i)) * k, .95, i % 2 ? YEL : PINK);
    c.restore();
    // рядом — девочка показывает свою книгу подруге (картинка Томирис)
    const ph = A(51.45, 51.85), fo = 1 - A(53.2, 53.5), im = IMG.kinder;
    if (ph > 0 && fo > 0) { c.save(); c.globalAlpha *= fo; c.translate(768 + (1 - fo) * 300, 850); c.scale(1 + .03 * A(51.8, 53.2), 1 + .03 * A(51.8, 53.2)); const pw = 340; photo(c, im, 0, 0, pw, pw * im.height / im.width, .045 + Math.sin(t * 1.8) * .008, ph, { border: 14, tape: true }); c.restore(); }
  }
}
sfx(50.85, 'magic'); sfx(51.05, 'flip'); sfx(51.6, 'sparkle'); sfx(51.45, 'tape'); sfx(53.05, 'flip', .8);
ctaSfx(CTA0, { slow: .45 });
function S11(c) { followEnding(c, FIN0, { logo: IMG.logo, share: 'перешлите подруге' }); }
followSfx(FIN0);

const SCN = [[1, 0, S1, 0], [1, 1700, S2, 4.45], [1, 3400, S3, 7.8], [1, 5100, S4, 15.05], [1, 6800, S5, 21.05], [1, 8500, S6, 28.4], [2, 0, S7, 34.7], [2, 1700, S8, 38.95], [2, 3400, S9, 42.05], [2, 5100, S10, 47.2], [2, 6800, S11, 55.0]]
  .map(([sheet, oy, fn, t0]) => ({ sheet, ox: 0, oy, t0, fn }));
// длинная дорожка голоса: в конце серая галочка, загорается на последнем слове (просьба Томирис 23.12.2026)
const TRACK = { hints: [[vt(1.5), vt(7.0), 'досмотрите — и галочка загорится'], [vt(23.7), vt(28.3), 'дальше: 2 фразы, которые работают лучше'], [vt(31.2), vt(34.6), 'дальше: приём ещё сильнее']], done: 'досмотрели — теперь вы знаете!' };
sfx(VEND[0] - .05, 'chime', 1.3); sfx(VEND[0] + .05, 'magic', 1.2); sfx(VEND[0] + .3, 'sparkle', 1.2);
const PUNCH = [[vt(7.12), 'НА ВСЮ ЖИЗНЬ', { x: 520, y: 640, size: 124, col: RED, dur: .7 }], [vt(46.85), 'САМ!', { x: 760, y: 560, size: 190, col: COR, dur: .55 }]];
const MUSIC = [[0, 'mystery'], [vt(15.2), 'pluck'], [vt(28.6), 'play'], [vt(35.0), 'cel'], [vt(47.4), 'up'], [DURV - 4.4, 'end']];
const COVER = { t: vt(4.3), title: ['«У нас нет', 'денег»'], sub: 'а ребёнок слышит другое', crop: [90, 640, 860, 860] };
