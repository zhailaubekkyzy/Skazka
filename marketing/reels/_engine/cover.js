// Обложка рилса: node _engine/cover.js <папка-рилса> [сек]  -> <папка>/media/cover.jpg (1080×1920)
// Текст и кадр — из COVER в scenes.js. Середина 1080×1440 видна в сетке профиля.
const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{const reel=process.argv[2]; const t=process.argv[3]; fs.mkdirSync(`${reel}/media`,{recursive:true});
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(`http://127.0.0.1:8765/${reel}/index.html`); await p.evaluate('init(true)');
const d=await p.evaluate(`cover(${t===undefined?'undefined':Number(t)})`);
fs.writeFileSync(`${reel}/media/cover.jpg`,Buffer.from(d,'base64')); console.log(`${reel}/media/cover.jpg`); await b.close();})();
