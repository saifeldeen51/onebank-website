# Drag-to-turn card sequences (alpha WebP). blender -b copy.blend -P render_cards.py -- out=dir n=25 w=900 dev=GPU cards=01-colon,...
import bpy,sys,os
from math import radians,sin,cos
from mathutils import Euler
a=dict(x.split('=',1) for x in sys.argv[sys.argv.index('--')+1:])
s=next(s for s in bpy.data.scenes if s.name[:2]=='02'); bpy.context.window.scene=s; s.frame_set(1); c=s.cycles
if a.get('dev','GPU')=='GPU':
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.refresh_devices()
    for d in pr.devices: d.use=(d.type=='METAL')
    c.device='GPU'
else: c.device='CPU'
c.samples=int(a.get('spp','40')); c.use_denoising=True; r=s.render; r.use_motion_blur=False; r.film_transparent=True; c.film_transparent_glass=True
W=int(a.get('w','900')); r.resolution_x=W; r.resolution_y=int(W*.7); r.resolution_percentage=100; im=r.image_settings; im.file_format='WEBP'; im.color_mode='RGBA'; im.quality=86
for o in s.objects:
    if o.type in('MESH','CURVE'): o.hide_render=True
    if o.type=='MESH' and o.animation_data: o.animation_data_clear(); o.hide_render=True
cd=bpy.data.cameras.new('tt'); cam=bpy.data.objects.new('tt',cd); s.collection.objects.link(cam); s.camera=cam; cam.location=(0,0,42); cd.lens=140; cd.sensor_width=36; cd.clip_end=500
piv=bpy.data.objects.new('piv',None); s.collection.objects.link(piv); N=int(a.get('n','25'))
for k in a['cards'].split(','):
    me=max((m for m in bpy.data.meshes if m.name.startswith('card_'+k)),key=lambda m:m.users); o=bpy.data.objects.new('tt_'+k,me); s.collection.objects.link(o); o.parent=piv; os.makedirs(os.path.join(a['out'],k),exist_ok=True)
    c.film_transparent_glass=not k.startswith('g')
    only=[int(x) for x in a['only'].split(',')] if a.get('only') else range(N)
    for i in only:
        p=os.path.join(a['out'],k,f'{i:03d}.webp')
        if os.path.exists(p): continue
        t=i/(N-1)*2-1; piv.rotation_euler=Euler((radians(-24+8*abs(t)),radians(58*t),radians(-9-7*t)),'XYZ'); r.filepath=p; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(o); print('@@',k,flush=True)
