# Монтаж видео Томирис для круга: срезает края, повтор «успокоиться», длинные паузы; чуть ускоряет без смены тембра.
# python3 cut.py <видео1> <видео2> <words1.json> <words2.json>  -> out/voice.wav, out/face.mp4, words.js
import json, re, subprocess, sys, os
D = os.path.dirname(os.path.abspath(__file__)); v1, v2, w1, w2 = sys.argv[1:5]; LIMIT = 58.0
def sil(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'highpass=f=90,silencedetect=n=-36dB:d=0.3', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
W = [json.load(open(w1)), json.load(open(w2))]
assert W[0][-1][2].startswith('успокоить') and W[1][0][2].startswith('Успокоиться')
S = [sil(v1), sil(v2)]
A = [(1.27, W[0][-1][0] - .01), (.74, 22.80)]  # первое видео — до обрыва «успокоиться», второе — с целого слова
W[0].pop(); ends = [7.78, 14.7, 19.75, 31.3, 40.7, 52.2]; ends2 = [1.7, 9.1, 17.14]  # концы страниц: пауза под перелистывание
parts = []
for k in (0, 1):
    a, b = A[k]; cur = a
    for s, e in S[k]:
        if e <= a or s >= b or s < a + .1 or e > b: continue
        page = any(abs(s - x) < .35 for x in (ends if k == 0 else ends2)); keep = .62 if page else .55 if k == 0 and 45 < s < 47 else .18
        if e - s > keep: parts.append((k, cur, s + keep * .55)); cur = e - keep * .45
    parts.append((k, cur, b))
tot = sum(b - a for _, a, b in parts); sp = max(1, tot / LIMIT); print('после обрезки', round(tot, 1), 'скорость', round(sp, 3))
fl, o = [], []
for i, (k, a, b) in enumerate(parts):
    fl.append(f'[{k}:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];[{k}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.012:.3f}:d=0.012[a{i}]'); o.append(f'[v{i}][a{i}]')
# лицо занимает всю ширину кадра: чтобы подбородок и лоб вошли в круг, бока достраиваем размытым продолжением того же кадра
fl.append(''.join(o) + f'concat=n={len(parts)}:v=1:a=1[v][a];[a]atempo={sp:.4f},highpass=f=85,afftdn=nr=8:nf=-45,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=160:makeup=2,loudnorm=I=-16:TP=-2:LRA=9[ao];'
  f'[v]setpts=PTS/{sp:.4f},fps=30,crop=406:512:0:6,scale=444:560,split[q0][q1];[q1]crop=58:560:386:0,hflip[hl];[q0]pad=560:560:58:0,fillborders=right=58:mode=mirror[q2];[q2][hl]overlay=0:0,split[x][y];[x]gblur=sigma=7[bg];[y]format=yuva420p,geq=lum=\'p(X,Y)\':cb=\'cb(X,Y)\':cr=\'cr(X,Y)\':a=\'255*clip((min(X,W-1-X)-58)/26,0,1)\'[fg];[bg][fg]overlay=0:0,format=yuv420p[vo]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v1, '-i', v2, '-filter_complex', ';'.join(fl), '-map', '[vo]', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', f'{D}/out/face.mp4', '-map', '[ao]', '-ar', '48000', f'{D}/out/voice.wav'], check=True)
def m(k, t):
    x = 0
    for q, a, b in parts:
        if q == k and t < b: return (x + max(0, t - a)) / sp
        x += b - a
        if q == k and t >= b: last = x / sp
    return last
out = []
for k in (0, 1):
    for a, b, w in W[k]:
        for s, e in S[k]:
            if s - .05 <= a < e < b: a = e
            if a < s < b <= e + .05: b = s
        out.append([round(m(k, a), 2), round(m(k, b), 2), w])
FIX = {'нет».': (None, 9.66), 'меньше.': (None, 36.6), 'Когда': (37.05, None), 'вдох': (31.35, None)}  # уточнено по паузам
for q in out:
    if q[2] in FIX: q[0] = FIX[q[2]][0] or q[0]; q[1] = FIX[q[2]][1] or q[1]
open(f'{D}/words.js', 'w').write('// время каждого слова после монтажа (cut.py)\nconst WORDS = ' + json.dumps(out, ensure_ascii=False) + ', VDUR = %.2f;\n' % (tot / sp)); print(len(out), out[-1])
