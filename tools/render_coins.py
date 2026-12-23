# Four single coins with transparent background. blender -b copy.blend -P render_coins.py -- out=dir threads=5
import bpy,sys,os
from math import radians
from mathutils import Vector,Euler
a=dict(x.split('=',1) for x in sys.argv[sys.argv.index('--')+1:]); os.makedirs(a['out'],exist_ok=True)
s=next(s for s in bpy.data.scenes if s.name[:2]=='04'); bpy.context.window.scene=s; s.frame_set(1); r=s.render; c=s.cycles; c.device='CPU'; c.samples=48; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True
r.threads_mode='FIXED'; r.threads=int(a.get('threads','5')); r.use_motion_blur=False; r.resolution_x=r.resolution_y=760; r.resolution_percentage=100; r.film_transparent=True; c.film_transparent_glass=True; im=r.image_settings; im.file_format='WEBP'; im.color_mode='RGBA'; im.quality=86
for o in list(s.objects):
    if o.type in('MESH','CURVE'): o.hide_render=True
cd=bpy.data.cameras.new('cc'); cam=bpy.data.objects.new('cc',cd); s.collection.objects.link(cam); s.camera=cam
R={'coin-blue':(24,-32,18),'coin-white':(-18,34,-24),'coin-steel':(38,22,30),'coin-glass':(-30,-26,12)}
for n,e in R.items():
    m=[o.data for o in bpy.data.objects if o.type=='MESH' and any(q.name.split('.')[0]==n for q in [o.parent] if q) ]
    if not m: print('@@ missing',n); continue
    me=max(m,key=lambda q:len(q.vertices)); o=bpy.data.objects.new('one',me); s.collection.objects.link(o); d=max(o.dimensions); th=min(range(3),key=lambda i:o.dimensions[i]); print('@@',n,me.name,tuple(o.dimensions),th)
    o.rotation_euler=Euler([radians(v) for v in e]); 
    if th==1: o.rotation_euler=(Euler([radians(v) for v in e]).to_matrix()@Euler((radians(90),0,0)).to_matrix()).to_euler()
    bpy.context.view_layer.update(); q=[o.matrix_world@Vector(v) for v in o.bound_box]; ce=sum(q,Vector())/8; cam.location=ce+Vector((0,0,d*6)); cam.rotation_euler=(0,0,0); cd.lens=36*6/1.12; cd.sensor_width=36; cd.clip_end=1000
    r.filepath=os.path.join(a['out'],n+'.webp'); bpy.ops.render.render(write_still=True); bpy.data.objects.remove(o)
