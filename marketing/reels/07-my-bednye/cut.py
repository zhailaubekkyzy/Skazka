# Голос рилса №7: паузы короче, речь бодрее. python3 07-my-bednye/cut.py <исходный голос> <words.json>  (из marketing/reels)
# Пишет media/voice.wav, words.js и печатает фразы в новом времени.
import sys, json, subprocess, numpy as np
src, wj = sys.argv[1:3]; R='07-my-bednye'; SR=48000; SP=1.2; KEEP=.18; TH=-28
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',src,'-ar',str(SR),'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
h=SR//100; n=len(a)//h; r=20*np.log10(np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))+1e-9); pk=np.percentile(r,95); q=r<pk+TH+14
cuts=[]; i=0
while i<n:
    if q[i]:
        j=i
        while j<n and q[j]: j+=1
        d=(j-i)/100
        if d>KEEP+.04: cuts.append(((i/100)+KEEP*.55,(j/100)-KEEP*.45))
        i=j
    else: i+=1
out=[]; p=0; m=[]; t=0; x=int(.006*SR); f=np.linspace(0,1,x)
for s,e in cuts+[(len(a)/SR,)*2]:
    b=a[int(p*SR):int(s*SR)].copy()
    if len(b)>2*x: b[:x]*=f; b[-x:]*=f[::-1]
    m.append((p,s,t)); t+=len(b)/SR; out.append(b); p=e
def T(v):
    for s,e,o in m:
        if v<s: return o/SP
        if v<=e: return (o+v-s)/SP
    return t/SP
y=np.concatenate(out); subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',f'atempo={SP}',f'{R}/media/voice.wav'],input=y.astype(np.float32).tobytes(),check=True)
W=[[round(T(w[0]),2),round(T(w[1]),2),w[2]] for w in json.load(open(wj))]
open(f'{R}/words.js','w').write('// время каждого слова голоса (после cut.py) — для субтитров в такт\nconst WORDS = '+json.dumps(W,ensure_ascii=False)+';\n')
print('было',round(len(a)/SR,2),'стало',round(t/SP,2),'пауз',len(cuts)); print(' '.join(f'{w[0]}{w[2]}' for w in W))
