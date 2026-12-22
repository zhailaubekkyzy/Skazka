// ===== Формат «Мультик-история»: общие детали (небо, окошко рассказчицы, подпись, комната, домик) =====
const NIGHT = '#141a44', GOLD = '#FFD36B', CREAM = '#FFF6E3', TOPH = 760, FLOOR = 1560;

// цвет волос бабушки: подменяем каштановый на седой, пока рисуем её
let GREY = false; const fill0 = fill;
fill = function (c, d, p, o = {}) { return fill0(c, d, p, GREY && o.col === '#5a3826' ? Object.assign({}, o, { col: '#cfcbd6' }) : o); };
// герои из движка прозрачные (маркер на белом) — кладём под них светлую подложку
function under(c, x, y, s, paths) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#FFFDF8'; paths.forEach(d => c.fill(new Path2D(d))); c.restore(); }
function kid(c, x, y, s, o) {
  under(c, x, y, s, [KID.headF, KID.hairF, KID.torsoF, KID.legsF, 'M -52 -8 C -78 0 -82 40 -66 58 C -58 44 -56 20 -50 6 Z M 52 -8 C 78 0 82 40 66 58 C 58 44 56 20 50 6 Z']);
  drawKid(c, x, y, s, Object.assign({ pose: 'stand' }, o)); kidExtras(c, x, y, s, { girl: true });
}
function mom(c, x, y, s, o) { under(c, x, y, s, [MOM.headF, MOM.hairF, MOM.bun].concat(o.pose === 'sit' ? [MOM.sitTorso + ' Z', MOM.knees + ' Z'] : [MOM.torsoF, MOM.legsF])); drawMom(c, x, y, s, o); }
function dad(c, x, y, s, o) { under(c, x, y, s, [DAD.headF, DAD.hairF, DAD.torsoF, DAD.legsF]); drawDad(c, x, y, s, o); }

function shape(c, d, col, w = 6) { c.fillStyle = col; c.fill(new Path2D(d)); if (w) stroke(c, d, 1, { w, hand: false }); }
function star5(c, x, y, r, col, a = 0) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 - Math.PI / 2, R = i % 2 ? r * .45 : r; c.lineTo(Math.cos(q) * R, Math.sin(q) * R); } c.closePath(); c.fillStyle = col; c.fill(); c.restore(); }

function sky(c) {
  const g = c.createLinearGradient(0, 0, 0, TOPH); g.addColorStop(0, '#0d1236'); g.addColorStop(1, '#2b2a6b'); c.fillStyle = g; c.fillRect(0, 0, W, TOPH + 40);
  for (let i = 0; i < 80; i++) { const x = hash(i) * W, y = hash(i + 200) * TOPH, k = .35 + .65 * Math.abs(Math.sin(T * (1 + hash(i + 9)) + i)); c.globalAlpha = k; if (i % 11 === 0) star5(c, x, y, 9, GOLD, i); else { c.fillStyle = i % 3 ? '#fff' : GOLD; c.beginPath(); c.arc(x, y, 1.2 + hash(i + 5) * 2, 0, 7); c.fill(); } } c.globalAlpha = 1;
}
// окошко рассказчицы: сюда встанет видео или фото Томирис; пока — нарисованная мама
function teller(c) {
  const x = 190, y = 330, r = 122, beat = 1 + .012 * Math.sin(T * 9) * Math.abs(Math.sin(T * 2.3));
  c.save(); c.translate(x, y); c.scale(beat, beat); c.shadowColor = GOLD; c.shadowBlur = 45; c.fillStyle = '#FCE6DF'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.shadowBlur = 0;
  c.save(); c.clip(); mom(c, 0, 26, 1.2, { mood: 'happy', seed: 3 }); c.restore();
  c.strokeStyle = GOLD; c.lineWidth = 9; c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); star5(c, 88, -88, 26, GOLD, T * .4); c.restore();
}
function caption(c, t) {
  const s = SUBS_T.find(s => t >= s[0] && t < s[1]); if (!s) return; const k = eo(seg(t, s[0], s[0] + .3)), L = s[2].split('\n');
  c.save(); c.globalAlpha = k; c.translate(0, (1 - k) * 18); c.textAlign = 'center'; c.font = "700 78px 'Caveat'";
  L.forEach((l, i) => { c.fillStyle = l[0] === '*' ? GOLD : CREAM; c.fillText(l.replace(/\*/g, ''), 540, (L.length > 1 ? 565 : 605) + i * 82); }); c.restore();
}
function room(c) {
  c.fillStyle = '#CFC4EA'; c.fillRect(-2000, -2200, 4000, 2200);
  c.fillStyle = 'rgba(255,255,255,.16)'; for (let x = -2000; x < 2000; x += 150) c.fillRect(x, -2200, 70, 2200);
  c.fillStyle = '#C79A78'; c.fillRect(-2000, 0, 4000, 1500); stroke(c, 'M -1500 0 L 1500 0', 1, { w: 7, hand: false });
  for (const y of [110, 250]) stroke(c, `M -1500 ${y} L 1500 ${y}`, 1, { w: 3, hand: false, alpha: .3 });
  // окно с луной
  shape(c, 'M 330 -900 L 610 -900 L 610 -560 L 330 -560 Z', '#2b2a6b', 7); c.fillStyle = '#FFF1C2'; c.beginPath(); c.arc(520, -800, 42, 0, 7); c.fill(); c.fillStyle = '#2b2a6b'; c.beginPath(); c.arc(502, -812, 38, 0, 7); c.fill();
  star5(c, 390, -640, 13, GOLD); star5(c, 400, -820, 9, '#fff'); stroke(c, 'M 470 -900 L 470 -560 M 330 -730 L 610 -730', 1, { w: 6, hand: false });
}
const TENT = 'M -420 6 C -340 -250 -150 -610 0 -640 C 150 -610 340 -250 420 6 Z';
const HOLE = 'M -215 3 C -225 -300 -110 -450 0 -455 C 110 -450 225 -300 215 3 Z';
// домик из одеяла: shut 0..1 — насколько закрыт вход, glow 0..1 — тёплый свет внутри, inside(c) — кто внутри
function tent(c, shut, glow, inside) {
  if (glow) { const g = c.createRadialGradient(0, -240, 60, 0, -240, 760); g.addColorStop(0, `rgba(255,222,130,${.75 * glow})`); g.addColorStop(1, 'rgba(255,222,130,0)'); c.fillStyle = g; c.fillRect(-900, -1050, 1800, 1500); }
  shape(c, TENT, '#F3A3B6', 8);
  for (const [x, y, r] of [[-300, -90, 24], [-235, -270, 18], [-90, -530, 20], [95, -520, 15], [240, -290, 22], [310, -80, 18], [0, -585, 13]]) star5(c, x, y, r, '#FFE9A8', x);
  c.save(); c.clip(new Path2D(HOLE)); c.fillStyle = '#A99AD8'; c.fillRect(-300, -500, 600, 520);
  if (glow) { const g = c.createRadialGradient(0, -120, 20, 0, -160, 400); g.addColorStop(0, '#FFF6D0'); g.addColorStop(1, '#FFCB6B'); c.globalAlpha = glow; c.fillStyle = g; c.fillRect(-300, -500, 600, 520); c.globalAlpha = 1; }
  inside(c);
  if (shut > 0) for (const m of [-1, 1]) { c.save(); c.scale(m, 1); c.translate((1 - shut) * 240, 0); shape(c, 'M 0 -520 C -14 -350 14 -180 0 20 L 320 20 L 320 -520 Z', '#EE93A9', 7); stroke(c, 'M 60 -420 C 50 -250 72 -120 62 10 M 130 -360 C 122 -220 142 -110 132 10', 1, { w: 4, alpha: .35, hand: false }); c.restore(); }
  c.restore(); stroke(c, HOLE.replace(' Z', ''), 1, { w: 7, hand: false });
}
function pies(c, x, y, n = 3) { shape(c, `M ${x - 95} ${y} C ${x - 70} ${y + 42} ${x + 70} ${y + 42} ${x + 95} ${y} Z`, '#fff', 5); for (let i = 0; i < n; i++) { const px = x + [-45, 45, 0][i], py = y - [6, 6, 42][i]; shape(c, `M ${px - 44} ${py} C ${px - 40} ${py - 46} ${px + 40} ${py - 46} ${px + 44} ${py} Z`, '#E9A955', 5); } for (let i = 0; i < 2; i++) stroke(c, `M ${x - 25 + i * 50} ${y - 98} c 14 -16 -14 -30 0 -${46 + Math.sin(T * 3 + i) * 8}`, 1, { w: 4, col: '#fff', hand: false }); }
function torch(c, x, y) { const g = c.createLinearGradient(x, 0, x + 330, 0); g.addColorStop(0, 'rgba(255,240,160,.85)'); g.addColorStop(1, 'rgba(255,240,160,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x + 40, y - 16); c.lineTo(x + 340, y - 130 + Math.sin(T * 4) * 14); c.lineTo(x + 340, y + 90 + Math.sin(T * 4) * 14); c.lineTo(x + 40, y + 16); c.fill(); shape(c, `M ${x - 50} ${y - 13} L ${x + 10} ${y - 13} L ${x + 40} ${y - 26} L ${x + 40} ${y + 26} L ${x + 10} ${y + 13} L ${x - 50} ${y + 13} Z`, '#5a6bd0', 5); }
function openBook(c, x, y, s, k) { c.save(); c.translate(x, y); c.scale(s * k, s * k); shape(c, 'M -122 -62 L 122 -62 L 122 40 L -122 40 Z', '#7B4BC9', 6); shape(c, 'M 0 -50 C -35 -78 -85 -72 -112 -66 L -112 28 C -80 22 -30 18 0 40 C 30 18 80 22 112 28 L 112 -66 C 85 -72 35 -78 0 -50 Z', '#FFFDF3', 5); stroke(c, 'M 0 -50 L 0 40 M 28 -36 L 90 -44 M 28 -14 L 90 -22 M 28 8 L 72 2', 1, { w: 4, hand: false, alpha: .6 }); star5(c, -58, -20, 26, GOLD); c.restore();
  for (let i = 0; i < 12; i++) { const u = (T * .45 + hash(i)) % 1; c.globalAlpha = Math.sin(u * Math.PI) * k; star5(c, x + (hash(i + 30) - .5) * 260, y - 50 - u * 300, 7 + hash(i + 3) * 9, i % 3 ? GOLD : '#fff', T + i); } c.globalAlpha = 1; }

function frame(f) {
  T = f / FPS; BOIL = Math.floor(T * 6); PENS = []; const c = ctx; c.setTransform(1, 0, 0, 1, 0, 0);
  let i = 0; while (i < CAMS.length - 1 && CAMS[i + 1][0] <= T) i++; const b = CAMS[i], a = CAMS[Math.max(0, i - 1)], k = ease(seg(T, b[0], b[0] + .6));
  const z = lerp(a[2], b[2], k) * (1 + .012 * (T - b[0])), x = lerp(a[1], b[1], k);
  c.save(); c.beginPath(); c.rect(0, TOPH, W, H); c.clip(); c.translate(540, FLOOR); c.scale(z, z); c.translate(-x, 0); room(c); SCENE(c); c.restore();
  sky(c); c.fillStyle = GOLD; c.beginPath(); // волнистый золотой край неба
  const e = x => TOPH + Math.sin(x / 1080 * Math.PI * 6) * 12; c.save(); c.beginPath(); c.moveTo(0, TOPH - 60); for (let x = 0; x <= W; x += 12) c.lineTo(x, e(x)); c.lineTo(W, TOPH - 60); c.fillStyle = '#2b2a6b'; c.fill(); c.restore();
  c.strokeStyle = GOLD; c.lineWidth = 7; c.beginPath(); for (let x = -12; x <= W + 12; x += 12) c.lineTo(x, e(x)); c.stroke();
  teller(c); caption(c, T); if (typeof OVER === 'function') OVER(c);
}
