# patch.py <ep> <text>... : speak only these lines again; writes voice.wav, lip.json and the list of frames to redraw
import sys,json,wave,numpy as np
ep,*tx=sys.argv[1:];d='build/'+ep+'/';src=open('voice.py').read();exec(src[:src.index("L=json.load(open(sys.argv[1]))")])
w=wave.open(d+'voice.wav');V=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;V=V.copy();lip=json.load(open(d+'lip.json'));L=json.load(open(d+'lines_timed.json'));red=[]
for k,l in enumerate(L):
    if l['text'] not in tx:continue
    a,b=int(l['at']*sr),int((l['at']+l['dur']+.12)*sr);nx=L[k+1]['at'] if k+1<len(L) else l['end'];old=V[a:b].copy();x=gen(l['text'],l['who'],1)
    room=min(l['end'],nx)-l['at'];assert len(x)/sr<=room+.05,('too long',len(x)/sr,room)
    rm=lambda z:np.sqrt((z[abs(z)>.02]**2).mean());x=np.tanh(x*rm(old)/rm(x));V[a:b]=0;V[a:a+len(x)]+=x;dur=len(x)/sr
    f0,f1=int(l['at']*24),int((l['at']+max(dur,l['dur']))*24)+2;red+=range(f0,f1)
    for f in range(f0,f1):
        q=int((f/24-l['at'])*sr);z=x[max(0,q-500):q+900] if q<len(x) else [];lip[l['who']][f]=round(float(min(1,np.sqrt((np.array(z)**2).mean()+1e-9)/.24)),2)+.01 if len(z) else 0
    l['dur']=round(dur,2);print(ep,l['text'],'clear %.2f'%clear(x,l['text']),'%.2fs'%dur)
w=wave.open(d+'voice.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(V,-1,1)*32767).astype('<i2').tobytes())
json.dump(lip,open(d+'lip.json','w'));json.dump(L,open(d+'lines_timed.json','w'),ensure_ascii=False);json.dump(sorted(set(red)),open(d+'redraw.json','w'))
