#!/bin/bash
# Собрать рилс «Айлин и Бубука»: из marketing/reels — bash _tetrad/ailin/build.sh (сначала cut.py; «sound» — только звук и склейка)
set -e; cd "$(dirname "$0")/../.."; R=_tetrad/ailin; O=$R/media/ailin-i-bubuka.mp4; mkdir -p $R/out $R/media
if [ "$1" != sound ]; then rm -f $R/out/seg*.mp4; for i in 0 1 2 3; do node _engine/render.js $R $i 4 & done; wait; fi
for i in 0 1 2 3; do echo "file 'seg$i.mp4'"; done > $R/out/list.txt
python3 _engine/audio.py $R/out/cues.json $R/out/
# голос главный: музыка и звуки приглушаются под ним; лицо кладём в круг (центр 763,454, радиус 264)
python3 -c "from PIL import Image,ImageDraw; m=Image.new('L',(2128,2128)); ImageDraw.Draw(m).ellipse((2,2,2125,2125),fill=255); m.resize((532,532),Image.LANCZOS).save('$R/out/mask.png')"
ffmpeg -y -v error -f concat -safe 0 -i $R/out/list.txt -i $R/out/face.mp4 -loop 1 -i $R/out/mask.png -i $R/out/voice.wav -i $R/out/music.wav -i $R/out/sfx.wav -filter_complex "[1:v]scale=532:532,tpad=stop_mode=clone:stop_duration=2,format=yuva420p[f];[2:v]format=gray[m];[f][m]alphamerge[fm];[0:v][fm]overlay=497:188:shortest=1,format=yuv420p[v];[3:a]aformat=channel_layouts=stereo,apad=pad_dur=2,asplit[a][k];[4:a]volume=.2[mu];[5:a]volume=.34[sx];[mu][sx]amix=inputs=2:normalize=0[b];[b][k]sidechaincompress=threshold=.03:ratio=3:attack=15:release=250[bd];[a][bd]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1.5:LRA=9[o]" -map "[v]" -map "[o]" -ar 48000 -c:v libx264 -crf 19 -preset fast -c:a aac -b:a 192k -t $(python3 -c "import json;print(json.load(open('$R/out/cues.json'))['dur'])") -movflags +faststart $O
ffprobe -v error -show_entries format=duration,size -of csv $O
