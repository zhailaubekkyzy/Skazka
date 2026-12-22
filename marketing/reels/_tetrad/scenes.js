// Проба «Тетрадь»: две страницы про Армана и Тень. Голоса нет — время слов примерное.
const ST = { bg: '#fffbf2', line: GOLD, num: '#ff8a3d' };
const wv = (t, s, a, ph = 0) => Math.sin(t * s + ph) * a, hand = (c, s, x, y, size, k, rot = 0, col = INKB) => { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot + J(x, .02)); c.scale(back(clamp(k)), back(clamp(k))); c.font = `700 ${size}px Caveat`; c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, 0); c.restore(); };
// мальчик: большая белая голова, глаза-точки, руки-палочки; o: look, wide (испуг 0..1), talk, up (насколько натянул одеяло)
function boy(c, x, y, t, o) {
  ink(c, `M ${x - 34} ${y + 46} C ${x - 44} ${y + 90} ${x - 42} ${y + 130} ${x - 40} ${y + 160} L ${x + 40} ${y + 160} C ${x + 42} ${y + 130} ${x + 44} ${y + 90} ${x + 34} ${y + 46} Z`, '#F2B84B');
  ink(c, circ(x, y, 62, 59), '#fff'); ink(c, `M ${x - 60} ${y - 14} C ${x - 58} ${y - 74} ${x + 58} ${y - 78} ${x + 60} ${y - 14} C ${x + 46} ${y - 34} ${x + 30} ${y - 26} ${x + 18} ${y - 38} C ${x + 6} ${y - 24} ${x - 12} ${y - 36} ${x - 24} ${y - 24} C ${x - 38} ${y - 34} ${x - 50} ${y - 26} ${x - 60} ${y - 14} Z`, '#2b2930'); stroke(c, `M ${x - 6} ${y - 60} q -10 -16 4 -24 M ${x + 6} ${y - 60} q 4 -14 18 -14`, 1, { w: 4, col: INKB, hand: false });
  const b = Math.max(o.sleepy || 0, blinkAt(t, 2, 2.7)), r = 4.6 + 2.6 * o.wide, ex = x + o.look[0] * 14, ey = y + 4 + o.look[1] * 10; c.fillStyle = INKB; for (const s of [-19, 19]) { c.beginPath(); c.ellipse(ex + s, ey, r, r * (1 - b) + .7, 0, 0, 7); c.fill(); stroke(c, `M ${ex + s - 10} ${ey - 15 - 6 * o.wide + (s < 0 ? 5 : -3) * o.wide} L ${ex + s + 10} ${ey - 15 - 6 * o.wide + (s < 0 ? -3 : 5) * o.wide}`, 1, { w: 3, col: INKB, hand: false, amp: .5 }); }
  if (o.talk > .1) { c.fillStyle = '#6b2e3a'; c.beginPath(); c.ellipse(ex, ey + 25, 7, 2 + 7 * o.talk, 0, 0, 7); c.fill(); c.strokeStyle = INKB; c.lineWidth = 2.6; c.stroke(); } else stroke(c, o.wide > .5 ? `M ${ex - 8} ${ey + 25} q 4 -5 8 0 q 4 5 8 0` : o.smile ? `M ${ex - 10} ${ey + 21} q 10 10 20 0` : `M ${ex - 7} ${ey + 24} L ${ex + 7} ${ey + 24}`, 1, { w: 3.4, col: INKB, hand: false, amp: .4 });
}
const BY = 885; // пол
function roomBack(c, t) {
  c.fillStyle = '#d9b48a'; c.fillRect(-300, BY, 1200, 500); ink(c, `M -300 ${BY} L 900 ${BY}`, null, 4.5);
  ink(c, 'M 392 525 L 512 525 L 512 660 L 392 660 Z', '#2f3a68'); c.fillStyle = '#FFE9A8'; c.beginPath(); c.arc(468, 568, 20, 0, 7); c.fill(); c.fillStyle = '#2f3a68'; c.beginPath(); c.arc(459, 562, 18, 0, 7); c.fill(); for (const [x, y] of [[412, 550], [430, 630], [490, 625]]) starN(c, x, y, 4.5, '#fff', 4); ink(c, 'M 452 525 L 452 660 M 392 592 L 512 592', null, 3.4);
}
function bedBack(c) { ink(c, 'M 66 640 Q 66 622 84 622 Q 102 622 102 640 L 102 885 L 66 885 Z', '#b98352'); ink(c, 'M 100 790 L 470 790 L 470 885 L 100 885 Z', '#38343f'); ink(c, 'M 104 700 C 110 668 176 668 182 704 L 180 750 L 104 750 Z', '#fff'); }
function bedFront(c, t, up, x, sh) { // одеяло, край кровати, записка от папы
  const y = 742 - up * 62; ink(c, `M 104 ${748 + sh} C 130 ${744 + sh} 150 ${y + 8} ${x - 60} ${y} C ${x - 20} ${y - 8} ${x + 30} ${y - 8} ${x + 66} ${y + 2} C ${x + 130} ${748} 420 738 478 750 L 478 800 L 104 800 Z`, '#8fb7d9'); for (let i = 0; i < 6; i++) starN(c, 150 + i * 56, 776 + (i % 2) * 8 + sh, 8, '#fff');
  for (const s of [-1, 1]) { stroke(c, `M ${x + s * 36} ${Math.min(706, y - 12)} Q ${x + s * 58} ${y - 14} ${x + s * 34} ${y + 2}`, 1, { w: 4, col: INKB, hand: false, amp: .8 }); ink(c, circ(x + s * 32, y + 2, 7), '#fff', 3.2); }
  ink(c, 'M 98 798 L 478 798 L 478 818 L 98 818 Z', '#b98352'); ink(c, 'M 470 690 Q 470 676 487 676 Q 504 676 504 690 L 504 885 L 470 885 Z', '#b98352');
  c.save(); c.translate(262, 836); c.rotate(-.05); ink(c, 'M -74 -26 L 74 -26 L 74 27 L -74 27 Z', '#FFF2B8', 3); c.font = '700 21px Caveat'; c.fillStyle = INKB; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Монстрам вход', 0, -9); c.fillText('воспрещён. Папа', 0, 12); c.restore();
}
// Тень: лохматый ком с глазами-пуговицами; o: s размер, look, talk, sad
const FUR = [0, 1, 2].map(k => { let d = ''; const N = 34; for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + i / N * Math.PI * 2, q = (i % 2 ? 1.17 : .97) + (hash(i * 3 + k * 50) - .5) * .13; d += (i ? 'L ' : 'M ') + (Math.cos(a) * 92 * q).toFixed(1) + ' ' + (Math.sin(a) * 104 * q).toFixed(1) + ' '; } return d + 'Z'; });
function shade(c, x, y, t, o) {
  c.save(); c.translate(x, y); c.scale(o.s, o.s * (1 + wv(t, 2.4, .02))); for (const s of [-1, 1]) stroke(c, `M ${s * 84} 10 Q ${s * 124} ${30 + wv(t, 3, 6, s)} ${s * 106} 70`, 1, { w: 7, col: INKB, hand: false }); ink(c, FUR[BOIL % 3], '#4a4656', 5);
  for (let i = 0; i < 11; i++) { const hx = -66 + hash(i) * 132, hy = -76 + hash(i + 30) * 150; stroke(c, `M ${hx} ${hy} q ${wv(t, 2, 3, i)} 9 ${-5 + hash(i + 8) * 10} 19`, 1, { w: 3.4, col: '#2c2937', hand: false, amp: .6 }); }
  const b = blinkAt(t, 9, 2.9); for (const s of [-1, 1]) { ink(c, circ(s * 33, -24, 23, 23 * (1 - b * .9)), '#fff', 4); if (b < .4) { c.fillStyle = INKB; const px = s * 33 + o.look[0] * 7, py = -24 + o.look[1] * 7; for (const [a, d] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) { c.beginPath(); c.arc(px + a, py + d, 3, 0, 7); c.fill(); } } }
  if (o.talk > .1) ink(c, circ(0, 28, 10, 3 + 9 * o.talk), '#fff', 4); else stroke(c, o.sad ? 'M -16 34 Q 0 20 16 34' : 'M -16 26 Q 0 38 16 26', 1, { w: 5, col: '#fff', hand: false, amp: .8 }); c.restore();
}
function cam(c, x, y, z) { c.translate(300, 455); c.scale(z, z); c.translate(-x, -y); }
function P1(c, t, p) {
  const n = p.w.findIndex(w => /зашуршал/.test(w.s)), a = p.w[n].a, on = t > a, k = eo(seg(t, a + .15, a + .7)), sh = on && t < p.w[n + 1].b + .1 ? Math.sin(t * 55) * 2 : 0;
  grid(c); c.save(); const z = lerp(1.0, 1.1, ease(seg(t, a - .3, a + .5))); cam(c, 300, 690, z); roomBack(c, t); bedBack(c); c.translate(sh, 0);
  if (on) { const b = blinkAt(t, 9, 1.6); for (const x of [388, 424]) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, 850, 9, 10 * (1 - b) + .6, 0, 0, 7); c.fill(); c.fillStyle = INKB; c.beginPath(); c.arc(x - 2, 850, 3.6 * (1 - b), 0, 7); c.fill(); } }
  const x = 235; boy(c, x, 648 + wv(t, 2, 1.6) + k * 8, t, { look: on ? [.9, .9] : [Math.sin(t * .9) * .7, 0], wide: k, talk: 0, sleepy: on ? 0 : clamp(.55 + .6 * Math.sin(t * 1.7)) }); bedFront(c, t, k * .75, x, 0); c.restore();
  c.save(); cam(c, 300, 690, z); const s = p.w[n + 1].a; hand(c, 'шурх', 520, 800, 44, seg(t, s, s + .25), -.15); hand(c, 'шурх', 535, 848, 34, seg(t, s + .35, s + .6), .12); c.restore();
}
function P2(c, t, p) {
  const q = p.w.findIndex(w => /Мне/.test(w.s)), a = p.w[q].a, e = p.w[q + 1].b, out = eo(seg(t, p.w[1].a, p.w[3].b)), soft = eo(seg(t, e + .3, e + 1.4)), pull = ease(seg(t, a - .5, a + .1));
  grid(c); c.save(); cam(c, lerp(325, 300, pull), lerp(742, 690, pull), lerp(1.16, 1, pull)); roomBack(c, t); bedBack(c);
  const say = t > a && t < e ? Math.abs(Math.sin(t * 15)) : 0; boy(c, 210, 650 + wv(t, 2, 1.6), t, { look: [1, .25], wide: 1 - soft, talk: say, smile: soft > .6 });
  bedFront(c, t, lerp(.75, .2, soft), 210, 0);
  const s2 = seg(t, e + .9, e + 1.3), s = lerp(.3, 1.08, out) * lerp(1, .72, soft); shade(c, lerp(398, 450, out), lerp(850, 772, out) + soft * 45, t, { s, look: [-.9, -.3], talk: s2 > 0 && t < e + 1.9 ? Math.abs(Math.sin(t * 14)) : 0, sad: soft < .95 || t < e + 1.9 });
  if (s2 > 0) { c.save(); c.translate(440, 640); c.scale(back(s2), back(s2)); ink(c, 'M -78 -32 Q -78 -50 -60 -50 L 60 -50 Q 78 -50 78 -32 L 78 8 Q 78 26 60 26 L 24 26 L 14 50 L -2 26 L -60 26 Q -78 26 -78 8 Z', '#fff', 4); c.restore(); hand(c, 'И мне…', 440, 629, 44, s2); }
  c.restore();
}
const PAGES = [
  { n: 1, t0: 0, lead: .5, st: ST, scene: P1, text: 'Арман почти уснул. Вдруг под кроватью кто-то зашуршал: шурх-шурх!' },
  { n: 2, t0: 0, lead: .3, st: ST, scene: P2, text: 'Из-под кровати выглянула Тень — большая, лохматая. «Мне страшно», — шёпотом сказал Арман.' },
];
let DURV = 0, MUSIC = [], SFX = [];
function cuesOf() {
  const [a, b] = PAGES, f = b.t0 - FLIP, n = a.w.findIndex(w => /зашуршал/.test(w.s)), q = b.w.findIndex(w => /Мне/.test(w.s)); DURV += .8; MUSIC = [[0, 'mystery'], [f, 'pluck', .8], [DURV - 2.6, 'end']];
  SFX = [[a.w[n].a, 'rustle', .8], [a.w[n + 1].a, 'rustle', 1], [a.w[n + 1].a, 'pop', .7], [a.w[n + 1].a + .35, 'pop', .6], [f, 'crisp', 1], [b.w[1].a, 'creep', .7], [b.w[q + 1].b + .9, 'pop', 1]];
}
