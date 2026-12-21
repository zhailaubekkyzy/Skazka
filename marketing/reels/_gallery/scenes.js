// ===== Витрина движка: все герои, предметы и блоки. Проверка: node _engine/shots.js _gallery 3 8 13 18 23 31 =====
const ASSETS = [['cov', '../_engine/img/bb-cover-g.jpg']];
const DURV = 34, DUR = DURV, WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);
const FLIP0 = 999, FLIP1 = 999; const CAM_SHEET2_START = { x: 540, y: 790, z: 1, r: 0, sheet: 2 };
const WORDS = [[0.2, .5, 'Герои'], [.6, .9, 'в'], [1, 1.3, 'одном'], [1.4, 2, 'стиле']];
const SUBT_V = [[0, 2.6, 'Герои в одном *стиле*'], [5, 7.5, 'Предметы и метафоры'], [10, 13, 'Было и стало, чек-лист'], [15, 17.5, 'Шкала и сравнение'], [20, 22.5, 'Цитата учёного']];
const PUNCH = [[2.8, 'ЗАПОМНИ!', { y: 300 }]];
const CAM = (() => { const K = [
  { t: 0, x: 540, y: 790, z: 1, sheet: 1 }, { t: 4.4, x: 540, y: 790, z: 1 }, { t: 5, x: 540, y: 2490, z: 1, dip: .2 }, { t: 9.4, x: 540, y: 2490, z: 1 },
  { t: 10, x: 540, y: 4190, z: 1, dip: .2 }, { t: 14.4, x: 540, y: 4190, z: 1 }, { t: 15, x: 540, y: 5890, z: 1, dip: .2 }, { t: 19.4, x: 540, y: 5890, z: 1 },
  { t: 20, x: 540, y: 7590, z: 1, dip: .2 }, { t: 24.4, x: 540, y: 7590, z: 1 }, { t: 25, x: 540, y: 9290, z: 1, dip: .2 }, { t: DURV, x: 540, y: 9290, z: 1 },
]; let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K; })();
const SFX = []; const sfx = (t, type, v = 1) => SFX.push([t, type, v]);
const LINKS = [];
function G1(c) {
  write(c, 'Герои', 540, 170, A(0, .6), { size: 90 });
  drawDad(c, 200, 420, .9, { p: A(.2, 1.5), mood: 'happy', glasses: true });
  drawMom(c, 430, 440, .85, { p: A(.4, 1.5), mood: 'neutral' });
  backpackBehind(c, 660, 560, .8, A(.6, 1.2)); drawKid(c, 660, 560, .8, { p: A(.6, 1.6), pose: 'stand', mood: 'happy' }); kidExtras(c, 660, 560, .8, { p: A(1.4, 1.8), backpack: true });
  drawKid(c, 870, 560, .8, { p: A(.8, 1.8), pose: 'stand', mood: 'neutral' }); kidExtras(c, 870, 560, .8, { p: A(1.6, 2), girl: true });
  drawBaby(c, 190, 1050, .9, { p: A(1, 2), mood: 'happy', pacifier: true }); drawBaby(c, 420, 1050, .9, { p: A(1, 2), mood: 'cry' });
  drawNest(c, 660, 1130, .8, A(1.2, 2)); drawBird(c, 660, 1040, .8, { p: A(1.4, 2.2), flap: true });
  drawHedgehog(c, 880, 1150, .7, { p: A(1.2, 1.7), peek: A(1.8, 2.6) });
  drawBubuka(c, 300, 1400, .7, { p: A(1.5, 2.5), mood: 'happy' });
}
function G2(c) {
  drawSun(c, 220, 300, 110, A(5, 6.5)); drawPhone(c, 520, 320, .9, A(5.2, 6.5), { glow: true, notif: 6.6, notifN: '9' });
  drawTV(c, 820, 330, .8, A(5.4, 6.8), { screen: (cc) => { drawBubuka(cc, 0, 10, .4, { mood: 'happy' }); } });
  drawNotebook(c, 260, 860, .9, A(5.6, 8), { title: 'Дневник', lines: ['Сегодня я', 'не боялся!'] });
  drawCrystal(c, 760, 820, 1, A(6, 7.4));
  drawBridge(c, 120, 900, 1260, A(6.5, 8.5));
  drawBunny(c, 150, 1230, .8, { p: A(7.2, 8), mood: 'happy' });
  thought(c, 760, 1180, 260, 170, A(7, 7.8), { tail: [640, 1300], draw: cc => star(cc, 0, 0, 40, 1, { hand: false }) });
}
function G3(c) {
  beforeAfter(c, 540, 500, 10.2, { before: 'Плачет\nперед сном', after: 'Засыпает\nс улыбкой', bDraw: (cc, w, h, t0) => drawKid(cc, 0, 20, .9, { pose: 'head', mood: 'sad', p: A(t0, t0 + .8) }), aDraw: (cc, w, h, t0) => drawKid(cc, 0, 20, .9, { pose: 'head', mood: 'happy', p: A(t0, t0 + .8) }) });
  checklist(c, 180, 1000, ['Имя героя', 'Что тревожит', 'Стиль картинок'], 11.5, .8);
}
function G4(c) {
  scaleBar(c, 160, 450, 760, 15.2, .15, .85, { l: 'страшно', r: 'спокойно', label: 'после 7 вечеров' });
  compareBars(c, 200, 1250, 420, [['обычная\nсказка', .35, '#c9c2de', '35%'], ['про него', .9, VIO2, '90%']], 16, { bw: 220, gap: 120 });
}
function G5(c) {
  quoteCard(c, 520, 600, 820, 20.2, { quote: 'Ребёнок лучше справляется со страхом, когда видит себя героем истории.', author: 'Майкл Уайт', role: 'нарративная терапия' });
  callout(c, 300, 1150, 520, 1000, 'вот здесь!', 22.5);
}
function G6(c) { ctaEnding(c, 25.2, { word: 'ИСТОРИЯ', gender: 'girl', slow: .5 }); }
const SCN = [G1, G2, G3, G4, G5, G6].map((fn, i) => ({ sheet: 1, ox: 0, oy: i * 1700, t0: [0, 5, 10, 15, 20, 25][i] - .5, fn }));
ctaSfx(25.2, { slow: .5 });
const COVER = { t: 3.3, title: ['Герои', 'в одном стиле'], sub: 'витрина движка рилсов', crop: [60, 300, 960, 960] };
