// Python Lab 오프라인 저장 장치 (서비스 워커)
// - 사이트 파일: 인터넷이 되면 최신 파일을 받고, 안 되거나 4초 넘게 느리면 저장된 파일을 씀
// - 파이썬 엔진(cdn.jsdelivr.net): 한 번 받으면 저장해 두고 그다음부터는 저장본을 씀
// - 기록 전송(/api/): 저장하지 않고 그대로 통과
const SITE_CACHE = 'pl-site-v1';
const LIB_CACHE = 'pl-lib-pyodide-0.26.4';
const KEEP = [SITE_CACHE, LIB_CACHE];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(SITE_CACHE).then((c) => c.addAll(['/', '/index.html'])).catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('pl-') && !KEEP.includes(n)).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('google.com') || url.hostname.endsWith('googleusercontent.com')) return;
  if (url.origin === self.location.origin && url.pathname.startsWith('/api/')) return;
  if (url.hostname === 'cdn.jsdelivr.net') {
    event.respondWith(cacheFirst(req));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(networkFirst(req, event));
  }
});

async function cacheFirst(req) {
  const cache = await caches.open(LIB_CACHE);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
  return res;
}

async function networkFirst(req, event) {
  const cache = await caches.open(SITE_CACHE);
  const fromNet = fetch(req, { cache: 'no-store' }).then((res) => {
    if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
    return res;
  });
  event.waitUntil(fromNet.catch(() => {}));
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), 4000));
  try {
    const first = await Promise.race([fromNet, timeout]);
    if (first) return first;
  } catch (e) { /* 인터넷 없음: 저장본으로 */ }
  const hit = (await cache.match(req, { ignoreSearch: true })) ||
              (req.mode === 'navigate' ? await cache.match('/index.html') || await cache.match('/') : null);
  if (hit) return hit;
  return fromNet;
}
