# Распознаёт голос на этом компьютере (без интернета и без API): python3 _engine/voice.py <папка-рилса> <файл-голоса>
# Пишет <папка>/out/words.json и <папка>/words.js (WORDS для субтитров в такт) (каждое слово со временем) и печатает фразы со временем.
import json, subprocess, sys, os
import numpy as np
from faster_whisper import WhisperModel
reel, src = sys.argv[1], sys.argv[2]
os.makedirs(f'{reel}/out', exist_ok=True)
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-ar', '16000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
aud = np.frombuffer(raw, dtype=np.float32)
m = WhisperModel('small', device='cpu', compute_type='int8')
segs, _ = m.transcribe(aud, language='ru', word_timestamps=True)
W = []
for s in segs:
    print(f'{s.start:6.2f}-{s.end:6.2f} {s.text}')
    for w in s.words: W.append([round(w.start, 2), round(w.end, 2), w.word.strip()])
json.dump(W, open(f'{reel}/out/words.json', 'w'), ensure_ascii=False)
open(f'{reel}/words.js', 'w').write('// время каждого слова голоса (из voice.py) — для субтитров в такт\nconst WORDS = ' + json.dumps(W, ensure_ascii=False) + ';\n')
print('слов:', len(W), 'длина голоса:', round(len(aud) / 16000, 2), 'с')
