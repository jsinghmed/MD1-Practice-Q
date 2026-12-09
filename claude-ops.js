// Changes made from a person's Claude arrive as small "ops". The same function applies them on the site
// and inside the connector, so both always agree. It only ever touches the planner's blocks and ticks.
(function(g){
  function apply(plan, ops){
    plan.blocks = plan.blocks || []; plan.done = plan.done || {}; plan.cx = plan.cx || [];
    let n = 0;
    ops.slice().sort((a, b) => a.at - b.at).forEach(o => {
      if (!o || !o.id || plan.cx.includes(o.id)) return;
      const b = plan.blocks.find(x => x.id === o.bid);
      if (o.op === "add" && o.block && !b) plan.blocks.push(Object.assign({}, o.block));
      else if (o.op === "update" && b) {
        const from = b.d; Object.assign(b, o.patch);
        if (!b.rep && b.d !== from && plan.done["B|" + b.id + "|" + from]) {
          delete plan.done["B|" + b.id + "|" + from]; plan.done["B|" + b.id + "|" + b.d] = 1; }
      }
      else if (o.op === "done" && b) { const k = "B|" + b.id + "|" + o.date; if (o.done) plan.done[k] = 1; else delete plan.done[k]; }
      else if (o.op === "delete" && b) { plan.blocks = plan.blocks.filter(x => x.id !== o.bid);
        plan.tomb = plan.tomb || {}; plan.tomb[o.bid] = Date.now(); }                 // so the delete survives a sync from another device
      plan.cx.push(o.id); n++;
    });
    if (plan.cx.length > 500) plan.cx = plan.cx.slice(-500);
    return n;
  }
  g.JJOps = {apply};
})(typeof globalThis !== "undefined" ? globalThis : this);
