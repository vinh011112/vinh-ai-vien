# usage: audio.py events.json out.wav seed  -> original synthesised music and effects
import numpy as np, wave, json, sys
from numpy.fft import rfft,irfft,rfftfreq
sr=44100;ev=json.load(open(sys.argv[1]));seed=int(sys.argv[3]);D=ev[-1]['t']+ev[-1]['d'];N=int(sr*D);L=np.zeros(N);rng=np.random.default_rng(seed);TT=2*np.pi
def add(t,x,g=1):
    i=int(t*sr)
    if i>=N:return
    x=x[:N-i];L[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*sr))/sr
def tone(f,d,dec=6,h=(1,.3,.1)):
    t=T(d);return sum(a*np.sin(TT*f*(k+1)*t) for k,a in enumerate(h))*np.exp(-dec*t)*np.minimum(1,t*250)*np.minimum(1,(d-t)*60)
def sweep(a,b,d,dec=3):
    t=T(d);return np.sin(TT*np.cumsum(a*(b/a)**(t/d))/sr)*np.exp(-dec*t/d)*np.minimum(1,t*200)*np.minimum(1,(d-t)*80)
def soft(x,lo,hi): F=rfftfreq(len(x),1/sr);return irfft(rfft(x)/(1+(F/hi)**4)*(F/lo)**2/(1+(F/lo)**2),len(x))
def noise(d,k,dec=0): # short hits keep some snap, anything longer is dark and quiet: no hiss
    x=np.convolve(rng.standard_normal(int(d*sr)),np.ones(k)/k,'same')*k**.5
    return soft(x,60,4200 if d<=.12 else 900)*(.8 if d<=.12 else .75)*np.exp(-dec*T(d))
def env(x,a=.02,r=.05):
    n=len(x);t=np.arange(n)/sr;return x*np.minimum(1,t/a)*np.minimum(1,(n/sr-t)/r)
def smooth(d,rate,lo,hi):
    k=max(3,int(d*rate)+2);return np.interp(T(d),np.linspace(0,d,k),rng.uniform(lo,hi,k))
def fart(d,f0,f1,fl=22):
    t=T(d);f=np.interp(t,[0,d*.15,d*.7,d],[f0*.8,f0,f1,f1*1.5])*smooth(d,9,.86,1.16)*smooth(d,40,.94,1.06);x=np.exp(-((np.cumsum(f)/sr%1)*5.5))-.18+.1*rng.standard_normal(len(t));x*=.62+.38*np.sin(TT*np.cumsum(fl*smooth(d,5,.6,1.4))/sr)
    F=rfftfreq(len(x),1/sr);H=1/(1+((F-330)/170)**2)+.55/(1+((F-900)/320)**2)+.5/(1+((F-130)/70)**2);x=irfft(rfft(x)*H,len(x));return env(x/abs(x).max(),.015,.09)
def rumble(d):
    x=np.zeros(int(d*sr));k=0
    while k<d-.11:
        b=rng.uniform(.05,.1);q=T(b);w=np.sin(TT*(rng.uniform(75,190)*q+rng.uniform(150,700)*q*q))*np.sin(np.pi*q/b);i=int(k*sr);x[i:i+len(w)]+=w[:len(x)-i]*rng.uniform(.4,1);k+=b*.75
    return env(x)
def swish(t,d=.25,g=.14): q=T(d);add(t,noise(d,5)*np.sin(np.pi*q/d),g)
def babble(t,n,f,g=.17,sp=.105):
    for i in range(n):
        d=sp*.85;q=T(d);p=np.cumsum(f*rng.uniform(.85,1.25)*(1+.1*np.sin(np.pi*q/d)))/sr;x=np.exp(-((p%1)*4))-.2;add(t+i*sp,env(np.convolve(x,np.ones(14)/14,'same'),.012,.03),g)
def SF(n,t,p):
    p=p or 1
    if n=='fart':add(t,fart(p,92,66),.6);q=T(p);add(t,env(np.sin(TT*48*q)),.2)
    elif n=='toot':add(t,fart(.22,150,195),.4)
    elif n=='slurp':q=T(.7);add(t,env(soft(rng.standard_normal(len(q)),500,1500)*(.5+.5*np.sin(TT*np.cumsum(17+16*q)/sr))*(.3+q),.05,.06),.13);add(t+.05,sweep(420,1150,.6,1),.09)
    elif n=='burp':
        q=T(p);f=np.interp(q,[0,p*.1,p*.75,p],[58,84,70,46])*smooth(p,8,.88,1.14)*smooth(p,45,.9,1.1);x=np.exp(-((np.cumsum(f)/sr%1)*6))-.16+.07*rng.standard_normal(len(q));H=rfftfreq(len(x),1/sr);x=irfft(rfft(x)*(1/(1+((H-560)/190)**2)+.7/(1+((H-1050)/260)**2)+.35/(1+((H-160)/90)**2)),len(x));add(t,env(x/abs(x).max(),.03,.12),.62)
    elif n=='rumble':add(t,rumble(p),.65)
    elif n=='ding':add(t,tone(1319,.5,7),.28);add(t+.09,tone(1760,.7,6),.28)
    elif n=='thud':add(t,sweep(130,36,.5,4),.9);add(t,noise(.3,10,14),.45)
    elif n=='steps':
        for i in range(int(p)):add(t+i*.4,noise(.06,18,50),.5);add(t+i*.4,sweep(120,60,.09,3),.35)
    elif n=='heart':
        k=0
        while k<p:add(t+k,sweep(95,48,.16,3),.5);add(t+k+.14,sweep(85,45,.14,3),.32);k+=.62
    elif n=='type':
        for i in range(int(p*11)):add(t+i/11+rng.uniform(0,.03),noise(.018,2,220),rng.uniform(.14,.28))
    elif n=='shutter':add(t,noise(.03,1,90),.35);add(t+.07,noise(.04,2,70),.3)
    elif n=='whoosh':q=T(.32);add(t,np.sin(TT*np.cumsum(240+900*(q/.32)**2)/sr)*np.sin(np.pi*q/.32)**2,.12);swish(t,.32,.1)
    elif n=='sizzle':
        for i in range(int(p*16)):add(t+rng.uniform(0,p-.03),noise(.02,2,160),rng.uniform(.03,.09))
    elif n=='flush':q=T(1.8);add(t,soft(noise(1.8,8),200,700)*np.sin(np.pi*(q/1.8)**.5),.1);add(t+.1,rumble(1.5),.3);add(t+1.2,sweep(300,90,.5,1),.12)
    elif n=='train':
        q=T(p);add(t,env(np.sin(TT*52*q)*(.75+.25*np.sin(TT*1.7*q)),.2,.3),.1)
        for i in range(int(p/.85)):add(t+i*.85,sweep(190,70,.07,3),.22);add(t+i*.85+.14,sweep(170,65,.07,3),.17)
    elif n=='snore':
        for i in range(int(p/1.7)+1):q=T(.8);add(t+i*1.7,(np.exp(-((62*q+4*np.sin(TT*2*q))%1)*5)-.2)*np.sin(np.pi*q/.8),.16)
    elif n=='ring':
        for i in range(8):add(t+i*.11,tone(1175 if i%2 else 988,.12,9,(1,.2)),.15)
    elif n=='zip':add(t,sweep(500,2600,.35,.3)*np.sign(np.sin(TT*70*T(.35))),.1)
    elif n=='sneeze':add(t,noise(.5,4)*np.linspace(0,1,int(.5*sr))**2,.12);add(t+.5,noise(.35,3,9),.5);add(t+.5,sweep(420,140,.3,3),.35)
    elif n=='rattle':
        for i in range(int(p/.11)):add(t+i*.11,noise(.04,6,45),.4);add(t+i*.11,sweep(210,120,.06,3),.2)
    elif n=='crowd':
        for j,f in enumerate((120,150,210,240)):babble(t+.07*j,int((p-.4)/.16),f,.03,.16)
    elif n=='hic':add(t,sweep(330,820,.13,1),.5);add(t+.11,noise(.05,6,50),.3)
    elif n=='wind':q=T(p);w=smooth(p,1.6,0,1);add(t,env(np.sin(TT*np.cumsum(330+260*w)/sr)*(.3+.7*w),.3,.4),.05);add(t,env(soft(noise(p,20),150,420)*w,.3,.4),.07)
    elif n=='trot':
        for i,k in enumerate((0,0,3,5,7,5,3,0,7,7,10,12,10,7,5,3)*3):
            if i*.17>p:break
            add(t+i*.17,tone(523*2**(k/12),.17,5,(1,.6,.4,.3)),.2)
            if i%2==0:add(t+i*.17,sweep(140,60,.1,4),.3)
    elif n=='march':
        for i,(k,d) in enumerate(((0,.5),(5,.38),(5,.12),(5,.9),(0,.5),(7,.38),(4,.12),(5,.9))):
            add(t+sum((.5,.38,.12,.9,.5,.38,.12,.9)[:i]),tone(392*2**(k/12),d+.3,3,(1,.5,.35,.2)),.17)
    elif n=='trombone':
        for k,(f,d) in enumerate(((233,.3),(220,.3),(208,.3),(196,.9))):
            q=T(d);ph=TT*np.cumsum(f*(1+.02*np.sin(TT*6*q)*(q>.12)))/sr;add(t+k*.33,sum(np.sin(ph*j)/j for j in range(1,8))*np.minimum(1,q*40)*np.minimum(1,(d-q)*12),.15)
    elif n=='tada':
        for i,f in enumerate((523,659,784,1047)):add(t+i*.09,tone(f,.8,4,(1,.4,.25)),.15)
    elif n=='sting':add(t,sweep(300,1600,.22,1),.24);add(t,tone(88,.9,3,(1,.8,.6,.4)),.36)
    elif n=='scratch':add(t,sweep(1800,200,.16,.5),.2);add(t,noise(.16,3,8),.18)
    elif n=='sparkle':
        for i in range(6):add(t+i*.07,tone(1047*1.122**i,.5,7),.07)
    elif n=='meow':
        q=T(.7);f=np.interp(q,[0,.18,.7],[520,880,480]);p=np.cumsum(f*(1+.02*np.sin(TT*7*q)))/sr;add(t,env(np.sin(TT*p)+.5*np.sin(TT*2*p)+.25*np.sin(TT*3*p),.05,.2),.18)
    elif n=='song':
        ml=[392,440,494,392,494,587,523,494,440,494,440,392];k=0
        for i in range(int(p/.27)):
            if VO:add(t+i*.27,tone(ml[i%12]*2,.3,7),.08);continue
            q=T(.25);f=ml[i%12]*.62;ph=np.cumsum(f*(1+.035*np.sin(TT*6*q)))/sr;x=np.exp(-((ph%1)*3))-.3;add(t+i*.27,env(np.convolve(x,np.ones(10)/10,'same'),.03,.05),.27)
    else: raise SystemExit('unknown sound '+n)
key=2**(rng.integers(-3,4)/12)
def music(m,a,b):
    bpm={'jazz':112,'sneaky':96,'panic':172,'sad':70,'party':124,'tense':80}[m]+int(rng.integers(-5,6));B=60/bpm;n=int((b-a)/(B/2))+1
    pent=np.array([0,2,4,7,9,12,14,16]);mot=rng.integers(0,8,16);rest=rng.random(16)<.38
    for i in range(n):
        t=a+i*B/2;bar=i//8
        if t>=b-.03:break
        root={'jazz':[0,-3,2,-5],'party':[0,5,-3,-5],'sneaky':[0,0,-2,-1],'panic':[0,1,0,-1],'sad':[0,-4,-2,-5],'tense':[0,0,0,0]}[m][bar%4]
        f=lambda s:261.6*key*2**(s/12)
        if m in('jazz','party'):
            if i%4==0 or i%8==3:add(t,tone(f(root-24),.4,5,(1,.4,.15)),.24)
            if i%4==2:[add(t,tone(f(root+s),.22,10,(1,.25)),.045) for s in(0,4,7,11)]
            if not rest[i%16]:add(t,tone(f(12+pent[mot[i%16]]%16),.3,7,(1,.15,.2,.05) if m=='jazz' else (1,.5,.33,.2)),.075)
            add(t,noise(.03,2,120),.015 if i%2==0 else .03)
            if m=='party' and i%2==0:add(t,sweep(140,45,.15,4),.3)
        elif m=='sneaky':
            if i%2==0:add(t,tone(f([-24,-21,-19,-18][i//2%4]+root),.22,12,(1,.6,.3)),.26)
            elif i%8==5:add(t,tone(f(12+root),.12,20),.08);add(t+.12,tone(f(11+root),.12,20),.08)
        elif m=='panic':
            add(t,tone(f([12,13,12,10,12,15,12,9][i%8]+root),.12,16,(1,.5,.33)),.12)
            if i%2==0:add(t,sweep(150,48,.14,4),.35)
            else:add(t,noise(.04,2,90),.06)
        elif m=='sad':
            if i%2==0:add(t,tone(f([0,3,7,12,10,7,3,7][i//2%8]+root-12),1.1,2.5,(1,.25,.1)),.13)
            if i%8==0:add(t,tone(f(root-24),2,1.4),.17)
        elif m=='tense':
            if i%8==0:add(t,tone(f(-29),2.4,1,(1,.7,.5,.3)),.13)
            if i%2==0:add(t,noise(.02,2,150),.08)
runs=[]
for s in ev:
    if s['mood']!='none':
        if runs and runs[-1][0]==s['mood'] and abs(runs[-1][2]-s['t'])<.01:runs[-1][2]=s['t']+s['d']
        else:runs.append([s['mood'],s['t'],s['t']+s['d']])
for r in runs:music(*r)
VO=len(sys.argv)>4
P={'A':185,'B':112,'C':265}
for s in ev:
    t=s['t']
    for x in s['a']:SF(x[1],t+x[0],x[2] if len(x)>2 else None)
    for a,w,n in ([] if VO else s['say']):babble(t+a+.05,min(16,max(3,n)),P[w],{'A':.17,'B':.34,'C':.15}[w])
    for a in s['cap']:
        if t+a>0 and not VO:add(t+a,sweep(380,880,.09,1.5),.1)
    for a,me in s['msgs']:add(t+a,tone(988 if me else 740,.16,16),.22);add(t+a+.07,tone(1319 if me else 988,.2,14),.2)
    for a in s['shock']:SF('sting',t+a,1)
if VO:
    w=wave.open(sys.argv[4]);V=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;V=np.pad(V,(0,max(0,N-len(V))))[:N]
    k=int(.12*sr);act=np.convolve((np.convolve(abs(V),np.ones(882)/882,'same')>.012).astype(float),np.ones(k)/k,'same');L=L/max(1,abs(L).max())*(1-.68*np.clip(act*1.5,0,1))*.8+V*1.25
L=np.tanh(L*1.25);L*=.86/abs(L).max();L[-2200:]*=np.linspace(1,0,2200)
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((L*32767).astype('<i2').tobytes())
