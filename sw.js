/* Révision CCA : garde le site en mémoire pour qu'il s'ouvre sans réseau (vidéos YouTube exceptées).
   Réseau d'abord : en ligne, on a toujours la dernière version envoyée sur GitHub. */
const C = "cca-revision-v4";
const F = ["./", "index.html", "modules.js", "modules-secourisme.js", "module-fiche-medic.js", "cours.js", "questions-cours.js", "questions-plus.js",
  "manifest.webmanifest", "media/logo.svg", "media/icon-192.png", "media/bg-avion.png", "media/bg-mobile.png",
  ...[1, 2, 3, 4, 5].flatMap(k => ["media/bg/bg" + k + "-pc.webp", "media/bg/bg" + k + "-tel.webp"])];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(F)).catch(() => {})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === "navigate" ? caches.match("index.html") : undefined))));
});
