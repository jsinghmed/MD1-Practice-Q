// JJ QBank speed-up: keeps the site's versioned files (anything loaded with ?v=) on the device, so pages open
// without downloading megabytes of questions again. Every hit is also refreshed in the background, so a file that
// changed without a new ?v= is corrected by the next load. Pages themselves (index.html, admin.html) always come
// from the network. To switch this off for everyone, replace this file's body with self.registration.unregister().
const CACHE = "jj-files-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE && k.startsWith("jj-files-")) await caches.delete(k);
  await self.clients.claim();
})()));
async function store(c, req, res){
  const path = new URL(req.url).pathname;
  for (const k of await c.keys()) if (new URL(k.url).pathname === path && k.url !== req.url) await c.delete(k);   // drop older versions
  await c.put(req, res);
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin || !u.searchParams.has("v")) return;
  if (req.mode === "navigate" || u.pathname.startsWith("/__/")) return;   // pages and the Google sign-in helper always come from the network
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(req);
    const fresh = fetch(req).then(async res => { if (res.ok && res.type === "basic") await store(c, req, res.clone()); return res; });
    if (hit) { e.waitUntil(fresh.catch(() => {})); return hit; }
    return fresh;
  })());
});
