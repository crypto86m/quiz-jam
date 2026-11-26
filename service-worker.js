const prefix = "quiz-jam-";
const shellCache = prefix + "shell-5d0adaedeffb";
const modelCache = prefix + "voice-v1";
const audioCache = prefix + "audio-4115bb1c1e1f";
const audioFiles = ["./audio/4115bb1c1e1f/narration-1.mp3","./audio/4115bb1c1e1f/narration-2.mp3","./audio/4115bb1c1e1f/narration-3.mp3","./audio/4115bb1c1e1f/narration-4.mp3","./audio/4115bb1c1e1f/narration-5.mp3","./audio/4115bb1c1e1f/narration-6.mp3","./audio/4115bb1c1e1f/narration-7.mp3","./audio/4115bb1c1e1f/narration-8.mp3","./audio/4115bb1c1e1f/narration-9.mp3","./audio/4115bb1c1e1f/narration-10.mp3","./audio/4115bb1c1e1f/narration-11.mp3","./audio/4115bb1c1e1f/narration-12.mp3","./audio/4115bb1c1e1f/narration-13.mp3","./audio/4115bb1c1e1f/narration-14.mp3","./audio/4115bb1c1e1f/narration-15.mp3","./audio/4115bb1c1e1f/narration-16.mp3","./audio/4115bb1c1e1f/narration-17.mp3","./audio/4115bb1c1e1f/narration-18.mp3","./audio/4115bb1c1e1f/narration-19.mp3","./audio/4115bb1c1e1f/narration-20.mp3","./audio/4115bb1c1e1f/narration-21.mp3","./audio/4115bb1c1e1f/narration-22.mp3","./audio/4115bb1c1e1f/narration-23.mp3","./audio/4115bb1c1e1f/narration-24.mp3","./audio/4115bb1c1e1f/narration-25.mp3","./audio/4115bb1c1e1f/narration-26.mp3","./audio/4115bb1c1e1f/narration-27.mp3","./audio/4115bb1c1e1f/narration-28.mp3","./audio/4115bb1c1e1f/narration-29.mp3","./audio/4115bb1c1e1f/narration-30.mp3","./audio/4115bb1c1e1f/narration-31.mp3","./audio/4115bb1c1e1f/narration-32.mp3","./audio/4115bb1c1e1f/narration-33.mp3","./audio/4115bb1c1e1f/narration-34.mp3","./audio/4115bb1c1e1f/narration-35.mp3","./audio/4115bb1c1e1f/narration-36.mp3","./audio/4115bb1c1e1f/narration-37.mp3","./audio/4115bb1c1e1f/narration-38.mp3","./audio/4115bb1c1e1f/narration-39.mp3","./audio/4115bb1c1e1f/narration-40.mp3","./audio/4115bb1c1e1f/narration-41.mp3","./audio/4115bb1c1e1f/narration-42.mp3","./audio/4115bb1c1e1f/narration-43.mp3","./audio/4115bb1c1e1f/narration-44.mp3","./audio/4115bb1c1e1f/narration-45.mp3","./audio/4115bb1c1e1f/narration-46.mp3","./audio/4115bb1c1e1f/narration-47.mp3","./audio/4115bb1c1e1f/narration-48.mp3","./audio/4115bb1c1e1f/narration-49.mp3","./audio/4115bb1c1e1f/narration-50.mp3","./audio/4115bb1c1e1f/narration-51.mp3","./audio/4115bb1c1e1f/narration-52.mp3","./audio/4115bb1c1e1f/narration-53.mp3","./audio/4115bb1c1e1f/narration-54.mp3","./audio/4115bb1c1e1f/narration-55.mp3","./audio/4115bb1c1e1f/narration-56.mp3","./audio/4115bb1c1e1f/narration-57.mp3","./audio/4115bb1c1e1f/narration-58.mp3","./audio/4115bb1c1e1f/narration-59.mp3","./audio/4115bb1c1e1f/narration-60.mp3","./audio/4115bb1c1e1f/wrong-audio-1.mp3","./audio/4115bb1c1e1f/wrong-audio-2.mp3","./audio/4115bb1c1e1f/wrong-audio-3.mp3","./audio/4115bb1c1e1f/wrong-audio-4.mp3","./audio/4115bb1c1e1f/wrong-audio-5.mp3","./audio/4115bb1c1e1f/wrong-audio-6.mp3","./audio/4115bb1c1e1f/wrong-audio-7.mp3","./audio/4115bb1c1e1f/wrong-audio-8.mp3","./audio/4115bb1c1e1f/wrong-audio-9.mp3","./audio/4115bb1c1e1f/wrong-audio-10.mp3","./audio/4115bb1c1e1f/wrong-audio-11.mp3","./audio/4115bb1c1e1f/wrong-audio-12.mp3","./audio/4115bb1c1e1f/wrong-audio-13.mp3","./audio/4115bb1c1e1f/wrong-audio-14.mp3","./audio/4115bb1c1e1f/wrong-audio-15.mp3","./audio/4115bb1c1e1f/wrong-audio-16.mp3","./audio/4115bb1c1e1f/wrong-audio-17.mp3","./audio/4115bb1c1e1f/wrong-audio-18.mp3","./audio/4115bb1c1e1f/wrong-audio-19.mp3","./audio/4115bb1c1e1f/wrong-audio-20.mp3","./audio/4115bb1c1e1f/wrong-audio-21.mp3","./audio/4115bb1c1e1f/wrong-audio-22.mp3","./audio/4115bb1c1e1f/wrong-audio-23.mp3","./audio/4115bb1c1e1f/wrong-audio-24.mp3","./audio/4115bb1c1e1f/wrong-audio-25.mp3","./audio/4115bb1c1e1f/wrong-audio-26.mp3","./audio/4115bb1c1e1f/wrong-audio-27.mp3","./audio/4115bb1c1e1f/wrong-audio-28.mp3","./audio/4115bb1c1e1f/wrong-audio-29.mp3","./audio/4115bb1c1e1f/wrong-audio-30.mp3","./audio/4115bb1c1e1f/wrong-audio-31.mp3","./audio/4115bb1c1e1f/wrong-audio-32.mp3","./audio/4115bb1c1e1f/wrong-audio-33.mp3","./audio/4115bb1c1e1f/wrong-audio-34.mp3","./audio/4115bb1c1e1f/wrong-audio-35.mp3","./audio/4115bb1c1e1f/wrong-audio-36.mp3","./audio/4115bb1c1e1f/wrong-audio-37.mp3","./audio/4115bb1c1e1f/wrong-audio-38.mp3","./audio/4115bb1c1e1f/wrong-audio-39.mp3","./audio/4115bb1c1e1f/wrong-audio-40.mp3","./audio/4115bb1c1e1f/wrong-audio-41.mp3","./audio/4115bb1c1e1f/wrong-audio-42.mp3","./audio/4115bb1c1e1f/wrong-audio-43.mp3","./audio/4115bb1c1e1f/wrong-audio-44.mp3","./audio/4115bb1c1e1f/wrong-audio-45.mp3","./audio/4115bb1c1e1f/wrong-audio-46.mp3","./audio/4115bb1c1e1f/wrong-audio-47.mp3","./audio/4115bb1c1e1f/wrong-audio-48.mp3","./audio/4115bb1c1e1f/wrong-audio-49.mp3","./audio/4115bb1c1e1f/wrong-audio-50.mp3","./audio/4115bb1c1e1f/wrong-audio-51.mp3","./audio/4115bb1c1e1f/wrong-audio-52.mp3","./audio/4115bb1c1e1f/wrong-audio-53.mp3","./audio/4115bb1c1e1f/wrong-audio-54.mp3","./audio/4115bb1c1e1f/wrong-audio-55.mp3","./audio/4115bb1c1e1f/wrong-audio-56.mp3","./audio/4115bb1c1e1f/wrong-audio-57.mp3","./audio/4115bb1c1e1f/wrong-audio-58.mp3","./audio/4115bb1c1e1f/wrong-audio-59.mp3","./audio/4115bb1c1e1f/wrong-audio-60.mp3","./audio/4115bb1c1e1f/right-audio-1.mp3","./audio/4115bb1c1e1f/right-audio-2.mp3","./audio/4115bb1c1e1f/right-audio-3.mp3","./audio/4115bb1c1e1f/right-audio-4.mp3","./audio/4115bb1c1e1f/right-audio-5.mp3","./audio/4115bb1c1e1f/right-audio-6.mp3","./audio/4115bb1c1e1f/right-audio-7.mp3","./audio/4115bb1c1e1f/right-audio-8.mp3","./audio/4115bb1c1e1f/right-audio-9.mp3","./audio/4115bb1c1e1f/right-audio-10.mp3","./audio/4115bb1c1e1f/right-audio-11.mp3","./audio/4115bb1c1e1f/right-audio-12.mp3","./audio/4115bb1c1e1f/right-audio-13.mp3","./audio/4115bb1c1e1f/right-audio-14.mp3","./audio/4115bb1c1e1f/right-audio-15.mp3","./audio/4115bb1c1e1f/right-audio-16.mp3","./audio/4115bb1c1e1f/right-audio-17.mp3","./audio/4115bb1c1e1f/right-audio-18.mp3","./audio/4115bb1c1e1f/right-audio-19.mp3","./audio/4115bb1c1e1f/right-audio-20.mp3"];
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

let warming;
self.addEventListener("message", (event) => {
  if (event.data !== "warm-audio") return;
  if (!warming) {
    warming = (async () => {
      const cache = await caches.open(audioCache);
      for (let index = 0; index < audioFiles.length; index += 4) {
        await Promise.allSettled(audioFiles.slice(index, index + 4).map(async (path) => {
          const url = locationInScope(path);
          if (!await cache.match(url)) await cache.add(url);
        }));
      }
    })().finally(() => { warming = null; });
  }
  event.waitUntil(warming);
});

async function sendAudio(request) {
  const cache = await caches.open(audioCache);
  let response = await cache.match(request.url);
  if (!response) {
    response = await fetch(request.url);
    if (!response.ok) return response;
    await cache.put(request.url, response.clone()).catch(() => {});
  }

  // iPhone Safari often requests MP3 byte ranges, including for cached files.
  const range = request.headers.get("range");
  if (!range) return response;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  const bytes = await response.arrayBuffer();
  const size = bytes.byteLength;
  const start = match?.[1] ? Number(match[1]) : Math.max(0, size - Number(match?.[2]));
  const end = match?.[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
  if (!match || (!match[1] && !match[2]) || start > end || start >= size) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(bytes.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": "audio/mpeg",
      "Accept-Ranges": "bytes",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1)
    }
  });
}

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

  if (request.url.startsWith(locationInScope("./audio/").href)) {
    event.respondWith(sendAudio(request));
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
