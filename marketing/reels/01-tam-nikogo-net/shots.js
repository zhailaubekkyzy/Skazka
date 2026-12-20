const {chromium}=require('playwright');
(async()=>{const times=process.argv.slice(2).map(Number);
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{if(m.type()==='error')console.log('console:',m.text())});
await p.goto('file://'+process.cwd()+'/index.html'); const r=await p.evaluate('init()'); console.log('init',JSON.stringify(r));
for(const t of times){ const t1=Date.now(); await p.evaluate(`frame(${Math.round(t*30)})`); await p.locator('#c').screenshot({path:`shots/f${t}.png`}); console.log(t, Date.now()-t1,'ms'); }
await b.close();})();
