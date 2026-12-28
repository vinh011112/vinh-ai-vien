#!/bin/bash
# can_tieng.sh out/ep026.mp4 ... : bring each finished video to -14 LUFS (peak about -1 dB), picture untouched
for f in "$@";do I=$(ffmpeg -nostats -i $f -af ebur128 -vn -f null - 2>&1 | grep -E '^ +I:' | tail -1 | awk '{print $2}')
ffmpeg -loglevel error -y -i $f -c:v copy -af "volume=$(python3 -c "print(min(9,-14-($I)))")dB,aresample=176400,alimiter=limit=0.72:attack=3:release=60:level=0" -ar 44100 -c:a aac -b:a 192k -movflags +faststart $f.x.mp4 && mv $f.x.mp4 $f;done
