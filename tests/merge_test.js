// Two devices, one account. Checks that combining their saved state never loses planner work.
// Run by tests/check.py (group: syntax). Add a case here whenever a sync bug turns up.
require("../sync-merge.js");

let bad = 0;
const ok = (name, cond) => { if (!cond) { console.log("FAIL: " + name); bad++; } };
const plan = o => Object.assign({blocks: [], done: {}}, o);

// 1. The real bug (Dec 2026): a block edited on the laptop, then the phone (which never saw that
//    edit) syncs as the winner. The question set attached on the laptop must survive.
{
  const laptop = {plan: plan({blocks: [{id: "b1", x: "Embryology", d: "2026-12-10", qs: {k: "ce:all", a: 1, b: 82}}]})};
  const phone  = {plan: plan({blocks: [{id: "b1", x: "Embryology", d: "2026-12-10"}]})};
  const out = JJ_MERGE(phone, laptop, "a").plan;                 // phone wins clashes
  ok("block survives", out.blocks.length === 1);
  ok("question set kept", out.blocks[0].qs && out.blocks[0].qs.b === 82);
}

// 2. Clearing the question set on the winning device still clears it (the editor writes null).
{
  const old = {plan: plan({blocks: [{id: "b1", qs: {k: "ce:all", a: 1, b: 82}}]})};
  const now = {plan: plan({blocks: [{id: "b1", qs: null}]})};
  ok("clearing wins", JJ_MERGE(now, old, "a").plan.blocks[0].qs === null);
}

// 3. Blocks added on either device are all kept.
{
  const a = {plan: plan({blocks: [{id: "b1", x: "A"}, {id: "b2", x: "B"}]})};
  const b = {plan: plan({blocks: [{id: "b1", x: "A"}, {id: "b3", x: "C"}]})};
  const ids = JJ_MERGE(a, b, "a").plan.blocks.map(x => x.id).sort();
  ok("blocks unioned", ids.join(",") === "b1,b2,b3");
}

// 4. A tick made on either device is kept: progress is never dropped.
{
  const a = {plan: plan({done: {"B|b1|2026-12-10": 1}})};
  const b = {plan: plan({done: {"B|b2|2026-12-11": 1}})};
  const d = JJ_MERGE(a, b, "b").plan.done;
  ok("ticks unioned", d["B|b1|2026-12-10"] && d["B|b2|2026-12-11"]);
}

// 5. A block deleted on one device stays deleted, even when the other device still has it.
{
  const kept = {plan: plan({blocks: [{id: "b1", x: "A"}, {id: "b2", x: "B"}]})};
  const gone = {plan: plan({blocks: [{id: "b1", x: "A"}]})};
  JJ_TOMBSTONE(gone.plan, "b2");
  ok("delete sticks when the deleter wins", JJ_MERGE(gone, kept, "a").plan.blocks.map(x => x.id).join() === "b1");
  ok("delete sticks when the deleter loses", JJ_MERGE(gone, kept, "b").plan.blocks.map(x => x.id).join() === "b1");
}

// 6. Tombstones older than 90 days are forgotten, so the list cannot grow without end.
{
  const a = {plan: plan({blocks: [{id: "b9", x: "A"}], tomb: {"b9": Date.now() - 200 * 24 * 60 * 60 * 1000}})};
  const out = JJ_MERGE(a, {plan: plan({})}, "a").plan;
  ok("old tombstone dropped", !out.tomb["b9"] && out.blocks.length === 1);
}

// 7. The rest of the state still merges as before: answers and flags are unioned, winner wins a clash.
{
  const a = {ans: {q1: "A", q2: "B"}, flag: {q1: 1}, anki: [1, 2]};
  const b = {ans: {q2: "C", q3: "D"}, anki: [2, 3]};
  const out = JJ_MERGE(a, b, "a");
  ok("answers unioned", out.ans.q1 === "A" && out.ans.q3 === "D");
  ok("winner wins a clash", out.ans.q2 === "B");
  ok("anki unioned", out.anki.sort().join() === "1,2,3");
}

// 8. A plan on only one side comes through untouched.
{
  ok("plan from one side", JJ_MERGE({plan: plan({blocks: [{id: "b1"}]})}, {}, "b").plan.blocks.length === 1);
}

if (bad) { console.log(bad + " merge test(s) failed"); process.exit(1); }
console.log("merge tests passed");
