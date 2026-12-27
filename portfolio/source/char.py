import bpy,bmesh,math,json,sys,numpy as np
from mathutils import Matrix,Vector,Euler
from mathutils.bvhtree import BVHTree
src=open('build.py').read();src=src[:src.index('# ---- shell')]
exec(src) # helpers and materials, fresh scene
Y=2.0;wz0=1.02;dz=.76
MAT.update({'furw':(.8,.78,.8),'skin':(.8,.56,.43),'hair':(.82,.8,.84),'jade':(.16,.42,.34),'persimmon':(.62,.13,.05),'cookie':(.55,.3,.12),'choc':(.1,.04,.02),'pad':(.75,.7,.62)})
Fq=T((-.42,Y+.05,wz0+.02),(0,0,.0),1.12)
def cap(P,a,b,ra,rb,s=(1,1,1)):
    s=np.array(s);Q=P*s;a,b=np.array(a)*s,np.array(b)*s;d=b-a;t=np.clip(((Q-a)@d)/max(d@d,1e-9),0,1);return np.linalg.norm(Q-a-t[:,None]*d,axis=1)-(ra+(rb-ra)*t)
def chain(pts,k=.015):return [(a,b,ra,rb,(1,1,1),k) for (a,ra),(b,rb) in zip(pts,pts[1:])]
def sdf(comps,lo,hi,h,cut=None):
    n=[int((b-a)/h)+1 for a,b in zip(lo,hi)];ax=[a+h*np.arange(m) for a,m in zip(lo,n)];g=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3);d=None
    for a,b,ra,rb,s,k in comps:
        e=cap(g,a,b,ra,rb,s)
        if d is None:d=e
        else:
            t=np.clip(.5+.5*(d-e)/k,0,1);d=d*(1-t)+e*t-k*t*(1-t)
    if cut:d=cut(g,d)
    v,f,_,_=marching_cubes(d.reshape(n),0);return v*h+np.array(lo),f
def put(g,m,v,f,tris,col=None,smooth=3):
    bm=bmesh.new();vs=[bm.verts.new(p) for p in v];[bm.faces.new([vs[i] for i in t]) for t in f]
    for _ in range(smooth):bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('t');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('t',me);sc.collection.objects.link(o)
    md=o.modifiers.new('d','DECIMATE');md.ratio=min(1,tris/len(f));dg=bpy.context.evaluated_depsgraph_get();me2=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o)
    bm=bmesh.new();bm.from_mesh(me2);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);P=np.array([v.co[:] for v in bm.verts]);bvh=BVHTree.FromBMesh(bm)
    ob=add(g,m,bm,Fq,smooth=180)
    if col is not None:a=ob.data.attributes.new('col','FLOAT_VECTOR','POINT');a.data.foreach_set('vector',col(P).astype(np.float32).ravel())
    return bvh
def st(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
# ------------------------------------------------ the red fox, asleep and facing you
hx,hy,hz=.070,-.078,.092
fx=chain([((-.115,.030,.080),.086),((-.03,.052,.090),.092),((.055,.030,.082),.076),((hx,-.035,.080),.056)],.035)
fx+=[((hx-.010,hy,hz),(hx+.010,hy,hz),.060,.060,(1,1.04,1.10),.022),
 ((hx-.036,hy-.014,hz-.016),(hx-.022,hy-.028,hz-.014),.026,.026,(1,1,1),.020),((hx+.036,hy-.014,hz-.016),(hx+.022,hy-.028,hz-.014),.026,.026,(1,1,1),.020),
 ((hx,hy-.040,hz-.014),(hx,hy-.084,hz-.022),.030,.0125,(1,1,1.1),.020)]
for s in(-1,1):fx.append(((hx+s*.037,hy+.012,hz+.045),(hx+s*.052,hy+.016,hz+.092),.030,.004,(1,2.0,1),.010))
tl=[((-.175,.015,.062),.036),((-.205,-.045,.056),.048),((-.185,-.110,.054),.054),((-.120,-.150,.052),.053),((-.050,-.165,.045),.043),((.000,-.168,.036),.024),((.022,-.168,.032),.006)]
fx+=chain(tl,.014)
for s in(-1,1):fx.append(((hx+s*.024,hy+.01,.026),(hx+s*.027,hy-.072,.019),.022,.0185,(1,1,1),.008))
v,f=sdf(fx,(-.28,-.24,-.012),(.17,.16,.21),.0040,lambda g,d:np.maximum(d,-g[:,2]))
def fcol(P):
    x,y,z=P.T;C=np.tile([.50,.070,.020],(len(P),1));n=.5+.5*np.sin(x*90+np.sin(z*70))*np.sin(y*80);C*= (.86+.24*n)[:,None]
    def mix(m,c):
        nonlocal C;m=np.clip(m,0,1)[:,None];C=C*(1-m)+np.array(c)*m
    cream=[.86,.76,.62];sock=[.045,.022,.018];r=np.sqrt((x-hx)**2);hd=st(.095,.075,np.linalg.norm(P-[hx,hy-.02,hz],axis=1))
    mix(hd*st(hy-.012,hy-.026,y)*st(hz+.006+.10*(r-.02),hz-.006+.10*(r-.02),z)*np.maximum(st(.011,.018,r),st(hz-.020,hz-.027,z)),cream)
    ear=(z>hz+.05)*(np.abs(y-hy-.012)<.05)*(np.abs(x-hx)<.085);mix(ear*st(hz+.066,hz+.080,z),sock);mix(ear*st(hy+.006,hy-.002,y)*st(hz+.052,hz+.060,z)*st(hz+.080,hz+.070,z)*st(.020,.012,np.abs(r-.043)),[.80,.60,.48])
    t=np.array([p for p,_ in tl]);d=np.min(np.linalg.norm(P[:,None]-t[None,4:],axis=2),1);mix((y<-.115)*(x<.045)*(z<.105)*st(-.095,-.070,x)*st(.070,.080,np.linalg.norm(P-[hx,hy-.02,hz],axis=1)),cream)
    mix((z<.05)*(y<hy+.004)*(np.abs(r-.026)<.024)*(x>.022)*st(.046,.040,z),sock)
    return C
bv=put('fox','fur',v,f,15000,fcol);nose=bv.ray_cast(Vector((hx,-.4,hz-.019)),Vector((0,1,0)))[0]
sph('fox','black',nose+Vector((0,.002,.003)),.0082,(1.25,.8,.85),P=Fq,n=16)
def onface(bvh,x,z,off=.0009):
    h,n,_,_=bvh.ray_cast(Vector((x,-.5,z)),Vector((0,1,0)))
    if h is None:h,n,_,_=bvh.find_nearest(Vector((x,-.03,z)))
    return h+n*off
for s in(-1,1):tube('fox','black',[onface(bv,hx+s*(.031+.0125*math.cos(a)),hz+.011-.0065*math.sin(a),.0022) for a in np.linspace(0,pi,12)],[.0009+.0011*math.sin(a) for a in np.linspace(.15,pi-.15,12)],6,P=Fq)
piv('fox',tuple(Fq@Vector((0,0,0))))
# ------------------------------------------------ the fox girl: nine tails, a hanbok, a persimmon ribbon
piv('girl',tuple(Fq@Vector((0,0,0))));gx=0
bm=bmesh.new();rings=[];n=96
for j in range(22):
    t=j/21;z=.004+.138*t;r=.128*(1-t)**.62+.040;k=(1-t)**1.2
    rings.append([bm.verts.new(((r+.0055*k*math.sin(a*14*2*pi/n))*math.cos(a*2*pi/n)*1.04,(r+.0055*k*math.sin(a*14*2*pi/n))*math.sin(a*2*pi/n)*.88,z)) for a in range(n)])
for a,b in zip(rings,rings[1:]):
    for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
bmesh.ops.recalc_face_normals(bm,faces=bm.faces);add('girl','persimmon',bm,Fq,smooth=180)
v,f=sdf([((0,0,.128),(0,0,.166),.043,.034,(1,1.1,1),.01)],(-.06,-.06,.08),(.06,.06,.21),.003);put('girl','jade',v,f,1600)
for s in(-1,1):
    c=chain([((s*.034,0,.163),.021),((s*.066,-.022,.128),.025),((s*.030,-.070,.112),.029)],.012);v,f=sdf(c,(-.11,-.11,.07),(.11,.05,.20),.003);put('girl','jade',v,f,1800)
    cyl('girl','cream',(s*.0265,-.0745,.1115),.0296,.0296,.008,(pi/2,0,-s*.68),P=Fq,n=28,b=.002);sph('girl','skin',(s*.013,-.090,.110),.0125,P=Fq,n=16)
tube('girl','cream',[(-.030,-.012,.187),(-.016,-.034,.172),(.006,-.0425,.150)],.0055,8,P=Fq);tube('girl','cream',[(.030,-.012,.187),(.018,-.034,.172),(.004,-.041,.152)],.0055,8,P=Fq)
for a,b,c in(((.010,-.046,.146),(.030,-.062,.150),(.036,-.050,.140)),((.010,-.046,.146),(-.014,-.062,.152),(-.020,-.052,.142))):tube('girl','persimmon',[a,b,c],[.0032,.0062,.003],8,P=Fq)
for x in(.004,.020):tube('girl','persimmon',[(.010,-.047,.145),(x+.006,-.112,.100),(x+.004,-.122,.045)],[.003,.0045,.0052],8,P=Fq)
cyl('girl','skin',(0,-.002,.190),.015,.014,.03,P=Fq,n=20)
hc=(0,-.004,.252);bmh=bmesh.new();bmesh.ops.create_uvsphere(bmh,u_segments=48,v_segments=32,radius=1);bmesh.ops.scale(bmh,vec=(.0715,.066,.066),verts=bmh.verts)
for w in bmh.verts:
    if w.co.z<0:w.co.x*=1-.16*(w.co.z/.066)**2
bmesh.ops.translate(bmh,vec=hc,verts=bmh.verts);bvh=BVHTree.FromBMesh(bmh);add('girl','skin',bmh,Fq,smooth=180)
bm=bmesh.new();L=bm.loops.layers.uv.verify();N=26;w,hh=.104,.080;V=[[bm.verts.new(onface(bvh,(i/N-.5)*w,hc[2]-.012+(j/N-.5)*hh,.0010)) for i in range(N+1)] for j in range(N+1)]
for j in range(N):
    for i in range(N):
        q=bm.faces.new((V[j][i],V[j][i+1],V[j+1][i+1],V[j+1][i]))
        for l,(a,b) in zip(q.loops,((i,j),(i+1,j),(i+1,j+1),(i,j+1))):l[L].uv=(a/N,b/N)
add('girl','d:face',bm,Fq,smooth=180,uv=1)
H=[((-.004,.008,.258),(.004,.008,.258),.076,.076,(1,1.04,1.02),.01),((0,.030,.245),(0,.052,.150),.066,.056,(1,1.2,1),.03),((0,.052,.150),(0,.060,.060),.056,.030,(1,1.2,1),.03)]
def hcut(g,d):
    q=(g-np.array([0,-.082,.236]))/np.array([.060,.062,.050]);return np.maximum(d,-(np.linalg.norm(q,axis=1)-1)*.05)
v,f=sdf(H,(-.10,-.09,.02),(.10,.13,.35),.0036,hcut);put('girl','hair',v,f,6000)
bangs=[]
for x0,x1,z1,y1 in((-.014,-.057,.246,-.052),(-.010,-.036,.257,-.067),(-.004,-.012,.262,-.0735),(.008,.014,.258,-.0735),(.014,.038,.256,-.067),(.018,.058,.246,-.052)):bangs+=chain([((x0,-.030,.324),.012),((x0*.5+x1*.5,-.062,.302),.0165),((x1,y1,z1+.018),.0125),((x1*1.03,y1-.001,z1),.0020)],.006)
for s in(-1,1):bangs+=chain([((s*.058,-.028,.290),.016),((s*.075,-.040,.240),.0155),((s*.074,-.048,.185),.0130),((s*.066,-.056,.135),.0085),((s*.058,-.060,.108),.0015)],.010)
bangs+=chain([((.0,-.01,.330),.008),((.016,-.022,.350),.005),((.026,-.024,.345),.001)],.006)
v,f=sdf(bangs,(-.105,-.10,.095),(.105,.02,.37),.0030);put('girl','hair',v,f,9000)
# ears and nine tails share the fur
def white(P):return np.tile([.80,.77,.80],(len(P),1))
ec=[((s*.044,.004,.312),(s*.062,.004,.372),.030,.004,(1,1.9,1),.008) for s in(-1,1)]
def ecol(P):
    C=white(P);r=np.abs(P[:,0]);c=.044+(P[:,2]-.312)*.3;m=st(-.0065,-.0105,P[:,1])*st(.015,.010,np.abs(r-c)+np.maximum(0,P[:,2]-.335)*.45)*st(.316,.324,P[:,2]);return C*(1-m[:,None])+np.array([.78,.36,.34])*m[:,None]
v,f=sdf(ec,(-.11,-.04,.27),(.11,.05,.40),.0032);put('girl','fur',v,f,2600,ecol)
tails=[]
for i in range(9):
    a=(i-4)*math.radians(20);s,c=math.sin(a),math.cos(a);b=np.array([s*.02,.070,.050]);y=.012*(i%2);curl=np.sign(i-4)*.028 if i!=4 else .012
    p=lambda l,q=0:tuple(b+np.array([s*l*1.02+c*q,.030+y+.02*l,c*l*.98+.022-s*q]))
    tails+=chain([(tuple(b),.014),(p(.085),.029),(p(.165,curl*.25),.039),(p(.235,curl),.030),(p(.290,curl*2.1),.003)],.004)
v,f=sdf(tails,(-.34,.03,-.02),(.34,.18,.42),.0050,lambda g,d:np.maximum(d,-g[:,2]))
def tcol(P):
    C=white(P);r=np.linalg.norm((P-np.array([0,.09,.06]))*[1,0,1],axis=1);m=(st(.225,.285,r)*.85)[:,None];return C*(1-m)+np.array([.80,.40,.30])*m
put('girl','fur',v,f,17000,tcol)
for i in range(5):
    q=i*2*pi/5;sph('girl','persimmon',(.052+.0095*math.cos(q),-.050,.292+.0095*math.sin(q)),.0072,(1,.6,1),P=Fq,n=12)
sph('girl','yellow',(.052,-.055,.292),.0048,P=Fq,n=12)
# ------------------------------------------------ hobbies and community, on the wall and the desk
for g_,x in(('wins',1.86),('play',2.44)):
    piv(g_,(x,Y-.02,2.30));box(g_,'walnut',(x,Y-.012,2.30),(.50,.024,.36),.005);quad(g_,g_,(x,Y-.0252,2.30),.455,.315)
piv('pad',(2.03,1.62,.83));pm=T((2.02,1.62,.836),(0,0,.35))
v,f=sdf([((-.030,0,0),(.030,0,0),.026,.026,(1,1,1.7),.02),((-.050,-.004,0),(-.062,-.050,-.002),.021,.016,(1,1,1.3),.02),((.050,-.004,0),(.062,-.050,-.002),.021,.016,(1,1,1.3),.02)],(-.09,-.08,-.03),(.09,.04,.03),.003);k_=Fq;Fq=pm;put('pad','pad',v,f,2500);Fq=k_
for x,y in((-.024,-.012),(.024,-.012)):cyl('pad','black',(x,y,.018),.0085,.0075,.010,P=pm,n=18,b=.002)
for i,m in enumerate(('red','jade','yellow','navy')):q=i*pi/2;sph('pad',m,(.044+.009*math.cos(q),.008+.009*math.sin(q),.0145),.0038,(1,1,.6),P=pm,n=10)
box('pad','black',(-.044,.008,.0150),(.020,.0065,.004),.001,P=pm);box('pad','black',(-.044,.008,.0150),(.0065,.020,.004),.001,P=pm)
piv('plate',(.40,1.63,dz));lathe('plate','cream',(.40,1.63,dz+.001),[(0,.004),(.045,.004),(.066,.012),(.068,.0145),(.064,.014),(.044,.0075),(0,.0075)])
for i,(x,y,z,r) in enumerate(((-.018,.012,.0125,.0),(.022,.008,.0125,.4),(.0,-.022,.0125,.2),(.004,.002,.0225,.1))):
    piv('ck%d'%i,(.40+x,1.63+y,dz+z));cyl('ck%d'%i,'cookie',(.40+x,1.63+y,dz+z),.0215,.0205,.009,(0,.05*(i%2),0),n=26,b=.003)
    for j in range(6):q=j*2.4+i;rr=.004+.0024*j;sph('ck%d'%i,'choc',(.40+x+rr*math.cos(q),1.63+y+rr*math.sin(q),dz+z+.0042),.0024,(1,1,.7),n=8)
# ---- join and unwrap into their own light atlas
gr={}
for g,m,o in parts:gr.setdefault((g,m),[]).append(o)
objs=[]
for (g,m),o_ in gr.items():
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in o_];bpy.context.view_layer.objects.active=o_[0]
    if len(o_)>1:bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active;o.name='C.'+g+'|'+m;o['g']=g;o['m']=m;objs.append(o)
for o in objs:o.data.uv_layers[0].name='uv';o.data.uv_layers.active=o.data.uv_layers.new(name='lm')
bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=objs[0];bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=0,area_weight=0);bpy.ops.uv.average_islands_scale();bpy.ops.uv.pack_islands(margin=.0016,margin_method='FRACTION',rotate=True,shape_method='AABB');bpy.ops.object.mode_set(mode='OBJECT')
json.dump(W,open('cpivots.json','w'));print('CHAR verts',sum(len(o.data.vertices) for o in objs),len(objs))
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/room/char.blend')
