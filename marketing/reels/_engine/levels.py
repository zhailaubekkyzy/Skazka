# Громкость голоса 30 раз в секунду для живой дорожки слева вверху: python3 _engine/levels.py <папка-рилса>  → <папка>/levels.js
import subprocess, sys, glob, numpy as np
R=sys.argv[1].rstrip('/'); v=sorted(glob.glob(f'{R}/media/voice.*'))[0]
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',v,'-af','highpass=f=90','-ar','24000','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
h=800; n=len(a)//h; d=20*np.log10(np.sqrt((a[:n*h].reshape(n,h)**2).mean(1))+1e-9); top=np.percentile(d,97)
l=np.clip((d-top+26)/26,0,1)**1.3
open(f'{R}/levels.js','w').write('// громкость голоса, 30 раз в секунду (levels.py) — для живой дорожки drawVoice\nconst LEVELS = ['+','.join(f'{x:.2f}' for x in l)+'];\n'); print('кадров',n)
