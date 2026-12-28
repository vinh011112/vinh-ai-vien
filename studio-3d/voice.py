# voice.py lines.json out.wav [lip.json] : Korean character voices with Supertonic 3 (local, free). Needs sherpa-onnx, numpy; model dir in $TTS_MODEL
import sherpa_onnx as so,numpy as np,json,sys,os,wave
m=os.environ['TTS_MODEL']+'/';S=so.OfflineTtsSupertonicModelConfig(*[m+x for x in('duration_predictor.onnx','text_encoder.onnx','vector_estimator.onnx','vocoder.onnx','tts.json','unicode_indexer.bin','voice.bin')])
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=S,num_threads=2)));sr=44100
# who: voice id, pitch, base speed   A potato, B boss, C mina, X ceo, Y anyone else
CAST={'A':(5,1.07,1.12),'B':(9,.97,1.1),'C':(2,1.0,1.0),'X':(6,1,1.1),'Y':(1,1,1.05),'M':(1,.95,1.15),'G':(8,1,1.15),'E':(3,.95,1.05)}
SAY={'5분':'오 분','2시':'두 시','3년 전':'삼 년 전','3년':'삼 년','5만 원':'오만 원','5년':'오 년','87명':'팔십칠 명','7시':'일곱 시','10박스':'열 박스','40페이지':'사십 페이지','1장':'한 장','1칸':'한 칸','3일째':'삼 일째','3일':'삼 일','200명':'이백 명','10분':'십 분','40분':'사십 분','대! 머! 리~!':'대머리~!','감, 자, 대, 리.':'감자, 대리!','?!?!':'?!'}
def gen(text,who,speed):
    for a,b in SAY.items():text=text.replace(a,b)
    sid,p,b=CAST[who];g=so.GenerationConfig();g.sid=sid;g.num_steps=10;g.speed=float(b*speed/p);g.extra={'lang':'ko'};x=np.array(tts.generate(text,g).samples)
    x=np.interp(np.arange(0,len(x)-1,p),np.arange(len(x)),x);e=np.convolve(abs(x),np.ones(441)/441,'same');i=np.where(e>.02*max(.3,abs(x).max()))[0]
    x=x[max(0,i[0]-600):i[-1]+2600].copy();n=min(400,len(x)//4);x[:n]*=np.linspace(0,1,n);x[-2000:]*=np.linspace(1,0,2000)
    # keep comic pauses short
    e=np.convolve(abs(x),np.ones(882)/882,'same')<.012*max(.3,abs(x).max())/.3;keep=np.ones(len(x),bool);run=0
    for k in range(len(x)):
        run=run+1 if e[k] else 0
        if run>int(.28*sr):keep[k]=False
    x=x[keep];r=np.sqrt((x[abs(x)>.02]**2).mean());return x*min(6,.15/r)
# optional listening check ($ASR_MODEL = faster-whisper dir): unclear lines are spoken again, the clearest take wins
import re,difflib
asr=None
if os.environ.get('ASR_MODEL'):
    from faster_whisper import WhisperModel
    asr=WhisperModel(os.environ['ASR_MODEL'],device='cpu',compute_type='int8',cpu_threads=2)
NUM=[('오백억','500억'),('백억','100억'),('오백만','500만'),('오만','5만'),('이백','200'),('팔십칠','87')]
def norm(t):
    for a,b in SAY.items():t=t.replace(a,b)
    for a,b in NUM:t=t.replace(b,a)
    return re.sub('[^가-힣0-9]','',t)
def clear(x,text):
    c=np.pad(x,(8000,20000));c=np.interp(np.arange(0,len(c),sr/16000),np.arange(len(c)),c).astype('float32')
    return difflib.SequenceMatcher(None,norm(text),norm(''.join(q.text for q in asr.transcribe(c,language='ko',beam_size=3)[0]))).ratio()
gen0=gen
def gen(text,who,speed):
    x=gen0(text,who,speed)
    if not asr or len(norm(text))<3:return x
    best=(clear(x,text),x)
    for k in range(5):
        if best[0]>=.8:break
        y=gen0(text,who,speed*(1,.92,1,.85,.92)[k]);best=max(best,(clear(y,text),y),key=lambda b:b[0])
    if best[0]<.7:print('  unclear %.2f'%best[0],who,text)
    return best[1]
# ---- acting: funny character voices. st = 'shout' 'whisper' 'cry' 'panic' 'drag' 'flat' 'low' 'high', several joined with +
FUN={'A':(5,1.24,1.08),'B':(9,.97,1.02),'C':(2,1.08,.98),'X':(6,1.05,.94)}
def warp(x,rate):
    pos=np.cumsum(rate);pos=pos[pos<len(x)-1];return np.interp(pos,np.arange(len(x)),x)
def act(x,who,st):
    n=len(x);u=np.arange(n)/n;ti=np.arange(n)/sr;r=np.ones(n)
    r*=1+{'A':.05,'B':.035,'C':0,'X':.05}.get(who,.02)*np.sin(2*np.pi*(1.7*ti+.1))        # livelier melody
    if 'flat' not in st:r*=1+.07*np.clip((u-.72)/.28,0,1)*(1 if who!='B' else -1)
    if 'panic' in st:r*=1.06+.16*u
    if 'cry' in st:r*=1+.055*np.sin(2*np.pi*7.5*ti)
    if 'drag' in st:r*=1-.42*np.clip((u-.62)/.38,0,1)
    if 'high' in st:r*=1.14
    if 'low' in st:r*=.93
    if 'shout' in st:r*=1.05+.05*np.sin(np.pi*u)
    y=warp(x,r)
    if who in 'BX':                                                                          # clear, not boomy: thin the lows, lift the consonants
        F=np.fft.rfftfreq(len(y),1/sr);H=(.35+.65/(1+(170/np.maximum(F,1))**4))*(1-.35*np.exp(-((F-280)/130)**2))*(1+.9*np.exp(-((np.log2(np.maximum(F,1)/3000))/.8)**2));y=np.fft.irfft(np.fft.rfft(y)*H,len(y));y*=np.sqrt((x**2).mean()/max(1e-9,(y**2).mean()))
    if 'shout' in st:y=np.tanh(y*3.2)*.42
    if 'whisper' in st:
        from numpy.random import default_rng
        e=np.convolve(abs(y),np.ones(500)/500,'same');nz=np.diff(default_rng(1).normal(size=len(y)+1))*.5
        y=y*.32+np.convolve(nz,[.25,.5,.25],'same')*e*.35
    return y
import hashlib,pathlib
CD=pathlib.Path('build/voice_cache');CD.mkdir(parents=True,exist_ok=True)
def take(l):
    st=l.get('st') or '';k=CD/(hashlib.md5(repr((l['text'],l['who'],st,FUN.get(l['who']),'v2' if l['who'] in 'BX' else '')).encode()).hexdigest()+'.npy')
    if k.exists():return np.load(k)
    old=CAST[l['who']];CAST[l['who']]=FUN.get(l['who'],old);x=act(gen(l['text'],l['who'],1),l['who'],st);CAST[l['who']]=old
    i=np.where(abs(x)>.012)[0];x=x[max(0,i[0]-200):i[-1]+900].astype('float32');np.save(k,x);return x
if '--do' in sys.argv:                                                                       # measure: length of every line -> dur.json
    json.dump({l['key']:round(len(take(l))/sr,3) for l in json.load(open(sys.argv[1])) if l.get('key')},open(sys.argv[2],'w'));sys.exit()
L=json.load(open(sys.argv[1]));T=max(l['end'] for l in L)+3;out=np.zeros(int(T*sr));cur=0;lip={k:[0]*int(T*24) for k in'ABCX'};bad=0
for l in L:
    t=max(l['t']+.05,cur+.06);room=l['end']+.12-t;x=take(l) if l.get('key') else gen(l['text'],l['who'],1)
    if l.get('key'):t=max(l['t'],cur)
    elif len(x)/sr>room:x=gen(l['text'],l['who'],min(1.35,len(x)/sr/max(.3,room)*1.04))
    d=len(x)/sr
    if d>room+.12:bad+=1;print('  LONG %.2fs over'%(d-room),l['who'],l['text'],'@%.1f'%l['t'])
    if '!!' in l['text']:x=np.tanh(x*1.7)*.8
    if l['inner']:
        for dl,gg in((.023,.22),(.041,.16),(.067,.1)):
            k=int(dl*sr);y=np.zeros(len(x)+k);y[k:]=x;y[:len(x)]*=1;x=np.pad(x,(0,k))+y*gg
    i=int(t*sr);out[i:i+len(x)]+=x[:len(out)-i]
    if not l['inner'] and l['who'] in lip:
        for f in range(int(t*24),min(int((t+d)*24)+1,len(lip['A']))):
            a=int((f/24-t)*sr);w=x[max(0,a-500):a+900];lip[l['who']][f]=round(float(min(1,np.sqrt((w**2).mean()+1e-9)/.24)),2)+.01 if len(w) else 0
    cur=t+d;l['at'],l['dur']=round(t,2),round(d,2)
p=abs(out).max();out=np.tanh(out/max(p,.6)*1.1)*.8
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes())
if len(sys.argv)>3:json.dump(lip,open(sys.argv[3],'w'))
json.dump(L,open(sys.argv[1].replace('.json','_timed.json'),'w'),ensure_ascii=False);print(os.path.dirname(sys.argv[1]),len(L),'lines',bad,'too long')
