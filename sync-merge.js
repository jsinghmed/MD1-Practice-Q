// Combining two copies of the same person's saved state, when a second device has been used.
// Lives on its own so the site, and tests/check.py, run exactly the same code.
//
// Lists and maps are unioned; where both sides set the same thing, `winner` ("a" or "b") is kept.
// The planner (S.plan) gets its own merge: before December 2026 the winner's whole plan replaced
// the other's, so a block edited on one device lost that edit as soon as the other device synced,
// and ticks made on one device could disappear. Blocks are now combined one by one.
(function(g){

  // Blocks are matched by id. The winner wins field by field, so a field only the other device
  // knows about (a question set attached on a laptop, say) survives. Clearing a field on the
  // winning device still wins, because the editor writes an explicit null rather than dropping it.
  function mergeBlocks(lb, wb, tomb){
    const by = new Map(), extra = [];
    (lb || []).forEach(b => { if (!b) return; b.id ? by.set(b.id, Object.assign({}, b)) : 0; });
    (wb || []).forEach(b => { if (!b) return;
      if (!b.id) { extra.push(Object.assign({}, b)); return; }
      by.set(b.id, by.has(b.id) ? Object.assign({}, by.get(b.id), b) : Object.assign({}, b)); });
    return Array.from(by.values()).concat(extra).filter(b => !tomb[b.id]);
  }

  function mergePlan(L, W){
    if (!L) return W; if (!W) return L;
    const out = Object.assign({}, L, W);                     // settings (hours, rest, view…): winner wins
    // a block deleted on either device stays deleted; entries older than 90 days are dropped
    const cut = Date.now() - 90 * 24 * 60 * 60 * 1000, tomb = {};
    Object.entries(Object.assign({}, L.tomb || {}, W.tomb || {})).forEach(([id, at]) => { if (+at > cut) tomb[id] = +at; });
    out.tomb = tomb;
    out.blocks = mergeBlocks(L.blocks, W.blocks, tomb);
    // ticks are progress: a tick made on either device is kept
    ["done", "subj", "vd", "ord", "miss"].forEach(k => { if (L[k] || W[k]) out[k] = Object.assign({}, L[k] || {}, W[k] || {}); });
    out.cx = Array.from(new Set([].concat(L.cx || [], W.cx || []))).slice(-500);   // ops already applied
    return out;
  }

  function merge(a, b, winner){
    const W = winner === "a" ? a : b, L = winner === "a" ? b : a;
    const out = Object.assign({}, L, W);
    const MAPS = ["use","copied","bjg","ans","sel","strike","flag","notes","nimg","hl","ghl","order","qtime","first","chgq","tries","posId","pos","scr","qshuf","snap","curBy","fu","S_unused"];
    MAPS.forEach(k=>{ if (L[k] || W[k]) out[k] = Object.assign({}, L[k]||{}, W[k]||{}); });
    // tries: the higher tally per question, so shared history is not counted twice
    if (L.tries || W.tries) { out.tries = Object.assign({}, out.tries); Object.keys(Object.assign({}, L.tries, W.tries)).forEach(id=>{ out.tries[id] = Math.max(+(L.tries||{})[id]||0, +(W.tries||{})[id]||0); }); }
    if (L.qtime || W.qtime) { out.qtime = Object.assign({}, out.qtime); Object.keys(L.qtime||{}).forEach(id=>{ out.qtime[id] = Math.max(+(L.qtime||{})[id]||0, +(W.qtime||{})[id]||0); }); }
    out.anki = Array.from(new Set([...(W.anki||[]), ...(L.anki||[])]));
    out.ac = ((W.ac||[]).length >= (L.ac||[]).length ? W.ac : L.ac) || [];
    if (L.plan || W.plan) out.plan = mergePlan(L.plan, W.plan);
    // practice tests: keep both sets; renumber any id clash
    const tests = (W.tests||[]).map(t=>Object.assign({}, t)), used = new Set(tests.map(t=>t.id));
    let seq = Math.max(0, +W.testSeq||0, +L.testSeq||0, ...tests.map(t=>+t.id||0));
    (L.tests||[]).forEach(t=>{
      const same = tests.find(x=>x.id===t.id && x.name===t.name && JSON.stringify(x.ids)===JSON.stringify(t.ids));
      if (same) return;
      const c = Object.assign({}, t); if (used.has(c.id)) c.id = ++seq; used.add(c.id); tests.push(c);
    });
    out.tests = tests; out.testSeq = Math.max(seq, ...tests.map(t=>+t.id||0), 0);
    return out;
  }

  // a block is deleted on this device: remember it so the delete survives the next sync
  function tombstone(plan, id){
    if (!plan || !id) return;
    plan.tomb = plan.tomb || {};
    plan.tomb[id] = Date.now();
    const cut = Date.now() - 90 * 24 * 60 * 60 * 1000;
    Object.keys(plan.tomb).forEach(k => { if (!(+plan.tomb[k] > cut)) delete plan.tomb[k]; });
  }

  g.JJ_MERGE = merge;
  g.JJ_MERGE_PLAN = mergePlan;
  g.JJ_TOMBSTONE = tombstone;
})(typeof globalThis !== "undefined" ? globalThis : this);
