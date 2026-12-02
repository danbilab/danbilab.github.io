/* 마음의 새벽 · 새벽 2시 재회 연구소 — 통과형 서비스 워커 (캐시 없음)
   "앱 설치" 프롬프트를 위해 존재하며, 아무것도 저장하지 않습니다.
   scope: ./ 로 좁혀 상위 문서와 간섭하지 않습니다.
   v20261202d */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {
  /* 의도적으로 respondWith() 없음 — 브라우저가 평소처럼 네트워크에서 받아옵니다. */
});
