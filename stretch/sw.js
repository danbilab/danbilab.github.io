/* 단비랩 · 집에서 하는 부위별 스트레칭 — 서비스워커
   배포 위치: /stretch/sw.js  (index.html 과 같은 폴더)
   - 캐시 이름: danbi-stretch-v10  (호흡 코칭·음성·4개국어 화면 반영)
   - 문서(navigation) 요청은 네트워크 우선 → 새로 배포한 화면이 바로 반영
   - 화면 코드(css/js)는 캐시 우선 + 뒤에서 갱신(stale-while-revalidate)
   - poses/*.webp 는 처음 볼 때 자동으로 캐시에 담깁니다 */
const CACHE = 'danbi-stretch-v10';
const ASSETS = [
  './',
  './index.html',
  './css/app.css?v=10',
  './js/data.js?v=10',
  './js/i18n.js?v=10',
  './js/i18n-en.js?v=10',
  './js/i18n-ja.js?v=10',
  './js/i18n-zh.js?v=10',
  './js/app.js?v=10',
  './manifest.json',
  './home_stretch_icon_192.png',
  './home_stretch_icon_512.png',
  './home_stretch_apple_touch_icon_180.png',
  './og-stretch.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(ASSETS.map(u => c.add(u).catch(() => null))))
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

  // 코드·아이콘: 캐시 우선, 뒤에서 조용히 갱신
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
        }
        return res;
      }).catch(() => hit || caches.match('./index.html'));
      return hit || net;
    })
  );
});
