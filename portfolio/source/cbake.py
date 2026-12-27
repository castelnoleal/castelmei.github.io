import bpy,sys,numpy as np,time;sys.path.insert(0,'.');from cscene import *
C=load();s=bpy.context.scene;S=1536
im=bpy.data.images.new('clm',S,S,float_buffer=True,is_data=True)
for m in bpy.data.materials:
    if m.node_tree:n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;m.node_tree.nodes.active=n
c=s.cycles;c.samples=int(sys.argv[1]);c.use_adaptive_sampling=False;c.max_bounces=6;c.diffuse_bounces=5;c.sample_clamp_indirect=4;c.use_denoising=False
for k in 'ED':
    state(k);t=time.time()
    for i,w in enumerate(('fox','girl')):
        only(C,w);bpy.ops.object.select_all(action='DESELECT');sel=[o for o in C if (o['g']=='girl')==(w=='girl')]
        for o in sel:o.select_set(True);o.data.uv_layers.active=o.data.uv_layers['lm']
        bpy.context.view_layer.objects.active=sel[0];bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=4,use_clear=(i==0))
    a=np.empty(S*S*4,np.float32);im.pixels.foreach_get(a);np.save(f'clm{k}.npy',a.reshape(S,S,4)[::-1,:,:3]);print('CBAKED',k,time.time()-t,flush=True)
