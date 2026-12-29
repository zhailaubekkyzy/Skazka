// «НАЗВАНИЕ» — 10 страниц под живой голос Томирис. Стиль, герои, предметы — ../standart/stil.js (здесь новых цветов и шрифтов не заводить)
// Книжка-сказка: на ней сам ребёнок и его игрушка (правило «сказка про самого ребёнка»)
const TOY = (c, x, y, s, t, o) => hog(c, x, y, s, t, Object.assign({ toy: true }, o));
const BOOK = (c, t) => ({ title: ['Имя и', 'его игрушка'], col: '#34408f', art() { boy(c, -30, 32, .5, t, { noBody: true, smile: true }); TOY(c, 28, 40, .6, t); } });

function P1(c, t, p) { grid(c); room(c, FLOOR.day); boy(c, 200, 526, .88, t, { smile: true }); TOY(c, 100, 610, .6, t); }
const P10 = (c, t, p) => ctaScene(c, t, p, () => TOY(c, 34, 60, .4, t));
const PAGES = [
  [P1, 'Первая страница.'], [P10, 'Напишите «ИСТОРИЯ», и я пришлю промокод на сказку, где герой — ваш ребёнок.'],
].map(([scene, ...text], i) => ({ n: i + 1, scene, text, st: ST }));
let DURV = 0, MUSIC = [], SFX = [];
function cuesOf() { // звуки и музыка: названия — в ../safiya/scenes.js
  const P = PAGES, A = (i, re, n) => at(P[i - 1], re, n), S = (t, n, g = 1) => SFX.push([+t.toFixed(2), n, g]), Z = P.length;
  MUSIC = [[0, 'pluck', .8], [DURV - 2.4, 'end']]; P.slice(1).forEach(p => S(p.t0 - FLIP, 'crisp', .9)); S(A(Z, /ИСТОРИЯ/).a - .25, 'type', .6); S(A(Z, /ИСТОРИЯ/).b + .15, 'pop', .8); SFX.sort((a, b) => a[0] - b[0]);
}
// обложка: вопрос маме в 2–3 строки, жёлтый маркер на одной строке, сцена с героем и игрушкой, секунда с улыбкой Томирис
const COVER = { title: ['Вопрос', 'маме?'], mark: [1], face: 1, draw(c) { room(c, FLOOR.day); boy(c, 300, 508, 1, 20, { sad: true }); TOY(c, 180, 600, .75, 20); } };
