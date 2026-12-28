#!/bin/bash
# hoan_thien.sh m016 ... : after render.sh: keep the raw render, mix the sound, level it, run every check, make a contact sheet (build/<ep>/tong_quan.jpg)
cd "$(dirname "$0")/../.."
for e in "$@";do cp out/$e.mp4 build/$e/goc.mp4;python3 ghep_am.py $e | tail -2;bash can_tieng.sh out/$e.mp4;bash kenh/cong_cu/kiem_tra.sh out/$e.mp4
ffmpeg -loglevel error -y -i out/$e.mp4 -vf "fps=0.7,scale=170:-1,tile=15x2" -frames:v 1 build/$e/tong_quan.jpg;done
