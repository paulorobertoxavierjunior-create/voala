/* Voalá! · Espaço de Escuta · service worker mínimo: sempre tenta a rede; sem internet, mostra a última tela guardada. */
const CACHE = "voala-escuta-v2", ARQ = ["./escuta.html", "./escuta.webmanifest", "./icone-voala-192.png", "./logo-voala.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/api/")) return;
  e.respondWith(fetch(r).then(resp => { if (resp.ok) { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return resp; }).catch(() => caches.match(r).then(m => m || caches.match("./escuta.html"))));
});
