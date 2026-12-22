# Монтаж видео Томирис для круга «Санжар и кристалл»: повтор про наставника в конце первого видео убран, паузы короче, речь быстрее без смены тембра.
# python3 cut.py <видео1> <видео2> <words1.json> <words2.json>  -> out/voice.wav, out/face.mp4, words.js
import json, re, subprocess, sys, os
D = os.path.dirname(os.path.abspath(__file__)); v1, v2, w1, w2 = sys.argv[1:5]; LIMIT = float(os.environ.get('LIMIT', 59.0))
def sil(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'highpass=f=90,silencedetect=n=-33dB:d=0.16', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
W = [json.load(open(w1)), json.load(open(w2))]
cutw = next(i for i, w in enumerate(W[0]) if w[2] == 'Наставник'); W[0] = W[0][:cutw]
S = [sil(v1), sil(v2)]
A = [(.30, W[0][-1][1] + .28), (.88, W[1][-1][1] + .1)]
PAGE = [[9.84, 18.68, 29.04, 36.48, 46.82, 99], [10.72, 20.64, 29.08]]  # концы страниц: пауза под перелистывание
parts = []
for k in (0, 1):
    a, b = A[k]; cur = a
    for s, e in S[k]:
        if e <= a or s >= b or s < a + .1 or e > b: continue
        page = any(s - .3 < x < e + .3 for x in PAGE[k]); keep = .62 if page else .16
        if e - s > keep: parts.append((k, cur, s + keep * .55)); cur = e - keep * .45
    parts.append((k, cur, b))
tot = sum(b - a for _, a, b in parts); sp = max(1, tot / LIMIT); print('после обрезки', round(tot, 1), 'скорость', round(sp, 3))
fl, o = [], []
for i, (k, a, b) in enumerate(parts):
    fl.append(f'[{k}:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];[{k}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.012:.3f}:d=0.012[a{i}]'); o.append(f'[v{i}][a{i}]')
fl.append(''.join(o) + f'concat=n={len(parts)}:v=1:a=1[v][a];[a]atempo={sp:.4f},highpass=f=85,afftdn=nr=8:nf=-45,equalizer=f=3200:t=q:w=1.1:g=2.5,acompressor=threshold=-26dB:ratio=3.5:attack=6:release=140:makeup=3,loudnorm=I=-14:TP=-1.5:LRA=6[ao];'
  f'[v]setpts=PTS/{sp:.4f},fps=30,crop=406:490:0:42,scale=464:560,pad=560:560:48:0,fillborders=left=48:right=48:mode=smear,split[x][y];[x]gblur=sigma=11[bg];[y]format=yuva420p[y1];[2:v]format=gray[ma];[y1][ma]alphamerge[fg];[bg][fg]overlay=0:0:shortest=1,format=yuv420p[vo]')
from PIL import Image
q = Image.new('L', (560, 1)); q.putdata([int(255 * min(1, max(0, (min(x, 559 - x) - 50) / 26))) for x in range(560)]); q.resize((560, 560)).save(f'{D}/out/edge.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v1, '-i', v2, '-loop', '1', '-i', f'{D}/out/edge.png', '-filter_complex', ';'.join(fl), '-map', '[vo]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', f'{D}/out/face.mp4', '-map', '[ao]', '-ar', '48000', f'{D}/out/voice.wav'], check=True)
def m(k, t):
    x = 0; last = 0
    for q, a, b in parts:
        if q == k and t < b: return (x + max(0, t - a)) / sp
        x += b - a
        if q == k: last = x / sp
    return last
out = []
for k in (0, 1):
    for a, b, w in W[k]:
        for s, e in S[k]:
            if s - .05 <= a < e < b: a = e
            if a < s < b <= e + .05: b = s
        out.append([round(m(k, a), 2), round(m(k, b), 2), w])
open(f'{D}/words.js', 'w').write('// время каждого слова после монтажа (cut.py)\nconst WORDS = ' + json.dumps(out, ensure_ascii=False) + ', VDUR = %.2f;\n' % (tot / sp)); print(len(out), out[-1])
