/* 단비 사주·타로 — 통과형 서비스 워커 (캐시 없음)
   "홈 화면에 추가"를 위해 존재하며, 아무것도 저장하지 않습니다.
   scope: ./ 로 좁혀 기존 상위 서비스워커와 간섭하지 않습니다.
   v20261203MJ7 — 전문 만세력(원국표·12운성·12신살·공망·합충형파해·귀인·격국·용신·대운/세운/월운 연동) 추가, 4개국어 유지 */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {
  /* 의도적으로 respondWith() 없음 — 브라우저가 평소처럼 네트워크에서 받아옵니다. */
});
