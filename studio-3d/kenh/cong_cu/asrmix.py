import os,json,sys,re,difflib,numpy as np,wave
from faster_whisper import WhisperModel
m=WhisperModel(os.environ['ASR_MODEL'],device='cpu',compute_type='int8',cpu_threads=2);n=lambda s:re.sub(r'[^가-힣0-9]','',s)
for e in sys.argv[1:]:
    d=os.path.dirname(os.path.abspath(__file__))+'/../../build/'+e+'/';w=wave.open(d+'mix.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;S=[]
    for l in json.load(open(d+'lines_timed.json')):
        c=x[int(l['at']*44100):int((l['at']+l['dur']+.1)*44100)];c=np.pad(c,(8000,20000));c=np.interp(np.arange(0,len(c),44100/16000),np.arange(len(c)),c).astype('float32')
        t=''.join(s.text for s in m.transcribe(c,language='ko',beam_size=3)[0]);r=difflib.SequenceMatcher(None,n(l['text']),n(t)).ratio();S.append(r)
        if r<.75:print(e,l['who'],'%.2f'%r,l['text'],'=>',t.strip()[:50])
    print(e,'mean %.2f'%np.mean(S),'of',len(S))
