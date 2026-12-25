// Рисует картинки и страницы книжки: node 09-draznyat/img/art.js (из marketing/reels, сервер 8765)
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:8765/09-draznyat/index.html');await p.evaluate('init(true)');
for(const m of ['toy','boy']){const d=await p.evaluate(m=>{T=3;const S=1008,v=document.createElement('canvas');v.width=v.height=S;const c=v.getContext('2d');
 let g=c.createLinearGradient(0,0,0,S);g.addColorStop(0,'#2a2f6b');g.addColorStop(.42,'#8a5aa0');g.addColorStop(.66,'#f0a07e');g.addColorStop(1,'#f8d38f');c.fillStyle=g;c.fillRect(0,0,S,S);
 g=c.createRadialGradient(330,560,20,330,560,460);g.addColorStop(0,'rgba(255,236,170,.75)');g.addColorStop(1,'rgba(255,236,170,0)');c.fillStyle=g;c.fillRect(0,0,S,S);
 for(let i=0;i<34;i++)sparkle(c,hash(i*3.1)*S,hash(i*7.7)*380,5+hash(i)*9,.9,'#FFE9A8');
 const hill=(y,a,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,S);for(let x=0;x<=S;x+=12)c.lineTo(x,y+Math.sin(x/170+a)*34);c.lineTo(S,S);c.fill();};
 hill(660,1,'#7b5a93');c.save();c.translate(0,0);school(c,250,690,.62,1);c.restore();hill(720,2.4,'#5a4a86');
 for(const[x,y,r,k]of[[60,640,70,'#d9713f'],[470,680,52,'#e59a3c'],[930,690,66,'#c85a4a']]){c.fillStyle='#5a3826';c.fillRect(x-7,y,14,110);c.fillStyle=k;for(let i=0;i<9;i++){c.beginPath();c.arc(x+Math.cos(i*.7)*r*.6,y+Math.sin(i*.7)*r*.5,r*.62,0,7);c.fill();}}
 hill(850,.4,'#3b356e');
 // ветка и ворон
 c.strokeStyle='#4a2f22';c.lineCap='round';c.lineWidth=34;c.beginPath();c.moveTo(1020,560);c.quadraticCurveTo(800,640,560,600);c.stroke();c.lineWidth=16;c.beginPath();c.moveTo(860,612);c.quadraticCurveTo(840,690,790,720);c.stroke();
 for(let i=0;i<13;i++){const x=580+hash(i*2.3)*420,y=590+hash(i*5.9)*90;c.save();c.translate(x,y);c.rotate(hash(i)*6);c.fillStyle=['#e59a3c','#d9713f','#f3c552'][i%3];c.beginPath();c.ellipse(0,0,22,11,0,0,7);c.fill();c.restore();}
 raven(c,740,370,1.05,1,{look:[-.8,.6]});
 if(m==='boy'){c.save();c.translate(330,690);c.scale(1.18,1.18);const F=(d,k)=>{c.fillStyle=k;c.fill(new Path2D(d));};F('M -66 70 C -76 60 76 60 66 70 L 70 170 C 60 186 -60 186 -70 170 Z','#e0453c');F(KID.torsoF,'#a78bf0');F(KID.legsF,'#7f6ad0');F(KID.ears+' Z','#f3c9a8');F(KID.headF,'#f8d6b8');F(KID.hairF,'#3a2a20');c.restore();drawKid(c,330,690,1.18,{pose:'stand',mood:'happy',look:[.9,-.8],noBlink:true});kidExtras(c,330,690,1.18,{backpack:true});}
 else{c.save();c.shadowColor='#fff';c.shadowBlur=0;const o=document.createElement('canvas');o.width=o.height=S;const q=o.getContext('2d');drawBunny(q,330,760,1.7,{p:1,mood:'happy',look:[.9,-.8]});
  // белая подложка по контуру
  const im=q.getImageData(0,0,S,S),A=new Uint8Array(S*S),st=[0];const D=im.data;A[0]=1;while(st.length){const i=st.pop(),x=i%S,y=i/S|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=S||Y>=S)continue;const j=Y*S+X;if(A[j]||D[j*4+3]>120)continue;A[j]=1;st.push(j);}}
  const u=c.getImageData(0,0,S,S);for(let i=0;i<S*S;i++)if(!A[i]){u.data[i*4]=255;u.data[i*4+1]=250;u.data[i*4+2]=240;}c.putImageData(u,0,0);c.drawImage(o,0,0);c.restore();}
 for(let i=0;i<9;i++)sparkle(c,430+i*26,600-Math.sin(i/8*3.1)*90,10+hash(i)*10,1,'#FFE27A');
 for(let i=0;i<9000;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(40,20,60,.05)';c.fillRect(hash(i)*S,hash(i+.5)*S,2.5,2.5);}
 return v.toDataURL('image/jpeg',.93).slice(23)},m);fs.writeFileSync(`09-draznyat/img/art-${m}.jpg`,Buffer.from(d,'base64'));}
const q=await b.newPage({viewport:{width:336,height:482},deviceScaleFactor:3});for(const m of['toy','boy']){await q.goto('http://127.0.0.1:8765/09-draznyat/img/page.html?'+m);await q.waitForTimeout(500);await q.screenshot({path:`09-draznyat/img/page-${m}.jpg`,type:'jpeg',quality:93});}await b.close();})();
