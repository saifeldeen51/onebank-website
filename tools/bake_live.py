# Flattens each card into small maps for the live 3D pages (colour, metal/rough, normal) and packs the coin mesh.
# blender -b ../blend/onebank_assets.blend -P tools/bake_live.py -- <outdir>   then the same with ../textures/new_cards.blend for Aura and Frost. Never saves the .blend
import bpy,sys,os,json,base64
import numpy as np
out=sys.argv[sys.argv.index('--')+1]; os.makedirs(out,exist_ok=True)
CARDS=['08-aura','01-colon','02-navy-metal','03-silver-rings','06-nile','09-halftone','g5-frost-fade']
s=bpy.data.scenes.new('bake'); bpy.context.window.scene=s
s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=24; s.cycles.use_denoising=False; s.cycles.max_bounces=0
s.render.film_transparent=True; s.render.resolution_x=2048; s.render.resolution_y=1292; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
cd=bpy.data.cameras.new('c'); cd.type='ORTHO'; cd.ortho_scale=8.56; cam=bpy.data.objects.new('c',cd); cam.location=(0,0,5); s.collection.objects.link(cam); s.camera=cam
def over(m,mode):
    m=m.copy(); nt=m.node_tree; b=next((n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'),None); o=next(n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'); e=nt.nodes.new('ShaderNodeEmission')
    def feed(sock,to):
        if sock.is_linked: nt.links.new(sock.links[0].from_socket,to)
        else:
            v=sock.default_value; to.default_value=tuple(v) if hasattr(v,'__len__') else ((v,v,v,1) if hasattr(to.default_value,'__len__') else v)
    if mode=='a': feed(b.inputs['Base Color'],e.inputs['Color'])
    elif mode=='m':
        c=nt.nodes.new('ShaderNodeCombineColor'); feed(b.inputs['Transmission Weight'],c.inputs[0]); feed(b.inputs['Roughness'],c.inputs[1]); feed(b.inputs['Metallic'],c.inputs[2]); nt.links.new(c.outputs[0],e.inputs['Color'])
    else:
        g=nt.nodes.new('ShaderNodeNewGeometry'); v=nt.nodes.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'; v.inputs[1].default_value=(.5,)*3; v.inputs[2].default_value=(.5,)*3; nt.links.new(g.outputs['Normal'],v.inputs[0]); nt.links.new(v.outputs[0],e.inputs['Color'])
    nt.links.new(e.outputs[0],o.inputs['Surface'])
    for l in list(o.inputs['Volume'].links): nt.links.remove(l)
    return m
for k in CARDS:
    ms=[m for m in bpy.data.meshes if m.name.startswith('card_'+k)]
    if not ms: print('@@ none',k); continue
    src=max(ms,key=lambda m:m.users)
    for mode in 'amn':
        me=src.copy(); 
        for i,m in enumerate(me.materials):
            if m: me.materials[i]=over(m,mode)
        o=bpy.data.objects.new('b',me); s.collection.objects.link(o)
        s.view_settings.view_transform='Standard' if mode=='a' else 'Raw'
        s.render.filepath=os.path.join(out,f'{k}_{mode}.png'); bpy.ops.render.render(write_still=True); bpy.data.objects.remove(o)
    print('@@',k,[m.name for m in src.materials if m],flush=True)
# coin
cs=[o.data for o in bpy.data.objects if o.type=='MESH' and o.parent and o.parent.name.split('.')[0]=='coin-blue']
if not cs: sys.exit()
src=max(cs,key=lambda q:len(q.vertices))
o=bpy.data.objects.new('coin',src.copy()); s.collection.objects.link(o)
d=o.modifiers.new('d','DECIMATE'); d.decimate_type='DISSOLVE'; d.angle_limit=.012; d.delimit={'MATERIAL','NORMAL'}
me=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); me.calc_loop_triangles()
V={};P=[];N=[];G=[[],[],[]]
for t in me.loop_triangles:
    for l in t.loops:
        p=me.vertices[me.loops[l].vertex_index].co; n=me.corner_normals[l].vector; key=(t.material_index,*(round(c*2e4) for c in p),*(round(c*60) for c in n))
        if key not in V: V[key]=len(P); P.append(p[:]); N.append(n[:])
        G[t.material_index].append(V[key])
P=np.array(P,'f4');N=np.array(N,'f4'); b=lambda x:base64.b64encode(x.tobytes()).decode()
idx=np.array(sum(G,[]),'u4'); idx=idx.astype('u2') if len(P)<65536 else idx
json.dump(dict(p=b(np.round(P/1.01*32767).astype('i2')),n=b(np.round(N*127).astype('i1')),i=b(idx),g=[len(x) for x in G],s=1.01),open(os.path.join(out,'coin.json'),'w'))
print('@@ coin',len(P),len(idx)//3,[m.name for m in src.materials])
