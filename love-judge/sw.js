/* 단비랩 · 카톡 답장 심리 해독기(연애 재판관) — 서비스 워커
   scope 는 ./love-judge/ 로 좁혀 상위 서비스워커와 간섭하지 않습니다.
   방식: 네트워크 우선. 온라인이면 항상 새 파일을 받아와 배포가 즉시 반영되고,
   연결이 끊겼을 때만 마지막으로 받아 둔 화면을 보여 줍니다. */
const CACHE = 'danbi-love-judge-v1';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => Promise.all(
        CORE.map((url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {}))
      ))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
      ))
      .catch(() => {})
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        try {
          if (response && response.ok && new URL(request.url).origin === self.location.origin) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
        } catch (e) { /* 캐시 저장 실패는 응답에 영향 없음 */ }
        return response;
      })
      .catch(() => caches.match(request).then((hit) => {
        if (hit) return hit;
        if (request.mode === 'navigate') {
          return caches.match('./index.html').then((shell) => shell || offlineResponse());
        }
        return offlineResponse();
      }))
  );
});

function offlineResponse() {
  return new Response('인터넷 연결이 끊겨 있어요. 연결한 뒤 다시 열어 주세요.', {
    status: 503,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
