# Пример рендера предмета для концепта (medpolyana): шестигранная баночка мёда, ярус башни, бечёвка.
# Запуск: python3 tex.py <папка>  — этикетки в <папка>/tex
#   /Applications/Blender.app/Contents/MacOS/Blender -b -P jar.py -- <вид:имя,…> <сэмплы> <ширина> <папка>
#   виды: top — с этикеткой, under — ярус под другим, twine:all — бечёвка с тенями. Черновик: 40 500, чистовик: 110 800.
#   python3 webp.py <папка> <куда>  — PNG из <папка>/out в webp с прозрачностью
# Приёмы и порядок — references/blender.md
import bpy,math,sys,random,time,os
from mathutils import Vector as V
A=sys.argv[sys.argv.index('--')+1:]; D=os.path.abspath(A[3])+'/'; JOBS=A[0].split(','); SAMP=int(A[1]); W=int(A[2])
R=6.4; PITCH=3.72; F=math.sqrt(3)/2*R
HONEY={'lipovyy':(0,(.80,.50,.085)),'lugovoy':(1,(.98,.50,.04),.26),'tsvetochnyy':(1,(.90,.27,.03),.36),'grechishnyy':(1,(.24,.05,.02),1.9),
 'tayozhnyy':(1,(.66,.15,.025),.85),'raznotravye':(1,(.95,.36,.03),.42),'mini-soty':(1,(1,.60,.07),.22)}
def outline():
    v=[V((math.cos(k*math.pi/3),math.sin(k*math.pi/3))) for k in range(6)]; p=[]; a=.2
    for k in range(6):
        c=v[k]; s=c.lerp(v[k-1],a); e=c.lerp(v[(k+1)%6],a)
        for i in range(17):
            t=i/16; p.append(s*(1-t)**2+c*2*t*(1-t)+e*t*t)
        n=v[(k+1)%6].lerp(c,a)
        for i in range(1,8): p.append(e.lerp(n,i/8))
    return p
O=outline(); N=len(O)
def clear():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def mk(name,verts,faces,mat,uv=None,smooth=True):
    m=bpy.data.meshes.new(name); m.from_pydata(verts,[],faces); m.update()
    if uv:
        l=m.uv_layers.new()
        for poly in m.polygons:
            for li,vi in zip(poly.loop_indices,poly.vertices): l.data[li].uv=uv[vi]
    for p in m.polygons: p.use_smooth=smooth
    o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o); m.materials.append(mat); return o
def loft(name,rings,mat,cap=True,loop=False):
    vs=[(p.x*R*s,p.y*R*s,z) for z,s in rings for p in O]; fs=[]; M=len(rings)
    for r in range(M if loop else M-1):
        q=(r+1)%M
        for i in range(N):
            j=(i+1)%N; fs.append((r*N+i,r*N+j,q*N+j,q*N+i))
    if cap: fs.append(tuple(reversed(range(N)))); fs.append(tuple(range((M-1)*N,M*N)))
    o=mk(name,vs,fs,mat)
    if cap:
        for p in o.data.polygons[-2:]: p.use_smooth=False
    return o
def mat(name,**k):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=(*v,1) if isinstance(v,tuple) else v
    return m
def img(name,path,**k):
    m=mat(name,**k); t=m.node_tree.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(path); m.node_tree.links.new(t.outputs[0],m.node_tree.nodes['Principled BSDF'].inputs['Base Color']); return m
def honey(k):
    h=HONEY[k]
    if not h[0]:
        m=mat('h',Base_Color=h[1],Roughness=.4,Subsurface_Weight=.6,Subsurface_Scale=.6,Coat_Weight=1,Coat_Roughness=.07); m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value=(1,.7,.25); return m
    m=mat('h',Base_Color=(1,1,1),Roughness=.03,Transmission_Weight=1,IOR=1.42); t=m.node_tree
    a=t.nodes.new('ShaderNodeVolumeAbsorption'); a.inputs['Color'].default_value=(*h[1],1); a.inputs['Density'].default_value=h[2]
    t.links.new(a.outputs[0],t.nodes['Material Output'].inputs['Volume'])
    # лёгкая мутность: мёд светится изнутри, а не просвечивает как стекло
    s=t.nodes.new('ShaderNodeBsdfPrincipled'); s.inputs['Base Color'].default_value=(*[c**1.15 for c in h[1]],1); s.inputs['Subsurface Weight'].default_value=1; s.inputs['Subsurface Scale'].default_value=.9; s.inputs['Subsurface Radius'].default_value=(1,.45,.15); s.inputs['Roughness'].default_value=.12
    x=t.nodes.new('ShaderNodeMixShader'); x.inputs[0].default_value=.42
    t.links.new(t.nodes['Principled BSDF'].outputs[0],x.inputs[1]); t.links.new(s.outputs[0],x.inputs[2]); t.links.new(x.outputs[0],t.nodes['Material Output'].inputs['Surface']); return m
BODY=[(-3.3,.82),(-3.285,.838),(-3.24,.851),(-3.16,.86),(-3.0,.866),(-.32,.934),(-.3,.93)]
RIM=[(-.44,.945),(-.42,.962),(-.36,.97),(-.12,.976),(-.06,.968),(-.03,.968),(0,.985),(.05,1),(.24,1.002),(.3,.992),(.33,.984),(.37,.984),(.41,.995),(.46,1.006),(.62,1.006),(.7,.997),(.74,.98),(.74,.958),(.7,.946),(.5,.932),(.44,.928),(.36,.928),(.3,.935),(-.2,.94),(-.4,.938)]
PLATE=[(.38,.93),(.38,.931),(.46,.931),(.46,.93)]
FULL=[(-3.3,.82),(-3.2,.855),(-3.0,.866),(-.44,.934),(-.42,.965),(-.03,.968),(0,.985),(.05,1),(.24,1.002),(.33,.984),(.41,.995),(.46,1.006),(.62,1.006),(.7,.997),(.74,.98),(.74,.958),(.7,.946),(.5,.932),(.46,.92)]
def jar(k,lab):
    fr=mat('frost',Base_Color=(.93,.96,.97),Roughness=.3,Transmission_Weight=.78,IOR=1.46,Subsurface_Weight=.0)
    cl=mat('clear',Base_Color=(.98,.99,1),Roughness=.1,Transmission_Weight=1,IOR=1.3)
    obs=[loft('body',BODY,honey(k)),loft('rim',RIM,fr,False,True),loft('plate',PLATE,cl)]
    e=.05; pts=[(.52,F*.80),(.52,F*.915),(.60,F*.935),(.74+e,F*.955),(.74+e,F*.982),(.63,F*1.006+e),(.46,F*1.006+e),(.2,F*1.002+e),(-.1,F*.98+e),(-.44,F*.962+e),(-.7,F*.93+e+.04),(-1.7,F*.905+e)]
    w=.68; vs=[];uv=[];fs=[]; sm=[]
    for a in range(len(pts)-1):
        for i in range(6): t=i/6; sm.append((pts[a][0]*(1-t)+pts[a+1][0]*t,pts[a][1]*(1-t)+pts[a+1][1]*t))
    for _ in range(3): sm=[sm[0]]+[((sm[i-1][0]+2*sm[i][0]+sm[i+1][0])/4,(sm[i-1][1]+2*sm[i][1]+sm[i+1][1])/4) for i in range(1,len(sm)-1)]+[sm[-1]]
    if not lab: sm=[q for q in sm if q[1]>F*.93]
    for i,(z,y) in enumerate(sm):
        vs+=[(-w,-y,z),(w,-y,z)]; t=1-i/len(sm); uv+=[(0,t),(1,t)]
        if i: a=i*2; fs.append((a-2,a-1,a+1,a))
    obs.append(mk('strip',vs,fs,img('s',D+'tex/strip.png',Roughness=.85),uv))
    c=[(math.cos(math.pi/6+i*math.pi/3),math.sin(math.pi/6+i*math.pi/3)) for i in range(6)]
    T=.05; r=1.15
    v=[(x*r,-(F*.906+.13+y*r*.085),-1.78+y*r) for x,y in c]; b=[(x*r,-(F*.906+.09+y*r*.085),-1.78+y*r) for x,y in c]
    o=mk('hex',v+b,[tuple(range(6)),tuple(range(11,5,-1))]+[(i,i+6,(i+1)%6+6,(i+1)%6) for i in range(6)],img('hx',D+'tex/hex.png',Roughness=.75),[(.5+x*.5*.98,.5+y*.5*.98) for x,y in c]*2,False); obs.append(o)
    if lab:
        n=96; vs=[(math.cos(i/n*2*math.pi)*3.75,math.sin(i/n*2*math.pi)*3.75-.95,.485) for i in range(n)]
        obs.append(mk('label',vs,[tuple(range(n))],img('lb',D+f'tex/label-{k}.png',Roughness=.8),[(.5+math.cos(i/n*2*math.pi)*.497,.5+math.sin(i/n*2*math.pi)*.497) for i in range(n)],False))
    return obs
def cr(p,t,closed=False):
    n=len(p)-1; x=min(t*n,n-1e-6); i=int(x); u=x-i; P=[V(p[max(0,min(n,i+j))]) for j in(-1,0,1,2)]
    return .5*((2*P[1])+(P[2]-P[0])*u+(2*P[0]-5*P[1]+4*P[2]-P[3])*u*u+(3*P[1]-P[0]-3*P[2]+P[3])*u**3)
def twine():
    random.seed(7); ms=[mat(f't{i}',Base_Color=c,Roughness=.95,Sheen_Weight=.4) for i,c in enumerate([(.52,.32,.13),(.42,.25,.095),(.60,.40,.18)])]
    def curve(q,r,m):
        c=bpy.data.curves.new('c','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=2; s=c.splines.new('POLY'); s.points.add(len(q)-1)
        for a,b in zip(s.points,q): a.co=(*b,1)
        c.materials.append(m); o=bpy.data.objects.new('c',c); bpy.context.scene.collection.objects.link(o)
    def rope(p,r=.115):
        M=600; q=[cr(p,i/M) for i in range(M+1)]; L=[0]
        for i in range(M): L.append(L[-1]+(q[i+1]-q[i]).length)
        n=int(L[-1]*16); c=[];j=0
        for i in range(n+1):
            s=L[-1]*i/n
            while j<M-1 and L[j+1]<s: j+=1
            c.append(q[j].lerp(q[j+1],(s-L[j])/max(1e-6,L[j+1]-L[j])))
        up=V((.3,.2,1)); st=[[],[],[]]
        for i in range(n+1):
            t=(c[min(n,i+1)]-c[max(0,i-1)]).normalized(); up=(up-t*up.dot(t)).normalized(); bi=t.cross(up)
            for s in range(3):
                a=i/16*4.2+s*2.094; k=1+.12*math.sin(i*.31+s*2); st[s].append(c[i]+(up*math.cos(a)+bi*math.sin(a))*r*.55*k)
        for s in range(3): curve(st[s],r*.6,ms[s])
        for _ in range(int(L[-1]*11)):
            i=random.randrange(2,n-2); b=c[i]; tg=(c[i+1]-c[i-1]).normalized()*random.choice((-1,1)); d=V([random.gauss(0,1) for _ in range(3)]); d=(d-tg*d.dot(tg)).normalized(); l=random.uniform(.12,.42); u=V([random.gauss(0,1) for _ in range(3)])*l*.35
            curve([cr([b+d*r*.6,b+d*(r+l*.25)+tg*l*.5,b+d*(r+l*.45)+tg*l*1.1+u*.5,b+d*(r+l*.5)+tg*l*1.6+u],q/8) for q in range(9)],random.uniform(.0035,.007),ms[2])
    k=(0,3.5,1.0); bot=-3*PITCH
    for s in(-1,1):
        ex=s*4.62; ey=-3.30
        rope([(0,3.5,.75),(s*1.9,1.9,.66),(s*3.6,-.7,.70),(s*4.12,-2.62,.90),(ex*.985,ey*.99,.83),(ex*1.02,ey*1.04,.5),(ex*1.02,ey*1.04,.0),(ex*1.015,ey*1.035,-1.8),(ex*1.02,ey*1.04,-PITCH+.4),(ex*1.015,ey*1.03,-PITCH-2),(ex*1.02,ey*1.04,-2*PITCH+.4),(ex*1.01,ey*1.03,-2*PITCH-2),(ex*1.02,ey*1.04,bot+.5),(ex*1.01,ey*1.03,bot-.3),(ex*.94,ey*.96,bot-2.2),(ex*.89,ey*.91,bot-3.28),(ex*.8,ey*.8,bot-3.4)])
        rope([k,(s*1.3,3.9,1.75),(s*3.2,4.2,2.15),(s*4.5,3.8,1.7),(s*4.3,3.1,1.05),(s*2.6,2.9,1.0),(0,3.4,1.05)])
        rope([k,(s*1.0,4.4,1.9),(s*2.4,5.1,2.7),(s*3.4,5.1,2.6),(s*2.9,4.5,1.6),(s*1.4,3.8,1.15),(0,3.45,1.1)],.11)
        rope([k,(s*.9,2.7,1.0),(s*2.2,2.15,.80),(s*3.3,2.5,.95),(s*3.9,2.3,1.25)],.11)
    rope([(-.42,3.35,.75),(-.3,3.1,1.15),(.05,3.2,1.4),(.35,3.6,1.3),(.42,3.8,.8)],.135); rope([(-.35,3.8,.8),(-.1,3.5,1.4),(.25,3.15,1.2),(.4,3.1,.75)],.125)
def scene(kind,w,h,cz,hw):
    s=bpy.context.scene; s.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
    for d in pr.devices: d.use=d.type=='METAL'
    c=s.cycles; c.device='GPU'; c.samples=SAMP; c.use_denoising=True; c.max_bounces=14; c.transmission_bounces=12; c.transparent_max_bounces=8; c.caustics_refractive=True; c.sample_clamp_indirect=6; c.film_transparent_glass=False
    s.render.film_transparent=True; s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'; s.render.image_settings.color_depth='8'
    s.view_settings.view_transform='Khronos PBR Neutral'; s.view_settings.exposure=.28
    wd=bpy.data.worlds.new('w'); s.world=wd; wd.use_nodes=True; t=wd.node_tree; g=t.nodes.new('ShaderNodeTexGradient'); tc=t.nodes.new('ShaderNodeTexCoord'); mp=t.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,math.pi/2,0); mp.inputs['Location'].default_value=(.5,0,0); mp.inputs['Scale'].default_value=(.5,.5,.5)
    r=t.nodes.new('ShaderNodeValToRGB'); e=r.color_ramp.elements; e[0].position=0; e[0].color=(.30,.27,.22,1); e[1].position=1; e[1].color=(.42,.62,1,1)
    for p,cl in((.47,(.60,.55,.47,1)),(.52,(1,1,.97,1)),(.7,(.72,.85,1,1))): q=e.new(p); q.color=cl
    sp=t.nodes.new('ShaderNodeSeparateXYZ'); ma=t.nodes.new('ShaderNodeMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=.5; ma.inputs[2].default_value=.5
    t.links.new(tc.outputs['Generated'],sp.inputs[0]); t.links.new(sp.outputs[2],ma.inputs[0]); t.links.new(ma.outputs[0],r.inputs[0]); t.links.new(r.outputs[0],t.nodes['Background'].inputs[0]); t.nodes['Background'].inputs[1].default_value=.85
    def area(loc,size,en,col):
        l=bpy.data.lights.new('a','AREA'); l.energy=en; l.size=size; l.color=col; o=bpy.data.objects.new('a',l); o.location=loc; s.collection.objects.link(o); o.rotation_euler=(V((0,0,cz))-V(loc)).to_track_quat('-Z','Y').to_euler()
    area((-26,-20,34),6,21000,(1,.94,.84)); area((26,-24,14),14,2000,(.9,.95,1)); area((6,34,20),26,2300,(1,.97,.9))
    cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=2*hw if w>=h else 2*hw*h/w; o=bpy.data.objects.new('c',cam); el=.47; o.location=(0,-80*math.cos(el),cz+80*math.sin(el)); o.rotation_euler=(math.pi/2-el,0,0); s.collection.objects.link(o); s.camera=o; cam.clip_end=300
for j in JOBS:
    t0=time.time(); kind,k=j.split(':'); clear(); hw=7.4
    if kind=='twine':
        w,h=W,int(W*1.54); twine(); cz=-5.1; m=mat('w',Base_Color=(.7,.7,.7))
        for i in range(4):
            o=loft('cat',FULL,m); o.location.z=-i*PITCH; o.is_shadow_catcher=True
    else:
        w,h=W,int(W*.76); cz=-1.0; obs=jar(k,kind=='top')
        if kind=='under':
            o=loft('up',FULL,mat('u',Base_Color=(.62,.40,.22),Roughness=.5)); o.location.z=PITCH; o.visible_camera=False
        fl=mk('fl',[(-40,-40,-3.32),(40,-40,-3.32),(40,40,-3.32),(-40,40,-3.32)],[(0,1,2,3)],mat('f',Base_Color=(.62,.58,.5) if kind=='under' else (.80,.78,.74),Roughness=1)); fl.visible_camera=False
    scene(kind,w,h,cz,hw); bpy.context.scene.render.filepath=D+f'out/{kind}-{k}.png'; bpy.ops.render.render(write_still=True); print('DONE',j,round(time.time()-t0,1),flush=True)
