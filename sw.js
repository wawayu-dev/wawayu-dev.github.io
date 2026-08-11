const CACHE = "diagram-lab-v3";
const CORE = ["/", "/three-line-table", "/er", "/class-diagram", "/flowchart", "/module", "/use-case", "/sequence", "/state", "/activity", "/dfd", "/architecture", "/organization", "/help", "/manifest.webmanifest", "/favicon.svg", "/vendor/elk-worker.min.js", "/vendor/monaco/vs/loader.js", "/vendor/monaco/vs/editor/editor.main.js", "/vendor/monaco/vs/editor/editor.worker.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).then((response) => {
      const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); return response;
    }).catch(() => caches.match(event.request).then((cached) => cached || caches.match("/"))));
    return;
  }
  event.respondWith(fetch(event.request).then((response) => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match(event.request)));
});
