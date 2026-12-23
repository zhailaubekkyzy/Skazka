#!/bin/bash
# Полная сборка рилса: bash _engine/build.sh <папка-рилса>   (запускать из marketing/reels)
# Голос: <папка>/media/voice.* (m4a/mp3/wav). Итог: <папка>/media/reel-<папка>.mp4
set -e
R=${1%/}; cd "$(dirname "$0")/.."
[ -f "$R/scenes.js" ] || { echo "нет $R/scenes.js"; exit 1; }
curl -s -o /dev/null http://127.0.0.1:8765/_engine/page.html || { (nohup python3 -m http.server 8765 --bind 127.0.0.1 >/dev/null 2>&1 &); sleep 1; }
mkdir -p "$R/out" "$R/media"; rm -f "$R"/out/seg*.mp4
ls "$R"/media/voice.* >/dev/null 2>&1 && python3 _engine/levels.py "$R"   # живая дорожка голоса
for i in 0 1 2 3; do node _engine/render.js "$R" $i 4 > "$R/out/log$i.txt" 2>&1 & done; wait
grep -h ERR "$R"/out/log*.txt && exit 1 || true
printf "file 'seg0.mp4'\nfile 'seg1.mp4'\nfile 'seg2.mp4'\nfile 'seg3.mp4'\n" > "$R/out/list.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$R/out/list.txt" -c copy "$R/out/video_only.mp4"
python3 _engine/audio.py "$R/out/cues.json" "$R/out/"
DUR=$(python3 -c "import json;print(json.load(open('$R/out/cues.json'))['dur'])")
V=$(ls "$R"/media/voice.* 2>/dev/null | head -1 || true)
# VOICE_BOOST (дБ, по умолчанию 0): голос громче музыки и звуков, например VOICE_BOOST=3 bash _engine/build.sh 04-revnost
VB=${VOICE_BOOST:-0}; BED=$(python3 -c "print(round(10**(-$VB/20),3))")
if [ -n "$V" ]; then
  ffmpeg -y -loglevel error -i "$V" -af "highpass=f=80,afftdn=nf=-25,acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=9,apad=whole_dur=$DUR" -ar 48000 -ac 2 "$R/out/voice_clean.wav"
  ffmpeg -y -loglevel error -i "$R/out/voice_clean.wav" -i "$R/out/music.wav" -i "$R/out/sfx.wav" -filter_complex "[0:a]asplit=2[v1][v2];[1:a]volume=$(python3 -c "print(round(0.28*$BED,3))")[m];[2:a]volume=$(python3 -c "print(round(0.45*$BED,3))")[s];[m][s]amix=inputs=2:normalize=0[bed];[bed][v1]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[duck];[v2]volume=${VB}dB[vb];[duck][vb]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 "$R/out/final_mix.wav"
else
  ffmpeg -y -loglevel error -i "$R/out/mix.wav" -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 "$R/out/final_mix.wav"
fi
# итоговая громкость LOUD (LUFS, по умолчанию −11 — «громче», просьба Томирис 22.12.2026): поднимаем и ограничиваем пики
LOUD=${LOUD:--11}; mv "$R/out/final_mix.wav" "$R/out/mix14.wav"; G=0
for k in 1 2 3; do ffmpeg -y -loglevel error -i "$R/out/mix14.wav" -af "volume=${G}dB,aresample=192000,alimiter=limit=.82:attack=3:release=60:level=0,aresample=48000" "$R/out/final_mix.wav"
  I=$(ffmpeg -hide_banner -nostats -i "$R/out/final_mix.wav" -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(round($G+($LOUD-($I)),2))"); done
ffmpeg -y -loglevel error -i "$R/out/video_only.mp4" -i "$R/out/final_mix.wav" -map 0:v -map 1:a -c:v libx264 -preset slow -crf 19 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -profile:v high -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart "$R/media/reel-$R.mp4"
cp "$R/out/final_mix.wav" "$R/out/music.wav" "$R/out/sfx.wav" "$R/media/"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$R/media/reel-$R.mp4"
node _engine/cover.js "$R" >/dev/null && echo "обложка: $R/media/cover.jpg"
echo "готово: $R/media/reel-$R.mp4"
echo "--- проверка ---"; python3 _engine/qa.py "$R"
