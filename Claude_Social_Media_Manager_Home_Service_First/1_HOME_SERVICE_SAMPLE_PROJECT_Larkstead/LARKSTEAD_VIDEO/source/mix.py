# Original music, camera-shutter sounds and voiceover -> mix.wav
import json, numpy as np, soundfile as sf
SR=48000; J=json.load(open('timing.json')); T=J['total']; n=int(SR*T); m=np.zeros(n+SR*3); b=60/96
def note(f,at,d,a,h):
    t=np.arange(int(SR*d))/SR; w=sum(k*np.sin(2*np.pi*f*(i+1)*t)*np.exp(-t*(3.2+i*5)) for i,k in enumerate(h))*np.minimum(1,t/.006); s=int(at*SR); e=min(len(m),s+len(w)); m[s:e]+=a*w[:e-s]
mi=lambda k:440*2**((k-69)/12)
ch=[(43,[62,67,71,74]),(40,[59,64,67,71]),(48,[60,64,67,72]),(50,[62,66,69,74])]; x=0; bar=0
while x<T-1.6:
    r,c=ch[bar%4]
    for q in (0,1.5,2,3.5): note(mi(r),x+q*b,.7,.55,(1,.35,.12))
    for i,p in enumerate((0,2,3,1,2,3,1,2)): note(mi(c[p]),x+i*b/2,.6,.22 if i%2 else .3,(1,.5,.2,.08))
    x+=4*b; bar+=1
note(mi(67),T-1.5,1.5,.5,(1,.4)); note(mi(43),T-1.5,1.5,.5,(1,.3)); m=m[:n]; m/=abs(m).max()
vo,_=sf.read('vo.wav'); vo=np.pad(vo,(0,max(0,n-len(vo))))[:n]; env=np.convolve((abs(vo)>.02).astype(float),np.ones(SR//4)/(SR//4),'same'); m*=.17*(1-.5*np.clip(env*2,0,1))
rng=np.random.default_rng(3); fx=np.zeros(n)
for s in J['start'][1:]:
    for off,g in ((0,.22),(.07,.15)):
        k=int(.035*SR); a=int((s+off)*SR); fx[a:a+k]+=g*np.diff(rng.standard_normal(k+1))*.6*np.exp(-np.arange(k)/(.007*SR))
o=vo+m+fx; o[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR)); sf.write('mix.wav',o/max(1,abs(o).max()/.95),SR); print('peak',abs(o).max())
