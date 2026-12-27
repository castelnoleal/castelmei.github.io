import bpy
from state import state
def load():
    bpy.ops.wm.open_mainfile(filepath='room.blend')
    for o in [o for o in bpy.data.objects if o.name.startswith('fox|')]:bpy.data.objects.remove(o)
    with bpy.data.libraries.load('char.blend') as (a,b):b.objects=[n for n in a.objects if n.startswith('C.')]
    C=[o for o in b.objects if o]
    for o in C:bpy.context.scene.collection.objects.link(o)
    return C
def only(C,k):
    for o in C:o.hide_render=(o['g']=='girl' and k!='girl') or (o['g']=='fox' and k!='fox')
