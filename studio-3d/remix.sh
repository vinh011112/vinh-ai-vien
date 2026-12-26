#!/bin/bash
# remix.sh 002 004 ... : rebuild the soundtrack of finished episodes with the current audio.py, picture untouched
cd "$(dirname "$0")"
for e in "$@";do b=build/ep$e
if [ $e = 001 ];then (cd $b && python3 ../../ep001/audio.py voice.wav) || exit 1;else python3 audio.py $b/ev.json $b/a.wav $((10#$e)) $b/voice.wav || exit 1;fi
ffmpeg -loglevel error -y -i out/ep$e.mp4 -i $b/a.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $b/x.mp4 && mv $b/x.mp4 out/ep$e.mp4;done
