# ghep_am.py ep038 : new sound track = voices + library sounds (sfx/) + music, picture of out/<ep>.mp4 untouched -> out/<ep>.mp4
# cue sheet episodes/<ep>.am.json: {"am":[[cho, ten, do_to, dai_toi_da?]], "nhac":[[tu, den, ten, do_to, bat_dau_trong_bai?]]}
#   cho = "s4+.6" (scene 4, .6 s in), "L7" / "E7" (start / end of spoken line 7), + or - seconds;  ten "tu:fart" etc = own synthesised sound
import sys,json,re,wave,subprocess,os,numpy as np
ep=sys.argv[1];sr=44100;B='build/'+ep+'/';ev=json.load(open(B+'ev.json'));LN=json.load(open(B+'lines_timed.json'));C=json.load(open(f'episodes/{ep}.am.json'))
D=ev[-1]['t']+ev[-1]['d'];N=int(D*sr)
def at(p):
    if not isinstance(p,str):return float(p)
    k,i,o=re.fullmatch(r'([sLE])(\d+)([+-][\d.]+)?',p).groups();i=int(i);b=ev[i]['t'] if k=='s' else LN[i]['at']+(LN[i]['dur'] if k=='E' else 0);return b+float(o or 0)
def rd(f):return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype(float)
def level(x):e=np.convolve(x**2,np.ones(2205)/2205,'same');return np.sqrt(e.max())
w=wave.open(B+'voice.wav');V=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;V=np.pad(V,(0,max(0,N-len(V))))[:N]
def synth(n,d):   # the few sounds the library lacks: fart, rumble, toot, flush
    json.dump([{'t':0,'d':d+.6,'mood':'none','a':[[0,n,d]],'say':[],'cap':[],'msgs':[],'shock':[]}],open(B+'x.json','w'));v=wave.open(B+'x0.wav','wb');v.setnchannels(1);v.setsampwidth(2);v.setframerate(sr);v.writeframes(b'\0\0'*2000);v.close()
    subprocess.run(['python3','audio.py',B+'x.json',B+'x.wav','38',B+'x0.wav'],check=True);return rd(B+'x.wav')
fx=np.zeros(N);cache={};log=[]
for c in C['am']:
    p,n,g=c[:3];d=c[3] if len(c)>3 else None
    if n.startswith('tu:'):x=synth(n[3:],d or .7)
    else:x=cache.setdefault(n,rd(f'sfx/{n}.ogg')).copy()
    x=x[max(0,np.argmax(abs(x)>.08*abs(x).max())-60):]                       # start on the attack, not on silence
    if d and len(x)>d*sr:x=x[:int(d*sr)];k=min(len(x),int(.12*sr));x[-k:]*=np.linspace(1,0,k)
    x*=.2*g/level(x);i=int(at(p)*sr);assert 0<=i<N,(c,at(p));m=min(len(x),N-i);fx[i:i+m]+=x[:m];log.append((round(at(p),2),n))
mu=np.zeros(N);pos={}
for a,b,n,g,*st in C['nhac']:
    a,b=at(a),min(D,at(b));x=cache.setdefault('nhac/'+n,rd(f'sfx/nhac/{n}.ogg'));s=st[0] if st else pos.get(n,0);y=x[int(s*sr):int((s+b-a)*sr)].copy();y*=.14*g/np.sqrt((y**2).mean());k=int(.03*sr);y[:k]*=np.linspace(0,1,k);y[-k:]*=np.linspace(1,0,k);i=int(a*sr);m=min(len(y),N-i);mu[i:i+m]+=y[:m];pos[n]=s+b-a
def env(x,h):k=int(h*sr);return np.convolve((np.convolve(abs(x),np.ones(882)/882,'same')>.012).astype(float),np.ones(k)/k,'same')
talk=np.clip(env(V,.12)*1.4,0,1);low=np.zeros(N)
for l in LN:
    if l['who'] in 'BXG':low[int(max(0,l['at']-.05)*sr):int((l['at']+l['dur']+.05)*sr)]=1   # deeper voices: push effects and music further down
low=np.convolve(low,np.ones(2205)/2205,'same');r=np.sqrt((V[abs(V)>.02]**2).mean());V=V*.2/r
L=V+fx*(1-(.45+.25*low)*talk)+mu*(1-(.5+.25*low)*talk);out=np.tanh(L*1.1);out*=.86/abs(out).max();out[-2200:]*=np.linspace(1,0,2200)
f=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);T=talk>.5;print('under speech: voice %.1f  effects %.1f  music %.1f dB'%(f(V[T]),f((fx*(1-(.45+.25*low)*talk))[T]),f((mu*(1-(.5+.25*low)*talk))[T])))
w=wave.open(B+'am.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'out/{ep}.mp4','-i',B+'am.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',B+'x.mp4'],check=True);os.replace(B+'x.mp4',f'out/{ep}.mp4');print(len(log),'sounds',len(set(n for _,n in log)),'different')
