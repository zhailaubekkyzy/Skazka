#!/bin/bash
# Собрать рилс «Тетрадь»: из marketing/reels — bash _tetrad/имя/build.sh (сначала track.py и cut.py; «sound» — только звук и склейка). На выходе: media/имя.mp4 и media/cover.jpg
set -e; N=$(basename "$(cd "$(dirname "$0")" && pwd)"); cd "$(dirname "$0")/../.."; R=_tetrad/$N; O=$R/media/$N.mp4; mkdir -p $R/out $R/media
if [ "$1" != sound ]; then rm -f $R/out/seg*.mp4; for i in 0 1 2 3; do node _engine/render.js $R $i 4 & done; wait; fi
for i in 0 1 2 3; do echo "file 'seg$i.mp4'"; done > $R/out/list.txt
python3 _engine/audio.py $R/out/cues.json $R/out/
# голос главный: музыка и звуки приглушаются под ним; лицо — в круг (центр 316,450, радиус 264)
python3 -c "from PIL import Image,ImageDraw; m=Image.new('L',(2128,2128)); ImageDraw.Draw(m).ellipse((2,2,2125,2125),fill=255); m.resize((532,532),Image.LANCZOS).save('$R/out/mask.png')"
DUR=$(python3 -c "import json;print(json.load(open('$R/out/cues.json'))['dur'])")
# громкость (29.12.2026, «голос громче»: −7 LUFS, голос плотнее, музыка ещё тише): сводим, измеряем, поднимаем и ограничиваем пики
ffmpeg -y -v error -i $R/out/voice.wav -i $R/out/music.wav -i $R/out/sfx.wav -filter_complex "[0:a]acompressor=threshold=-20dB:ratio=4:attack=4:release=90:makeup=3,aformat=channel_layouts=stereo,apad=pad_dur=2,asplit[a][k];[1:a]volume=.12[mu];[2:a]volume=.28[sx];[mu][sx]amix=inputs=2:normalize=0[b];[b][k]sidechaincompress=threshold=.03:ratio=3:attack=15:release=250[bd];[a][bd]amix=inputs=2:normalize=0:duration=longest[o]" -map "[o]" -ar 48000 -c:a pcm_f32le -t $DUR $R/out/mix.wav
lufs() { ffmpeg -hide_banner -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | awk '{print $2}' | tr '\n' ' '; }
G=0; for k in 1 2 3 4 5; do ffmpeg -y -v error -i $R/out/mix.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=.86:attack=3:release=60:level=0,aresample=48000" $R/out/final.wav; set -- $(lufs $R/out/final.wav); echo "усиление $G дБ: $1 LUFS, пик $2"; G=$(python3 -c "print(round($G+(-7-($1)),2))"); done
ffmpeg -y -v error -f concat -safe 0 -i $R/out/list.txt -i $R/out/face.mp4 -loop 1 -i $R/out/mask.png -i $R/out/final.wav -filter_complex "[1:v]scale=532:532,tpad=stop_mode=clone:stop_duration=2,format=yuva420p[f];[2:v]format=gray[m];[f][m]alphamerge[fm];[0:v][fm]overlay=50:184:shortest=1,format=yuv420p[v]" -map "[v]" -map 3:a -c:v libx264 -crf 19 -preset fast -c:a aac -b:a 192k -t $DUR -movflags +faststart $O
ffprobe -v error -show_entries format=duration,size -of csv $O
node _tetrad/standart/cover.js $R  # обложка — всегда вместе с роликом
