#!/bin/bash
# Собрать пробу «Ожившая книга»: из marketing/reels — bash _book/build.sh
set -e; cd "$(dirname "$0")/.."; R=_book; mkdir -p $R/out $R/media; # «sound» — пересобрать только звук
if [ "$1" != sound ]; then rm -f $R/out/seg*.mp4; for i in 0 1 2 3; do node _engine/render.js $R $i 4 & done; wait; fi
for i in 0 1 2 3; do echo "file 'seg$i.mp4'"; done > $R/out/list.txt
python3 _engine/audio.py $R/out/cues.json $R/out/
ffmpeg -y -v error -i $R/out/music.wav -i $R/out/sfx.wav -filter_complex "[0]volume=.38[m];[1]volume=1[s];[m][s]amix=inputs=2:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=11[o]" -map "[o]" -ar 48000 $R/out/mix2.wav
ffmpeg -y -v error -f concat -safe 0 -i $R/out/list.txt -i $R/out/mix2.wav -c:v libx264 -crf 19 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $R/media/proba-kniga.mp4
ffprobe -v error -show_entries format=duration,size -of csv $R/media/proba-kniga.mp4
