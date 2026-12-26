#!/bin/bash
# kiem_tra.sh out/ep026.mp4 ... : length, size, black frames, loudness; for ep files also the listening check (needs $TTS_PY $ASR_MODEL)
cd "$(dirname "$0")/../.."
for f in "$@";do echo "$f $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 $f) black:$(ffmpeg -i $f -vf blackdetect=d=.05:pix_th=.06 -an -f null - 2>&1 | grep -c black_start) $(ffmpeg -i $f -af ebur128=peak=true -vn -f null - 2>&1 | grep -E '^ +(I|Peak):' | tr -s ' \n' ' ')"
b=$(basename $f .mp4);[ -f build/$b/lines_timed.json ] && ffmpeg -loglevel error -y -i $f -ac 1 -ar 44100 build/$b/mix.wav && $TTS_PY kenh/cong_cu/asrmix.py $b;done
