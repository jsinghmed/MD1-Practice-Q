import assert from "node:assert/strict";
import fs from "node:fs";
import worker, {parseSchedule} from "./worker.js";

const env = {SITE:"https://jjqbank.com", FIREBASE_PROJECT:"p", FIREBASE_API_KEY:"k", TOKEN_KEY:"x".repeat(40)};
const sched = fs.readFileSync(new URL("../schedule/md1-fall-2026.js", import.meta.url), "utf8");
assert.ok(parseSchedule(sched).some(e => e.x === "Genetics Final Exam"), "real schedule file parses");

const progress = JSON.stringify({ans:{q1:1}, plan:{type:"jj", blocks:[{id:"old", d:"2026-12-05", x:"Existing", m:30}], done:{}}});
let user = {approved:{booleanValue:true}, lastSeen:{timestampValue:new Date().toISOString()}};
const inbox = {}, writes = [];
const jwt = "a." + Buffer.from(JSON.stringify({email:"s@example.com"})).toString("base64url") + ".c";
const res = (o, s = 200) => new Response(typeof o === "string" ? o : JSON.stringify(o), {status:s});
globalThis.fetch = async (u, o = {}) => {
  u = String(u);
  if (u.startsWith("https://securetoken")) return String(o.body).includes("refresh_token=good") ? res({id_token:jwt, user_id:"U1", refresh_token:"good"}) : res({}, 400);
  if (u.endsWith("/firebase-config.js")) return res('window.JJ_ADMINS = ["boss@example.com"];');
  if (u.endsWith("md1-fall-2026.js")) return res(sched);
  const path = u.split("/documents/")[1].split("?")[0];
  if (o.method === "PATCH") { writes.push(path); const b = JSON.parse(o.body); Object.assign(inbox, b.fields.ops.mapValue.fields); return res({}); }
  if (path === "users/U1") return res({fields:user});
  if (path === "users/U1/private/progress") return res({fields:{data:{stringValue:progress}}});
  if (path === "users/U1/private/plannerInbox") return Object.keys(inbox).length ? res({fields:{ops:{mapValue:{fields:inbox}}}}) : res({}, 404);
  throw new Error("unexpected " + u);
};
const call = (path, init) => worker.fetch(new Request("https://w.dev" + path, init), env);
const post = (path, body, h = {}) => call(path, {method:"POST", headers:{"content-type":"application/json", ...h}, body:typeof body === "string" ? body : JSON.stringify(body)});

assert.equal((await post("/mcp", {})).status, 401);
assert.equal((await post("/register", {redirect_uris:["https://evil.example/cb"]})).status, 400);
const ru = "https://claude.ai/api/mcp/auth_callback";
const {client_id} = await (await post("/register", {redirect_uris:[ru]})).json();
const verifier = "v".repeat(50);
const cc = Buffer.from(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))).toString("base64url");
const a = await call("/authorize?" + new URLSearchParams({client_id, redirect_uri:ru, response_type:"code", code_challenge:cc, code_challenge_method:"S256", state:"st"}));
assert.equal(a.status, 302);
const req = new URL(a.headers.get("location")).searchParams.get("req");
assert.equal((await post("/approve", {req, refreshToken:"good"}, {origin:"https://evil.example"})).status, 403);
const ok = {origin:env.SITE};
assert.equal((await post("/approve", {req, refreshToken:"bad"}, ok)).status, 403);
const to = new URL((await (await post("/approve", {req, refreshToken:"good", tz:"America/St_Kitts"}, ok)).json()).redirect);
assert.equal(to.searchParams.get("state"), "st");
const form = v => new URLSearchParams({grant_type:"authorization_code", code:to.searchParams.get("code"), client_id, redirect_uri:ru, code_verifier:v}).toString();
assert.equal((await post("/token", form("wrong"))).status, 400);
const tok = await (await post("/token", form(verifier))).json();
assert.ok(tok.access_token && tok.refresh_token);
assert.equal((await post("/token", new URLSearchParams({grant_type:"refresh_token", refresh_token:tok.refresh_token, client_id}).toString())).status, 200);
assert.equal((await post("/mcp", {}, {authorization:"Bearer " + tok.refresh_token})).status, 401, "refresh token is not an access token");

const auth = {authorization:"Bearer " + tok.access_token};
const tool = async (name, args) => { const r = (await (await post("/mcp", {jsonrpc:"2.0", id:1, method:"tools/call", params:{name, arguments:args}}, auth)).json()).result;
  return r.isError ? {error:r.content[0].text} : JSON.parse(r.content[0].text); };
const list = await (await post("/mcp", {jsonrpc:"2.0", id:1, method:"tools/list"}, auth)).json();
assert.equal(list.result.tools.length, 5);
const get = () => tool("get_schedule", {date:"2026-12-07"});
const added = (await tool("add_items", {items:[{text:"Genetics review", date:"2026-12-07", class:"genetics", duration_minutes:60}, {text:"Second", date:"2026-12-07"}]})).added;
let d = (await get()).days[0];
assert.deepEqual(d.tasks.map(t => t.text), ["Genetics review", "Second"]);
assert.ok(d.classes_and_exams.some(e => e.title === "Genetics Final Exam"));
await tool("complete_item", {id:added[0].id});
await tool("update_item", {id:added[0].id, date:"2026-12-08"});
d = (await tool("get_schedule", {date:"2026-12-08"})).days[0];
assert.ok(d.tasks[0].done, "tick follows a moved task");
await tool("delete_item", {id:added[1].id});
assert.equal((await get()).days[0].tasks.length, 0);
assert.ok((await tool("add_items", {items:[{text:"x", date:"2026-02-31"}]})).error);
assert.ok((await tool("delete_item", {id:"nope"})).error);
assert.ok(writes.every(p => p === "users/U1/private/plannerInbox"), "saved progress is never written");

for (const bad of [{blocked:{booleanValue:true}}, {approved:{booleanValue:false}}, {lastSeen:{timestampValue:"2026-01-01T00:00:00Z"}}]) {
  const keep = user; user = {...keep, ...bad}; assert.ok((await get()).error, JSON.stringify(bad)); user = keep;
}
// applying the same changes twice on the site does nothing the second time
const ops = Object.values(inbox).map(v => JSON.parse(v.stringValue)), plan = JSON.parse(progress).plan;
assert.equal(globalThis.JJOps.apply(plan, ops), ops.length);
assert.equal(globalThis.JJOps.apply(plan, ops), 0);
assert.deepEqual(plan.blocks.map(b => b.x), ["Existing", "Genetics review"]);
console.log("all connector tests passed");
