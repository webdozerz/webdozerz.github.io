# Фильм первого экрана: один предмет проходит пять сцен. t = 0..4, на каждый переход STEP кадров.
# Blender -b -P film.py -- <кадры: 0,32 или 0-128 или 0-128:4> <сэмплы> <ширина> <папка>
import bpy, math, sys, os, random, time, json
from mathutils import Vector as V, Matrix as M
from bpy_extras.object_utils import world_to_camera_view
A = sys.argv[sys.argv.index('--')+1:]
SAMP, WPX, D = int(A[1]), int(A[2]), os.path.abspath(A[3])+'/'
STEP = 32
def frames(s):
    out = []
    for p in s.split(','):
        r, _, st = p.partition(':'); a, _, b = r.partition('-')
        out += list(range(int(a), int(b or a)+1, int(st or 1)))
    return out
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; COL = S.collection
random.seed(4)

def lin(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c)
def mat(name, col='#888888', **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*lin(col), 1)
    for a, v in k.items(): b.inputs[a.replace('_', ' ')].default_value = (*lin(v), 1) if isinstance(v, str) else v
    return m
def glow(name, col, e): return mat(name, col, Emission_Color=col, Emission_Strength=e, Roughness=.35)
def obj(name, vs, fs, m, parent=None, loc=(0, 0, 0), smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update(); me.materials.append(m)
    if smooth: me.shade_smooth()
    o = bpy.data.objects.new(name, me); COL.objects.link(o); o.parent = parent; o.location = loc; return o
def empty(name, parent=None, loc=(0, 0, 0)):
    o = bpy.data.objects.new(name, None); COL.objects.link(o); o.parent = parent; o.location = loc; return o

K = 10
def rr(w, h, r):  # скруглённый прямоугольник, число точек постоянно — можно морфить
    r = min(r, w/2-1e-4, h/2-1e-4); p = []
    for q, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for i in range(K+1):
            a = (q+i/K)*math.pi/2; p.append((sx*(w/2-r)+math.cos(a)*r, sy*(h/2-r)+math.sin(a)*r))
    return p
N = 4*(K+1); BV = 5
def box_v(w, h, d, r, b):
    vs = []
    for side in (0, 1):
        for i in range(BV+1):
            a = i/BV*math.pi/2
            if side == 0: ins, z = b*(1-math.sin(a)), b*(1-math.cos(a))
            else: ins, z = b*(1-math.cos(a)), d-b*(1-math.sin(a))
            vs += [(x, y, z) for x, y in rr(w-2*ins, h-2*ins, max(.004, r-ins))]
    return vs
RN = 2*(BV+1)
BOX_F = [(q*N+i, q*N+(i+1) % N, (q+1)*N+(i+1) % N, (q+1)*N+i) for q in range(RN-1) for i in range(N)] + [tuple(reversed(range(N))), tuple(range((RN-1)*N, RN*N))]
def box(name, w, h, d, r, m, parent=None, loc=(0, 0, 0), b=None):
    b = min(d*.45, r*.8, .05) if b is None else b
    o = obj(name, box_v(w, h, d, r, b), BOX_F, m, parent, loc)
    for p in o.data.polygons[-2:]: p.use_smooth = False
    return o
def reshape(o, w, h, d, r, b=.05):
    o.data.vertices.foreach_set('co', [c for v in box_v(w, h, d, r, b) for c in v]); o.data.update()
def cyl(name, r, d, m, parent=None, loc=(0, 0, 0), n=32):
    c = [(math.cos(i/n*2*math.pi)*r, math.sin(i/n*2*math.pi)*r) for i in range(n)]
    o = obj(name, [(x, y, 0) for x, y in c]+[(x, y, d) for x, y in c], [(i, (i+1) % n, (i+1) % n+n, i+n) for i in range(n)]+[tuple(reversed(range(n))), tuple(range(n, 2*n))], m, parent, loc)
    for p in o.data.polygons[-2:]: p.use_smooth = False
    return o
def lathe(name, prof, m, parent=None, loc=(0, 0, 0), n=96):
    vs = [(math.cos(i/n*2*math.pi)*r, math.sin(i/n*2*math.pi)*r, z) for r, z in prof for i in range(n)]
    fs = [(a*n+i, a*n+(i+1) % n, (a+1)*n+(i+1) % n, (a+1)*n+i) for a in range(len(prof)-1) for i in range(n)]
    return obj(name, vs, fs, m, parent, loc)
def tube(name, pts, r, m, parent=None, loc=(0, 0, 0), cyclic=False):
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 3
    s = c.splines.new('POLY'); s.points.add(len(pts)-1); s.use_cyclic_u = cyclic
    for a, b in zip(s.points, pts): a.co = (*b, 1)
    c.materials.append(m); o = bpy.data.objects.new(name, c); COL.objects.link(o); o.parent = parent; o.location = loc; return o

# --- экран: картинка светится под стеклом, картинки сменяются через mix
def screen_mat(name, files, strength=1.0):
    m = mat(name, '#050608', Roughness=.3, Specular_IOR_Level=.1); t = m.node_tree; prev = None; mixes = []
    for f in files:
        i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(D+'tex/'+f); i.extension = 'EXTEND'
        if prev is None: prev = i.outputs[0]; continue
        x = t.nodes.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs['Factor'].default_value = 0
        cols = [s for s in x.inputs if s.type == 'RGBA']; t.links.new(prev, cols[0]); t.links.new(i.outputs[0], cols[1])
        prev = next(s for s in x.outputs if s.type == 'RGBA'); mixes.append(x)
    b = t.nodes['Principled BSDF']; t.links.new(prev, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = strength
    return m, mixes, b
def face(name, m, parent, z):  # плоскость экрана с uv 0..1
    me = bpy.data.meshes.new(name); me.from_pydata([(x, y, 0) for x, y in rr(1, 1, .1)], [], [tuple(range(N))]); me.uv_layers.new(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); COL.objects.link(o); o.parent = parent; o.location.z = z; return o
def reface(o, w, h, r):
    p = rr(w, h, r); o.data.vertices.foreach_set('co', [c for x, y in p for c in (x, y, 0)])
    uv = o.data.uv_layers[0].data
    for l in o.data.polygons[0].loop_indices:
        x, y = p[o.data.loops[l].vertex_index]; uv[l].uv = (x/w+.5, y/h+.5)
    o.data.update()

metal = mat('metal', '#aeb5c4', Metallic=1, Roughness=.34)
dark = mat('dark', '#4a5160', Metallic=.7, Roughness=.4)
frost = mat('frost', '#aebbff', Roughness=.35, Transmission_Weight=.75, IOR=1.3, Coat_Weight=.4)
pcb = mat('pcb', '#1d2438', Metallic=.3, Roughness=.42, Coat_Weight=.3)
panel = mat('panel', '#3c4456', Roughness=.45, Coat_Weight=.25)
white = mat('white', '#eef0f5', Roughness=.35, Coat_Weight=.4)
grey = mat('grey', '#8b93a3', Roughness=.45)
acc = mat('acc', '#5f7bff', Roughness=.28, Coat_Weight=.6, Emission_Color='#5f7bff', Emission_Strength=.35)
trace = glow('trace', '#7d95ff', 2.6); node = glow('node', '#8fa4ff', 1.6)
up = mat('up', '#25b877', Roughness=.28, Coat_Weight=.5, Emission_Color='#25b877', Emission_Strength=.45)
dn = mat('dn', '#e5554e', Roughness=.28, Coat_Weight=.5, Emission_Color='#e5554e', Emission_Strength=.45)
gold = mat('gold', '#d8a441', Metallic=1, Roughness=.28); tg = mat('tg', '#2aabee', Roughness=.3, Coat_Weight=.5, Emission_Color='#2aabee', Emission_Strength=.3)

rig = empty('rig'); W0, H0, R0 = 6.4, 4.0, .34; W1, H1, R1 = 2.9, 5.99, .46
L = [empty(f'L{i}', rig) for i in range(4)]; TH = [.2, .13, .13, .14]
plates = [box(f'P{i}', W0, H0, TH[i], R0, m, L[i]) for i, m in enumerate((pcb, dark, panel, metal))]
smat, mixes, sb = screen_mat('scr', ['term.png', 'phone.png', 'mob.png']); scr = face('scr', smat, L[3], TH[3]+.004)
inner = [empty(f'I{i}', L[i], (0, 0, TH[i])) for i in range(3)]

# слой 0: API и realtime — плата с дорожками
def chip(w, h, x, y, d=.16):
    box('chip', w, h, d, .06, dark, inner[0], (x, y, 0))
    for s in (-1, 1):
        for i in range(int(w/.16)): box('pin', .05, .1, .05, .01, gold, inner[0], (x-w/2+.12+i*.16, y+s*(h/2+.04), 0), b=.008)
chip(1.3, 1.3, 0, 0, .22); box('core', .62, .62, .05, .06, node, inner[0], (0, 0, .22))
for a in ((-2.2, 1.05, .9, .6), (2.2, 1.0, .8, .7), (-2.1, -1.05, 1, .55), (2.1, -1.1, .9, .5)): chip(a[2], a[3], a[0], a[1])
for i in range(7):
    o = -.48+i*.16
    for s in (-1, 1):
        x1, y1 = s*(1.35+abs(o)), (1.0 if i > 3 else -1.0)+o*.5
        tube('tr', [(s*.65, o, .02), (s*(1.0+abs(o)*.5), o, .02), (x1, y1, .02), (s*2.95, y1+(.35 if y1 > 0 else -.35)*(i % 2), .02)], .016, trace, inner[0])
    if i % 2: tube('tr', [(o, .65, .02), (o, 1.1, .02), (o*2.2, 1.5, .02), (o*2.2, 1.85, .02)], .016, trace, inner[0]); tube('tr', [(o, -.65, .02), (o, -1.1, .02), (o*2.2, -1.5, .02), (o*2.2, -1.85, .02)], .016, trace, inner[0])

# слой 1: состояние и данные — поле ячеек
cells = []
for i in range(15):
    for j in range(9):
        x, y = (i-7)*.4, (j-4)*.4; h = .10+.42*(.5+.5*math.sin(i*.75+j*.35))*(.5+.5*math.cos(j*.8-i*.22))
        cells.append((box('cell', .3, .3, 1, .06, node if h > .40 else (acc if h > .31 else grey if (i*7+j*3) % 5 else white), inner[1], (x, y, 0), b=.03), h, i, j))

# слой 2: UI-кит — объёмные компоненты
kit = []
def k(parts, x, y): e = empty('k', inner[2], (x, y, 0)); kit.append(e); [p(e) for p in parts]
B = lambda w, h, d, r, m, x=0, y=0, z=0: (lambda e: box('u', w, h, d, r, m, e, (x, y, z)))
k([B(1.55, .52, .2, .2, acc), B(.75, .1, .03, .04, white, 0, 0, .2)], -2.1, 1.35)
k([B(1.55, .52, .1, .2, grey), B(.7, .1, .03, .04, white, 0, 0, .1)], -.35, 1.35)
k([B(.95, .5, .12, .25, up), lambda e: cyl('kn', .19, .16, white, e, (.21, 0, .1))], 1.15, 1.35)
k([B(.95, .5, .12, .25, dark), lambda e: cyl('kn', .19, .16, white, e, (-.21, 0, .1))], 2.35, 1.35)
k([B(2.6, .12, .08, .06, dark), B(1.5, .13, .1, .06, acc, -.55), lambda e: cyl('kn', .2, .24, white, e, (.2, 0, 0))], -1.55, .55)
k([B(2.45, .56, .07, .12, dark), B(1.1, .09, .03, .04, grey, -.5, 0, .07), B(.03, .3, .05, .01, trace, .15, 0, .07)], 1.6, .5)
k([B(2.6, 1.55, .1, .16, dark)]+[B(.26, h, .16, .06, acc if n == 4 else grey, -.95+n*.38, -.6+h/2, .1) for n, h in enumerate((.45, .7, .55, .95, 1.2, .8))], -1.55, -.85)
k([lambda e: tube('ring', [(math.cos(a/40*4.6+1.57)*.46, math.sin(a/40*4.6+1.57)*.46, .1) for a in range(41)], .085, acc, e), lambda e: tube('r2', [(math.cos(a/48*6.283)*.46, math.sin(a/48*6.283)*.46, .05) for a in range(48)], .05, dark, e, cyclic=True)], .85, -.75)
for n in range(3): k([B(.36, .36, .12, .09, acc if n < 2 else dark), B(.8, .09, .03, .04, grey, .72)], 1.8, -.3-n*.55)

# свечи и стакан над экраном
chart = empty('chart', L[3], (0, 0, TH[3])); candles = []; p = 1.15
for i in range(21):
    o = p; p = max(.55, min(3.0, p+(random.random()-.36)*.62)); a, b = min(o, p), max(max(o, p), min(o, p)+.09); m = up if p >= o else dn; x = -2.72+i*.272
    e = empty('c', chart, (x, .55, 0)); box('b', .185, .185, b-a, .035, m, e, (0, 0, a)); cyl('w', .018, b-a+.2+random.random()*.35, m, e, (0, 0, a-.12-random.random()*.12), 12)
    candles.append((e, i)); v = box('v', .185, .3, .10+random.random()*.36, .03, m, chart, (x, -.25, 0)); candles.append((v, i))
for i in range(12):
    for s in (-1, 1): candles.append((box('d', .2, .3, .1+.052*(i+1)**1.05, .03, up if s < 0 else dn, chart, (s*(.2+i*.235), -1.25, 0)), 8+i))
pl = tube('price', [(-2.95, .55, p), (2.95, .55, p)], .012, trace, chart)

# бумажный самолётик и плитки Mini App
plane = empty('plane'); pm = mat('paper', '#f4f7fb', Roughness=.5); ps = mat('paper2', '#8ec9f0', Roughness=.5)
def tri(n, vs, m):
    o = obj(n, vs, [tuple(range(len(vs)))], m, plane, smooth=False); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .025
nose = (0, 1.25, 0); tri('a', [nose, (-1.05, -.85, .22), (-.13, -.62, .02)], pm); tri('b', [nose, (.13, -.62, .02), (1.05, -.85, .22)], pm); tri('c', [nose, (-.13, -.62, .02), (0, -.78, -.42)], ps); tri('d', [nose, (0, -.78, -.42), (.13, -.62, .02)], ps)
TR = [tube(f'tail{i}', [(0, 0, 0)]*40, .02, tg) for i in range(1)]
tiles = []
def tile(w, h, x, y, z, m, deco): e = empty('t', rig, (x, y, z)); box('tb', w, h, .16, min(w, h)*.28, m, e); deco(e); tiles.append(e)
tile(1.25, 1.25, 2.35, 1.55, 1.0, acc, lambda e: [tube('ck', [(-.28, 0, .2), (-.08, -.2, .2), (.3, .22, .2)], .06, white, e)])
tile(1.15, 1.15, -2.3, -1.45, 1.2, up, lambda e: [box('p1', .56, .12, .08, .05, white, e, (0, 0, .15)), box('p2', .12, .56, .08, .05, white, e, (0, 0, .15))])
tile(1.9, .8, 2.25, -1.75, 1.35, white, lambda e: [box('l1', 1.2, .11, .04, .05, acc, e, (-.05, .14, .15)), box('l2', .8, .11, .04, .05, grey, e, (-.25, -.14, .15))])
for q, (x, y, z) in enumerate(((-2.15, 2.0, .9), (-2.75, 1.15, 1.5))):
    e = empty('coin', rig, (x, y, z)); cyl('cn', .42, .11, gold, e, n=64); tube('cr', [(math.cos(a/40*6.283)*.33, math.sin(a/40*6.283)*.33, .11) for a in range(40)], .025, gold, e, cyclic=True); box('ci', .2, .2, .05, .04, gold, e, (0, 0, .1)); e.rotation_euler = (.35, .45*(-1)**q, .3); tiles.append(e)

# сайты заказчиков и баночка мёда
sites = []
for n, f in enumerate(('site1.png', 'site2.png')):
    e = empty(f'site{n}'); box('sb', 6.0, 3.9, .16, .2, metal, e); m, _, _ = screen_mat(f's{n}', [f], .95); fc = face('sf', m, e, .165); reface(fc, 5.8, 5.8*.625, .12); sites.append(e)
jar = empty('jar'); hon = mat('honey', '#f2a413', Roughness=.12, Subsurface_Weight=.7, Subsurface_Scale=.5, Coat_Weight=1, Coat_Roughness=.03, Emission_Color='#e88a00', Emission_Strength=.12); hon.node_tree.nodes['Principled BSDF'].inputs['Subsurface Radius'].default_value = (1, .5, .12)
lathe('jb', [(0, 0), (.72, 0), (.8, .03), (.85, .1), (.87, .22), (.87, 1.2), (.85, 1.34), (.78, 1.45), (.7, 1.5), (0, 1.5)], hon, jar)
lathe('jl', [(0, 1.47), (.76, 1.47), (.78, 1.5), (.78, 1.78), (.755, 1.83), (.7, 1.85), (0, 1.85)], gold, jar)
lab = []
for i in range(41):
    a = -math.pi/2+(i/40-.5)*1.5; lab += [(math.cos(a)*.882, math.sin(a)*.882, .38), (math.cos(a)*.882, math.sin(a)*.882, 1.08)]
obj('jlab', lab, [(i*2, i*2+2, i*2+3, i*2+1) for i in range(40)], white, jar)
for q in range(7):  # соты на этикетке
    a = q*math.pi/3; cx, cz = (0, .73) if q == 6 else (math.cos(a+.5236)*.19, .73+math.sin(a+.5236)*.19)
    vs = []
    for s in range(6): u = -math.pi/2+(cx+math.cos(s*math.pi/3+.5236)*.095)/.89; vs.append((math.cos(u)*.89, math.sin(u)*.89, cz+math.sin(s*math.pi/3+.5236)*.095))
    obj('hx', vs, [tuple(range(6))], hon, jar, smooth=False)

# --- свет, камера, рендер
S.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
for d in pr.devices: d.use = d.type == 'METAL'
c = S.cycles; c.device = 'GPU'; c.samples = SAMP; c.use_denoising = True; c.max_bounces = 6; c.transmission_bounces = 4; c.sample_clamp_indirect = 4; c.film_transparent_glass = False; c.seed = 3
S.render.film_transparent = True; S.render.resolution_x = WPX; S.render.resolution_y = int(WPX/1.2); S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'; S.render.use_persistent_data = True
S.view_settings.view_transform = 'Khronos PBR Neutral'; S.view_settings.exposure = .15
wd = bpy.data.worlds.new('w'); S.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.55, .65, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .32
def area(loc, size, en, col):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = en; l.size = size; l.color = col; o = bpy.data.objects.new('a', l); o.location = loc; COL.objects.link(o); o.rotation_euler = (-V(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
area((-7, -7, 10), 5, 1500, (1, .97, .92)); area((9, -8, 2), 6, 420, (.75, .82, 1)); area((5, 9, 6), 7, 2200, (.5, .6, 1)); area((-9, 5, -3), 5, 900, (.62, .5, 1)); area((-3, -13, -1), 6, 420, (.95, .96, 1))
leak = [bpy.data.objects.new(f'lk{i}', bpy.data.lights.new('lk', 'AREA')) for i in range(3)]
for i, o in enumerate(leak):
    COL.objects.link(o); o.parent = L[i+1]; o.location = (0, 0, -.03); o.data.shape = 'RECTANGLE'; o.data.size = 6; o.data.size_y = 3.6; o.data.color = (.55, .65, 1); o.visible_camera = False
cam = bpy.data.cameras.new('c'); cam.lens = 60; co = bpy.data.objects.new('c', cam); co.location = (0, -18, 0); co.rotation_euler = (math.pi/2, 0, 0); COL.objects.link(co); S.camera = co

# --- состояние сцены в момент t
sm = lambda x: (lambda u: u*u*(3-2*u))(max(0, min(1, x)))
seg = lambda t, a, b: sm((t-a)/(b-a))
def back(t, a, b): x = max(0, min(1, (t-a)/(b-a))); u = x-1; return 1+2.2*u**3+1.2*u*u
mix = lambda a, b, x: a+(b-a)*x
#        x    y    z    tilt spin yaw  scale
POSE = [(.05, .0, -.45, 56, -26, 6, 1.12), (0, .5, -2.15, 25, -36, 0, .92), (0, .4, -1.75, 20, 24, 0, 1.10), (.05, 0, 0, 80, 0, -24, 1.04), (2.55, -2.6, -.95, 82, 0, -20, .60)]
GAP = [.36, 1.62, 0, 0, 0]
def hide(o, h):
    o.hide_render = h
    for ch in o.children: hide(ch, h)
def grow(o, s, axis=None):
    s = max(s, 0); hide(o, s < .002); o.scale = (1, 1, max(s, .001)) if axis == 'z' else (max(s, .001),)*3
def state(t):
    i = min(3, int(t)); f = sm(t-i); q = [mix(a, b, f) for a, b in zip(POSE[i], POSE[i+1])]; g = mix(GAP[i], GAP[i+1], sm((t-i)*(1.7 if i == 1 else 1)))
    R = math.radians; ph = seg(t, 2.15, 2.85); rig.scale = (q[6], q[6], q[6]*mix(1, .55, ph))
    rig.rotation_euler = (M.Rotation(R(q[5]), 3, 'Z')@M.Rotation(R(q[3]), 3, 'X')@M.Rotation(R(q[4]), 3, 'Z')).to_euler(); rig.location = q[:3]
    w, h, r = mix(W0, W1, ph), mix(H0, H1, ph), mix(R0, R1, ph); z = 0
    for n in range(4): reshape(plates[n], w, h, TH[n], r); L[n].location.z = z; z += TH[n]+g
    e = mix(.17, .1, ph); reface(scr, w-2*e, h-2*e, r-e*.8)
    mixes[0].inputs['Factor'].default_value = 0 if t < 2.5 else 1; mixes[1].inputs['Factor'].default_value = seg(t, 3.35, 3.6)
    sb.inputs['Emission Strength'].default_value = 1-.97*(seg(t, 2.2, 2.42)-seg(t, 2.58, 2.85))
    gs = min(1, g/.34)
    for o in leak: o.data.energy = 60*sm(g/.3)
    for n in range(3): hide(inner[n], g < .03)
    if g >= .03:
        gg = min(1, max(.3, g/.9)); inner[0].scale = (1, 1, gs)
        for o, hh, a, b in cells: o.scale.z = max(.01, hh*gs*mix(.45, 1, seg(g, .3, 1.2))*(1+.25*math.sin(a*.6+b*.5+t*5)))
        for n, o in enumerate(kit): o.scale = (1, 1, max(.01, gs*mix(.75, 1.5, sm((g-.34)*1.3-n*.03)))); o.location.z = .32*sm((g-.5)*1.4-n*.035)
    for o, n in candles: grow(o, back(t, 1.42+n*.016, 1.68+n*.016)*(1-seg(t, 2.02+n*.006, 2.22+n*.006)) if t > 1.42+n*.016 else 0, 'z')
    pl.hide_render = not 1.9 < t < 2.08
    for n, o in enumerate(tiles):
        s = back(t, 2.62+n*.05, 2.8+n*.05) if t > 2.62+n*.05 else 0; s *= 1-seg(t, 3.03+n*.02, 3.25+n*.02); grow(o, s)
    # самолётик: влетает справа сзади, зависает у телефона, улетает вверх
    P = [V((8, 6, -4)), V((4.5, -1, -3.8)), V((-1.5, -4.5, -2.2)), V((-3.0, -3.2, .6)), V((-1.6, -2.5, 2.75)), V((2.5, 0, 5.5)), V((8, 5, 9))]
    def path(u):
        u = max(0, min(5.999, u)); a = int(u); x = u-a; G = [P[max(0, min(6, a+d))] for d in (-1, 0, 1, 2)]
        return .5*((2*G[1])+(G[2]-G[0])*x+(2*G[0]-5*G[1]+4*G[2]-G[3])*x*x+(3*G[1]-G[0]-3*G[2]+G[3])*x**3)
    u = 4*seg(t, 2.3, 3.02) if t <= 3 else 4+2*((t-3)/.55)**1.6; vis = 2.3 < t < 3.55; hide(plane, not vis); TR[0].hide_render = not vis
    if vis:
        pos = path(u); dr = (path(u+.05)-path(u-.05)).normalized(); upv = V((.25, -.75, .6)); rt = dr.cross(upv).normalized(); upv = rt.cross(dr)
        plane.matrix_world = M.LocRotScale(pos, M((rt, dr, upv)).transposed().to_quaternion(), V((.85,)*3))
        for n, pt in enumerate(TR[0].data.splines[0].points): b = path(u-.18-n*.035); pt.co = (*b, 1); pt.radius = max(0, 1-n/39)*(1 if u-.18-n*.035 > 0 else 0)
    for n, o in enumerate(sites):
        s = seg(t, 3.22+n*.1, 3.85+n*.1); hide(o, s < .002); a = ((-1.55, -.6, -.75), (1.05, 2.6, 1.75))[n]; b = ((-10, -3, -2.5), (9, 6, 4.5))[n]
        o.location = [mix(x, y, s) for x, y in zip(b, a)]; o.rotation_euler = (M.Rotation(R(mix((-70, 60)[n], (16, -15)[n], s)), 3, 'Z')@M.Rotation(R(84), 3, 'X')).to_euler(); o.scale = (.86, .86, .86) if n == 0 else (.98,)*3
    s = seg(t, 3.55, 3.95); hide(jar, s < .002); jar.location = (.62, -3.2, mix(7, -3.0, s)); jar.rotation_euler = (mix(.9, .1, s), mix(-.7, 0, s), mix(-3, -.1, s)); jar.scale = (.82,)*3
for fr in frames(A[0]):
    t0 = time.time(); state(fr/STEP); S.render.filepath = D+f'out/{fr:03d}.png'
    if fr == STEP:
        bpy.context.view_layer.update(); lb = []
        for n in range(4):
            m = L[n].matrix_world; lb.append([[round(v.x, 4), round(1-v.y, 4)] for v in (world_to_camera_view(S, co, m@V((x, y, TH[n]))) for x, y in ((W0/2, H0/2), (W0/2, -H0/2), (-W0/2, H0/2), (-W0/2, -H0/2)))])
        json.dump(lb, open(D+'labels.json', 'w')); print('LABELS', lb)
    bpy.ops.render.render(write_still=True); print('DONE', fr, round(time.time()-t0, 1), flush=True)
