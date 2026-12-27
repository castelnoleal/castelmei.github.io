import numpy as np,json,sys,cv2,re,os
from PIL import Image
P='/home/claude/castelmei.github.io/portfolio/';RNG=6.0
def den(a):
    try:
        import oidn
        d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,'RTLightmap');a=np.ascontiguousarray(a,np.float32);r=np.zeros_like(a)
        oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetSharedFilterImage(f,'output',r,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);(oidn.SetFilterInt(f,'maxMemoryMB',900) if hasattr(oidn,'SetFilterInt') else 0);oidn.CommitFilter(f);oidn.ExecuteFilter(f);print('oidn',oidn.GetDeviceError(d) if hasattr(oidn,'GetDeviceError') else '',r.mean(),a.mean());return r
    except Exception as e:print('no oidn',e);return cv2.bilateralFilter(a,5,.3,2)
S={}
KS=os.environ.get('K','ED')
for k,n in(('E','evening'),('D','day')):
    if k not in KS:continue
    fn=f'lm{k}.npy'
    if not os.path.exists(fn):fn='lmE.npy'
    a=np.load(fn);m=a.sum(2)>0;print(k,np.percentile(a[m],[50,90,99,99.9]));r=den(np.minimum(a,60))
    # normalise so typical light sits well inside the range
    s=RNG*.42/np.percentile(r[m],97);S[k]=1/s
    c=f'clm{k}.npy';import gc;Image.fromarray((np.sqrt(np.clip(r*s/RNG,0,1))*255+.5).astype(np.uint8)).save(P+f'room/{n}.webp',quality=88,method=5);del a,r,m;gc.collect()
    if os.path.exists(c):q=den(np.minimum(np.load(c),60));Image.fromarray((np.sqrt(np.clip(q*s/RNG,0,1))*255+.5).astype(np.uint8)).save(P+f'room/char-{n}.webp',quality=88,method=5)

if os.path.exists('env.png'):Image.open('env.png').convert('RGB').save(P+'room/env.webp',quality=85)
elif not os.path.exists(P+'room/env.webp'):Image.open('/tmp/s/E.jpg').resize((512,256)).save(P+'room/env.webp')
j=json.load(open('room.json'));j.update(range=RNG,eve=float(os.environ.get('EVE',.5)),day=float(os.environ.get('DAY',.5)));json.dump(j,open(P+'room/room.json','w'),separators=(',',':'))
open(P+'room/room.bin','wb').write(open('room.bin','rb').read())
for f in('char.bin','char.json'):open(P+'room/'+f,'wb').write(open(f,'rb').read())
