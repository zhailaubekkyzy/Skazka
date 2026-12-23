// ===== Готовые блоки: концовка с ценником и инфографика =====
// Все блоки рисуются в координатах сцены (0..1080 × 0..1700), время — абсолютное время голоса.
// Безопасная зона Instagram: справа кнопки (x > ~930 при y 900–1700 экрана), снизу подпись (последние ~420 px),
// сверху ~220 px. Блоки сами держатся внутри x 60..900.

// перенос текста по ширине (в шрифте write)
function wrapText(c, str, maxW, o) {
  const out = []; let ln = '';
  for (const w of str.split(' ')) { const t = ln ? ln + ' ' + w : w; if (measure(c, t, o) > maxW && ln) { out.push(ln); ln = w; } else ln = t; }
  if (ln) out.push(ln); return out;
}
// написать несколько строк по очереди с t0 до t1
function writeLines(c, lines, x, y, lh, t0, t1, o) {
  const n = lines.reduce((a, l) => a + l.length, 0) || 1; let acc = 0;
  lines.forEach((l, i) => { const a = t0 + (t1 - t0) * acc / n; acc += l.length; const b = t0 + (t1 - t0) * acc / n; write(c, l, x, y + i * lh, A(a, b), o); });
}

// ---------- концовка: «НАПИШИ «СЛОВО»», книга, Бубука, ребёнок, ценник, «бесплатно», «сохрани!» ----------
// t0 — когда голос начинает говорить «напишите…». o: word, off (скидка %; по умолчанию 0 — без скидки, ярлык «ПРИШЛЮ КОД в директ», решение Томирис 21.12.2026), cover (ключ IMG; по умолчанию обложка по полу), gender ('girl'|'boy' — как в примере ролика),
// free (строка 1), free2 (строка 2), share (true или текст — самолётик «перешли подруге!» вместо закладки «сохрани!»), slow (растянуть время, 1 = как в рилсе 1, ≈ 16 с до конца).
// Звуки: ctaSfx(t0, o) — добавить в SFX один раз.
const CTA_TAG = 'M 590 700 L 850 690 L 890 740 L 895 1060 L 550 1070 L 546 760 Z';
function ctaEnding(c, t0, o = {}) {
  o = Object.assign({ word: 'ИСТОРИЯ', off: 0, gender: 'boy', free: 'Первые страницы —', free2: 'БЕСПЛАТНО', slow: 1 }, o);
  const t = T, q = x => t0 + x * o.slow, AA = (a, b) => A(q(a), q(b));
  write(c, 'НАПИШИ', 480, 300, AA(.2, 1), { size: 88 });
  const oS = { size: 168, col: VIO }; const wS = Math.min(760, measure(c, '«' + o.word + '»', oS));
  if (wS >= 760) oS.size = 168 * 760 / measure(c, '«' + o.word + '»', { size: 168 });
  circleAround(c, 480, 440, Math.max(330, wS / 2 + 24), 118, AA(2.4, 2.9), { col: YEL, w: 18, mul: true, turns: 1.1, one: true });
  write(c, '«' + o.word + '»', 480, 500, AA(1.1, 2.3), oS);
  circleAround(c, 480, 440, Math.max(342, wS / 2 + 36), 132, AA(2.9, 3.4), { col: VIO, w: 7, a0: -2.0, seed: 9 });
  [[110, 330, 's', 22], [860, 345, 'h', 20], [90, 560, 'h', 16], [870, 560, 's', 18], [780, 240, 's', 14]].forEach(([x, y, ty, r], i) => {
    const s0 = q(3.4) + i * .12; if (t < s0) return; const k = popK(s0).s;
    if (ty === 's') star(c, x, y, r * k, 1, { hand: false, w: 3.5 }); else heart(c, x, y, r * k, 1, { hand: false });
  });
  // Бубука выглядывает из-за книги
  if (t > q(5)) { const k = eo(AA(5, 5.5)); const lid = blinkAt(t, 11) ? 1 : 0; drawBubuka(c, 450, 800 - 92 * k, .5, { mood: 'happy', look: [-.4, .3], lid }); }
  // книга
  if (t > q(3.7)) {
    const k = AA(3.7, 4.15);
    c.save(); c.translate(310, 880); c.rotate(-.06); c.scale(lerp(1.3, 1, eo(k)), lerp(1.3, 1, eo(k))); c.globalAlpha = clamp(k * 3);
    shadowRect(c, -180, -190, 380, 390, 16 + (1 - k) * 30, 18, .35);
    if (!DRY) {
      c.fillStyle = '#efe8da'; c.fillRect(-164, -176, 352, 362); c.strokeStyle = '#c8bca5'; c.lineWidth = 1.5; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-160, 178 + i * 2); c.lineTo(186, 176 + i * 2); c.stroke(); }
      c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-182, -190, 356, 368, 12); c.fill();
      const cv = IMG[o.cover || (o.gender === 'girl' ? 'covg' : 'covb')]; if (cv) c.drawImage(cv, -166, -160, 324, 324);
      c.fillStyle = 'rgba(255,255,255,.12)'; c.fillRect(-182, -190, 16, 368);
    }
    c.restore();
  }
  if (t > q(4.6)) { const k = popK(q(4.6)); const ks = .56 * clamp(k.s, 0, 1.2); if (o.figure) o.figure(c, 100, 935, k); else drawKid(c, 100, 935, ks, { pose: 'stand', mood: 'happy', look: [.6, -.3], alpha: k.a }); if (o.gender === 'girl' && !o.figure) kidExtras(c, 100, 935, ks, { girl: true, alpha: k.a }); }
  // ярлык скидки: цены в рублях/тенге НЕ показываем (правило Томирис 20.12.2026) — только «СКИДКА −N%»
  if (o.off) {
    fill(c, CTA_TAG, AA(8.3, 8.75) >= 1 ? 1 : 0, { col: '#FFF1BF', gap: 20, hand: false, normal: true, alpha: 1 });
    stroke(c, CTA_TAG + ' M 865 728 C 855 716 872 708 876 722 C 880 734 864 740 862 730', AA(8.3, 8.75), { w: 6 });
    write(c, 'СКИДКА', 718, 835, AA(8.8, 9.4), { size: 70 });
    const kk = popK(q(9.6), .4);
    if (kk.k > 0) { c.save(); c.translate(718, 960); c.rotate(-.06); c.scale(kk.s, kk.s); c.globalAlpha = kk.a; write(c, '−' + o.off + '%', 0, 0, 1, { size: 150, col: RED, hand: false }); c.restore(); }
    circleAround(c, 718, 925, 150, 70, AA(10.2, 10.6), { col: RED, w: 6, seed: 4 });
    write(c, 'по промокоду', 718, 1040, AA(10.6, 11.2), { font: 'note', size: 32, col: '#4a4453' });
  } else { // без скидки (с 21.12.2026): «пришлю КОД в директ» — код открывает первые страницы бесплатно
    fill(c, CTA_TAG, AA(8.3, 8.75) >= 1 ? 1 : 0, { col: '#FFF1BF', gap: 20, hand: false, normal: true, alpha: 1 });
    stroke(c, CTA_TAG + ' M 865 728 C 855 716 872 708 876 722 C 880 734 864 740 862 730', AA(8.3, 8.75), { w: 6 });
    write(c, 'ПРИШЛЮ', 718, 830, AA(8.8, 9.4), { size: 66 });
    const kk = popK(q(9.6), .4);
    if (kk.k > 0) { c.save(); c.translate(718, 955); c.rotate(-.06); c.scale(kk.s, kk.s); c.globalAlpha = kk.a; write(c, 'КОД', 0, 0, 1, { size: 140, col: VIO, hand: false }); c.restore(); }
    circleAround(c, 718, 920, 150, 70, AA(10.2, 10.6), { col: VIO, w: 6, seed: 4 });
    write(c, 'в директ', 718, 1040, AA(10.6, 11.2), { font: 'note', size: 34, col: '#4a4453' });
  }
  // «первые страницы — бесплатно»
  const oF = { size: 86, col: FREE_COL }; const wF = measure(c, o.free2, oF);
  hilite(c, 480 - wF / 2 - 10, 480 + wF / 2 + 10, 1262, 40, AA(7.55, 8), YEL, { alpha: .42 });
  write(c, o.free, 480, 1180, AA(5.1, 6.4), { size: 60 });
  write(c, o.free2, 480, 1276, AA(6.5, 7.5), oF);
  if (o.share) { // «перешли подруге» — бумажный самолётик летит вправо (o.share — текст, по умолчанию «перешли подруге!»)
    if (t > q(12.2)) {
      const fly = ease(AA(12.2, 13.3));
      c.save(); c.translate(lerp(90, 800, fly), 1300 - Math.sin(fly * Math.PI) * 60); c.rotate(-.1 + fly * .15); c.scale(.8, .8);
      const PL = 'M 0 0 L 110 -40 L 40 50 Z M 110 -40 L 30 12 L 40 50';
      if (!DRY) { c.fillStyle = '#E9F3FF'; c.fill(new Path2D('M 0 0 L 110 -40 L 40 50 Z')); }
      stroke(c, PL, 1, { w: 4.5, hand: false }); c.restore();
      if (fly < 1) dotted(c, `M 90 1300 Q ${lerp(90, 800, fly * .5)} ${1240} ${lerp(90, 800, fly)} ${1300 - Math.sin(fly * Math.PI) * 60}`, 1, { col: VIO2, w: 4, hand: false });
    }
    write(c, typeof o.share === 'string' ? o.share : 'перешли подруге!', 470, 1345, AA(12.7, 13.7), { size: 50, col: VIO, rot: -.02, hand: false }); // без руки: строка у самых субтитров
  } else { // закладка «сохрани!»
    const BM = 'M 64 1110 L 130 1110 L 130 1236 L 97 1208 L 64 1236 Z';
    stroke(c, BM, AA(12.2, 12.65), { w: 5 }); fill(c, BM, AA(12.65, 12.8), { col: VIO2, gap: 8, hand: false });
    write(c, 'сохрани!', 98, 1290, AA(12.8, 13.4), { font: 'note', size: 30, col: VIO, rot: -.05 });
  }
  heart(c, Math.min(480 + wS / 2 + 56, 870), 300, 40, AA(15.4, 16.1), { fillCol: VIO2 });
  if (t > q(16.1)) for (let i = 0; i < 8; i++) { const ph = t * 1.4 + i * 1.7; sparkle(c, 310 + Math.cos(i * 2.1) * 230, 880 + Math.sin(i * 1.3) * 230, 10 + 5 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2), i % 2 ? YEL : VIO2); }
}
function ctaSfx(t0, o = {}) {
  const s = o.slow || 1, q = x => t0 + x * s;
  sfx(q(.2), 'pencil'); sfx(q(1.1), 'magic'); sfx(q(2.4), 'whoosh', .6); sfx(q(3.4), 'chime', .7); sfx(q(3.7), 'thump');
  sfx(q(4.6), 'pop'); sfx(q(5), 'giggle', .6); sfx(q(6.5), 'chime'); sfx(q(8.3), 'tape'); sfx(q(9.6), 'stamp'); sfx(q(10.2), 'scratch', .6);
  sfx(q(12.2), o.share ? 'whoosh' : 'pop', .7); sfx(q(15.4), 'finale');
}

// ---------- инфографика ----------
// «Было → Стало»: две карточки и стрелка. o.before/o.after — строки (через \n), o.bDraw/o.aDraw(c, w, h) — рисунок на карточке.
function beforeAfter(c, x, y, t0, o = {}) {
  o = Object.assign({ w: 360, h: 470, before: 'было', after: 'стало', lb: 'БЫЛО', la: 'СТАЛО' }, o);
  const t = T;
  [[-1, o.lb, o.before, o.bDraw, '#e9e4ee', 0, -.05], [1, o.la, o.after, o.aDraw, '#fff6d8', 1.6, .04]].forEach(([sd, lab, txt, dr, bg, dt, rot]) => {
    const cx = x + sd * (o.w / 2 + 40);
    card(c, cx, y, o.w, o.h, rot, A(t0 + dt, t0 + dt + .45), (cc, w, h) => {
      write(cc, lab, 0, -h / 2 + 70, A(t0 + dt + .3, t0 + dt + .8), { size: 58, col: sd < 0 ? '#7d7770' : VIO });
      if (dr) { cc.save(); cc.translate(0, -20); dr(cc, w, h, t0 + dt + .6); cc.restore(); }
      const L = txt.split('\n'); writeLines(cc, L, 0, h / 2 - 40 - (L.length - 1) * 44, 44, t0 + dt + .8, t0 + dt + 1.5, { font: 'note', size: 34 });
    }, { bg });
  });
  arrow(c, `M ${x - 34} ${y} Q ${x} ${y - 40} ${x + 34} ${y}`, A(t0 + 1.1, t0 + 1.5), { col: VIO, w: 7 });
  if (t > t0 + 2.3) for (let i = 0; i < 4; i++) { const ph = t * 1.6 + i * 2; sparkle(c, x + o.w / 2 + 40 + Math.cos(i * 1.9) * o.w * .55, y + Math.sin(i * 2.4) * o.h * .55, 9 + 4 * Math.sin(ph * 3), .5 + .5 * Math.sin(ph * 2)); }
}
// чек-лист: пункты появляются по очереди, галочка зелёным. items — строки; dt — шаг между пунктами
function checklist(c, x, y, items, t0, dt = 1, o = {}) {
  o = Object.assign({ lh: 110, size: 54, cross: false, w: 640 }, o);
  items.forEach((it, i) => {
    const a = t0 + i * dt, yy = y + i * o.lh;
    stroke(c, `M ${x} ${yy - 30} L ${x + 56} ${yy - 32} L ${x + 58} ${yy + 24} L ${x + 2} ${yy + 26} Z`, A(a, a + .3), { w: 5 });
    write(c, it, x + 90, yy + 16, A(a + .25, a + .25 + Math.min(.9, dt * .7)), { size: o.size, align: 'left' });
    const tk = A(a + .2 + dt * .6, a + .45 + dt * .6);
    if (o.cross) stroke(c, `M ${x + 6} ${yy - 24} L ${x + 52} ${yy + 22} M ${x + 52} ${yy - 24} L ${x + 6} ${yy + 22}`, tk, { col: RED, w: 9 });
    else stroke(c, `M ${x + 4} ${yy - 4} L ${x + 26} ${yy + 22} L ${x + 74} ${yy - 52}`, tk, { col: GRN, w: 11 });
  });
}
// шкала: стрелка едет от v0 к v1 (0..1). o.l / o.r — подписи концов, o.faces — грустное/весёлое лицо на концах
function scaleBar(c, x, y, w, t0, v0, v1, o = {}) {
  o = Object.assign({ l: '', r: '', faces: true, col: VIO, label: '' }, o);
  const t = T;
  stroke(c, wavy(x, x + w, y, 2, 120), A(t0, t0 + .6), { w: 7 });
  for (let i = 0; i <= 10; i++) { const xx = x + w * i / 10; stroke(c, `M ${xx} ${y - (i % 5 ? 14 : 26)} L ${xx} ${y + (i % 5 ? 14 : 26)}`, A(t0 + .3 + i * .03, t0 + .45 + i * .03), { w: 4, hand: false }); }
  // цветная полоса под шкалой
  fill(c, `M ${x} ${y + 34} L ${x + w} ${y + 34} L ${x + w} ${y + 52} L ${x} ${y + 52} Z`, A(t0 + .5, t0 + .9), { col: o.col, gap: 8, hand: false });
  if (o.faces) {
    const fc = (fx, happy, a) => { if (a <= 0) return; stroke(c, ellipsePath(fx, y - 110, 42, 42, 1, -1.6, 5), a, { w: 5, hand: false });
      if (a >= 1 && !DRY) { c.save(); c.fillStyle = INK; c.beginPath(); c.arc(fx - 14, y - 118, 5, 0, 7); c.arc(fx + 14, y - 118, 5, 0, 7); c.fill(); c.strokeStyle = INK; c.lineWidth = 4.5; c.lineCap = 'round'; c.beginPath();
        if (happy) c.arc(fx, y - 104, 14, .3, 2.84); else c.arc(fx, y - 88, 14, 3.5, 5.9); c.stroke(); c.restore(); } };
    fc(x - 20, false, A(t0 + .6, t0 + 1)); fc(x + w + 20, true, A(t0 + .8, t0 + 1.2));
  }
  if (o.l) write(c, o.l, x, y + 110, A(t0 + .7, t0 + 1.2), { font: 'note', size: 34 });
  if (o.r) write(c, o.r, x + w, y + 110, A(t0 + .9, t0 + 1.4), { font: 'note', size: 34 });
  if (t > t0 + 1) {
    const k = ease(A(t0 + 1.3, t0 + 2.6)); const v = lerp(v0, v1, k) + (k >= 1 ? Math.sin(t * 3) * .004 : 0); const px = x + w * v;
    const d = `M ${px} ${y - 8} L ${px - 26} ${y - 66} L ${px + 26} ${y - 66} Z`;
    fill(c, d, 1, { col: RED, gap: 7, hand: false, normal: true }); stroke(c, d, 1, { w: 4, hand: false });
    if (o.label) write(c, o.label, clamp(px, x + 120, x + w - 120), y - 190, A(t0 + 2.4, t0 + 2.9), { size: 46, col: RED });
  }
}
// столбики сравнения: items = [['подпись', 0..1, цвет], ...]
function compareBars(c, x, y, h, items, t0, o = {}) {
  o = Object.assign({ bw: 150, gap: 60, dt: .5 }, o);
  stroke(c, `M ${x - 20} ${y} L ${x + items.length * (o.bw + o.gap)} ${y + 3}`, A(t0, t0 + .5), { w: 6 });
  items.forEach(([lab, v, col, val], i) => {
    const a = t0 + .4 + i * o.dt, bx = x + i * (o.bw + o.gap), bh = h * v * eo(A(a, a + .8));
    if (bh > 2) { const d = `M ${bx} ${y} L ${bx} ${y - bh} L ${bx + o.bw} ${y - bh - 3} L ${bx + o.bw} ${y} Z`; fill(c, d, 1, { col: col || VIO2, gap: 11, hand: false }); stroke(c, d, 1, { w: 5, hand: false }); }
    lab.split('\n').forEach((l, j) => write(c, l, bx + o.bw / 2, y + 56 + j * 42, A(a + .2, a + .7), { font: 'note', size: 34 }));
    if (val) write(c, val, bx + o.bw / 2, y - h * v - 26, A(a + .8, a + 1.2), { size: 54, col: col === RED ? RED : INK });
  });
}
// карточка с цитатой учёного: лампочка-книжка вместо портрета (лица реальных людей не рисуем)
function quoteCard(c, x, y, w, t0, o = {}) {
  o = Object.assign({ quote: '', author: '', role: '', size: 46, dur: 2 }, o);
  const L = (() => { const r = []; let ln = ''; c.save(); c.font = `400 ${o.size}px 'Pangolin'`; for (const wd of o.quote.split(' ')) { const tt = ln ? ln + ' ' + wd : wd; if (c.measureText(tt).width > w - 120 && ln) { r.push(ln); ln = wd; } else ln = tt; } r.push(ln); c.restore(); return r; })();
  const lh = o.size * 1.3, h = L.length * lh + 260;
  card(c, x, y, w, h, -.02, A(t0, t0 + .45), (cc, cw, ch) => {
    tape(cc, 0, -ch / 2 + 4, cw * .35, .04);
    write(cc, '«', -cw / 2 + 50, -ch / 2 + 92, A(t0 + .3, t0 + .5), { size: 120, col: VIO, hand: false });
    writeLines(cc, L, 0, -ch / 2 + 150, lh, t0 + .5, t0 + .5 + o.dur, { font: 'note', size: o.size });
    // значок-книжка
    const by = ch / 2 - 70, bx = -cw / 2 + 80;
    stroke(cc, `M ${bx - 34} ${by - 20} Q ${bx - 17} ${by - 30} ${bx} ${by - 20} Q ${bx + 17} ${by - 30} ${bx + 34} ${by - 20} L ${bx + 34} ${by + 20} Q ${bx + 17} ${by + 10} ${bx} ${by + 20} Q ${bx - 17} ${by + 10} ${bx - 34} ${by + 20} Z M ${bx} ${by - 20} L ${bx} ${by + 20}`, A(t0 + .5 + o.dur, t0 + .9 + o.dur), { w: 4, col: VIO });
    write(cc, o.author, bx + 60, by - 2, A(t0 + .7 + o.dur, t0 + 1.3 + o.dur), { size: 50, align: 'left', col: VIO });
    if (o.role) write(cc, o.role, bx + 60, by + 36, A(t0 + 1 + o.dur, t0 + 1.5 + o.dur), { font: 'note', size: 28, align: 'left', col: '#7d7770' });
  });
}
// подписи-«выноски» к рисунку: стрелочка от текста к точке
function callout(c, tx, ty, px, py, str, t0, o = {}) {
  write(c, str, tx, ty, A(t0, t0 + .6), Object.assign({ font: 'note', size: 36, col: VIO }, o));
  const mx = (tx + px) / 2 + (o.bend ?? 40), my = (ty + py) / 2 - (o.bend ?? 40);
  arrow(c, `M ${tx} ${ty + (py > ty ? 16 : -46)} Q ${mx} ${my} ${px} ${py}`, A(t0 + .5, t0 + .9), { col: VIO, w: 4.5 });
}

// ---------- обложка рилса (cover.js) ----------
// В scenes.js: const COVER = { t: 12.3, title: ['Там никого', 'нет'], sub: 'что сказать ребёнку вместо этого', crop: [x, y, w, h] }
// t — момент ролика (время голоса) для фото-«полароида»; crop — кусок кадра (по умолчанию центр).
// Всё важное — в середине 1080×1440 (сетка профиля режет обложку до 3:4).
function drawCover(snap) {
  const C = Object.assign({ title: ['Заголовок'], sub: '', mark: 'Мама, я в сказке!' }, typeof COVER !== 'undefined' ? COVER : {});
  const c = ctx; T = 99999; BOIL = 3;
  c.setTransform(1, 0, 0, 1, 0, 0); paper(c, 0, 0, W, H);
  // полароид с кадром ролика
  const cw = 620, chh = 620;
  c.save(); c.translate(560, 1080); c.rotate(-.04);
  shadowRect(c, -cw / 2 - 22, -chh / 2 - 22, cw + 44, chh + 120, 14, 22, .32);
  c.fillStyle = '#fffdf8'; c.fillRect(-cw / 2 - 22, -chh / 2 - 22, cw + 44, chh + 120);
  const [sx, sy, sw, sh] = C.crop || [130, 400, 820, 820];
  c.drawImage(snap, sx, sy, sw, sh, -cw / 2, -chh / 2, cw, chh);
  tape(c, 0, -chh / 2 - 22, 220, .05, 44);
  c.restore();
  // заголовок
  const n = C.title.length, size = n > 2 ? 118 : 140;
  C.title.forEach((l, i) => {
    const y = 380 + i * size * .95, o = { size, col: i === n - 1 ? VIO : INK, stroke: '#fffaf0', strokeW: size * .1 };
    const w = measure(c, l, o); if (i === n - 1) hilite(c, 540 - w / 2 - 14, 540 + w / 2 + 14, y - size * .28, size * .5, 1, YEL, { alpha: .42, hand: false });
    write(c, l, 540, y, 1, Object.assign({ hand: false }, o));
  });
  if (C.sub) write(c, C.sub, 540, 380 + n * (n > 2 ? 112 : 133) + 10, 1, { font: 'note', size: 44, hand: false, col: '#4a4453' });
  // Бубука выглядывает из-за полароида
  drawBubuka(c, 860, 1460, .62, { mood: 'happy', look: [-.5, -.3], lid: 0, noBlink: true });
  star(c, 190, 700, 34, 1, { hand: false }); heart(c, 900, 650, 30, 1, { hand: false, fillCol: VIO2 }); sparkle(c, 230, 1480, 20, 1); sparkle(c, 840, 760, 14, .9, VIO2);
  write(c, C.mark, 540, 1650, 1, { font: 'note', size: 40, hand: false, col: VIO });
  c.drawImage(VIGN, 0, 0);
}

// ---------- раскрытая книга со страницей как на сайте (Томирис 23.12.2026, с рилса №7) ----------
// x,y — центр, w,h — размер страницы (отношение ≈ 336:482), k 0..1 — появление, op 0..1 — обложка открыта, page — картинка страницы, cover — картинка обложки
function openBook(c, x, y, w, h, rot, k, op, page, cover) {
  if (DRY || k <= 0 || !page) return; const t = T; c.save(); c.translate(x, y); c.rotate(rot);
  shadowRect(c, -w / 2, -h / 2, w + 14, h + 10, 18, 26, .4 * k);
  c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(-w / 2 - 14 * k, -h / 2 - 12 * k, w + 30 * k, h + 26 * k, 14); c.fill();
  c.fillStyle = '#efe8da'; c.fillRect(-w / 2, -h / 2, w + 9 * k, h + 7 * k); c.strokeStyle = '#c8bca5'; c.lineWidth = 1.5; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(w / 2 + i * 2.4 * k, -h / 2); c.lineTo(w / 2 + i * 2.4 * k, h / 2 + 5); c.stroke(); }
  c.drawImage(page, -w / 2, -h / 2, w, h);
  const g = c.createLinearGradient(-w / 2, 0, -w / 2 + 60, 0); g.addColorStop(0, 'rgba(40,20,10,.35)'); g.addColorStop(1, 'rgba(40,20,10,0)'); c.fillStyle = g; c.fillRect(-w / 2, -h / 2, 60, h);
  const sx = Math.cos(op * Math.PI / 2);
  if (sx > .02) { c.save(); c.translate(-w / 2 - 14 * k, 0); c.transform(sx, -.12 * op * sx, 0, 1, 0, 0); c.fillStyle = '#4b2a86'; c.beginPath(); c.roundRect(0, -h / 2 - 12 * k, w + 30 * k, h + 26 * k, 12); c.fill(); const q = w - 32; if (cover) c.drawImage(cover, 16 + 15 * k, -q / 2, q, q); c.fillStyle = `rgba(0,0,0,${.35 * op})`; c.fillRect(0, -h / 2 - 12 * k, w + 30 * k, h + 26 * k); c.restore(); }
  for (let i = 0; i < 14; i++) sparkle(c, Math.cos(i * .45 + t * .5) * w * .56, Math.sin(i * .9 + t * .6) * h * .53, (14 + 7 * Math.sin(t * 6 + i)) * k, .95, i % 2 ? YEL : PINK);
  c.restore();
}

// ---------- последний кадр: «ПОДПИСЫВАЙТЕСЬ @mama_ya_v_skazke», «сохраните», «перешлите» (просьба Томирис 22.12.2026, с рилса №7) ----------
// t0 — когда голос закончил; держится ≈ 4,5 с. o.logo — картинка логотипа, o.share — текст у самолётика.
function followEnding(c, t0, o = {}) {
  o = Object.assign({ nick: '@mama_ya_v_skazke', save: 'сохраните', share: 'перешлите подруге' }, o); const t = T, q = x => t0 + x;
  const e = popK(q(.1), .4);
  if (e.k > 0) { c.save(); c.translate(480, 380); c.scale(e.s, e.s); c.globalAlpha *= e.a;
    if (!DRY && o.logo) { c.save(); c.shadowColor = 'rgba(233,185,73,.8)'; c.shadowBlur = 40; c.fillStyle = NAVY; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fill(); c.restore(); c.save(); c.beginPath(); c.arc(0, 0, 130, 0, 7); c.clip(); c.drawImage(o.logo, -136, -136, 272, 272); c.restore(); } c.restore(); }
  write(c, 'ПОДПИСЫВАЙТЕСЬ', 480, 640, A(q(.35), q(1.0)), { size: 108, col: VIO });
  const oN = { size: 92, col: COR }, w = measure(c, o.nick, oN);
  hilite(c, 480 - w / 2 - 14, 480 + w / 2 + 14, 772, 26, A(q(1.75), q(2.1)));
  write(c, o.nick, 480, 760, A(q(1.0), q(1.8)), oN);
  // закладка и самолётик
  const BM = 'M 170 880 L 290 880 L 290 1080 L 230 1030 L 170 1080 Z', PL = 'M 0 0 L 190 -90 L 80 90 Z M 190 -90 L 60 22 L 80 90';
  stroke(c, BM, A(q(2.1), q(2.4)), { w: 7 }); fill(c, BM, A(q(2.4), q(2.6)), { col: YEL, gap: 11, hand: false });
  write(c, o.save, 230, 1160, A(q(2.5), q(2.85)), { size: 64, col: VIO });
  const f = eo(A(q(2.6), q(3.1))); if (f > 0) { c.save(); c.translate(lerp(440, 600, f), lerp(1060, 990, f) + Math.sin(t * 3) * 8); c.rotate(Math.sin(t * 2.4) * .05); if (!DRY) { c.fillStyle = '#E3F1FF'; c.fill(new Path2D('M 0 0 L 190 -90 L 80 90 Z')); } stroke(c, PL, 1, { w: 7, hand: false }); c.restore(); }
  if (f > .3) dotted(c, 'M 400 1090 Q 480 1090 580 1010', f, { col: VIO2, w: 5, hand: false });
  write(c, o.share, 660, 1160, A(q(3.0), q(3.5)), { size: 58, col: VIO });
  if (t > q(1.8)) for (let i = 0; i < 9; i++) sparkle(c, 480 + Math.cos(i * .7 + t * .5) * 380, 520 + Math.sin(i * 1.4 + t * .7) * 250, 11 + 5 * Math.sin(t * 5 + i), .85, i % 2 ? YEL : PINK);
}
function followSfx(t0) { sfx(t0 + .1, 'magic'); sfx(t0 + .35, 'pencil', .5); sfx(t0 + 1.75, 'swish'); sfx(t0 + 2.1, 'pop'); sfx(t0 + 2.6, 'whoosh', .7); sfx(t0 + 3.5, 'sparkle'); }
