# Где лицо по вертикали: ищем оправу очков в каждом 5-м кадре -> out/y1.json, out/y2.json (верх кадра круга, плавно)
import subprocess, json, sys, os, numpy as np, cv2
D = os.path.dirname(os.path.abspath(__file__)) + '/out'
def fr(v): r = subprocess.run(['ffmpeg', '-v', 'error', '-i', v, '-vf', 'fps=6,scale=203:360', '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], capture_output=True).stdout; return np.frombuffer(r, np.uint8).reshape(-1, 360, 203)
A, B = fr(f'{D}/v1.mov'), fr(f'{D}/v2.mov')
box = (30, 152, 172, 212)  # x0, y0, x1, y1 оправы в половинном размере, видео 1, 17-я секунда
T = [A[102][box[1]:box[3], box[0]:box[2]]]
for k, F in ((1, A), (2, B)):
    ys, sc = [], []
    for f in F:
        best = max(((cv2.matchTemplate(f, cv2.resize(T[0], None, fx=s, fy=s), cv2.TM_CCOEFF_NORMED), s) for s in (.84, .92, 1, 1.08, 1.16)), key=lambda q: q[0].max())
        _, v, _, (x, y) = cv2.minMaxLoc(best[0]); ys.append((y + 30 * best[1]) * 2); sc.append(v)  # центр оправы, px исходника
    ys = np.array(ys, float); sc = np.array(sc); ok = sc > .45; i = np.arange(len(ys)); ys = np.interp(i, i[ok], ys[ok])
    med = np.array([np.median(ys[max(0, j - 3):j + 4]) for j in i]); g = np.exp(-(np.arange(-9, 10) / 4.) ** 2 / 2); g /= g.sum(); s = np.convolve(np.pad(med, 9, 'edge'), g, 'valid')
    json.dump([round(float(q), 1) for q in s], open(f'{D}/y{k}.json', 'w')); print(k, len(s), 'плохих', int((~ok).sum()), 'очки y', [int(q) for q in s[::12]])
