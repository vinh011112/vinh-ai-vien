import sys
import numpy as np, wave
from numpy.fft import rfft,irfft,rfftfreq
sr=44100;D=60;N=sr*D;L=np.zeros(N);rng=np.random.default_rng(8);TT=2*np.pi
def add(t,x,g=1):
    i=int(t*sr);x=x[:max(0,N-i)];L[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*sr))/sr
def tone(f,d,dec=6,h=(1,.3,.1)):
    t=T(d);return sum(a*np.sin(TT*f*(k+1)*t) for k,a in enumerate(h))*np.exp(-dec*t)*np.minimum(1,t*250)*np.minimum(1,(d-t)*60)
def sweep(a,b,d,dec=3):
    t=T(d);f=a*(b/a)**(t/d);return np.sin(TT*np.cumsum(f)/sr)*np.exp(-dec*t/d)*np.minimum(1,t*200)*np.minimum(1,(d-t)*80)
def soft(x,lo,hi): F=rfftfreq(len(x),1/sr);return irfft(rfft(x)/(1+(F/hi)**4)*(F/lo)**2/(1+(F/lo)**2),len(x))
def noise(d,k,dec=0): # short hits keep some snap, anything longer is dark and quiet: no hiss
    x=np.convolve(rng.standard_normal(int(d*sr)),np.ones(k)/k,'same')*k**.5
    return soft(x,60,4200 if d<=.12 else 900)*(.8 if d<=.12 else .75)*np.exp(-dec*T(d))
def env(x,a=.02,r=.05):
    n=len(x);t=np.arange(n)/sr;return x*np.minimum(1,t/a)*np.minimum(1,(n/sr-t)/r)
def smooth(d,rate,lo,hi):
    k=max(3,int(d*rate)+2);return np.interp(T(d),np.linspace(0,d,k),rng.uniform(lo,hi,k))
def fart(d,f0,f1,flut=22):
    # pulsed "lip" buzz: jittery saw through two resonances
    t=T(d);f=np.interp(t,[0,d*.15,d*.7,d],[f0*.8,f0,f1,f1*1.5])*smooth(d,9,.86,1.16)*smooth(d,40,.94,1.06)
    p=np.cumsum(f)/sr;x=np.exp(-((p%1)*5.5))-.18+.10*rng.standard_normal(len(t))
    x*=.62+.38*np.sin(TT*np.cumsum(flut*smooth(d,5,.6,1.4))/sr)
    from numpy.fft import rfft,irfft,rfftfreq
    F=rfftfreq(len(x),1/sr);H=1/(1+((F-330)/170)**2)+.55/(1+((F-900)/320)**2)+.5/(1+((F-130)/70)**2)
    x=irfft(rfft(x)*H,len(x));return env(x/np.abs(x).max(),.015,.09)
def rumble(d):
    t=T(d);x=np.zeros(len(t));k=0
    while k<d-.09:
        b=rng.uniform(.05,.1);q=T(b);f=rng.uniform(75,190);w=np.sin(TT*(f*q+rng.uniform(150,700)*q*q))*np.sin(np.pi*q/b);i=int(k*sr);x[i:i+len(w)]+=w[:len(x)-i]*rng.uniform(.4,1);k+=b*.75
    return env(x)
def ding(t,g=.4): add(t,tone(1047,.9,4,(1,.2,.25)),g);add(t+.28,tone(784,1.2,3.5,(1,.2,.25)),g)
def swish(t,d=.2,g=.12):
    q=T(d);add(t,noise(d,5)*np.sin(np.pi*q/d),g)
def thud(t,g=.8): add(t,sweep(130,36,.5,4),g);add(t,noise(.3,10,14),g*.5)
def pop(t,g=.2): add(t,sweep(380,900,.09,1.5),g)

# original elevator bossa (Fmaj7 Dm7 Gm7 C7), 116 bpm
B=60/116;ch=[(174.6,[349,440,523,659]),(146.8,[349,440,523,587]),(196,[349,392,466,587]),(130.8,[330,392,466,523])]
mel=[(0,880),(1.5,784),(2,698),(3,784),(4,698),(5.5,587),(6,698),(8,784),(9.5,932),(10,880),(11,784),(12,659),(13,784),(14,1047)]
def muzak(a,b,g=1,det=1):
    t0=a;n=0
    while t0<b:
        for c,(bs,nt) in enumerate(ch):
            for bt in(0,1.5,2,3.5):
                t=t0+(c*4+bt)*B
                if t<b:add(t,tone(bs*det*(1 if bt<2 else 1.5)/1,.42,5,(1,.35,.1)),.16*g)
            for bt in(0,1.5,3):
                t=t0+(c*4+bt)*B
                if t<b:
                    for f in nt:add(t,tone(f*det,.3,8,(1,.25)),.035*g)
            for h in range(8):
                t=t0+(c*4+h*.5)*B
                if t<b:add(t,noise(.03,2,120),.018*g)
        for bt,f in mel:
            t=t0+bt*B
            if t<b:add(t,tone(f*det,.6,4.5,(1,.12,.2,.05)),.085*g)
        t0+=16*B;n+=1
muzak(0,8.0,.75);muzak(12.5,14.55,1.35);muzak(24,31,.6);muzak(31.6,35,.6);muzak(35,38.1,.4)
add(.7,rumble(.8),.5);add(2.2,rumble(.95),.6)
swish(3.65,.22);swish(4.6,.22);swish(5.8,.22)
for t in(6.85,7.3,7.75):add(t,sweep(90,50,.18,3),.5)
swish(8.2,.3,.16)
f=fart(2.8,92,66);add(8.8,f,.62);add(11.68,fart(.2,150,190),.4)
q=T(2.8);add(8.8,np.sin(TT*48*q)*env(np.ones(len(q)))*.22)
for i,x in enumerate((1047,1319,1568,2093)):add(12.45+i*.09,tone(x,1,4),.13)
ding(14.62);add(15.0,sweep(300,1600,.25,1),.28);add(15.0,noise(.4,3,8),.16)
for i in range(20):swish(16.45+i*.125,.1,.17)
rf=[659,698,659,622]
for i in range(20):add(16.4+i*.13,tone(rf[i%4]*(1+i*.012),.11,16,(1,.5,.3)),.15)
q=T(.95);add(19.2,noise(.95,14)*np.sin(np.pi*q/.95)*.12);add(20.12,sweep(110,60,.12,3),.3)
add(19.05,tone(98,1.1,2.5,(1,.7,.5,.3)),.3)
def babble(t,n,f,g=.16,sp=.105):
    for i in range(n):
        d=sp*.85;q=T(d);ff=f*rng.uniform(.85,1.25);p=np.cumsum(ff*(1+.1*np.sin(np.pi*q/d)))/sr;x=np.exp(-((p%1)*4))-.2;x=np.convolve(x,np.ones(14)/14,'same');add(t+i*sp,env(x,.012,.03),g)
if len(sys.argv)>1:babble=lambda *a:None
babble(20.45,6,115,.4)
for i in range(3):
    for k in range(4):
        add(21.95+i*.0+k*.33,noise(.04,20,60),.25)
add(22.5,tone(73,1.0,2.5,(1,.7,.4)),.35)
q=T(.6);add(23.4,noise(.6,14)*np.sin(np.pi*q/.6)*.1)
add(25.4,sweep(500,440,.12,1),.0)
for t,d in((28.1,.22),(29.0,.16),(29.3,.22)):
    q=T(d);add(t,noise(d,3)*(q/d)**1.5*np.minimum(1,(d-q)*60),.22)
add(30.1,sweep(300,1500,.22,1),.26);add(30.15,tone(88,.9,3,(1,.8,.6,.4)),.4)
q=T(1.6);add(32.1,noise(1.6,2)*np.sin(np.pi*q/1.6)*.05);add(34.05,tone(1200,.08,40),.14)
swish(35.3,.5,.12)
for i in range(6):add(35.6+i*.45,sweep(85,48,.16,3),.45)
swish(37.7,.35,.12);swish(38.0,.2,.16);babble(38.3,3,190,.3,.16)
add(39.55,sweep(300,1400,.2,1),.26);add(39.8,tone(92,.9,3,(1,.8,.6,.4)),.38)
babble(41.3,24,205,.5,.115)
for i in range(11):add(41.25+i*.26,sweep(150,48,.14,4),.4);add(41.38+i*.26,noise(.04,2,90),.06)
thud(44.2,1.1);thud(44.5,.5)
q=T(1.4);add(44.25,(np.sin(TT*np.cumsum(420-180*q)/sr)*np.sin(TT*31*q))*np.exp(-1.6*q),.16)
for t in(44.4,44.62,44.9,45.2,45.5):add(t,noise(.05,1,60),.16)
for t in np.arange(45.75,48.3,.8):
    q=T(.4);add(t,env(np.sign(np.sin(TT*620*q))*.5+np.sin(TT*620*q)*.5),.085)
babble(46.3,13,150,.14,.1)
add(49.2,rumble(1.45),.85)
add(50.6,sweep(200,90,.8,1),.2);swish(50.7,.5,.12)
for i in range(5):add(50.7+i*(.32-.03*i),sweep(95,48,.16,3),.55)
q=T(2.3);
for f,vv,g in((720,7,.1),(980,8.3,.09)):
    p=np.cumsum(f*(1+.13*np.sin(TT*vv*q))*smooth(2.3,4,.92,1.1))/sr;x=np.exp(-((p%1)*3))-.3;x=np.convolve(x,np.ones(8)/8,'same');add(52.25,env(x,.04,.15),g*2)
babble(52.4,6,170,.2,.17)
swish(54.55,.15,.1)
add(55.5,fart(2.65,84,56,17),.8);q=T(2.65);add(55.5,env(np.sin(TT*42*q)*(.7+.3*np.sin(TT*9*q))),.32)
for i in range(9):add(55.6+i*.28,noise(.07,7,35),.28)
add(58.25,fart(.22,150,200),.45)
for i,(f,d) in enumerate(((698,.16),(784,.16),(880,.16),(1047,.7))):add(58.75+i*.15,tone(f,d,4,(1,.3,.2)),.16)
add(59.2,tone(174.6,.75,4),.2)
for t in(15.5,24.2,32.2,35.5,45.9,56.3):pop(t,.12)
if len(sys.argv)>1:  # voice track: audio.py voice.wav
    w=wave.open(sys.argv[1]);V=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768;V=np.pad(V,(0,max(0,len(L)-len(V))))[:len(L)]
    k=int(.12*sr);act=np.convolve((np.convolve(abs(V),np.ones(882)/882,'same')>.012).astype(float),np.ones(k)/k,'same');L=L/max(1,abs(L).max())*(1-.68*np.clip(act*1.5,0,1))*.8+V*1.25
L=np.tanh(L*1.25);L*=.86/abs(L).max();L[-1500:]*=np.linspace(1,0,1500)
w=wave.open('a.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((L*32767).astype('<i2').tobytes())
for a in range(0,60,5):print(a,round(20*np.log10(np.sqrt((L[a*sr:(a+5)*sr]**2).mean())),1),end=' | ')
