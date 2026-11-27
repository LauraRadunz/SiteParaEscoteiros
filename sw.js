/* Service worker: deixa o Rumo Norte funcionando sem internet */
const VERSAO = "rumo-v19";
const FOTOS = "rumo-fotos";

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(VERSAO);
    const html = await (await fetch("./index.html", { cache: "no-store" })).text();
    const locais = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map(m => m[1]);
    await cache.addAll(["./", "./index.html", "./manifest.json", ...new Set(locais)]);
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSAO && k !== FOTOS) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Página: tenta a rede primeiro (para receber atualizações), senão usa a cópia salva
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(r => { caches.open(VERSAO).then(c => c.put("./index.html", r.clone())); return r; })
      .catch(() => caches.match("./index.html")));
    return;
  }
  // Demais arquivos e fotos: usa a cópia salva; se não tiver, baixa e guarda
  e.respondWith((async () => {
    const salvo = await caches.match(req, { ignoreVary: true });
    if (salvo) return salvo;
    try {
      const r = await fetch(req);
      if (r.ok || r.type === "opaque") {
        const destino = url.origin === location.origin ? VERSAO : FOTOS;
        caches.open(destino).then(c => c.put(req, r.clone()));
      }
      return r;
    } catch (err) {
      return new Response("", { status: 504 });
    }
  })());
});
