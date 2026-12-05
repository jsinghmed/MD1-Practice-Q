"""Post what a Claude session is working on, so the SAMS office can show it live.

Writes live.json on the separate `live` branch (never main, so no checks run and the site does not redeploy).
SAMS reads it every few seconds and moves the matching robot.

  python tests/live_status.py --desk sams --robot Mechanic --task "Fix: missing figure on Lecture 18" "Reading the check results"
  python tests/live_status.py --desk sams "Running the Figures check"            # next step of the same task
  python tests/live_status.py --desk sams --done "Fixed and pushed quietly"      # task finished
  python tests/live_status.py --desk sams --idle                                 # nothing going on

Desks: qbank, sams, usmle, sehajleen. Robots: Builder, Bug Catcher, Mechanic, Second Opinion, Guard, Librarian.
The file is public: no names, emails, keys or student information. Failures never stop the real work.
"""
import argparse, datetime, json, os, subprocess, sys, tempfile, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROBOTS = ["Builder", "Bug Catcher", "Mechanic", "Second Opinion", "Guard", "Librarian"]
DESKS = ["qbank", "sams", "usmle", "sehajleen"]

def git(*a, cwd=None, check=True):
    return subprocess.run(["git", *a], cwd=cwd, check=check, capture_output=True, text=True, timeout=60)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--desk", required=True, choices=DESKS)
    ap.add_argument("--robot", choices=ROBOTS)
    ap.add_argument("--task", help="start a new task with this title")
    ap.add_argument("--done", action="store_true", help="the task is finished")
    ap.add_argument("--idle", action="store_true", help="nothing in progress")
    ap.add_argument("step", nargs="?", default="")
    o = ap.parse_args()
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    clip = lambda s: " ".join(str(s).split())[:160]

    url = git("remote", "get-url", "origin", cwd=ROOT).stdout.strip()
    work = os.path.join(tempfile.gettempdir(), "jjqbank-live")
    for attempt in range(4):
        if not os.path.isdir(os.path.join(work, ".git")):
            subprocess.run(["rm", "-rf", work])
            git("clone", "-q", "--depth", "1", "--branch", "live", url, work, check=False)
            if not os.path.isdir(os.path.join(work, ".git")):           # first use: create the branch
                os.makedirs(work, exist_ok=True); git("init", "-q", cwd=work); git("checkout", "-q", "-b", "live", cwd=work)
                git("remote", "add", "origin", url, cwd=work)
        else:
            git("fetch", "-q", "--depth", "1", "origin", "live", cwd=work, check=False)
            git("reset", "-q", "--hard", "origin/live", cwd=work, check=False)
        path = os.path.join(work, "live.json")
        try: data = json.load(open(path, encoding="utf-8"))
        except Exception: data = {}
        data.setdefault("about", "Live status for the SAMS office, written by tests/live_status.py. Public: no names, emails or keys.")
        w = data.setdefault("work", {})
        cur = w.get(o.desk, {})
        if o.task: cur = {"task": clip(o.task), "steps": []}
        if o.robot: cur["robot"] = o.robot
        cur.setdefault("robot", {"qbank": "Builder", "usmle": "Librarian", "sehajleen": "Builder"}.get(o.desk, "Mechanic"))
        cur["state"] = "idle" if o.idle else "done" if o.done else "working"
        if o.idle: cur.update(task="", steps=[])
        if o.step:
            cur["step"] = clip(o.step)
            cur.setdefault("steps", []).append({"t": now, "text": clip(o.step)}); cur["steps"] = cur["steps"][-12:]
        cur["t"] = now
        w[o.desk] = cur
        text = clip(o.step or ("Started: " + o.task if o.task else "Idle" if o.idle else "Done"))
        data.setdefault("feed", []).append({"t": now, "desk": o.desk, "robot": cur["robot"], "state": cur["state"], "task": cur.get("task", ""), "text": text})
        data["feed"] = data["feed"][-60:]
        data["updated"] = now
        json.dump(data, open(path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
        git("add", "live.json", cwd=work)
        git("-c", "user.name=JJ QBank live", "-c", "user.email=live@jjqbank.invalid", "commit", "-q", "-m", "live: " + text, cwd=work, check=False)
        if git("push", "-q", "origin", "HEAD:live", cwd=work, check=False).returncode == 0:
            print("live:", o.desk, cur["state"], "-", text); return
        time.sleep(2 + attempt * 2)                                      # someone else posted: start again from theirs
    print("live status not posted (could not push); carry on with the work", file=sys.stderr)

if __name__ == "__main__":
    try: main()
    except Exception as e: print("live status not posted:", e, file=sys.stderr)
