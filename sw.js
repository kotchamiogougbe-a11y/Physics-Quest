/* Physics Quest — fonctionnement hors connexion. Fichier généré par scripts/app-sw.mjs. */
const CACHE = "physics-quest-85519c8090bc";
const FILES = ["./","./app.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./lab-BxBS5RbW.css","./lab-D4lNY5cn.js","./launch.js","./third-party-notices.txt"];
const LAZY = ["./view3d-RThzNAsJ.js"], LAZY_BYTES = 599157, KEEP = "./garder-la-3d";
const fresh = (u) => new Request(u, { cache: "reload" });
// la personne a demandé la 3D hors connexion : elle suit les nouvelles versions
const save3d = (c) => c.addAll(LAZY.map(fresh)).then(() => c.put(KEEP, new Response("1")));
const state = async () => { const c = await caches.open(CACHE); return { ready: !!(await c.match("./index.html")), has3d: (await Promise.all(LAZY.map((u) => c.match(u)))).every(Boolean), bytes: LAZY_BYTES }; };
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map(fresh)).then(() => caches.match(KEEP)).then((k) => k && save3d(c).catch(() => undefined))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("physics-quest-") && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => {
  const port = e.ports[0]; if (!port) return;
  if (e.data === "save-3d") e.waitUntil(caches.open(CACHE).then(save3d).catch(() => undefined).then(state).then((s) => port.postMessage(s)));
  if (e.data === "state") e.waitUntil(state().then((s) => port.postMessage(s)));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  // le lien de partage n'est jamais envoyé au serveur : il est dans le fragment (#x=…)
  // la vue 3D est mise en cache à sa première ouverture (fichiers à empreinte : contenu immuable)
  const lazy = //view3d-[^/]+.js$/.test(new URL(r.url).pathname);
  e.respondWith(caches.match(r, { ignoreSearch: true }).then((hit) => hit || fetch(r).then((res) => {
    if (lazy && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(r, copy)); }
    return res;
  }).catch(() => lazy ? Response.error() : caches.match("./index.html"))));
});
