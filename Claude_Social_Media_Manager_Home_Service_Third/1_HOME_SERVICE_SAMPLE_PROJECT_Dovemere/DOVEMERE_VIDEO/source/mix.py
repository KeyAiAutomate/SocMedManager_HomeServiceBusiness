# Original music (warm plucked chords), cloth wipes, soft check sounds and voiceover -> mix.wav
import json, numpy as np, soundfile as sf
SR=48000; J=json.load(open('timing.json')); T=J['total']; n=int(SR*T); m=np.zeros(n+SR*3); b=60/92
def note(f,at,d,a,h,k=4):
    t=np.arange(int(SR*d))/SR; w=sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*(k+r*2)) for r,g in h)*np.minimum(1,t/.004); s=int(at*SR); e=min(len(m),s+len(w)); m[s:e]+=a*w[:e-s]
mi=lambda k:440*2**((k-69)/12); mar=[(1,1),(2,.45),(3,.2),(4,.08)]; bas=[(1,1),(2,.4)]
ch=[(41,[65,69,72,76]),(46,[65,70,74,77]),(43,[62,67,70,74]),(48,[64,67,70,72])]; x=0; bar=0
while x<T-1.8:
    r,c=ch[bar%4]
    for q in (0,2.5): note(mi(r),x+q*b,.8,.6,bas,2)
    for i,p in enumerate((0,1,2,None,3,2,None,1)):
        if p is not None: note(mi(c[p]),x+i*b/2,.5,.34 if i in(0,3) else .24,mar)
    x+=4*b; bar+=1
for k in (53,65,69,72): note(mi(k),T-1.6,1.6,.4,mar,2)
m=m[:n]; m/=abs(m).max()
vo,_=sf.read('vo.wav'); vo=np.pad(vo,(0,max(0,n-len(vo))))[:n]; q=SR//8; cs=np.cumsum(np.pad((abs(vo)>.02).astype(float),q)); env=(cs[2*q:]-cs[:-2*q])/(2*q); m*=.17*(1-.5*np.clip(env*2,0,1))
rng=np.random.default_rng(5); fx=np.zeros(n)
def click(at,g):
    k=int(.03*SR); a=int(at*SR); t=np.arange(k)/SR; fx[a:a+k]+=g*(np.sin(2*np.pi*rng.uniform(1500,2300)*t)+.4*rng.standard_normal(k))*np.exp(-t*240)
def wipe(at,g=.16):
    k=int(.75*SR); a=int(at*SR); w=rng.standard_normal(k); w=np.convolve(w,np.ones(14)/14,'same')*2.2; t=np.arange(k)/SR; fx[a:a+k]+=g*w*(.35+.65*np.sin(np.pi*t/.15)**2)*np.sin(np.pi*t/.75)**.6
def tick(at):
    t=np.arange(int(.12*SR))/SR; a=int(at*SR); fx[a:a+len(t)]+=.12*np.sin(2*np.pi*1320*t)*np.exp(-t*45)
for s in J['start'][1:]: wipe(s)
for q in (.8,1.15,1.5,1.85): tick(J['start'][2]+q)
tick(J['start'][3]+1.1)
o=vo+m+fx; o[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR)); sf.write('mix.wav',o/max(1,abs(o).max()/.95),SR); print('peak',abs(o).max())
