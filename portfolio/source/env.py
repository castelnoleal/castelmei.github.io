import bpy,sys;sys.path.insert(0,'.');from state import state
bpy.ops.wm.open_mainfile(filepath='room.blend');s=bpy.context.scene;c=s.camera;c.location=(0,.1,1.25);c.rotation_euler=(1.5708,0,0);c.data.type='PANO';c.data.panorama_type='EQUIRECTANGULAR'
s.render.resolution_x,s.render.resolution_y=512,256;s.cycles.samples=96;s.cycles.use_denoising=True;s.view_settings.view_transform='Standard';s.render.image_settings.file_format='PNG'
state('E');s.render.filepath='/home/claude/room/env.png';bpy.ops.render.render(write_still=True)
