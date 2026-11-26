const prefix = "quiz-jam-";
const shellCache = prefix + "shell-a7af2f0f8bd8";
const modelCache = prefix + "voice-v1";
const locationInScope = (path) => new URL(path, self.registration.scope);
const core = [
  "./", "./manifest.webmanifest", "./quiz-jam-icon.png", "./quiz-jam-icon-192.png",
  "./quiz-jam-icon-512.png", "./capture.js", "./capture-worklet.js", "./speech/worker.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(shellCache)
    .then((cache) => cache.addAll(core.map((path) => new Request(locationInScope(path), { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix + "shell-") && key !== shellCache) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  if (request.mode === "navigate" && [locationInScope("./").pathname, locationInScope("./index.html").pathname].includes(url.pathname)) {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(shellCache);
      return (await cache.match(locationInScope("./"))) || Response.error();
    }));
    return;
  }

  const model = request.url.startsWith(locationInScope("./speech/v1/").href);
  const isCore = core.some((path) => locationInScope(path).href === request.url);
  if (model || isCore) {
    event.respondWith((async () => {
      const cache = await caches.open(model ? modelCache : shellCache);
      const saved = await cache.match(request);
      if (saved) return saved;
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone()).catch(() => {});
      return response;
    })());
  }
});
