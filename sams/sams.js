// SAMS office: owner-only view of JJ QBank's real check results. Shows only what it can actually read.
(function(){
"use strict";
const $ = id => document.getElementById(id);
const REPO = "https://api.github.com/repos/jsinghmed/MD1-Practice-Q";
const WEB = "https://github.com/jsinghmed/MD1-Practice-Q";
const STEPS = ["Code syntax","Question quality","Saved progress","Figures","Pages load"];
const GROUP = ["syntax","questions","progress","figures","pages"];
const COLOR = {ok:"#16a34a", bad:"#dc2626", warn:"#d97706", off:"#9ca3af"};
const A = [
 {n:"Builder", j:"Watches updates", c:"#2563eb"},
 {n:"Bug Catcher", j:"Checks that every page loads", c:"#16a34a", s:[4]},
 {n:"Mechanic", j:"Watches code and page size", c:"#ea8a1a", s:[0]},
 {n:"Second Opinion", j:"Gemini reviewer", c:"#7c3aed", off:true},
 {n:"Guard", j:"Protects saved progress", c:"#dc2626", s:[2]},
 {n:"Librarian", j:"Question quality and figures", c:"#d49b00", s:[1,3]},
 {n:"Dr. Sage", j:"AI study advisor (fictional; no USMLE or NBME affiliation)", c:"#0f766e", off:true}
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
function copy(text){
  const done = ()=>toast("Copied. Paste it to Claude."), show = ()=>modal("Copy this and paste it to Claude", el("pre", {}, text));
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
  await Promise.all([...local, commits, tree, runs]);
  collect(); paint();
  $("sync").textContent = D.errors.length ? "Some data couldn't be read" : "Updated " + new Date().toLocaleTimeString();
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
function agentColor(a){
  if (a.off) return COLOR.off;
  if (!a.s) return D.commits ? COLOR.ok : COLOR.off;
  if (a.s.some(k=>D.steps[k]==="failure")) return COLOR.bad;
  if (a.s.some(k=>D.steps[k]!=="success")) return COLOR.off;
  return D.problems.some(p=>a.s.some(k=>GROUP[k]===p.group)) ? COLOR.warn : COLOR.ok;
}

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
  drawTree(); draw(); show(cur);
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
  } else if (i===3) {
    line("Not on duty yet. The Gemini review needs a Gemini API key saved as an encrypted GitHub secret.");
    btns.push(button("How to set it up", geminiHelp));
  } else {
    line("Not on duty yet. Daily suggestions arrive once the nightly review is set up.");
    btns.push(button("How to set it up", geminiHelp), button("Ask Claude for a suggestion", ()=>copy("Act as Dr. Sage from my JJ QBank rulebook. Read CLAUDE.md, look at the site, and give me one small, specific, measurable improvement. Don't change anything until I approve.")));
  }
  $("arep").replaceChildren(...out.filter(p=>p.textContent), el("div",{className:"btns"},btns));
  document.querySelectorAll(".bot").forEach(b=>b.classList.toggle("sel", +b.dataset.a===i));
}
function geminiHelp(){
  modal("Setting up the Gemini review",
    el("p",{},"This step isn't built yet. When you're ready:"),
    el("ol",{}, el("li",{},"Create an API key in Google AI Studio."), el("li",{},"On GitHub, add it as a repository secret named GEMINI_API_KEY."), el("li",{},"Tell Claude it's saved, and the review gets built.")),
    el("p",{},"Never paste the key into a chat or a site file."),
    el("div",{className:"btns"}, link("Open GitHub secrets ↗", WEB+"/settings/secrets/actions"), link("Open Google AI Studio ↗", "https://aistudio.google.com/apikey")));
}

// ---------- files ----------
const OPEN = new Set();
function drawTree(){
  if (!D.tree) return;
  const kids = dir => D.tree.filter(f=>f.path.startsWith(dir) && !f.path.slice(dir.length).includes("/")).sort((a,b)=>(a.type!=="tree")-(b.type!=="tree") || a.path.localeCompare(b.path));
  const out = [];
  (function walk(dir, depth){
    kids(dir).forEach(f=>{
      const folder = f.type==="tree", name = f.path.slice(dir.length), open = OPEN.has(f.path);
      const b = button([], ()=>{ if (folder) { open ? OPEN.delete(f.path) : OPEN.add(f.path); drawTree(); } else openFile(f); }, "node");
      b.style.paddingLeft = (6 + depth*14) + "px"; b.title = f.path;
      b.append(el("span",{className:"tw"}, folder ? (open?"⌄":"›") : "·"), name); out.push(b);
      if (folder && open) walk(f.path + "/", depth+1);
    });
  })("", 0);
  $("tree").replaceChildren(...out);
}
const fileURL = p => WEB + "/blob/main/" + p.split("/").map(encodeURIComponent).join("/");
async function openFile(f){
  const gh = el("div",{className:"btns"}, link("Open on GitHub ↗", fileURL(f.path)));
  if (!/\.(md|json|yml|py|js|css|txt|html)$/i.test(f.path) || f.size > 150000) return modal(f.path, el("p",{}, (f.size ? Math.round(f.size/1024) + " KB. " : "") + "Too large or not a text file to preview here."), gh);
  modal(f.path, el("p",{},"Loading…"), gh);
  try { const r = await fetch(f.path.split("/").map(encodeURIComponent).join("/"), {cache:"no-store"}); if (!r.ok) throw 0; const t = await r.text(); modal(f.path, gh, el("pre",{},t)); }
  catch(e) { modal(f.path, el("p",{},"Couldn't preview this file here."), gh); }
}
const rulebook = () => openFile({path:"CLAUDE.md", size:1});

// ---------- search and commands ----------
function commands(){
  return [
    ["Refresh results", ()=>load(true)], ["Daily report", ()=>setTab("report")], ["Show problems", ()=>openProblems()], ["Show recent updates", ()=>setTab("history")],
    ["Show check history", ()=>setTab("runs")], ["Open the rulebook", rulebook], ["Run checks on GitHub", ()=>window.open(WEB+"/actions/workflows/checks.yml","_blank","noopener")],
    ["Pause or play motion", motion], ["Open JJ QBank", ()=>location.href="index.html"], ["Open the admin page", ()=>location.href="admin.html"],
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
  ideas: ()=>show(6), vault: ()=>{ show(4); openProblems("progress"); }, board: ()=>location.href="index.html", library: rulebook,
  kanban: ()=>setTab("history"), desk: ()=>setTab("report"),
  gate: ()=>modal("Security Gate", el("p",{},"This office opens for one Google account. You're signed in as " + who + "."), el("p",{},"The repository is public, so the sign-in hides this screen but isn't a vault: don't store anything confidential here."), el("div",{className:"btns"}, link("Admin page ↗","admin.html")))
};
function open_(email){
  who = email; $("gate").hidden = true; $("app").hidden = false;
  $("roombox").innerHTML = window.SAMS_ROOM();
  const act = (node, fn) => { node.addEventListener("click", fn); node.addEventListener("keydown", e=>{ if (e.key==="Enter"||e.key===" ") { e.preventDefault(); fn(); } }); };
  document.querySelectorAll("#room .bot").forEach(b=>act(b, ()=>show(+b.dataset.a)));
  document.querySelectorAll("#room [data-l]").forEach(b=>act(b, ()=>PLACE[b.dataset.l]()));
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick = ()=>setTab(b.dataset.tab));
  document.querySelectorAll("#rail button").forEach(b=>b.onclick = ()=>{ const k = b.dataset.nav;
    if (k==="files") { const off = $("app").classList.toggle("nofiles"); b.classList.toggle("on", !off); if (!off && innerWidth<=980) $("files").scrollIntoView(); }
    if (k==="search") search(); if (k==="history") setTab("history"); if (k==="report") setTab("report"); if (k==="rules") rulebook(); });
  $("motion").onclick = motion; $("searchbtn").onclick = search; $("sprob").onclick = ()=>openProblems();
  $("refresh").onclick = ()=>{ load(true); toast("Refreshing…"); };
  $("dclose").onclick = ()=>$("dlg").close();
  addEventListener("keydown", e=>{ if ((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==="k") { e.preventDefault(); search(); } });
  if (innerWidth<=980) { $("app").classList.add("nofiles"); document.querySelector('[data-nav="files"]').classList.remove("on"); }
  paint(); load(false);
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
