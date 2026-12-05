// "Connect your Claude" on the Study Planner, and pick-up of the changes a person's Claude sends.
// Stays completely off until JJ_CLAUDE_URL is filled in with the deployed connector address.
(function(){
  const URL_ = String(window.JJ_CLAUDE_URL || "").replace(/\/+$/, "");
  if (!URL_) return;
  let box = null, progress = null, uid = "", ops = [], busy = false, told = false;
  const parse = t => { try { return JSON.parse(t) || {}; } catch(e) { return {}; } };

  async function pickUp(){
    if (busy || !ops.length || !window.JJP || !JJP.claudeApply || window.JJ_HOLD) return;
    if (window.JJ_TIMED && window.JJ_TIMED()) return;                 // never during a timed block
    busy = true;
    try {
      const snap = await progress.get({source:"server"}); if (!snap.exists) return;
      const cloud = snap.data(), mark = parse(localStorage.getItem("jj-sync"));
      const saved = (parse(cloud.data).plan || {}).cx || [];
      const gone = ops.filter(o => saved.includes(o.id));             // safely in saved progress: clear from the inbox
      if (gone.length) { const u = {}; gone.forEach(o => u["ops." + o.id] = firebase.firestore.FieldValue.delete()); await box.update(u); }
      const fresh = ops.filter(o => !saved.includes(o.id));
      if (!fresh.length) return;
      // Only an up-to-date tab may apply changes, so an old tab can never save over newer progress.
      if (mark.uid !== uid || mark.rev !== cloud.rev) {
        if (!told) { told = true; JJP.claudeNote("Refresh the page to get the changes from your Claude"); }
        return;
      }
      JJP.claudeApply(fresh);
    } catch(e) { console.warn("JJ Claude pick-up", e); }
    finally { busy = false; }
  }

  function start(){
    if (!window.firebase || !firebase.apps || !firebase.apps.length || !firebase.auth || !firebase.firestore) return setTimeout(start, 1000);
    let stop = null;
    firebase.auth().onAuthStateChanged(u => {
      if (stop) { stop(); stop = null; } ops = []; told = false; uid = u ? u.uid : "";
      if (!u) return;
      const ref = firebase.firestore().collection("users").doc(u.uid).collection("private");
      box = ref.doc("plannerInbox"); progress = ref.doc("progress");
      stop = box.onSnapshot(d => { ops = Object.values((d.exists && d.data().ops) || {}).map(parse).filter(o => o.id); setTimeout(pickUp, 500); }, e => console.warn("JJ Claude inbox", e));
    });
    setInterval(pickUp, 12000);
  }
  start();

  function dialog(){
    const link = URL_ + "/mcp", w = document.createElement("div"); w.className = "pmodal";
    w.innerHTML = `<div class="pmbox jxbox" role="dialog" aria-modal="true" aria-label="Connect your Claude">
      <h3>Connect your Claude</h3>
      <p>Let your own Claude read your planner and add, change, check off or delete your tasks.</p>
      <label class="jxf">Connector address<input readonly value="${link}"></label>
      <ol><li>In Claude, open <b>Customize &gt; Connectors</b> and choose <b>Add custom connector</b>.</li>
      <li>Name it <b>JJ QBank Planner</b>, paste the address and add it.</li>
      <li>Press <b>Connect</b>, sign in with the same Google account you use here, and press <b>Allow</b>.</li>
      <li>Try: "Add 1 hour of Genetics questions to my JJ QBank planner today."</li></ol>
      <p class="jxhelp">Changes show up here within a few seconds while JJ QBank is open, or the next time you open it. Your question progress is never changed. You can disconnect in Claude at any time.</p>
      <div class="pmfoot jxfoot"><span class="jxsp"></span><button class="pbtn" data-cc-close>Close</button><button class="pbtn pri" data-cc-copy>Copy address</button></div></div>`;
    w.addEventListener("click", e => {
      if (e.target === w || e.target.closest("[data-cc-close]")) w.remove();
      const c = e.target.closest("[data-cc-copy]");
      if (c) navigator.clipboard.writeText(link).then(() => c.textContent = "Copied", () => w.querySelector("input").select());
    });
    document.body.appendChild(w);
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-cc-open]")) dialog(); });
})();
