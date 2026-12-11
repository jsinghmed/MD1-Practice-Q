// =====================================================================
// JJ QBank — Google sign-in, progress sync and access control.
// Does nothing unless window.JJ_FIREBASE is set in firebase-config.js.
// =====================================================================
(function(){
  "use strict";
  const CFG = window.JJ_FIREBASE;
  if (!CFG || !CFG.apiKey) return;                       // sign-in is off → site behaves exactly as before

  const KEY = "msk-summative-v1", MARK = "jj-sync", SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const ADMINS = (window.JJ_ADMINS || []).map(e=>String(e).toLowerCase());
  const $ = id => document.getElementById(id);
  let PAYST = {need:false};
  let auth, db, user = null, uref = null, pref = null, lastUploaded = null, rev = 0, kicked = false, unsubUser = null, uploading = false;

  // ---------------- gate (sign-in screen) ----------------
  const css = `
  .jjgate{position:fixed;inset:0;z-index:9990;background:#1b3550;background:radial-gradient(ellipse at 50% 40%,#22436a 0%,#1b3550 55%,#152a40 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;color:#e8eef5;text-align:center}
  .jjgate[hidden]{display:none}
  .jjgate img{width:min(440px,78vw);height:auto}
  .jjgate h2{margin:0;font-size:22px;font-weight:700}
  .jjgate p{margin:0;max-width:440px;color:#a9c0d3;font-size:14px;line-height:1.55}
  .jjgbtn{display:inline-flex;align-items:center;gap:12px;background:#fff;color:#1f2328;border:none;border-radius:10px;padding:12px 22px;font:600 16px/1 inherit;font-family:inherit;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}
  .jjgbtn:hover{transform:translateY(-1px)}
  .jjgbtn:disabled{opacity:.6;cursor:default;transform:none}
  .jjglink{background:none;border:none;color:#7fd3cb;font:inherit;font-size:14px;cursor:pointer;text-decoration:underline}
  .jjgstatus{min-height:20px;color:#cfe0ee;font-size:14px}
  .jjgstatus.err{color:#ffb4ab}
  .jjgnote{font-size:12px!important;color:#87a2b8!important}
  .jjacct{border-top:1px solid var(--line);padding:10px 14px;display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--muted)}
  .jjacct .av{width:28px;height:28px;border-radius:50%;flex:none;background:#2b9a91;color:#fff;display:grid;place-items:center;font-weight:700;overflow:hidden}
  .jjacct .av img{width:100%;height:100%;object-fit:cover}
  .jjacct .who{flex:1;min-width:0;line-height:1.3}
  .jjacct .who b{display:block;color:var(--text);font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .jjacct .who span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .jjacct a,.jjacct button{background:none;border:1px solid var(--line2);color:var(--text);border-radius:7px;padding:4px 8px;font:inherit;font-size:12px;cursor:pointer;text-decoration:none;white-space:nowrap}
  .jjacct a:hover,.jjacct button:hover{border-color:var(--blue)}
  .jjsync{font-size:11px;color:var(--dim)}
  .jjform{display:flex;flex-direction:column;gap:10px;width:min(340px,86vw);text-align:left}
  .jjform label{font-size:13px;color:#a9c0d3;display:flex;flex-direction:column;gap:5px}
  .jjform input{font:15px/1.3 inherit;font-family:inherit;padding:11px 12px;border-radius:9px;border:1px solid #2c4a6b;background:#10243a;color:#fff;outline:none}
  .jjform input:focus{border-color:#7fd3cb}
  .jjform input[readonly]{opacity:.75}
  .jjsubmit{margin-top:4px;background:#2b9a91;color:#fff;border:0;border-radius:10px;padding:12px;font:600 15px/1 inherit;font-family:inherit;cursor:pointer}
  .jjsubmit:disabled{opacity:.6;cursor:default}
  .jjrow{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .jjor{display:flex;align-items:center;gap:10px;color:#87a2b8;font-size:12px;width:min(340px,86vw);margin:4px 0}.jjor::before,.jjor::after{content:"";flex:1;height:1px;background:#2c4a6b}
  .jjgbtn.sm{padding:9px 16px;font-size:14px}
  .jjplans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;width:min(460px,90vw)}
  .jjplan{display:flex;flex-direction:column;gap:4px;align-items:center;padding:16px 8px;border-radius:12px;border:1px solid #2c4a6b;background:#10243a;color:#fff;font:inherit;font-family:inherit;cursor:pointer}
  .jjplan:hover{border-color:#7fd3cb}.jjplan b{font-size:15px}.jjplan span{font-size:22px;font-weight:700;color:#7fd3cb}.jjplan small{font-size:12px;color:#a9c0d3}.jjplan:disabled{opacity:.6;cursor:default}
  @media (max-width:520px){.jjplans{grid-template-columns:1fr}}
  .jjrow2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}.jjrow2 label{min-width:0}.jjrow2 input{width:100%;min-width:0;box-sizing:border-box}
  .jjpriv{margin:2px 0 0!important;font-size:12px!important;color:#87a2b8!important;line-height:1.45!important;text-align:left}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const logo = window.JJ_LOGO || (document.querySelector("#splash img") || {}).src || "";
  const gate = document.createElement("div");
  gate.className = "jjgate"; gate.id = "jjGate";
  gate.innerHTML = `${logo ? `<img src="${logo}" alt="JJ QBank">` : `<h2>JJ QBank</h2>`}
    <div id="jjGateBody"></div>
    <div class="jjgstatus" id="jjGateStatus">Checking sign-in…</div>
    <p class="jjgnote">Signing in saves your answers, flags, notes and highlights to your account so they sync across your devices.</p>`;
  document.body.appendChild(gate);
  // Keep keyboard shortcuts from reaching the app behind the sign-in screen.
  document.addEventListener("keydown", e=>{ if (!gate.hidden && !gate.contains(e.target) && !(e.target.closest && e.target.closest("#splash"))) { e.stopPropagation(); } }, true);

  function gateStatus(msg, err){ const s = $("jjGateStatus"); s.textContent = msg || ""; s.classList.toggle("err", !!err); }
  // Email + password is the main sign-in. Google stays below it so existing accounts can get in and set a password.
  const GSVG = `<svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.8-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>`;
  const AUTH_ERR = {"auth/invalid-credential":"Wrong email or password.", "auth/wrong-password":"Wrong email or password.", "auth/user-not-found":"No account with that email. Create one below.",
    "auth/invalid-email":"That email address doesn't look right.", "auth/email-already-in-use":"That email already has an account. Sign in instead, or reset the password.",
    "auth/weak-password":"Use at least 8 characters.", "auth/too-many-requests":"Too many tries. Wait a few minutes, or reset your password.",
    "auth/operation-not-allowed":"Email sign-in isn't switched on yet. Use Google for now.", "auth/network-request-failed":"No connection. Check your internet and try again."};
  const authMsg = e => AUTH_ERR[e && e.code] || ("Couldn't sign in: " + ((e && (e.message || e.code)) || e));
  function gateSignIn(){
    $("jjGateBody").innerHTML = `<h2 style="margin-bottom:14px">Sign in to JJ QBank</h2>
      <form class="jjform" id="jjLogin" autocomplete="on">
        <label>Email<input type="email" name="email" id="jjEmail" autocomplete="username" required></label>
        <label>Password<input type="password" name="password" id="jjPass" autocomplete="current-password" required></label>
        <button class="jjsubmit" type="submit" id="jjLoginBtn">Sign in</button>
        <div class="jjrow"><button type="button" class="jjglink" id="jjForgot">Forgot password?</button><button type="button" class="jjglink" id="jjNew">Create an account</button></div>
      </form>
      <div class="jjor">or</div>
      <button class="jjgbtn sm" id="jjGoogle">${GSVG}Continue with Google</button>`;
    gateStatus("");
    $("jjGoogle").onclick = signIn;
    $("jjNew").onclick = gateSignUp;
    $("jjForgot").onclick = async ()=>{
      const em = $("jjEmail").value.trim(); if (!em) { gateStatus("Type your email above first, then press Forgot password.", true); $("jjEmail").focus(); return; }
      try { await auth.sendPasswordResetEmail(em); gateStatus("If that email has an account, a reset link is on its way."); } catch(e) { gateStatus(authMsg(e), true); }
    };
    $("jjLogin").onsubmit = async ev=>{
      ev.preventDefault(); const b = $("jjLoginBtn"); b.disabled = true; gateStatus("Signing in…");
      try { await auth.signInWithEmailAndPassword($("jjEmail").value.trim(), $("jjPass").value); }
      catch(e) { gateStatus(authMsg(e), true); b.disabled = false; }
    };
    setTimeout(()=>{ const e = $("jjEmail"); if (e && !e.value) e.focus(); }, 50);
  }
  function gateSignUp(){
    $("jjGateBody").innerHTML = `<h2 style="margin-bottom:6px">Create your account</h2><p style="margin:0 auto 12px">After you sign up, the site owner approves your account.</p>
      <form class="jjform" id="jjSignup" autocomplete="on">
        <div class="jjrow2"><label>First name<input name="given-name" id="jjFirst" autocomplete="given-name" required></label><label>Last name<input name="family-name" id="jjLast" autocomplete="family-name" required></label></div>
        <label>Email<input type="email" name="email" id="jjEmail" autocomplete="username" required></label>
        <label>Password<input type="password" name="new-password" id="jjPass" autocomplete="new-password" minlength="8" required></label>
        <label>Confirm password<input type="password" id="jjPass2" autocomplete="new-password" minlength="8" required></label>
        <button class="jjsubmit" type="submit" id="jjSignupBtn">Create account</button>
        <p class="jjpriv">Only you know your password. It is kept by Google's secure sign-in service, and no one else, including the site owner, can see it or use it to open your account.</p>
        <button type="button" class="jjglink" id="jjBack">I already have an account</button>
      </form>`;
    gateStatus("");
    $("jjBack").onclick = gateSignIn;
    $("jjSignup").onsubmit = async ev=>{
      ev.preventDefault();
      if ($("jjPass").value !== $("jjPass2").value) { gateStatus("The two passwords don't match.", true); return; }
      const b = $("jjSignupBtn"); b.disabled = true; gateStatus("Creating your account…");
      const first = $("jjFirst").value.trim(), last = $("jjLast").value.trim();
      if (!first || !last) { gateStatus("Please enter your first and last name.", true); b.disabled = false; return; }
      try { window.JJ_NEWNAME = {first, last}; const r = await auth.createUserWithEmailAndPassword($("jjEmail").value.trim(), $("jjPass").value);
        try { await r.user.updateProfile({displayName:first + " " + last}); } catch(e){} }
      catch(e) { gateStatus(authMsg(e), true); b.disabled = false; }
    };
  }
  // ---------------- subscriptions (off until pay-config.js has a url) ----------------
  const PAY = window.JJ_PAY || {}, DAY = 864e5;
  const tsMs = t => t && t.toMillis ? t.toMillis() : 0;
  const subActive = s => !!s && ["active","trialing","past_due"].includes(s.status) && (+s.until||0) > Date.now() - 3*DAY;
  // who pays: accounts created on/after the start date, after their free trial; admins and accounts marked free never pay
  function payState(u, d){
    if (!PAY.url || !PAY.start || !d || isAdmin(u) || d.free) return {need:false};
    if (subActive(d.sub)) return {need:false, paid:true};
    const born = tsMs(d.firstSeen); if (!born || born < Date.parse(PAY.start + "T00:00:00Z")) return {need:false};
    const from = Math.max(born, tsMs(d.approvedAt)), left = Math.ceil((from + (PAY.trialDays||0)*DAY - Date.now()) / DAY);
    return left > 0 ? {need:false, trial:left} : {need:true};
  }
  async function payCall(path, body){
    const r = await fetch(PAY.url + path, {method:"POST", headers:{"content-type":"application/json"}, body:JSON.stringify(Object.assign({idToken:await user.getIdToken()}, body||{}))});
    const j = await r.json().catch(()=>({})); if (!r.ok || !j.url) throw new Error(j.error || "Couldn't open the payment page."); return j.url;
  }
  let plansP = null;
  const plans = () => plansP || (plansP = fetch(PAY.url + "/plans").then(r=>r.json()).then(j=>j.plans||[]).catch(()=>{ plansP = null; return []; }));
  // The plan picker. blocking = the trial is over (no way past without paying); otherwise "Not now" closes it.
  function gatePay(blocking, trialLeft){
    return new Promise(async done=>{
      const back = new URLSearchParams(location.search).get("paid");
      $("jjGateBody").innerHTML = `<h2 style="margin-bottom:6px">${blocking ? "Your free trial has ended" : "Subscribe to JJ QBank"}</h2>
        <p style="margin:0 auto 14px">${blocking ? "Pick a plan to keep using JJ QBank. Your progress is saved and waiting." : `You have ${trialLeft} free day${trialLeft===1?"":"s"} left. Subscribe any time.`}</p>
        <div class="jjplans" id="jjPlans">Loading plans…</div>
        <p class="jjpriv" style="text-align:center">Payments are handled by Stripe. JJ QBank never sees your card. Cancel any time from Billing.</p>
        <div class="jjrow" style="justify-content:center;gap:18px">${blocking ? `<button class="jjglink" id="jjPayOut">Sign out</button>` : `<button class="jjglink" id="jjPayLater">Not now</button>`}</div>`;
      gateStatus(back === "1" ? "Confirming your payment…" : back === "0" ? "Payment cancelled. Pick a plan when you're ready." : ""); showGate();
      const P = await plans(), box = $("jjPlans"); if (!box) return;
      box.innerHTML = P.length ? P.map(p=>`<button class="jjplan" data-plan="${esc(p.id)}"><b>${esc(p.label)}</b><span>$${p.price.toFixed(2)}</span><small>per ${esc(p.per)}</small></button>`).join("") : "Plans couldn't load. Refresh and try again.";
      box.onclick = async e=>{ const b = e.target.closest("[data-plan]"); if (!b) return; box.querySelectorAll("button").forEach(x=>x.disabled = true); gateStatus("Opening secure checkout…");
        try { location.href = await payCall("/checkout", {plan:b.dataset.plan}); } catch(err) { gateStatus(err.message, true); box.querySelectorAll("button").forEach(x=>x.disabled = false); } };
      if ($("jjPayLater")) $("jjPayLater").onclick = ()=>{ hideGate(); done(false); };
      if ($("jjPayOut")) $("jjPayOut").onclick = async ()=>{ try { await auth.signOut(); } catch(e){} location.reload(); };
      // a finished checkout shows up here a few seconds later, when Stripe tells the payment worker
      const stop = uref.onSnapshot(d=>{ const x = d.exists ? d.data() : {}; if (subActive(x.sub)) { stop(); gateStatus("Payment received. Welcome!"); history.replaceState(null, "", location.pathname + location.hash); setTimeout(()=>done(true), 700); } }, ()=>{});
    });
  }
  async function openBilling(){ try { location.href = await payCall("/portal"); } catch(e) { alert(e.message); } }
  // Accounts made with Google set a password once, so they can sign in with email and password from now on.
  function gateSetPassword(u){
    return new Promise(done=>{
      $("jjGateBody").innerHTML = `<h2 style="margin-bottom:6px">Set a JJ QBank password</h2><p style="margin:0 auto 12px">Optional: with a password you can also sign in with your email instead of Google.</p>
        <form class="jjform" id="jjSetPw" autocomplete="on">
          <label>Email<input type="email" name="email" autocomplete="username" value="${esc(u.email||"")}" readonly></label>
          <label>New password<input type="password" name="new-password" id="jjPass" autocomplete="new-password" minlength="8" required></label>
          <label>Confirm password<input type="password" id="jjPass2" autocomplete="new-password" minlength="8" required></label>
          <button class="jjsubmit" type="submit" id="jjSetBtn">Save password</button>
          <button type="button" class="jjglink" id="jjSetCancel">Not now</button>
          <p class="jjpriv">Only you know your password. It is kept by Google's secure sign-in service, and no one else, including the site owner, can see it or use it to open your account.</p>
        </form>`;
      gateStatus(""); showGate(); setTimeout(()=>{ const p = $("jjPass"); if (p) p.focus(); }, 50);
      $("jjSetCancel").onclick = ()=>{ hideGate(); done(false); };
      $("jjSetPw").onsubmit = async ev=>{
        ev.preventDefault();
        if ($("jjPass").value.length < 8) { gateStatus("Use at least 8 characters.", true); return; }
        if ($("jjPass").value !== $("jjPass2").value) { gateStatus("The two passwords don't match.", true); return; }
        const b = $("jjSetBtn"); b.disabled = true; gateStatus("Saving…");
        try { await u.linkWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, $("jjPass").value)); gateStatus("Password saved."); setTimeout(()=>{ hideGate(); accountChip(); }, 700); done(true); }
        catch(e) {
          if (e.code === "auth/operation-not-allowed") { gateStatus("Password sign-in isn't switched on yet.", true); b.disabled = false; return; }
          if (e.code === "auth/requires-recent-login") { gateStatus("For your security, sign in with Google once more, then set the password.", true); auth.signOut(); return; }
          if (e.code === "auth/provider-already-linked" || e.code === "auth/credential-already-in-use") { done(true); return; }
          gateStatus(authMsg(e), true); b.disabled = false; }
      };
    });
  }
  function gateBlocked(){
    $("jjGateBody").innerHTML = `<h2>Access removed</h2><p style="margin:10px auto 16px">Your access to JJ QBank has been removed by the site owner. If you think this is a mistake, contact them.</p><button class="jjglink" id="jjOther">Sign in with a different account</button>`;
    gateStatus("");
    $("jjOther").onclick = ()=>{ kicked = false; gateSignIn(); };
  }
  // New people must be approved by an admin. Accounts that already existed stay in if they were active in the
  // 7 days before approval was switched on (Nov 25, 2026); everyone else has to request again.
  const APPROVAL_CUTOFF = Date.UTC(2026, 10, 18, 21, 0);
  let unsubPend = null;
  function gatePending(lapsed){
    $("jjGateBody").innerHTML = `<h2>Request sent</h2><p style="margin:10px auto 16px">JJ QBank is invite only. ${lapsed ? "You haven't been on in over a week, so your access needs to be approved again. " : ""}Your request to join has been sent to the site owner. This page will open by itself as soon as you're approved, so you can leave it open or come back later.</p><p class="jjgnote" style="margin:0 auto 14px">Signed in as <b>${esc((user && user.email) || "")}</b></p><button class="jjglink" id="jjOther">Sign in with a different account</button>`;
    gateStatus("Waiting for approval…");
    $("jjOther").onclick = async ()=>{ if (unsubPend) { unsubPend(); unsubPend = null; } try { await auth.signOut(); } catch(e){} kicked = false; gateSignIn(); };
  }
  function showGate(){ gate.hidden = false; document.documentElement.classList.add("jjlock"); }
  function hideGate(){ gate.hidden = true; document.documentElement.classList.remove("jjlock"); }

  // ---------------- helpers ----------------
  const parse = t => { try { return JSON.parse(t) || {}; } catch(e) { return {}; } };
  const getMark = () => parse(localStorage.getItem(MARK) || "null");
  const setMark = r => { try { localStorage.setItem(MARK, JSON.stringify({uid:user.uid, rev:r})); } catch(e){} };
  const hasProgress = o => o && (Object.keys(o.ans||{}).length || Object.keys(o.notes||{}).length || Object.keys(o.flag||{}).length || (o.tests||[]).length || (o.anki||[]).length || Object.keys(o.hl||{}).length);
  const isAdmin = u => !!u && !!u.email && ADMINS.includes(u.email.toLowerCase());

  // Combining two saved states lives in sync-merge.js, so the site and tests/check.py run the same code.
  const merge = (a, b, winner) => window.JJ_MERGE(a, b, winner);

  function reloadWith(stateStr){
    // a merged copy of the same person's progress is applied in place (no second page load), unless a timed block is running
    if (stateStr !== "{}" && typeof window.JJ_APPLY === "function" && !(window.JJ_TIMED && window.JJ_TIMED())) {
      try { localStorage.setItem(KEY, stateStr); } catch(e){}
      if (window.JJ_APPLY(stateStr)) return ready();
    }
    window.JJ_HOLD = true;                                      // stop the app from writing its old copy back
    try { localStorage.setItem(KEY, stateStr); sessionStorage.setItem("jj-skip-splash","1"); sessionStorage.setItem("jj-entered","1"); } catch(e){}
    location.reload();
  }

  async function upload(str, why){
    if (!user || kicked || uploading) return;
    uploading = true;
    try {
      const nextRev = rev + 1;
      let data = str;
      if (data.length > 950000) { const o = parse(data); delete o.hl; data = JSON.stringify(o); }   // stay under Firestore's 1 MB doc limit
      const stats = window.JJ_STATS ? window.JJ_STATS(parse(data)) : null;
      const batch = db.batch();
      batch.set(pref, {data, rev:nextRev, updatedAt:firebase.firestore.FieldValue.serverTimestamp(), size:data.length});
      batch.set(uref, {stats, lastSync:firebase.firestore.FieldValue.serverTimestamp(), lastSeen:firebase.firestore.FieldValue.serverTimestamp()}, {merge:true});
      await batch.commit();
      rev = nextRev; lastUploaded = str; setMark(rev);
      const el = $("jjSyncTime"); if (el) el.textContent = "Synced " + new Date().toLocaleTimeString([], {hour:"numeric", minute:"2-digit"});
    } catch(e) {
      console.warn("JJ sync failed (" + (why||"") + ")", e);
      const el = $("jjSyncTime"); if (el) el.textContent = "Sync paused — will retry";
    } finally { uploading = false; }
  }
  // Refresh just the admin summary (e.g. once the Ethics questions have loaded), without re-uploading progress.
  window.JJ_RESTAT = function(tries){
    tries = tries || 0;
    if (!user || !uref || kicked) { if (tries < 20) setTimeout(()=>window.JJ_RESTAT(tries+1), 3000); return; }
    try { const stats = window.JJ_STATS ? window.JJ_STATS(parse(localStorage.getItem(KEY) || "{}")) : null; if (stats) uref.set({stats}, {merge:true}).catch(e=>console.warn("JJ stats refresh", e)); } catch(e){}
  };
  function checkUpload(why){
    if (!user || kicked || window.JJ_HOLD) return;
    const cur = localStorage.getItem(KEY);
    if (cur && cur !== lastUploaded) upload(cur, why);
  }

  // ---------------- sign-in flow ----------------
  async function signIn(){
    const btn = $("jjGoogle"); if (btn) btn.disabled = true;
    gateStatus("Opening Google sign-in…");
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({prompt:"select_account"});
    try { await auth.signInWithPopup(provider); }
    catch(e) {
      if (["auth/popup-blocked","auth/operation-not-supported-in-environment","auth/cancelled-popup-request"].includes(e.code)) { try { await auth.signInWithRedirect(provider); return; } catch(e2) { e = e2; } }
      if (e.code === "auth/popup-closed-by-user") gateStatus("Sign-in was closed before finishing. Try again.", true);
      else if (e.code === "auth/unauthorized-domain") gateStatus("This site's address isn't authorized in Firebase yet (Authentication → Settings → Authorized domains).", true);
      else gateStatus("Couldn't sign in: " + (e.message || e.code || e), true);
      if (btn) btn.disabled = false;
    }
  }

  async function afterSignIn(u){
    gateStatus("Loading your progress…");
    user = u; uref = db.collection("users").doc(u.uid); pref = uref.collection("private").doc("progress");
    let udoc;
    try { udoc = await uref.get(); }
    catch(e) { gateStatus("Couldn't load your account. Check your connection and refresh.", true); return; }
    if (udoc.exists && udoc.data().blocked && !isAdmin(u)) { kicked = true; gateBlocked(); showGate(); await auth.signOut(); return; }

    // approval: new accounts, and old accounts not active in the week before approval started, wait for an admin
    const d0 = udoc.exists ? udoc.data() : null;
    let pending = false, lapsed = false;
    if (!isAdmin(u)) {
      const ms = t => t && t.toMillis ? t.toMillis() : 0;
      if (!d0 || d0.approved === false) { pending = true; if (d0 && d0.approvedAt && !d0.requestedAt) lapsed = true; }
      // An unreadable lastSeen must never hold anyone out: it is a server timestamp, so it reads back
      // as null until the server resolves it, and an account signing in right now can look inactive.
      else if (d0.approved === undefined) { const seen = ms(d0.lastSeen); if (seen && seen < APPROVAL_CUTOFF) pending = true; }
      // Once approved, approved for good (owner decision, Dec 2026): there is no inactivity rule any more, so nobody
      // who has been accepted is ever sent back to request access. Access is withdrawn only by blocking the account.
    }

    // email sign-ups typed their first and last name; Google accounts already carry their name
    let nm = window.JJ_NEWNAME || null;
    // profile (blocked and approved can only ever be set by an admin)
    const FV = firebase.firestore.FieldValue, prof = {uid:u.uid, email:u.email||"", name:nm ? nm.first + " " + nm.last : (u.displayName||(d0 && d0.name)||""), photo:u.photoURL||"", lastSeen:FV.serverTimestamp(), sessions:FV.increment(1)};
    if (!udoc.exists) { prof.firstSeen = FV.serverTimestamp(); prof.blocked = false; }
    // Never write approved:false over an account that was accepted once: it stays in until it is blocked.
    if (pending) { if (!d0 || !d0.approvedAt) prof.approved = false; if (!d0 || !d0.requestedAt || lapsed) prof.requestedAt = FV.serverTimestamp(); }
    try { await uref.set(prof, {merge:true}); } catch(e) { console.warn("JJ profile write failed", e); }
    if (nm) { try { await uref.set({firstName:nm.first, lastName:nm.last}, {merge:true}); } catch(e) { console.warn("JJ name fields", e); } }

    if (pending) {
      kicked = true; window.JJ_HOLD = true; gatePending(lapsed); showGate();
      if (unsubPend) unsubPend();
      unsubPend = uref.onSnapshot(d=>{
        const x = d.exists ? d.data() : {};
        if (x.blocked) { if (unsubPend) { unsubPend(); unsubPend = null; } gateBlocked(); auth.signOut().catch(()=>{}); return; }
        if (x.approved === true) { if (unsubPend) { unsubPend(); unsubPend = null; } gateStatus("Approved! Opening JJ QBank…"); try { sessionStorage.setItem("jj-skip-splash","1"); } catch(e){} setTimeout(()=>location.reload(), 600); }
      }, ()=>{});
      return;
    }

    // ---- subscription: new accounts pay after their free trial ----
    PAYST = payState(u, d0);
    if (PAYST.need) { const ok = await gatePay(true); if (!ok) return; PAYST = {need:false, paid:true}; }
    else if (new URLSearchParams(location.search).get("paid") === "1" && !PAYST.paid && PAY.url) { const ok = await gatePay(false, PAYST.trial||0); if (ok) PAYST = {need:false, paid:true}; }

    // ---- progress ----
    let cloud = null;
    try { const p = await pref.get(); cloud = p.exists ? p.data() : null; } catch(e) { console.warn("JJ progress read failed", e); }
    const mark = getMark();
    let localStr = localStorage.getItem(KEY);
    if (mark.uid && mark.uid !== u.uid) localStr = null;                 // this browser holds someone else's progress
    const local = localStr ? parse(localStr) : null;

    if (!cloud) {                                                        // brand-new account
      rev = 0;
      if (local && hasProgress(local)) { await upload(localStr, "first"); }
      else { setMark(0); }
      if (mark.uid && mark.uid !== u.uid) return reloadWith("{}");
      return ready();
    }
    rev = cloud.rev || 0;
    if (mark.uid === u.uid && mark.rev === rev) {                        // this device is up to date with the cloud
      lastUploaded = null; checkUpload("resume"); return ready();
    }
    let merged;
    if (mark.uid === u.uid) merged = merge(local||{}, parse(cloud.data), "a");       // cloud changed on another device; keep this device's newer edits on clashes
    else if (local && hasProgress(local)) merged = merge(local, parse(cloud.data), "b"); // first time on this device: combine, cloud wins clashes
    else merged = parse(cloud.data);
    const mStr = JSON.stringify(merged);
    if (mStr !== cloud.data) { await upload(mStr, "merge"); } else { setMark(rev); }
    if (mStr === localStorage.getItem(KEY)) return ready();
    return reloadWith(mStr);
  }

  function ready(){
    synced = true; idleNote = "";
    hideGate();
    accountChip();
    if (unsubUser) unsubUser();
    unsubUser = uref.onSnapshot(d=>{                                     // removed by the admin while using the site → sign out now
      if (d.exists && d.data().blocked && !isAdmin(user)) kick();
    }, ()=>{});
  }

  async function kick(){
    if (kicked) return; kicked = true;
    window.JJ_HOLD = true;
    try { localStorage.removeItem(KEY); localStorage.removeItem(MARK); } catch(e){}
    try { await auth.signOut(); } catch(e){}
    gateBlocked(); showGate();
  }

  function accountChip(){
    const side = $("side"); if (!side || !user) return;
    let el = $("jjAcct"); if (!el) { el = document.createElement("div"); el.className = "jjacct"; el.id = "jjAcct"; side.appendChild(el); }
    const init = (user.displayName || user.email || "?").trim().charAt(0).toUpperCase();
    el.innerHTML = `<span class="av">${user.photoURL ? `<img src="${user.photoURL}" alt="" referrerpolicy="no-referrer">` : init}</span>
      <span class="who"><b>${esc(user.displayName || "Signed in")}</b><span>${esc(user.email || "")}</span><span class="jjsync" id="jjSyncTime">Sync on</span></span>
      ${isAdmin(user) ? `<a href="admin.html" target="jjadmin" id="jjAdminLink" title="See who uses the site">Admin</a>` : ""}${user.email && !(user.providerData||[]).some(p=>p && p.providerId==="password") ? `<button id="jjSetPwBtn" title="Optional: also sign in with your email and a password">Set password</button>` : ""}${PAYST.trial ? `<button id="jjSubBtn" title="Your free trial ends in ${PAYST.trial} day${PAYST.trial===1?"":"s"}">Subscribe · ${PAYST.trial}d left</button>` : PAYST.paid ? `<button id="jjBillBtn" title="Change plan, card or cancel">Billing</button>` : ""}<button id="jjSignOut" title="Sign out">Sign out</button>`;
    $("jjSignOut").onclick = signOut;
    if ($("jjSetPwBtn")) $("jjSetPwBtn").onclick = ()=>gateSetPassword(user);
    if ($("jjSubBtn")) $("jjSubBtn").onclick = ()=>gatePay(false, PAYST.trial).then(ok=>{ if (ok) { PAYST = {need:false, paid:true}; hideGate(); accountChip(); } });
    if ($("jjBillBtn")) $("jjBillBtn").onclick = openBilling;
    samsLink(el, user);
    if (isAdmin(user) && !window.JJ_PENDWATCH) {                       // admins see how many people are waiting for approval
      window.JJ_PENDWATCH = db.collection("users").where("approved", "==", false).onSnapshot(sn=>{
        const n = sn.docs.filter(x=>{ const v = x.data(); return v.requestedAt && !v.blocked; }).length, a = $("jjAdminLink");
        if (a) { a.textContent = n ? `Admin · ${n} request${n===1?"":"s"}` : "Admin"; a.style.borderColor = n ? "var(--acc)" : ""; a.style.fontWeight = n ? "700" : ""; a.title = n ? `${n} ${n===1?"person is":"people are"} waiting for approval` : "See who uses the site"; }
      }, ()=>{});
    }
  }
  // The SAMS office link shows for one account only (matched by SHA-256 fingerprint, like sams/sams.js).
  async function samsLink(el, u){
    if (!u || !u.email || !window.crypto || !crypto.subtle) return;
    const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(u.email.toLowerCase()));
    if ([...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("") !== "c7d9153f9ae648f1a03e67afba7a14247d17f3247e86ffd802d96ef6012a724c") return;
    const out = el.querySelector("#jjSignOut"); if (!out || el.querySelector("#jjSamsLink")) return;
    const a = document.createElement("a"); a.href = "sams.html"; a.id = "jjSamsLink"; a.textContent = "SAMS"; a.title = "Open the SAMS office";
    el.insertBefore(a, out);
  }
  function esc(t){ return String(t).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

  async function signOut(){
    if (!confirm("Sign out of JJ QBank? Your progress is saved to your account and will come back when you sign in again.")) return;
    const cur = localStorage.getItem(KEY);
    if (cur && cur !== lastUploaded) await upload(cur, "signout");
    window.JJ_HOLD = true;
    try { localStorage.removeItem(KEY); localStorage.removeItem(MARK); sessionStorage.setItem("jj-skip-splash","1"); } catch(e){}
    try { await auth.signOut(); } catch(e){}
    location.reload();
  }

  // Signed-in people stay signed in until they sign out themselves (the sign-out after an hour away was removed, Dec 2026).
  let synced = false, idleNote = "";

  // ---------------- boot ----------------
  function load(src){ return new Promise((res, rej)=>{ const s = document.createElement("script"); s.src = SDK + src; s.onload = res; s.onerror = ()=>rej(new Error("load " + src)); document.head.appendChild(s); }); }
  // Signed in on this browser before? Go straight in while Google confirms it; only signed-out visitors see the sign-in screen.
  if (getMark().uid) hideGate(); else showGate();
  load("firebase-app-compat.js").then(()=>Promise.all([load("firebase-auth-compat.js"), load("firebase-firestore-compat.js")])).then(()=>{
    firebase.initializeApp(CFG);
    auth = firebase.auth(); db = firebase.firestore();
    auth.getRedirectResult().catch(e=>{ if (e && e.code) gateStatus("Couldn't sign in: " + (e.message || e.code), true); });
    auth.onAuthStateChanged(u=>{
      if (u) { afterSignIn(u); }
      else { user = null; if (!kicked) { gateSignIn(); if (idleNote) gateStatus(idleNote); } showGate(); }
    });
    setInterval(()=>checkUpload("timer"), 20000);
    document.addEventListener("visibilitychange", ()=>{ if (document.hidden) checkUpload("hidden"); });
    window.addEventListener("pagehide", ()=>checkUpload("pagehide"));
  }).catch(()=>{
    gateStatus("Couldn't reach the sign-in service. Check your internet connection and refresh the page.", true);
  });
})();
