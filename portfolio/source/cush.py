# replace the old fox's baked shadow on the cushion with a soft contact shadow
import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='room.blend');o=bpy.data.objects['room|wool'];me=o.data;me.calc_loop_triangles();uv=me.uv_layers['lm'].uv;S=2048
L={k:np.load(f'lm{k}.npy') for k in'ED'};hit=[]
for t in me.loop_triangles:
    P=np.array([me.vertices[i].co[:] for i in t.vertices])
    if P[:,1].min()<1.7 or t.normal.z<.5:continue
    U=np.array([uv[i].vector[:] for i in t.loops])*S;U[:,1]=S-U[:,1];lo=np.floor(U.min(0)).astype(int)-3;hi=np.ceil(U.max(0)).astype(int)+3
    X,Y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1]));q=np.stack([X+.5,Y+.5],-1).reshape(-1,2);A=np.array([U[1]-U[0],U[2]-U[0]]).T
    if abs(np.linalg.det(A))<1e-9:continue
    w=np.linalg.solve(A,(q-U[0]).T).T;b=np.c_[1-w.sum(1),w];m=(b>-.35).all(1);hit.append(np.c_[q[m]-.5,(b@P)[m]])
H=np.concatenate(hit);xy=H[:,:2].astype(int);p=H[:,2:];ok=(xy>=0).all(1)&(xy<S).all(1);xy,p=xy[ok],p[ok]
d=np.hypot((p[:,0]+.42)/.17,(p[:,1]-2.05)/.135);ao=1-.62*np.clip((1.28-d)/.75,0,1)**1.3
for k in L:
    v=L[k][xy[:,1],xy[:,0]];b=v.sum(1);ref=v[(b>np.percentile(b,60))&(b<np.percentile(b,92))].mean(0);print(k,len(xy),ref)
    L[k][xy[:,1],xy[:,0]]=np.maximum(v*.35+ref*.65,ref*.8)*ao[:,None];np.save(f'lm{k}.npy',L[k])
