"""chen(ep, inserts, swaps): insert shots into episodes/<ep>.js (one shot per line) and renumber the s/L/E references in <ep>.am.json.
inserts: {text found in the shot to insert AFTER: [(shot line, [[offset, sound, loudness, maxlen?], ...]), ...]}; swaps: [(old, new), ...]"""
import json,re
from pathlib import Path
E=Path(__file__).resolve().parents[2]/'episodes'
def chen(ep,ins,swaps=()):
    p=E/f'{ep}.js';s=p.read_text()
    for a,b in swaps:assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
    L=s.split('\n');a=next(i for i,l in enumerate(L) if l.endswith('shots:['))+1;b=next(i for i in range(a,len(L)) if L[i].startswith(']}'))
    nl=lambda l:len(re.findall(r"\['[ABCXYMGE]','",l.split(' l:')[1].split(']],post')[0])) if ' l:' in l else (len(re.findall(r"l:\[\['",l)))
    out=[];sm={};lm={};ol=nlc=0;new=[];left=dict(ins)
    for i,l in enumerate(L[a:b]):
        sm[i]=len(out)
        n=1 if re.search(r"[ ,]l:\[\[",l) else 0
        if n:lm[ol]=nlc;ol+=1;nlc+=1
        out.append(l)
        for k in [k for k in left if k in l]:
            for q,cues in left.pop(k):
                new+=[[f's{len(out)}+{c[0]}',*c[1:]] for c in cues];out.append(q);nlc+=1 if re.search(r"[ ,]l:\[\[",q) else 0
    assert not left,left.keys()
    p.write_text('\n'.join(L[:a]+out+L[b:]))
    q=E/f'{ep}.am.json';j=json.loads(q.read_text())
    f=lambda r:re.sub(r'^([sLE])(\d+)',lambda m:m[1]+str((sm if m[1]=='s' else lm)[int(m[2])]),r)
    j['am']=[[f(x[0]),*x[1:]] for x in j['am']]+new;j['nhac']=[[f(x[0]),f(x[1]),*x[2:]] for x in j['nhac']];q.write_text(json.dumps(j,ensure_ascii=False))
