# Models and renders the 3D objects. Needs: pip install bpy, and Geologica at weight 850
# saved as font/g850.ttf. Run: python objects.py swap,bell 400 16 40 out
import bpy, sys, math, os
from mathutils import Vector
A=sys.argv[1:]; names=A[0].split(','); size=int(A[1]); frames=int(A[2]); samples=int(A[3]); out=A[4]
D=math.radians
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return [((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c]+[1]
HEX=dict(pink='ff5c9a',bone='f4f1ea',ink='101a22',green='3fe0ae',orange='ff9a5c',indigo='2338a8')
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global M,ROOT; M={}
    for n,h in HEX.items():
        m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
        b.inputs['Base Color'].default_value=lin(h); b.inputs['Roughness'].default_value=.34; b.inputs['Coat Weight'].default_value=.5; b.inputs['Coat Roughness'].default_value=.12; M[n]=m
    g=bpy.data.materials.new('glass'); g.use_nodes=True; b=g.node_tree.nodes['Principled BSDF']; b.inputs['Transmission Weight'].default_value=1; b.inputs['Roughness'].default_value=.03; b.inputs['IOR'].default_value=1.12; b.inputs['Base Color'].default_value=lin('dfe6ff'); M['glass']=g
    ROOT=bpy.data.objects.new('root',None); bpy.context.collection.objects.link(ROOT)
def add(o,mat,loc=(0,0,0),rot=(0,0,0),parent=None):
    if o.name not in bpy.context.collection.objects: bpy.context.collection.objects.link(o)
    o.data.materials.clear(); o.data.materials.append(M[mat]); o.location=loc; o.rotation_euler=rot; o.parent=parent or ROOT; return o
def group(loc=(0,0,0),rot=(0,0,0)):
    e=bpy.data.objects.new('g',None); bpy.context.collection.objects.link(e); e.location=loc; e.rotation_euler=rot; e.parent=ROOT; return e
def shape(loops,depth,bevel,mat,loc=(0,0,0),rot=(0,0,0),parent=None):
    """Extruded outline drawn in x,z and facing the camera (-y)."""
    c=bpy.data.curves.new('s','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=depth/2; c.bevel_depth=bevel; c.bevel_resolution=5; c.offset=-bevel
    for L in loops:
        s=c.splines.new('POLY'); s.points.add(len(L)-1); s.use_cyclic_u=True
        for p,(x,y) in zip(s.points,L): p.co=(x,y,0,1)
    return add(bpy.data.objects.new('s',c),mat,loc,(rot[0]+D(90),rot[1],rot[2]),parent)
def text(ch,sz,depth,mat,loc,parent=None):
    c=bpy.data.curves.new('t','FONT'); c.font=bpy.data.fonts.load(os.path.abspath('font/g850.ttf')); c.body=ch; c.size=sz; c.extrude=depth; c.bevel_depth=.012; c.align_x='CENTER'; c.align_y='CENTER'
    return add(bpy.data.objects.new('t',c),mat,loc,(D(90),0,0),parent)
def arc(cx,cy,r,a,b,n=28): return [(cx+r*math.cos(D(a+(b-a)*i/n)),cy+r*math.sin(D(a+(b-a)*i/n))) for i in range(n+1)]
def rrect(w,h,r): 
    return arc(w/2-r,h/2-r,r,0,90,10)+arc(-w/2+r,h/2-r,r,90,180,10)+arc(-w/2+r,-h/2+r,r,180,270,10)+arc(w/2-r,-h/2+r,r,270,360,10)
def lathe(prof,mat,loc=(0,0,0),parent=None,seg=96):
    vs,fs=[],[]
    for i in range(seg):
        a=2*math.pi*i/seg; vs+=[(r*math.cos(a),r*math.sin(a),z) for r,z in prof]
    n=len(prof)
    for i in range(seg):
        for j in range(n-1): fs.append((i*n+j,((i+1)%seg)*n+j,((i+1)%seg)*n+j+1,i*n+j+1))
    m=bpy.data.meshes.new('l'); m.from_pydata(vs,[],fs); m.validate(); 
    for p in m.polygons: p.use_smooth=True
    o=add(bpy.data.objects.new('l',m),mat,loc,(0,0,0),parent); w=o.modifiers.new('w','WELD'); w.merge_threshold=.0005; return o
def ball(r,mat,loc,parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=r); o=bpy.context.object
    for p in o.data.polygons: p.use_smooth=True
    return add(o,mat,loc,(0,0,0),parent)
def coin(r,mat,loc=(0,0,0),rot=(0,0,0)):
    g=group(loc,rot); shape([arc(0,0,r,0,358,120)],.2,.045,mat,(0,0,0),parent=g)
    shape([arc(0,0,r,0,358,120),arc(0,0,r*.84,0,358,120)],.05,.02,mat,(0,-.16,0),parent=g); shape([arc(0,0,r,0,358,120),arc(0,0,r*.84,0,358,120)],.05,.02,mat,(0,.16,0),parent=g); return g
def fmark(s,loc,g,a='ink',b='bone'):
    P=[(112,424),(112,148)]+[(222+90*math.cos(D(t)),148+90*math.sin(D(t))) for t in range(0,91,6)]+[(208,238),(208,262)]+[(208+82*math.cos(D(t)),262+82*math.sin(D(t))) for t in range(0,91,6)]+[(208,424)]
    f=lambda x,y:((x-268)*s,-(y-237)*s)
    shape([[f(*p) for p in P]],.05,.012,a,loc,parent=g); cx,cy=f(384,108); shape([arc(cx,cy,58*s,0,357,60)],.05,.012,b,loc,parent=g)
def arrow(a0,a1,r,w,mat,loc):
    sg=1 if a1>a0 else -1; h=w*1.05
    e=D(a1); tip=(r*math.cos(e)-sg*math.sin(e)*h*1.35,r*math.sin(e)+sg*math.cos(e)*h*1.35)
    L=arc(0,0,r+w/2,a0,a1)+[((r+h)*math.cos(e),(r+h)*math.sin(e)),tip,((r-h)*math.cos(e),(r-h)*math.sin(e))]+arc(0,0,r-w/2,a1,a0)
    shape([L],.22,.05,mat,loc)
def swap():
    g=coin(.74,'bone',(-.52,-.1,.5),(0,0,D(-6))); text('₦',1.35,.04,'ink',(0,-.22,0),g)
    g=coin(.74,'pink',(.52,.12,-.5),(0,0,D(8))); text('$',1.35,.04,'ink',(0,-.22,0),g)
    arrow(78,14,1.3,.27,'green',(0,.05,0)); arrow(258,194,1.3,.27,'orange',(0,.05,0))
def bell():
    g=group((0,0,-.05),(0,D(12),0))
    P=[(.0,1.02),(.2,1.0),(.42,.9),(.58,.7),(.66,.42),(.7,.08),(.78,-.25),(.95,-.52),(1.06,-.66),(1.08,-.74),(1.04,-.81),(.94,-.84),(.8,-.8),(.0,-.78)]
    o=lathe(P,'bone',parent=g); m=o.modifiers.new('s','SUBSURF'); m.levels=m.render_levels=2
    ball(.27,'ink',(0,0,-.92),g)
    bpy.ops.mesh.primitive_torus_add(major_radius=.2,minor_radius=.075,major_segments=64,minor_segments=24); t=bpy.context.object
    for p in t.data.polygons:p.use_smooth=True
    add(t,'ink',(0,0,1.14),(D(90),0,0),g)
    ball(.36,'pink',(.68,-.5,.72)); text('1',.52,.03,'ink',(.68,-.86,.72))
def cash():
    for i,(a,x,z,c) in enumerate([(20,.3,-.02,'orange'),(4,.05,.0,'bone'),(-13,-.2,.02,'green')]):
        g=group((x,.24-.24*i,z),(0,D(-a),0)); shape([rrect(2.15,1.2,.13)],.05,.025,c,parent=g)
        o=rrect(1.93,.98,.09); shape([o,rrect(1.85,.9,.07)],.012,.004,'ink',(0,-.055,0),parent=g)
        shape([arc(0,0,.33,0,356,70)],.02,.01,'ink',(0,-.06,0),parent=g); text('₦',.58,.012,c,(0,-.09,0),g)
        for s in (-1,1): shape([arc(.7*s,0,.07,0,350,30)],.012,.004,'ink',(0,-.055,0),parent=g)
def cross():
    for a in (45,-45): shape([rrect(2.35,.62,.2)],.4,.12,'pink',(0,0.001*a,0),(0,D(a),0))
def hourglass():
    g=group((0,0,0),(0,D(14),0))
    def disc(z): 
        lathe([(0,z-.11),(.72,z-.11),(.78,z-.09),(.8,z-.04),(.8,z+.04),(.78,z+.09),(.72,z+.11),(0,z+.11)],'pink',parent=g)
    disc(1.12);disc(-1.12)
    import math as m
    pr=[]
    for i in range(41):
        z=-1.0+2.0*i/40; r=.09+.5*(1-m.exp(-(abs(z)/.42)**2)); pr.append((r,z))
    lathe(pr,'glass',parent=g)
    rad=lambda z:.09+.5*(1-m.exp(-(abs(z)/.42)**2))-.035
    top=[(0,.05)]+[(rad(z),z) for z in [.05+.06*k for k in range(9)]]+[(0,.44)]
    lathe(top,'bone',parent=g)
    zs=[-1.0,-.95,-.9,-.85,-.8]; lathe([(0,-1.0)]+[(rad(z),z) for z in zs]+[(.3,-.62),(.1,-.46),(0,-.43)],'bone',parent=g)
    lathe([(0,-.5),(.022,-.5),(.022,.1),(0,.1)],'bone',parent=g)
    for k in range(3):
        a=D(90+120*k+30); lathe([(0,-1.05),(.055,-1.05),(.055,1.05),(0,1.05)],'orange',(.67*m.cos(a),.67*m.sin(a),0),g,32)
def plane():
    g=group((0,0,0),(D(58),D(14),D(-38)))
    V=[(0,1.55,0),(-1.2,-1.0,.22),(1.2,-1.0,.22),(-.26,-1.02,0),(.26,-1.02,0),(0,-.86,-.62)]
    for f,mt in (((0,1,3),'pink'),((0,4,2),'pink'),((0,3,5),'bone'),((0,5,4),'bone')):
        m=bpy.data.meshes.new('p'); m.from_pydata([V[i] for i in f],[],[(0,1,2)]); o=add(bpy.data.objects.new('p',m),mt,parent=g)
        s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.07; s.offset=0; b=o.modifiers.new('b','BEVEL'); b.width=.025; b.segments=4
def landed():
    g=coin(1.2,'green'); a=.17
    P=[(-.66,.02),(-.42,.26),(-.14,-.02),(.44,.56),(.68,.32),(-.14,-.5)]
    for y in (-.24,): shape([P],.12,.035,'ink',(0,y,-.03),parent=g)
    for k,(x,z,r) in enumerate([(1.35,.85,.12),(-1.32,-.8,.15),(1.2,-1.05,.09)]): ball(r,('pink','bone','orange')[k],(x,-.1,z))
def pin():
    r=.86; cz=.45; P=arc(0,cz,r,-38,218,70)
    P+= [(-.36,-.66),(-.2,-1.0),(-.12,-1.12),(0,-1.17),(.12,-1.12),(.2,-1.0),(.36,-.66)]
    shape([P],.42,.14,'orange'); g=group((0,-.36,cz)); shape([arc(0,0,.56,0,357,90)],.1,.04,'bone',parent=g); fmark(.0021,(.0,-.12,0),g,'ink','pink')
    lathe([(0,-1.42),(.62,-1.42),(.66,-1.38),(.66,-1.34),(.62,-1.3),(0,-1.3)],'ink')
def scene():
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=samples; s.cycles.use_denoising=True; s.cycles.max_bounces=8; s.cycles.transparent_max_bounces=8
    s.render.resolution_x=s.render.resolution_y=size; s.render.film_transparent=True; s.cycles.film_transparent_glass=True; s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.threads_mode='FIXED'; s.render.threads=2; s.render.use_persistent_data=True
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.8,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=.42
    def area(loc,e,sz,col=(1,1,1)):
        l=bpy.data.lights.new('a','AREA'); l.energy=e; l.size=sz; l.color=col; o=bpy.data.objects.new('a',l); bpy.context.collection.objects.link(o); o.location=loc; o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-3.5,-5,5),430,2.6); area((5,-3,1.5),150,2,(1,.8,.9)); area((2,4,4),380,2.5,(1,.85,.93)); area((0,-4,-4),60,3)
    c=bpy.data.cameras.new('c'); c.lens=85; o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o); o.location=(0,-8.6,1.3); o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler(); s.camera=o; return s
for n in names:
    reset(); globals()[n](); s=scene()
    for f in range(frames):
        t=0 if frames==1 else f/(frames-1)*2-1
        ROOT.rotation_euler=(D(4*t),0,D(-14 if frames==1 else 40*t)); s.render.filepath=f'{out}/{n}-{f:02d}.png'; bpy.ops.render.render(write_still=True)
