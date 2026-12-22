# Монтаж видео Томирис для круга «Два гнезда»: ответ мамы — отдельное третье видео, вставлено после вопроса Даны (GAP секунд, чуть медленнее: SP3); паузы короче, речь быстрее без смены тембра.
# python3 cut.py <видео1> <видео2> <words1.json> <words2.json> <видео3> <words3.json>  -> out/voice.wav, out/face.mp4, words.js
import json, re, subprocess, sys, os
D = os.path.dirname(os.path.abspath(__file__)); v1, v2, w1, w2 = sys.argv[1:5]; v3, w3 = sys.argv[5:7]; SP3 = 1.15; A3 = 0.0; SPEED = float(os.environ.get('SPEED', 1.38)); GAP = 3.5  # вместе с паузой ~0,5 с перед ответом мамы
def sil(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'highpass=f=90,silencedetect=n=-33dB:d=0.16', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
W = [json.load(open(w1)), json.load(open(w2))]
def glue(w):  # «из» + «-за», «мама» + «птица» — одно слово
    o = []
    for a, b, s in w:
        if o and (s.startswith('-') or (s.startswith('птица') and o[-1][2] == 'мама')): o[-1] = [o[-1][0], b, o[-1][2] + s]
        else: o.append([a, b, s])
    return o
W = [glue(w) for w in W]
S = [sil(v1), sil(v2)]
A = [(max(0, S[0][0][1] - .12) if S[0][0][0] < .1 else .2, 59.46), (max(0, S[1][0][1] - .12) if S[1][0][0] < .1 else .2, W[1][-1][1] + .1)]
PAGE = [[7.8, 13.52, 17.42, 25.8, 34.7, 43.12, 53.9], [8.92]]  # концы страниц: пауза под перелистывание
parts = []
for k in (0, 1):
    a, b = A[k]; cur = a
    for s, e in S[k]:
        if e <= a or s >= b or s < a + .1 or e > b: continue
        page = any(s - .3 < x < e + .3 for x in PAGE[k]); keep = .62 if page else .16
        if e - s > keep: parts.append((k, cur, s + keep * .55)); cur = e - keep * .45
    parts.append((k, cur, b))
tot = sum(b - a for _, a, b in parts); sp = SPEED; T1 = sum(b - a for k, a, b in parts if k == 0) / sp; print('после обрезки', round(tot, 1), 'скорость', round(sp, 3))
fl, o = [], []
for i, (k, a, b) in enumerate(parts):
    fl.append(f'[{k}:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}];[{k}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.012:.3f}:d=0.012[a{i}]'); o.append(f'[v{i}][a{i}]')
n0 = sum(k == 0 for k, _, _ in parts); n1 = len(parts) - n0
fl.append(''.join(o[:n0]) + f'concat=n={n0}:v=1:a=1[v1][a1];' + ''.join(o[n0:]) + f'concat=n={n1}:v=1:a=1[v2][a2];'
  f'[4:v]trim={A3}:{A3 + GAP * SP3:.3f},setpts=(PTS-STARTPTS)/{SP3}[g];[4:a]atrim={A3}:{A3 + GAP * SP3:.3f},asetpts=PTS-STARTPTS,atempo={SP3},afade=t=in:d=0.03,afade=t=out:st={GAP - .1:.2f}:d=0.1,apad=whole_dur={GAP},atrim=0:{GAP}[b3];'
  f'[a1]atempo={sp},apad=whole_dur={T1:.3f},atrim=0:{T1:.3f}[b1];[a2]atempo={sp}[b2];[b1][b3][b2]concat=n=3:v=0:a=1,highpass=f=85,afftdn=nr=8:nf=-45,equalizer=f=3200:t=q:w=1.1:g=2.5,acompressor=threshold=-26dB:ratio=3.5:attack=6:release=140:makeup=3,loudnorm=I=-14:TP=-1.5:LRA=6[ao];'
  f'[v1]setpts=PTS/{sp},fps=30,setsar=1[w1];[v2]setpts=PTS/{sp},fps=30,setsar=1[w2];[g]fps=30,setsar=1[wg];[w1][wg][w2]concat=n=3:v=1,crop=406:490:0:if(gte(t\\,{T1 + GAP:.3f})\\,74\\,36),scale=464:560,pad=560:560:48:0,format=yuva420p[y1];[2:v]format=gray[ma];[y1][ma]alphamerge[fg];[3:v]fps=30[bg];[bg][fg]overlay=0:0:shortest=1,format=yuv420p[vo]')
# бока круга: настоящая стена из её же кадра (верхние углы), волосы не размазываем (решение Томирис 22.12.2026)
import math
from PIL import Image, ImageFilter
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '5', '-i', v2, '-frames:v', '1', f'{D}/out/wall0.png'], check=True); f0 = Image.open(f'{D}/out/wall0.png').convert('RGB')
wall = Image.new('RGB', (560, 560), (152, 197, 204))
for box, x0 in (((0, 2, 46, 80), 0), ((360, 2, 406, 96), 500)):
    t = f0.crop(box).resize((60, round((box[3] - box[1]) * 1.3)), Image.LANCZOS).transpose(Image.FLIP_LEFT_RIGHT); y = 0; k = 0
    while y < 560: wall.paste(t if k % 2 == 0 else t.transpose(Image.FLIP_TOP_BOTTOM), (x0, y)); y += t.height; k += 1
sh = Image.new('L', (1, 560)); sh.putdata([int(255 - 38 * yy / 560) for yy in range(560)]); wall = Image.composite(wall, Image.new('RGB', wall.size, (0, 0, 0)), sh.resize((560, 560))); wall.save(f'{D}/out/wall.png')
q = Image.new('L', (560, 560)); px = q.load()
for yy in range(560):
    a = 51 + 3 * math.sin(yy / 47) + 2 * math.sin(yy / 19 + 1); b = 508 - 3 * math.sin(yy / 53 + 2) - 2 * math.sin(yy / 17)
    for xx in range(560): px[xx, yy] = int(255 * max(0, min(1, (xx - a) / 5, (b - xx) / 5)))
q.save(f'{D}/out/edge.png')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v1, '-i', v2, '-loop', '1', '-i', f'{D}/out/edge.png', '-loop', '1', '-i', f'{D}/out/wall.png', '-i', v3, '-filter_complex', ';'.join(fl), '-map', '[vo]', '-t', f'{T1 + GAP + sum(b - a for k, a, b in parts if k) / sp:.3f}', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', f'{D}/out/face.mp4', '-map', '[ao]', '-ar', '48000', f'{D}/out/voice.wav'], check=True)
def m(k, t):
    x = 0; last = 0
    for q, a, b in parts:
        if q == k and t < b: return (x + max(0, t - a)) / sp + (GAP if k else 0)
        x += b - a
        if q == k: last = x / sp + (GAP if k else 0)
    return last
out = []
for k in (0, 1):
    for a, b, w in W[k]:
        for s, e in S[k]:
            if s - .05 <= a < e < b: a = e
            if a < s < b <= e + .05: b = s
        out.append([round(m(k, a), 2), round(m(k, b), 2), w])
    if k == 0:
        for a, b, w in glue(json.load(open(w3))): out.append([round(T1 + (a - A3) / SP3, 2), round(T1 + (b - A3) / SP3, 2), w])
open(f'{D}/words.js', 'w').write('// время каждого слова после монтажа (cut.py)\nconst WORDS = ' + json.dumps(out, ensure_ascii=False) + ', VDUR = %.2f;\n' % (tot / sp + GAP)); print(len(out), out[-1])
