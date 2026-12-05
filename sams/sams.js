// SAMS office: owner-only view of JJ QBank's real check results. Shows only what it can actually read.
(function(){
"use strict";
const $ = id => document.getElementById(id);
const REPO = "https://api.github.com/repos/jsinghmed/MD1-Practice-Q";
const WEB = "https://github.com/jsinghmed/MD1-Practice-Q";
const STEPS = ["Code syntax","Question quality","Saved progress","Figures","Pages load","Student walkthrough"];
const GROUP = ["syntax","questions","progress","figures","pages","student"];
const COLOR = {ok:"#16a34a", bad:"#dc2626", warn:"#d97706", off:"#9ca3af"};
const A = [
 {n:"Builder", f:"blue-agent", j:"Watches updates", c:"#2563eb"},
 {n:"Bug Catcher", f:"green-agent", j:"Uses the site like a student", c:"#16a34a", s:[4,5]},
 {n:"Mechanic", f:"orange-agent", j:"Watches code and page size", c:"#ea8a1a", s:[0]},
 {n:"Second Opinion", f:"purple-agent", j:"Claude medical reviewer", c:"#7c3aed", review:true},
 {n:"Guard", f:"red-agent", j:"Protects saved progress", c:"#dc2626", s:[2]},
 {n:"Librarian", f:"yellow-agent", j:"Question quality and figures", c:"#d49b00", s:[1,3]},
 {n:"Dr. Sage", j:"AI study advisor (fictional; no USMLE or NBME affiliation)", c:"#0f766e", sage:true}
];
const D = {steps:STEPS.map(()=>null), problems:[], commits:null, runs:null, tree:null, run:null, running:false, errors:[]};
const LOG = [];
let cur = 0, tab = "terminal", who = "";

// everything from outside the page is added as text, never as HTML
function el(tag, props, ...kids){
  const e = document.createElement(tag);
  Object.entries(props||{}).forEach(([k,v])=>{ if (k==="on") e.onclick = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); });
  kids.flat().forEach(k=>{ if (k!==null && k!==undefined && k!==false) e.append(k); });
  return e;
}
const dot = c => el("span", {className:"dot", style:"background:"+c+";margin-top:5px"});
const link = (text, href, cls="btn") => el("a", {className:cls, href, target:"_blank", rel:"noopener"}, text);
const button = (text, on, cls="btn") => el("button", {className:cls, type:"button", on}, text);
const when = t => new Date(t).toLocaleString([], {month:"short", day:"numeric", hour:"numeric", minute:"2-digit"});
const first = m => String(m).split("\n")[0];
function log(m){ LOG.push(new Date().toLocaleTimeString() + "  " + m); if (tab==="terminal") draw(); }
let toastT; function toast(m){ $("toast").textContent = m; $("toast").hidden = false; clearTimeout(toastT); toastT = setTimeout(()=>$("toast").hidden = true, 2600); }
function copy(text, msg){
  const done = ()=>toast(msg || "Copied. Paste it to Claude."), show = ()=>modal("Copy this and paste it to Claude", el("pre", {}, text));
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, show); else show();
}
const fixText = p => `Fix this JJ QBank problem found by SAMS: [${STEPS[GROUP.indexOf(p.group)]||p.group}] ${p.text}. Read CLAUDE.md first, keep everyone's saved progress, and ask me before changing any answer key.`;
function modal(title, ...body){ $("dtitle").textContent = title; $("dbody").replaceChildren(...body.flat()); if (!$("dlg").open) $("dlg").showModal(); }

// ---------- data ----------
async function get(url, fresh){
  const key = "sams:"+url;
  if (!fresh) try { const c = JSON.parse(sessionStorage.getItem(key)); if (c && Date.now()-c.t < 120000) return c.v; } catch(e) {}
  const r = await fetch(url, {cache:"no-store"});
  if (!r.ok) throw new Error(r.status===403||r.status===429 ? "GitHub's hourly limit was reached. Try again later." : "Couldn't read GitHub (" + r.status + ").");
  const v = await r.json(); try { sessionStorage.setItem(key, JSON.stringify({t:Date.now(), v})); } catch(e) {}
  return v;
}
function fail(what, e){ D.errors.push(what); log(what + ": " + e.message); }
async function load(fresh){
  D.errors = []; $("sync").textContent = "Loading…"; log("Reading the latest results…");
  const local = [
    fetch("version.json", {cache:"no-store"}).then(r=>r.json()).then(v=>{ D.version = v.v; $("ver").textContent = v.v; }).catch(()=>$("ver").textContent = "Unavailable"),
    fetch("index.html", {cache:"no-store"}).then(r=>{ if (!r.ok) throw 0; return r.blob(); }).then(b=>{ D.size = Math.round(b.size/1024); $("sz").textContent = D.size + " KB"; }).catch(()=>$("sz").textContent = "Unavailable"),
    fetch("CLAUDE.md", {cache:"no-store"}).then(r=>{ $("rb").textContent = r.ok ? "In place" : "Missing"; }).catch(()=>$("rb").textContent = "Unavailable"),
    fetch("tests/baseline.json", {cache:"no-store"}).then(r=>r.json()).then(b=>{ D.known = b.known || {}; D.total = Object.keys(b.questions||{}).length; }).catch(()=>D.known = null)
  ];
  const commits = get(REPO+"/commits?per_page=30", fresh).then(c=>{ D.commits = c.map(x=>({sha:x.sha, msg:first(x.commit.message), t:x.commit.author && x.commit.author.date, url:x.html_url})); }).catch(e=>fail("Updates", e));
  const tree = get(REPO+"/git/trees/main?recursive=1", fresh).then(t=>{ D.tree = t.tree; }).catch(e=>{ fail("File list", e); $("tree").textContent = "File list unavailable."; });
  const runs = (async()=>{
    D.runs = (await get(REPO+"/actions/workflows/checks.yml/runs?branch=main&per_page=15", fresh)).workflow_runs;
    D.running = !!(D.runs[0] && D.runs[0].status !== "completed");
    D.run = D.runs.find(r=>r.status==="completed" && r.conclusion!=="cancelled") || null;
    if (!D.run) return;
    const job = (await get(D.run.jobs_url, fresh)).jobs[0];
    D.steps = STEPS.map(n=>{ const s = job.steps.find(x=>x.name===n); return s ? s.conclusion : null; });
    D.notes = await get(job.check_run_url+"/annotations?per_page=100", fresh).catch(()=>null);
  })().catch(e=>fail("Check results", e));
  const review = fetch("tests/review.json", {cache:"no-store"}).then(r=>r.ok ? r.json() : null).then(v=>{ D.review = v; }).catch(()=>{ D.review = null; });
  await Promise.all([...local, review, commits, tree, runs]);
  collect(); paint();
  $("sync").textContent = D.errors.length ? "Some data couldn't be read" : "Updated " + new Date().toLocaleTimeString();
  $("onl").textContent = D.errors.length ? "Partly read" : "Online"; document.querySelector("#online .dot").style.background = D.errors.length ? COLOR.warn : COLOR.ok;
  STEPS.forEach((n,k)=>log(n + ": " + stepText(k)));
}
// problems = new failures reported by the last run, plus known ones listed in the baseline
function collect(){
  const out = [], seen = new Set();
  const add = (group, text, isNew) => { const k = group+"|"+text; if (!seen.has(k)) { seen.add(k); out.push({group, text, isNew}); } };
  (D.notes||[]).forEach(n=>{ const m = /^SAMS (new|known) (\w+)$/.exec(n.title||""); if (m) add(m[2], n.message.replace(/^\w+: /,""), m[1]==="new"); });
  if (!D.notes) Object.entries(D.known||{}).forEach(([g,list])=>list.forEach(t=>add(g, t, false)));   // fallback only: a fixed problem stays in the baseline
  D.steps.forEach((c,k)=>{ if (c==="failure" && !out.some(p=>p.isNew && p.group===GROUP[k])) add(GROUP[k], "This check failed. Open the full report for details.", true); });
  D.problems = out.sort((a,b)=>b.isNew-a.isNew);
}
const stepText = k => D.steps[k]==="success" ? "Passed" : D.steps[k]==="failure" ? "Failed" : D.steps[k] ? "Did not run" : "No result yet";
const stepColor = k => D.steps[k]==="success" ? COLOR.ok : D.steps[k]==="failure" ? COLOR.bad : COLOR.off;
const since = h => (D.commits||[]).filter(c=>Date.now()-new Date(c.t) < h*36e5);
const reviewed = () => D.review && D.review.last ? D.review : null;
const waiting = () => ((reviewed()||{}).findings||[]).filter(f=>!f.fixed);
function agentColor(a){
  if (a.review) return !reviewed() ? COLOR.off : waiting().length ? COLOR.warn : COLOR.ok;
  if (a.sage) return reviewed() && D.review.suggestion ? COLOR.ok : COLOR.off;
  if (!a.s) return D.commits ? COLOR.ok : COLOR.off;
  if (a.s.some(k=>D.steps[k]==="failure")) return COLOR.bad;
  if (a.s.some(k=>D.steps[k]!=="success")) return COLOR.off;
  return D.problems.some(p=>a.s.some(k=>GROUP[k]===p.group)) ? COLOR.warn : COLOR.ok;
}

// ---------- live: what Claude sessions are doing right now (tests/live_status.py writes live.json on the "live" branch) ----------
// Polled with conditional requests: an unchanged answer (304) does not use up GitHub's hourly limit.
const LIVE = {data:null, seen:"", head:"", err:false};
const FRESH = 30*60*1000;                       // a step older than 30 minutes is shown as "last seen", not "working"
const liveNow = () => Object.entries((LIVE.data && LIVE.data.work) || {}).filter(([k,w])=>w.state==="working" && Date.now()-new Date(w.t) < FRESH);
const ago = t => { const m = Math.max(0, Math.round((Date.now()-new Date(t))/60000)); return m < 1 ? "just now" : m < 60 ? m + " min ago" : when(t); };
async function poll(url, raw){
  const r = await fetch(url, {cache:"no-cache", headers: raw ? {Accept:"application/vnd.github.raw+json"} : {}});
  if (!r.ok) throw new Error(r.status); return raw ? r.text() : r.json();
}
async function livePoll(){
  if (document.hidden || $("app").hidden) return;
  try {
    const v = JSON.parse(await poll(REPO + "/contents/live.json?ref=live", true)); LIVE.err = false;
    if (JSON.stringify(v) !== JSON.stringify(LIVE.data)) {
      const fresh = (v.feed||[]).filter(f=>f.t > LIVE.seen);
      if (LIVE.seen) fresh.forEach(f=>log(`[${f.robot}] ${f.text}`));
      LIVE.seen = (v.feed||[]).reduce((m,f)=>f.t > m ? f.t : m, LIVE.seen);
      LIVE.data = v; paintLive(); if (!$("hq").hidden && H.data) paintHQ();
    }
  } catch(e) { if (!LIVE.err) { LIVE.err = true; paintLive(); } }
}
async function headPoll(){
  if (document.hidden || $("app").hidden) return;
  try {
    const c = (await poll(REPO + "/commits?per_page=1"))[0]; if (!c) return;
    if (LIVE.head && c.sha !== LIVE.head) { log("New update landed: " + first(c.commit.message)); toast("New update landed"); load(true); if (!$("hq").hidden) hq(true); }
    LIVE.head = c.sha;
    if (D.running) { D.runs = (await poll(REPO + "/actions/workflows/checks.yml/runs?branch=main&per_page=3")).workflow_runs;
      if (D.runs[0] && D.runs[0].status === "completed") { D.running = false; load(true); } }
  } catch(e) {}
}
function paintLive(){
  const now = liveNow(), bar = $("livebar"); if (!bar) return;
  const busy = new Map(now.map(([k,w])=>[w.robot, w.step || w.task]));
  if (D.running) busy.set("Bug Catcher", busy.get("Bug Catcher") || "Running the site checks on GitHub");
  document.querySelectorAll("#room .bot").forEach(b=>{
    const name = A[+b.dataset.a].n, step = busy.get(name); b.classList.toggle("busy", !!step);
    b.querySelectorAll(".bubble").forEach(x=>x.remove());
    if (!step) return;
    const tag = b.querySelector(".nametag"), m = /translate\(([-\d.]+),([-\d.]+)\)/.exec(tag.getAttribute("transform")||""); if (!m) return;
    const t = step.length > 46 ? step.slice(0,45) + "…" : step, w = t.length*15.5 + 44;
    const g = document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("class","bubble"); g.setAttribute("transform", `translate(${m[1]},${+m[2]-58})`);
    const r = document.createElementNS("http://www.w3.org/2000/svg","rect"); Object.entries({x:-w/2, y:-40, width:w, height:50, rx:14, fill:"#fff", stroke:A[+b.dataset.a].c, "stroke-width":3}).forEach(([k,v])=>r.setAttribute(k,v));
    const x = document.createElementNS("http://www.w3.org/2000/svg","text"); Object.entries({y:-7, "text-anchor":"middle", "font-size":27, "font-weight":600, fill:"#111827"}).forEach(([k,v])=>x.setAttribute(k,v)); x.textContent = t;
    g.append(r, x); b.firstElementChild.append(g);
  });
  const feed = (LIVE.data && LIVE.data.feed) || [], last = feed[feed.length-1];
  bar.replaceChildren(el("span",{className:"ldot" + (busy.size ? " on" : "")}), el("b",{}, busy.size ? "LIVE" : "Live"),
    el("span",{}, LIVE.err && !LIVE.data ? "No live activity posted yet"
      : busy.size ? [...busy].map(([r,t])=>r + ": " + t).join(" · ")
      : last ? "All robots idle · last: " + last.robot + ", " + last.text + " (" + ago(last.t) + ")" : "All robots idle"));
}
function liveFeed(){
  const feed = ((LIVE.data && LIVE.data.feed) || []).slice().reverse();
  modal("Live activity", el("p",{}, "What Claude sessions post as they work. It updates on its own every few seconds."),
    ...(liveNow().map(([k,w])=>row(COLOR.warn, `${w.robot} is working: ${w.task || w.step}`, deskLabel(k) + " · " + ago(w.t)))),
    ...(feed.length ? feed.slice(0,40).map(f=>row(f.state==="working" ? "#2563eb" : f.state==="done" ? COLOR.ok : COLOR.off, `${f.robot}: ${f.text}`, (f.task ? f.task + " · " : "") + deskLabel(f.desk) + " · " + ago(f.t))) : [el("p",{}, "Nothing posted yet.")]));
}
const deskLabel = k => ({qbank:"JJ QBank", sams:"SAMS site", usmle:"USMLE questions", sehajleen:"Sehajleen Step"})[k] || k;
setInterval(livePoll, 10000); setInterval(headPoll, 30000);
document.addEventListener("visibilitychange", ()=>{ if (!document.hidden) { livePoll(); headPoll(); } });

// ---------- screen ----------
function paint(){
  $("chklist").replaceChildren(...STEPS.map((n,k)=>button([], ()=>openProblems(GROUP[k]), "chk")).map((b,k)=>{ b.append(el("span",{className:"dot",style:"background:"+stepColor(k)}), el("span",{},STEPS[k]), el("span",{},stepText(k))); return b; }));
  $("when").textContent = D.run ? when(D.run.updated_at) + (D.running ? " · new run in progress" : "") : "—";
  if (D.run) $("run").href = D.run.html_url;
  $("pcount").textContent = D.problems.length;
  const nn = D.problems.filter(p=>p.isNew).length;
  $("sprob").textContent = D.run ? `⊘ ${nn} new  △ ${D.problems.length-nn} known` : "No results yet";
  $("today").textContent = D.commits ? since(24).length + (since(24).length===30 ? "+" : "") : "Unavailable";
  document.querySelectorAll(".bot").forEach(b=>b.querySelector(".state").setAttribute("fill", agentColor(A[+b.dataset.a])));
  $("so").textContent = reviewed() ? `${(D.review.reviewed||0).toLocaleString()} questions reviewed` : "No review yet";
  $("sg").textContent = reviewed() && D.review.suggestion ? "Suggestion waiting" : "No suggestion yet";
  drawTree(); draw(); show(cur); paintLive();
}
let only = null;
function setTab(t, group=null){ tab = t; only = group; document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("on", b.dataset.tab===t)); draw(); }
function openProblems(group){ setTab("problems", group); $("bottom").scrollIntoView({block:"nearest"}); }
const row = (color, title, sub, ...side) => el("div",{className:"row"}, dot(color), el("div",{className:"grow"}, title, sub && el("small",{},sub)), ...side);
function problemRow(p){ return row(p.isNew?COLOR.bad:COLOR.warn, p.text, (p.isNew?"New":"Known") + " · " + (STEPS[GROUP.indexOf(p.group)]||p.group), button("Copy fix request", ()=>copy(fixText(p)))); }
function reportLines(){
  const failed = STEPS.filter((n,k)=>D.steps[k]==="failure"), passed = D.steps.filter(s=>s==="success").length;
  const nn = D.problems.filter(p=>p.isNew).length, day = since(24);
  return [
    D.run ? `Checks: ${passed} of ${STEPS.length} passed on the run from ${when(D.run.updated_at)}.` : "Checks: no result could be read.",
    failed.length ? "Needs attention: " + failed.join(", ") + "." : D.run ? "No check is failing." : "",
    `Problems: ${nn} new, ${D.problems.length-nn} known.`,
    D.commits ? `Changes in the last 24 hours: ${day.length}${day.length===30?" or more":""}.` : "Changes: unavailable.",
    ...day.slice(0,8).map(c=>"• " + c.msg),
    D.total ? `Questions tracked for saved progress: ${D.total.toLocaleString()}.` : ""
  ].filter(Boolean);
}
function draw(){
  const p = $("panel"); let kids = [];
  if (tab==="terminal") kids = LOG.slice(-200).map(l=>el("div",{className:"logline"},l));
  if (tab==="report") kids = [...reportLines().map(l=>el("div",{className:"logline"},l)), el("div",{className:"btns"}, button("Copy report", ()=>copy("JJ QBank daily report from SAMS\n" + reportLines().join("\n"))))];
  if (tab==="runs") kids = (D.runs||[]).map(r=>row(r.conclusion==="success"?COLOR.ok:r.conclusion==="failure"?COLOR.bad:COLOR.off, first(r.display_title||r.name), `${r.event==="schedule"?"Nightly run":r.event==="push"?"After an update":"Manual run"} · ${when(r.created_at)} · ${r.conclusion||r.status}`, link("Open ↗", r.html_url)));
  if (tab==="history") kids = (D.commits||[]).map(c=>row(A[0].c, c.msg, c.t && when(c.t), link("Open ↗", c.url)));
  if (tab==="problems") {
    const list = D.problems.filter(x=>!only || x.group===only);
    kids = [only && el("div",{className:"btns"}, button("Show all problems", ()=>setTab("problems"))), ...list.map(problemRow)];
    if (!list.length) kids.push(el("div",{className:"logline"}, D.run ? "No problems listed" + (only?" for this check.":".") : "No results could be read yet."));
  }
  if (!kids.length) kids = [el("div",{className:"logline"},"Nothing to show yet.")];
  p.replaceChildren(...kids.filter(Boolean));
  p.scrollTop = tab==="terminal" ? p.scrollHeight : 0;
}
function show(i){
  cur = i; const a = A[i], out = [], line = t => out.push(el("p",{},t)), btns = [];
  $("aname").textContent = a.n; $("aname").style.color = a.c; $("ajob").textContent = a.j;
  if (i===0) {
    const c = D.commits && D.commits[0];
    line(c ? "Latest update: " + c.msg : "Couldn't read the latest update.");
    if (c) line(`${when(c.t)} · ${since(24).length} in the last 24 hours`);
    btns.push(button("See all updates", ()=>setTab("history")), button("Daily report", ()=>setTab("report")));
  } else if (a.s) {
    a.s.forEach(k=>line(STEPS[k] + ": " + stepText(k)));
    const mine = D.problems.filter(p=>a.s.some(k=>GROUP[k]===p.group));
    line(mine.length ? mine.length + " problem" + (mine.length>1?"s":"") + " listed. First: " + mine[0].text : D.run ? "Nothing listed to fix." : "");
    if (i===2 && D.size) line("index.html is " + D.size + " KB.");
    if (i===4) line(D.total ? D.total.toLocaleString() + " questions are tracked, so a moved or deleted one gets caught." : "");
    btns.push(button("Show problems", ()=>openProblems(a.s.length===1 ? GROUP[a.s[0]] : null)));
    if (mine.length) btns.push(button("Copy fix request", ()=>copy(mine.map(fixText).join("\n"))));
  } else if (a.review) {
    const r = reviewed(), w = waiting();
    if (!r) line("No medical review has been recorded yet.");
    else {
      line(`${(r.reviewed||0).toLocaleString()} questions reviewed. Last review: ${r.last}.`);
      line(w.length ? `${w.length} waiting for your approval. First: ${w[0].id} ${w[0].text}` : "Nothing is waiting for your approval.");
      if (w.length) btns.push(button("Show all", ()=>modal("Waiting for your approval", w.map(f=>row(COLOR.warn, f.id+" "+f.text, "Medical review")))), button("Copy approval request", ()=>copy("Second Opinion findings I want to go through, one at a time, before anything changes:\n"+w.map(f=>f.id+": "+f.text).join("\n"))));
    }
    btns.push(button("Ask Claude to review now", ()=>copy("Run the SAMS routine now: read tests/ROUTINE.md in JJ QBank and follow it.")));
  } else {
    const tip = reviewed() && D.review.suggestion;
    line(tip ? tip : "No suggestion yet.");
    if (tip) btns.push(button("Copy approval", ()=>copy("I approve this Dr. Sage suggestion for JJ QBank. Read CLAUDE.md first: " + tip)));
    btns.push(button("Ask Claude for a suggestion", ()=>copy("Act as Dr. Sage from my JJ QBank rulebook. Read CLAUDE.md, look at the site, and give me one small, specific, measurable improvement. Don't change anything until I approve.")));
  }
  $("arep").replaceChildren(...out.filter(p=>p.textContent), el("div",{className:"btns"},btns));
  document.querySelectorAll(".bot").forEach(b=>b.classList.toggle("sel", +b.dataset.a===i));
}
// ---------- explorer ----------
const OPEN = new Set(["ws","ws/agents","ws/databases","ws/vault","ws/vault/raw","ws/vault/vaults","ws/vault/JJQBANK","ws/checks","ws/docs"]);
const ICON = {folder:"M3 6h6l2 2h10v11H3z", file:"M6 3h8l4 4v14H6zM9 11h6M9 15h6"};
function icon(k){ const n = "http://www.w3.org/2000/svg", v = document.createElementNS(n,"svg"), p = document.createElementNS(n,"path"); v.setAttribute("viewBox","0 0 24 24"); p.setAttribute("d", ICON[k]); v.append(p); return v; }
const fileURL = p => WEB + "/blob/main/" + p.split("/").map(encodeURIComponent).join("/");
function agentBadge(a){
  const c = agentColor(a);
  if (c===COLOR.off) return ["–", c, "No result yet"];
  if (a.s) { const n = D.problems.filter(p=>a.s.some(k=>GROUP[k]===p.group)).length; if (n) return [String(n), c, n+" listed"]; }
  if (a.review && waiting().length) return [String(waiting().length), c, "waiting for approval"];
  return c===COLOR.bad ? ["!", c, "Failing"] : ["✓", c, "All clear"];
}
function model(){
  const files = D.tree || [], byPath = Object.fromEntries(files.map(f=>[f.path,f]));
  const leaf = (path, name, badge) => byPath[path] && {name:name||path.split("/").pop(), icon:"file", title:path, badge, run:()=>openFile(byPath[path])};
  const folder = (name, kids, extra) => Object.assign({name, icon:"folder", kids:kids.filter(Boolean)}, extra);
  const matching = re => files.filter(f=>f.type==="blob" && re.test(f.path)).map(f=>leaf(f.path, f.path));
  const dir = p => folder(p, matching(new RegExp("^"+p+"/")));
  const real = (function build(prefix){ return files.filter(f=>f.path.startsWith(prefix) && !f.path.slice(prefix.length).includes("/")).sort((a,b)=>(a.type!=="tree")-(b.type!=="tree") || a.path.localeCompare(b.path))
    .map(f=>f.type==="tree" ? folder(f.path.slice(prefix.length), [], {lazy:()=>build(f.path+"/")}) : leaf(f.path)); });
  const ok = x => x ? ["✓", COLOR.ok, "Read"] : ["–", COLOR.off, "Not read"];
  const checkRows = STEPS.map((n,k)=>({name:n, icon:"file", badge:[D.steps[k]==="success"?"✓":D.steps[k]==="failure"?"!":"–", stepColor(k), stepText(k)], run:()=>openProblems(GROUP[k])}));
  return [
    folder("SAMS-WORKSPACE", [
      folder("agents", A.slice(0,6).map((a,i)=>({name:a.f, dot:a.c, title:a.n+": "+a.j, badge:agentBadge(a), run:()=>show(i)}))),
      folder("workflows", [{name:"Run checks ↗", icon:"file", run:()=>window.open(WEB+"/actions/workflows/checks.yml","_blank","noopener")}, ...checkRows]),
      folder("databases", [leaf("tests/baseline.json", "baseline.json", ok(D.total)), leaf("version.json", "version.json", ok(D.version)), leaf("tests/review.json", "review.json", ok(reviewed()))]),
      folder("vault", [
        folder("raw", [dir("tests"), dir("followups"), dir("figs")]),
        folder("vaults", [folder("questions", matching(/^(fbs|crs|msk)-[a-z]+\.js$|^(anatomy|biochemistry|embryology|histology-review|physiology)\.js$/)), folder("guides", matching(/^guide-.*\.pdf$/)), folder("3D tools", matching(/(-3d|cardiac-ap|cardiac-cycle|gfr|function-curves|spirometry|starling|murmurs|brachial-plexus|limb-movements)[^/]*\.html$/))]),
        folder("JJQBANK", [leaf("index.html", "frontend"), leaf("auth.js", "sign-in"), leaf("README.md", "Welcome")])
      ]),
      folder("checks", [leaf("tests/check.py"), leaf("tests/student.py"), leaf(".github/workflows/checks.yml", "checks.yml")]),
      folder("docs", [leaf("CLAUDE.md"), leaf("README.md"), leaf("sams.html"), leaf("admin.html")]),
      folder("all files", real(""))
    ], {id:"ws", head:true}),
    folder("OUTLINE", A.map((a,i)=>({name:a.n, dot:a.c, run:()=>show(i)})), {head:true}),
    folder("TIMELINE", (D.commits||[]).slice(0,12).map(c=>({name:c.msg, icon:"file", title:(c.t?when(c.t)+" · ":"")+c.msg, run:()=>window.open(c.url,"_blank","noopener")})), {head:true})
  ];
}
function drawTree(){
  if (!D.tree) return;
  const out = [];
  (function walk(list, parent, depth){
    list.forEach(n=>{
      const id = n.id || (parent ? parent+"/"+n.name : n.name), isDir = !!n.kids, open = OPEN.has(id);
      const b = button([], ()=>{ if (isDir) { open ? OPEN.delete(id) : OPEN.add(id); drawTree(); } else n.run(); }, "node" + (n.head?" head":""));
      b.style.paddingLeft = (4 + Math.max(0, depth)*12) + "px"; b.title = n.title || n.name; b.dataset.id = id;
      if (isDir) b.setAttribute("aria-expanded", open);
      b.append(el("span",{className:"tw"}, isDir ? (open?"⌄":"›") : ""));
      if (n.dot) b.append(el("span",{className:"line"}), el("span",{className:"dot", style:"background:"+n.dot}));
      else if (!n.head) b.append(icon(n.icon));
      b.append(el("span",{className:"nm"}, n.name));
      if (n.badge) b.append(el("span",{className:"bd", style:"color:"+n.badge[1], title:n.badge[2]}, n.badge[0]));
      out.push(b);
      if (isDir && open) walk(n.lazy ? n.lazy() : n.kids, id, depth+1);
    });
  })(model(), "", 0);
  $("tree").replaceChildren(...out);
}
async function openFile(f){
  const gh = el("div",{className:"btns"}, link("Open on GitHub ↗", fileURL(f.path)));
  if (!/\.(md|json|yml|py|js|css|txt|html)$/i.test(f.path) || f.size > 150000) return modal(f.path, el("p",{}, (f.size ? Math.round(f.size/1024) + " KB. " : "") + "Too large or not a text file to preview here."), gh);
  modal(f.path, el("p",{},"Loading…"), gh);
  try { const r = await fetch(f.path.split("/").map(encodeURIComponent).join("/"), {cache:"no-store"}); if (!r.ok) throw 0; const t = await r.text(); modal(f.path, gh, el("pre",{},t)); }
  catch(e) { modal(f.path, el("p",{},"Couldn't preview this file here."), gh); }
}
const rulebook = () => openFile({path:"CLAUDE.md", size:1});

// ---------- project HQ: one desk per project chat, from hq.json plus real GitHub activity ----------
const H = {data:null, commits:null, ext:{}, notes:null, errors:[]};
const MATCH = {sams:/\bSAMS\b/i, usmle:/USMLE/i};
const DAY = t => t ? new Date(t).toLocaleDateString([], {month:"short", day:"numeric"}) : "";
function deskCommits(d){
  if (d.repo) return H.ext[d.id] || null;
  if (!H.commits) return null;
  if (MATCH[d.id]) return H.commits.filter(c=>MATCH[d.id].test(c.msg));
  return H.commits.filter(c=>!Object.values(MATCH).some(re=>re.test(c.msg)));
}
function deskWaiting(d){ return (d.waiting||[]).concat(d.id==="sams" && waiting().length ? [waiting().length + " Second Opinion finding" + (waiting().length>1?"s":"") + " waiting for approval"] : []); }
// messages between desks: one chat posts a request in hq.json "messages", the other handles it at its next session
const MSGS = () => (H.data && H.data.messages) || [];
const deskName = id => ((H.data && H.data.desks || []).find(d=>d.id===id) || {name:id}).name;
const inbox = d => MSGS().filter(m=>m.to===d.id && m.status!=="done");
const msgLine = m => `${deskName(m.from)} → ${deskName(m.to)}: ${m.text}`;
function deskBadge(d){
  if (liveNow().some(([k])=>k===d.id)) return ["Working now", "#dbeafe", "#1e3a8a", "#2563eb"];
  if (deskWaiting(d).length) return ["Needs you", "#fef3c7", "#713f12", COLOR.warn];
  if (inbox(d).length) return ["Has messages", "#ede9fe", "#4c1d95", "#7c3aed"];
  if ((d.todo||[]).length) return ["In progress", "#dbeafe", "#1e3a8a", "#2563eb"];
  if ((d.done||[]).length || d.status) return ["Up to date", "#dcfce7", "#14532d", COLOR.ok];
  return ["No notes yet", "#e5e7eb", "#374151", COLOR.off];
}
const checkIn = d => `For my JJ QBank Project HQ, summarise this chat ("${d.name}") in short plain lines under these headings:\nSTATUS (one line)\nTO-DO (open tasks)\nWAITING FOR ME (decisions only I can make)\nDONE RECENTLY\nDECISIONS AND RULES (what we agreed that should stick)\nLeave out names, emails, keys, passwords and student information.`;
const startText = d => d.repo
  ? `Work on ${d.name} (repository ${d.repo}). Read hq.json in jsinghmed/MD1-Practice-Q for this desk first, tell me where things stand and what's next. At the end, update the "${d.id}" desk in hq.json there.`
  : `Work on the ${d.name} desk of JJ QBank. Read CLAUDE.md and the "${d.id}" desk in hq.json first, tell me where things stand and what's next. At the end, update that desk in hq.json.`;
const startWithInbox = d => startText(d) + ` First handle every open message addressed to "${d.id}" in the hq.json messages list, mark each done with a one-line reply, and post a message to another desk instead of asking me to relay anything.`;
function list(title, items, max){
  if (!items || !items.length) return null;
  const more = max && items.length > max ? items.length - max : 0;
  return [el("h3",{}, title.toUpperCase() + " (" + items.length + ")"), el("ul",{}, ...items.slice(0, max||items.length).map(t=>el("li",{},t)), more ? el("li",{style:"list-style:none;color:#6b7280"}, "+" + more + " more") : null)];
}
function deskDetails(d){
  const c = deskCommits(d) || [];
  modal(d.name, ...[el("p",{}, d.job), d.status && el("p",{}, el("b",{},"Status: "), d.status),
    list("Messages for this desk", inbox(d).map(msgLine)), list("To do", d.todo), list("Waiting for you", deskWaiting(d)), list("Done recently", d.done), list("Decisions and rules", d.decisions),
    list("Recent replies", MSGS().filter(m=>(m.to===d.id||m.from===d.id) && m.status==="done").slice(-5).reverse().map(m=>msgLine(m) + (m.reply ? " — " + m.reply : "")), 5),
    c.length ? [el("h3",{},"RECENT ACTIVITY"), ...c.slice(0,10).map(x=>row(d.color, x.msg, DAY(x.t), link("Open ↗", x.url)))] : null,
    !(d.todo||[]).length && !(d.done||[]).length && !d.status ? el("p",{style:"color:#6b7280"}, "No notes from this chat yet. Use “Copy chat check-in”, paste it into that chat, then give its answer to Claude to fill this desk.") : null].flat().filter(Boolean));
}
function desk(d){
  const c = deskCommits(d), b = deskBadge(d), last = c && c[0];
  return el("article",{className:"card desk", style:"border-top-color:"+d.color},
    el("span",{className:"badge", style:`background:${b[1]};color:${b[2]}`}, b[0]),
    el("h2",{style:"color:"+d.color}, d.name), el("div",{className:"job"}, d.job),
    el("div",{}, c===null ? "Couldn't read recent activity." : last ? `Last activity ${DAY(last.t)}: ${last.msg}` : "No activity found in the recent history."),
    d.status && el("div",{}, el("b",{},"Status: "), d.status),
    ...liveNow().filter(([k])=>k===d.id).map(([k,w])=>el("div",{className:"livenow"}, el("span",{className:"ldot on"}), el("b",{}, "Working now: "), (w.task ? w.task + " · " : "") + (w.step||""))),
    list("Messages for this desk", inbox(d).map(msgLine), 3), list("To do", d.todo, 3), list("Waiting for you", deskWaiting(d), 3), list("Decisions", d.decisions, 3),
    el("div",{className:"btns"},
      button("Details", ()=>deskDetails(d), "btn primary"),
      button("Copy chat check-in", ()=>copy(checkIn(d), "Copied. Paste it into the " + d.name + " chat.")),
      button("Copy session start", ()=>copy(startWithInbox(d))),
      d.repo && link("Repository ↗", "https://github.com/" + d.repo)));
}
function lane(title, key, bg){
  const items = [];
  (H.data.desks||[]).forEach(d=>(key==="waiting" ? deskWaiting(d) : d[key]||[]).forEach(t=>items.push([d, t])));
  return el("div",{className:"lane"}, el("b",{}, title + " (" + items.length + ")"),
    ...(items.length ? items.map(([d,t])=>el("div",{className:"tk", style:`background:${bg};border-left-color:${d.color}`}, t, el("small",{}, d.name))) : [el("div",{className:"tk", style:"background:#f8fafc;border-left-color:#e5e7eb;color:#6b7280"}, "Nothing here yet.")]));
}
function msgLane(){
  const open = MSGS().filter(m=>m.status!=="done"), done = MSGS().filter(m=>m.status==="done").slice(-3).reverse();
  const card = (m, bg) => el("div",{className:"tk", style:`background:${bg};border-left-color:${((H.data.desks||[]).find(d=>d.id===m.from)||{}).color||"#7c3aed"}`},
    m.text, el("small",{}, deskName(m.from) + " → " + deskName(m.to) + (m.date ? " · " + DAY(m.date.length===10 ? m.date + "T12:00" : m.date) : "") + (m.status==="done" ? " · done" + (m.reply ? ": " + m.reply : "") : " · open")));
  return el("div",{className:"lane"}, el("b",{}, "Between desks (" + open.length + " open)"),
    ...(open.length || done.length ? [...open.map(m=>card(m, "#f5f3ff")), ...done.map(m=>card(m, "#f8fafc"))] : [el("div",{className:"tk", style:"background:#f8fafc;border-left-color:#e5e7eb;color:#6b7280"}, "No messages yet.")]));
}
function updateLog(){
  const out = [];
  (H.notes||[]).forEach(n=>out.push({t:new Date(n.date), kind:"Normal", text:"Version " + n.v + ": " + (n.groups||[]).flatMap(g=>(g.items||[]).map(i=>i.title)).join("; ")}));
  (H.commits||[]).filter(c=>/quiet update/i.test(c.msg)).forEach(c=>out.push({t:new Date(c.t), kind:"Quiet", text:c.msg.replace(/\s*\((?:([^()]*?),\s*)?quiet update\)/i, (m,a)=>a ? " (" + a + ")" : "").replace(/[;,]?\s*quiet update\s*$/i,""), url:c.url}));
  out.sort((a,b)=>b.t-a.t);
  if (!out.length) return [el("div",{className:"logline"}, H.commits ? "No updates found." : "Couldn't read the updates.")];
  return out.slice(0,18).map(u=>row(u.kind==="Normal" ? COLOR.ok : COLOR.off, u.text, u.kind + " update · " + DAY(u.t), u.url && link("Open ↗", u.url)));
}
// the headquarters floor: a 3D picture (sams/render_hq.py) with live labels and status lights drawn on top
let hqSel = 0;
function svg(tag, attrs, ...kids){ const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs||{}).forEach(([k,v])=>e.setAttribute(k, v)); kids.forEach(k=>e.append(k)); return e; }
function scene(){
  const L = window.HQ_LAYOUT, desks = H.data.desks||[];
  if (!L) return el("div",{className:"logline", style:"padding:14px"}, "The office picture couldn't be loaded.");
  const small = innerWidth < 700, f = small ? 1.6 : 1, room = svg("svg", {id:"hqroom", viewBox:`0 0 ${L.w} ${L.h}`, role:"group", "aria-label":"Project HQ office floor", "font-family":"Inter,system-ui,sans-serif"});
  room.append(svg("defs",{}, svg("filter",{id:"hqlift", x:"-30%", y:"-30%", width:"160%", height:"170%"}, svg("feDropShadow",{dx:0, dy:6, stdDeviation:9, "flood-color":"#0f172a", "flood-opacity":".18"}))),
    svg("image", {href:"sams/3d/hq.webp?v=1", x:0, y:0, width:L.w, height:L.h}));
  const act = (node, fn, name) => { node.setAttribute("tabindex", "0"); node.setAttribute("role", "button"); node.setAttribute("aria-label", name); node.addEventListener("click", fn);
    node.addEventListener("keydown", e=>{ if (e.key==="Enter"||e.key===" ") { e.preventDefault(); fn(); } }); return node; };
  const label = (x, y, color, title, sub, fn, cls) => {
    const w = Math.max(title.length*17, small ? 0 : sub.length*13) + 76, h = small ? 58 : 88;
    x = Math.max(6, Math.min(x - w*f/2, L.w - w*f - 6)); y = Math.max(6, Math.min(y - h*f, L.h - h*f - 6));
    return act(svg("g", {class:"label " + (cls||""), transform:`translate(${x},${y}) scale(${f})`},
      svg("rect", {width:w, height:h, rx:14, fill:"#fff", "fill-opacity":".97", filter:"url(#hqlift)"}), svg("circle", {cx:28, cy:small?29:31, r:9, fill:color}),
      svg("text", {x:50, y:small?39:40, "font-size":29, "font-weight":700, fill:"#111827"}, title), small ? "" : svg("text", {x:50, y:70, "font-size":23, fill:"#4b5563"}, sub)), fn, title + ": " + sub);
  };
  desks.forEach((d,i)=>{
    const o = L.offices[d.id]; if (!o) return;
    const b = deskBadge(d), pick = ()=>{ hqSel = i; paintHQ(); };
    room.append(act(svg("polygon", {class:"hot office" + (i===hqSel ? " sel" : ""), "data-d":i, points:o.hot}), pick, d.name));
    room.append(svg("circle", {cx:o.head[0], cy:o.head[1]+14, r:13*f, fill:b[3], stroke:"#fff", "stroke-width":4*f}));
    room.append(label(o.label[0], o.label[1] - 12, d.color, d.name, b[0], pick, "olabel"));
  });
  const all = k => desks.reduce((n,d)=>n + (k==="waiting" ? deskWaiting(d) : d[k]||[]).length, 0), sp = L.spots;
  const latest = (H.commits||[])[0];
  room.append(label(sp.board.label[0]+40, sp.board.label[1]+250, "#ea8a1a", "Task Board", `${all("todo")} to do · ${MSGS().filter(m=>m.status!=="done").length} messages · ${all("waiting")} waiting`, ()=>$("hqtasks").scrollIntoView({behavior:"smooth", block:"center"})));
  room.append(label(sp.updates.label[0], sp.updates.label[1], COLOR.ok, "Update Log", latest ? "Latest " + DAY(latest.t) : "Updates", ()=>$("hqlog").scrollIntoView({behavior:"smooth", block:"center"})));
  room.append(label(sp.table.label[0], sp.table.label[1]+70, "#111827", "Boardroom", "Copy a meeting prompt", ()=>copy("JJ QBank HQ meeting: read CLAUDE.md and hq.json, then give me one short status line per project desk, everything waiting for me, and the 3 most useful next steps. Don't change anything.")));
  return room;
}
function paintHQ(){
  const box = $("hq"), d = H.data;
  const head = el("header",{}, el("h1",{},"Project HQ"), el("span",{}, d ? "Notes updated " + (d.updated||"—") + (H.errors.length ? " · some data couldn't be read" : "") : "Loading…"),
    el("div",{className:"btns"}, button("Refresh", ()=>hq(true)), button("Open hq.json", ()=>openFile({path:"hq.json", size:1})), button("Close", closeHQ)));
  if (!d) return box.replaceChildren(head, el("p",{}, H.errors.length ? "Couldn't read hq.json." : "Loading…"));
  box.replaceChildren(head,
    el("div",{className:"hqtop"}, el("div",{className:"card scene"}, scene()), (d.desks||[])[hqSel] ? desk(d.desks[hqSel]) : el("div",{})),
    el("div",{className:"hqrow"},
      el("section",{className:"card", id:"hqtasks"}, el("h2",{},"Task board"), el("div",{className:"lanes"}, lane("To do","todo","#eff6ff"), msgLane(), lane("Waiting for you","waiting","#fffbeb"), lane("Done","done","#f0fdf4"))),
      el("section",{className:"card", id:"hqlog"}, el("h2",{},"Update log"), ...updateLog())));
}
async function hq(fresh){
  $("hq").hidden = false; document.querySelectorAll("#rail button").forEach(b=>b.classList.toggle("on", b.dataset.nav==="projects" || (b.dataset.nav==="files" && !$("app").classList.contains("nofiles"))));
  H.errors = []; paintHQ();
  const miss = (what, e) => { H.errors.push(what); log("Project HQ, " + what + ": " + (e && e.message || "unavailable")); };
  const shape = c => c.map(x=>({msg:first(x.commit.message), t:x.commit.author && x.commit.author.date, url:x.html_url}));
  await Promise.all([
    fetch("hq.json", {cache:"no-store"}).then(r=>{ if (!r.ok) throw new Error(r.status); return r.json(); }).then(v=>H.data = v).catch(e=>miss("hq.json", e)),
    fetch("version.json", {cache:"no-store"}).then(r=>r.json()).then(v=>H.notes = v.notes||[]).catch(e=>miss("version.json", e)),
    get(REPO+"/commits?per_page=100", fresh).then(c=>H.commits = shape(c)).catch(e=>{ H.commits = null; miss("updates", e); })
  ]);
  await Promise.all(((H.data||{}).desks||[]).filter(d=>d.repo).map(d=>get("https://api.github.com/repos/"+d.repo+"/commits?per_page=10", fresh).then(c=>H.ext[d.id] = shape(c)).catch(e=>{ H.ext[d.id] = null; miss(d.name, e); })));
  if (!$("hq").hidden) paintHQ();
}
function closeHQ(){ $("hq").hidden = true; document.querySelector('#rail [data-nav="projects"]').classList.remove("on"); }

// ---------- search and commands ----------
function commands(){
  return [
    ["Refresh results", ()=>load(true)], ["Daily report", ()=>setTab("report")], ["Show problems", ()=>openProblems()], ["Show recent updates", ()=>setTab("history")],
    ["Show check history", ()=>setTab("runs")], ["Open the rulebook", rulebook], ["Run checks on GitHub", ()=>window.open(WEB+"/actions/workflows/checks.yml","_blank","noopener")],
    ["Open Project HQ", ()=>hq(false)], ["Pause or play motion", motion], ["Open JJ QBank", ()=>location.href="index.html"], ["Open the admin page", ()=>location.href="admin.html"],
    ...A.map((a,i)=>["Ask " + a.n, ()=>show(i)])
  ];
}
function search(){
  const input = el("input",{id:"q", placeholder:"Search commands, files, problems and updates", autocomplete:"off"}), list = el("div",{id:"hits"});
  let hits = [];
  const find = ()=>{
    const q = input.value.trim().toLowerCase(), m = t => t.toLowerCase().includes(q);
    hits = commands().filter(c=>m(c[0])).map(c=>["Command", c[0], c[1]]);
    if (q) hits = hits.concat(
      D.problems.filter(p=>m(p.text)).map(p=>["Problem", p.text, ()=>openProblems(p.group)]),
      (D.tree||[]).filter(f=>f.type==="blob" && m(f.path)).map(f=>["File", f.path, ()=>openFile(f)]),
      (D.commits||[]).filter(c=>m(c.msg)).map(c=>["Update", c.msg, ()=>window.open(c.url,"_blank","noopener")]));
    list.replaceChildren(...hits.slice(0,40).map(h=>{ const b = button([], ()=>run(h), "chk"); b.append(el("span",{},h[1]), el("span",{},h[0])); return b; }));
    if (!hits.length) list.textContent = "No matches.";
  };
  const run = h => { $("dlg").close(); h[2](); };
  input.oninput = find; input.onkeydown = e => { if (e.key==="Enter" && hits[0]) { e.preventDefault(); run(hits[0]); } };
  modal("Search", input, list); find(); input.focus();
}
function motion(){ const p = $("app").classList.toggle("paused"); $("motion").textContent = p ? "▶ Play motion" : "❚❚ Pause motion"; }
const PLACE = {
  ideas: ()=>{ show(6); modal("Whiteboard", el("p",{}, reviewed() && D.review.suggestion ? "Dr. Sage suggests: " + D.review.suggestion : "No suggestion is on the board yet.")); }, vault: ()=>{ show(4); openProblems("progress"); }, board: ()=>location.href="index.html", library: rulebook,
  kanban: ()=>setTab("history"), desk: ()=>setTab("report"), sage: ()=>show(6),
  gate: ()=>modal("Security Gate", el("p",{},"This office opens for one Google account. You're signed in as " + who + "."), el("p",{},"The repository is public, so the sign-in hides this screen but isn't a vault: don't store anything confidential here."), el("div",{className:"btns"}, link("Admin page ↗","admin.html")))
};
function open_(email){
  who = email; $("gate").hidden = true; $("app").hidden = false;
  $("roombox").innerHTML = window.SAMS_ROOM();
  if (!$("livebar")) { const lb = button([], liveFeed); lb.id = "livebar"; lb.title = "Live activity"; $("stagebox").insertBefore(lb, $("roombox")); }
  const act = (node, fn) => { node.addEventListener("click", fn); node.addEventListener("keydown", e=>{ if (e.key==="Enter"||e.key===" ") { e.preventDefault(); fn(); } }); };
  document.querySelectorAll("#room .bot").forEach(b=>act(b, ()=>show(+b.dataset.a)));
  document.querySelectorAll("#room [data-l]").forEach(b=>act(b, ()=>PLACE[b.dataset.l]()));
  document.querySelectorAll("#room [data-h]").forEach(b=>b.addEventListener("click", ()=>PLACE[b.dataset.h]()));
  $("more").onclick = ()=>{ OPEN.clear(); OPEN.add("ws"); drawTree(); };
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick = ()=>setTab(b.dataset.tab));
  document.querySelectorAll("#rail button").forEach(b=>b.onclick = ()=>{ const k = b.dataset.nav;
    if (k==="files"||k==="history"||k==="report") closeHQ();
    if (k==="files") { const off = $("app").classList.toggle("nofiles"); b.classList.toggle("on", !off); if (!off && innerWidth<=980) $("files").scrollIntoView(); }
    if (k==="search") search(); if (k==="history") setTab("history"); if (k==="report") setTab("report"); if (k==="rules") rulebook(); if (k==="projects") hq(false); });
  $("motion").onclick = motion; $("searchbtn").onclick = search; $("sprob").onclick = ()=>openProblems();
  $("refresh").onclick = ()=>{ load(true); toast("Refreshing…"); };
  $("dclose").onclick = ()=>$("dlg").close();
  addEventListener("keydown", e=>{ if (e.key==="Escape" && !$("hq").hidden && !$("dlg").open) closeHQ(); });
  addEventListener("keydown", e=>{ if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==="k") { e.preventDefault(); search(); } });
  if (innerWidth<=980) { $("app").classList.add("nofiles"); document.querySelector('[data-nav="files"]').classList.remove("on"); }
  paint(); load(false).then(()=>{ LIVE.head = (D.commits && D.commits[0] && D.commits[0].sha) || ""; paintLive(); }); livePoll();
}
// Google sign-in. The office opens for one account only (stored as a SHA-256 fingerprint, not the address).
const OWNER = "c7d9153f9ae648f1a03e67afba7a14247d17f3247e86ffd802d96ef6012a724c";
async function isOwner(u){ if (!u || !u.email) return false; const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(u.email.toLowerCase()));
  return [...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("") === OWNER; }
const CFG = window.JJ_FIREBASE, say = m => $("gmsg").textContent = m;
if (!CFG || !CFG.apiKey) { say("Sign-in isn't turned on."); return; }
const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
const add = f => new Promise((ok,no)=>{ const s = document.createElement("script"); s.src = SDK+f; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
let opened = false;
add("firebase-app-compat.js").then(()=>add("firebase-auth-compat.js")).then(()=>{
  firebase.initializeApp(CFG); const auth = firebase.auth();
  const signIn = ()=>{ const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({prompt:"select_account"});
    auth.signInWithPopup(p).catch(e=>{ if (e.code==="auth/popup-blocked") auth.signInWithRedirect(p); else say(e.message); }); };
  auth.onAuthStateChanged(async u=>{
    if (await isOwner(u)) { if (!opened) { opened = true; open_(u.email); } return; }
    if (opened) return location.reload();
    $("si").hidden = false;
    if (u) { say(u.email + " can't open this page."); $("si").textContent = "Use a different account"; $("si").onclick = ()=>auth.signOut(); }
    else { say("Sign in to open the office."); $("si").textContent = "Sign in with Google"; $("si").onclick = signIn; }
  });
}).catch(()=>say("Couldn't load sign-in. Check your connection."));
})();
