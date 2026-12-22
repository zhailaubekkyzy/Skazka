# Звук ролика: скрип маркера по движению руки, эффекты по меткам, музыка по разделам.
# python3 audio.py out/cues.json out/
import json, sys, wave
import numpy as np

SR = 48000
cues = json.load(open(sys.argv[1])); OUT = sys.argv[2]
DUR = cues['dur']; N = int(DUR * SR)
rng = np.random.default_rng(7)

def bandnoise(n, lo, hi, seed=None):
    r = np.random.default_rng(seed) if seed is not None else rng
    x = r.standard_normal(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR)
    m = ((f >= lo) & (f <= hi)).astype(float)
    # мягкие края
    m = np.convolve(m, np.hanning(41) / np.hanning(41).sum(), 'same')
    y = np.fft.irfft(X * m, n); return y / (np.abs(y).max() + 1e-9)

def env_adsr(n, a=.005, d=.1, s=0., r=.05):
    t = np.arange(n) / SR; e = np.ones(n)
    e = np.where(t < a, t / a, e)
    dec = np.exp(-(t - a) / max(d, 1e-4)); e = np.where(t >= a, s + (1 - s) * dec, e)
    rel = np.clip((n / SR - t) / r, 0, 1); return e * rel

def add(buf, t, x, g=1.0):
    i = int(t * SR)
    if i >= len(buf): return
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g

def tone(freq, dur, partials=((1, 1),), decay=.6, vib=0, vibf=5, a=.004):
    n = int(dur * SR); t = np.arange(n) / SR
    f = freq * (1 + vib * np.sin(2 * np.pi * vibf * t)) if vib else np.full(n, freq)
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum(amp * np.sin(ph * k) * np.exp(-t / (decay / (1 + .6 * (k - 1)))) for k, amp in partials)
    return y * np.clip(t / a, 0, 1) * np.clip((dur - t) / .02, 0, 1)

def sweep(f0, f1, dur, shape='exp', partials=((1, 1),)):
    n = int(dur * SR); t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur) if shape == 'exp' else f0 + (f1 - f0) * t / dur
    ph = 2 * np.pi * np.cumsum(f) / SR
    return sum(a * np.sin(ph * k) for k, a in partials)

def bell(freq, dur=1.6, g=1.0):
    return g * tone(freq, dur, ((1, 1), (2.76, .35), (5.4, .12), (2.0, .2)), decay=dur * .45, a=.002)

def pluck(freq, dur=.7, bright=1.0):
    return tone(freq, dur, ((1, 1), (2, .5 * bright), (3, .25 * bright), (4, .12 * bright)), decay=.22, a=.003)

def pad(freqs, dur, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for fq in freqs:
        for det in (-.004, 0, .004):
            y += np.sin(2 * np.pi * fq * (1 + det) * t + rng.uniform(0, 6)) * .5 + np.sin(4 * np.pi * fq * (1 + det) * t) * .12
    e = np.clip(t / .8, 0, 1) * np.clip((dur - t) / .8, 0, 1)
    return y * e * g / len(freqs)

def reverb(x, sec=1.2, wet=.25):
    n = int(sec * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR / (sec / 5))
    ir = ir / np.sqrt((ir ** 2).sum())
    L = len(x) + n; F = 1 << (L - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, F) * np.fft.rfft(ir, F), F)[:len(x)]
    return x * (1 - wet) + y * wet * 3

nn = lambda m: 440 * 2 ** ((m - 69) / 12)  # MIDI -> Гц

# ---------------- 1. скрип маркера/карандаша по траектории руки ----------------
pens = cues['pens']; FPSv = 30
nf = len(pens)
spd = np.zeros(nf); kind = np.zeros(nf)  # 1 marker, 2 pencil
for i in range(1, nf):
    a, b = pens[i - 1], pens[i]
    if b and a:
        spd[i] = np.hypot(b[0] - a[0], b[1] - a[1])
        kind[i] = 2 if b[2] == 'pencil' else 1
env_m = np.clip(spd / 22, 0, 1) ** .7 * (kind == 1)
env_p = np.clip(spd / 18, 0, 1) ** .7 * (kind == 2)
def upsample(e):
    e = np.convolve(e, np.ones(3) / 3, 'same')
    return np.interp(np.arange(N) / SR * FPSv, np.arange(nf), e)
em, ep = upsample(env_m), upsample(env_p)
flutter = 0.6 + 0.4 * np.abs(bandnoise(N, 8, 40, 1))
scratch = bandnoise(N, 1400, 5200, 2) * em * flutter * .22 + bandnoise(N, 300, 900, 3) * em * .05
grain = bandnoise(N, 2500, 9000, 4) * (rng.random(N) < .25)
scratch += grain * ep * .16 + bandnoise(N, 3000, 8000, 5) * ep * .06
sfx = scratch

# ---------------- 2. эффекты ----------------
def S(type_, v):
    if type_ == 'pop':
        y = tone(620, .09, ((1, 1),), decay=.04); add(y, 0, sweep(500, 900, .08) * env_adsr(int(.08 * SR), d=.03)); return y * .35 * v
    if type_ == 'tape':
        n = int(.32 * SR); x = bandnoise(n, 800, 7000) * env_adsr(n, a=.01, d=.2) * (rng.random(n) < .5)
        y = x * .3; add(y, 0, tone(90, .12, decay=.05) * .3); return y
    if type_ == 'chime':
        sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; m = 79 + sc[int(v) % len(sc)]
        y = bell(nn(m), 1.8, .22); add(y, 0, bell(nn(m + 12), 1.2, .07)); return y
    if type_ == 'magic':
        y = np.zeros(int(1.6 * SR))
        for k, m in enumerate([84, 88, 91, 96, 100, 103]):
            add(y, k * .07, bell(nn(m), 1.2, .12))
        n = len(y); y += bandnoise(n, 6000, 12000) * env_adsr(n, a=.3, d=.6) * .05; return y
    if type_ == 'whoosh':
        n = int(.75 * SR); t = np.arange(n) / n
        return bandnoise(n, 200, 2500) * np.sin(np.pi * t) ** 2 * .22
    if type_ == 'crisp':  # хрустящий лист: подцепили край -> сгиб с частым хрустом -> лист лёг
        n = int(1.25 * SR); t = np.arange(n) / SR; y = np.zeros(n)
        body = np.interp(t, [0, .06, .2, .5, .8, .98, 1.1, 1.25], [0, .35, .2, .6, .8, .5, .1, 0])
        y += bandnoise(n, 1200, 9000) * body * (.35 + .65 * np.abs(bandnoise(n, 6, 45))) * .2
        nb = bandnoise(SR, 1800, 13000)
        for _ in range(260):  # мелкие надломы бумаги
            u = rng.triangular(0, .62, 1.05); m = int(rng.uniform(.0012, .007) * SR)
            o = int(rng.integers(0, SR - m)); add(y, u, nb[o:o + m] * np.exp(-np.arange(m) / (m * .22)) * rng.uniform(.04, .34) * rng.choice([1, 1, 1, 1.8]))
        m = int(.2 * SR); add(y, 1.0, bandnoise(m, 150, 2600) * env_adsr(m, a=.004, d=.045) * .5)
        return y * v
    if type_ in ('flip', 'rustle'):
        dur = .45 if type_ == 'flip' else .8; n = int(dur * SR); t = np.arange(n) / SR
        fl = .5 + .5 * np.sign(np.sin(2 * np.pi * (25 + 20 * t) * t))
        y = bandnoise(n, 900, 8000) * fl * env_adsr(n, a=.03, d=dur * .5) * .35
        if type_ == 'flip': add(y, 0, tone(80, .15, decay=.06) * .2)
        return y
    if type_ == 'boing':
        n = int(.6 * SR); t = np.arange(n) / SR
        f = 180 + 260 * (1 - np.exp(-t * 9)) + 40 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.5) * .3 * v
    if type_ == 'creep':
        y = np.zeros(int(1.6 * SR))
        for k, m in enumerate([50, 49, 48]):
            x = tone(nn(m), .7, ((1, 1), (2, .4), (3, .2)), decay=.6, vib=.004) ; add(y, k * .4, x * .16 * v)
        return y
    if type_ == 'dun':
        y = np.zeros(int(2.0 * SR))
        for k in (0, .32):
            add(y, k, tone(49, 1.2, ((1, 1), (2, .3)), decay=.5) * .5); add(y, k, bandnoise(int(.2 * SR), 40, 400) * env_adsr(int(.2 * SR), d=.06) * .3)
        return y
    if type_ == 'creak':
        n = int(.8 * SR); t = np.arange(n) / SR; f = 340 + 120 * np.sin(2 * np.pi * 1.3 * t) + 30 * rng.standard_normal(n).cumsum() / np.sqrt(np.arange(1, n + 1))
        saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
        return saw * (rng.random(n) < .6) * env_adsr(n, a=.05, d=.5, s=.3, r=.2) * .09
    if type_ == 'tremble':
        y = np.zeros(int(1.2 * SR))
        for k in range(8): add(y, k * .13, tone(900 + 80 * (k % 2), .06, decay=.03) * .07)
        return y
    if type_ == 'inflate':
        n = int(1.0 * SR); t = np.arange(n) / SR
        f = 160 + 120 * v + 220 * t + 15 * np.sin(2 * np.pi * 11 * t)
        rub = np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 + bandnoise(n, 300, 2000) * .12
        return rub * env_adsr(n, a=.15, d=.7, s=.4, r=.2)
    if type_ == 'shrink':
        n = int(.8 * SR); t = np.arange(n) / SR
        f = 1100 * np.exp(-t * 1.6) + 300
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * env_adsr(n, a=.08, d=.5, s=.2, r=.2) * .1
    if type_ == 'breath':
        n = int(.65 * SR); t = np.arange(n) / n
        return bandnoise(n, 400, 3000) * np.sin(np.pi * t) ** 1.5 * .1
    if type_ == 'giggle':
        y = np.zeros(int(.6 * SR))
        for k, f in enumerate([880, 1050, 1250]): add(y, k * .11, tone(f, .09, ((1, 1), (2, .3)), decay=.05, vib=.03, vibf=30) * .14 * v)
        return y
    if type_ == 'type':
        n = int(.05 * SR); y = bandnoise(n, 1500, 9000) * env_adsr(n, a=.0005, d=.006) * .3; add(y, 0, tone(rng.uniform(1800, 2400), .03, decay=.01) * .05); return y
    if type_ == 'pencil':
        n = int(v * SR); return bandnoise(n, 3000, 8000) * (rng.random(n) < .3) * .06
    if type_ == 'scratch':
        n = int(.55 * SR); t = np.arange(n) / SR
        return bandnoise(n, 1200, 5000) * np.abs(np.sin(2 * np.pi * 11 * t)) * env_adsr(n, a=.01, d=.4, s=.5) * .3
    if type_ in ('thump', 'stamp', 'door'):
        y = tone(70, .4, ((1, 1), (2, .4)), decay=.12) * .5; add(y, 0, bandnoise(int(.1 * SR), 100, 1500) * env_adsr(int(.1 * SR), d=.03) * .3)
        if type_ == 'stamp': add(y, .03, tone(1400, .05, decay=.02) * .2)
        if type_ == 'door': y = np.concatenate([y, np.zeros(int(.2 * SR))]); add(y, .25, tone(2200, .04, decay=.01) * .15)
        return y
    if type_ == 'finale':
        y = np.zeros(int(3.5 * SR))
        for m in [65, 69, 72, 77, 81, 84]: add(y, 0, bell(nn(m), 3.2, .09))
        for k, m in enumerate([89, 93, 96, 101]): add(y, .15 + k * .08, bell(nn(m), 1.5, .07))
        return y
    if type_ == 'sparkle':  # искорки: 3 тихих высоких колокольчика
        y = np.zeros(int(1.0 * SR))
        for k in range(3): add(y, k * .06 + rng.uniform(0, .03), bell(nn(rng.choice([96, 98, 100, 103, 105])), .8, .05))
        return y * v
    if type_ == 'swish':  # короткий взмах — крупное слово влетает
        n = int(.28 * SR); t = np.arange(n) / n
        return bandnoise(n, 900, 6000) * np.sin(np.pi * t) ** 3 * .25 * v
    if type_ == 'paper':  # лист бумаги скользит по столу
        n = int(.5 * SR); t = np.arange(n) / n
        return bandnoise(n, 400, 5000) * np.sin(np.pi * t) ** 1.5 * (.6 + .4 * rng.random(n)) * .16 * v
    if type_ == 'heartbeat':
        y = np.zeros(int(1.0 * SR))
        for k in (0, .22): add(y, k, tone(55, .25, ((1, 1), (2, .25)), decay=.07) * (.5 if k == 0 else .35))
        return y * v
    if type_ == 'click':
        n = int(.03 * SR); return bandnoise(n, 2000, 9000) * env_adsr(n, a=.0003, d=.004) * .35 * v
    if type_ == 'tick':  # галочка в чек-листе
        y = tone(1320, .12, ((1, 1), (2, .2)), decay=.05) * .12; add(y, .05, tone(1760, .12, decay=.05) * .1); return y * v
    if type_ == 'grow':  # столбик/шкала растёт
        n = int(.9 * SR); t = np.arange(n) / SR
        return np.sin(2 * np.pi * np.cumsum(300 + 500 * t / .9) / SR) * env_adsr(n, a=.05, d=.6, s=.3, r=.15) * .07 * v
    return np.zeros(10)

for t, ty, v in cues['sfx']:
    add(sfx, t, S(ty, v))

# ---------------- 3. музыка ----------------
mus = np.zeros(N)
BPM = 96; beat = 60 / BPM
def chords_section(t0, t1, prog, style, g=1.0):
    bar = beat * 4; t = t0; i = 0
    while t < t1 - .05:
        root, q = prog[i % len(prog)]
        tri = [root + x for x in ((0, 4, 7) if q == 'M' else (0, 3, 7))]
        d = min(bar, t1 - t)
        add(mus, t, pad([nn(m) for m in (tri[0] - 12, tri[1], tri[2])], d + .6, .09 * g))
        if style in ('pluck', 'play', 'up'):
            pat = [0, 1, 2, 1, 3, 2, 1, 2] if style != 'up' else [0, 2, 1, 2, 3, 2, 1, 2]
            notes = [tri[0], tri[1], tri[2], tri[0] + 12]
            step = beat / 2
            for k, p in enumerate(pat):
                tt = t + k * step
                if tt >= t1: break
                add(mus, tt, pluck(nn(notes[p] + 12), .6, .8) * (.07 if style == 'pluck' else .09) * g)
            if style in ('play', 'up'):
                for k in range(4):
                    tt = t + k * beat
                    if tt < t1: add(mus, tt, pluck(nn(tri[0] - 12 + (7 if k % 2 else 0)), .35, .5) * .12 * g)
        if style == 'cel':
            for k, m in enumerate([tri[0] + 24, tri[1] + 24, tri[2] + 24, tri[1] + 36, tri[2] + 24, tri[1] + 24]):
                tt = t + k * bar / 6
                if tt < t1: add(mus, tt, bell(nn(m), 1.4, .05 * g))
        t += bar; i += 1

D, F, Bb, C, A_, G = 50, 53, 46, 48, 45, 43
WP = cues.get('warp') or [[0, 0], [DUR, DUR]]
def V(t): return float(np.interp(t, [p[1] for p in WP], [p[0] for p in WP]))
# Разделы музыки: MUSIC в scenes.js = [[время сцены, стиль, громкость], ...]. Стили:
# mystery — загадочно (начало, проблема), pluck — спокойный перебор, play — игриво (решение, приём),
# calm — медитативно (дыхание, тишина), cel — волшебные колокольчики (сказка, книга), pad — мягкий фон,
# up — светло и бодро (призыв, концовка), end — финальный аккорд до конца ролика.
PROG = {'pluck': [(D, 'm'), (Bb, 'M'), (F, 'M'), (C, 'M')], 'play': [(F, 'M'), (C, 'M'), (D, 'm'), (Bb, 'M')],
        'cel': [(Bb, 'M'), (F, 'M'), (C, 'M'), (D, 'm')], 'pad': [(Bb, 'M'), (F, 'M'), (G, 'm'), (C, 'M')], 'up': [(F, 'M'), (D, 'm'), (Bb, 'M'), (C, 'M')]}
MUS = cues.get('music')
if not MUS:  # без разметки: загадочно → перебор → игриво → колокольчики → бодро → финал
    W1 = WP[-1][1]; MUS = [[0, 'mystery'], [W1 * .12, 'pluck', .8], [W1 * .3, 'play'], [W1 * .55, 'cel'], [W1 * .78, 'up'], [W1 - 3.2, 'end']]
for i, sec in enumerate(MUS):
    w0, st = sec[0], sec[1]; g = sec[2] if len(sec) > 2 else 1.0
    w1 = MUS[i + 1][0] if i + 1 < len(MUS) else WP[-1][1]
    t0, t1 = V(w0), V(w1) if i + 1 < len(MUS) else DUR
    if st == 'mystery':
        add(mus, t0, pad([nn(38), nn(45), nn(50)], t1 - t0 + .4, .1 * g))
        k = 0
        while w0 + .3 + k * 1.1 < w1 - .3: add(mus, V(w0 + .3 + k * 1.1), pluck(nn([62, 65, 69, 68, 62, 65, 69, 70][k % 8]), .9, .5) * .06 * g); k += 1
    elif st == 'calm':
        add(mus, t0, pad([nn(41), nn(57), nn(60), nn(65)], t1 - t0 + .4, .12 * g))
        for k, dt in enumerate([0, .7, 1.8, 2.4, 3.5, 4.0, 5.1, 5.6]):
            if w0 + dt < w1 - .3: add(mus, V(w0 + dt), bell(nn([77, 81, 77, 84, 81, 89, 84, 81][k]), 2.0, .05 * g))
    elif st == 'end':
        add(mus, t0, pad([nn(41), nn(57), nn(60), nn(65), nn(69)], DUR - t0 + .5, .12 * g))
    else:
        chords_section(t0, t1, PROG.get(st, PROG['pad']), st, g)
mus = reverb(mus, 1.6, .3)
fade = np.clip((DUR - np.arange(N) / SR) / 3.0, 0, 1); mus *= fade
sfx = reverb(sfx, .7, .12)

def norm(x, peak=.9): return x / (np.abs(x).max() + 1e-9) * peak
def save(name, x):
    x = np.clip(x, -1, 1); d = (x * 32767).astype(np.int16)
    st = np.stack([d, d], 1)
    with wave.open(OUT + name, 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())

mus_n = norm(mus, .5); sfx_n = norm(sfx, .85)
save('music.wav', mus_n); save('sfx.wav', sfx_n)
save('mix.wav', mus_n * .55 + sfx_n * .8)
# подложка под голос: музыка тише
save('bed_for_voice.wav', mus_n * .32 + sfx_n * .55)
print('ok', N / SR)
