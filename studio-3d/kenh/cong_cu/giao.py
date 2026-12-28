"""giao.py m001 1 'title' 'line' tag ... : put a finished remake in the posting schedule (next free 11/15/19 KST slot)
and copy the file into the private video repo. usage: giao.py <id> <episode number> <title without number> <first description line> <third hashtag>"""
import json,sys,shutil
from datetime import datetime,timedelta,timezone
from pathlib import Path
K=timezone(timedelta(hours=9));G=Path(__file__).resolve().parents[2];p=G/'kenh/lich_dang.json';q=G/'kenh/cho_lam_lai.json'
i,n,t,d,h=sys.argv[1:6];L=json.loads(p.read_text());O=json.loads(q.read_text());ep=f'{n}m' if i[0]=='m' else int(n)
assert not any(str(x['ep'])==str(ep) for x in L),'already scheduled'
ban={datetime.fromisoformat(x['publishAt']) for x in L if x.get('publishAt')};now=datetime.now(K)+timedelta(hours=1);z=now.replace(hour=0,minute=0,second=0,microsecond=0)
s=next(v for v in (z+timedelta(days=a,hours=b) for a in range(400) for b in (11,15,19)) if v>now and v not in ban)
src=G/f'out/{i}.mp4';assert src.stat().st_size>5e6
L.append({'ep':ep,'title':f'{t} | 감자 대리 {n}화','description':f'{d}\n#감자대리 #직장인공감 #{h}','file':f'out/{i}.mp4','tags':[],'youtubeId':None,'state':'ready','publishAt':s.isoformat()})
L.sort(key=lambda x:x['publishAt']);p.write_text(json.dumps(L,ensure_ascii=False,indent=1));q.write_text(json.dumps([x for x in O if str(x['ep'])!=n],ensure_ascii=False,indent=1))
shutil.copy(src,'/home/user/camcha-video/');print(ep,s)
