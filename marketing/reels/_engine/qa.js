// Автопроверка кадров: node _engine/qa.js <папка-рилса>  -> JSON в stdout
// 1) застывшие места: кадр почти не меняется дольше 2,5 с (без руки и зерна — только сам рисунок)
// 2) безопасная зона Instagram: рисунок заходит под кнопки справа, под шапку сверху или под подпись снизу
// 3) рука закрывает субтитры
const {chromium}=require('playwright');
(async()=>{const reel=process.argv[2];
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.error('ERR',e.message));
await p.goto(`http://127.0.0.1:8765/${reel}/index.html`); await p.evaluate('init()');
const r=await p.evaluate(()=>{
  const step=Math.round(FPS/4), w=108, h=192; const sm=document.createElement('canvas'); sm.width=w; sm.height=h; const sc=sm.getContext('2d',{willReadFrequently:true});
  let prev=null, still=0, stillFrom=0; const freezes=[], zones=[], handSubs=[];
  const ZONES=[['справа, под кнопками лайка/комментариев',930,900,1080,1700],['сверху, под шапкой Instagram',0,0,1080,190],['снизу, под подписью к ролику',0,1600,1080,1920]];
  const busy=t=>{for(const s of SUBT_V) if(t>=s[0]&&t<s[1]) return true; return false;};
  QA=true;
  for(let f=0; f<NF; f+=step){
    const t=f/FPS; frame(f);
    sc.drawImage(cv,0,0,w,h); const d=sc.getImageData(0,0,w,h).data;
    if(prev){ let s=0; for(let i=0;i<d.length;i+=4) s+=Math.abs(d[i]-prev[i])+Math.abs(d[i+1]-prev[i+1])+Math.abs(d[i+2]-prev[i+2]);
      const diff=s/(w*h*3);
      if(diff<.75){ if(!still) stillFrom=t-step/FPS; still++; } else { if(still&&t-stillFrom>2.5) freezes.push([+stillFrom.toFixed(1),+t.toFixed(1)]); still=0; } }
    prev=d;
    // тёмные пиксели (контур/текст) в опасных зонах — на полном кадре
    for(const [name,x0,y0,x1,y1] of ZONES){ const id=ctx.getImageData(x0,y0,x1-x0,y1-y0).data; let n=0; for(let i=0;i<id.length;i+=16){ const L=id[i]*.3+id[i+1]*.59+id[i+2]*.11; if(L<95) n++; }
      if(n>60){ const last=zones.filter(z=>z.zone===name).pop(); if(last&&t-last.to<.6) last.to=+t.toFixed(1); else zones.push({zone:name,from:+t.toFixed(1),to:+t.toFixed(1)}); } }
    const hh=HT&&HT[f]; if(hh&&hh.vis&&busy(f/FPS)&&hh.y>1250&&hh.y<1600&&hh.x<940){ const last=handSubs[handSubs.length-1]; if(last&&t-last[1]<.6) last[1]=+t.toFixed(1); else handSubs.push([+t.toFixed(1),+t.toFixed(1)]); }
  }
  if(still&&NF/FPS-stillFrom>2.5) freezes.push([+stillFrom.toFixed(1),+(NF/FPS).toFixed(1),'конец']);
  QA=false;
  return {dur:+(NF/FPS).toFixed(2), freezes, zones:zones.filter(z=>z.to-z.from>=.5).sort((a,b)=>a.from-b.from), handOverSubs:handSubs.filter(x=>x[1]-x[0]>=.5)};
});
console.log(JSON.stringify(r)); await b.close();})();
