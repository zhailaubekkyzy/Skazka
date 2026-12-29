# Монтаж двух видео Томирис для круга «Тетради»: паузы короче, речь быстрее без смены тембра, круг плавно следит за лицом (track.py).
# out/v1.mov, out/v2.mov, out/w1.json, out/w2.json, out/y1.json, out/y2.json -> out/voice.wav, out/face.mp4, words.js.  SPEED=1.35 python3 cut.py
import json, re, subprocess, os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/out'; sp = float(os.environ.get('SPEED', 1.35)); W0, H0, CH = 406, 720, 540
V = [f'{O}/v1.mov', f'{O}/v2.mov']; W = [json.load(open(f'{O}/w{k}.json')) for k in (1, 2)]
def sil(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'highpass=f=90,silencedetect=n=-33dB:d=0.16', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
S = [sil(v) for v in V]
# правки распознавания: слово -> верное время и текст
FIX = [{'хотела,@4.52': [4.52, 4.9, 'хотел,'], 'смочно@9.02': [9.02, 9.58, 'смачно'], 'Она@22.38': [22.95, 23.12, 'Она'], 'огласила,@23.08': [23.12, 23.64, 'гласила:'], 'лучше@41.74': [41.74, 42.16, 'лучше'],
        'мама@45.14': [45.14, 45.8, 'мама-кошка'], 'кошка@45.32': None, 'праздники@50.3': [50.3, 50.8, 'празднике'], 'Тётя@57.82': None, 'засмеялась.@58.68': None}, {'и@10.12': None}]
W = [[FIX[k].get(f'{s}@{a}', [a, b, s]) for a, b, s in W[k]] for k in (0, 1)]; W = [[q for q in w if q] for w in W]
used = [f for k in (0, 1) for f in FIX[k]]
A = [(.5, 57.42), (.55, 12.32)]  # «Тётя засмеялась» в конце первого видео — дубль, берём из второго
PAGE = [[7.04, 11.7, 17.97, 27.38, 35, 43.16, 49.75], [5.8]]
CUT = [[], []]  # вырезать внутри речи: (от, до)
NEED = .74  # пауза под перелистывание, с исходника
parts = []  # (видео, от, до, задом наперёд, лишний)
for k in (0, 1):
    a, b = A[k]; cur = a
    for s, e in S[k]:
        if e <= a + .05 or s >= b or s < a + .1 or e > b: continue
        if any(s - .1 < x < e + .1 for x in PAGE[k]):
            if e - s < NEED:  # короткую паузу удлиняем: туда-обратно по той же тишине, лицо не дёргается
                m0, m1 = s + .03, e - .03; n = math.ceil((NEED - (e - s)) / (m1 - m0) / 2); d = min(m1 - m0, (NEED - (e - s)) / 2 / n); parts.append((k, cur, m1, 0, 0))
                for _ in range(n): parts += [(k, m1 - d, m1, 1, 1), (k, m1 - d, m1, 0, 1)]
                cur = m1
            elif e - s > NEED: parts.append((k, cur, s + NEED * .55, 0, 0)); cur = e - NEED * .45
        elif e - s > .16: parts.append((k, cur, s + .088, 0, 0)); cur = e - .072
    parts.append((k, cur, b, 0, 0))
for k in (0, 1):  # вырезы внутри речи
    for x, y in CUT[k]: parts = [q for a in parts for q in ([(k, a[1], x, 0, 0), (k, y, a[2], 0, 0)] if a[0] == k and not a[4] and a[1] < x and y < a[2] else [(k, a[1], min(a[2], x), 0, 0)] if a[0] == k and not a[4] and a[1] < x < a[2] else [(k, max(a[1], y), a[2], 0, 0)] if a[0] == k and not a[4] and x <= a[1] < y < a[2] else [a]) if q[2] - q[1] > .001]
start = np.cumsum([0] + [b - a for _, a, b, _, _ in parts]); tot = start[-1]
def m(k, t):
    last = 0
    for (q, a, b, _, x), z in zip(parts, start):
        if q != k or x: continue
        if t < b: return (z + max(0, t - a)) / sp
        last = (z + b - a) / sp
    return last
# --- лицо: берём нужный исходный кадр для каждого момента, обрезаем по лицу, по бокам — настоящая стена из её кадра
Y = [json.load(open(f'{O}/y{k}.json')) for k in (1, 2)]; FPS = 30
raw = [np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'fps=30', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout, np.uint8).reshape(-1, H0, W0, 3) for v in V]
SC = 560 / CH; WW = round(W0 * SC); PD = 280 - WW // 2  # ширина живой картинки в круге и поля по бокам
plate = np.median(raw[0][::12], axis=0).astype(np.uint8); plate[:, -6:] = plate[:, -7:-6]; sw = 34; ls, rs = plate[:, 2:2 + sw], plate[:, -7 - sw:-7]
# поля чистые: ниже плеч и волос стена отражается вверх, провод на бирюзовой стене убран из полосы и дорисован один раз
rows = np.arange(H0); ls = ls[np.where(rows > 415, np.maximum(830 - rows, 130), rows)].copy()
# бирюзовая стена: фактура с чистого верха, яркость каждой строки — как у самого края кадра (без уха и волос)
edgeC = np.median(plate[:, -14:-8].astype(float), axis=1); q = (rows < 84) | ((rows > 150) & (rows < 395)); edgeC = np.stack([np.interp(rows, rows[q], edgeC[q, z]) for z in range(3)], 1); kr = np.hanning(41); kr /= kr.sum(); edgeC = np.stack([np.convolve(np.pad(edgeC[:, z], 20, 'edge'), kr, 'valid') for z in range(3)], 1)
tx = plate[:80, -7 - sw:-7].astype(float); tx -= tx.mean((0, 1)); rs = np.clip(edgeC[:, None] + tx[np.abs((rows + 79) % 158 - 79)], 0, 255); ls = np.asarray(Image.fromarray(ls).filter(ImageFilter.GaussianBlur(3)))
rs = rs.astype(np.uint8); n = math.ceil(PD / SC / sw) + 4
left = np.concatenate([ls if i % 2 else ls[:, ::-1] for i in range(n)][::-1], 1); right = np.concatenate([rs if i % 2 else rs[:, ::-1] for i in range(n)], 1); pw = math.ceil(PD / SC) + 80
wide = np.concatenate([left[:, -pw:], plate, right[:, :pw]], 1); WI = Image.fromarray(wide)
ImageDraw.Draw(WI).line([(pw + W0 - 14, 104), (pw + W0 + 40, 66), (pw + W0 + 110, 30)], fill=(104, 142, 150), width=9)
yy, xx = np.mgrid[0:560, 0:560]; ea = PD + 4 + 2 * np.sin(yy / 47); eb = PD + WW - 14 - 2 * np.sin(yy / 53 + 2); edge = np.clip(np.minimum((xx - ea) / 9, (eb - xx) / 9), 0, 1)[:, :, None]
LEAN = [(19.3, 19.75, 20.6, 21.0), None]  # наклонилась к краю кадра: (начало, полный сдвиг, конец сдвига, назад), секунды исходника
N = round(tot / sp * FPS); enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '560x560', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', f'{O}/face.mp4'], stdin=subprocess.PIPE)
for f in range(N):
    s = min((f + .5) / FPS * sp, tot - 1e-3); i = int(np.searchsorted(start, s, 'right') - 1); k, a, b, rev, _ = parts[i]; ts = b - (s - start[i]) if rev else a + s - start[i]
    y = float(np.clip(np.interp(ts * 6, np.arange(len(Y[k])), Y[k]) - 235, 0, H0 - CH)); im = Image.fromarray(raw[k][min(int(ts * 30), len(raw[k]) - 1)]).resize((WW, 560), Image.BICUBIC, box=(0, y, W0, y + CH))
    sh = 0 if not LEAN[k] else round((PD - 12) * float(np.interp(ts, LEAN[k], (0, 1, 1, 0)))); x0 = pw - (PD + sh) / SC; fr = np.asarray(WI.resize((560, 560), Image.BICUBIC, box=(x0, y, x0 + CH, y + CH)), np.float32).copy(); e = min(560, PD + sh + WW) - PD - sh; g = fr[:, PD + sh:PD + sh + e]; g += (np.asarray(im, np.float32)[:, :e] - g) * edge[:, PD:PD + e]; enc.stdin.write(fr.astype(np.uint8).tobytes())
enc.stdin.close(); enc.wait()
# --- звук
fl = []
for i, (k, a, b, rev, _) in enumerate(parts): fl.append(f'[{k}:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS{",areverse" if rev else ""},afade=t=in:d=0.008,afade=t=out:st={max(0, b - a - .008):.4f}:d=0.008[a{i}]')
fl.append(''.join(f'[a{i}]' for i in range(len(parts))) + f'concat=n={len(parts)}:v=0:a=1,atempo={sp},highpass=f=85,afftdn=nr=8:nf=-45,equalizer=f=3200:t=q:w=1.1:g=2.5,acompressor=threshold=-26dB:ratio=3.5:attack=6:release=140:makeup=3,loudnorm=I=-14:TP=-1.5:LRA=6[ao]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V[0], '-i', V[1], '-filter_complex', ';'.join(fl), '-map', '[ao]', '-ar', '48000', f'{O}/voice.wav'], check=True)
out = []
for k in (0, 1):
    for a, b, w in W[k]:
        for s, e in S[k]:
            if s - .05 <= a < e < b: a = e
            if a < s < b <= e + .05: b = s
        out.append([round(m(k, a), 2), round(m(k, b), 2), w])
open(f'{D}/words.js', 'w').write('// время каждого слова после монтажа (cut.py)\nconst WORDS = ' + json.dumps(out, ensure_ascii=False) + ', VDUR = %.2f;\n' % (tot / sp))
print('голос', round(tot / sp, 2), 'с; слов', len(out), 'правок', len(used)); print(' '.join(f'{w}@{a}' for a, b, w in out)); [print('!', p, q) for p, q in zip(out, out[1:]) if q[0] < p[0]]
