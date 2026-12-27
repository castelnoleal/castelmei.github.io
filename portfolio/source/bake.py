import bpy,sys,numpy as np,time;sys.path.insert(0,'.');from state import state
bpy.ops.wm.open_mainfile(filepath='room.blend');s=bpy.context.scene;S=2048;spp=int(sys.argv[2]);k=sys.argv[1]
im=bpy.data.images.new('lm',S,S,float_buffer=True,is_data=True)
for m in bpy.data.materials:
    if not m.node_tree:continue
    n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;m.node_tree.nodes.active=n
s.cycles.samples=spp;s.cycles.use_adaptive_sampling=False;s.cycles.max_bounces=6;s.cycles.diffuse_bounces=5;s.cycles.sample_clamp_indirect=4;s.cycles.use_denoising=False
bpy.ops.object.select_all(action='DESELECT');o=[x for x in bpy.data.objects if x.type=='MESH']
for x in o:x.select_set(True);x.data.uv_layers.active=x.data.uv_layers['lm'];
bpy.context.view_layer.objects.active=o[0];state(k);t=time.time()
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=4,use_clear=True)
a=np.empty(S*S*4,np.float32);im.pixels.foreach_get(a);np.save(f'lm{k}.npy',a.reshape(S,S,4)[::-1,:,:3]);print('BAKED',k,time.time()-t)
