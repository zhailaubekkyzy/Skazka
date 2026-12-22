// Проба на двух настоящих страницах с сайта (прислала Томирис). Голоса нет — время слов примерное.
const KZ = { bg: '#f1e6d3', line: '#b8472f', num: '#b8472f', oyu: true }, ST = { bg: '#fffbf2', line: GOLD, num: '#ff8a3d' };
const wv = (t, s, a, ph = 0) => Math.sin(t * s + ph) * a;
// угол за сундуком без малыша: стена и ковёр из той же картины, в тени, с мягким краем
let CORNER = null;
function corner() {
  if (CORNER) return CORNER; const v = CORNER = newCv(), g = v.getContext('2d'), im = IMG.p1; g.setTransform(K, 0, 0, K, 0, 0);
  g.drawImage(im, 0, 400, 145, 200, 300, 268, 130, 112); g.drawImage(im, 420, 910, 260, 115, 300, 378, 130, 95);
  let q = g.createLinearGradient(300, 0, 414, 0); q.addColorStop(0, 'rgba(28,11,3,.35)'); q.addColorStop(1, 'rgba(20,8,2,.86)'); g.fillStyle = q; g.fillRect(280, 240, 160, 250);
  g.globalCompositeOperation = 'destination-in'; g.save(); g.translate(384, 373); g.scale(1, 1.42); q = g.createRadialGradient(0, 0, 50, 0, 0, 74); q.addColorStop(0, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(-400, -400, 900, 900); g.restore(); return v;
}
function P1(c, t, p) { // Айша в юрте
  const dark = p.w[13].a, on = eo(seg(t, dark + .3, dark + 1.6)), rust = t > p.w[8].a && t < p.w[12].b ? Math.sin(t * 46) * 1.1 : 0, pk = back(seg(t, dark + .5, dark + 1.1));
  alive(c, 'p1', t, p, [[215, 330, 95, 110, 0, wv(t, 2, 1.8)], [245, 190, 75, 85, wv(t, 1.1, 2.4) + 3 * on, wv(t, 2, 1.6)], [325, 270, 18, 60, wv(t, 1.8, 3.5), 0], [48, 150, 38, 65, wv(t, 1.5, 4), 0], [540, 210, 55, 30, 0, wv(t, 1.3, 1.6)], [500, 320, 120, 130, rust, 0], [385, 365, 48, 80, wv(t, 2.6, 1.2) * pk, wv(t, 2.6, 2)]], .022 * seg(t, p.t0, p.end + 2));
  const bl = blinkAt(t, 2, 2.9), hx = wv(t, 1.1, 2.4) + 3 * on, hy = wv(t, 2, 1.6); lid(c, 225.5 + hx, 220.5 + hy, 14.5, 11.5, bl, ['#c96c1e', '#c7611a'], '#2a140c', -.1); lid(c, 274.5 + hx, 208.5 + hy, 12.5, 11.5, bl, ['#cc721b', '#d46f1c'], '#2a140c', -.1);
  // пока о глазах не сказали — за сундуком темно, потом из темноты зажигаются глаза
  if (on < 1) { c.save(); c.globalAlpha = 1 - on; c.beginPath(); c.rect(250, 225, 164.5, 290); c.clip(); c.drawImage(corner(), 0, 0, PW, PH); c.restore(); }
  const e = eo(seg(t, dark, dark + .4)) * (1 - on), b2 = blinkAt(t, 8, 2.3); if (e > 0) for (const [x, y] of [[369, 349], [402, 337]]) { glow(c, x, y, 34, e * .8); c.save(); c.globalAlpha = e; c.fillStyle = '#ffe7a0'; c.beginPath(); c.ellipse(x, y, 9, 10, 0, 0, 7); c.fill(); c.fillStyle = '#1a0b05'; c.beginPath(); c.arc(x - 2, y, 5, 0, 7); c.fill(); c.restore(); }
  const fl = .3 + .09 * nz(t * 7) + .05 * Math.sin(t * 13); glow(c, 97, 282, 150, fl); glow(c, 390, 380, 120, on * (.24 + .08 * Math.sin(t * 3)), '255,190,80');
  motes(c, t, 370, 370, 170, 230, 20, on); motes(c, t, 110, 260, 150, 200, 7, .7); for (const [x, y] of [[125, 3], [330, 14], [400, 8]]) { c.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * 2 + x)); starN(c, x, y + 6, 5, '#FFE9A8', 4); } c.globalAlpha = 1;
}
function P2(c, t, p) { // Арман на закате
  const hx = wv(t, 1, 2.6), hy = wv(t, 1.9, 2);
  alive(c, 'p2', t, p, [[265, 380, 150, 150, hx, hy], [250, 170, 110, 50, wv(t, 2.4, 4), wv(t, 1.9, 1.5)], [380, 175, 40, 45, wv(t, 2.4, 5, 1), 0], [260, 520, 150, 50, 0, hy], [90, 90, 130, 60, wv(t, .5, 7), 0], [520, 300, 90, 40, wv(t, .5, -6), 0], [575, 480, 50, 70, wv(t, 1.6, 3, 2), wv(t, 1.9, 2, 1)]], .022 * seg(t, p.t0, p.end + 2));
  const bl = blinkAt(t, 5, 2.6); lid(c, 253.5 + hx, 401 + hy, 34, 25, bl, ['#a54c0f', '#af5325'], '#1c0c08', -.05); lid(c, 373.5 + hx, 386 + hy, 25, 26, bl, ['#843c17', '#91411f'], '#1c0c08', -.08);
  glow(c, 40, 380, 230, .14 + .04 * Math.sin(t * 1.5), '255,170,70'); motes(c, t, 300, 300, 560, 480, 22, .9);
}
const PAGES = [
  { n: 3, t0: 0, lead: .5, ph: 317, st: KZ, scene: P1, text: 'Вечером в юрте стало тихо-тихо. И вдруг за сундуком кто-то зашуршал: шурх-шурх! А из темноты глянули два светящихся глаза.' },
  { n: 4, t0: 0, lead: .3, ph: 288, st: ST, scene: P2, text: 'Из-под кровати выглянула Тень — большая, лохматая. «Мне страшно», — шёпотом сказал Арман.' },
];
let DURV = 0, MUSIC = [], SFX = [];
function cuesOf() { // звуки привязаны к словам, а не к секундам
  const [a, b] = PAGES, f = b.t0 - FLIP; MUSIC = [[0, 'mystery'], [f, 'cel'], [DURV - 2.6, 'end']];
  SFX = [[a.w[10].a, 'rustle', .8], [a.w[11].a + .3, 'rustle', .8], [a.w[13].a + .1, 'magic', .6], [f, 'crisp', 1], [b.t0, 'sparkle', 1]];
}
