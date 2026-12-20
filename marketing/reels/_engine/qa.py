# Проверка рилса перед отправкой: python3 _engine/qa.py <папка-рилса>   (из marketing/reels; сервер 8765 должен работать)
# Печатает понятный отчёт по-русски. Код выхода 0 всегда — решает человек/агент.
import json, subprocess, sys, os, re
R = sys.argv[1].rstrip('/')
q = json.loads(subprocess.run(['node', '_engine/qa.js', R], capture_output=True, text=True, check=True).stdout.strip().splitlines()[-1])
out = []
ok = lambda s: out.append('✅ ' + s); bad = lambda s: out.append('⚠️ ' + s)
f = [x for x in q['freezes'] if not (len(x) > 2 and x[1] - x[0] < 5)]  # финальная надпись может стоять до 5 с
if f: bad('Застывшие места (картинка почти не меняется > 2,5 с — добавьте движение, зум или новый элемент): ' + ', '.join(f'{a}–{b} с' for a, b, *_ in f))
else: ok('Нет застывших мест длиннее 2,5 с')
if q['zones']: bad('Рисунок в «слепых» зонах Instagram: ' + '; '.join(f"{z['zone']}: {z['from']}–{z['to']} с" for z in q['zones']))
else: ok('Всё важное внутри безопасной зоны Instagram')
if q['handOverSubs']: bad('Рука закрывает субтитры: ' + ', '.join(f'{a}–{b} с' for a, b in q['handOverSubs']))
else: ok('Рука не закрывает субтитры')
mp4 = f'{R}/media/reel-{R}.mp4'
if os.path.exists(mp4):
    pr = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height,r_frame_rate:format=duration', '-of', 'json', mp4], capture_output=True, text=True).stdout
    j = json.loads(pr); v = j['streams'][0]; d = float(j['format']['duration'])
    (ok if (v['width'], v['height']) == (1080, 1920) and v['r_frame_rate'] == '30/1' else bad)(f"Формат {v['width']}×{v['height']}, {v['r_frame_rate'].split('/')[0]} к/с, длина {d:.1f} с")
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', mp4, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.findall(r'I:\s+(-?[\d.]+) LUFS', e)
    if m: L = float(m[-1]); (ok if -16 <= L <= -12 else bad)(f'Громкость {L} LUFS (норма для Reels −14)')
    if d > 90: out.append(f'ℹ️ Ролик {d:.0f} с — длиннее 90 с; проверьте по «Досмотрели %», не урезать ли')
else: out.append(f'ℹ️ Видео ещё нет ({mp4}) — проверены только кадры')
print('\n'.join(out))
