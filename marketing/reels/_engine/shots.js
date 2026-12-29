// node _engine/shots.js <папка-рилса> <сек> <сек> ...  -> <папка>/shots/f<сек>.png (время — по голосу)
const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{const reel=process.argv[2]; const times=process.argv.slice(3).map(Number); fs.mkdirSync(`${reel}/shots`,{recursive:true});
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('слов'))console.log('console:',m.text())});
await p.goto(`http://127.0.0.1:8765/${reel}/index.html`); const r=await p.evaluate('init()'); console.log('init',JSON.stringify(r));
for(const t of times){ await p.evaluate(`frame(${Math.round(t*30)})`); await p.locator('#c').screenshot({path:`${reel}/shots/f${t}.png`}); }
await b.close();})();
