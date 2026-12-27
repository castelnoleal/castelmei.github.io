import bpy
def state(k):
    for o in bpy.data.objects:
        if o.type=='LIGHT':o.hide_render=not o.name.startswith(k)
    for n,e in(('bulb',55),('flame',150)):bpy.data.materials[n].node_tree.nodes['EM'].inputs[1].default_value=e if k=='E' else 0
