// Обложка «Тетради»: из marketing/reels — node _tetrad/standart/cover.js _tetrad/имя  -> _tetrad/имя/media/cover.jpg (1080×1920; в сетке профиля видна середина 1080×1440)
// Берёт COVER из scenes.js: { title: [строки], mark: [номера строк под маркером], face: секунда в out/face.mp4, draw(c) — сцена, земля F, видно x 69–531 }
const { chromium } = require('playwright'), fs = require('fs'), { execFileSync } = require('child_process');
(async () => {
  const reel = process.argv[2]; fs.mkdirSync(`${reel}/media`, { recursive: true }); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(`http://127.0.0.1:8765/${reel}/index.html`); await p.evaluate('init(true)'); const face = await p.evaluate('COVER.face'); execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(face), '-i', `${reel}/out/face.mp4`, '-frames:v', '1', `${reel}/out/cover_face.png`]);
  const d = await p.evaluate(async () => {
    await loadImg('cf', 'out/cover_face.png?' + Date.now()); const c = ctx, G = 856, Z = 1.3; T = 20; BOIL = 3; c.setTransform(K, 0, 0, K, 0, 0); grid(c);
    c.save(); c.translate(300, G); c.scale(Z, Z); c.translate(-300, -F); COVER.draw(c); c.restore();
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; let size = 78; c.font = `700 ${size}px Lora`; const mw = Math.max(...COVER.title.map(s => c.measureText(s).width)); size = Math.min(78, size * 520 / mw); c.font = `700 ${size}px Lora`;
    COVER.title.forEach((s, i) => { const y = 362 + (3 - COVER.title.length) * 22 + i * size * 1.16, w = c.measureText(s).width; if (COVER.mark.includes(i)) stroke0(c, `M ${300 - w / 2 - 6} ${y - size * .28} L ${300 + w / 2 + 6} ${y - size * .32}`, 1, { col: '#FFD23F', w: size * .82, alpha: .75, one: true, amp: 1.5, hand: false }); c.fillStyle = TXT; c.fillText(s, 300, y); });
    // лицо маленьким кругом слева вверху, как в ролике (решение Томирис, 29.12.2026); логотип справа, его низ — на линии низа круга
    const x = 104, y = 212, r = 62; ink(c, circ(x, y, r + 4), '#fff', 4); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); c.drawImage(IMG.cf, x - r, y - r, r * 2, r * 2); c.restore(); L(c, circ(x, y, r + 1), 4.5);
    c.drawImage(IMG.logo, 186, y + r - 44, 44, 44); c.font = '700 25px Lora'; c.fillStyle = '#5b3a8c'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Мама, я в сказке!', 239, y + r - 21);
    return ctx.canvas.toDataURL('image/jpeg', .93).split(',')[1];
  });
  fs.writeFileSync(`${reel}/media/cover.jpg`, Buffer.from(d, 'base64')); console.log(`${reel}/media/cover.jpg`); await b.close();
})();
