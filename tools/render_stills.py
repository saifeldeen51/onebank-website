# Single high-resolution pictures for the light options. blender -b copy.blend -P render_stills.py -- out=dir dev=CPU threads=7 only=send,secure
import bpy,sys,os
a=dict(x.split('=',1) for x in sys.argv[sys.argv.index('--')+1:]); os.makedirs(a['out'],exist_ok=True)
L={'send':('10',19,1200,1200),'secure':('11',1,1200,1200),'save':('12',37,1200,1200),'branchless':('14',55,1200,1200),'split':('15',37,1200,1200),'grow':('17',55,1200,1200),'garden':('08',151,2000,1125),'fan':('18',125,2000,1125),'ring':('04',120,1600,900)}
if a.get('dev')=='GPU':
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.refresh_devices()
    for d in pr.devices: d.use=(d.type=='METAL')
for n in a.get('only',','.join(L)).split(','):
    p=os.path.join(a['out'],n+'.webp')
    if os.path.exists(p): continue
    sc,f,w,h=L[n]; s=next(s for s in bpy.data.scenes if s.name[:2]==sc); bpy.context.window.scene=s; r=s.render; c=s.cycles
    c.device=a.get('dev','CPU'); c.samples=int(a.get('spp','40')); c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True
    if a.get('threads'): r.threads_mode='FIXED'; r.threads=int(a['threads'])
    r.use_motion_blur=False; r.resolution_x=w; r.resolution_y=h; r.resolution_percentage=100; r.film_transparent=True; c.film_transparent_glass=True
    im=r.image_settings; im.file_format='WEBP'; im.quality=84; im.color_mode='RGBA'; s.frame_set(f); r.filepath=p; bpy.ops.render.render(write_still=True); print('@@',n,flush=True)
