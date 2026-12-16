#!/usr/bin/env python3
"""JJ QBank automatic checks. Reads the site; never changes it.

  python tests/check.py                 run every check
  python tests/check.py progress        run one group
  python tests/check.py --accept        record today's questions as the new baseline
                                        (only after the owner has approved the changes)

Existing problems are listed in tests/baseline.json and only warn. New ones fail.
"""
import sys, os, re, json, glob, html, hashlib, threading, functools, subprocess, http.server, socketserver

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(ROOT, "tests", "baseline.json")
GROUPS = ["syntax", "questions", "progress", "figures", "pages", "student"]
HOOK = "const byId = Object.fromEntries(Q.map(q=>[q.id,q]));"
CDNS = ("cdnjs.cloudflare.com", "cdn.jsdelivr.net", "unpkg.com")
PAGES_SKIP = {"index (1).html", "index (2).html", "auth-test.html"}

def norm(s):
    s = re.sub(r"<img[^>]*>", " ", str(s))
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", s)).split())
def h(*parts): return hashlib.sha1("\x1f".join(parts).encode()).hexdigest()[:12]

def serve():
    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    class Quiet(socketserver.ThreadingTCPServer):
        def handle_error(self, *a): pass        # a closed tab mid-download is not a problem
    s = Quiet(("127.0.0.1", 0), functools.partial(H, directory=ROOT))
    s.daemon_threads = True
    threading.Thread(target=s.serve_forever, daemon=True).start()
    return "http://127.0.0.1:%d/" % s.server_address[1]

def open_page(browser, base, name, hook=False):
    """Open a page with sign-in switched off and the outside internet blocked."""
    pg = browser.new_page(); errors, missing = [], []
    pg.cdn_failed = False
    def failed(r):
        if any(c in r.url for c in CDNS): pg.cdn_failed = True
    pg.on("pageerror", lambda e: errors.append(str(e).split("\n")[0][:160]))
    pg.on("requestfailed", failed)
    pg.on("response", lambda r: r.status >= 400 and missing.append(r.url.replace(base, "").split("?")[0]))
    def route(r):
        u = r.request.url
        if any(c in u for c in CDNS): return r.continue_()
        if not u.startswith(base): return r.abort()
        if "firebase-config.js" in u: return r.fulfill(body="window.JJ_FIREBASE=null;window.JJ_ADMINS=[];", content_type="text/javascript")
        if hook and u.split("?")[0] == base + "index.html":
            src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
            if src.count(HOOK) != 1: raise SystemExit("FAIL test hook line not found in index.html; update HOOK in tests/check.py")
            return r.fulfill(body=src.replace(HOOK, HOOK + " window.__JJ={Q,applyXP};"), content_type="text/html")
        return r.continue_()
    pg.route("**/*", route)
    pg.goto(base + name.replace(" ", "%20"), wait_until="load", timeout=120000)
    pg.wait_for_timeout(1500)
    return pg, errors, missing

def load_questions(browser, base):
    pg, errors, _ = open_page(browser, base, "index.html", hook=True)
    if not pg.evaluate("!!window.__JJ"):
        raise SystemExit("FAIL the question bank did not load: %s" % errors[:3])
    extra = sorted(os.path.basename(f) for f in glob.glob(os.path.join(ROOT, "images*.js")) + glob.glob(os.path.join(ROOT, "xp-*.js")) if "(" not in f)
    keys = set()
    for f in extra:     # some image files replace window.IMG, so collect names after each one
        pg.add_script_tag(url=base + f)
        keys.update(pg.evaluate("Object.keys(window.IMG||{})"))
    qs = pg.evaluate("()=>{__JJ.applyXP();return __JJ.Q}")
    pg.close()
    return qs, keys

def fingerprint(q):
    c = [norm(x) for x in (q.get("c") or [])]
    return [h(norm(q.get("s", ""))), h(*c), h(*sorted(c)), h(json.dumps(q.get("a")), c[q["a"]] if isinstance(q.get("a"), int) and 0 <= q["a"] < len(c) else "")]

def question_problems(q):
    out = []; c = q.get("c")
    if not norm(q.get("s", "")) and not q.get("img"): out.append("empty stem")
    if q.get("type") != "reveal":
        if not isinstance(c, list) or len(c) < 2: out.append("fewer than two choices")
        else:
            a = q.get("a"); a = a if isinstance(a, list) else [a]
            if not all(isinstance(x, int) and 0 <= x < len(c) for x in a): out.append("answer key points outside the choices")
            if len({str(x).strip() for x in c}) != len(c): out.append("two identical choices")
            if q.get("w") and len(q["w"]) != len(c): out.append("per-choice notes do not match the choices")
    if not (q.get("e") or q.get("x") or q.get("se") or q.get("eh")): out.append("no explanation")
    return out

def new_question_problems(q):
    """Stricter rules from CLAUDE.md, applied only to questions added after the baseline."""
    out = []; c = [norm(x) for x in (q.get("c") or [])]
    verbatim = any(q.get(k) for k in ("shetty", "sampath", "maria", "prof", "slideq")) or q.get("src") == "doc"
    if q.get("type") == "reveal" or not c: return out
    w = q.get("w") or []
    if len(w) != len(c) or any(not norm(x or "") for i, x in enumerate(w) if i != q.get("a")): out.append("new question must explain every wrong choice")
    if not verbatim:
        if any("(" in x and re.search(r"\s\(", x) for x in c): out.append("parentheses in an answer choice")
        a = q.get("a")
        if isinstance(a, int) and 0 <= a < len(c):
            other = max(len(x) for i, x in enumerate(c) if i != a)
            if len(c[a]) > other * 1.25 + 8: out.append("correct choice is noticeably the longest")
    return out

def figure_refs(q):
    refs = []
    for k in ("img", "eimg"): refs += [x for x in (q.get(k) if isinstance(q.get(k), list) else [q.get(k)]) if isinstance(x, str)]
    for f in q.get("fig") or []: refs.append(f if re.search(r"\.(svg|png|jpe?g|webp)$", f, re.I) else f + ".jpg")
    for k in ("s", "e", "x", "eh", "se"):
        if isinstance(q.get(k), str): refs += re.findall(r"<img[^>]+(?:data-k|src)=[\"']([^\"']+)", q[k])
    return refs

def sams_problems(browser, base):
    """The SAMS office: locked to strangers, and every robot, label, tab and menu button does something.
    Sign-in and GitHub are faked; the owner is simulated by faking the fingerprint, so no address is stored here."""
    if not os.path.exists(os.path.join(ROOT, "sams", "sams.js")): return []
    src = open(os.path.join(ROOT, "sams", "sams.js"), encoding="utf-8").read()
    owner = re.search(r'const OWNER = "([0-9a-f]{64})"', src)
    if not owner: return ["owner lock not found"]
    fake = "window.firebase={initializeApp(){},auth:Object.assign(()=>({onAuthStateChanged:f=>f({email:'x@test.test'}),signOut(){}}),{GoogleAuthProvider:function(){}})};"
    unlock = "crypto.subtle.digest=async()=>new Uint8Array('%s'.match(/../g).map(h=>parseInt(h,16))).buffer;" % owner.group(1)
    run = {"status": "completed", "conclusion": "success", "event": "push", "name": "checks", "created_at": "2026-01-01T00:00:00Z", "updated_at": "2026-01-01T00:00:00Z", "html_url": "https://x.test", "jobs_url": "https://api.github.com/jobs"}
    api = {"/commits": [{"sha": "a", "html_url": "https://x.test", "commit": {"message": "<img src=x onerror=window.PWNED=1>", "author": {"date": "2026-01-01T00:00:00Z"}}}],
           "/git/trees": {"tree": [{"path": "tests", "type": "tree"}, {"path": "tests/README.md", "type": "blob", "size": 10}]},
           "/runs": {"workflow_runs": [run]}, "/jobs": {"jobs": [{"check_run_url": "https://api.github.com/check", "steps": [{"name": "Pages load", "conclusion": "failure"}]}]},
           "/annotations": [{"title": "SAMS new pages", "message": "pages: example failure"}]}
    out = []
    for owned in (False, True):
        pg = browser.new_page(viewport={"width": 1440, "height": 900}); errors = []
        pg.on("pageerror", lambda e: errors.append(str(e).split("\n")[0][:160]))
        def route(r):
            u = r.request.url
            if "firebase-config.js" in u: return r.fulfill(body="window.JJ_FIREBASE={apiKey:'x'};", content_type="text/javascript")
            if "firebase-app-compat" in u: return r.fulfill(body=fake, content_type="text/javascript")
            if "firebase-auth-compat" in u: return r.fulfill(body="", content_type="text/javascript")
            if u.startswith("https://api.github.com"):
                for k in ("/annotations", "/jobs", "/runs", "/git/trees", "/commits"):
                    if k in u: return r.fulfill(json=api[k], headers={"access-control-allow-origin": "*"})
            return r.continue_() if u.startswith(base) else r.abort()
        pg.route("**/*", route)
        if owned: pg.add_init_script(unlock)
        pg.goto(base + "sams.html"); pg.wait_for_timeout(1500)
        try:
            if not owned:
                if pg.is_visible("#app") or pg.locator("#room").count(): out.append("opens for an account that is not the owner")
            else:
                state = "()=>document.getElementById('app').innerHTML.replace(/<svg[\\s\\S]*?<\\/svg>/g,'')+document.getElementById('dlg').open+document.getElementById('app').className+location.pathname"
                targets = ['#room .bot[data-a="%d"]' % i for i in (1, 0, 2, 3, 4, 5)] + ['#room .label[data-l="%s"]' % k for k in ("ideas", "vault", "library", "kanban", "desk", "gate", "sage")]
                targets += ["#room [data-h=vault]", "#more", '#tree [data-id="TIMELINE"]', '#tree [data-id="OUTLINE"]']
                targets += ['#tabs [data-tab="%s"]' % k for k in ("terminal", "report", "runs", "problems", "history")]
                targets += ['#rail [data-nav="%s"]' % k for k in ("files", "search", "history", "report", "rules", "projects")] + ["#motion", "#searchbtn", "#sprob", ".chk", "#livebar"]
                for t in targets:
                    pg.evaluate("()=>{document.getElementById('dlg').close()}")
                    pg.locator('#tabs [data-tab="%s"]' % ("report" if "terminal" in t else "terminal")).dispatch_event("click")   # start from a neutral tab
                    before = pg.evaluate(state)
                    pg.locator(t).first.dispatch_event("click"); pg.wait_for_timeout(120)
                    if pg.evaluate(state) == before: out.append("control does nothing: " + t)
                pg.locator('#tabs [data-tab="problems"]').dispatch_event("click")
                if "example failure" not in pg.inner_text("#panel"): out.append("failed checks are not listed under Problems")
                stale = [t for l in json.load(open(BASE)).get("known", {}).values() for t in l]
                if any(t in pg.inner_text("#panel") for t in stale): out.append("lists old baseline problems that the latest run no longer reports")
                if pg.evaluate("!!window.PWNED"): out.append("text from GitHub is run as code")
                gone = pg.evaluate("async()=>{const u=[...document.querySelectorAll('#room image')].map(i=>i.getAttribute('href'));const r=await Promise.all(u.map(x=>fetch(x)));return u.filter((x,i)=>!r[i].ok)}")
                out += ["office picture is missing: " + g for g in gone]
                pg.evaluate("()=>{document.getElementById('dlg').close()}")
                pg.locator('#rail [data-nav="projects"]').dispatch_event("click"); pg.wait_for_timeout(600)
                desks = json.load(open(os.path.join(ROOT, "hq.json")))["desks"]
                if pg.locator("#hqroom .office").count() != len(desks): out.append("Project HQ does not show one office per project in hq.json")
                for i, d in enumerate(desks):
                    pg.locator('#hqroom .office[data-d="%d"]' % i).dispatch_event("click"); pg.wait_for_timeout(100)
                    if d["name"] not in pg.inner_text("#hq .desk h2"): out.append("clicking the %s office does not open its report" % d["name"])
                if not pg.evaluate("async()=>(await fetch('sams/3d/hq.webp')).ok"): out.append("office picture is missing: sams/3d/hq.webp")
                msgs = json.load(open(os.path.join(ROOT, "hq.json"))).get("messages", [])
                if msgs and "Between desks (%d open)" % sum(m.get("status") != "done" for m in msgs) not in pg.inner_text("#hqtasks"): out.append("Project HQ does not show the messages between desks")
                for b in ("Details", "Copy chat check-in", "Copy session start"):
                    before = pg.evaluate(state); pg.locator("#hq .desk button", has_text=b).first.dispatch_event("click"); pg.wait_for_timeout(150)
                    if pg.evaluate(state) == before and not pg.is_visible("#toast"): out.append("Project HQ button does nothing: " + b)
                    pg.evaluate("()=>{document.getElementById('dlg').close();document.getElementById('toast').hidden=true}")
                pg.locator("#hq button", has_text="Close").first.dispatch_event("click")
                if pg.is_visible("#hq"): out.append("Project HQ does not close")
                pg.locator('#room .label[data-l="board"]').dispatch_event("click"); pg.wait_for_timeout(800)
                if not pg.url.endswith("index.html"): out.append("Design Board does not open JJ QBank")
        except Exception as e: out.append("could not be tested: %s" % str(e).split("\n")[0][:120])
        out += ["script error: " + e for e in sorted(set(errors)) if not owned or "sams" in e.lower()]
        pg.close()
    return out

def usmle_image_problems(browser, base):
    """USMLE bank pictures must reach the questions the site shows (they once stayed blank because only the
    originals were filled in, not the copies addSection makes). Uses a made-up key and a one-question test bank."""
    try: from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    except ImportError: print("Note: python cryptography not installed; USMLE picture check skipped"); return []
    import base64, gzip, struct, zlib
    b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")
    dk, pk = os.urandom(32), os.urandom(32)
    def enc(key, data): iv = os.urandom(12); return iv + AESGCM(key).encrypt(iv, data, None)
    def chunk(t, d): return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(b"\x00\xff\x00\x00")) + chunk(b"IEND", b"")
    img = "data:image/png;base64," + base64.b64encode(png).decode()
    files = {"usb-keys.json": json.dumps({"w": [b64(enc(pk, dk))]}).encode()}
    for i in range(13):
        sec = {"course": "usmle", "name": "Picture test %d" % i, "all": "All", "prefix": "zzt%d" % i, "topics": ["T"],
               "qs": [{"t": "T", "s": 'Stem <img src="@img:0">', "c": ["one", "two"], "a": 0, "e": "why", "w": ["", "no"], "eimg": ["@img:0"]}]}
        files["usb-%d.bin" % (i + 1)] = enc(dk, gzip.compress(json.dumps({"sections": [sec]}).encode()))
        files["usi-%d-0.bin" % i] = enc(dk, gzip.compress(json.dumps({"images": [img]}).encode()))
        files["usx-zzt%d-0.bin" % i] = enc(dk, gzip.compress(json.dumps({"d": [["<p>why</p>"]]}).encode()))
    pg = browser.new_page()
    def route(r):
        u = r.request.url; name = u.split("?")[0].rsplit("/", 1)[-1]
        if not u.startswith(base): return r.abort()
        if name in files: return r.fulfill(body=files[name])
        if "firebase-config.js" in u: return r.fulfill(body="window.JJ_FIREBASE=null;window.JJ_ADMINS=[];", content_type="text/javascript")
        if u.split("?")[0] == base + "index.html":
            src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
            return r.fulfill(body=src.replace(HOOK, HOOK + " window.__JJU={Q,usmleLoadEnc,usmleNeed,usmleLoadShards};"), content_type="text/html")
        return r.continue_()
    pg.route("**/*", route)
    try:
        pg.goto(base + "index.html", wait_until="load", timeout=120000)
        err = pg.evaluate("k=>__JJU.usmleLoadEnc(k).then(()=>'',e=>String(e))", b64(pk))
        if err: return ["USMLE test bank did not load: " + err[:120]]
        pg.evaluate("()=>{ const ids = __JJU.Q.filter(q=>q.pfx&&q.pfx.startsWith('zzt')).map(q=>q.id); const need = __JJU.usmleNeed(ids); if (need.length !== 26) throw new Error('need ' + need.length); return __JJU.usmleLoadShards(need); }")
        pg.wait_for_function("()=>__JJU.Q.filter(q=>q.pfx&&q.pfx.startsWith('zzt')).every(q=>!q.s.includes('#b'))", timeout=20000)
        return []
    except Exception:
        bad = pg.evaluate("()=>__JJU.Q.filter(q=>q.pfx&&q.pfx.startsWith('zzt')&&(q.s+(q.eimg||[]).join()).includes('#b')).length")
        return ["USMLE bank pictures do not reach the shown questions (%s of 13 test banks still blank)" % bad]
    finally: pg.close()

def usmle_sets_problems(browser, base):
    """USMLE module has two boxes (USMLE style, NBME style); each opens only its own questions. Uses a made-up key and test banks."""
    try: from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    except ImportError: return []
    import base64, gzip
    b64 = lambda b: base64.urlsafe_b64encode(b).decode().rstrip("=")
    dk, pk = os.urandom(32), os.urandom(32)
    def enc(key, data): iv = os.urandom(12); return iv + AESGCM(key).encrypt(iv, data, None)
    files = {"usb-keys.json": json.dumps({"w": [b64(enc(pk, dk))]}).encode()}
    for i in range(13):
        pre = "usnb" if i == 8 else "usf99" if i == 9 else "zzs%d" % i
        sec = {"course": "usmle", "name": "Set test %d" % i, "all": "All", "prefix": pre, "topics": ["T"], "qs": [{"t": "T", "s": "Stem", "c": ["one", "two"], "a": 0, "e": "why", "w": ["", "no"]}]}
        files["usb-%d.bin" % (i + 1)] = enc(dk, gzip.compress(json.dumps({"sections": [sec]}).encode()))
        files["usx-%s-0.bin" % pre] = enc(dk, gzip.compress(json.dumps({"d": [[None, "<p>tutor</p>"]]}).encode()))
    files["usc.bin"] = enc(dk, gzip.compress(json.dumps({"map": {"cbr|Lecture 1 \u00b7 Fatty Acid Oxidation": ["usnb1"]}, "nmap": {"cbr|Lecture 1 \u00b7 Fatty Acid Oxidation": ["usnb1"]}, "smap": {"cbr": ["usnb1"]}}).encode()))
    pg = browser.new_page()
    def route(r):
        u = r.request.url; name = u.split("?")[0].rsplit("/", 1)[-1]
        if not u.startswith(base): return r.abort()
        if name in files: return r.fulfill(body=files[name])
        if "firebase-config.js" in u: return r.fulfill(body="window.JJ_FIREBASE=null;window.JJ_ADMINS=[];", content_type="text/javascript")
        if u.split("?")[0] == base + "index.html":
            src = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
            return r.fulfill(body=src.replace(HOOK, HOOK + " window.__J3=()=>({usmSetOf,subAllChips,nbSubChip,USS_CH,explanation,byId,STATIC,dbg:()=>({st:USC_STATE,has:!!byId.usnb1,lec:!!STATIC.find(c=>c.pfx==='cbr'&&c.name==='Lecture 1 \u00b7 Fatty Acid Oxidation'&&!c.sub)}),S,usmleLoadEnc,usmleShard,uscLoad,mhChip,USN_CH,setOK:()=>{usmleOK=true},courseSecs,courseQ,renderAll,idStats,setView:v=>{view=v}});"), content_type="text/html")
        return r.continue_()
    pg.route("**/*", route)
    try:
        pg.goto(base + "index.html", wait_until="load", timeout=120000)
        err = pg.evaluate("k=>__J3().usmleLoadEnc(k).then(()=>'',e=>String(e))", b64(pk))
        if err: return ["USMLE set test bank did not load: " + err[:120]]
        r = pg.evaluate("""()=>{ const {S,courseSecs,courseQ,renderAll,setView} = __J3(), o = {}; S.course = "usmle"; S.usmSet = null; setView("home"); renderAll();
          o.boxes = document.querySelectorAll("#main [data-usmset]").length;
          setView("qbank"); renderAll(); o.pick = document.querySelectorAll("#main [data-usmset]").length;
          S.usmSet = "nbme"; renderAll(); o.nb = courseSecs().map(x=>x.prefix).join(); o.nbq = courseQ().length; o.back = !!document.querySelector('#main [data-usmset=""]');
          S.usmSet = "usmle"; renderAll(); o.us = courseSecs().length; o.usq = courseQ().length; o.usnb = courseSecs().some(x=>x.prefix==="usnb");
          setView("home"); renderAll(); o.reset = S.usmSet; o.all = courseQ().length; setView("qbank"); S.usmSet = "forms"; renderAll(); o.fm = courseSecs().map(x=>x.prefix).join(); S.usmSet = null; return o; }""")
        pg.evaluate("()=>{ const J = __J3(); J.setOK(); J.uscLoad(); }")
        try: pg.wait_for_function("()=>__J3().dbg().st===2", timeout=20000)
        except Exception: pass
        c = pg.evaluate("()=>{ const J = __J3(); const k = Object.keys(J.USN_CH)[0]; return {n: Object.keys(J.USN_CH).length, chip: k ? J.mhChip(k) : '', sub: J.nbSubChip('cbr'), all: J.subAllChips('cbr'), dbg: J.dbg()}; }")
        bad = []
        pg.evaluate("()=>__J3().usmleShard('d','usf99',0)")
        h = pg.evaluate("()=>{ const J = __J3(), q = J.byId.usf991; return J.explanation(q, [0,1], {ans:{[q.id]:q.a}, chgq:{}}); }")
        if "data-aitutor" not in h or 'class="aibody" hidden' not in h: bad.append("the AI Tutor button is missing or its text is not hidden until clicked")
        if "UWorld" not in c["all"] or "Mehlman" not in c["all"]: bad.append("the all-UWorld and all-Mehlman chips do not appear at the bottom of the subject")
        if "NBME" not in c["sub"]: bad.append("the NBME chip does not appear at the top of its subject")
        if c["n"] != 1 or "Mehlman" not in c["chip"]: bad.append("the Mehlman chip does not appear on its lecture " + str(c)[:150])
        so = pg.evaluate("()=>{ const f = __J3().usmSetOf; return [f('usnb'), f('usnp'), f('usne'), f('usnh'), f('usf26'), f('usph')]; }")
        if so != ["nbme", "nbme", "nbme", "nbme", "forms", "usmle"]: bad.append("the Mehlman sets (usnb, usnp) or the NBME forms do not land in the right box " + str(so))
        if r["boxes"] != 3: bad.append("the USMLE dashboard does not show the two boxes")
        if r["pick"] != 3: bad.append("the USMLE QBank page does not start with the two boxes")
        if r["nb"] != "usnb" or r["nbq"] != 1 or not r["back"]: bad.append("the NBME style box does not open only the NBME questions")
        if r["us"] != 11 or r["usq"] != 11 or r["usnb"]: bad.append("the USMLE style box does not open only the USMLE questions")
        if r["reset"] is not None or r["all"] != 13: bad.append("the USMLE dashboard does not go back to all sets")
        if r["fm"] != "usf99": bad.append("the NBME box does not open only the NBME forms: " + str(r["fm"]))
        return bad
    except Exception as e: return ["USMLE set boxes could not be tested: " + str(e)[:120]]
    finally: pg.close()

def main():
    args = sys.argv[1:]; accept = "--accept" in args
    groups = [a for a in args if a in GROUPS] or GROUPS
    base_data = json.load(open(BASE)) if os.path.exists(BASE) else {"questions": {}, "known": {}}
    old, known = base_data["questions"], base_data["known"]
    found, fails, warns = {}, [], []

    def issue(group, key):
        found.setdefault(group, []).append(key)
        (warns if key in known.get(group, []) else fails).append("%s: %s" % (group, key))

    if "syntax" in groups:
        for f in sorted(glob.glob(os.path.join(ROOT, "**", "*.js"), recursive=True)):
            rel = os.path.relpath(f, ROOT)
            if rel.startswith("__"): continue
            if subprocess.run(["node", "--check", f], capture_output=True).returncode: issue("syntax", rel)
        # Mehlman page rules must not fire on ordinary wording (a bare /STEMI/ once matched "systemic")
        idx = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
        if "const MEHL = [" in idx:
            blk = idx[idx.index("const MEHL = ["):]; blk = blk[:blk.index("\n];")]
            neutral = "Compared with the systemic circulation, the pulmonary circulation has low pressure and carries the whole cardiac output."
            for m in re.finditer(r'\["(\w+)", /(.+?)/(\w*), (\d+), "([^"]*)"\]', blk):
                try:
                    if re.search(m.group(2).replace("\\/", "/"), neutral, re.I): issue("syntax", "Mehlman rule fires on plain text: " + m.group(5))
                except re.error: pass
        # one CSS class name must not style two different things (the toolbar split buttons once got the explanation grid)
        css = "\n".join(re.findall(r"<style[^>]*>(.*?)</style>", idx, re.S))
        top = re.findall(r"(?m)^\.([a-zA-Z][\w-]*)\{display:(\w[\w-]*)", css)
        seen = {}
        for cls, disp in top:
            if cls in seen and seen[cls] != disp: issue("syntax", f"CSS class .{cls} is defined twice with different layouts ({seen[cls]} and {disp})")
            seen.setdefault(cls, disp)
        # two devices, one account: combining their saved state must never lose planner work
        r = subprocess.run(["node", os.path.join(ROOT, "tests", "merge_test.js")], capture_output=True, text=True)
        if r.returncode: issue("syntax", "sync merge: " + (r.stdout + r.stderr).strip().replace("\n", " ")[:300])
        src = open(os.path.join(ROOT, "sync-merge.js"), encoding="utf-8").read()
        if "mergePlan" not in src: issue("syntax", "sync-merge.js no longer merges the planner block by block")
        if re.search(r"function merge\s*\(a, b, winner\)", open(os.path.join(ROOT, "auth.js"), encoding="utf-8").read()):
            issue("syntax", "auth.js has its own copy of merge again; it must use JJ_MERGE from sync-merge.js")

        # an approved account never lapses (owner decision, Dec 2026): no inactivity rule may send anyone back to re-request
        for f in ("auth.js", "admin.html"):
            src = open(os.path.join(ROOT, f), encoding="utf-8").read()
            if re.search(r"requestedAt \? ms\([\w.]*approvedAt\)", src): issue("syntax", f + ": the 7-day rule ignores approvals given without a request")
            if re.search(r"INACTIVE_MS|7\s*\*\s*24\s*\*\s*60\s*\*\s*60\s*\*\s*1000", src): issue("syntax", f + ": an inactivity rule is back; approved accounts must stay approved until blocked")
        # the admin page may only ever let an account in. Writing approved:false there demotes whoever
        # the sweep cannot vouch for, and lastSeen reads back null until the server resolves it.
        strip = lambda s: re.sub(r"(?m)//.*$", "", s)   # comments may mention it; code may not
        adm = strip(open(os.path.join(ROOT, "admin.html"), encoding="utf-8").read())
        if re.search(r"approved\s*:\s*false", adm): issue("syntax", "admin.html: writes approved:false; the sweep must never move anyone into Must re-request")
        # auth.js may only write approved:false for an account that has never been approved
        ath = open(os.path.join(ROOT, "auth.js"), encoding="utf-8").read()
        if re.search(r"approved\s*:\s*false", strip(ath)): issue("syntax", "auth.js: writes approved:false as a literal; it must be guarded on the account never having been approved")
        if "if (!d0 || !d0.approvedAt) prof.approved = false" not in ath: issue("syntax", "auth.js: the guard that stops an approved account being demoted is gone")
        # every script and style index.html loads must exist in the repo
        idx = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
        for src_attr in re.findall(r'<(?:script|link)[^>]+(?:src|href)="([^":#?]+)(?:\?[^"]*)?"', idx):
            if src_attr.startswith(("http", "//", "data:", "mailto:")): continue
            if not os.path.exists(os.path.join(ROOT, src_attr)): issue("syntax", "index.html loads " + src_attr + ", which is not in the repo")
        # Questions ever answered must survive a reset and a sync (owner decision, Dec 2026)
        idx0 = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
        # the USMLE loading screen's Back button must work, and a big selection must load in windows, not every piece at once
        if re.search(r"usmLoadBack[^\n]*setView\(", idx0): issue("syntax", "index.html: the loading screen's Back button calls setView, which is not a global function; Back would leave the page half-switched")
        if "USMLE_WIN" not in idx0 or "usmlePrefetch" not in idx0: issue("syntax", "index.html: the USMLE loading gate no longer loads big selections in windows; Start on a whole bank would download every piece")
        if "countTry" not in idx0: issue("syntax", "index.html: countTry is gone; the admin answered count will fall on a reset")
        # countTry must be declared at the top level. Nested inside sDefaults() it is scoped to that
        # function, so submit() throws after writing the answer and never saves or redraws the card.
        elif not re.search(r"^function countTry\(", idx0, re.M):
            issue("syntax", "index.html: countTry is not declared at the top level; submit() will throw and answers will not save")
        if re.search(r"delete\s+S\.tries", idx0): issue("syntax", "index.html: something deletes from S.tries, which must only ever grow")
        sm = open(os.path.join(ROOT, "sync-merge.js"), encoding="utf-8").read()
        if '"tries"' not in sm: issue("syntax", "sync-merge.js: tries is not merged, so a second device will shrink the admin answered count")
        if "Math.max(+(L.tries" not in sm: issue("syntax", "sync-merge.js: tries must merge by the higher tally per question, not by overwrite")
        # A mock is a sitting of an exam: its flags and its answers stay inside it (owner decision, Dec 2026)
        idx = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
        if "const isMock" not in idx: issue("syntax", "index.html: the isMock guard keeping a mock's answers out of QBank progress is gone")
        if re.search(r"if \(s !== S\)\s*S\.ans", idx): issue("syntax", "index.html: a test writes its answers into QBank progress with no mock guard")
        if re.search(r'exmFilter==="flag"\s*&&\s*S\.flag', idx): issue("syntax", "index.html: the exam navigator reads QBank flags; a mock must use its own")
        # Professor sets are credited by name again (owner decision, Dec 2026, reversing the Dec 2026
        # anonymisation). Surnames only, never a full name or a title.
        full = re.compile(r"Dr\.\s*(Shetty|Sampath|Maria)|Taala-Bayubay")
        for f in sorted(glob.glob(os.path.join(ROOT, "*.js")) + [os.path.join(ROOT, "index.html")]):
            if os.path.basename(f) == "pages.js": continue   # slide-title lookup keys, matched against the LMS; never displayed
            if full.search(open(f, encoding="utf-8").read()): issue("syntax", os.path.basename(f) + ": a professor's full name or title is shown; use the surname only")
        # the first animation frame can be earlier than the start time; a negative step froze the 3D alveoli
        for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
            if re.search(r"dt\s*=\s*Math\.min\([\d.]+,\s*\(now\s*-", open(f, encoding="utf-8").read()):
                issue("syntax", os.path.basename(f) + ": animation time step can go negative (wrap it in Math.max(0, ...))")
        try: json.load(open(os.path.join(ROOT, "version.json"), encoding="utf-8"))["v"]
        except Exception: issue("syntax", "version.json is not valid")
        # NBME question ids are positional (prefix + position) unless the question carries its own
        # "id". ncr1 holds legacy ncp1### ids from when respiratory was split out of cardiovascular,
        # so a plain append to ncp1 silently lands on an id ncr1 already uses, and the two questions
        # then share one saved answer. Any collision across banks must fail here.
        try:
            nb = open(os.path.join(ROOT, "nbme.js"), encoding="utf-8").read()
            seen = {}
            for m in re.finditer(r'"prefix":\s*"([a-z0-9]+)"', nb):
                pass
            import subprocess as _sp
            out = _sp.run(["node", "-e", """
global.window={}; require('./nbme.js');
const u={}; for (const b of window.NBME_QUIZZES) b.qs.forEach((q,i)=>{const id=q.id||(b.prefix+(i+1)); (u[id]=u[id]||[]).push(b.prefix);});
console.log(JSON.stringify(Object.entries(u).filter(([,v])=>v.length>1)));
"""], capture_output=True, text=True, cwd=ROOT)
            for qid, banks in json.loads(out.stdout or "[]"):
                issue("questions", "nbme.js: question id %s is used by %s - saved answers would be shared" % (qid, "/".join(banks)))
        except Exception: pass
        # The "What's new" card reads group["h"] and item["title"]/item["text"]. Any other key name
        # renders as UNDEFINED with blank rows, which is what happened on 2026-12-15.
        try:
            for n in json.load(open(os.path.join(ROOT, "version.json"), encoding="utf-8")).get("notes", []):
                for g in n.get("groups", []):
                    if not g.get("h"):
                        issue("syntax", "version.json %s: a group has no 'h' heading, so What's new shows UNDEFINED" % n.get("v"))
                    for it in g.get("items", []):
                        if not it.get("title") or not it.get("text"):
                            issue("syntax", "version.json %s: an item is missing 'title' or 'text', so its row renders blank" % n.get("v"))
        except Exception: pass

    if set(groups) & {"questions", "progress", "figures", "pages", "student"} or accept:
        from playwright.sync_api import sync_playwright
        base = serve()
        with sync_playwright() as p:
            browser = p.chromium.launch()
            if set(groups) & {"questions", "progress", "figures"} or accept:
                qs, keys = load_questions(browser, base)
                ids = [q["id"] for q in qs]; cur = {q["id"]: fingerprint(q) for q in qs}
                print("Loaded %d public questions" % len(qs))
                if "questions" in groups:
                    for i in sorted({i for i in ids if ids.count(i) > 1}) if len(ids) != len(set(ids)) else []: issue("questions", i + " duplicate ID")
                    for q in qs:
                        for m in question_problems(q): issue("questions", "%s %s" % (q["id"], m))
                        if old and q["id"] not in old:
                            for m in new_question_problems(q): issue("questions", "%s %s" % (q["id"], m))
                if "progress" in groups and old:
                    where = {}
                    for i, f in cur.items(): where.setdefault((f[0], f[1]), []).append(i)
                    edited = 0
                    for i, f in old.items():
                        n = cur.get(i)
                        if n is None: issue("progress", i + " disappeared (saved answers would be lost)")
                        elif n[:2] != f[:2]:
                            elsewhere = [j for j in where.get((f[0], f[1]), []) if j != i]
                            if elsewhere: issue("progress", "%s moved to %s (saved answers would point at the wrong question)" % (i, elsewhere[0]))
                            elif n[1] != f[1] and n[2] == f[2]: issue("progress", i + " choices were reordered")
                            elif n[3] != f[3]: issue("progress", i + " question or answer key changed; needs owner approval")
                            else: edited += 1
                        elif n[3] != f[3]: issue("progress", i + " answer key changed; needs owner approval")
                    if edited: print("Note: %d questions had small wording edits" % edited)
                if "figures" in groups:
                    for q in qs:
                        for r in figure_refs(q):
                            if r.startswith(("data:", "http", "blob:")): continue
                            k = re.sub(r"^\./", "", r).split("?")[0]
                            if k not in keys and not os.path.exists(os.path.join(ROOT, k)): issue("figures", "%s missing figure %s" % (q["id"], k))
                    for m in usmle_image_problems(browser, base): issue("figures", m)
                    for m in usmle_sets_problems(browser, base): issue("figures", m)
            if "pages" in groups:
                for f in sorted(glob.glob(os.path.join(ROOT, "*.html"))):
                    name = os.path.basename(f)
                    if name in PAGES_SKIP: continue
                    try:
                        pg, errors, missing = open_page(browser, base, name); offline = pg.cdn_failed; pg.close()
                        if offline:
                            print("Note: %s needs an outside library that could not be downloaded here; not fully checked" % name)
                            errors = [e for e in errors if "is not defined" not in e]
                        for e in sorted(set(errors)): issue("pages", "%s script error: %s" % (name, e))
                        for m in sorted(set(missing)):
                            if m != "favicon.ico": issue("pages", "%s missing file: %s" % (name, m))
                    except Exception as e: issue("pages", "%s did not load: %s" % (name, type(e).__name__))
                for m in sams_problems(browser, base): issue("pages", "sams.html " + m)
            if "student" in groups:
                import student
                student.run(browser, base, ROOT, issue)
            browser.close()

    if accept:
        if set(groups) != set(GROUPS): raise SystemExit("--accept must run all groups")
        json.dump({"questions": cur, "known": found}, open(BASE, "w"), separators=(",", ":"), sort_keys=True)
        print("Baseline saved: %d questions, %d existing issues" % (len(cur), sum(map(len, found.values())))); return 0
    for w in warns[:15]: print("known  ", w)
    if len(warns) > 15: print("known   ...and %d more" % (len(warns) - 15))
    for f in fails[:60]: print("FAIL   ", f)
    if os.environ.get("GITHUB_ACTIONS"):    # lets the SAMS office list each problem by name
        for kind, level, items in (("new", "error", fails[:10]), ("known", "warning", warns[:10])):
            for m in items: print("::%s title=SAMS %s %s::%s" % (level, kind, m.split(":")[0], m.replace("%", "%25").replace("\r", " ").replace("\n", " ")))
    print("\n%s: %d new problems, %d already known" % ("FAILED" if fails else "PASSED", len(fails), len(warns)))
    return 1 if fails else 0

if __name__ == "__main__": sys.exit(main())
