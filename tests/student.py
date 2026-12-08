"""The Tester: uses JJ QBank the way a student does. Called by check.py as the "student" group.

  questions   every public question is opened and answered, on laptop and phone widths
  3D tools    every "See it in 3D" link is followed, and must change what the tool shows
  library     every Medical Library topic is opened and its question buttons clicked
  planner     every class link, video list entry and guide link in the Study Planner
  related     the Related-question sets match their list

Medical accuracy is not judged here; that is Second Opinion's job.
"""
import os, re, sys, json, time, glob, urllib.request, urllib.error

HOOKS = {
    "index.html": ("const byId = Object.fromEntries(Q.map(q=>[q.id,q]));",
                   " window.__JJ={Q,applyXP,byId,unlock(){ethSec=ethSec||{course:'eth'}},get viz(){return vizFor},get open(){return openInSection},get chapters(){return STATIC_BY_KEY},"
                   "library(id){mlAdmin=function(){return true};view='medlib';const t=mlTopics().find(t=>t.id===id);ML.subj=t?t.subj:'';ML.q='';ML.id=id||'';renderMedLib()},libTopics(){return mlTopics()},libEntries(){return (window.MEDLIB||[]).map(e=>e.id)}};"),
    "pages.js": ("  function lectureFor(e){", "  window.__JJP={lectureFor,LINK_FIX};\n"),
}
BATCH = 400
# a browser may stamp the first animation frame earlier than the script's own clock; do that every time
EARLY_FRAME = "(()=>{const r=window.requestAnimationFrame.bind(window);let first=true;window.requestAnimationFrame=f=>r(t=>{const n=first?performance.now()-60:t;first=false;f(n)})})()"
# links that name the view a tool already opens on
OPENS_ON = {"lipoproteins-3d.html": "p=chylo", "rib-cage-3d.html": "view=Oblique"}
CDNS = ("cdnjs.cloudflare.com", "cdn.jsdelivr.net", "unpkg.com")

def local_cdn(url):
    """Optional: JJ_CDN=<node_modules> serves the 3D library from disk where the CDNs can't be reached."""
    root = os.environ.get("JJ_CDN")
    if not root: return None
    if url.endswith("three.min.js"): return os.path.join(root, "three/build/three.min.js")
    if url.endswith("OrbitControls.js"): return os.path.join(root, "three/examples/js/controls/OrbitControls.js")

def new_page(browser, base, ROOT, errors, size=(1300, 850)):
    pg = browser.new_page(viewport={"width": size[0], "height": size[1]})
    pg.cdn_failed = False
    pg.on("pageerror", lambda e: errors.append(str(e).split("\n")[0][:140]))
    pg.on("requestfailed", lambda r: any(c in r.url for c in CDNS) and setattr(pg, "cdn_failed", True))
    def route(r):
        u = r.request.url
        if any(c in u for c in CDNS):
            f = local_cdn(u)
            return r.fulfill(path=f, content_type="text/javascript") if f else r.continue_()
        if not u.startswith(base): return r.abort()
        name = u[len(base):].split("?")[0]
        if name == "firebase-config.js": return r.fulfill(body="window.JJ_FIREBASE=null;window.JJ_ADMINS=[];", content_type="text/javascript")
        if name in HOOKS:
            find, add = HOOKS[name]
            src = open(os.path.join(ROOT, name), encoding="utf-8").read()
            if src.count(find) != 1: raise SystemExit("FAIL test hook not found in %s; update tests/student.py" % name)
            new = find + add if name == "index.html" else add + find
            return r.fulfill(body=src.replace(find, new), content_type="text/html" if name.endswith("html") else "text/javascript")
        return r.continue_()
    pg.route("**/*", route)
    pg.add_init_script("try{sessionStorage.setItem('jj-skip-splash','1')}catch(e){}")
    return pg

def open_site(browser, base, ROOT, errors, size=(1300, 850)):
    pg = new_page(browser, base, ROOT, errors, size)
    pg.goto(base + "index.html", timeout=120000); pg.wait_for_timeout(1500)
    pg.add_style_tag(content=".app{visibility:visible !important}")
    pg.evaluate("window.__ALL={}")
    for f in sorted(glob.glob(os.path.join(ROOT, "images*.js")) + glob.glob(os.path.join(ROOT, "xp-*.js"))):
        n = os.path.basename(f)
        if "(" in n: continue
        pg.add_script_tag(url=base + n); pg.evaluate("Object.assign(window.__ALL, window.IMG||{})")
    pg.evaluate("()=>{window.IMG=window.__ALL;__JJ.applyXP();__JJ.unlock()}")   # ethics sits behind a school sign-in
    return pg

WALK = r"""([phone,from,to])=>{const out=[];const main=document.querySelector('#main');
for(const q of __JJ.Q.slice(from,to)){const id=q.id;try{
  __JJ.open(id);
  const ch=main.querySelectorAll('.ch[data-oi]');
  if(!phone){const d=document.createElement('div');d.innerHTML=q.s||q.q||'';const want=d.textContent.replace(/\s+/g,'').slice(0,25);
    if(want&&!main.textContent.replace(/\s+/g,'').includes(want)){out.push(id+' opens a different question');continue}}
  if(q.c&&q.type!=='reveal'){
    if(ch.length!==q.c.length){out.push(id+' shows '+ch.length+' of '+q.c.length+' answer choices');continue}
    if(!phone&&typeof q.a==='number'){const c=main.querySelector('.ch[data-oi="'+q.a+'"]');
      if(!c.classList.contains('done')){c.click();const s=document.getElementById('submitBtn');if(s)s.click()}
      if(!main.querySelector('.ch.right')) out.push(id+' does not mark the correct answer after answering')}
  }
  const bad=main.innerText.match(/\[object Object\]|\bundefined\b(?=\s*$)/m); if(bad) out.push(id+' shows "'+bad[0]+'" on screen');
  if(phone&&document.documentElement.scrollWidth>innerWidth+4) out.push(id+' is wider than a phone screen');
}catch(e){out.push(id+' crashes: '+String(e.message).slice(0,90))}}
return out}"""

def check_questions(browser, base, ROOT, issue):
    for phone, size in ((False, (1300, 850)), (True, (390, 844))):
        start, total, errors = 0, 1, []
        while start < total:    # a fresh page for each batch, so thousands of figures don't exhaust memory
            pg = open_site(browser, base, ROOT, errors, size)
            total = pg.evaluate("__JJ.Q.length")
            for m in pg.evaluate(WALK, [phone, start, start + BATCH]): issue("question " + m)
            if not phone and not start:
                broken = pg.evaluate("""async()=>{const out=[];const all=Object.entries(window.IMG);
                  for(let i=0;i<all.length;i+=20) await Promise.all(all.slice(i,i+20).map(([k,v])=>new Promise(ok=>{const m=new Image();m.onload=ok;m.onerror=()=>{out.push(k);ok()};m.src=v})));return out}""")
                for k in broken: issue("figure %s is damaged and will not display" % k)
            pg.close(); start += BATCH
        for e in sorted(set(errors))[:5]: issue("site script error while answering questions: " + e)

# what a tool is showing: its words plus whatever is switched on
STATE = r"""()=>{const t=document.body.innerText.replace(/\d+(\.\d+)?\s*(bpm|fps|ms|s)\b/gi,'');
const on=[...document.querySelectorAll('.on,.active,.sel,.cur,.picked,[aria-pressed="true"],[aria-selected="true"],input:checked')].map(e=>(e.id||'')+':'+(e.innerText||e.value||'').slice(0,30));
const v=[...document.querySelectorAll('select,input[type=range]')].map(e=>e.value);return t+'|'+on.join(',')+'|'+v.join(',')}"""

def check_3d(browser, base, ROOT, issue, note):
    errors = []; pg = open_site(browser, base, ROOT, errors)
    links = pg.evaluate("""()=>{const o={};for(const q of __JJ.Q){const v=__JJ.viz(q);if(v){const k=v.page+'#'+(v.hash||'');(o[k]=o[k]||[]).push(q.id)}}return o}""")
    ids = set(pg.evaluate("__JJ.Q.map(q=>q.id)"))
    over = pg.evaluate("Object.keys(window.VIZ_LINKS||{}).filter(k=>VIZ_LINKS[k]!==false)")
    nulls = pg.evaluate("Object.keys(window.VIZ_LINKS||{}).filter(k=>VIZ_LINKS[k]&&!__JJ.viz(__JJ.byId[k]||{id:k}))")
    pg.close()
    for k in over:
        if k not in ids: issue("3D link is set for question %s, which does not exist" % k)
    for k in nulls:
        if k in ids: issue("3D link for %s names a tool that does not exist" % k)
    def load(target):
        errs = []; p = new_page(browser, base, ROOT, errs)
        p.add_init_script(EARLY_FRAME)
        try:
            page, _, h = target.partition("#")
            p.goto(base + page + "?v=7" + ("#" + h if h else ""), timeout=60000); p.wait_for_timeout(900)
            cam = re.search(r"(^|[#&])view=", target)      # a camera move changes the picture but no words
            return p.evaluate(STATE), errs, p.cdn_failed, (p.screenshot() if cam or not h else None)
        finally: p.close()
    plain = {}
    for target, qids in sorted(links.items()):
        page, _, h = target.partition("#")
        if not os.path.exists(os.path.join(ROOT, page)): issue("3D tool %s is missing (%s)" % (page, qids[0])); continue
        try:
            if page not in plain:
                plain[page] = load(page)
                if plain[page][2]: note("%s needs an outside library that could not be downloaded here; its links are not checked" % page)
                else:
                    for e in sorted(set(plain[page][1])): issue("3D tool %s script error: %s" % (page, e))
            if plain[page][2] or not h: continue
            state, errs, _, shot = load(target)
            for e in sorted(set(errs) - set(plain[page][1])): issue("3D link %s script error: %s" % (target, e))
            moved = shot is not None and shot != plain[page][3]
            if state == plain[page][0] and not moved and h != OPENS_ON.get(page) and not re.search(r"(^|&)(s|stage|p|c|view)=(1|normal|Anterior)$", h):
                issue("3D link %s changes nothing in the tool (used by %d questions, e.g. %s)" % (target, len(qids), qids[0]))
        except Exception as e:
            if page in plain: del plain[page]
            try:    # one retry: a heavy 3D page can crash the headless browser on a busy runner
                plain[page] = load(page); continue
            except Exception as e2: e = e2
            issue("3D link %s did not load: %s %s" % (target, type(e).__name__, str(e)[:160].replace("\n", " ")))
    return len(links)

def check_library(browser, base, ROOT, issue):
    errors = []; pg = open_site(browser, base, ROOT, errors)
    topics = pg.evaluate("""__JJ.libTopics().map(t=>{const all=t.parts.concat(t.old),figs=all.flatMap(p=>p.figs||[]).concat(t.overviewFig?[t.overviewFig]:[]);
      return {id:t.id,topic:t.topic,ids:all.map(p=>p.id),empty:all.filter(p=>!String(p.body||'').trim()).map(p=>p.id),qs:all.flatMap(p=>p.qs||[]),figs:figs.map(f=>f.src).filter(Boolean)}})""")
    ids = set(pg.evaluate("__JJ.Q.map(q=>q.id)")); seen = set(); placed = []
    for t in topics:
        name = "library topic %s" % t["id"]
        if t["id"] in seen: issue(name + " appears twice")
        seen.add(t["id"]); placed += t["ids"]
        if len(set(t["ids"])) != len(t["ids"]): issue(name + " repeats a subtopic id")
        for p in t["empty"]: issue("%s subtopic %s has no text" % (name, p))
        for q in sorted(set(t["qs"])):
            if q not in ids: issue("%s links to question %s, which does not exist" % (name, q))
        for f in sorted(set(t["figs"])):
            if not os.path.exists(os.path.join(ROOT, f)): issue("%s is missing figure %s" % (name, f))
        res = pg.evaluate("""(id)=>{__JJ.library(id);const m=document.querySelector('#main');const h=m.querySelector('.mldoc h3');
          const b=[...m.querySelectorAll('.mldoc [data-mlq]')].map(x=>x.dataset.mlq);
          const dead=[...m.querySelectorAll('[data-mljump]')].map(x=>x.dataset.mljump).filter(j=>!document.getElementById(j));
          const r={title:h&&h.textContent,buttons:b,dead,wrong:[]};
          for(const q of new Set(b)){__JJ.library(id);const x=m.querySelector('.mldoc [data-mlq="'+q+'"]');x.click();
            const d=document.createElement('div');d.innerHTML=__JJ.byId[q].s||__JJ.byId[q].q||'';const want=d.textContent.replace(/\\s+/g,'').slice(0,30);
            if(!m.textContent.replace(/\\s+/g,'').includes(want)) r.wrong.push(q)}return r}""", t["id"])
        if res["title"] != t["topic"]: issue(name + " does not open")
        if sorted(res["buttons"]) != sorted(q for q in t["qs"] if q in ids): issue(name + " is missing question buttons")
        for j in res["dead"]: issue("%s contents link %s goes nowhere" % (name, j))
        for q in res["wrong"]: issue("%s button for %s opens a different question" % (name, q))
    for e in pg.evaluate("__JJ.libEntries()"):
        if placed.count(e) != 1: issue("library write-up %s is shown %d times, expected once" % (e, placed.count(e)))
    for e in sorted(set(errors))[:5]: issue("Medical Library script error: " + e)
    pg.close()

def check_planner(browser, base, ROOT, issue, note):
    errors = []; pg = open_site(browser, base, ROOT, errors)
    res = pg.evaluate("""()=>{const out=[],P=window.__JJP,S=window.JJ_SCHED||{};
      const ev=Object.values(S).flatMap(s=>s.ev).filter(e=>e.k==='class');
      for(const e of ev){const l=P.lectureFor(e);if(l){const c=__JJ.chapters[l.key];if(!c||!c.ids.length)out.push('planner class "'+e.x+'" links to a lecture that does not exist')}}
      for(const [k,v] of Object.entries(P.LINK_FIX)){if(!v)continue;const e=ev.find(e=>e.c+'|'+e.x===k);
        if(!e) out.push('planner link fix "'+k+'" matches no class');else{const l=P.lectureFor(e);if(!l||l.name!==v)out.push('planner class "'+e.x+'" should open "'+v+'" but does not')}}
      const VD=(window.JJ_VIDS||{}).MD1||{V:{},S:[]};
      for(const s of VD.S) for(const L of s.L) for(const it of L.i){for(const k of (Array.isArray(it)?it.slice(1):[it])){const id=String(k).split('|')[0];if(!VD.V[id])out.push('planner video list "'+L.t+'" names a missing entry '+id)}}
      const urls=Object.values(VD.V).map(v=>v.split('|')).filter(a=>a[0]==='G').map(a=>a[2]).concat(VD.S.filter(s=>s.guide).map(s=>s.guide[1]));
      return {out,urls,n:ev.length}}""")
    for m in res["out"]: issue(m)
    if not res["n"]: issue("planner schedule did not load")
    for e in sorted(set(errors))[:5]: issue("Study Planner script error: " + e)
    pg.close()
    for u in sorted(set(res["urls"])):
        if not u.startswith("https://"): issue("planner guide link is not a web address: %s" % u[:60]); continue
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=20)
            if "accounts.google.com" in r.geturl(): issue("planner guide asks students to sign in: %s" % u[:90])
        except urllib.error.HTTPError as e:
            if e.code in (401, 404, 410): issue("planner guide link is broken (%d): %s" % (e.code, u[:90]))
            else: note("guide link could not be checked here (%d)" % e.code)
        except Exception: note("guide link could not be reached from here")

def check_related(browser, base, ROOT, issue):
    errors = []; pg = open_site(browser, base, ROOT, errors)
    man = pg.evaluate("window.JJ_FU_MANIFEST||{}"); ids = set(pg.evaluate("__JJ.Q.map(q=>q.id)"))
    pg.evaluate("window.JJ_FU=window.JJ_FU||{}")
    for f in sorted({m["file"].split("?")[0] for m in man.values()}):
        if not os.path.exists(os.path.join(ROOT, f)): issue("related-question file %s is missing" % f); continue
        pg.add_script_tag(url=base + f)
    got = pg.evaluate("""()=>{const o={};for(const [k,v] of Object.entries(window.JJ_FU))o[k]=((v&&v.q)||[]).map(r=>{
      const c=r.c||[];return {n:c.length,ok:typeof r.a!=='number'||(r.a>=0&&r.a<c.length),text:!!(r.s||r.q)}});return o}""")
    for m in man.values():
        for q, n in m["n"].items():
            if q not in ids: issue("related questions are listed for %s, which does not exist" % q)
            have = got.get(q)
            if have is None: issue("related questions for %s do not load" % q); continue
            if len(have) != n: issue("%s lists %d related questions but %d load" % (q, n, len(have)))
            if any(not r["ok"] for r in have): issue("%s has a related question whose answer key points at no choice" % q)
    pg.close()

def run(browser, base, ROOT, add):
    try: sys.stdout.reconfigure(line_buffering=True)
    except Exception: pass
    notes = set()
    note = lambda m: notes.add(m)
    issue = lambda m: add("student", m)
    t = time.time()
    def step(name, fn, *a):
        nonlocal t
        r = fn(browser, base, ROOT, issue, *a); print("  %s checked (%d s)" % (name, time.time() - t)); t = time.time(); return r
    step("questions", check_questions); step("medical library", check_library); step("related questions", check_related)
    step("study planner", check_planner, note); n = step("3D links", check_3d, note)
    for m in sorted(notes): print("Note:", m)
    print("Followed %d different 3D links" % n)
