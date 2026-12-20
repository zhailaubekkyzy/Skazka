// node _engine/render.js <папка-рилса> <worker> <nWorkers>  -> <папка>/out/seg<worker>.mp4
// Запускать из marketing/reels, сервер: python3 -m http.server 8765 --bind 127.0.0.1 (из marketing/reels)
const {chromium}=require('playwright'); const {spawn}=require('child_process'); const fs=require('fs');
(async()=>{
  const reel=process.argv[2], wi=+process.argv[3], nw=+process.argv[4]; const out=`${reel}/out`; fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.goto(`http://127.0.0.1:8765/${reel}/index.html`);
  const {nf}=await p.evaluate('init()');
  if(wi===0){ const cues=await p.evaluate('cues()'); fs.writeFileSync(`${out}/cues.json`,JSON.stringify(cues)); }
  const per=Math.ceil(nf/nw), f0=wi*per, f1=Math.min(nf,f0+per);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p','-r','30',`${out}/seg${wi}.mp4`],{stdio:['pipe','inherit','inherit']});
  const t0=Date.now();
  for(let f=f0;f<f1;f++){
    const b64=await p.evaluate(`jpg(${f})`);
    if(!ff.stdin.write(Buffer.from(b64,'base64'))) await new Promise(r=>ff.stdin.once('drain',r));
    if((f-f0)%300===0) console.log(`w${wi} ${f-f0}/${f1-f0} ${((Date.now()-t0)/1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r=>ff.on('close',r)); await b.close(); console.log(`w${wi} done`);
})();
