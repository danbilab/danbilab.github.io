/* 단비랩 · 집에서 하는 부위별 스트레칭 — 서비스워커
   배포 위치: /stretch/sw.js  (index.html 과 같은 폴더) */
const CACHE = 'danbi-stretch-v2';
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
