#!/bin/bash
# redraw.sh ep018 : after patch.py, redraw only the changed mouth frames and rebuild out/<ep>.mp4
cd "$(dirname "$0")"; e=$1
python3 audio.py build/$e/ev.json build/$e/a.wav $((10#${e#ep})) build/$e/voice.wav || exit 1
python3 - $e <<'P' || exit 1
import subprocess,json,sys,os
e=sys.argv[1];o=f'build/{e}/f/';os.makedirs(o,exist_ok=True);assert not os.listdir(o),'frame folder not empty'
bad=set(json.load(open(f'build/{e}/redraw.json')))
b=subprocess.run(['ffmpeg','-loglevel','error','-i',f'out/{e}.mp4','-f','image2pipe','-c:v','mjpeg','-qmin','1','-q:v','1','-'],stdout=subprocess.PIPE).stdout.split(b'\xff\xd8\xff')[1:]
for i,x in enumerate(b):
    if i not in bad:open(o+'%04d.jpg'%i,'wb').write(b'\xff\xd8\xff'+x)
print(e,len(b),'frames,',len(bad),'to redraw')
P
node shot.js render $e 0 2 & node shot.js render $e 1 2 & wait
ffmpeg -loglevel error -y -framerate 24 -i build/$e/f/%04d.jpg -i build/$e/a.wav -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart out/${e}_v2.mp4
ffprobe -v error -show_entries stream=nb_frames -show_entries format=duration -of compact out/${e}_v2.mp4
