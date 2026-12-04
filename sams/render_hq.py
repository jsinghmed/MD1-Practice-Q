"""Renders the Project HQ floor in real 3D (Blender's Cycles), in the same style as the SAMS office.
Usage: python sams/render_hq.py OUT_DIR [--preview]
Writes OUT_DIR/hq.webp and OUT_DIR/hq-layout.js (where each office, the task board and the update screen are on the picture).
Reuses the materials, shapes and robots of sams/render.py so both rooms look alike."""
import os, sys, math, random, json
HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, "render.py"), encoding="utf-8").read()
exec(SRC[:SRC.index("# ---------- room ----------")])                                  # materials, shapes, textures
exec(SRC[SRC.index("PAINT = dict("):SRC.index("ROBOTS = {")])                            # robot builder
PAINT.update(teal="#11806f")

# one office per project desk in hq.json, in the same order
OFFICES = [("qbank", "JJ QBank", "Lecture questions", "#2563eb", "blue", "point"),
           ("sams", "SAMS site", "Site office", "#7c3aed", "purple", "stand"),
           ("usmle", "USMLE questions", "USMLE bank", "#0f766e", "teal", "wave"),
           ("sehajleen", "Sehajleen Step", "Mehlman search", "#ea8a1a", "orange", "point")]
FW, FD = 820, 350                      # floor width (x) and depth (y)
OW, OD, GH = 150, 140, 104             # office width, depth, glass height

# ---------- painted surfaces ----------
def t_sign(name, sub, col):
    im = Image.new("RGB", (900, 420), col); d = ImageDraw.Draw(im)
    d.rectangle([0, 330, 900, 420], fill="#ffffff")
    d.text((50, 70), name, font=font(96 if len(name) < 12 else 80, "Bold"), fill="#ffffff")
    d.text((50, 200), sub, font=font(52, "Medium"), fill="#ffffff")
    d.text((50, 348), "PROJECT HQ", font=font(44, "SemiBold"), fill=col)
    return save(im, "sign_" + name.replace(" ", ""))
def t_taskboard():
    im = Image.new("RGB", (1500, 900), "#f7f8fa"); d = ImageDraw.Draw(im); random.seed(9)
    d.text((40, 24), "Task Board", font=font(64, "Bold"), fill="#111827")
    cols = [("To do", "#dbeafe"), ("Waiting for you", "#fef3c7"), ("Done", "#dcfce7")]
    for i, (t, c) in enumerate(cols):
        x = 40+i*480; d.text((x+10, 130), t, font=font(48, "SemiBold"), fill="#374151")
        for r in range(4 - i % 2):
            y = 210+r*165; stripe = random.choice([o[3] for o in OFFICES])
            d.rounded_rectangle([x, y, x+440, y+140], 12, fill=c, outline="#d1d5db", width=2); d.rectangle([x, y+8, x+12, y+132], fill=stripe)
            for k in range(3): d.rectangle([x+40, y+30+k*34, x+random.randint(200, 400), y+44+k*34], fill="#6b7280")
    return save(im, "taskboard")
def t_updates():
    im = Image.new("RGB", (1300, 760), "#0f172a"); d = ImageDraw.Draw(im); random.seed(4)
    d.rectangle([0, 0, 1300, 110], fill="#1e293b"); d.text((40, 22), "Update log", font=font(60, "Bold"), fill="#f8fafc")
    for k in range(8):
        y = 150+k*76; d.ellipse([44, y+6, 72, y+34], fill="#22c55e" if k % 3 == 0 else "#94a3b8")
        d.rectangle([100, y+10, 100+random.randint(500, 1050), y+30], fill="#cbd5e1")
    return save(im, "updates")
def t_logo():
    im = Image.new("RGB", (1200, 300), "#111827"); d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, 70, 240, 230], 80, outline="#3b82f6", width=26); d.ellipse([95, 120, 155, 180], fill="#3b82f6"); d.ellipse([160, 120, 220, 180], fill="#3b82f6")
    d.text((290, 60), "JJ QBANK", font=font(120, "Bold"), fill="#ffffff"); d.text((296, 196), "HEADQUARTERS", font=font(52, "Medium"), fill="#93c5fd")
    return save(im, "logo")
def t_screen(col, seed):
    im = Image.new("RGB", (900, 560), "#0f172a"); d = ImageDraw.Draw(im); random.seed(seed)
    d.rectangle([0, 0, 900, 60], fill=col)
    for k in range(9): d.rectangle([40, 100+k*48, 40+random.randint(250, 800), 118+k*48], fill=random.choice(["#cbd5e1", "#64748b", col]))
    return save(im, "screen%d" % seed)

# ---------- building ----------
box(0, 0, -16, FW, FD, 16, M["floor"], 2.5, "floor")
box(-14, -14, -16, 14, FD+14, 150, M["wall"], 1.6); box(0, -14, -16, FW, 14, 150, M["wall"], 1.6)
WOOD2 = noisy(mat("wood2", "#8a6040", .4, 0, .15), 3.2, .1, .1, (1.0, 9, 9), "#5a3a24", "#9c7250")
FROST = mat("frost", "#eef4f7", .25, 0, 0, alpha=.55)
ROOMS = {}
for i, (key, name, sub, col, paint, pose) in enumerate(OFFICES):
    x0 = 14 + i*(OW+8); x1 = x0+OW
    c = [int(col[k:k+2], 16) for k in (1, 3, 5)]; soft = "#%02x%02x%02x" % tuple(int(v*.45 + 255*.55) for v in c)
    tint = mat("carpet_"+key, soft, .9); box(x0+4, 4, 0, OW-8, OD-8, .8, mat("rug_"+key, "#f3f4f6", .9), .4)
    box(x0+8, 8, .8, OW-16, OD-16, .6, tint, .3)                                             # coloured carpet
    box(x0+18, 0, 84, OW-36, 3, 58, M["white"], .8); card_y(3.4, x0+22, x1-22, 87, 139, t_sign(name, sub, col), emit=.35)
    # glass partitions and front with a door gap
    if i > 0: box(x0-7, 0, 0, 3, OD, GH, FROST, .3, "part")
    box(x0, OD-1.5, 0, OW-50, 2, GH, M["glass"], .3, "glass")
    box(x1-12, OD-1.5, 0, 12, 2, GH, M["glass"], .3, "glass")
    rod(V(x0, OD, GH), V(x1, OD, GH), 1.4, M["chrome"]); rod(V(x0, OD, 0), V(x1, OD, 0), 1.2, M["chrome"], caps=False)
    for x in (x0, x0+OW-50, x1-12, x1): rod(V(x, OD, 0), V(x, OD, GH), 1.2, M["chrome"])
    # desk, monitor facing the robot, chair-free standing desk
    box(x0+24, 10, 40, 102, 34, 5, WOOD2, 1.0, "top")
    for x in (x0+28, x0+118): box(x, 14, 0, 4, 26, 40, M["dark"], .6)
    box(x0+50, 16, 45, 46, 3, 30, M["black"], 1.0); card_y(19.4, x0+52, x0+94, 47, 73, t_screen(col, i), emit=.8)
    box(x0+70, 13, 45, 6, 6, 8, M["steel2"], .5)
    rod(V(x0+110, 30, 45), V(x0+110, 30, 54), 4.2, M["pot"], caps=False)
    # plant in the front corner
    rod(V(x0+18, OD-18, 0), V(x0+18, OD-18, 16), 8, M["pot"], caps=False)
    random.seed(20+i)
    for k in range(40):
        a = random.uniform(0, 6.28); r = random.uniform(0, 9); z = random.uniform(16, 34)
        ball(V(x0+18+r*math.cos(a), OD-18+r*math.sin(a), z), 4, 1.8, .8, M["leaf"], rot=(random.uniform(-.9,.9), random.uniform(-.9,.9), a))
    ROOMS[key] = dict(x0=x0, x1=x1, robot=paint, pose=pose)

# task board on the left wall
box(0, 160, 18, 5, 176, 112, M["white"], .8); card_x(5.4, 164, 332, 22, 126, t_taskboard(), rough=.2)
rod(V(8, 164, 20), V(8, 332, 20), 1.2, M["chrome"])
# boardroom table and chairs
box(180, 196, 0, 250, 120, .8, mat("rug", "#dfe3ea", .95), .4)
box(220, 229, 38, 170, 54, 5, WOOD2, 1.6, "table")
for x in (242, 360): box(x, 243, 0, 8, 26, 38, M["dark"], .8)
def chair(x, y, facing):
    rod(V(x, y, 0), V(x, y, 20), 2.6, M["chrome"]); box(x-12, y-12, 20, 24, 24, 6, M["chair"], 3)
    if facing == "s": box(x-12, y-15, 26, 24, 5, 26, M["chair"], 2.4)
    else: box(x-12, y+10, 26, 24, 5, 26, M["chair"], 2.4)
for x in (250, 305, 360): chair(x, 215, "s"); chair(x, 299, "n")
# reception with logo and the update screen
RX = 14 + 4*(OW+8) + 10
box(RX, 0, 30, FW-RX-14, 4, 100, M["black"], 1.2); card_y(4.4, RX+4, FW-18, 34, 126, t_updates(), emit=.9)
box(RX+20, 120, 0, 130, 34, 44, M["white"], 2.2, "reception"); box(RX+16, 116, 44, 138, 42, 4, WOOD2, 1.0)
card_y(154.4, RX+28, RX+142, 10, 38, t_logo(), emit=.5)
for x in (RX+4, FW-26):
    rod(V(x+8, 196, 0), V(x+8, 196, 18), 9, M["pot"], caps=False); random.seed(int(x))
    for k in range(50):
        a = random.uniform(0, 6.28); r = random.uniform(0, 11); z = random.uniform(18, 44)
        ball(V(x+8+r*math.cos(a), 196+r*math.sin(a), z), 4.2, 1.8, .8, M["leaf"], rot=(random.uniform(-.9,.9), random.uniform(-.9,.9), a))

# robots: one per office, standing behind the desk and facing the room
for key, r in ROOMS.items():
    robot(r["robot"], ((r["x0"]+r["x1"])/2+8, 84, 0), -62, r["pose"])

# ---------- camera and light (as in render.py) ----------
EL = math.radians(34); tgt = V(FW/2, FD/2, 30)
cam = bpy.data.cameras.new("c"); cam.type = "ORTHO"; co = bpy.data.objects.new("c", cam); S.collection.objects.link(co); S.camera = co
d = Vector((math.cos(EL)*.7071, -math.cos(EL)*.7071, math.sin(EL)))
co.location = tgt + d*60; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler()
bpy.context.view_layer.update()
inv = co.matrix_world.inverted()
pts = [inv @ V(x, y, z) for x in (-14, FW) for y in (-14, FD) for z in (-16, 134)]
x0, x1 = min(p.x for p in pts), max(p.x for p in pts); y0, y1 = min(p.y for p in pts), max(p.y for p in pts)
pad = .15; w, h = (x1-x0)+2*pad, (y1-y0)+2*pad
co.location = co.location + co.matrix_world.to_3x3() @ Vector(((x0+x1)/2, (y0+y1)/2, 0))
W = 1100 if PREVIEW else 2200; H = round(W*h/w)
cam.ortho_scale = max(w, h); S.render.resolution_x = W; S.render.resolution_y = H
bpy.context.view_layer.update()
wd = bpy.data.worlds.new("w"); S.world = wd; wd.use_nodes = True
bg = wd.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.78, .80, .85, 1); bg.inputs["Strength"].default_value = .62
def area(p, energy, size, color=(1,1,1)):
    l = bpy.data.lights.new("a", "AREA"); l.energy = energy; l.size = size; l.color = color; o = bpy.data.objects.new("a", l); S.collection.objects.link(o)
    o.location = p; o.rotation_euler = (tgt-p).to_track_quat('-Z', 'Y').to_euler()
area(V(600, 640, 560), 900, 7.0, (1, .98, .95)); area(V(980, 60, 320), 300, 5, (.9, .94, 1)); area(V(60, 520, 280), 110, 4)
for key, r in ROOMS.items(): area(V((r["x0"]+r["x1"])/2, 70, 230), 70, 2.5)
S.render.engine = "CYCLES"; S.cycles.device = "CPU"
S.cycles.samples = 20 if PREVIEW else 64; S.cycles.use_denoising = True; S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = .02
S.cycles.max_bounces = 6; S.render.film_transparent = True
S.view_settings.view_transform = "AgX"; S.view_settings.look = "AgX - Medium High Contrast"; S.view_settings.exposure = .38
S.render.image_settings.file_format = "PNG"; S.render.image_settings.color_mode = "RGBA"
def px(p):
    c = world_to_camera_view(S, co, p); return [round(c.x*W, 1), round((1-c.y)*H, 1)]
def hull(points):
    pts = sorted(map(tuple, points))
    def half(seq):
        out = []
        for p in seq:
            while len(out) > 1 and (out[-1][0]-out[-2][0])*(p[1]-out[-2][1]) - (out[-1][1]-out[-2][1])*(p[0]-out[-2][0]) <= 0: out.pop()
            out.append(p)
        return out[:-1]
    return half(pts) + half(pts[::-1])
def zone(xa, xb, ya, yb, za, zb):
    return " ".join("%g,%g" % p for p in hull([px(V(x, y, z)) for x in (xa, xb) for y in (ya, yb) for z in (za, zb)]))
S.render.filepath = "/tmp/hq.png"; bpy.ops.render.render(write_still=True)
Image.open("/tmp/hq.png").save(os.path.join(OUT, "hq.webp"), "WEBP", quality=88, method=6)
layout = {"w": W, "h": H, "offices": {}, "spots": {}}
for key, r in ROOMS.items():
    layout["offices"][key] = {"hot": zone(r["x0"], r["x1"], 0, OD, 0, GH), "label": px(V((r["x0"]+r["x1"])/2, -14, 150)), "head": px(V((r["x0"]+r["x1"])/2+8, 84, 100))}
layout["spots"] = {"board": {"hot": zone(0, 8, 160, 336, 18, 130), "label": px(V(6, 248, 140))},
                   "updates": {"hot": zone(RX, FW-14, 0, 6, 30, 130), "label": px(V((RX+FW)/2, 4, 140))},
                   "table": {"hot": zone(220, 390, 200, 315, 0, 50), "label": px(V(305, 320, 60))}}
open(os.path.join(OUT, "hq-layout.js"), "w").write("window.HQ_LAYOUT=" + json.dumps(layout) + ";\n")
print("done", W, H)
