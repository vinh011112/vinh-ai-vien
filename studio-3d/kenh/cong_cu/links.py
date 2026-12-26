# links.py out/h002.mp4 ... : prints "<file> <signed url>" for files already sent to vidiq_video_upload in this session (reads the session transcript, newest link wins). Use: python3 links.py ... | while read f u;do bash up.sh "$f" "$u";done
import re,sys,glob,os
p=max(glob.glob('/root/.claude/projects/*/*.jsonl'),key=os.path.getmtime);t=open(p,encoding='utf8').read();d={}
for m in re.finditer(r"studio-3d/(out/\w+\.mp4)' '\d+' '(https://storage\.googleapis\.com/vidiq-user-videos/[^' ]+)'",t):d[m.group(1)]=re.sub(r'\\+0([0-7]{3})',lambda k:chr(int(k.group(1),8)),m.group(2))
for f in sys.argv[1:]:print(f,d.get(f,'MISSING'))
