// JJ QBank Study Planner connector: a remote MCP server for Claude, run as a Cloudflare Worker.
// Each person signs in with Google on jjqbank.com. The worker then acts only as that person, so the
// Firestore security rules still apply. It READS saved progress and NEVER writes it: changes go to
// users/{uid}/private/plannerInbox and the site applies them. No database and no secrets in this repo.
import "../claude-ops.js";

const REDIRECTS = [/^https:\/\/claude\.ai\/api\/mcp\/auth_callback$/, /^https:\/\/claude\.com\/api\/mcp\/auth_callback$/,
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\/[\w\-./]*$/];
const CLASSES = {physiology:"phys", biochemistry:"bio", anatomy:"anat", embryology:"emb", histology:"his", "cell biology":"cb",
  genetics:"gen", ethics:"eth", pbmr:"pbmr", icm:"icm", tbl:"tbl", none:""};
const CLASS_NAME = Object.fromEntries(Object.entries(CLASSES).map(([n, k]) => [k, n]));
const WEEK = 7 * 864e5;

const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = u => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
async function key(env){
  if (!env.TOKEN_KEY || env.TOKEN_KEY.length < 32) throw new Error("TOKEN_KEY secret is missing or too short");
  return crypto.subtle.importKey("raw", await crypto.subtle.digest("SHA-256", enc.encode(env.TOKEN_KEY)), "AES-GCM", false, ["encrypt", "decrypt"]);
}
async function seal(env, type, data, ttl){
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const body = JSON.stringify({...data, t:type, exp:ttl ? Date.now() + ttl * 1000 : 0});
  const c = new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv}, await key(env), enc.encode(body)));
  const out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12); return b64(out);
}
async function unseal(env, type, token){
  const k = await key(env);
  try {
    const u = unb64(String(token || ""));
    const o = JSON.parse(dec.decode(await crypto.subtle.decrypt({name:"AES-GCM", iv:u.slice(0, 12)}, k, u.slice(12))));
    return o.t === type && (!o.exp || o.exp > Date.now()) ? o : null;
  } catch(e) { return null; }
}

class Denied extends Error {}
const json = (o, status = 200, h = {}) => new Response(JSON.stringify(o), {status, headers:{"content-type":"application/json", "cache-control":"no-store", ...h}});

// ---------- Firebase, as the signed-in person ----------
async function idToken(env, rt){
  const r = await fetch("https://securetoken.googleapis.com/v1/token?key=" + env.FIREBASE_API_KEY, {method:"POST",
    headers:{"content-type":"application/x-www-form-urlencoded", referer:env.SITE + "/"}, body:new URLSearchParams({grant_type:"refresh_token", refresh_token:rt})});
  if (!r.ok) throw new Denied("Your JJ QBank sign-in has expired. Disconnect and reconnect the connector.");
  const j = await r.json();
  const claims = JSON.parse(dec.decode(unb64(j.id_token.split(".")[1])));
  return {token:j.id_token, uid:j.user_id, email:String(claims.email || "").toLowerCase(), rt:j.refresh_token || rt};
}
const docUrl = (env, path) => `https://firestore.googleapis.com/v1/projects/${env.FIREBASE_PROJECT}/databases/(default)/documents/${path}`;
async function getDoc(env, who, path){
  const r = await fetch(docUrl(env, path), {headers:{authorization:"Bearer " + who.token}});
  if (r.status === 404) return null;
  if (!r.ok) throw new Denied("JJ QBank refused access to your data (" + r.status + ").");
  return (await r.json()).fields || {};
}
async function admins(env){
  const t = await (await fetch(env.SITE + "/firebase-config.js")).text();
  const m = t.match(/JJ_ADMINS\s*=\s*(\[[^\]]*\])/);
  try { return m ? JSON.parse(m[1]).map(e => e.toLowerCase()) : []; } catch(e) { return []; }
}
// The same door rules as the site: blocked, not yet approved, or away for over a week means no access.
async function signedInPerson(env, rt){
  const who = await idToken(env, rt), d = await getDoc(env, who, "users/" + who.uid);
  if (!d) throw new Denied("Open jjqbank.com and sign in once before connecting.");
  if ((await admins(env)).includes(who.email)) return who;
  if (d.blocked?.booleanValue) throw new Denied("Your access to JJ QBank has been removed.");
  if (d.approved?.booleanValue === false) throw new Denied("Your JJ QBank request is still waiting for approval.");
  const seen = Math.max(Date.parse(d.lastSeen?.timestampValue || 0) || 0, d.requestedAt ? Date.parse(d.approvedAt?.timestampValue || 0) || 0 : 0);
  if (Date.now() - seen > WEEK) throw new Denied("You haven't been on JJ QBank in over a week. Open jjqbank.com first.");
  return who;
}
async function loadPlan(env, who){
  const p = await getDoc(env, who, `users/${who.uid}/private/progress`);
  let plan = {};
  if (p?.data?.stringValue) plan = JSON.parse(p.data.stringValue).plan || {};
  const box = await getDoc(env, who, `users/${who.uid}/private/plannerInbox`);
  const ops = Object.values(box?.ops?.mapValue?.fields || {}).map(v => JSON.parse(v.stringValue));
  globalThis.JJOps.apply(plan, ops);
  return {plan, waiting:ops.filter(o => o).length};
}
async function sendOps(env, who, ops){
  const q = ops.map(o => "updateMask.fieldPaths=" + encodeURIComponent("ops." + o.id)).join("&");
  const fields = {ops:{mapValue:{fields:Object.fromEntries(ops.map(o => [o.id, {stringValue:JSON.stringify(o)}]))}}};
  const r = await fetch(docUrl(env, `users/${who.uid}/private/plannerInbox`) + "?" + q,
    {method:"PATCH", headers:{authorization:"Bearer " + who.token, "content-type":"application/json"}, body:JSON.stringify({fields})});
  if (!r.ok) throw new Denied("Couldn't save to your planner (" + r.status + ").");
}

// ---------- dates and the class schedule ----------
const today = tz => { try { return new Intl.DateTimeFormat("en-CA", {timeZone:tz}).format(new Date()); } catch(e) { return new Date().toISOString().slice(0, 10); } };
const addD = (s, n) => new Date(Date.parse(s + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
const weekday = s => new Date(s + "T12:00:00Z").getUTCDay();
function dateArg(v, tz){
  if (v === undefined || v === "" || v === "today") return today(tz);
  if (v === "tomorrow") return addD(today(tz), 1);
  if (!/^\d{4}-\d\d-\d\d$/.test(v) || isNaN(Date.parse(v + "T12:00:00Z")) || addD(v, 0) !== v) throw new Denied("Use a real date as YYYY-MM-DD, \"today\" or \"tomorrow\".");
  return v;
}
export function parseSchedule(src){
  const a = src.indexOf("ev:["); if (a < 0) return [];
  const z = src.lastIndexOf("]");
  try { return JSON.parse(src.slice(a + 3, z + 1)); } catch(e) { return []; }
}
async function classEvents(env){
  try { return parseSchedule(await (await fetch(env.SITE + "/schedule/md1-fall-2026.js")).text()); } catch(e) { return []; }
}

// ---------- tools ----------
const FIELDS = {
  text:{type:"string", maxLength:120, description:"What the task says"},
  date:{type:"string", description:"YYYY-MM-DD, today or tomorrow"},
  time:{type:"string", description:"Optional 24-hour HH:MM. Empty string for all day."},
  duration_minutes:{type:"integer", minimum:0, maximum:1440},
  class:{type:"string", enum:Object.keys(CLASSES)},
  note:{type:"string", maxLength:1000},
  repeat_weekly:{type:"boolean"}
};
const obj = (properties, required = []) => ({type:"object", properties, required, additionalProperties:false});
export const TOOLS = [
  {name:"get_schedule", description:"Read the person's JJ QBank study planner: their own planner tasks (with ids and done state) and class schedule events and exams. The automatic JJ Method tasks shown on the site are not included. Call this before adding, to avoid duplicates.",
    inputSchema:obj({date:FIELDS.date, days:{type:"integer", minimum:1, maximum:31}}), annotations:{readOnlyHint:true}},
  {name:"add_items", description:"Add one or more tasks to the person's JJ QBank study planner, in the order given.",
    inputSchema:obj({items:{type:"array", minItems:1, maxItems:30, items:obj(FIELDS, ["text", "date"])}}, ["items"])},
  {name:"update_item", description:"Change a planner task. Only the fields given change. Changing a weekly task changes every week.",
    inputSchema:obj({id:{type:"string"}, ...FIELDS}, ["id"])},
  {name:"complete_item", description:"Check a planner task off, or uncheck it with done=false. date is the day being checked off (needed for weekly tasks).",
    inputSchema:obj({id:{type:"string"}, date:FIELDS.date, done:{type:"boolean"}}, ["id"])},
  {name:"delete_item", description:"Permanently delete a planner task (a weekly task is removed from every week). Only when the person clearly asks.",
    inputSchema:obj({id:{type:"string"}}, ["id"]), annotations:{destructiveHint:true}}
];
const rid = p => p + Date.now().toString(36) + [...crypto.getRandomValues(new Uint8Array(4))].map(x => (x % 36).toString(36)).join("");
function fields(a, tz){
  const o = {};
  if (a.text !== undefined) { o.x = String(a.text).trim().slice(0, 120); if (!o.x) throw new Denied("A task needs some text."); }
  if (a.date !== undefined) o.d = dateArg(a.date, tz);
  if (a.time !== undefined) { if (a.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(a.time)) throw new Denied("Time must be HH:MM."); o.t = a.time; }
  if (a.duration_minutes !== undefined) o.m = Math.max(0, Math.min(1440, parseInt(a.duration_minutes) || 0));
  if (a.class !== undefined) { const c = CLASSES[String(a.class).toLowerCase()]; if (c === undefined) throw new Denied("Unknown class."); o.c = c; }
  if (a.note !== undefined) o.note = String(a.note).slice(0, 1000);
  if (a.repeat_weekly !== undefined) o.rep = a.repeat_weekly ? 1 : 0;
  return o;
}
const onDay = (b, d) => b.d === d || (b.rep && b.d <= d && weekday(b.d) === weekday(d));
const view = (plan, b, d) => ({id:b.id, text:b.x, date:d, time:b.t || undefined, duration_minutes:b.m || undefined,
  class:b.c ? CLASS_NAME[b.c] : undefined, note:b.note || undefined, repeat_weekly:b.rep ? true : undefined, done:!!plan.done?.["B|" + b.id + "|" + d]});

export async function runTool(env, who, tz, name, a = {}){
  const {plan, waiting} = await loadPlan(env, who);
  const find = id => { const b = plan.blocks.find(x => x.id === id); if (!b) throw new Denied("No planner task with that id. Call get_schedule first."); return b; };
  const op = (kind, o) => ({id:rid("o"), at:Date.now(), op:kind, ...o});
  const setUp = plan.type ? undefined : "The person has not set up the Study Planner on the site yet. They need to open it and choose a plan type to see tasks.";
  if (name === "get_schedule") {
    const from = dateArg(a.date, tz), n = Math.max(1, Math.min(31, parseInt(a.days) || 1)), ev = await classEvents(env);
    const days = Array.from({length:n}, (_, i) => { const d = addD(from, i); return {date:d,
      tasks:plan.blocks.filter(b => onDay(b, d)).map(b => view(plan, b, d)),
      classes_and_exams:ev.filter(e => e.d === d).map(e => ({time:e.t, title:e.x, kind:e.k}))}; });
    return {today:today(tz), days, upcoming_exams:ev.filter(e => e.k === "exam" && e.d >= today(tz)).slice(0, 8).map(e => ({date:e.d, time:e.t, title:e.x})),
      changes_not_yet_picked_up_by_the_site:waiting || undefined, setup:setUp};
  }
  if (name === "add_items") {
    if (!Array.isArray(a.items) || !a.items.length || a.items.length > 30) throw new Denied("Give 1 to 30 items.");
    const ops = a.items.map((it, i) => {
      if (!it.text || !it.date) throw new Denied("Each item needs text and a date.");
      const block = {id:rid("c"), d:"", x:"", t:"", m:0, rep:0, c:"", n:"", pg:"", links:[], u:"", note:"", col:"", rem:-1, vid:"", qs:null, ...fields(it, tz)};
      return {...op("add", {bid:block.id, block}), at:Date.now() + i};
    });
    await sendOps(env, who, ops);
    return {added:ops.map(o => view(plan, o.block, o.block.d)), setup:setUp};
  }
  if (name === "update_item") {
    const b = find(a.id), patch = fields(a, tz);
    if (!Object.keys(patch).length) throw new Denied("Nothing to change.");
    await sendOps(env, who, [op("update", {bid:b.id, patch})]);
    return {updated:view(plan, {...b, ...patch}, patch.d || b.d)};
  }
  if (name === "complete_item") {
    const b = find(a.id), d = a.date ? dateArg(a.date, tz) : (b.rep ? today(tz) : b.d), done = a.done !== false;
    if (!onDay(b, d)) throw new Denied("That task isn't on " + d + ".");
    await sendOps(env, who, [op("done", {bid:b.id, date:d, done})]);
    return {...view(plan, b, d), done};
  }
  if (name === "delete_item") {
    const b = find(a.id);
    await sendOps(env, who, [op("delete", {bid:b.id})]);
    return {deleted:{id:b.id, text:b.x}};
  }
  throw new Denied("Unknown tool.");
}

// ---------- MCP ----------
async function mcp(req, env, origin){
  const challenge = () => json({error:"invalid_token"}, 401, {"www-authenticate":`Bearer resource_metadata="${origin}/.well-known/oauth-protected-resource"`});
  const at = await unseal(env, "at", (req.headers.get("authorization") || "").replace(/^Bearer /i, ""));
  if (!at) return challenge();
  if (req.method !== "POST") return new Response(null, {status:405, headers:{allow:"POST"}});
  let m; try { m = await req.json(); } catch(e) { return json({jsonrpc:"2.0", id:null, error:{code:-32700, message:"Parse error"}}, 400); }
  if (!m || Array.isArray(m)) return json({jsonrpc:"2.0", id:null, error:{code:-32600, message:"Invalid request"}}, 400);
  if (m.id === undefined) return new Response(null, {status:202});
  const ok = result => json({jsonrpc:"2.0", id:m.id, result});
  if (m.method === "initialize") return ok({protocolVersion:m.params?.protocolVersion || "2025-06-18", capabilities:{tools:{}}, serverInfo:{name:"JJ QBank Study Planner", version:"1.0.0"}});
  if (m.method === "ping") return ok({});
  if (m.method === "tools/list") return ok({tools:TOOLS});
  if (m.method === "tools/call") {
    try {
      const who = await signedInPerson(env, at.rt);
      return ok({content:[{type:"text", text:JSON.stringify(await runTool(env, who, at.tz, m.params?.name, m.params?.arguments || {}))}]});
    } catch(e) {
      if (!(e instanceof Denied)) console.error(e.message);
      return ok({content:[{type:"text", text:e instanceof Denied ? e.message : "Something went wrong in the planner connector."}], isError:true});
    }
  }
  return json({jsonrpc:"2.0", id:m.id, error:{code:-32601, message:"Method not found"}});
}

// ---------- sign-in (OAuth with PKCE) ----------
async function oauth(req, env, url){
  const origin = url.origin, p = url.pathname;
  if (p.startsWith("/.well-known/oauth-protected-resource")) return json({resource:origin + "/mcp", authorization_servers:[origin]});
  if (p.startsWith("/.well-known/oauth-authorization-server")) return json({issuer:origin, authorization_endpoint:origin + "/authorize", token_endpoint:origin + "/token",
    registration_endpoint:origin + "/register", response_types_supported:["code"], grant_types_supported:["authorization_code", "refresh_token"],
    code_challenge_methods_supported:["S256"], token_endpoint_auth_methods_supported:["none"]});
  if (p === "/register" && req.method === "POST") {
    const b = await req.json().catch(() => ({})), r = b.redirect_uris;
    if (!Array.isArray(r) || !r.length || r.length > 5 || !r.every(u => REDIRECTS.some(x => x.test(u)))) return json({error:"invalid_redirect_uri"}, 400);
    return json({client_id:await seal(env, "client", {r}), redirect_uris:r, token_endpoint_auth_method:"none", grant_types:["authorization_code", "refresh_token"], response_types:["code"]}, 201);
  }
  if (p === "/authorize") {
    const q = url.searchParams, c = await unseal(env, "client", q.get("client_id")), ru = q.get("redirect_uri");
    if (!c || !c.r.includes(ru)) return json({error:"invalid_client"}, 400);
    if (q.get("response_type") !== "code" || q.get("code_challenge_method") !== "S256" || !q.get("code_challenge")) return json({error:"invalid_request"}, 400);
    const r = await seal(env, "req", {cid:q.get("client_id"), ru, cc:q.get("code_challenge"), state:q.get("state") || ""}, 600);
    return Response.redirect(env.SITE + "/connect.html?req=" + r, 302);
  }
  if (p === "/approve") {
    const cors = {"access-control-allow-origin":env.SITE, "access-control-allow-headers":"content-type", "access-control-allow-methods":"POST"};
    if (req.method === "OPTIONS") return new Response(null, {status:204, headers:cors});
    if (req.method !== "POST" || req.headers.get("origin") !== env.SITE) return json({error:"forbidden"}, 403);
    const b = await req.json().catch(() => ({})), r = await unseal(env, "req", b.req);
    if (!r) return json({error:"This request expired. Start again from Claude."}, 400, cors);
    try {
      const who = await signedInPerson(env, String(b.refreshToken || ""));
      const code = await seal(env, "code", {cid:r.cid, ru:r.ru, cc:r.cc, rt:who.rt, tz:String(b.tz || "America/St_Kitts").slice(0, 60)}, 120);
      const to = new URL(r.ru); to.searchParams.set("code", code); if (r.state) to.searchParams.set("state", r.state);
      return json({redirect:to.toString()}, 200, cors);
    } catch(e) { return json({error:e instanceof Denied ? e.message : "Couldn't connect."}, 403, cors); }
  }
  if (p === "/token" && req.method === "POST") {
    const f = new URLSearchParams(await req.text()), bad = () => json({error:"invalid_grant"}, 400);
    let s;
    if (f.get("grant_type") === "authorization_code") {
      s = await unseal(env, "code", f.get("code"));
      if (!s || s.cid !== f.get("client_id") || s.ru !== f.get("redirect_uri")) return bad();
      if (b64(await crypto.subtle.digest("SHA-256", enc.encode(f.get("code_verifier") || ""))) !== s.cc) return bad();
    } else if (f.get("grant_type") === "refresh_token") {
      s = await unseal(env, "rt", f.get("refresh_token"));
      if (!s || s.cid !== f.get("client_id")) return bad();
      try { s.rt = (await signedInPerson(env, s.rt)).rt; } catch(e) { if (e instanceof Denied) return bad(); throw e; }
    } else return json({error:"unsupported_grant_type"}, 400);
    const d = {cid:s.cid, rt:s.rt, tz:s.tz};
    return json({token_type:"Bearer", access_token:await seal(env, "at", d, 3600), expires_in:3600, refresh_token:await seal(env, "rt", d, 180 * 86400)});
  }
  return null;
}

export default {
  async fetch(req, env){
    const url = new URL(req.url);
    try {
      if (url.pathname === "/mcp") return await mcp(req, env, url.origin);
      return (await oauth(req, env, url)) || json({error:"not_found"}, 404);
    } catch(e) { console.error(e.message); return json({error:"server_error"}, 500); }
  }
};
