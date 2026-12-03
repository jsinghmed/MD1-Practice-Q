// SAMS office: owner-only view of JJ QBank's real check results. Shows only what it can actually read.
(function(){
"use strict";
const $ = id => document.getElementById(id);
const REPO = "https://api.github.com/repos/jsinghmed/MD1-Practice-Q";
const STEPS = ["Code syntax","Question quality","Saved progress","Figures","Pages load"];
const A = [
 {n:"Builder", j:"Watches updates", c:"#2563eb", r:"Reading the latest update…"},
 {n:"Bug Catcher", j:"Checks that pages load", c:"#16a34a", s:[4]},
 {n:"Mechanic", j:"Watches code and page size", c:"#ea8a1a", s:[0]},
 {n:"Second Opinion", j:"Gemini reviewer", c:"#7c3aed", r:"Not on duty yet. The Gemini review has not been set up."},
 {n:"Guard", j:"Protects saved progress", c:"#dc2626", s:[2]},
 {n:"Librarian", j:"Question quality and figures", c:"#eab308", s:[1,3]},
 {n:"Dr. Sage", j:"AI study advisor (fictional; no USMLE or NBME affiliation)", c:"#0f766e", r:"Not on duty yet. Daily suggestions arrive with the nightly review step."}
];
const result = STEPS.map(()=>"No result yet");
let cur = 0;
function log(m){ const d = document.createElement("div"); d.textContent = new Date().toLocaleTimeString() + "  " + m; $("log").appendChild(d); }
function show(i){
  cur = i; const a = A[i];
  $("aname").textContent = a.n; $("aname").style.color = a.c; $("ajob").textContent = a.j;
  $("arep").textContent = a.s ? a.s.map(k=>STEPS[k] + ": " + result[k]).join("  ·  ") : a.r;
  document.querySelectorAll(".bot img").forEach((im,n)=>im.style.filter = n===i ? "drop-shadow(0 0 5px "+a.c+")" : "none");
}
function set(k, text, color){ result[k] = text; $("c"+k).textContent = text; $("c"+k+"d").style.background = color; }
const json = u => fetch(u, {cache:"no-store"}).then(r=>{ if (!r.ok) throw new Error(r.status); return r.json(); });
async function load(){
  json("version.json").then(v=>{ $("ver").textContent = v.v; log("Site version " + v.v); }).catch(()=>$("ver").textContent = "Unavailable");
  fetch("index.html", {cache:"no-store"}).then(r=>r.blob()).then(b=>$("sz").textContent = Math.round(b.size/1024) + " KB").catch(()=>$("sz").textContent = "Unavailable");
  fetch("CLAUDE.md", {method:"HEAD", cache:"no-store"}).then(r=>$("rb").textContent = r.ok ? "In place" : "Missing");
  $("gm").textContent = "Not set up"; $("ds").textContent = "Not on duty yet";
  json(REPO + "/commits?per_page=1").then(c=>{ A[0].r = "Latest update: " + c[0].commit.message.split("\n")[0]; if (cur===0) show(0); log(A[0].r); }).catch(()=>{ A[0].r = "Couldn't read the latest update."; });
  try {
    const run = (await json(REPO + "/actions/workflows/checks.yml/runs?branch=main&status=completed&per_page=1")).workflow_runs[0];
    if (!run) throw new Error("none");
    $("when").textContent = new Date(run.updated_at).toLocaleString(); $("run").href = run.html_url;
    const jobs = (await json(run.jobs_url)).jobs;
    STEPS.forEach((n,k)=>{ const s = jobs[0].steps.find(x=>x.name===n), c = s && s.conclusion;
      if (c==="success") set(k,"Passed","#16a34a"); else if (c==="failure") set(k,"Failed","#dc2626"); else set(k,"Did not run","#9ca3af");
      log(n + ": " + result[k]); });
  } catch(e) { STEPS.forEach((n,k)=>set(k,"No result yet","#9ca3af")); log("No check results could be read yet."); }
  show(cur);
}
function fit(){ const k = Math.max(0.75, Math.min(innerWidth/1206, innerHeight/650)); $("stage").style.transform = "scale("+k+")"; $("stage").style.marginBottom = (650*(k-1))+"px"; $("stage").style.marginRight = (1206*(k-1))+"px"; }
function open_(){ $("gate").hidden = true; $("wrap").hidden = false; fit(); addEventListener("resize", fit);
  document.querySelectorAll("[data-a]").forEach(b=>b.onclick = ()=>show(+b.dataset.a));
  $("pause").onclick = ()=>{ const p = $("stage").classList.toggle("paused"); $("pause").textContent = p ? "▶ Play motion" : "❚❚ Pause motion"; };
  show(0); load(); }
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
    if (await isOwner(u)) { if (!opened) { opened = true; open_(); } return; }
    if (opened) return location.reload();
    $("si").hidden = false;
    if (u) { say(u.email + " can't open this page."); $("si").textContent = "Use a different account"; $("si").onclick = ()=>auth.signOut(); }
    else { say("Sign in to open the office."); $("si").textContent = "Sign in with Google"; $("si").onclick = signIn; }
  });
}).catch(()=>say("Couldn't load sign-in. Check your connection."));
})();
