#!/bin/bash
# render.sh ep002 ep003 ...   -> out/<ep>.mp4   (set TTS_PY and TTS_MODEL first, see KE_HOACH_100_TAP.md)
cd "$(dirname "$0")"
for e in "$@";do rm -rf build/$e/f;bash tts.sh $e || exit 1;python3 audio.py build/$e/ev.json build/$e/a.wav $((10#${e//[!0-9]/})) build/$e/voice.wav
for k in 0 1 2 3;do node shot.js render $e $k 4 & done;wait
ffmpeg -loglevel error -y -framerate 24 -i build/$e/f/%04d.jpg -i build/$e/a.wav -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out/$e.mp4 && rm -rf build/$e/f
ffprobe -v error -show_entries format=duration,size -of compact out/$e.mp4;done
