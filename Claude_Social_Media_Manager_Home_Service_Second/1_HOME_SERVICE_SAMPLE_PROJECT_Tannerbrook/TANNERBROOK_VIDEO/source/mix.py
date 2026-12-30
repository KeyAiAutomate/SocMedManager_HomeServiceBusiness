# Original music (soft marimba and bass), tile clicks, one water drop and voiceover -> mix.wav
import json, numpy as np, soundfile as sf
SR=48000; J=json.load(open('timing.json')); T=J['total']; n=int(SR*T); m=np.zeros(n+SR*3); b=60/108
def note(f,at,d,a,h,k=4):
    t=np.arange(int(SR*d))/SR; w=sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*(k+r*2)) for r,g in h)*np.minimum(1,t/.004); s=int(at*SR); e=min(len(m),s+len(w)); m[s:e]+=a*w[:e-s]
mi=lambda k:440*2**((k-69)/12); mar=[(1,1),(4,.28),(9.2,.06)]; bas=[(1,1),(2,.4)]
ch=[(45,[69,72,76,79]),(41,[65,69,72,76]),(48,[67,72,76,79]),(43,[67,71,74,79])]; x=0; bar=0
while x<T-1.8:
    r,c=ch[bar%4]
    for q in (0,2.5): note(mi(r),x+q*b,.8,.6,bas,2)
    for i,p in enumerate((0,None,2,1,None,3,2,1)):
        if p is not None: note(mi(c[p]),x+i*b/2,.5,.34 if i in(0,3) else .24,mar)
    x+=4*b; bar+=1
for k in (57,72,76,81): note(mi(k),T-1.6,1.6,.4,mar,2)
m=m[:n]; m/=abs(m).max()
vo,_=sf.read('vo.wav'); vo=np.pad(vo,(0,max(0,n-len(vo))))[:n]; q=SR//8; cs=np.cumsum(np.pad((abs(vo)>.02).astype(float),q)); env=(cs[2*q:]-cs[:-2*q])/(2*q); m*=.17*(1-.5*np.clip(env*2,0,1))
rng=np.random.default_rng(5); fx=np.zeros(n)
def click(at,g):
    k=int(.03*SR); a=int(at*SR); t=np.arange(k)/SR; fx[a:a+k]+=g*(np.sin(2*np.pi*rng.uniform(1500,2300)*t)+.4*rng.standard_normal(k))*np.exp(-t*240)
for s in J['start'][1:]:
    for i in range(9): click(s+.04+i*.05,.07)
t=np.arange(int(.18*SR))/SR; fx[int(.1*SR):int(.1*SR)+len(t)]+=.16*np.sin(2*np.pi*(500*t+1900*t*t))*np.exp(-t*20)*np.minimum(1,t/.004)
click(J['start'][4]+1.05,.2)
o=vo+m+fx; o[-int(.6*SR):]*=np.linspace(1,0,int(.6*SR)); sf.write('mix.wav',o/max(1,abs(o).max()/.95),SR); print('peak',abs(o).max())
