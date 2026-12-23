# Renders one scene of a copy of onebank_assets.blend to a WebP sequence. Skips frames that already exist.
# blender -b copy.blend -P render_seq.py -- scene=18 out=/dir start=1 end=592 step=2 w=1600 h=900 spp=24 q=82 alpha=0 crop=1
import bpy,sys,os,time
a=dict(x.split('=',1) for x in sys.argv[sys.argv.index('--')+1:])
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.refresh_devices()
for d in pr.devices: d.use=(d.type=='METAL')
s=next(s for s in bpy.data.scenes if s.name[:2]==a['scene']); bpy.context.window.scene=s
r=s.render; c=s.cycles; c.device=a.get('dev','GPU'); c.samples=int(a.get('spp','24')); c.use_adaptive_sampling=True; c.adaptive_threshold=.05; c.use_denoising=True
if a.get('threads'): r.threads_mode='FIXED'; r.threads=int(a['threads'])
try: c.denoising_use_gpu=c.device=='GPU'
except Exception: pass
r.use_motion_blur=False; r.use_persistent_data=False; r.resolution_x=int(a['w']); r.resolution_y=int(a['h']); r.resolution_percentage=100
im=r.image_settings; im.file_format='WEBP'; im.quality=int(a.get('q','82')); al=a.get('alpha','0')=='1'; im.color_mode='RGBA' if al else 'RGB'
if al: r.film_transparent=True; c.film_transparent_glass=True
cam=s.camera.data
if a.get('crop'): cam.sensor_fit='HORIZONTAL'; cam.sensor_width/=float(a['crop'])
os.makedirs(a['out'],exist_ok=True); n=0; t0=time.time()
for i,f in enumerate(range(int(a.get('start',s.frame_start)),int(a.get('end',s.frame_end))+1,int(a.get('step','2')))):
    p=os.path.join(a['out'],f'{i:03d}.webp')
    if os.path.exists(p): continue
    s.frame_set(f); r.filepath=p; bpy.ops.render.render(write_still=True); n+=1
    if n>=int(a.get('max','9999')): break
print('@@ done',a['out'],n,round(time.time()-t0,1),flush=True)
