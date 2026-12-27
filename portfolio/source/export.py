import bpy,sys,numpy as np,json,struct
CH=len(sys.argv)>1
bpy.ops.wm.open_mainfile(filepath='char.blend' if CH else 'room.blend')
W=json.load(open('cpivots.json' if CH else 'pivots.json'));meta=[];blob=b''
for o in bpy.data.objects:
    if o.type!='MESH' or (not CH and o['g']=='fox'):continue
    me=o.data;me.calc_loop_triangles();n=len(me.loops);vi=np.empty(n,np.int32);me.loops.foreach_get('vertex_index',vi)
    co=np.empty(len(me.vertices)*3,np.float32);me.vertices.foreach_get('co',co);co=co.reshape(-1,3)[vi]
    no=np.empty(n*3,np.float32);me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3)
    uv=[]
    for k in('uv','lm'):
        a=np.empty(n*2,np.float32);me.uv_layers[k].uv.foreach_get('vector',a);uv.append(a.reshape(-1,2))
    tri=np.empty(len(me.loop_triangles)*3,np.int32);me.loop_triangles.foreach_get('loops',tri)
    col=None
    if 'col' in me.attributes:
        a=np.empty(len(me.vertices)*3,np.float32);me.attributes['col'].data.foreach_get('vector',a);col=np.clip(a.reshape(-1,3)[vi]*255,0,255).astype(np.uint8)
    g,m=o['g'],o['m'];p=next((np.array(w[1]) for w in W if w[0]==g),np.zeros(3))
    co=co-p;yup=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1);co,no=yup(co),yup(no)
    lo,hi=co.min(0),co.max(0);sz=np.maximum(hi-lo,1e-6);q=np.round((co-lo)/sz*65535).astype(np.uint16)
    ul=uv[0].min(0);us=np.maximum(uv[0].max(0)-ul,1e-6);u1=np.round((uv[0]-ul)/us*65535).astype(np.uint16);u2=np.round(np.clip(uv[1],0,1)*65535).astype(np.uint16);nn=np.round(no*127).astype(np.int8)
    cc=col if col is not None else np.zeros((n,3),np.uint8);rec=np.concatenate([q.view(np.uint8).reshape(n,-1),u1.view(np.uint8).reshape(n,-1),u2.view(np.uint8).reshape(n,-1),nn.view(np.uint8).reshape(n,-1),cc],1)
    uq,inv=np.unique(rec,axis=0,return_inverse=True);inv=inv.ravel();idx=inv[tri];N=len(uq);it=np.uint16 if N<65536 else np.uint32
    def put(a):
        global blob
        while len(blob)%4:blob+=b'\0'
        of=len(blob);blob+=a.tobytes();return of
    d=dict(g=g,m=m,n=N,i=len(idx),b=32 if it is np.uint32 else 16,lo=[round(float(x),5) for x in lo],s=[round(float(x),6) for x in sz],ul=[round(float(x),5) for x in ul],us=[round(float(x),5) for x in us],
      p=put(uq[:,:6].copy()),u=put(uq[:,6:10].copy()),l=put(uq[:,10:14].copy()),nr=put(uq[:,14:17].copy()),x=put(idx.astype(it)))
    if col is not None:d['c']=put(uq[:,17:20].copy())
    meta.append(d)
gs=None if CH else json.load(open('gears.json'));piv={w[0]:[round(w[1][0],5),round(w[1][2],5),round(-w[1][1],5)] for w in W}
open('char.bin' if CH else 'room.bin','wb').write(blob);json.dump(dict(m=meta,p=piv,gears=gs),open('char.json' if CH else 'room.json','w'),separators=(',',':'));print(len(blob),len(meta),sum(d['i'] for d in meta)//3)
