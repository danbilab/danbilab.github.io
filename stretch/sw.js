/* 단비랩 · 집에서 하는 부위별 스트레칭 — 서비스워커
   배포 위치: /stretch/sw.js  (index.html 과 같은 폴더)
   - 캐시 이름: danbi-stretch-v4  (3D 일러스트 72컷 반영)
   - 문서(navigation) 요청은 네트워크 우선 → 새로 배포한 화면이 바로 반영
   - 그 외 정적 자원은 캐시 우선, 실패 시 캐시된 index.html
   - poses/*.webp 는 처음 볼 때 자동으로 캐시에 담깁니다 */
const CACHE = 'danbi-stretch-v4';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './home_stretch_icon_192.png',
  './home_stretch_icon_512.png',
  './home_stretch_apple_touch_icon_180.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;

  // 화면(문서)은 네트워크 우선
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') >= 0) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => { });
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
