#!/bin/bash
# hook.sh 001 002 ... : out/ep<e>.mp4 (finished episode without a hook) -> out/h<e>.mp4 = 3 s hook + episode + subscribe gag (out/ep901-904.mp4). Table: kenh/hook.json
cd "$(dirname "$0")"
for e in "$@";do IFS=$'\t' read -r s d a b en c < <(python3 -c "import json,sys;print(*json.load(open('kenh/hook.json'))['$e'],sep='\t')")
node banner.js "$a" "$b" "$en" build/hook$e.png || exit 1
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/ep$e.mp4)
ffmpeg -loglevel error -y -ss $s -t $d -i out/ep$e.mp4 -i build/hook$e.png -i out/ep$e.mp4 -i out/ep90$((c+1)).mp4 -f lavfi -t .5 -i "anoisesrc=r=44100:a=.35:c=pink" -filter_complex "
[0:v]setpts=PTS-STARTPTS,scale=1080:1920,setsar=1[z];[z][1:v]overlay,fade=t=out:st=$(python3 -c "print($d-.12)"):d=.12:color=white,fps=24[v0];
[4:a]highpass=f=500,afade=t=in:d=.3,afade=t=out:st=.35:d=.15,adelay=$(python3 -c "print(int(($d-.4)*1000))"),apad[w];[0:a]asetpts=PTS-STARTPTS,afade=t=in:d=.03,afade=t=out:st=$(python3 -c "print($d-.1)"):d=.1[h];[h][w]amix=2:duration=first:normalize=0[a0];
[2:v]fade=t=in:d=.12:color=white,setsar=1,fps=24[v1];[2:a]anull[a1];[3:v]setsar=1,fps=24[v2];[3:a]anull[a2];
[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 20 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out/h$e.mp4 || exit 1
echo h$e $(ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/h$e.mp4);done
