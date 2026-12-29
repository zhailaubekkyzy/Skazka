# Монтаж двух видео Томирис для круга «Ёжик и солнышко»: паузы короче, речь быстрее без смены тембра, круг плавно следит за лицом (track.py).
# out/v1.mov, out/v2.mov, out/w1.json, out/w2.json, out/y1.json, out/y2.json -> out/voice.wav, out/face.mp4, words.js.  SPEED=1.35 python3 cut.py
import json, re, subprocess, os, math, numpy as np
from PIL import Image
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/out'; sp = float(os.environ.get('SPEED', 1.35)); W0, H0, CH = 406, 720, 490
V = [f'{O}/v1.mov', f'{O}/v2.mov']; W = [json.load(open(f'{O}/w{k}.json')) for k in (1, 2)]
def sil(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'highpass=f=90,silencedetect=n=-33dB:d=0.16', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([-\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
S = [sil(v) for v in V]
# правки распознавания: слово -> верное время и текст
FIX = [{'У@0.0': [1.55, 1.75, 'У'], 'Амира@1.7': [1.92, 2.44, 'Амира'], 'от@21.6': [21.6, 22.0, 'Адель'], 'Эльфа@21.88': None, 'Бер@22.18': [22.0, 22.44, 'Фабер'], 'Элэйн@22.66': [22.66, 23.16, 'Элейн'],
        'больше@17.28': [17.28, 18.05, 'больше'], 'не@17.94': [18.74, 18.9, 'не'], 'можно@27.12': [27.41, 28.02, 'можно'], 'обижать@27.8': [28.35, 29.08, 'обижать'], 'нельзя.@29.02': [29.27, 29.72, 'нельзя'], 'сестрёнку.@53.64': [53.64, 54.07, 'сестрёнку'],
        'Мама@54.38': [54.9, 55.3, 'Мама'], 'теперь@40.34': [40.3, 40.58, 'теперь'], 'можно@56.86': [57.14, 57.72, 'можно'], 'щипать@57.54': [57.93, 58.7, 'щипать'], 'нельзя.@58.7': [59.3, 59.77, 'нельзя']},
       {'а@0.0': [.52, .92, 'А'], 'люблю@0.98': [.92, 1.22, 'люблю'], 'его@10.3': [10.67, 11.01, 'его'], 'напишите@10.94': [11.31, 11.94, 'Напишите'], 'герой@14.66': [14.89, 15.4, 'герой'], 'ваш@15.38': [15.95, 16.35, 'ваш'], 'ребенок@16.16': [16.57, 17.02, 'ребёнок']}]
W = [[FIX[k].get(f'{s}@{a}', [a, b, s]) for a, b, s in W[k]] for k in (0, 1)]; W = [[q for q in w if q] for w in W]
used = [f for k in (0, 1) for f in FIX[k]]
A = [(1.45, 59.86), (.4, 17.14)]
PAGE = [[6.85, 11.0, 19.5, 29.9, 37.5, 49.7, 54.5], [2.5, 11.15]]; NEED = .74  # пауза под перелистывание, с исходника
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
wall0 = Image.fromarray(raw[0][150]); wall = Image.new('RGB', (560, 560)); t = wall0.crop((6, 215, 52, 262)).resize((60, 61), Image.LANCZOS)
for x0 in (0, 500):
    y = k = 0
    while y < 560: wall.paste(t if k % 2 == 0 else t.transpose(Image.FLIP_TOP_BOTTOM), (x0, y)); y += 61; k += 1
wall = np.asarray(wall, np.float32) * np.linspace(1, .86, 560)[:, None, None]
yy, xx = np.mgrid[0:560, 0:560]; ea = 51 + 3 * np.sin(yy / 47) + 2 * np.sin(yy / 19 + 1); eb = 508 - 3 * np.sin(yy / 53 + 2) - 2 * np.sin(yy / 17); edge = np.clip(np.minimum((xx - ea) / 5, (eb - xx) / 5), 0, 1)[:, :, None]
N = round(tot / sp * FPS); enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '560x560', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', f'{O}/face.mp4'], stdin=subprocess.PIPE)
for f in range(N):
    s = min((f + .5) / FPS * sp, tot - 1e-3); i = int(np.searchsorted(start, s, 'right') - 1); k, a, b, rev, _ = parts[i]; ts = b - (s - start[i]) if rev else a + s - start[i]
    y = float(np.clip(np.interp(ts * 6, np.arange(len(Y[k])), Y[k]) - 240, 0, H0 - CH)); im = Image.fromarray(raw[k][min(int(ts * 30), len(raw[k]) - 1)]).resize((464, 560), Image.BICUBIC, box=(0, y, W0, y + CH))
    fr = wall.copy(); g = fr[:, 48:512]; g += (np.asarray(im, np.float32) - g) * edge[:, 48:512]; enc.stdin.write(fr.astype(np.uint8).tobytes())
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
