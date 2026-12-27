import bpy,bmesh,math,random,json,sys,numpy as np
from mathutils import Matrix,Vector,Euler
from skimage.measure import marching_cubes
R=random.Random(4);pi=math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
MAT={ # flat colours used while baking; the page uses the same names
'wall':(.17,.27,.215),'ceil':(.62,.56,.46),'floor':(.30,.165,.08),'oak':(.44,.255,.125),'walnut':(.20,.10,.05),'paint':(.70,.65,.54),
'brass':(.75,.5,.2),'black':(.025,.024,.026),'steel':(.55,.55,.56),'linen':(.62,.52,.37),'paper':(.8,.74,.62),'ceramic':(.62,.24,.13),'pot':(.5,.24,.13),
'leaf':(.10,.24,.07),'soil':(.05,.03,.02),'rug':(.42,.13,.09),'wool':(.66,.56,.40),'red':(.6,.05,.04),'yellow':(.85,.45,.05),'fox':(.55,.12,.04),
'cream':(.75,.66,.5),'teal':(.06,.23,.24),'navy':(.05,.08,.17),'cell':(.02,.03,.08),'post':(.08,.32,.45),'pcb':(.02,.2,.12),'coffee':(.08,.03,.012),'peg':(.58,.38,.2),
'bulb':(1,.7,.35),'shade':(.8,.62,.38),'glass':(.9,.9,.9),'peghole':(.36,.24,.13),'violet':(.24,.11,.45),'plum':(.3,.08,.1),'moss':(.2,.25,.09),'flame':(1,.6,.2)}
mats={}
def mat(n):
    if n in mats:return mats[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear()
    o=t.nodes.new('ShaderNodeOutputMaterial');c=MAT.get(n,(.6,.55,.45))
    if n.startswith('d:'):c={'d:screen':(.05,.05,.05)}.get(n,(.55,.42,.32))
    if n in('bulb','flame'):
        s=t.nodes.new('ShaderNodeEmission');s.inputs[0].default_value=(1,.58,.24,1);s.inputs[1].default_value=0;s.name='EM'
    elif n=='shade':
        s=t.nodes.new('ShaderNodeMixShader');a=t.nodes.new('ShaderNodeBsdfDiffuse');b=t.nodes.new('ShaderNodeBsdfTranslucent');a.inputs[0].default_value=b.inputs[0].default_value=(*c,1);t.links.new(a.outputs[0],s.inputs[1]);t.links.new(b.outputs[0],s.inputs[2])
    else:
        s=t.nodes.new('ShaderNodeBsdfDiffuse');s.inputs[0].default_value=(*c,1)
    t.links.new(s.outputs[0],o.inputs[0]);mats[n]=m;return m
parts=[] # (group,mat,mesh object)
def add(g,m,bm,M=Matrix(),smooth=40,uv=None,axis=None):
    bm.normal_update();me=bpy.data.meshes.new(g+m);L=bm.loops.layers.uv.verify()
    if uv is None:
        ex=[max(v.co[i] for v in bm.verts)-min(v.co[i] for v in bm.verts) for i in range(3)];lg=axis if axis is not None else ex.index(max(ex));ou,ov=R.random()*3,R.random()*3
        for f in bm.faces:
            n=[abs(x) for x in f.normal];k=n.index(max(n));r=[i for i in range(3) if i!=k]
            a,b=(lg,[i for i in r if i!=lg][0]) if lg in r else r
            for l in f.loops:l[L].uv=(l.vert.co[a]+ou,l.vert.co[b]+ov)
    bm.to_mesh(me);bm.free();me.transform(M)
    if M.determinant()<0:me.flip_normals()
    if smooth:
        me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));me.set_sharp_from_angle(angle=math.radians(smooth))
    o=bpy.data.objects.new(g+'.'+m,me);sc.collection.objects.link(o);me.materials.append(mat(m));parts.append((g,m,o));return o
def T(p=(0,0,0),r=(0,0,0),s=1):return Matrix.Translation(p)@Euler(r).to_matrix().to_4x4()@Matrix.Scale(s,4)
def box(g,m,p,s,b=.004,r=(0,0,0),P=Matrix(),seg=2,axis=None):
    bm=bmesh.new();bmesh.ops.create_cube(bm,size=1);bmesh.ops.scale(bm,vec=s,verts=bm.verts)
    if b:bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(b,min(s)*.45),segments=seg,profile=.5,affect='EDGES')
    return add(g,m,bm,P@T(p,r),axis=axis)
def cyl(g,m,p,r1,r2,h,r=(0,0,0),P=Matrix(),n=28,b=0):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r1,radius2=r2,depth=h)
    if b:bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and any(len(f.verts)>4 for f in e.link_faces)],offset=b,segments=2,profile=.5,affect='EDGES')
    return add(g,m,bm,P@T(p,r))
def sph(g,m,p,r,s=(1,1,1),P=Matrix(),n=24,half=False):
    bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=n,v_segments=n//2,radius=r)
    if half:bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,0),plane_no=(0,0,-1),clear_outer=True)
    bmesh.ops.scale(bm,vec=s,verts=bm.verts);return add(g,m,bm,P@T(p),smooth=180)
def lathe(g,m,p,pts,P=Matrix(),n=40):
    bm=bmesh.new();rings=[]
    for r,z in pts:rings.append([bm.verts.new((r*math.cos(a*2*pi/n),r*math.sin(a*2*pi/n),z)) for a in range(n)])
    for a,b in zip(rings,rings[1:]):
        for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return add(g,m,bm,P@T(p),smooth=50)
def tube(g,m,pts,r,n=8,P=Matrix(),closed=False):
    pts=[Vector(p) for p in pts];bm=bmesh.new();rings=[];N=len(pts)
    for i,p in enumerate(pts):
        t=((pts[(i+1)%N]-pts[i-1]) if closed else (pts[min(i+1,N-1)]-pts[max(i-1,0)])).normalized();u=t.cross(Vector((0,0,1)) if abs(t.z)<.95 else Vector((1,0,0))).normalized();v=t.cross(u)
        rr=r[i] if isinstance(r,(list,tuple)) else r
        rings.append([bm.verts.new(p+rr*(u*math.cos(a*2*pi/n)+v*math.sin(a*2*pi/n))) for a in range(n)])
    for a,b in list(zip(rings,rings[1:]))+([(rings[-1],rings[0])] if closed else []):
        for i in range(n):bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    if not closed:bm.faces.new(rings[0][::-1]);bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return add(g,m,bm,P,smooth=60)
def quad(g,key,p,w,h,r=(0,0,0),P=Matrix()):
    """upright picture facing the viewer (-y); uv 0..1"""
    bm=bmesh.new();v=[bm.verts.new(c) for c in((-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2))];f=bm.faces.new(v);L=bm.loops.layers.uv.verify()
    for l,u in zip(f.loops,((0,0),(1,0),(1,1),(0,1))):l[L].uv=u
    return add(g,'d:'+key,bm,P@T(p,r),smooth=0,uv=1)
def curve(P0,P1,sag,n=24):
    a,b=Vector(P0),Vector(P1);return [a.lerp(b,i/(n-1))-Vector((0,0,4*sag*(i/(n-1))*(1-i/(n-1)))) for i in range(n)]
W=[] # groups with pivots
def piv(n,p):W.append((n,p))

# ---- shell
X,Y,Z=2.75,2.0,2.62;wx,wz0,wz1=.78,1.02,2.12
def plane(m,p,s,r):
    bm=bmesh.new();bmesh.ops.create_grid(bm,x_segments=1,y_segments=1,size=.5);bmesh.ops.scale(bm,vec=(s[0],s[1],1),verts=bm.verts);return add('room',m,bm,T(p,r),smooth=0)
plane('floor',(0,-.6,0),(5.5,5.2),(0,0,0));plane('ceil',(0,-.6,Z),(5.5,5.2),(pi,0,0))
plane('wall',(-X,-.6,Z/2),(5.2,Z),(pi/2,0,pi/2));plane('wall',(X,-.6,Z/2),(5.2,Z),(pi/2,0,-pi/2));plane('wall',(0,-3.2,Z/2),(5.5,Z),(pi/2,0,pi))
for x0,x1,z0,z1 in((-X,-wx,0,Z),(wx,X,0,Z),(-wx,wx,0,wz0),(-wx,wx,wz1,Z)):plane('wall',((x0+x1)/2,Y,(z0+z1)/2),(x1-x0,z1-z0),(pi/2,0,0))
# window reveal, sill and frame
D=.30
box('room','paint',(-wx-.0,Y+D/2,(wz0+wz1)/2),(.02,D,wz1-wz0),.002);box('room','paint',(wx,Y+D/2,(wz0+wz1)/2),(.02,D,wz1-wz0),.002);box('room','paint',(0,Y+D/2,wz1),(2*wx,D,.02),.002)
box('room','oak',(0,Y+.09,wz0-.015),(2*wx+.16,.46,.045),.008)
for s in(-1,1):box('room','paint',(s*(wx+.045),Y-.012,(wz0+wz1)/2+.02),(.09,.03,wz1-wz0+.13),.006)
box('room','paint',(0,Y-.012,wz1+.045),(2*wx+.18,.032,.1),.006)
fy=Y+D-.03
for x in(-wx+.03,0,wx-.03):box('room','paint',(x,fy,(wz0+wz1)/2),(.05,.045,wz1-wz0),.005)
for z in(wz0+.03,wz1-.03,1.72):box('room','paint',(0,fy,z),(2*wx,.04,.045 if z!=1.72 else .028),.005)
# skirting, ceiling beams
box('room','paint',(0,Y-.01,.06),(5.5,.02,.12),.005)
for y in(-1.6,-.2,1.2):box('room','walnut',(0,y,Z-.05),(5.5,.13,.12),.01)
# curtains
def curtain(x0,x1,ph):
    bm=bmesh.new();nx,nz=90,14;V=[]
    for j in range(nz+1):
        z=2.27-(2.27-.80)*j/nz;row=[]
        for i in range(nx+1):
            u=i/nx;k=.75+.25*math.sin(j/nz*pi);cx=(x0+x1)/2;x=cx+(x0-cx+(x1-x0)*u)*(1-.13*math.sin(j/nz*pi*.9));y=Y-.085+.030*k*math.sin(u*pi*13+ph+.35*math.sin(j*.5))+.008*math.sin(u*31+j)
            row.append(bm.verts.new((x,y,z)))
        V.append(row)
    for j in range(nz):
        for i in range(nx):bm.faces.new((V[j+1][i],V[j+1][i+1],V[j][i+1],V[j][i]))
    add('room','linen',bm,smooth=180,axis=2)
curtain(-1.16,-.74,0);curtain(.74,1.16,1)
tube('room','brass',[(-1.28,Y-.085,2.29),(1.28,Y-.085,2.29)],.011);[sph('room','brass',(s*1.29,Y-.085,2.29),.022) for s in(-1,1)]
# ---- desk
dz=.76
box('room','oak',(0,1.60,dz-.02),(2.36,.72,.042),.007)
for x in(-1.1,1.1):
    for y in(1.31,1.89):cyl('room','oak',(x,y,(dz-.04)/2),.02,.032,dz-.04)
box('room','oak',(0,1.89,dz-.09),(2.16,.022,.1),.003);box('room','oak',(0,1.31,dz-.085),(2.16,.022,.085),.003)
for x in(-.55,.55):sph('room','brass',(x,1.292,dz-.085),.013)
# stool
lathe('room','wool',(-.28,.92,.44),[(0,.05),(.12,.048),(.165,.03),(.175,.0),(.165,-.012),(0,-.014)]);cyl('room','walnut',(-.28,.92,.415),.17,.17,.03,b=.006)
for a in range(4):
    q=a*pi/2+.5;cyl('room','walnut',(-.28+.14*math.cos(q),.92+.14*math.sin(q),.2),.012,.018,.41,(.08*math.sin(q),-.08*math.cos(q),0))
# rug
bm=bmesh.new();bmesh.ops.create_circle(bm,cap_ends=True,segments=72,radius=1.12);ex=bmesh.ops.extrude_face_region(bm,geom=bm.faces[:]);bmesh.ops.translate(bm,vec=(0,0,.014),verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);add('room','rug',bm,T((0,.35,.001)))
# ---- laptop
piv('laptop',(-.16,1.66,dz));L=T((-.16,1.60,dz+.002),(0,0,.09))
box('laptop','steel',(0,0,.009),(.34,.235,.015),.005,P=L);quad('laptop','keys',(0,.028,.0172),.30,.115,(-pi/2,0,0),L);box('laptop','black',(0,-.075,.0168),(.1,.065,.0012),.0005,P=L)
S=L@T((0,.115,.016),(-.30,0,0));box('laptop','steel',(0,.004,.112),(.34,.007,.224),.003,P=S);quad('laptop','screen',(0,-.0002,.114),.325,.208,P=S)
# ---- drawing tablet on an easel stand
piv('art',(-.72,1.6,dz));A=T((-.72,1.56,dz+.012),(-.42,0,.16))
box('art','black',(0,.006,.125),(.40,.011,.262),.005,P=A);quad('art','art',(0,-.0002,.127),.366,.226,P=A);box('art','oak',(0,-.012,-.004),(.3,.045,.016),.004,P=A)
for x in(-.1,.1):box('art','oak',(-.72+x,1.72,dz+.085),(.018,.014,.2),.003,(.45,0,.16))
tube('pen','cream',[(-.86,1.37,dz+.006),(-.72,1.385,dz+.006)],.0045);cyl('pen','black',(-.712,1.386,dz+.006),.0045,.0008,.016,(0,pi/2,.1),n=10);piv('pen',(-.79,1.38,dz+.006))
# ---- lamp
piv('lamp',(.93,1.68,dz));cyl('lamp','brass',(.93,1.68,dz+.01),.085,.08,.02,b=.005);cyl('lamp','brass',(.93,1.68,dz+.16),.008,.008,.3)
lathe('lamp','brass',(.93,1.68,dz+.04),[(.012,-.02),(.03,0),(.034,.03),(.018,.07),(.01,.1)])
bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=False,segments=48,radius1=.135,radius2=.085,depth=.17);add('lamp','shade',bm,T((.93,1.68,dz+.335)),smooth=180)
bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=False,segments=48,radius1=.133,radius2=.083,depth=.17);bmesh.ops.reverse_faces(bm,faces=bm.faces);add('lamp','shade',bm,T((.93,1.68,dz+.335)),smooth=180)
sph('lamp','bulb',(.93,1.68,dz+.335),.03)
# ---- mug with coffee
piv('mug',(.24,1.42,dz));M_=(.24,1.42,dz)
lathe('mug','ceramic',M_,[(0,.004),(.03,.0),(.038,.006),(.042,.03),(.043,.09),(.0425,.094),(.039,.093),(.0385,.03),(0,.012)]);cyl('mug','coffee',(.24,1.42,dz+.078),.039,.039,.002)
tube('mug','ceramic',[(.24+.04+.028*math.sin(a),1.42,dz+.05+.026*math.cos(a)) for a in np.linspace(0,pi,12)],.006);cyl('room','walnut',(.24,1.42,dz+.0),.06,.06,.008,b=.002)
# ---- letter for contact
piv('letter',(.5,1.44,dz));E_=T((.50,1.45,dz+.003),(0,0,-.2))
box('letter','cream',(0,0,.001),(.20,.135,.003),.001,P=E_);quad('letter','letter',(0,0,.0032),.196,.131,(-pi/2,0,0),E_);cyl('letter','red',(.0,-.02,.0052),.016,.016,.005,P=E_,b=.0015)
tube('letter','black',[(.56,1.36,dz+.008),(.70,1.40,dz+.008)],.0055)
# ---- face-down card
piv('set',(.03,1.37,dz+.004));C_=T((.03,1.37,dz+.004),(0,0,pi/2-.12));box('set','cream',(0,0,0),(.088,.128,.0022),.0009,P=C_);quad('set','back',(0,0,.0014),.085,.125,(-pi/2,0,0),C_);quad('set','serious',(0,0,-.0014),.085,.125,(pi/2,0,0),C_)
# ---- microphone on a table stand
piv('mic',(.62,1.72,dz));cyl('mic','black',(.62,1.74,dz+.008),.06,.058,.016,b=.004);cyl('mic','steel',(.62,1.74,dz+.09),.005,.005,.16)
m_=T((.62,1.71,dz+.19),(1.05,0,-.35));cyl('mic','black',(0,0,-.055),.012,.019,.12,P=m_);cyl('mic','red',(0,0,.012),.021,.021,.016,P=m_);sph('mic','steel',(0,0,.045),.032,(1,1,1.12),P=m_);sph('mic','red',(0,-.018,-.03),.003,P=m_)
# ---- string lights and the five project cards
line=curve((-1.72,1.86,2.40),(1.72,1.86,2.40),.13,60);tube('room','black',line,.0032,6)
def at(x):
    i=min(range(60),key=lambda k:abs(line[k].x-x));return line[i]
for i in range(13):
    x=-1.56+i*.26;p=at(x);cyl('room','black',(p.x,p.y,p.z-.012),.007,.007,.022,n=12);sph('room','bulb',(p.x,p.y,p.z-.040),.017,(1,1,1.25),n=16)
cw,ch=.176,.256
for i,k in enumerate(['meiocg','instapped','aster','castelmei','cl']):
    x=(i-2)*.262;p=at(x+.0);z=p.z-.012;piv(k,(x,p.y-.012,z));K=T((x,p.y-.012,z),(-.03,(i%2-.5)*.07,0))
    box(k,'cream',(0,0,-ch/2),(cw,.0028,ch),.001,P=K);quad(k,k,(0,-.0018,-ch/2),cw-.006,ch-.006,P=K);quad(k,'back',(0,.0018,-ch/2),cw-.006,ch-.006,(0,0,pi),K)
    for s in(-1,1):box(k,'peg',(s*.045,0,.0),(.011,.02,.05),.002,P=K)
# ---- felt fox on the sill
def fox():
    c=[((-.10,.03,.085),.095,0),((-.02,.05,.097),.1,0),((.07,.03,.09),.084,0),((.125,-.02,.085),.062,0)]
    g=np.mgrid[-.27:.25:131j,-.22:.19:103j,-.02:.21:59j];P=g.reshape(3,-1).T
    def cap(a,b,ra,rb):
        a,b=np.array(a),np.array(b);d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1);return np.linalg.norm(P-a-t[:,None]*d,axis=1)-(ra+(rb-ra)*t)
    comp=[]
    for (a,ra,_),(b,rb,_) in zip(c,c[1:]):comp.append((cap(a,b,ra,rb),0,.03))
    comp.append((cap((.095,-.085,.082),(.12,-.05,.085),.060,.058),0,.02))
    comp.append((cap((.085,-.11,.066),(.028,-.142,.052),.036,.014),1,.014))
    tl=[((-.17,.02,.062),.040),((-.195,-.06,.056),.050),((-.14,-.13,.052),.054),((-.06,-.165,.048),.047),((.0,-.182,.040),.030),((.035,-.186,.034),.010)]
    for i,((a,ra),(b,rb)) in enumerate(zip(tl,tl[1:])):comp.append((cap(a,b,ra,rb),0 if i<3 else 1,.02))
    comp.append((cap((.13,-.10,.03),(.05,-.14,.018),.022,.018),2,.012))
    for ex in(.068,.142):comp.append((cap((ex,-.085,.125),(ex+(ex-.1)*.25,-.082,.172),.024,.006),3,.01))
    d=comp[0][0].copy();col=np.zeros(len(P),int)
    for s,k,kk in comp[1:]:
        h=np.clip(.5+.5*(d-s)/kk,0,1);d=d*(1-h)+s*h-kk*h*(1-h);col=np.where(h>.5,k,col)
    d+= .0012*np.sin(P[:,0]*260)*np.sin(P[:,1]*241)*np.sin(P[:,2]*223);d=np.maximum(d,-P[:,2])
    v,f,_,_=marching_cubes(d.reshape(g.shape[1:]),0);sp=np.array([.52/130,.41/102,.23/58]);v=v*sp+np.array([-.27,-.22,-.02])
    bm=bmesh.new();vs=[bm.verts.new(p) for p in v];[bm.faces.new((vs[a],vs[b],vs[c])) for a,b,c in f]
    bmesh.ops.smooth_vert(bm,verts=bm.verts,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    P=v;C=np.tile([.80,.33,.10],(len(v),1))
    def mix(m,c):
        nonlocal C;m=np.clip(m,0,1)[:,None];C=C*(1-m)+np.array(c)*m
    mix((v[:,0]+.045)/.03*(v[:,1]<-.12)*(v[:,2]<.105)*(v[:,0]<.06),[.93,.86,.72]);mix((.066-v[:,2])/.012*(v[:,0]>.02)*(v[:,1]<-.07),[.93,.86,.72])
    mix((v[:,2]-.148)/.012*(v[:,1]<-.03)*(v[:,0]>.03),[.16,.09,.07]);mix(1-np.linalg.norm(v-np.array([.018,-.150,.054]),axis=1)/.012,[.05,.03,.03])
    o=add('fox','fox',bm,T((-.42,Y+.07,wz0+.008),(0,0,.05),1.12),smooth=180);a=o.data.attributes.new('col','FLOAT_VECTOR','POINT');a.data.foreach_set('vector',C.astype(np.float32).ravel())
piv('fox',(-.42,Y+.07,wz0+.008));fox();F=T((-.42,Y+.07,wz0+.008),(0,0,.05),1.12)
for x,y in((.062,-.1475),(.121,-.146)):tube('fox','black',[(x+.012*math.cos(a),y-.0015-.002*math.sin(a),.092-.006*math.sin(a)) for a in np.linspace(0,pi,8)],.0016,6,P=F)
lathe('room','wool',(-.42,Y+.05,wz0+.008),[(0,.0),(.24,.0),(.255,.006),(.24,.012),(0,.012)])
# ---- little plant on the sill
def plant(g,p,n,L,droop,sc_=1):
    lathe(g,'pot',p,[(0,0),(.042*sc_,0),(.056*sc_,.085*sc_),(.06*sc_,.09*sc_),(.052*sc_,.09*sc_),(.05*sc_,.078*sc_),(0,.076*sc_)])
    for i in range(n):
        a=R.random()*2*pi;l=L*(.5+R.random()*.6);dr=droop*(.5+R.random());b=Vector(p)+Vector((0,0,.08*sc_));d=Vector((math.cos(a),math.sin(a)*.6-.15,0));pts=[b+d*(l*t)+Vector((0,0,l*(1.1*t-dr*t*t*1.6))) for t in np.linspace(0,1,7)]
        tube(g,'leaf',pts,.0014,5);nl=2+int(dr*3)
        for j in range(nl):
            q=pts[-1-j] if j<5 else pts[2];s=.026+R.random()*.02;bm=bmesh.new();o=[(0,0),(.5,.42),(.95,.4),(1.5,.0),(.95,-.4),(.5,-.42)];cv=[bm.verts.new((x*s,y*s,-.18*s*x*x)) for x,y in o];m=bm.verts.new((.8*s,0,-.24*s))
            for k in range(6):bm.faces.new((cv[k],cv[(k+1)%6],m))
            bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
            for f in bm.faces:
                if f.normal.z<0:f.normal_flip()
            add(g,'leaf',bm,Matrix.Translation(q)@Euler((R.uniform(-.5,.5),R.uniform(.0,.9),a+R.uniform(-1.1,1.1))).to_matrix().to_4x4(),smooth=180)
plant('room',(-1.04,1.80,dz),18,.15,.45,1.1)
# ---- solar panel outside on a ledge
box('room','walnut',(0,Y+.62,wz0-.09),(2.2,.55,.05),.01)
sx,sy,sz=.37,Y+.60,wz0-.065;piv('solar',(sx,sy,sz));K=.355
box('solar','post',(sx,sy,sz+K/2),(.085,.10,K),.006);box('solar','violet',(sx,sy-.053,sz+K-.09),(.03,.008,.09),.003);box('solar','navy',(sx,sy-.053,sz+.12),(.05,.008,.034),.003);cyl('solar','steel',(sx,sy,sz+K+.012),.017,.017,.15,(pi/2,0,0));sph('solar','bulb',(sx,sy-.08,sz+K+.012),.010)
for s_,k in((-1,'wl'),(1,'wr')):
    piv(k,(sx+s_*.02,sy,sz+K+.016));zz=sz+K+.018;box(k,'steel',(sx+s_*.17,sy,zz),(.29,.36,.012),.003);quad(k,'cells',(sx+s_*.17,sy,zz+.0066),.278,.348,(-pi/2,0,0));quad(k,'cells',(sx+s_*.17,sy,zz-.0066),.278,.348,(pi/2,0,0))
    for y in(-.1,.1):tube(k,'steel',[(sx+s_*.03,sy+y,sz+K-.035),(sx+s_*.17,sy+y,sz+K+.008)],.006,6)
# ---- bookshelf
bx0,bx1,by=-2.58,-1.36,1.83;bz=[.09,.52,.96,1.36,1.78,2.12]
for x in(bx0,bx1):box('room','walnut',(x,by,1.07),(.03,.32,2.14),.004)
for z in bz:box('room','walnut',((bx0+bx1)/2,by,z),(bx1-bx0,.32,.026),.004)
box('room','oak',((bx0+bx1)/2,Y-.008,1.07),(bx1-bx0,.012,2.1),0,axis=2)
pal=['plum','teal','navy','moss','ceramic','cream','walnut','violet','linen']
def books(x,z,n,maxh=.27,lean=0):
    for i in range(n):
        w=R.uniform(.022,.045);h=R.uniform(.19,maxh);d=R.uniform(.15,.2);c=R.choice(pal);g='room';y=1.75+d/2-.02-.03*R.random();box(g,c,(x+w/2,y,z+.013+h/2),(w-.002,d,h),.004);box(g,'paper',(x+w/2,y+.004,z+.013+h/2+.001),(w-.012,d-.006,h-.004),.0);
        if R.random()<.6:box(g,'brass',(x+w/2,y-d/2-.0004,z+.013+h*.8),(w-.006,.001,.006),0)
        x+=w
    return x
# the skills shelf: one labelled book each
x=bx0+.03
for i,(k,c) in enumerate((('b0','teal'),('b1','plum'),('b2','moss'),('b3','navy'),('b4','ceramic'),('b5','violet'),('b6','walnut'),('b7','teal'))):
    w=[.062,.07,.056,.066,.06,.064,.056,.068][i];h=[.30,.27,.31,.285,.30,.265,.31,.29][i];z=bz[3]+.013;g='books';box(g,c,(x+w/2,1.79,z+h/2),(w-.003,.2,h),.007);box(g,'paper',(x+w/2,1.796,z+h/2+.001),(w-.016,.2,h-.003),0);quad(g,k,(x+w/2,1.6893,z+h/2),w-.008,h-.02);x+=w
piv('books',(-2.3,1.79,bz[3]))
nx=x+.03;piv('next',(nx+.05,1.76,bz[3]+.013));quad('next','next',(nx+.055,1.70,bz[3]+.062),.1,.075,(-.25,0,0));box('next','peg',(nx+.055,1.712,bz[3]+.02),(.05,.03,.012),.002)
x=nx+.15;books(x,bz[3],7,.29)
# medals in a shadow box
piv('awards',(-2.24,1.73,bz[2]+.013));Q=T((-2.24,1.74,bz[2]+.015),(-.09,0,.05));box('awards','walnut',(0,.012,.15),(.44,.03,.30),.006,P=Q);box('awards','cream',(0,-.004,.15),(.40,.004,.26),.001,P=Q)
for i,(c,k) in enumerate((('violet','m0'),('plum','m1'),('teal','m2'))):
    xx=(i-1)*.125
    for s in(-1,1):box('awards',c,(xx+s*.012,-.009,.205),(.022,.003,.10),.0008,(0,s*.2,0),Q)
    cyl('awards','brass',(xx,-.013,.115),.042,.042,.009,(pi/2,0,0),Q,n=40,b=.003);quad('awards',k,(xx,-.0182,.115),.056,.056,P=Q)
books(-1.96,bz[2],5,.3);
piv('quiz',(-1.56,1.72,bz[2]+.013));cyl('quiz','black',(-1.56,1.75,bz[2]+.038),.088,.08,.05,b=.006);cyl('quiz','steel',(-1.56,1.75,bz[2]+.066),.066,.066,.01);piv('dome',(-1.56,1.75,bz[2]+.07));sph('dome','red',(-1.56,1.75,bz[2]+.07),.056,(1,1,.72),half=True)
# top shelves: hard hat, trailing plant, radio
piv('safety',(-2.22,1.74,bz[4]+.013));H=T((-2.22,1.75,bz[4]+.02),(-.16,0,.35),.115)
sph('safety','yellow',(0,0,.08),1.0,(1,1.16,.86),H,40,True);bm=bmesh.new();bmesh.ops.create_circle(bm,cap_ends=True,segments=56,radius=1.13);ex=bmesh.ops.extrude_face_region(bm,geom=bm.faces[:]);bmesh.ops.translate(bm,vec=(0,0,.08),verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);add('safety','yellow',bm,H@Matrix.Translation((0,-.12,0))@Matrix.Diagonal((1,1.22,1,1)))
for q in(-.33,0,.33):tube('safety','yellow',[(q*(1-.25*abs(math.cos(a))),1.17*math.cos(a)*.98,.08+.875*math.sin(a)*(1-.06*abs(q)*2)) for a in np.linspace(.12,pi-.12,24)],.055,8,P=H)
quad('safety','so2',(0,-1.10,.42),.52,.30,(-.42,0,0),H)
plant('room',(-1.62,1.72,bz[4]+.013),26,.20,1.25,1.35)
books(-2.0,bz[4],5,.27)
piv('radio',(-2.2,1.72,bz[1]+.013));r_=T((-2.2,1.73,bz[1]+.015),(0,0,.12));box('radio','oak',(0,0,.105),(.36,.15,.2),.022,P=r_,seg=4);box('radio','linen',(-.062,-.0745,.105),(.19,.006,.15),.004,P=r_);cyl('radio','brass',(.105,-.08,.135),.034,.034,.012,(pi/2,0,0),r_,b=.003);piv('knob',tuple((r_@Vector((.105,-.09,.055)))));cyl('knob','brass',(.105,-.085,.055),.019,.018,.022,(pi/2,0,0),r_,b=.003);sph('radio','bulb',(.155,-.077,.175),.004,P=r_);tube('radio','brass',[(-.15,.03,.2),(.12,.05,.40)],.0025,6,P=r_)
books(-1.94,bz[1],8,.3);
# bottom baskets
for x in(-2.24,-1.7):box('room','peg',(x,1.80,.22),(.46,.25,.23),.03,seg=4);tube('room','walnut',[(x+.06*math.cos(a),1.671,.27+.018*math.sin(a)) for a in np.linspace(0,pi,10)],.006)
# candle
cyl('room','brass',(-1.50,1.70,bz[1]+.018),.045,.045,.01,b=.002);cyl('room','cream',(-1.50,1.70,bz[1]+.075),.028,.029,.105,b=.004);sph('room','flame',(-1.50,1.70,bz[1]+.147),.0075,(1,1,2))
# ---- right: pegboard with the gear train, badge, headset
px0,px1,pz0,pz1=1.36,2.60,1.10,2.02;box('room','peghole',((px0+px1)/2,Y-.012,(pz0+pz1)/2),(px1-px0,.02,pz1-pz0),.004)
for z in(pz0,pz1):box('room','oak',((px0+px1)/2,Y-.018,z),(px1-px0+.04,.035,.035),.004)
for x in(px0,px1):box('room','oak',(x,Y-.018,(pz0+pz1)/2),(.035,.035,pz1-pz0+.035),.004)
mod=.0112
def gear(g,m,N,p,hole,ph):
    r=mod*N/2;bm=bmesh.new();ring=[]
    for i in range(N):
        a=i/N*2*pi+ph;w=2*pi/N
        for f,q in((-.27,r-mod*1.1),(-.15,r+mod*.85),(.15,r+mod*.85),(.27,r-mod*1.1)):ring.append((math.cos(a+f*w)*q,math.sin(a+f*w)*q))
    n=len(ring);ri=max(r*.30,.018);ro=r*.80
    def loop(fn):return [[bm.verts.new((*fn(i),z)) for i in range(n)] for z in(0,.016)]
    an=[math.atan2(y,x) for x,y in ring];O=loop(lambda i:ring[i]);B=loop(lambda i:(math.cos(an[i])*ro,math.sin(an[i])*ro))
    def band(a,b,z):
        for i in range(n):
            j=(i+1)%n;q=(a[z][i],a[z][j],b[z][j],b[z][i]);bm.faces.new(q if z else q[::-1])
    band(O,B,1);band(O,B,0)
    for i in range(n):
        j=(i+1)%n;bm.faces.new((O[0][i],O[0][j],O[1][j],O[1][i]));bm.faces.new((B[1][i],B[1][j],B[0][j],B[0][i]))
    M0=T(p,(pi/2,0,0));add(g,m,bm,M0);cyl(g,m,(0,0,.009),ri,ri,.02,P=M0,b=.002)
    for k in range(hole):
        a=k*2*pi/hole+.2;box(g,m,(math.cos(a)*r*.55,math.sin(a)*r*.55,.008),(r*.72,.011+r*.05,.010),.002,(0,0,a),M0)
    cyl(g,'steel',(0,0,.012),.008,.008,.036,P=M0,n=16)
gy=Y-.045;gc=[(1.64,1.72)];Ns=[26,16,12];ths=[.35,-.75]
for i,t in enumerate(ths):
    d=mod*(Ns[i]+Ns[i+1])/2;gc.append((gc[-1][0]+math.cos(t)*d,gc[-1][1]+math.sin(t)*d))
for i,(m,h) in enumerate((('brass',6),('steel',5),('ceramic',4))):
    piv('g%d'%i,(gc[i][0],gy,gc[i][1]));gear('g%d'%i,m,Ns[i],(gc[i][0],gy,gc[i][1]),h,0)
json.dump(dict(N=Ns,th=ths),open('gears.json','w'))
quad('room','plan',(1.60,Y-.0235,1.35),.36,.25,(0,-.03,0))
for x,z in((1.44,1.465),(1.76,1.455)):sph('room','red',(x,Y-.027,z),.007)
# tools on hooks
def hook(x,z):tube('room','steel',[(x,Y-.02,z),(x,Y-.05,z),(x,Y-.055,z+.012)],.003,6)
hook(2.0,1.42);cyl('room','red',(2.0,Y-.045,1.375),.012,.014,.085,n=16,b=.003);cyl('room','steel',(2.0,Y-.045,1.27),.0035,.0035,.13,n=10)
# ID badge, hung by its strap
hook(2.28,1.88);piv('me',(2.28,Y-.05,1.88));bp=T((2.28,Y-.052,1.88),(0,.0,0))
for s in(-1,1):tube('me','violet',[(s*.006,0,0),(s*.030,-.002,-.05),(s*.028,-.004,-.13),(s*.004,-.005,-.20)],.0045,6,P=bp)
box('me','steel',(0,-.005,-.212),(.02,.006,.024),.002,P=bp);box('me','cream',(0,-.006,-.375),(.205,.0045,.29),.006,P=bp);quad('me','badge',(0,-.0088,-.375),.196,.28,P=bp);quad('me','badgeb',(0,-.0032,-.375),.196,.28,(0,0,pi),bp)
# headset
hook(2.505,1.86);piv('shift',(2.5,Y-.06,1.86));tube('shift','black',[(2.5+.075*math.cos(a),Y-.065,1.79+.085*math.sin(a)) for a in np.linspace(-.15,pi+.15,28)],.006)
for s in(-1,1):cyl('shift','black',(2.5+s*.073,Y-.065,1.765),.034,.034,.022,(0,pi/2,0),b=.005);cyl('shift','plum',(2.5+s*.058,Y-.065,1.765),.030,.033,.014,(0,pi/2,0),b=.004)
tube('shift','black',[(2.425,Y-.07,1.74),(2.43,Y-.10,1.69),(2.48,Y-.11,1.675)],.003,6);sph('shift','black',(2.485,Y-.11,1.675),.009)
# cabinet, board on a mat, stack of books, kettle
box('room','oak',(1.98,1.77,.40),(1.20,.42,.76),.008,axis=0);box('room','oak',(1.98,1.77,.80),(1.26,.47,.03),.006)
for x in(1.69,2.27):box('room','oak',(x,1.555,.40),(.55,.018,.64),.006,axis=2);sph('room','brass',(x+(.21 if x<2 else -.21),1.54,.45),.014)
piv('board',(1.78,1.68,.815));bd=T((1.78,1.66,.83),(-.95,0,.1));box('board','pcb',(0,.003,.10),(.27,.004,.19),.002,P=bd);quad('board','pcb',(0,.0004,.10),.266,.186,P=bd)
box('board','black',(-.06,-.004,.125),(.052,.007,.052),.002,P=bd);[cyl('board','navy' if i%2 else 'steel',(.045+i*.022,-.010,.15),.008,.008,.018,(pi/2,0,0),bd,n=14) for i in range(3)];box('board','oak',(0,-.004,-.004),(.2,.05,.014),.003,P=bd);box('board','oak',(1.78,1.80,.89),(.05,.012,.17),.003,(.35,0,.1))
piv('chip',tuple(bd@Vector((.03,-.004,.065))));box('chip','black',(.03,-.0045,.065),(.062,.008,.034),.002,P=bd);[box('chip','brass',(.007+i*.0115,-.003,.065+s*.019),(.004,.004,.007),0,P=bd) for i in range(5) for s in(-1,1)]
for i in range(3):piv('led%d'%i,tuple(bd@Vector((-.105+i*.02,-.003,.03))));sph('led%d'%i,'bulb',(-.105+i*.02,-.003,.03),.0042,P=bd,n=12)
z=.815
for i,(c,w) in enumerate((('navy',.26),('ceramic',.24),('moss',.22))):box('room',c,(2.28,1.72,z+.018),(w,.18,.034),.004,(0,0,.15-i*.2));box('room','paper',(2.283,1.719,z+.018),(w-.004,.172,.026),0,(0,0,.15-i*.2));z+=.036
lathe('room','teal',(2.27,1.72,z),[(0,0),(.055,0),(.075,.03),(.076,.06),(.055,.095),(.03,.105),(.012,.11),(.012,.122),(0,.126)]);tube('room','teal',[(2.34,1.72,z+.045),(2.375,1.72,z+.075),(2.395,1.72,z+.10)],[.014,.010,.007]);tube('room','brass',[(2.27+.055*math.cos(a),1.72,z+.085+.075*math.sin(a)) for a in np.linspace(.2,pi-.2,16)],.004)
# floor cushion and blanket basket on the right
lathe('room','moss',(1.45,.75,0),[(0,.0),(.2,.0),(.27,.05),(.28,.10),(.24,.165),(.1,.19),(0,.185)])

# ---- join by group and material
groups={}
for g,m,o in parts:groups.setdefault((g,m),[]).append(o)
objs=[]
for (g,m),os_ in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in os_:o.select_set(True)
    bpy.context.view_layer.objects.active=os_[0]
    if len(os_)>1:bpy.ops.object.join()
    o=bpy.context.view_layer.objects.active;o.name=g+'|'+m;o['g']=g;o['m']=m;objs.append(o)
for o in objs:
    o.data.uv_layers[0].name='uv';l=o.data.uv_layers.new(name='lm');o.data.uv_layers.active=l
bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=objs[0]
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0,area_weight=0,correct_aspect=True,scale_to_bounds=False);bpy.ops.uv.average_islands_scale()
bpy.ops.object.mode_set(mode='OBJECT')
# surfaces nobody looks at closely get fewer texels, small props get more
for o in objs:
    g,m=o['g'],o['m'];k=1
    if g!='room':k=2.2
    if m in('floor',):k=.8
    if m in('ceil',):k=.35
    if m=='leaf':k=.7
    if g=='fox':k=2.6
    me=o.data;uv=me.uv_layers['lm'].data;a=np.empty(len(uv)*2,np.float32);uv.foreach_get('uv',a);a=a.reshape(-1,2)
    if m=='wall':
        # hidden walls: shrink heavily, keep back wall
        n=np.empty(len(me.polygons)*3,np.float32);me.polygons.foreach_get('normal',n);n=n.reshape(-1,3)
        for p in me.polygons:
            if n[p.index][1]>.5:a[list(p.loop_indices)]*=.12
            elif abs(n[p.index][0])>.5:a[list(p.loop_indices)]*=.6
    a*=k;uv.foreach_set('uv',a.ravel())
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.pack_islands(margin=.0011,margin_method='FRACTION',rotate=True,shape_method='AABB');bpy.ops.object.mode_set(mode='OBJECT')
json.dump(W,open('pivots.json','w'))
print('verts',sum(len(o.data.vertices) for o in objs),'objs',len(objs))
# lights
def light(n,t,p,e,c,**k):
    l=bpy.data.lights.new(n,t);l.energy=e;l.color=c;[setattr(l,a,b) for a,b in k.items() if a!='rot'];o=bpy.data.objects.new(n,l);o.location=p;o.rotation_euler=k.get('rot',(0,0,0));sc.collection.objects.link(o);return o
warm=(1,.60,.30)
light('E1','POINT',(.93,1.68,dz+.335),26,warm,shadow_soft_size=.035);light('E2','POINT',(-1.9,-1.3,2.0),62,(1,.66,.38),shadow_soft_size=.3);light('E3','POINT',(1.9,-.7,1.9),30,(1,.62,.34),shadow_soft_size=.25)
light('E4','POINT',(-1.50,1.66,bz[1]+.16),1.8,(1,.5,.2),shadow_soft_size=.012)
light('D1','AREA',(0,Y+.45,1.75),150,(.80,.90,1),shape='RECTANGLE',size=1.7,size_y=1.5,rot=(-pi/2-.25,0,0));light('D2','SUN',(0,4,4),13,(1,.86,.66),angle=.02,rot=(-.98,0,.42));light('D3','AREA',(0,-2.6,2.2),75,(1,.95,.88),size=2,rot=(1.0,0,0))
sc.world=bpy.data.worlds.new('w');sc.world.use_nodes=True;sc.world.node_tree.nodes['Background'].inputs[1].default_value=0
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);co.location=(0,-2.15,1.42);co.rotation_euler=(pi/2-.05,0,0);cam.sensor_fit='VERTICAL';cam.angle=math.radians(40);sc.camera=co
sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.view_settings.view_transform='AgX'
bpy.ops.wm.save_as_mainfile(filepath='/home/claude/room/room.blend')
