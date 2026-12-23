// ===== Шаблон рилса. Скопируйте папку _template в NN-короткое-имя и замените сцены. =====
// Время везде — по голосу (секунды от начала записи). Сцены пишутся сразу в этом времени, поэтому WARP — прямая линия.
// Готовые детали: engine.js (stroke, fill, write, arrow, dotted, star, heart, sparkle, photo, card, tape, hilite, tenge…),
// chars.js (drawKid, drawMom, drawBubuka, drawMonster), chars2.js (drawDad, drawBaby, kidExtras — девочка/рюкзак, drawBird, drawNest,
// drawHedgehog, drawBunny, drawSun, drawPhone, drawTV, drawNotebook, drawBridge, drawCrystal, thought), blocks.js (ctaEnding — концовка с ценником,
// beforeAfter, checklist, scaleBar, compareBars, quoteCard, callout). Все сразу видно в ../_gallery (витрина).
// Полный пример рилса — ../01-tam-nikogo-net/scenes.js. Время слов голоса (WORDS) лежит в words.js — его пишет voice.py.

// Ребёнок-пример в рассказе про сайт (анкета, книга, концовка): имя каждый раз НОВОЕ (список занятых — docs/reels-learnings.md),
// пол примера = пол картинок: girl → девочка, обложки и страницы *-g.jpg; boy → мальчик, *-b.jpg. Цены и скидку не показывать — только «пришлю код».
brandTheme();   // фирменные цвета логотипа для повторяющихся элементов (с рилса №6)
const HERO = { name: 'Айлин', gender: 'girl' };

// Картинки рилса: [ключ для IMG, путь от папки рилса]. Рука с карандашом грузится сама.
const ASSETS = [['cov', '../_engine/img/bb-cover-g.jpg']];

const DURV = 20.0;                 // длина ролика = длина голоса + 3–4 с на финальную надпись
const DUR = DURV;                  // время сцен = время голоса
const WARP = [[0, 0], [DURV, DUR]];
const interpL = (x, P, a, b) => { if (x <= P[0][a]) return P[0][b]; for (let i = 1; i < P.length; i++) if (x <= P[i][a]) { const p = P[i - 1], q = P[i]; return p[b] + (q[b] - p[b]) * (x - p[a]) / (q[a] - p[a]); } return P[P.length - 1][b]; };
const wt = v => interpL(v, WARP, 0, 1), vt = w => interpL(w, WARP, 1, 0);

// Перелистывание с листа 1 на лист 2 (если не нужно — поставьте оба числа 999)
const FLIP0 = 999, FLIP1 = 999;
const CAM_SHEET2_START = { x: 540, y: 790, z: 1, r: 0, sheet: 2 };

// ---------- субтитры по словам голоса (out/words.json): [начало, текст]; null — пауза без субтитра ----------
const SUBT_V = (() => {
  const L = [
    [0.0, 'Первая фраза'], [2.0, 'вторая *важная* фраза'], [4.5, null],
    [5.0, 'Напишите в комментариях'], [6.2, '*СЛОВО* —'], [7.0, 'и я пришлю код.'], [9.0, null],
  ];
  const out = []; for (let i = 0; i < L.length; i++) if (L[i][1]) out.push([L[i][0], L[i + 1] ? L[i + 1][0] - .02 : DURV, L[i][1]]);
  return out;
})();

// ---------- камера: где центр кадра (мировые координаты), зум, лист ----------
// Каждая сцена — блок 1080×1700 на листе; центр блока с ox,oy — (ox+540, oy+790). dip — «отъезд» при переезде.
const CAM = (() => {
  const K = [
    { t: 0, x: 540, y: 790, z: 1.15, sheet: 1 }, { t: 4.4, x: 540, y: 790, z: 1.05 },
    { t: 5.2, x: 540, y: 2490, z: 1, dip: .3 }, { t: DURV, x: 540, y: 2490, z: 1.04, e: sine },
  ];
  let sh = 1; K.forEach(k => { if (k.sheet) sh = k.sheet; else k.sheet = sh; }); return K;
})();

// ---------- звуки: sfx(время, тип) — типы см. в _engine/audio.py ----------
const SFX = [];
const sfx = (t, type, v = 1) => SFX.push([t, type, v]);

// ---------- пунктир-переход между сценами ----------
const LINKS = [
  { sheet: 1, t0: 4.5, fn: c => dotted(c, 'M 540 1180 C 620 1350 460 1560 540 1880', A(4.5, 5.2), { col: VIO2, w: 6, head: true }) },
];

// ---------- сцены: внутри функции координаты блока 0..1080 × 0..1700, T — текущее время ----------
function S1(c) {
  write(c, 'ЗАГОЛОВОК', 540, 420, A(0.2, 1.4), { size: 120, col: INK });
  drawBubuka(c, 540, 900, 1.6, { p: A(1.5, 2.6), mood: 'happy' });
}
function S2(c) { ctaEnding(c, 5.2, { word: 'ИСТОРИЯ', gender: HERO.gender, slow: .5 }); }
ctaSfx(5.2, { slow: .5 });   // звуки концовки (slow — темп: 1 = как в рилсе 1, ≈16 с)
const SCN = [
  { sheet: 1, ox: 0, oy: 0, t0: 0, fn: S1 },
  { sheet: 1, ox: 0, oy: 1700, t0: 4.8, fn: S2 },
];
sfx(6.2, 'pop');

// ---------- крупные слова поверх кадра — 1–3 раза за ролик, на самых сильных словах (звук «swish» добавится сам) ----------
const PUNCH = [[2.0, 'ВАЖНО!', { y: 520 }]];
// ---------- музыка по разделам: [время, стиль, громкость] — mystery / pluck / play / calm / cel / pad / up / end ----------
const MUSIC = [[0, 'mystery'], [4.8, 'up'], [DURV - 3.2, 'end']];
// ---------- обложка: момент ролика для «полароида», заголовок (2 строки), подзаголовок, кусок кадра ----------
const COVER = { t: 2.5, title: ['Заголовок', 'обложки'], sub: 'подзаголовок', crop: [130, 300, 820, 820] };
