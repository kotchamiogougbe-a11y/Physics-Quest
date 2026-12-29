/* Physics Quest — fonctionnement hors connexion. Fichier généré par scripts/app-sw.mjs. */
const CACHE = "physics-quest-d45143238f30";
const FILES = ["./","./app.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./lab-CDrcl3mA.css","./lab-CpOGrMOH.js","./third-party-notices.txt"];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("physics-quest-") && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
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
