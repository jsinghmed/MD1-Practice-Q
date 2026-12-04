"""Live-site monitor for jjqbank.com (runs from GitHub Actions every hour).

Checks what the repo checks cannot: the site people actually load.
  1. the home page loads over HTTPS with no browser errors
  2. every script and stylesheet the page asks for loads (no 404s)
  3. the deployed version matches the repo, so a push did not get stuck
  4. version.json and a sample of figures load

Usage: python tests/live.py [base_url]   (default https://jjqbank.com)
Exit code 1 and a plain-words list when something is wrong.
"""
import json, os, re, sys, time, random, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = (sys.argv[1] if len(sys.argv) > 1 else os.environ.get("LIVE_URL", "https://jjqbank.com")).rstrip("/")
problems = []

def get(path, tries=3):
    url = path if path.startswith("http") else f"{BASE}/{path.lstrip('/')}"
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "JJQBank-monitor", "Cache-Control": "no-cache"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            if e.code < 500: return e.code, b""
            err = e.code
        except Exception as e:
            err = str(e)
        time.sleep(5 * (i + 1))
    return err, b""

# 1-2. Home page and every file it references
st, body = get("/?nocache=%d" % time.time())
if st != 200:
    problems.append(f"Home page did not load (got {st}).")
    html = ""
else:
    html = body.decode("utf-8", "replace")
    refs = set(re.findall(r'<script[^>]+src="([^"]+)"', html)) | set(re.findall(r'<link[^>]+href="([^"]+\.css[^"]*)"', html))
    for ref in sorted(refs):
        if ref.startswith(("http:", "https:", "//")) or "'" in ref: continue   # outside services, built-at-runtime URLs
        s, _ = get(ref.split("#")[0])
        if s != 200: problems.append(f"File missing on the live site: {ref} (got {s}).")

# 3. Deploy freshness: live JJ_VERSION / JJ_BUILD vs the repo
def stamp(text, name):
    m = re.search(r'const %s = "([^"]+)"' % name, text); return m.group(1) if m else None
repo_html = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
if html:
    for name in ("JJ_VERSION", "JJ_BUILD"):
        live, repo = stamp(html, name), stamp(repo_html, name)
        if repo and live != repo:
            problems.append(f"Live {name} is {live} but the repo has {repo}: the last push may not have deployed.")

# 4. version.json and a sample of figures
s, vj = get("version.json?nocache=%d" % time.time())
if s != 200: problems.append(f"version.json did not load (got {s}).")
else:
    try: json.loads(vj)
    except Exception: problems.append("version.json is not valid JSON on the live site.")
figs = []
for root, _, files in os.walk(os.path.join(ROOT, "figs")):
    figs += [os.path.relpath(os.path.join(root, f), ROOT) for f in files if f.endswith((".jpg", ".png", ".svg"))]
for f in random.Random(int(time.time() // 3600)).sample(figs, min(15, len(figs))):
    s, _ = get(f)
    if s != 200: problems.append(f"Figure missing on the live site: {f} (got {s}).")

# 1. Browser errors on the live page (login screen; no sign-in)
if html:
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b = p.chromium.launch(); pg = b.new_page()
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("response", lambda r: errs.append(f"{r.status} {r.url}") if r.status >= 400 and BASE.split("//")[1] in r.url else None)
            pg.goto(BASE + "/", wait_until="load", timeout=60000); pg.wait_for_timeout(6000)
            b.close()
        for e in errs[:10]: problems.append(f"Browser error on the live site: {e[:200]}")
    except ImportError:
        print("note: playwright not installed, browser check skipped")

if problems:
    print("LIVE SITE PROBLEMS (%s):" % BASE)
    for p_ in problems: print(" - " + p_)
    with open(os.environ.get("GITHUB_STEP_SUMMARY", os.devnull), "a") as f:
        f.write("### Live site problems\n" + "\n".join("- " + p_ for p_ in problems) + "\n")
    sys.exit(1)
print("Live site OK: %s" % BASE)
