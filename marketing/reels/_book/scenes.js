// Проба: две страницы про Бубуку. Голоса нет — время слов примерное (потом возьмём из words.js).
const under = (c, x, y, s, L) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#fffaf2'; L.forEach(d => c.fill(new Path2D(d))); c.restore(); };
const PIGS = 'M -52 -8 C -78 0 -82 40 -66 58 C -58 44 -56 20 -50 6 Z M 52 -8 C 78 0 82 40 66 58 C 58 44 56 20 50 6 Z';
function girl(c, x, y, s, o) { under(c, x, y, s, [KID.headF, KID.hairF, PIGS].concat(o.pose === 'stand' ? [KID.torsoF, KID.legsF] : [])); drawKid(c, x, y, s, o); kidExtras(c, x, y, s, { girl: true, bow: '#9B6BE0' }); }
function room(c, t, open) {
  c.fillStyle = '#6c63c9'; c.fillRect(-40, -40, 680, 900); for (let i = 0; i < 9; i++) starN(c, 215 + hash(i) * 200, 50 + hash(i + 20) * 330, 6, '#8d84e0');
  shp(c, 'M 34 46 L 176 46 L 176 262 L 34 262 Z', '#1b2360', 6); c.fillStyle = '#FFF3C9'; c.beginPath(); c.arc(112, 116, 33, 0, 7); c.fill(); for (let i = 0; i < 8; i++) starN(c, 46 + hash(i + 2) * 118, 60 + hash(i + 7) * 185, 3 + hash(i) * 4, '#fff', 4); stroke(c, 'M 105 46 L 105 262 M 34 154 L 176 154', 1, { w: 5, hand: false });
  const sw = Math.sin(t * 1.3) * 6; shp(c, `M 166 26 L 248 26 C 236 120 ${244 + sw} 220 ${226 + sw} 330 C ${200 + sw} 322 ${186 + sw} 336 ${172 + sw} 326 C 184 200 176 110 166 26 Z`, '#7B4BC9', 4); for (const [x, y] of [[204, 70], [212, 140], [200, 210], [208, 280]]) starN(c, x + sw * y / 330, y, 9, GOLD);
  shp(c, 'M 296 196 L 412 196 L 412 210 L 296 210 Z', '#b77a45', 4); [['#F26B5B', 302], ['#4FA8E8', 318], ['#4DBA7A', 334]].forEach(([k, x]) => shp(c, `M ${x} 146 L ${x + 14} 146 L ${x + 14} 196 L ${x} 196 Z`, k, 3));
  const g = c.createRadialGradient(386, 170, 4, 386, 170, 95); g.addColorStop(0, 'rgba(255,220,120,.8)'); g.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = g; c.fillRect(290, 70, 200, 200); starN(c, 386, 170, 27, '#FFD66B');
  // шкаф: тёмная щель и дверца, которая приоткрывается
  shp(c, 'M 430 24 L 620 24 L 620 600 L 430 600 Z', '#a5683a', 6); shp(c, 'M 446 44 L 620 44 L 620 600 L 446 600 Z', '#170d2e', 4);
}
function door(c, open, sh) { const x = lerp(462, 535, open) + sh; shp(c, `M ${x} 44 L 640 ${44 - open * 14} L 640 600 L ${x} 600 Z`, '#c98a50', 6); stroke(c, `M ${x + 20} 74 L 640 74 M ${x + 20} 74 L ${x + 20} 560`, 1, { w: 3, hand: false, alpha: .5 }); c.fillStyle = GOLD; c.beginPath(); c.arc(x + 20, 320, 10, 0, 7); c.fill(); }
function blanket(c, y, col = '#5B3FB5') { shp(c, `M -20 ${y + 40} C 60 ${y + 6} 130 ${y - 4} 235 ${y} C 340 ${y + 2} 430 ${y + 60} 640 ${y + 70} L 640 900 L -20 900 Z`, col, 6); for (let i = 0; i < 13; i++) starN(c, 20 + i * 47, y + 80 + hash(i + 4) * 80, 8 + hash(i) * 8, '#FFD66B', 5, i); stroke(c, `M 60 ${y + 40} C 90 ${y + 90} 70 ${y + 130} 100 ${y + 170} M 330 ${y + 30} C 310 ${y + 90} 350 ${y + 130} 330 ${y + 180}`, 1, { w: 3.5, hand: false, alpha: .45 }); }
function night(c, x, y, r, dark) { c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createRadialGradient(x, y, 30, x, y, r); g.addColorStop(0, '#fff6df'); g.addColorStop(.5, '#e9d8dc'); g.addColorStop(1, dark); c.fillStyle = g; c.fillRect(-60, -60, 720, 960); c.restore(); }

function P1(c, t, p) {
  const at = i => p.w[i].a, off = seg(t, at(0) + .1, at(0) + .35), up = eo(seg(t, at(3), at(3) + 1)), rust = t > at(11) ? 1 : 0, tr = rust * Math.sin(t * 60) * 2.5;
  room(c, t); 
  if (rust) { const bl = blinkAt(t, 3, 1.7); for (const x of [452, 470]) { c.fillStyle = '#FFE58A'; c.beginPath(); c.ellipse(x - 2, 330, 7, 10 * (1 - bl) + .5, 0, 0, 7); c.fill(); c.fillStyle = '#170d2e'; c.beginPath(); c.arc(x - 3, 331, 3.5 * (1 - bl), 0, 7); c.fill(); } }
  door(c, rust * .24 * eo(seg(t, at(11), at(11) + .6)), tr);
  if (rust) for (let i = 0; i < 3; i++) stroke(c, `M ${425 - i * 13} ${285 - i * 8} q -14 ${22 + i * 8} 0 ${44 + i * 16}`, seg(t, at(11) + i * .12, at(11) + .3 + i * .12), { w: 4, col: '#FFE9A8', hand: false });
  const hy = 356 + Math.sin(t * 2.2) * 2 + up * 12, sh = rust * Math.sin(t * 38) * 1.2;
  shp(c, 'M 78 380 C 90 300 400 300 408 390 L 400 520 L 80 520 Z', '#efe6ff', 5); // подушка
  girl(c, 235 + sh, hy, 1.55, { pose: 'head', mood: rust ? 'scared' : up > .5 ? 'cautious' : 'neutral', look: rust ? [.95, .1] : [Math.sin(t) * .6, 0] });
  const by = lerp(480, 386, up); blanket(c, by); for (const x of [150, 322]) for (let i = 0; i < 3; i++) { c.fillStyle = '#F9D9BF'; c.strokeStyle = LINE; c.lineWidth = 3; c.beginPath(); c.ellipse(x + i * 15 + J(i + x, .8), by + 6 + J(i, .8), 8.5, 14, 0, 0, 7); c.fill(); c.stroke(); }
  night(c, lerp(300, 330, off), 300, lerp(1100, 580, off), off > 0 ? `rgb(${lerp(255, 78, off)},${lerp(246, 70, off)},${lerp(223, 178, off)})` : '#fff6df');
}
function P2(c, t, p) {
  const at = i => p.w[i].a, op = eo(seg(t, at(5), at(5) + .7)), out = back(seg(t, at(5) + .2, at(5) + .9)), afraid = t > at(8);
  room(c, t); c.save(); c.beginPath(); c.rect(300, -40, 340, 640); c.clip(); if (out > 0) { drawBubuka(c, lerp(640, 455, out), 372, .82, { mood: afraid ? 'scared' : 'curious', look: [-.8, 0], tremble: afraid ? .7 : 0 }); } c.restore();
  door(c, .24 + op * .76, 0);
  // девочка с фонариком
  girl(c, 170, 300 + Math.sin(t * 2) * 2, 1.18, { pose: 'stand', mood: afraid ? 'happy' : t > at(5) ? 'neutral' : 'cautious', look: [.9, .15] });
  blanket(c, 470); const fx = 258, fy = 440, sw = Math.sin(t * 1.7) * 8;
  c.save(); c.globalCompositeOperation = 'screen'; const g = c.createLinearGradient(fx, 0, 540, 0); g.addColorStop(0, 'rgba(255,232,140,.75)'); g.addColorStop(1, 'rgba(255,232,140,.12)'); c.fillStyle = g; c.beginPath(); c.moveTo(fx + 20, fy - 16); c.lineTo(560, 250 + sw); c.lineTo(560, 500 + sw); c.lineTo(fx + 24, fy + 12); c.fill(); c.restore();
  c.save(); c.translate(fx, fy); c.rotate(-.14); shp(c, 'M -50 -11 L 4 -11 L 24 -20 L 24 20 L 4 11 L -50 11 Z', '#d94a7e', 4.5); c.restore(); c.fillStyle = '#F9D9BF'; c.strokeStyle = LINE; c.lineWidth = 4; c.beginPath(); c.arc(232, 448, 14, 0, 7); c.fill(); c.stroke();
  night(c, 330, 340, 640, 'rgb(84,76,184)');
}
const PAGES = [
  { n: 1, t0: 0, lead: .5, scene: P1, text: 'Погас свет. Айлин натянула одеяло до самого носа. В шкафу кто-то тихонько зашуршал.' },
  { n: 2, t0: 0, lead: .3, scene: P2, text: 'Айлин прошептала: «Ты кто?» — «Я Бубука. И я… очень боюсь темноты».' },
];
let DURV = 0, MUSIC = [], SFX = [];
function cuesOf() { // звуки привязаны к словам, а не к секундам
  const [a, b] = PAGES, f = b.t0 - FLIP; MUSIC = [[0, 'mystery'], [f, 'cel'], [DURV - 2.6, 'end']];
  SFX = [[a.w[0].a + .1, 'click', 1], [a.w[11].a, 'creak', .5], [f, 'crisp', 1], [b.t0, 'sparkle', 1], [b.w[5].a + .2, 'pop', 1], [b.w[6].a, 'giggle', .5]];
}
