"""Renders the SAMS office in real 3D (Blender's Cycles). Usage: python render.py OUT_DIR [--preview]"""
import bpy, bmesh, math, random, sys, os, json
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view
from PIL import Image, ImageDraw, ImageFont

OUT = sys.argv[1]; PREVIEW = "--preview" in sys.argv; ONLYBG = "--bg" in sys.argv
os.makedirs(OUT, exist_ok=True); TEX = "/tmp/samstex"; os.makedirs(TEX, exist_ok=True)
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
def V(x, y, z=0): return Vector((x/50, -y/50, z/50))

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c] + [1]

def mat(name, col, rough=.5, metal=0.0, coat=0.0, emit=None, estr=1.0, alpha=1.0, transmission=0.0, tex=None, etex=False):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    def inp(n, v):
        if n in b.inputs: b.inputs[n].default_value = v
    inp("Base Color", srgb(col)); inp("Roughness", rough); inp("Metallic", metal); inp("Coat Weight", coat); inp("Coat Roughness", .08)
    inp("Alpha", alpha); inp("Transmission Weight", transmission)
    if emit: inp("Emission Color", srgb(emit)); inp("Emission Strength", estr)
    if tex:
        t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(tex); t.interpolation = "Cubic"
        nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
        if etex:
            nt.links.new(t.outputs["Color"], b.inputs["Emission Color"]); inp("Emission Strength", estr)
    return m

def noisy(m, scale, amount, bump=.15, stretch=(1,1,1), c1=None, c2=None):
    """procedural grain: brushed steel, wood, plaster"""
    nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = stretch
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = 8; n.inputs["Roughness"].default_value = .65
    nt.links.new(tc.outputs["Object"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], n.inputs["Vector"])
    if c1:
        r = nt.nodes.new("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].position = .32; e[0].color = srgb(c1); e[1].position = .68; e[1].color = srgb(c2)
        nt.links.new(n.outputs["Fac"], r.inputs["Fac"]); nt.links.new(r.outputs["Color"], b.inputs["Base Color"])
    mr = nt.nodes.new("ShaderNodeMapRange"); base = b.inputs["Roughness"].default_value
    mr.inputs["To Min"].default_value = max(0, base-amount); mr.inputs["To Max"].default_value = min(1, base+amount)
    nt.links.new(n.outputs["Fac"], mr.inputs["Value"]); nt.links.new(mr.outputs["Result"], b.inputs["Roughness"])
    bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .02
    nt.links.new(n.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs["Normal"], b.inputs["Normal"])
    return m

M = dict(
 floor=noisy(mat("floor", "#e4e5e8", .33), 3, .07, .03),
 wall=noisy(mat("wall", "#eeeef0", .75), 14, .05, .06),
 slab=mat("slab", "#cfd1d6", .6),
 steel=noisy(mat("steel", "#aeb1b5", .38, 1.0), 5, .16, .12),
 steel2=noisy(mat("steel2", "#c4c7cb", .30, 1.0), 30, .08, .04, (1,1,.04)),
 chrome=mat("chrome", "#d9dce0", .18, 1.0),
 dark=mat("dark", "#2b2d31", .45, .4),
 black=mat("black", "#0b0c0e", .22),
 rubber=mat("rubber", "#26272b", .7),
 white=mat("white", "#f2f2f3", .35, 0, .3),
 shelf=noisy(mat("shelf", "#3a3c41", .5, .3), 10, .08, .05),
 wood=noisy(mat("wood", "#6a452e", .42, 0, .15), 3.2, .1, .1, (1.0, 9, 9), "#3f2718", "#80573a"),
 chair=mat("chair", "#e9eaec", .4, 0, .25),
 glass=mat("glass", "#dff1f6", .04, 0, 0, alpha=.22),
 leaf=mat("leaf", "#3f7a35", .5),
 pot=mat("pot", "#f1f1ef", .35),
 green=mat("green", "#22c55e", .4, emit="#34d399", estr=3),
 eye=mat("eye", "#ffffff", .3, emit="#e8fbff", estr=6),
)

def finish(o, m, bevel=0, seg=3, smooth=True):
    o.data.materials.clear(); o.data.materials.append(m)
    if bevel:
        md = o.modifiers.new("b", "BEVEL"); md.width = bevel/50; md.segments = seg
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
        if bevel:
            wn = o.modifiers.new("wn", "WEIGHTED_NORMAL"); wn.keep_sharp = True
    return o

def obj(name, bm, m, **kw):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    return finish(o, m, **kw)

def box(x, y, z, w, d, h, m, bevel=1.2, name="box"):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(w/50, d/50, h/50), verts=bm.verts)
    o = obj(name, bm, m, bevel=bevel, smooth=bevel > 0); o.location = V(x+w/2, y+d/2, z+h/2); return o

def ball(c, rx, ry, rz, m, rot=None, name="ball"):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=40, v_segments=24, radius=1)
    bmesh.ops.scale(bm, vec=(rx/50, ry/50, rz/50), verts=bm.verts)
    o = obj(name, bm, m); o.location = c
    if rot: o.rotation_euler = rot
    return o

def rod(a, b, r, m, caps=True, name="rod"):
    """cylinder between two world points; r in room units"""
    d = b - a; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=28, radius1=r/50, radius2=r/50, depth=d.length)
    o = obj(name, bm, m, smooth=False)
    for p in o.data.polygons: p.use_smooth = len(p.vertices) == 4
    o.location = (a+b)/2; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    parts = [o]
    if caps: parts += [ball(a, r, r, r, m), ball(b, r, r, r, m)]
    return parts

def torus(c, R, r, axis, m):
    bpy.ops.mesh.primitive_torus_add(major_radius=R/50, minor_radius=r/50, major_segments=64, minor_segments=16)
    o = bpy.context.object; o.location = c; o.rotation_euler = Vector(axis).to_track_quat('Z', 'Y').to_euler(); return finish(o, m)

def card(bl, br, tr, tl, tex, emit=0.0, rough=.3, name="card"):
    me = bpy.data.meshes.new(name); me.from_pydata([bl, br, tr, tl], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new()
    for i, c in enumerate([(0,0), (1,0), (1,1), (0,1)]): uv.data[i].uv = c
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    m = mat(name, "#ffffff", rough, tex=tex, etex=emit > 0, estr=emit)
    if emit > 0: m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0,0,0,1)
    return finish(o, m, smooth=False)
def card_x(x, y0, y1, z0, z1, tex, **kw): return card(V(x,y1,z0), V(x,y0,z0), V(x,y0,z1), V(x,y1,z1), tex, **kw)   # faces +x
def card_y(y, x0, x1, z0, z1, tex, **kw): return card(V(x0,y,z0), V(x1,y,z0), V(x1,y,z1), V(x0,y,z1), tex, **kw)   # faces +y

# ---------- painted surfaces ----------
def font(sz, w="Regular"):
    try: return ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-%s.otf" % w, sz)
    except Exception: return ImageFont.load_default()
def save(im, n): p = os.path.join(TEX, n + ".png"); im.save(p); return p
def t_white():
    im = Image.new("RGB", (1300, 800), "#f4f5f6"); d = ImageDraw.Draw(im); ink = "#5b6472"
    d.text((60, 40), "Study flow", font=font(44, "SemiBold"), fill=ink)
    def bx(x,y,w,h,lines=2):
        d.rounded_rectangle([x,y,x+w,y+h], 8, outline=ink, width=5)
        for i in range(lines): d.line([x+22, y+30+i*30, x+w-22-i*25, y+30+i*30], fill="#8b94a3", width=5)
    bx(70,170,230,130); bx(430,130,230,200,4); bx(790,120,200,250,5); bx(1050,120,190,250,5); bx(90,520,230,140,3); bx(790,500,430,210,4)
    for c in [(530,90,45),(380,560,60),(545,610,80)]: d.ellipse([c[0]-c[2],c[1]-c[2],c[0]+c[2],c[1]+c[2]], outline=ink, width=5)
    for a in [(300,235,430,235),(660,230,790,230),(540,330,540,530),(185,300,185,520),(320,590,320,590),(625,610,790,610),(990,240,1050,240),(440,560,545,530)]:
        d.line(a, fill=ink, width=5); d.ellipse([a[2]-9,a[3]-9,a[2]+9,a[3]+9], fill=ink)
    return save(im, "white")
def t_board():
    im = Image.new("RGB", (1500, 940), "#eef0f3"); d = ImageDraw.Draw(im)
    d.text((40, 26), "Design Board", font=font(36, "SemiBold"), fill="#374151")
    for x0 in (40, 330):
        d.rectangle([x0, 100, x0+260, 890], fill="#fbfbfc", outline="#cfd4dc", width=3)
        for i in range(5):
            y = 130+i*150; d.rectangle([x0+30, y, x0+150, y+55], outline="#64748b", width=4); d.rectangle([x0+160, y+70, x0+235, y+110], outline="#64748b", width=4)
            d.line([x0+90, y+55, x0+90, y+90, x0+160, y+90], fill="#94a3b8", width=3)
    for i, c in enumerate(["#5eead4", "#a78bfa", "#6366f1"]): d.rectangle([630+i*105, 730, 720+i*105, 830], fill=c)
    random.seed(3)
    for r in range(3):
        for c in range(3):
            x, y = 640+c*280, 100+r*200; d.rectangle([x, y, x+260, y+180], fill=random.choice(["#1f2937", "#d6d3cd", "#e7e5e4", "#374151", "#cbbfae"]))
            for k in range(4): d.rectangle([x+20, y+25+k*34, x+random.randint(90, 230), y+37+k*34], fill=random.choice(["#f9fafb", "#9ca3af", "#8b7355"]))
    return save(im, "board")
def t_kanban():
    im = Image.new("RGB", (1400, 980), "#f7f8fa"); d = ImageDraw.Draw(im); random.seed(5)
    for i, t in enumerate(["Backlog", "In Progress", "Review", "Done"]):
        x = 30+i*345; d.text((x+10, 30), t, font=font(46, "SemiBold"), fill="#374151"); d.line([x-14, 20, x-14, 960], fill="#d1d5db", width=4)
        for r in range(4 - (i % 2)):
            y = 120+r*205; c = random.choice(["#fde9b0", "#cfe0fb", "#f6d3e4", "#d4efdb", "#e7defa", "#ffffff"])
            d.rounded_rectangle([x, y, x+300, y+180], 10, fill=c, outline="#d1d5db", width=2)
            for k in range(3): d.rectangle([x+25, y+35+k*40, x+random.randint(130, 270), y+49+k*40], fill="#6b7280")
    return save(im, "kanban")
def t_code(n, seed):
    im = Image.new("RGB", (900, 620), "#10151d"); d = ImageDraw.Draw(im); random.seed(seed)
    d.rectangle([0, 0, 900, 40], fill="#1c232e"); d.rectangle([0, 40, 150, 620], fill="#151b24")
    for k in range(14): d.rectangle([20, 70+k*36, random.randint(70, 130), 80+k*36], fill="#3b4656")
    y = 70
    while y < 600:
        x = 180 + random.choice([0, 30, 60, 90])
        for _ in range(random.randint(1, 4)):
            w = random.randint(40, 170)
            if x+w > 880: break
            d.rectangle([x, y, x+w, y+9], fill=random.choice(["#5fd0a5", "#6aa6f8", "#d7dbe3", "#e9b866", "#7b8698", "#c792ea"])); x += w+16
        y += 27
    return save(im, n)
def t_keys():
    im = Image.new("RGB", (720, 240), "#e9eaec"); d = ImageDraw.Draw(im)
    for r in range(5):
        x = 14
        while x < 690:
            w = 44 if not (r == 4 and 180 < x < 240) else 260
            d.rounded_rectangle([x, 12+r*45, min(706, x+w-6), 50+r*45], 7, fill="#fdfdfd", outline="#b9bdc4", width=3); x += w
    return save(im, "keys")

# ---------- room ----------
box(0, 0, -16, 450, 380, 16, M["floor"], 2.5, "floor")
box(-14, -14, -16, 14, 394, 74, M["wall"], 1.6); box(0, -14, -16, 450, 14, 140, M["wall"], 1.6)
box(450, -14, -16, 10, 24, 140, M["wall"], 1.2)

# design board
box(24, 0, 22, 156, 5, 96, M["black"], 1.2); card_y(5.4, 28, 176, 26, 114, t_board(), emit=.62)
# skills library
box(192, 0, 0, 86, 4, 100, M["shelf"], .6)
for x in (192, 274): box(x, 0, 0, 4, 30, 100, M["shelf"], .6)
for z in (0, 32, 64, 96): box(192, 0, z, 86, 30, 4, M["shelf"], .6)
bm_ = [mat("bind%d" % i, c, .45) for i, c in enumerate(["#f1f1ee", "#d9dadd", "#2f3237", "#e7e3da", "#b9bec6"])]
for z in (4, 36, 68):
    x = 197.0
    while x < 267:
        w = random.uniform(5.5, 8.2); h = random.uniform(21, 26.5); m = random.choice(bm_)
        box(x, 6, z, w-1, 21, h, m, .5); box(x+1.2, 27, z+h*.55, w-3.4, .6, 6, M["dark"] if m != bm_[2] else M["white"], 0); x += w
# kanban wall
for x in (288, 436): rod(V(x, 8, 0), V(x, 8, 122), 2.2, M["chrome"]); box(x-5, 2, 0, 10, 12, 2.5, M["steel"], .8)
box(292, 5.5, 14, 140, 3, 100, M["white"], .8); card_y(8.8, 294, 430, 16, 112, t_kanban(), rough=.18)

# vault
box(14, 74, 0, 76, 86, 6, M["dark"], 1)
box(12, 72, 4, 80, 90, 112, M["steel"], 5, "vault")
box(91, 82, 12, 4.5, 70, 96, M["steel"], 2.2)
box(95.2, 88, 18, 1.2, 58, 84, M["steel2"], .6)
for z in (28, 82): rod(V(97, 150, z), V(97, 150, z+16), 3.4, M["chrome"]); box(92, 140, z+3, 5, 13, 10, M["steel2"], 1.2)
C = V(100, 112, 62)
rod(V(95, 112, 62), V(98.5, 112, 62), 22, M["steel2"], caps=False)
torus(C, 18, 2.6, (1, 0, 0), M["chrome"])
for k in range(6):
    a = k*math.pi/3 + .3; rod(C, V(100, 112+18*math.cos(a), 62+18*math.sin(a)), 1.5, M["chrome"], caps=False)
rod(V(97, 112, 62), V(105, 112, 62), 6.5, M["chrome"], caps=False); ball(V(105.2, 112, 62), 2, 4.5, 4.5, M["steel"])
rod(V(95, 112, 93), V(100, 112, 93), 4.2, M["dark"], caps=False); rod(V(100, 112, 93), V(101, 112, 93), 1.4, M["chrome"], caps=False)
for y in (90, 146):
    for z in (20, 100): ball(V(96.6, y, z), 1.2, 1.8, 1.8, M["chrome"])

# standing whiteboard
box(32, 206, 28, 4, 140, 84, M["white"], .8); card_x(36.4, 210, 342, 31, 109, t_white(), rough=.22)
for y in (203, 349):
    rod(V(34, y, 10), V(34, y, 117), 2.8, M["chrome"]); rod(V(16, y, 9), V(54, y, 9), 2.6, M["steel"])
    for x in (18, 52): torus(V(x, y, 4.2), 3, 1.7, (0, 1, 0), M["rubber"]); rod(V(x, y, 4), V(x, y, 9), 1.2, M["steel"])
    box(29.5, y-4, 108, 9, 8, 10, M["steel"], 1.6)
rod(V(34, 203, 112), V(34, 349, 112), 2.2, M["chrome"]); rod(V(34, 203, 27), V(34, 349, 27), 2.2, M["chrome"])
box(36, 235, 27, 6, 80, 2, M["steel2"], .5); rod(V(39, 250, 30.4), V(39, 266, 30.4), 1.3, M["black"]); rod(V(39, 276, 30.4), V(39, 290, 30.4), 1.3, mat("mk", "#2563eb", .4))

# desk
box(150, 196, 40, 158, 80, 6.5, M["wood"], 1.2, "top")
box(266, 200, 0, 38, 72, 40, M["wood"], 1.0)
for z in (4, 16, 28):
    box(268, 272, z+.6, 34, 1.6, 10.8, M["wood"], .5); rod(V(279, 275.5, z+7), V(291, 275.5, z+7), .9, M["chrome"])
for y in (201, 266): box(156, y, 0, 6, 6, 40, M["dark"], .8)
box(158, 204, 6, 3, 66, 4, M["dark"], .5)
for x, n in ((164, 11), (228, 23)):
    box(x+22, 205, 46.5, 18, 15, 1.6, M["steel2"], .6); box(x+28, 207, 47, 6, 4, 14, M["dark"], .8)
    box(x, 211, 58, 62, 4, 42, M["black"], 1.2); card_y(215.3, x+2, x+60, 60.5, 98, t_code("code%d" % n, n), emit=.85)
box(188, 240, 46.5, 56, 22, 2.2, M["steel2"], .7); card(V(189,261,48.9), V(243,261,48.9), V(243,241,48.9), V(189,241,48.9), t_keys(), rough=.4)
ball(V(255, 252, 48.2), 3.6, 5.2, 2.2, M["white"])
rod(V(269, 252, 46.5), V(269, 252, 58), 5.2, M["pot"], caps=False); rod(V(269, 252, 57.2), V(269, 252, 58.2), 4.3, mat("coffee", "#3b2314", .2), caps=False)
torus(V(275, 252, 52.5), 3.6, 1.1, (0, 1, 0), M["pot"])
rod(V(293, 224, 46.5), V(293, 224, 57), 6.4, M["pot"], caps=False)
random.seed(11)
for i in range(60):
    a = random.uniform(0, 6.28); r = random.uniform(0, 7); z = random.uniform(58, 71)
    ball(V(293+r*math.cos(a), 224+r*math.sin(a), z), 3.4, 1.6, .7, M["leaf"], rot=(random.uniform(-.9,.9), random.uniform(-.9,.9), a))

# chair (seat top at z 29)
for k in range(5):
    a = k*2*math.pi/5 + .5; e = V(204+21*math.cos(a), 312+21*math.sin(a), 5)
    rod(V(204, 312, 8), e, 2, M["chair"]); ball(e - Vector((0,0,.05)), 2.8, 2.8, 2.8, M["rubber"])
rod(V(204, 312, 8), V(204, 312, 24), 3, M["chrome"])
box(185, 293, 22, 38, 37, 8, M["chair"], 3.8)
box(187, 327, 29, 34, 6.5, 33, M["chair"], 3.1)
for x in (183, 221): rod(V(x, 300, 38), V(x, 326, 38), 2.2, M["chair"]); rod(V(x, 318, 26), V(x, 318, 38), 1.6, M["chrome"])

# security gates
arrow = Image.new("RGB", (200, 320), "#0b0d10"); d = ImageDraw.Draw(arrow); d.polygon([(100,50),(165,140),(122,140),(122,265),(78,265),(78,140),(35,140)], fill="#37e08a"); arrow = save(arrow, "arrow")
for y in (146, 262):
    box(344, y, 0, 26, 30, 86, M["steel2"], 4.5); box(343, y-1, 0, 28, 32, 4, M["dark"], 1)
    box(369.4, y+7, 46, 1.4, 16, 28, M["black"], .6); card_x(371.1, y+9, y+21, 49, 71, arrow, emit=1.6)
    box(346, y+2, 85.4, 22, 26, 2, M["chrome"], .8)
box(356, 177, 12, 1.4, 84, 52, M["glass"], .3, "glass")
for z in (11, 64): rod(V(356.7, 176, z), V(356.7, 262, z), 1.1, M["chrome"])
for y in (200, 238): rod(V(356.7, y, 11), V(356.7, y, 64), .6, M["chrome"], caps=False)

# ---------- robots ----------
PAINT = dict(blue="#1f5fd6", green="#3f9a55", orange="#d9772b", purple="#6b35c9", red="#c8332b", yellow="#e0ab25")
def robot(name, pos, yaw, pose):
    before = set(S.collection.objects)
    P = noisy(mat("paint_"+name, PAINT[name], .32, .3, .4), 40, .03, .01)
    J = mat("joint_"+name, PAINT[name], .4, .7)
    def L(x, y, z): return Vector((x/50, y/50, z/50))      # local: +x is the way it faces
    sit = pose == "sit"
    if sit:
        for s in (-1, 1):
            rod(L(0, s*6, 36), L(17, s*7, 35), 4.6, P); rod(L(17, s*7, 35), L(19, s*7, 19), 4.2, P); ball(L(22, s*7, 16), 8, 5, 4, J)
    else:
        for s in (-1, 1):
            rod(L(0, s*6.5, 22), L(0, s*7, 8), 4.8, P); ball(L(0, s*7, 15), 5.4, 5.4, 3, J); ball(L(2.5, s*7.5, 3.6), 8.5, 6, 3.9, P)
    base = 14 if sit else 0
    ball(L(0, 0, 25+base), 10, 12, 7, J); ball(L(0, 0, 38+base), 12.5, 15, 17, P)
    ball(L(11.4, 0, 41+base), 1.6, 5, 5, M["chrome"]); ball(L(12.4, 0, 41+base), 1.3, 2.8, 2.8, M["eye"])
    rod(L(0, 0, 52+base), L(0, 0, 57+base), 4.2, M["dark"])
    hz = 70+base
    ball(L(0, 0, hz), 15.5, 17.5, 15.5, P)
    ball(L(6.6, 0, hz-.5), 10.6, 13.6, 10.4, M["black"])
    for s in (-1, 1):
        ball(L(16.6, s*5, hz+.3), 1.1, 2.7, 3.2, M["eye"])
        rod(L(0, s*16, hz), L(0, s*19.5, hz), 5.6, J, caps=False); ball(L(0, s*19.6, hz), 1.6, 3.8, 3.8, P)
    arms = {"sit":   [((12,38+base-4),(27,10,46)), ((12,38+base-4),(27,-10,46))],
            "wave":  [((0,22,32),(4,21,20)),  ((6,-24,45),(13,-29,60))],
            "point": [((6,24,45),(15,28,56)), ((0,-22,32),(4,-21,20))],
            "stand": [((0,22,33),(5,21,21)),  ((0,-22,33),(5,-21,21))]}[pose]
    for s, a in zip((1, -1), arms):
        sh = L(0, s*14.5, 46+base)
        if sit: el = L(8, s*20, 34+base); hand = L(*a[1])
        else: el = L(*a[0]); hand = L(*a[1])
        ball(sh, 5.4, 5.4, 5.4, J); rod(sh, el, 3.5, P); ball(el, 4.2, 4.2, 4.2, J); rod(el, hand, 3.2, P); ball(hand, 4.6, 4.6, 4.6, P)
    parts = [o for o in S.collection.objects if o not in before]
    root = bpy.data.objects.new("root_"+name, None); S.collection.objects.link(root); root.location = V(*pos); root.rotation_euler = (0, 0, math.radians(yaw)); root.scale = (.93, .93, .93)
    for o in parts: o.parent = root
    return root, parts

ROBOTS = {   # name: position, heading in degrees (-45 faces the viewer), pose, can something stand in front of it
 "blue":   ((204, 313, -4), 90, "sit", True),
 "green":  ((278, 140, 0), -75, "wave", False),
 "orange": ((135, 62, 0), -20, "point", True),
 "purple": ((397, 78, 0), 15, "point", False),
 "red":    ((338, 318, 0), -60, "stand", False),
 "yellow": ((86, 292, 0), -108, "point", True)}
R = {n: robot(n, p, yaw, pose) for n, (p, yaw, pose, _) in ROBOTS.items()}

# ---------- camera and light ----------
EL = math.radians(34); tgt = V(210, 180, 30)
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; co = bpy.data.objects.new("c", cam); S.collection.objects.link(co); S.camera = co
d = Vector((math.cos(EL)*.7071, -math.cos(EL)*.7071, math.sin(EL)))
co.location = tgt + d*40; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
bpy.context.view_layer.update()
inv = co.matrix_world.inverted()
corners = [V(x, y, z) for x in (-14, 460) for y in (-14, 380) for z in (-16, 124)]
pts = [inv @ c for c in corners]
x0, x1 = min(p.x for p in pts), max(p.x for p in pts); y0, y1 = min(p.y for p in pts), max(p.y for p in pts)
pad = .15; w, h = (x1-x0)+2*pad, (y1-y0)+2*pad
co.location = co.location + co.matrix_world.to_3x3() @ Vector(((x0+x1)/2, (y0+y1)/2, 0))
W = 1100 if PREVIEW else 2000; H = round(W*h/w)
cam.ortho_scale = max(w, h); S.render.resolution_x = W; S.render.resolution_y = H
bpy.context.view_layer.update()

wd = bpy.data.worlds.new("w"); S.world = wd; wd.use_nodes = True
bg = wd.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.78, .80, .85, 1); bg.inputs["Strength"].default_value = .62
def area(p, energy, size, color=(1,1,1)):
    l = bpy.data.lights.new("a", "AREA"); l.energy = energy; l.size = size; l.color = color; o = bpy.data.objects.new("a", l); S.collection.objects.link(o)
    o.location = p; o.rotation_euler = (tgt-p).to_track_quat('-Z', 'Y').to_euler()
area(V(380, 520, 520), 520, 5.0, (1, .98, .95)); area(V(620, 40, 300), 190, 4, (.9, .94, 1)); area(V(40, 420, 260), 70, 3); area(V(220, 160, 420), 120, 6)

S.render.engine = "CYCLES"; S.cycles.device = "CPU"
S.cycles.samples = 24 if PREVIEW else 56; S.cycles.use_denoising = True; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02
S.cycles.max_bounces = 6; S.render.film_transparent = True
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .38
S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_mode = "RGBA"

def px(p):
    c = world_to_camera_view(S, co, p); return (round(c.x*W, 1), round((1-c.y)*H, 1))
def render(path):
    S.render.filepath = path; bpy.ops.render.render(write_still=True)
def webp(src, dst): Image.open(src).save(dst, "WEBP", quality=90, method=6)

robot_objs = {o for _, parts in R.values() for o in parts}
for o in robot_objs: o.hide_render = True
render("/tmp/sams_bg.png"); webp("/tmp/sams_bg.png", os.path.join(OUT, "room.webp"))
layout = {"w": W, "h": H, "robots": {}, "points": {}}
anchors = {"ideas": (34, 332, 116), "vault": (92, 112, 100), "board": (150, 4, 122), "library": (250, 20, 106), "kanban": (396, 8, 116), "desk": (262, 300, -6), "gate": (370, 232, 50)}
layout["points"] = {k: px(V(*v)) for k, v in anchors.items()}
if not ONLYBG:
    others = [o for o in S.collection.objects if o.type == "MESH" and o not in robot_objs]
    for n, (pos, yaw, pose, occluded) in ROBOTS.items():
        for o in robot_objs: o.hide_render = True
        parts = R[n][1]
        for o in parts: o.hide_render = False
        for o in others:
            o.is_holdout = occluded; o.visible_camera = occluded
        bpy.context.view_layer.update()
        qs = [px(o.matrix_world @ Vector(c)) for o in parts for c in o.bound_box]
        l = max(0, math.floor(min(q[0] for q in qs))-6); r = min(W, math.ceil(max(q[0] for q in qs))+6)
        t = max(0, math.floor(min(q[1] for q in qs))-6); b = min(H, math.ceil(max(q[1] for q in qs))+6)
        S.render.use_border = True; S.render.use_crop_to_border = True
        S.render.border_min_x = l/W; S.render.border_max_x = r/W; S.render.border_min_y = 1-b/H; S.render.border_max_y = 1-t/H
        render("/tmp/sams_%s.png" % n)
        im = Image.open("/tmp/sams_%s.png" % n); im.save(os.path.join(OUT, n+".webp"), "WEBP", quality=92, method=6)
        z = pos[2] if pose != "sit" else 0
        layout["robots"][n] = {"x": l, "y": t, "w": im.width, "h": im.height, "foot": px(V(pos[0], pos[1], 0)), "head": px(V(pos[0], pos[1], 90 if pose != "sit" else 98)), "grounded": pose != "sit"}
open(os.path.join(OUT, "layout.js"), "w").write("window.SAMS_LAYOUT=" + json.dumps(layout) + ";\n")
print("done", W, H)
